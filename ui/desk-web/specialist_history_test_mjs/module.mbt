///|
/// ui/rabbita-desk/specialist-history.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_instance : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_setup_conversation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_flush_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_local_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_prepared_history_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_seed_history_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_explicitly_resume_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  v_setup_conversation.val = @bridge.value(() => {
    let v_view : @bridge.V = @bridge.get(v_runtime.val, "instance")
    let v_server_state : @bridge.V = @bridge.object([
      ("workspace_id", @bridge.value("weekly")),
      ("task_id", @bridge.value("weekly-demo")),
      ("workspace_mode", @bridge.value("Wiki")),
      ("selected_document", @bridge.value("weekly.md")),
      ("request_status", @bridge.value("ready")),
      (
        "chat",
        @bridge.list([
          @bridge.object([
            ("role", @bridge.value("user")),
            ("content", @bridge.value("Report")),
          ]),
        ]),
      ),
    ])
    @bridge.call(v_view, "set_serverState", [v_server_state]) |> ignore
    @bridge.call(v_view, "set_pendingTaskTransition", [@bridge.null_value])
    |> ignore
    @bridge.call(v_view, "set_lastThreadPersistenceFingerprint", [
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(
      @bridge.get(v_instance.val, "serverThreadsByWorkspace"),
      "set",
      [
        @bridge.value("weekly"),
        @bridge.list([
          @bridge.call(v_instance.val, "normalizeServerThread", [
            @bridge.object([
              ("conversation_id", @bridge.value("weekly-demo")),
              ("title", @bridge.value("Weekly")),
              ("revision", @bridge.value(5)),
              ("document_path", @bridge.value("weekly.md")),
              (
                "entries",
                @bridge.call(@bridge.get(v_server_state, "chat"), "slice", []),
              ),
            ]),
          ]),
        ]),
      ],
    )
    |> ignore
    return v_server_state
  })
  v_flush_fixture.val = @bridge.value(() => {
    @bridge.call(@bridge.global("globalThis"), "clearTimeout", [
      @bridge.call(v_instance.val, "get_pendingConversationWriteTimer", []),
    ])
    |> ignore
    return @bridge.call(v_instance.val, "flushConversation", [
      @bridge.value("weekly::weekly-demo"),
    ])
  })
  v_local_fixture.val = @bridge.value(() => {
    return @bridge.get(
      @bridge.call(v_instance.val, "readStored", [
        @bridge.get(@bridge.get(v_instance.val, "storageKeys"), "threads"),
        @bridge.object([]),
      ]),
      "weekly",
    )
  })
  v_set_prepared_history_fixture.val = @bridge.value((
    arg_0 : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_prompt : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("Exact specialist brief")
    })
    let v_has_context : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(true)
    })
    @bridge.call(v_instance.val, "set_serverState", [
      @bridge.object([
        ("workspace_id", @bridge.value("specialist-book")),
        ("workspace_mode", @bridge.value("Wiki")),
        ("selected_document", @bridge.value("")),
        ("task_id", @bridge.value("")),
        ("chat", @bridge.list([])),
        ("request_prompt", v_prompt),
        ("chat_draft_has_context", v_has_context),
        (
          "request_status",
          @bridge.value(
            "Example prepared. Review it and click Send to try your specialist.",
          ),
        ),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  v_seed_history_fixture.val = @bridge.value(() => {
    @bridge.call(
      @bridge.get(v_instance.val, "serverThreadsByWorkspace"),
      "set",
      [
        @bridge.value("specialist-book"),
        @bridge.list([
          @bridge.object([
            ("id", @bridge.value("previous-thread")),
            ("document", @bridge.value("")),
            ("archived", @bridge.value(false)),
            (
              "chat",
              @bridge.list([
                @bridge.object([
                  ("role", @bridge.value("user")),
                  ("content", @bridge.value("Unrelated previous work")),
                ]),
              ]),
            ),
          ]),
        ]),
      ],
    )
    |> ignore
    @bridge.missing
  })
  v_explicitly_resume_fixture.val = @bridge.value(() => {
    @bridge.call(v_instance.val, "emit", [
      @bridge.value("restore-thread"),
      @bridge.value("previous-thread"),
    ])
    |> ignore
    @bridge.missing
  })
  v_instance.val = @bridge.invoke(@bridge.get(bindings, "instantiate"), [
    @bridge.value("./workspace-features-runtime.js"),
    @bridge.global("globalThis"),
  ])
  v_runtime.val = @bridge.object([
    ("instance", v_instance.val),
    ("setupConversation", v_setup_conversation.val),
    ("flushFixture", v_flush_fixture.val),
    ("localFixture", v_local_fixture.val),
    ("setPreparedHistoryFixture", v_set_prepared_history_fixture.val),
    ("seedHistoryFixture", v_seed_history_fixture.val),
    ("explicitlyResumeFixture", v_explicitly_resume_fixture.val),
    (
      "persistCurrentThread",
      @bridge.get(v_instance.val, "persistCurrentThread"),
    ),
    ("currentThreads", @bridge.get(v_instance.val, "currentThreads")),
    (
      "pendingConversationWrites",
      @bridge.get(v_instance.val, "pendingConversationWrites"),
    ),
    (
      "maybeRestoreFixture",
      @bridge.get(v_instance.val, "maybeRestoreCurrentThread"),
    ),
    ("loadHistoryFixture", @bridge.get(v_instance.val, "loadServerThreads")),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "prepared specialist survives cached and late server history; automatic restore remains distinct from deliberate Resume",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_keys : @bridge.V = @bridge.list([
          @bridge.value("document"),
          @bridge.value("HTMLElement"),
          @bridge.value("fetch"),
          @bridge.value("__moondeskWorkspaceFeaturesDispatch"),
        ])
        let v_prior : @bridge.V = @bridge.checked_call(v_keys, "map", [
          @bridge.value((v_key : @bridge.V) => {
            @bridge.list([
              v_key,
              @bridge.call(
                @bridge.global("Object"),
                "getOwnPropertyDescriptor",
                [@bridge.global("globalThis"), v_key],
              ),
            ])
          }),
        ])
        let v_calls : @bridge.V = @bridge.list([])
        let mut v_resolve_history : @bridge.V = @bridge.missing
        @bridge.checked_call(@bridge.global("Object"), "assign", [
          @bridge.global("globalThis"),
          @bridge.object([
            (
              "document",
              @bridge.object([
                ("querySelector", @bridge.value(() => @bridge.null_value)),
              ]),
            ),
            (
              "HTMLElement",
              @bridge.factory(_ => {
                let instance_2636 = @bridge.call(
                  @bridge.global("Object"),
                  "create",
                  [@bridge.get(@bridge.global("Object"), "prototype")],
                )
                instance_2636
              }),
            ),
            (
              "fetch",
              @bridge.value(() => {
                @bridge.construct(@bridge.global("Promise"), [
                  @bridge.value((v_resolve : @bridge.V) => {
                    ({
                      v_resolve_history = v_resolve
                      v_resolve_history
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ])
              }),
            ),
            (
              "__moondeskWorkspaceFeaturesDispatch",
              @bridge.variadic(
                @bridge.value((v_args : @bridge.V) => {
                  @bridge.call(v_calls, "push", [v_args])
                }),
              ),
            ),
          ]),
        ])
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_runtime.val, "setPreparedHistoryFixture", [])
            |> ignore
            @bridge.checked_call(v_runtime.val, "seedHistoryFixture", [])
            |> ignore
            @bridge.checked_call(v_runtime.val, "maybeRestoreFixture", [])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_calls, "length"),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(v_runtime.val, "loadHistoryFixture", [])
            |> ignore
            @bridge.checked_invoke(v_resolve_history, [
              @bridge.object([
                ("ok", @bridge.value(true)),
                (
                  "json",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      @bridge.object([
                        (
                          "conversations",
                          @bridge.list([
                            @bridge.object([
                              (
                                "conversation_id",
                                @bridge.value("previous-thread"),
                              ),
                              ("document_path", @bridge.value("")),
                              ("archived", @bridge.value(false)),
                              (
                                "entries",
                                @bridge.list([
                                  @bridge.object([
                                    ("role", @bridge.value("user")),
                                    (
                                      "content",
                                      @bridge.value(
                                        "Old unrelated conversation",
                                      ),
                                    ),
                                  ]),
                                ]),
                              ),
                            ]),
                          ]),
                        ),
                      ])
                    })
                  }),
                ),
              ]),
            ])
            |> ignore
            {
              let mut v_i : @bridge.V = @bridge.value(0)
              while @bridge.truth(
                      @bridge.value(@bridge.compare(v_i, @bridge.value(8), "<")),
                    ) {
                @bridge.resolve(
                  @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
                )
                |> ignore
                ({
                  let prior = v_i
                  ({
                    v_i = @bridge.add(v_i, @bridge.value(1))
                    v_i
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
            }
            @bridge.checked_call(v_runtime.val, "maybeRestoreFixture", [])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_calls, "length"),
              @bridge.value(0),
              @bridge.value(
                "late history may not erase prepared text or references",
              ),
            ])
            |> ignore
            @bridge.checked_call(v_runtime.val, "setPreparedHistoryFixture", [
              @bridge.value(""),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(v_runtime.val, "maybeRestoreFixture", [])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_calls, "length"),
              @bridge.value(0),
              @bridge.value(
                "selected knowledge survives even after the user clears the prompt",
              ),
            ])
            |> ignore
            @bridge.checked_call(v_runtime.val, "setPreparedHistoryFixture", [
              @bridge.value(""),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(v_runtime.val, "maybeRestoreFixture", [])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_calls, "length"),
              @bridge.value(1),
              @bridge.value("ordinary empty conversation still restores"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.list([
                @bridge.get(
                  @bridge.get(v_calls, @bridge.text(@bridge.value(0))),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.get(
                  @bridge.get(v_calls, @bridge.text(@bridge.value(0))),
                  @bridge.text(@bridge.value(1)),
                ),
              ]),
              @bridge.list([
                @bridge.value("restore-thread"),
                @bridge.value("previous-thread"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.get(
                    @bridge.get(v_calls, @bridge.text(@bridge.value(0))),
                    @bridge.text(@bridge.value(4)),
                  ),
                ]),
                "restore_kind",
              ),
              @bridge.value("automatic"),
            ])
            |> ignore
            @bridge.checked_call(v_runtime.val, "setPreparedHistoryFixture", [])
            |> ignore
            @bridge.checked_call(v_runtime.val, "explicitlyResumeFixture", [])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_calls, "length"),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.list([
                @bridge.get(
                  @bridge.get(v_calls, @bridge.text(@bridge.value(1))),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.get(
                  @bridge.get(v_calls, @bridge.text(@bridge.value(1))),
                  @bridge.text(@bridge.value(1)),
                ),
              ]),
              @bridge.list([
                @bridge.value("restore-thread"),
                @bridge.value("previous-thread"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.get(
                    @bridge.get(v_calls, @bridge.text(@bridge.value(1))),
                    @bridge.text(@bridge.value(4)),
                  ),
                ]),
                "restore_kind",
              ),
              @bridge.value("explicit"),
            ])
            |> ignore
            None
          })
          for item_4164 in @bridge.entries(v_prior) {
            let group_4175 : @bridge.V = item_4164
            let v_key : @bridge.V = @bridge.get(group_4175, "0")
            let v_descriptor : @bridge.V = @bridge.get(group_4175, "1")
            if @bridge.truth(v_descriptor) {
              @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
                @bridge.global("globalThis"),
                v_key,
                v_descriptor,
              ])
              |> ignore
            } else {
              @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_key))
              |> ignore
            }
          }
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "resuming a saved report is read-only, queued edits use the acknowledged revision, conflicts keep both copies",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_previous : @bridge.V = @bridge.checked_call(
          @bridge.list([
            @bridge.value("fetch"),
            @bridge.value("localStorage"),
            @bridge.value("document"),
            @bridge.value("HTMLElement"),
          ]),
          "map",
          [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.list([
                v_key,
                @bridge.call(
                  @bridge.global("Object"),
                  "getOwnPropertyDescriptor",
                  [@bridge.global("globalThis"), v_key],
                ),
              ])
            }),
          ],
        )
        let v_storage : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        let v_sent : @bridge.V = @bridge.list([])
        let mut v_release : @bridge.V = @bridge.missing
        let v_gate : @bridge.V = @bridge.checked_construct(
          @bridge.global("Promise"),
          [
            @bridge.value((v_resolve : @bridge.V) => {
              ({
                v_release = v_resolve
                v_release
              })
              |> ignore
              @bridge.missing
            }),
          ],
        )
        let v_state : @bridge.V = @bridge.checked_call(
          v_runtime.val,
          "setupConversation",
          [],
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              @bridge.value("localStorage"),
              @bridge.object([
                ("configurable", @bridge.value(true)),
                (
                  "value",
                  @bridge.object([
                    (
                      "getItem",
                      @bridge.value((v_key : @bridge.V) => {
                        @bridge.call(v_storage, "get", [v_key])
                      }),
                    ),
                    (
                      "setItem",
                      @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
                        @bridge.call(v_storage, "set", [v_key, v_value])
                      }),
                    ),
                  ]),
                ),
              ]),
            ])
            |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "document",
              @bridge.object([
                ("querySelector", @bridge.value(() => @bridge.null_value)),
              ]),
            )
            |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "HTMLElement",
              @bridge.factory(_ => {
                let instance_5023 = @bridge.call(
                  @bridge.global("Object"),
                  "create",
                  [@bridge.get(@bridge.global("Object"), "prototype")],
                )
                instance_5023
              }),
            )
            |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "fetch",
              @bridge.value((_v__ : @bridge.V, v_options : @bridge.V) => {
                @bridge.promise(() => {
                  let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
                  v_body.val = @bridge.checked_call(
                    @bridge.global("JSON"),
                    "parse",
                    [@bridge.get(v_options, "body")],
                  )
                  @bridge.checked_call(v_sent, "push", [
                    @bridge.get(v_body.val, "expected_revision"),
                  ])
                  |> ignore
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_sent, "length"),
                          @bridge.value(1),
                        ),
                      ),
                    ) {
                    @bridge.resolve(v_gate) |> ignore
                  }
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_sent, "length"),
                          @bridge.value(3),
                        ),
                      ),
                    ) {
                    return @bridge.object([
                      ("status", @bridge.value(409)),
                      (
                        "json",
                        @bridge.value(() => {
                          @bridge.promise(() => {
                            @bridge.object([
                              (
                                "conversation",
                                {
                                  let object_5280 = @bridge.object([])
                                  @bridge.call(
                                    @bridge.global("Object"),
                                    "assign",
                                    [object_5280, v_body.val],
                                  )
                                  |> ignore
                                  @bridge.put(
                                    object_5280,
                                    "revision",
                                    @bridge.value(8),
                                  )
                                  |> ignore
                                  @bridge.put(
                                    object_5280,
                                    "title",
                                    @bridge.value("Newer report"),
                                  )
                                  |> ignore
                                  @bridge.put(
                                    object_5280,
                                    "entries",
                                    @bridge.list([
                                      @bridge.object([
                                        ("role", @bridge.value("user")),
                                        (
                                          "content",
                                          @bridge.value("Independent edit"),
                                        ),
                                      ]),
                                    ]),
                                  )
                                  |> ignore
                                  object_5280
                                },
                              ),
                            ])
                          })
                        }),
                      ),
                    ])
                  }
                  return @bridge.object([
                    ("ok", @bridge.value(true)),
                    ("status", @bridge.value(200)),
                    (
                      "json",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          let object_5446 = @bridge.object([])
                          @bridge.call(@bridge.global("Object"), "assign", [
                            object_5446,
                            v_body.val,
                          ])
                          |> ignore
                          @bridge.put(
                            object_5446,
                            "revision",
                            @bridge.add(
                              @bridge.get(v_body.val, "expected_revision"),
                              @bridge.value(1),
                            ),
                          )
                          |> ignore
                          object_5446
                        })
                      }),
                    ),
                  ])
                })
              }),
            )
            |> ignore
            @bridge.checked_call(v_runtime.val, "persistCurrentThread", [])
            |> ignore
            @bridge.put(v_state, "request_prompt", @bridge.value("Unsent"))
            |> ignore
            @bridge.checked_call(v_runtime.val, "persistCurrentThread", [])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_runtime.val, "pendingConversationWrites"),
                "size",
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_call(v_runtime.val, "localFixture", []),
                  @bridge.text(@bridge.value(0)),
                ),
                "revision",
              ),
              @bridge.value(5),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(v_state, "chat"), "push", [
              @bridge.object([
                ("role", @bridge.value("user")),
                ("content", @bridge.value("First edit")),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_runtime.val, "persistCurrentThread", [])
            |> ignore
            let v_first : @bridge.V = @bridge.checked_call(
              v_runtime.val,
              "flushFixture",
              [],
            )
            @bridge.checked_call(@bridge.get(v_state, "chat"), "push", [
              @bridge.object([
                ("role", @bridge.value("user")),
                ("content", @bridge.value("Next edit")),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_runtime.val, "persistCurrentThread", [])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_runtime.val, "flushFixture", []),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_sent,
              @bridge.list([@bridge.value(5)]),
            ])
            |> ignore
            @bridge.checked_invoke(v_release, []) |> ignore
            @bridge.resolve(v_first) |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setImmediate"), [v_resolve])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_sent,
              @bridge.list([@bridge.value(5), @bridge.value(6)]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_call(v_runtime.val, "localFixture", []),
                  @bridge.text(@bridge.value(0)),
                ),
                "revision",
              ),
              @bridge.value(7),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.checked_call(v_runtime.val, "localFixture", []),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "position",
                ),
                "prompt",
              ),
              @bridge.value("Unsent"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(v_state, "chat"), "push", [
              @bridge.object([
                ("role", @bridge.value("user")),
                ("content", @bridge.value("Local change")),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_runtime.val, "persistCurrentThread", [])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_runtime.val, "flushFixture", []),
            )
            |> ignore
            let v_both : @bridge.V = @bridge.checked_call(
              v_runtime.val,
              "currentThreads",
              [],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.checked_call(v_both, "find", [
                      @bridge.value((v_t : @bridge.V) => {
                        @bridge.value(!@bridge.truth(@bridge.get(v_t, "draft")))
                      }),
                    ]),
                    "chat",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "content",
              ),
              @bridge.value("Independent edit"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.checked_call(v_both, "find", [
                      @bridge.value((v_t : @bridge.V) => {
                        @bridge.get(v_t, "draft")
                      }),
                    ]),
                    "chat",
                  ),
                  "at",
                  [@bridge.value(-@bridge.number(@bridge.value(1)))],
                ),
                "content",
              ),
              @bridge.value("Local change"),
            ])
            |> ignore
            @bridge.checked_call(v_runtime.val, "persistCurrentThread", [])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_runtime.val, "flushFixture", []),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_sent,
              @bridge.list([
                @bridge.value(5),
                @bridge.value(6),
                @bridge.value(7),
              ]),
            ])
            |> ignore
            None
          })
          @bridge.checked_invoke(v_release, []) |> ignore
          for item_6699 in @bridge.entries(v_previous) {
            let group_6710 : @bridge.V = item_6699
            let v_key : @bridge.V = @bridge.get(group_6710, "0")
            let v_descriptor : @bridge.V = @bridge.get(group_6710, "1")
            if @bridge.truth(v_descriptor) {
              @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
                @bridge.global("globalThis"),
                v_key,
                v_descriptor,
              ])
              |> ignore
            } else {
              @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_key))
              |> ignore
            }
          }
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
