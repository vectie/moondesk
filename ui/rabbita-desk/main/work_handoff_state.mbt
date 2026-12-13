///|
#derive(Eq, Debug)
struct WorkHandoffTarget {
  task_id : String
  run_id : String
  session_id : String
  command_id : String
  book_root : String
  return_to : String
}

///|
#derive(Eq, Debug)
struct WorkHandoffCanonical {
  workspace_id : String
  root_path : String
  session_id : String
  command_id : String
  action : String
  claim_status : String
  receipt_status : String
  model : String
  context_path : String
}

///|
struct WorkHandoffState {
  target : WorkHandoffTarget?
  work_title : String
  generation : Int32
  phase : String
  message : String
  canonical : WorkHandoffCanonical?
  resume_scope : String
  context : Json
  output_hint : Json
  output : Json
  session : MoonCodeSession?
  session_error : String
  directory : String
  files_generation : Int32
  files_loading : Bool
  files_error : String
  entries : Array[@desk.DeskFileEntry]
  continuation : WorkContinuationState
  human_revision : WorkHumanRevisionState
}

///|
enum WorkHandoffMsg {
  Resolve
  Resolved(Int32, Result[Json, String])
  LookupTimedOut(Int32)
  Browse(String)
  FilesLoaded(Int32, Int32, String, Result[Array[@desk.DeskFileEntry], String])
  Exit
  FollowUp(WorkContinuationMsg)
  HumanRevision(WorkHumanRevisionMsg)
  TeachLearning(Int32, String, String, String)
  ReviewLearning(Int32)
}

///|
fn empty_work_handoff() -> WorkHandoffState {
  {
    target: None,
    work_title: "",
    generation: 0,
    phase: "inactive",
    message: "",
    canonical: None,
    resume_scope: "",
    context: Json::null(),
    output_hint: Json::null(),
    output: Json::null(),
    session: None,
    session_error: "",
    directory: "",
    files_generation: 0,
    files_loading: false,
    files_error: "",
    entries: [],
    continuation: empty_work_continuation(),
    human_revision: empty_work_human_revision(),
  }
}

///|
fn handoff_text(json : Json, field : String) -> String {
  match json {
    Object(fields) =>
      match fields.get(field) {
        Some(String(value)) => value
        _ => ""
      }
    _ => ""
  }
}

///|
fn handoff_field(json : Json, field : String) -> Json {
  match json {
    Object(fields) => fields.get(field).unwrap_or(Json::null())
    _ => Json::null()
  }
}

///|
fn work_handoff_from_query(query : String) -> WorkHandoffState {
  let json = @json.parse(work_handoff_query_json(query)) catch {
    _ => Json::null()
  }
  if handoff_text(json, "present") != "yes" {
    return empty_work_handoff()
  }
  let target = {
    task_id: handoff_text(json, "work_task"),
    run_id: handoff_text(json, "work_run"),
    session_id: handoff_text(json, "session"),
    command_id: handoff_text(json, "command"),
    book_root: handoff_text(json, "book_root"),
    return_to: handoff_text(json, "return_to"),
  }
  let valid = ![
    target.task_id,
    target.run_id,
    target.session_id,
    target.command_id,
    target.book_root,
  ].contains("")
  let output_hint : Json = if handoff_text(json, "work_output_command") != "" ||
    handoff_text(json, "work_output_path") != "" ||
    handoff_text(json, "work_output_evidence") != "" {
    {
      "command_id": handoff_text(json, "work_output_command"),
      "path": handoff_text(json, "work_output_path"),
      "evidence_id": handoff_text(json, "work_output_evidence"),
    }
  } else {
    Json::null()
  }
  {
    ..empty_work_handoff(),
    target: Some(target),
    work_title: handoff_text(json, "work_title"),
    output_hint,
    human_revision: work_human_revision_restore(
      target,
      output_hint,
      handoff_text(json, "work_accepted") == "false",
    ),
    continuation: work_continuation_restore(
      target,
      handoff_text(json, "work_mode") == "follow_up" &&
      handoff_text(json, "work_accepted") != "true",
    ),
    phase: if valid {
      "waiting"
    } else {
      "invalid_request"
    },
    message: if valid {
      "Resolving the exact saved work in this Desk library…"
    } else {
      "This work link is incomplete. Return to MoonProj to open the captured execution again."
    },
  }
}

///|
fn work_handoff_decode(
  target : WorkHandoffTarget,
  json : Json,
) -> Result[WorkHandoffCanonical, String] {
  if handoff_text(json, "schema") != "moondesk.work-handoff.v1" {
    return Err("Invalid handoff response; retry the exact work lookup.")
  }
  if handoff_text(json, "state") != "ready" {
    let message = handoff_text(json, "message")
    return Err(
      if message == "" {
        "The exact work is not available yet. Retry without opening another chat."
      } else {
        message
      },
    )
  }
  let workspace = handoff_field(json, "workspace")
  let command = handoff_field(json, "original_command")
  let canonical = {
    workspace_id: handoff_text(workspace, "id"),
    root_path: handoff_text(workspace, "root_path"),
    session_id: handoff_text(json, "session_id"),
    command_id: handoff_text(command, "command_id"),
    action: handoff_text(command, "action"),
    claim_status: handoff_text(command, "claim_status"),
    receipt_status: handoff_text(command, "receipt_status"),
    model: handoff_text(command, "model"),
    context_path: handoff_text(command, "context_path"),
  }
  if canonical.workspace_id == "" ||
    canonical.root_path == "" ||
    canonical.session_id != target.session_id ||
    canonical.command_id != target.command_id ||
    handoff_normalize_root(canonical.root_path) !=
    handoff_normalize_root(target.book_root) {
    Err(
      "The host response did not match this exact workspace, session and command. Nothing else was opened.",
    )
  } else {
    Ok(canonical)
  }
}

///|
fn handoff_normalize_root(value : String) -> String {
  let parts : Array[String] = []
  for part in value.split("/") {
    if part == "" || part == "." {
      continue
    }
    if part == ".." {
      ignore(parts.pop())
    } else {
      parts.push(part.to_owned())
    }
  }
  (if value.has_prefix("/") { "/" } else { "" }) + parts.join("/")
}

///|
fn work_handoff_active(model : Model) -> Bool {
  model.work_handoff.target is Some(_)
}

///|
fn handoff_relative_path(root : String, path : String) -> String? {
  if path == "" {
    return None
  }
  let prefix = handoff_normalize_root(root) + "/"
  let path = if path.has_prefix(prefix) {
    path[prefix.length():].to_owned()
  } else {
    path
  }
  if path.has_prefix("/") || path.split("/").any(part => part == "..") {
    None
  } else {
    Some(path)
  }
}

///|
#cfg(target="js")
fn work_handoff_query_json(query : String) -> String {
  @bridge.invoke(
    @bridge.value((v_query : @bridge.V) => {
      let v_params : @bridge.V = @bridge.construct(
        @bridge.global("URLSearchParams"),
        [v_query],
      )
      let v_out : @bridge.V = @bridge.object([])
      @bridge.put(
        v_out,
        "present",
        if @bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("work_task"),
                @bridge.value("work_run"),
                @bridge.value("work_mode"),
                @bridge.value("command"),
                @bridge.value("book_root"),
                @bridge.value("return_to"),
              ]),
              "some",
              [
                @bridge.value((v_key : @bridge.V) => {
                  @bridge.call(v_params, "has", [v_key])
                }),
              ],
            ),
          ) {
          @bridge.value("yes")
        } else {
          @bridge.value("no")
        },
      )
      |> ignore
      for
        item_200 in @bridge.entries(
          @bridge.list([
            @bridge.value("work_task"),
            @bridge.value("work_run"),
            @bridge.value("session"),
            @bridge.value("command"),
            @bridge.value("book_root"),
            @bridge.value("return_to"),
            @bridge.value("work_mode"),
            @bridge.value("work_accepted"),
            @bridge.value("work_output_command"),
            @bridge.value("work_output_path"),
            @bridge.value("work_output_evidence"),
            @bridge.value("work_title"),
          ]),
        ) {
        let v_key : @bridge.V = item_200
        @bridge.put(
          v_out,
          @bridge.text(v_key),
          @bridge.alternative(@bridge.call(v_params, "get", [v_key]), () => {
            @bridge.value("")
          }),
        )
        |> ignore
      }
      return @bridge.call(@bridge.global("JSON"), "stringify", [v_out])
    }),
    [@bridge.value(query)],
  ).cast()
}

///|
#cfg(target="js")
fn work_handoff_initial_query() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "location"),
          "search",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn handoff_safe_return(value : String, task : String) -> String {
  @bridge.invoke(
    @bridge.value((v_value : @bridge.V, v_task : @bridge.V) => {
      match
        @bridge.attempt(() => {
          let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
            v_value,
          ])
          return Some(
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.call(
                        @bridge.list([
                          @bridge.value("http:"),
                          @bridge.value("https:"),
                        ]),
                        "includes",
                        [@bridge.get(v_url, "protocol")],
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_url, "username")),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_url, "password")),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.call(
                          @bridge.get(v_url, "searchParams"),
                          "get",
                          [@bridge.value("task")],
                        ),
                        v_task,
                      ),
                    )
                  },
                ),
              ) {
              @bridge.get(v_url, "href")
            } else {
              @bridge.value("")
            },
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("")
      }
      @bridge.missing
    }),
    [@bridge.value(value), @bridge.value(task)],
  ).cast()
}
