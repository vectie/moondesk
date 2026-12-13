///|
struct WorkContinuationState {
  enabled : Bool
  draft : String
  draft_status : String
  draft_token : String
  prior_command : String
  operation : Json
  phase : String
  error : String
  records : Array[Json]
  selected_return : String
  pending_guidance : Array[Json]
  guidance_state : String
  request : Int32
  admission_possible : Bool
  prior_uncertainty : Bool
}

///|
enum WorkContinuationMsg {
  Draft(String, String)
  Prior(String, String)
  DiscardDraft(String)
  CopyDraft(String)
  Submit
  Stored(Int32, Int32, String, Bool)
  ResumeStored(Int32, Int32, String, Bool)
  Submitted(Int32, Int32, String, Result[Json, String])
  Recover
  Resume
  New
  SelectReturn(String)
  Poll(Int32, String)
  AdmissionTimeout(Int32, Int32, String)
}

///|
fn empty_work_continuation() -> WorkContinuationState {
  {
    enabled: false,
    draft: "",
    draft_status: "empty",
    draft_token: work_continuation_nonce(),
    prior_command: "",
    operation: Json::null(),
    phase: "draft",
    error: "",
    records: [],
    selected_return: "",
    pending_guidance: [],
    guidance_state: "unavailable",
    request: 0,
    admission_possible: false,
    prior_uncertainty: false,
  }
}

///|
fn work_continuation_source(target : WorkHandoffTarget) -> Json {
  {
    "task_id": target.task_id,
    "run_id": target.run_id,
    "session_id": target.session_id,
    "original_command_id": target.command_id,
    "book_root": target.book_root,
  }
}

///|
fn work_continuation_matches(target : WorkHandoffTarget, record : Json) -> Bool {
  let source = handoff_field(record, "source")
  handoff_text(source, "task_id") == target.task_id &&
  handoff_text(source, "run_id") == target.run_id &&
  handoff_text(source, "session_id") == target.session_id &&
  handoff_text(source, "original_command_id") == target.command_id &&
  handoff_normalize_root(handoff_text(source, "book_root")) ==
  handoff_normalize_root(target.book_root)
}

///|
fn work_continuation_restore(
  target : WorkHandoffTarget,
  enabled : Bool,
) -> WorkContinuationState {
  let operation = @json.parse(
    work_continuation_read_saved(work_continuation_key(target)),
  ) catch {
    _ => Json::null()
  }
  let valid = handoff_text(operation, "schema") ==
    "moondesk.work-continuation-request.v1" &&
    handoff_text(operation, "operation") == "submit" &&
    work_continuation_matches(target, operation) &&
    handoff_text(operation, "continuation_id") != "" &&
    handoff_text(operation, "client_turn_id") != "" &&
    handoff_text(operation, "instruction") != ""
  let captured : Json = {
    "schema": "moondesk.work-continuation-request.v1",
    "operation": "submit",
    "continuation_id": handoff_text(operation, "continuation_id"),
    "client_turn_id": handoff_text(operation, "client_turn_id"),
    "source": work_continuation_source(target),
    "prior_result_command_id": handoff_text(
      operation, "prior_result_command_id",
    ),
    "instruction": handoff_text(operation, "instruction"),
  }
  let restored = {
    ..empty_work_continuation(),
    enabled,
    prior_command: if valid {
      handoff_text(operation, "prior_result_command_id")
    } else {
      target.command_id
    },
    operation: if valid {
      captured
    } else {
      Json::null()
    },
    admission_possible: valid &&
    work_continuation_dispatch_possible(work_continuation_key(target)),
    prior_uncertainty: valid &&
    work_continuation_dispatch_possible(work_continuation_key(target)),
    draft: if valid {
      handoff_text(operation, "instruction")
    } else {
      ""
    },
    phase: if valid {
      "recovering"
    } else {
      "draft"
    },
  }
  if valid {
    restored
  } else {
    work_continuation_draft_restore(target, restored)
  }
}

///|
fn handoff_json_array(json : Json, key : String) -> Array[Json] {
  match handoff_field(json, key) {
    Array(items) => items
    _ => []
  }
}

///|
fn work_continuation_record_valid(
  target : WorkHandoffTarget,
  record : Json,
) -> Bool {
  handoff_text(record, "schema") == "moondesk.work-continuation.v1" &&
  work_continuation_matches(target, record) &&
  handoff_text(record, "continuation_id") != "" &&
  handoff_text(record, "command_id") != "" &&
  handoff_text(record, "command_id") != target.command_id &&
  handoff_text(record, "session_id") == target.session_id
}

///|
fn work_continuation_reconcile(
  target : WorkHandoffTarget,
  state : WorkContinuationState,
  response : Json,
) -> WorkContinuationState {
  let records = handoff_json_array(response, "continuations").filter(record => {
    work_continuation_record_valid(target, record)
  })
  let selected = handoff_field(response, "continuation")
  let id = handoff_text(state.operation, "continuation_id")
  let valid = work_continuation_record_valid(target, selected) &&
    handoff_text(selected, "continuation_id") == id &&
    handoff_text(selected, "client_turn_id") ==
    handoff_text(state.operation, "client_turn_id") &&
    handoff_text(selected, "instruction") ==
    handoff_text(state.operation, "instruction") &&
    handoff_text(selected, "prior_result_command_id") ==
    handoff_text(state.operation, "prior_result_command_id")
  if valid &&
    !records.any(record => handoff_text(record, "continuation_id") == id) {
    records.push(selected)
  }
  let phase = if id == "" {
    "draft"
  } else if handoff_text(response, "continuation_state") == "conflict" {
    "conflict"
  } else if valid {
    "saved"
  } else if handoff_text(response, "continuation_state") == "not_found" {
    "missing"
  } else {
    "uncertain"
  }
  {
    ..state,
    records,
    phase,
    error: if phase == "missing" && state.admission_possible {
      "This exact operation is not visible yet, but an earlier submission may still arrive. Retry only the same saved identity; do not discard it or create a new one."
    } else if phase == "missing" && state.error != "" {
      state.error
    } else if phase == "conflict" {
      "Captured-input conflict: " +
      handoff_text(response, "continuation_message") +
      ". Native work remains visible. Do not discard or create another command to bypass this conflict."
    } else if id != "" && !valid && phase != "missing" {
      "Cannot verify this saved operation yet. Refresh exact work before retrying; no new command will be created."
    } else {
      ""
    },
    pending_guidance: handoff_json_array(response, "pending_guidance"),
    guidance_state: handoff_text(response, "pending_guidance_state"),
  }
}

///|
fn work_continuation_settled(record : Json) -> Bool {
  ["completed", "failed", "cancelled", "invalid", "delivered"].contains(
    handoff_text(record, "state"),
  )
}

///|
fn work_continuation_input_verified(record : Json) -> Bool {
  handoff_text(record, "input_status") == "verified"
}

///|
fn work_continuation_current(state : WorkContinuationState) -> Json {
  state.records
  .filter(record => {
    handoff_text(record, "continuation_id") ==
    handoff_text(state.operation, "continuation_id")
  })
  .get(0)
  .unwrap_or(Json::null())
}

///|
fn work_continuation_submit_body(
  target : WorkHandoffTarget,
  state : WorkContinuationState,
  id : String,
) -> Json {
  {
    "schema": "moondesk.work-continuation-request.v1",
    "operation": "submit",
    "continuation_id": id,
    "client_turn_id": "turn-" + id,
    "source": work_continuation_source(target),
    "prior_result_command_id": state.prior_command,
    "instruction": state.draft,
  }
}

///|
fn work_continuation_key(target : WorkHandoffTarget) -> String {
  "moondesk.work-continuation.v1:" +
  work_continuation_source(target).stringify()
}

///|
#cfg(target="js")
fn work_continuation_read_saved(key : String) -> String {
  @bridge.invoke(
    @bridge.value((v_key : @bridge.V) => {
      match
        @bridge.attempt(() => {
          return Some(
            @bridge.alternative(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "localStorage"),
                "getItem",
                [v_key],
              ),
              () => @bridge.value("null"),
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("null")
      }
      @bridge.missing
    }),
    [@bridge.value(key)],
  ).cast()
}

///|
#cfg(target="js")
fn work_continuation_write(
  key : String,
  body : String,
  possible : Bool,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_key : @bridge.V,
      v_body : @bridge.V,
      v_possible : @bridge.V,
    ) => {
      match
        @bridge.attempt(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("globalThis"), "localStorage"),
                ),
              ),
            ) {
            return Some(@bridge.value(false))
          }
          let v_mark : @bridge.V = if @bridge.truth(v_possible) {
            @bridge.value("possible")
          } else {
            @bridge.value("not_sent")
          }
          @bridge.call(
            @bridge.get(@bridge.global("globalThis"), "localStorage"),
            "setItem",
            [v_key, v_body],
          )
          |> ignore
          @bridge.call(
            @bridge.get(@bridge.global("globalThis"), "localStorage"),
            "setItem",
            [@bridge.add(v_key, @bridge.value(":dispatch")), v_mark],
          )
          |> ignore
          return Some(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.call(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [v_key],
                  ),
                  v_body,
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(
                      @bridge.get(@bridge.global("globalThis"), "localStorage"),
                      "getItem",
                      [@bridge.add(v_key, @bridge.value(":dispatch"))],
                    ),
                    v_mark,
                  ),
                )
              },
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value(false)
      }
      @bridge.missing
    }),
    [@bridge.value(key), @bridge.value(body), @bridge.value(possible)],
  ).cast()
}

///|
fn work_continuation_store(key : String, body : String) -> Bool {
  work_continuation_write(key, body, true)
}

///|
#cfg(target="js")
fn work_continuation_dispatch_possible(key : String) -> Bool {
  @bridge.invoke(
    @bridge.value((v_key : @bridge.V) => {
      match
        @bridge.attempt(() => {
          return Some(
            @bridge.value(
              !@bridge.equal(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "localStorage"),
                  "getItem",
                  [@bridge.add(v_key, @bridge.value(":dispatch"))],
                ),
                @bridge.value("not_sent"),
              ),
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value(true)
      }
      @bridge.missing
    }),
    [@bridge.value(key)],
  ).cast()
}

///|
#cfg(target="js")
fn work_continuation_forget(key : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_key : @bridge.V) => {
        match
          @bridge.attempt(() => {
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "removeItem",
              [v_key],
            )
            |> ignore
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "removeItem",
              [@bridge.add(v_key, @bridge.value(":dispatch"))],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
      [@bridge.value(key)],
    ),
  )
}

///|
#cfg(target="js")
fn work_continuation_nonce() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.add(
        @bridge.value("followup-"),
        if @bridge.truth(
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "crypto"),
              "randomUUID",
            ),
          ) {
          @bridge.call(
            @bridge.get(@bridge.global("globalThis"), "crypto"),
            "randomUUID",
            [],
          )
        } else {
          @bridge.add(
            @bridge.add(
              @bridge.call(@bridge.global("Date"), "now", []),
              @bridge.value("-"),
            ),
            @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.global("Math"), "random", []),
                "toString",
                [@bridge.value(36)],
              ),
              "slice",
              [@bridge.value(2)],
            ),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn work_continuation_read_url(base : String, id : String) -> String {
  @bridge.invoke(
    @bridge.value((v_base : @bridge.V, v_id : @bridge.V) => {
      if @bridge.truth(v_id) {
        @bridge.add(
          @bridge.add(v_base, @bridge.value("&continuation_id=")),
          @bridge.invoke(@bridge.global("encodeURIComponent"), [v_id]),
        )
      } else {
        v_base
      }
    }),
    [@bridge.value(base), @bridge.value(id)],
  ).cast()
}

///|
#cfg(target="js")
fn work_continuation_return_url(
  back : String,
  task : String,
  run : String,
  id : String,
  command : String,
) -> String {
  @bridge.invoke(
    @bridge.value((
      v_back : @bridge.V,
      v_task : @bridge.V,
      v_run : @bridge.V,
      v_id : @bridge.V,
      v_command : @bridge.V,
    ) => {
      match
        @bridge.attempt(() => {
          let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
            v_back,
          ])
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.list([
                            @bridge.value("http:"),
                            @bridge.value("https:"),
                          ]),
                          "includes",
                          [@bridge.get(v_url, "protocol")],
                        ),
                      ),
                    ),
                    () => @bridge.get(v_url, "username"),
                  ),
                  () => @bridge.get(v_url, "password"),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
                        @bridge.value("task"),
                      ]),
                      v_task,
                    ),
                  )
                },
              ),
            ) {
            return Some(@bridge.value(""))
          }
          @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
            @bridge.value("continuation_id"),
            v_id,
          ])
          |> ignore
          @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
            @bridge.value("continuation_command"),
            v_command,
          ])
          |> ignore
          @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
            @bridge.value("source_run"),
            v_run,
          ])
          |> ignore
          return Some(@bridge.get(v_url, "href"))
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("")
      }
      @bridge.missing
    }),
    [
      @bridge.value(back),
      @bridge.value(task),
      @bridge.value(run),
      @bridge.value(id),
      @bridge.value(command),
    ],
  ).cast()
}
