///|
struct WorkHumanRevisionState {
  enabled : Bool
  phase : String
  baseline : String
  draft : String
  base_digest : String
  current_content : String?
  operation : Json
  revision : Json
  request : Int32
  local_saved : Bool
  message : String
}

///|
enum WorkHumanRevisionMsg {
  RevisionOpen
  RevisionDraft(String)
  RevisionSave
  RevisionRebase
  RevisionCopy
  RevisionReplied(Int32, Int32, String, Result[Json, String])
  RevisionTimedOut(Int32, Int32)
}

///|
fn empty_work_human_revision(enabled~ : Bool = false) -> WorkHumanRevisionState {
  {
    enabled,
    phase: "idle",
    baseline: "",
    draft: "",
    base_digest: "",
    current_content: None,
    operation: Json::null(),
    revision: Json::null(),
    request: 0,
    local_saved: true,
    message: "",
  }
}

///|
fn work_human_revision_key(target : WorkHandoffTarget, output : Json) -> String {
  "moondesk.human-revision-editor.v1:" +
  ({ "source": work_continuation_source(target), "output": output } : Json).stringify()
}

///|
fn work_human_revision_source_matches(
  target : WorkHandoffTarget,
  source : Json,
) -> Bool {
  ["task_id", "run_id", "session_id", "original_command_id"].all(key => {
    handoff_field(source, key) ==
    handoff_field(work_continuation_source(target), key)
  }) &&
  handoff_normalize_root(handoff_text(source, "book_root")) ==
  handoff_normalize_root(target.book_root)
}

///|
fn work_human_revision_local_body(
  target : WorkHandoffTarget,
  output : Json,
  state : WorkHumanRevisionState,
) -> Json {
  {
    "schema": "moondesk.human-revision-draft.v1",
    "source": work_continuation_source(target),
    "output": output,
    "baseline_base64": work_human_revision_encode(state.baseline),
    "draft_base64": work_human_revision_encode(state.draft),
    "base_digest": state.base_digest,
    "operation_id": handoff_text(state.operation, "revision_id"),
  }
}

///|
fn work_human_revision_remember(
  target : WorkHandoffTarget,
  output : Json,
  state : WorkHumanRevisionState,
) -> WorkHumanRevisionState {
  let saved = work_human_revision_write(
    work_human_revision_key(target, output),
    work_human_revision_local_body(target, output, state).stringify(),
  )
  { ..state, local_saved: saved, }
}

///|
fn work_human_revision_restore(
  target : WorkHandoffTarget,
  output : Json,
  enabled : Bool,
) -> WorkHumanRevisionState {
  let empty = empty_work_human_revision(enabled~)
  if output is Null {
    return empty
  }
  let saved = @json.parse(
    work_human_revision_read(work_human_revision_key(target, output)),
  ) catch {
    _ => Json::null()
  }
  guard saved
    is {
      "schema": String("moondesk.human-revision-draft.v1"),
      "baseline_base64": String(encoded_baseline),
      "draft_base64": String(encoded_draft),
      ..
    } &&
    work_human_revision_source_matches(target, handoff_field(saved, "source")) &&
    handoff_field(saved, "output") == output else {
    return empty
  }
  let decoded_baseline = @json.parse(
    work_human_revision_decode_json(encoded_baseline),
  ) catch {
    _ => Json::null()
  }
  let decoded_draft = @json.parse(
    work_human_revision_decode_json(encoded_draft),
  ) catch {
    _ => Json::null()
  }
  guard decoded_baseline is String(baseline) && decoded_draft is String(draft) else {
    return empty
  }
  let id = handoff_text(saved, "operation_id")
  let valid_operation = id != ""
  let operation = work_human_revision_request(
    target,
    output,
    { ..empty, baseline, draft, },
    id,
  )
  {
    ..empty,
    baseline,
    draft,
    base_digest: handoff_text(saved, "base_digest"),
    operation: if valid_operation {
      operation
    } else {
      Json::null()
    },
    phase: if valid_operation {
      "retry"
    } else {
      "editing"
    },
    message: if valid_operation {
      "The exact operation and draft were restored. Capture may already exist; return confirmation is pending native identity verification."
    } else {
      "Your unsaved human edit was restored from this browser."
    },
  }
}

///|
fn work_human_revision_request(
  target : WorkHandoffTarget,
  output : Json,
  state : WorkHumanRevisionState,
  id : String,
) -> Json {
  {
    "operation": "save",
    "revision_id": id,
    "source": work_continuation_source(target),
    "output": output,
    "expected_content": state.baseline,
    "content": state.draft,
  }
}

///|
fn work_human_revision_saved_matches(
  target : WorkHandoffTarget,
  canonical : WorkHandoffCanonical,
  output : Json,
  operation : Json,
  payload : Json,
) -> Bool {
  let revision = handoff_field(payload, "revision")
  let content = handoff_field(revision, "content")
  handoff_text(payload, "schema") == "moondesk.human-revision-editor.v1" &&
  handoff_text(payload, "state") == "saved" &&
  handoff_field(payload, "content") == handoff_field(operation, "content") &&
  handoff_text(revision, "schema") == "moonproj.human-revision.v1" &&
  handoff_text(revision, "state") == "saved" &&
  handoff_text(revision, "revision_id") ==
  handoff_text(operation, "revision_id") &&
  handoff_text(revision, "task_id") == target.task_id &&
  handoff_text(revision, "original_run_id") == target.run_id &&
  handoff_text(revision, "session_id") == target.session_id &&
  handoff_text(revision, "original_command_id") == target.command_id &&
  handoff_normalize_root(handoff_text(revision, "workspace")) ==
  handoff_normalize_root(canonical.root_path) &&
  handoff_text(revision, "workspace_id") == canonical.workspace_id &&
  handoff_field(revision, "output") == output &&
  handoff_text(revision, "author_type") == "human" &&
  handoff_text(revision, "capture_scope") == "immutable_human_revision" &&
  handoff_text(handoff_field(revision, "base"), "scope") ==
  "current_workspace_bytes_at_edit" &&
  handoff_text(content, "path") ==
  ".moonsuite/products/moonproj/human-revisions/" +
  handoff_text(operation, "revision_id") +
  "/content.txt" &&
  handoff_text(content, "sha256").length() == 64 &&
  handoff_field(content, "size_bytes") ==
  ToJson::to_json(
    work_human_revision_utf8_length(handoff_text(operation, "content")),
  )
}

///|
#cfg(target="js")
fn work_human_revision_read(key : String) -> String {
  @bridge.invoke(
    @bridge.value((v_key : @bridge.V) => {
      match
        @bridge.attempt(() => {
          let v_raw : @bridge.V = @bridge.method_if(
            @bridge.get(@bridge.global("globalThis"), "localStorage"),
            "getItem",
            [v_key],
          )
          return Some(
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(@bridge.kind(v_raw)),
                      @bridge.value("string"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_raw, "length"),
                        @bridge.value(2097152),
                        "<=",
                      ),
                    )
                  },
                ),
              ) {
              v_raw
            } else {
              @bridge.value("null")
            },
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
fn work_human_revision_encode(value : String) -> String {
  @bridge.invoke(
    @bridge.value((v_value : @bridge.V) => {
      let v_bytes : @bridge.V = @bridge.call(
        @bridge.construct(@bridge.global("TextEncoder"), []),
        "encode",
        [v_value],
      )
      let mut v_raw : @bridge.V = @bridge.value("")
      {
        let mut v_start : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_start, @bridge.get(v_bytes, "length"), "<"),
                ),
              ) {
          ({
            v_raw = @bridge.add(
              v_raw,
              @bridge.call(
                @bridge.global("String"),
                "fromCharCode",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(v_bytes, "subarray", [
                      v_start,
                      @bridge.add(v_start, @bridge.value(8192)),
                    ]),
                  ]),
                ]),
              ),
            )
            v_raw
          })
          |> ignore
          ({
            v_start = @bridge.add(v_start, @bridge.value(8192))
            v_start
          })
          |> ignore
        }
      }
      return @bridge.invoke(@bridge.global("btoa"), [v_raw])
    }),
    [@bridge.value(value)],
  ).cast()
}

///|
#cfg(target="js")
fn work_human_revision_decode_json(value : String) -> String {
  @bridge.invoke(
    @bridge.value((v_value : @bridge.V) => {
      match
        @bridge.attempt(() => {
          return Some(
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.call(
                @bridge.construct(@bridge.global("TextDecoder"), [
                  @bridge.value("utf-8"),
                  @bridge.object([("fatal", @bridge.value(true))]),
                ]),
                "decode",
                [
                  @bridge.call(@bridge.global("Uint8Array"), "from", [
                    @bridge.invoke(@bridge.global("atob"), [v_value]),
                    @bridge.value((v_c : @bridge.V) => {
                      @bridge.call(v_c, "charCodeAt", [@bridge.value(0)])
                    }),
                  ]),
                ],
              ),
            ]),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("null")
      }
      @bridge.missing
    }),
    [@bridge.value(value)],
  ).cast()
}

///|
#cfg(target="js")
fn work_human_revision_write(key : String, value : String) -> Bool {
  @bridge.invoke(
    @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
      match
        @bridge.attempt(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_value, "length"),
                      @bridge.value(2097152),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return Some(@bridge.value(false))
          }
          @bridge.call(
            @bridge.get(@bridge.global("globalThis"), "localStorage"),
            "setItem",
            [v_key, v_value],
          )
          |> ignore
          return Some(
            @bridge.value(
              @bridge.equal(
                @bridge.call(
                  @bridge.get(@bridge.global("globalThis"), "localStorage"),
                  "getItem",
                  [v_key],
                ),
                v_value,
              ),
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value(false)
      }
      @bridge.missing
    }),
    [@bridge.value(key), @bridge.value(value)],
  ).cast()
}

///|
#cfg(target="js")
fn work_human_revision_utf8_length(value : String) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_value : @bridge.V) => {
      @bridge.get(
        @bridge.call(
          @bridge.construct(@bridge.global("TextEncoder"), []),
          "encode",
          [v_value],
        ),
        "length",
      )
    }),
    [@bridge.value(value)],
  ).cast()
}

///|
#cfg(target="js")
fn work_human_revision_location_editable() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.value(
          !@bridge.truth(@bridge.get(@bridge.global("globalThis"), "location")),
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.call(
                @bridge.construct(@bridge.global("URLSearchParams"), [
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "location"),
                    "search",
                  ),
                ]),
                "get",
                [@bridge.value("work_accepted")],
              ),
              @bridge.value("false"),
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
fn work_human_revision_download_url(value : String) -> String {
  @bridge.invoke(
    @bridge.value((v_value : @bridge.V) => {
      @bridge.add(
        @bridge.value("data:text/plain;charset=utf-8,"),
        @bridge.invoke(@bridge.global("encodeURIComponent"), [v_value]),
      )
    }),
    [@bridge.value(value)],
  ).cast()
}

///|
#cfg(target="js")
fn work_human_revision_return_url(
  back : String,
  task : String,
  id : String,
) -> String {
  @bridge.invoke(
    @bridge.value((v_back : @bridge.V, v_task : @bridge.V, v_id : @bridge.V) => {
      match
        @bridge.attempt(() => {
          let v_u : @bridge.V = @bridge.construct(@bridge.global("URL"), [
            v_back,
          ])
          if @bridge.truth(
              @bridge.alternative(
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
                            [@bridge.get(v_u, "protocol")],
                          ),
                        ),
                      ),
                      () => @bridge.get(v_u, "username"),
                    ),
                    () => @bridge.get(v_u, "password"),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.call(@bridge.get(v_u, "searchParams"), "get", [
                          @bridge.value("task"),
                        ]),
                        v_task,
                      ),
                    )
                  },
                ),
                () => @bridge.value(!@bridge.truth(v_id)),
              ),
            ) {
            return Some(@bridge.value(""))
          }
          for
            item_165 in @bridge.entries(
              @bridge.list([
                @bridge.value("continuation_id"),
                @bridge.value("continuation_command"),
                @bridge.value("source_run"),
                @bridge.value("human_revision_id"),
              ]),
            ) {
            let v_k : @bridge.V = item_165
            @bridge.call(@bridge.get(v_u, "searchParams"), "delete", [v_k])
            |> ignore
          }
          @bridge.call(@bridge.get(v_u, "searchParams"), "set", [
            @bridge.value("human_revision_id"),
            v_id,
          ])
          |> ignore
          return Some(@bridge.get(v_u, "href"))
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("")
      }
      @bridge.missing
    }),
    [@bridge.value(back), @bridge.value(task), @bridge.value(id)],
  ).cast()
}

///|
fn work_human_revision_allow_departure(state : WorkHumanRevisionState) -> Bool {
  state.local_saved ||
  state.phase == "idle" ||
  state.phase == "saved" ||
  work_human_revision_confirm_leave()
}

///|
#cfg(target="js")
fn work_human_revision_confirm_leave() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.value(
              @bridge.kind(@bridge.get(@bridge.global("globalThis"), "confirm")),
            ),
            @bridge.value("function"),
          ),
        ),
        () => {
          @bridge.call(@bridge.global("globalThis"), "confirm", [
            @bridge.value(
              "This human edit is not saved in this browser. Cancel to keep it open and copy your text. Leave without saving?",
            ),
          ])
        },
      )
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn work_human_revision_unload_guard(unsaved : Bool) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_unsaved : @bridge.V) => {
        let v_key : @bridge.V = @bridge.value("__moondeskHumanRevisionUnload")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "addEventListener",
                    ),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "removeEventListener",
                      ),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.invoke(@bridge.global("Boolean"), [
                      @bridge.get(
                        @bridge.global("globalThis"),
                        @bridge.text(v_key),
                      ),
                    ]),
                    v_unsaved,
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.get(@bridge.global("globalThis"), @bridge.text(v_key)),
          ) {
          @bridge.call(@bridge.global("globalThis"), "removeEventListener", [
            @bridge.value("beforeunload"),
            @bridge.get(@bridge.global("globalThis"), @bridge.text(v_key)),
          ])
          |> ignore
          @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_key))
          |> ignore
        }
        if @bridge.truth(v_unsaved) {
          let v_fn : @bridge.V = @bridge.value((v_e : @bridge.V) => {
            @bridge.call(v_e, "preventDefault", []) |> ignore
            @bridge.put(v_e, "returnValue", @bridge.value("")) |> ignore
            @bridge.missing
          })
          @bridge.put(@bridge.global("globalThis"), @bridge.text(v_key), v_fn)
          |> ignore
          @bridge.call(@bridge.global("globalThis"), "addEventListener", [
            @bridge.value("beforeunload"),
            v_fn,
          ])
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(unsaved)],
    ),
  )
}
