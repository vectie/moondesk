///|
struct WorkResumeState {
  scope : String
  entries : Array[Json]
  status : String
  forgotten_read : String
}

///|
fn empty_work_resume() -> WorkResumeState {
  { scope: "", entries: [], status: "empty", forgotten_read: "", }
}

///|
fn work_resume_host_scope(
  response : Json,
  canonical : WorkHandoffCanonical,
) -> String {
  let scope = handoff_json_array(response, "resume_scope")
  if scope.length() != 5 ||
    !scope.all(value => {
      value is String(text) && text != "" && text.length() <= 8192
    }) ||
    scope[3] != ToJson::to_json(canonical.workspace_id) ||
    scope[4] != ToJson::to_json(canonical.root_path) {
    return ""
  }
  ToJson::to_json(scope).stringify()
}

///|
fn work_resume_scope(model : Model) -> String {
  if work_handoff_active(model) {
    return model.work_handoff.resume_scope
  }
  if model.workspace_suite_root_path == "" ||
    model.workspace_books_root_path == "" ||
    model.workspace_library_path == "" ||
    !model.workspaces.any(book => {
      book.id == model.selected_workspace_id && book.root_path != ""
    }) {
    return ""
  }
  desk_quick_access_scope(model)
}

///|
fn work_resume_key(scope : String) -> String {
  "moondesk.work-resume.v1:" + scope
}

///|
fn work_resume_entry_valid(entry : Json, scope : String) -> Bool {
  guard entry is Object(fields) && fields.length() == 4 else { return false }
  let query = handoff_text(entry, "query")
  query != "" &&
  query.length() <= 32768 &&
  handoff_text(entry, "title") != "" &&
  handoff_text(entry, "title").length() <= 200 &&
  handoff_text(entry, "observed") != "" &&
  handoff_text(entry, "observed").length() <= 160 &&
  handoff_text(entry, "schema") == "moondesk.work-resume-entry.v1" &&
  work_resume_checked_query(query, scope) == query
}

///|
fn work_resume_load(scope : String) -> WorkResumeState {
  if scope == "" {
    return { ..empty_work_resume(), status: "unavailable", }
  }
  let raw = work_continuation_draft_read(work_resume_key(scope))
  if raw == "unavailable" {
    return { ..empty_work_resume(), scope, status: "unavailable", }
  }
  if raw == "missing" {
    return { ..empty_work_resume(), scope, status: "empty", }
  }
  let saved = @json.parse(raw) catch { _ => Json::null() }
  guard saved is Object(fields) &&
    fields.length() == 3 &&
    handoff_text(saved, "schema") == "moondesk.work-resume.v1" &&
    handoff_text(saved, "scope") == scope &&
    handoff_field(saved, "entries") is Array(items) &&
    items.length() <= 12 else {
    return { ..empty_work_resume(), scope, status: "invalid", }
  }
  let entries : Array[Json] = []
  for item in items {
    if !work_resume_entry_valid(item, scope) ||
      entries.any(old => {
        handoff_text(old, "query") == handoff_text(item, "query")
      }) {
      return { ..empty_work_resume(), scope, status: "invalid", }
    }
    entries.push(item)
  }
  { ..empty_work_resume(), scope, entries, status: "saved", }
}

///|
fn work_resume_save(
  state : WorkResumeState,
  entries : Array[Json],
) -> WorkResumeState {
  let body : Json = {
    "schema": "moondesk.work-resume.v1",
    "scope": state.scope,
    "entries": entries,
  }
  if work_continuation_draft_write(
      work_resume_key(state.scope),
      body.stringify(),
    ) {
    { ..state, entries, status: "saved", }
  } else {
    // A failed write must not pretend that a forgotten item is removed.
    { ..state, status: "storage_failed", }
  }
}

///|
fn work_resume_capture(
  model : Model,
  state : WorkResumeState,
) -> WorkResumeState {
  let handoff = model.work_handoff
  guard handoff.target is Some(target) &&
    handoff.canonical is Some(canonical) &&
    handoff.phase == "ready" &&
    state.scope != "" else {
    return state
  }
  if !(handoff.output_hint is Null) &&
    handoff_text(handoff.output, "state") != "ready" {
    return state
  }
  let query = work_resume_make_query(
    target,
    handoff.continuation.enabled,
    handoff.output_hint,
  )
  if state.forgotten_read ==
    work_resume_read_identity(query, handoff.generation) {
    return state
  }
  let title = if !(handoff.output_hint is Null) {
    "Output · " + handoff_text(handoff.output_hint, "path")
  } else {
    match handoff.session {
      Some(session) if session.title.trim().to_owned() != "" => session.title
      _ => @desk.display_name(canonical.root_path) + " · captured work"
    }
  }
  let entry : Json = {
    "schema": "moondesk.work-resume-entry.v1",
    "query": query,
    "title": work_resume_label(title, 200),
    "observed": work_resume_label(
      canonical.claim_status + " / " + handoff_display(canonical.receipt_status),
      160,
    ),
  }
  if !work_resume_entry_valid(entry, state.scope) {
    return state
  }
  // Another tab may have resolved work since this screen was rendered.
  let latest = work_resume_load(state.scope)
  if latest.status == "unavailable" {
    return { ..state, status: "unavailable", }
  }
  let entries = [entry] +
    latest.entries.filter(old => handoff_text(old, "query") != query)
  work_resume_save(
    latest,
    entries[:Int32::min(entries.length(), 12)].to_owned(),
  )
}

///|
fn sync_work_resume(previous : Model, model : Model, msg : Msg) -> Model {
  let scope = work_resume_scope(model)
  let state = if model.work_resume.scope != scope {
    work_resume_load(scope)
  } else {
    model.work_resume
  }
  let state = match msg {
    WorkHandoff(Resolved(generation, Ok(_))) if previous.work_handoff.phase ==
      "loading" &&
      previous.work_handoff.generation == generation &&
      model.work_handoff.generation == generation &&
      model.work_handoff.phase == "ready" => work_resume_capture(model, state)
    _ => state
  }
  { ..model, work_resume: state, }
}

///|
fn forget_resumable_work(
  model : Model,
  scope : String,
  query : String?,
) -> Model {
  if scope == "" ||
    scope != work_resume_scope(model) ||
    scope != model.work_resume.scope {
    return model
  }
  let current = {
    ..work_resume_load(scope),
    forgotten_read: model.work_resume.forgotten_read,
  }
  if current.status == "unavailable" {
    return { ..model, work_resume: current, }
  }
  let entries = match query {
    Some(query) =>
      current.entries.filter(entry => handoff_text(entry, "query") != query)
    None => []
  }
  let saved = work_resume_save(current, entries)
  // A successful forget is newer than a read already in flight. Ignore only
  // that route/request's later capture, not a fresh explicit refresh.
  let saved = if saved.status == "saved" &&
    model.work_handoff.phase == "loading" &&
    model.work_handoff.target is Some(target) {
    let pending = work_resume_make_query(
      target,
      model.work_handoff.continuation.enabled,
      model.work_handoff.output_hint,
    )
    if query is None || query == Some(pending) {
      {
        ..saved,
        forgotten_read: work_resume_read_identity(
          pending,
          model.work_handoff.generation,
        ),
      }
    } else {
      saved
    }
  } else {
    saved
  }
  { ..model, work_resume: saved, }
}

///|
fn work_resume_read_identity(query : String, generation : Int32) -> String {
  query + "\n" + generation.to_string()
}

///|
fn work_resume_make_query(
  target : WorkHandoffTarget,
  follow_up : Bool,
  output : Json,
) -> String {
  work_resume_query_raw(
    handoff_target_query(
      target.task_id,
      target.run_id,
      target.session_id,
      target.command_id,
      target.book_root,
      target.return_to,
    ),
    follow_up,
    handoff_text(output, "command_id"),
    handoff_text(output, "path"),
    handoff_text(output, "evidence_id"),
  )
}

///|
#cfg(target="js")
fn work_resume_label(value : String, limit : Int32) -> String {
  @bridge.invoke(
    @bridge.value((v_value : @bridge.V, v_limit : @bridge.V) => {
      @bridge.call(
        @bridge.call(v_value, "replace", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("[\\u0000-\\u001f\\u007f]"),
            @bridge.value("g"),
          ]),
          @bridge.value(" "),
        ]),
        "slice",
        [@bridge.value(0), v_limit],
      )
    }),
    [@bridge.value(value), @bridge.value(limit)],
  ).cast()
}

///|
/// The saved route is same-page only. Do not retain arbitrary return URL query
/// parameters/fragments, workspaces, credentials, content or execution state.
#cfg(target="js")
fn work_resume_query_raw(
  target : String,
  follow_up : Bool,
  command : String,
  path : String,
  evidence : String,
) -> String {
  @bridge.invoke(
    @bridge.value((
      v_target : @bridge.V,
      v_follow_up : @bridge.V,
      v_command : @bridge.V,
      v_path : @bridge.V,
      v_evidence : @bridge.V,
    ) => {
      let v_p : @bridge.V = @bridge.construct(
        @bridge.global("URLSearchParams"),
        [v_target],
      )
      let v_back : @bridge.V = @bridge.call(v_p, "get", [
        @bridge.value("return_to"),
      ])
      match
        @bridge.attempt(() => {
          let v_u : @bridge.V = @bridge.construct(@bridge.global("URL"), [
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
                      @bridge.call(v_p, "get", [@bridge.value("work_task")]),
                    ),
                  )
                },
              ),
            ) {
            return Some(
              @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), []),
              ),
            )
          }
          @bridge.put(v_u, "search", @bridge.value("")) |> ignore
          @bridge.put(v_u, "hash", @bridge.value("")) |> ignore
          @bridge.call(@bridge.get(v_u, "searchParams"), "set", [
            @bridge.value("task"),
            @bridge.call(v_p, "get", [@bridge.value("work_task")]),
          ])
          |> ignore
          @bridge.call(v_p, "set", [
            @bridge.value("return_to"),
            @bridge.get(v_u, "href"),
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) =>
          @bridge.call(v_p, "set", [
            @bridge.value("return_to"),
            @bridge.value(""),
          ])
          |> ignore
      }
      @bridge.call(v_p, "set", [
        @bridge.value("work_mode"),
        if @bridge.truth(v_follow_up) {
          @bridge.value("follow_up")
        } else {
          @bridge.value("inspect")
        },
      ])
      |> ignore
      if @bridge.truth(
          @bridge.and_then(@bridge.and_then(v_command, () => v_path), () =>
            v_evidence),
        ) {
        @bridge.call(v_p, "set", [
          @bridge.value("work_output_command"),
          v_command,
        ])
        |> ignore
        @bridge.call(v_p, "set", [@bridge.value("work_output_path"), v_path])
        |> ignore
        @bridge.call(v_p, "set", [
          @bridge.value("work_output_evidence"),
          v_evidence,
        ])
        |> ignore
      }
      return @bridge.add(@bridge.value("?"), @bridge.call(v_p, "toString", []))
    }),
    [
      @bridge.value(target),
      @bridge.value(follow_up),
      @bridge.value(command),
      @bridge.value(path),
      @bridge.value(evidence),
    ],
  ).cast()
}

///|
#cfg(target="js")
fn work_resume_checked_query(query : String, scope : String) -> String {
  @bridge.invoke(
    @bridge.value((v_query : @bridge.V, v_scope : @bridge.V) => {
      match
        @bridge.attempt(() => {
          let v_identity : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "parse",
            [v_scope],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        v_identity,
                      ]),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_identity, "length"),
                        @bridge.value(5),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_identity, "every", [
                        @bridge.value((v_x : @bridge.V) => {
                          @bridge.and_then(
                            @bridge.and_then(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.value(@bridge.kind(v_x)),
                                  @bridge.value("string"),
                                ),
                              ),
                              () => v_x,
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.get(v_x, "length"),
                                  @bridge.value(8192),
                                  "<=",
                                ),
                              )
                            },
                          )
                        }),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return Some(@bridge.value(""))
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_query, "startsWith", [@bridge.value("?")]),
                  ),
                ),
                () => @bridge.call(v_query, "includes", [@bridge.value("#")]),
              ),
            ) {
            return Some(@bridge.value(""))
          }
          let v_p : @bridge.V = @bridge.construct(
            @bridge.global("URLSearchParams"),
            [v_query],
          )
          let v_keys : @bridge.V = @bridge.list([
            @bridge.value("work_task"),
            @bridge.value("work_run"),
            @bridge.value("session"),
            @bridge.value("command"),
            @bridge.value("book_root"),
            @bridge.value("return_to"),
            @bridge.value("work_mode"),
          ])
          let v_output : @bridge.V = @bridge.list([
            @bridge.value("work_output_command"),
            @bridge.value("work_output_path"),
            @bridge.value("work_output_evidence"),
          ])
          if @bridge.truth(
              @bridge.alternative(
                @bridge.call(
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.call(v_p, "keys", []),
                      ]),
                    ]),
                  ),
                  "some",
                  [
                    @bridge.value((v_k : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(v_keys, "includes", [v_k]),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(v_output, "includes", [v_k]),
                            ),
                          )
                        },
                      )
                    }),
                  ],
                ),
                () => {
                  @bridge.call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.construct(@bridge.global("Set"), [
                            @bridge.call(v_p, "keys", []),
                          ]),
                        ]),
                      ]),
                    ),
                    "some",
                    [
                      @bridge.value((v_k : @bridge.V) => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.call(v_p, "getAll", [v_k]),
                              "length",
                            ),
                            @bridge.value(1),
                          ),
                        )
                      }),
                    ],
                  )
                },
              ),
            ) {
            return Some(@bridge.value(""))
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.call(v_keys, "some", [
                  @bridge.value((v_k : @bridge.V) => {
                    @bridge.value(
                      !@bridge.truth(@bridge.call(v_p, "has", [v_k])),
                    )
                  }),
                ]),
                () => {
                  @bridge.call(
                    @bridge.call(v_keys, "filter", [
                      @bridge.value((v_k : @bridge.V) => {
                        @bridge.value(
                          !@bridge.equal(v_k, @bridge.value("return_to")),
                        )
                      }),
                    ]),
                    "some",
                    [
                      @bridge.value((v_k : @bridge.V) => {
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(@bridge.call(v_p, "get", [v_k])),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.get(
                                    @bridge.call(v_p, "get", [v_k]),
                                    "length",
                                  ),
                                  @bridge.value(8192),
                                  ">",
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.call(
                              @bridge.construct(@bridge.global("RegExp"), [
                                @bridge.value("[\\u0000-\\u001f\\u007f]"),
                                @bridge.value(""),
                              ]),
                              "test",
                              [@bridge.call(v_p, "get", [v_k])],
                            )
                          },
                        )
                      }),
                    ],
                  )
                },
              ),
            ) {
            return Some(@bridge.value(""))
          }
          let v_root : @bridge.V = @bridge.call(v_p, "get", [
            @bridge.value("book_root"),
          ])
          let v_normalized : @bridge.V = @bridge.value((v_s : @bridge.V) => {
            @bridge.alternative(
              @bridge.call(v_s, "replace", [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("\\/+$"),
                  @bridge.value(""),
                ]),
                @bridge.value(""),
              ]),
              () => @bridge.value("/"),
            )
          })
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(v_root, "startsWith", [@bridge.value("/")]),
                      ),
                    ),
                    () => {
                      @bridge.call(
                        @bridge.call(v_root, "split", [@bridge.value("/")]),
                        "some",
                        [
                          @bridge.value((v_x : @bridge.V) => {
                            @bridge.alternative(
                              @bridge.value(
                                @bridge.equal(v_x, @bridge.value(".")),
                              ),
                              () => {
                                @bridge.value(
                                  @bridge.equal(v_x, @bridge.value("..")),
                                )
                              },
                            )
                          }),
                        ],
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.invoke(v_normalized, [v_root]),
                        @bridge.invoke(v_normalized, [
                          @bridge.get(
                            v_identity,
                            @bridge.text(@bridge.value(4)),
                          ),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.list([
                          @bridge.value("inspect"),
                          @bridge.value("follow_up"),
                        ]),
                        "includes",
                        [@bridge.call(v_p, "get", [@bridge.value("work_mode")])],
                      ),
                    ),
                  )
                },
              ),
            ) {
            return Some(@bridge.value(""))
          }
          let v_back : @bridge.V = @bridge.call(v_p, "get", [
            @bridge.value("return_to"),
          ])
          if @bridge.truth(v_back) {
            let v_u : @bridge.V = @bridge.construct(@bridge.global("URL"), [
              v_back,
            ])
            if @bridge.truth(
                @bridge.alternative(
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
                      () => @bridge.get(v_u, "hash"),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.call(
                            @bridge.list(
                              @bridge.spread([
                                @bridge.call(@bridge.global("Array"), "from", [
                                  @bridge.call(
                                    @bridge.get(v_u, "searchParams"),
                                    "keys",
                                    [],
                                  ),
                                ]),
                              ]),
                            ),
                            "join",
                            [@bridge.value(",")],
                          ),
                          @bridge.value("task"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.call(@bridge.get(v_u, "searchParams"), "get", [
                          @bridge.value("task"),
                        ]),
                        @bridge.call(v_p, "get", [@bridge.value("work_task")]),
                      ),
                    )
                  },
                ),
              ) {
              return Some(@bridge.value(""))
            }
          }
          if @bridge.truth(
              @bridge.call(v_output, "some", [
                @bridge.value((v_k : @bridge.V) => {
                  @bridge.call(v_p, "has", [v_k])
                }),
              ]),
            ) {
            if @bridge.truth(
                @bridge.call(v_output, "some", [
                  @bridge.value((v_k : @bridge.V) => {
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.call(v_p, "get", [v_k])),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(
                              @bridge.call(v_p, "get", [v_k]),
                              "length",
                            ),
                            @bridge.value(8192),
                            ">",
                          ),
                        )
                      },
                    )
                  }),
                ]),
              ) {
              return Some(@bridge.value(""))
            }
            let v_path : @bridge.V = @bridge.call(v_p, "get", [
              @bridge.value("work_output_path"),
            ])
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.call(v_path, "startsWith", [@bridge.value("/")]),
                      () => {
                        @bridge.call(v_path, "includes", [@bridge.value("\\")])
                      },
                    ),
                    () => {
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("[\\u0000-\\u001f\\u007f]"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [v_path],
                      )
                    },
                  ),
                  () => {
                    @bridge.call(
                      @bridge.call(v_path, "split", [@bridge.value("/")]),
                      "some",
                      [
                        @bridge.value((v_x : @bridge.V) => {
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(!@bridge.truth(v_x)),
                              () => {
                                @bridge.value(
                                  @bridge.equal(v_x, @bridge.value(".")),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                @bridge.equal(v_x, @bridge.value("..")),
                              )
                            },
                          )
                        }),
                      ],
                    )
                  },
                ),
              ) {
              return Some(@bridge.value(""))
            }
          }
          return Some(
            @bridge.add(@bridge.value("?"), @bridge.call(v_p, "toString", [])),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("")
      }
      @bridge.missing
    }),
    [@bridge.value(query), @bridge.value(scope)],
  ).cast()
}
