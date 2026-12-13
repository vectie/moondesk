///|
/// ui/rabbita-desk/task-schedule-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_nodes : Ref[@bridge.V] = Ref(@bridge.missing)
  v__field.val = @bridge.factory(arguments => {
    let instance_286 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_286,
      "append",
      @bridge.variadic(
        @bridge.value((v_children : @bridge.V) => {
          @bridge.call(
            @bridge.get(instance_286, "children"),
            "push",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_children]),
            ]),
          )
          |> ignore
          @bridge.missing
        }),
      ),
    )
    |> ignore
    @bridge.put(
      instance_286,
      "replaceChildren",
      @bridge.variadic(
        @bridge.value((v_children : @bridge.V) => {
          @bridge.put(instance_286, "children", v_children) |> ignore
          @bridge.missing
        }),
      ),
    )
    |> ignore
    @bridge.put(
      instance_286,
      "setAttribute",
      @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
        @bridge.put(instance_286, @bridge.text(v_name), v_value) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.invoke(
      @bridge.value((v_tag : @bridge.V, arg_1 : @bridge.V, arg_2 : @bridge.V) => {
        let v_class_name : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value("")
        })
        let v_text : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value("")
        })
        @bridge.put(instance_286, "tagName", v_tag) |> ignore
        @bridge.put(instance_286, "className", v_class_name) |> ignore
        @bridge.put(instance_286, "textContent", v_text) |> ignore
        @bridge.put(instance_286, "children", @bridge.list([])) |> ignore
        @bridge.put(instance_286, "value", @bridge.value("")) |> ignore
        @bridge.missing
      }),
      arguments,
    )
    |> ignore
    instance_286
  })
  let v_el : @bridge.V = @bridge.variadic(
    @bridge.value((v_args : @bridge.V) => {
      @bridge.construct(
        v__field.val,
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
    }),
  )
  v_nodes.val = @bridge.value((v_root : @bridge.V) => {
    @bridge.list(
      @bridge.spread([
        @bridge.list([v_root]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(@bridge.get(v_root, "children"), "flatMap", [v_nodes.val]),
        ]),
      ]),
    )
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "editing a one-time schedule preserves its instant and does not duplicate task context",
    ),
    @bridge.value(() => {
      let v_when : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.call(@bridge.global("Date"), "now", [])) /
          @bridge.number(@bridge.value(1000)),
        ),
        @bridge.value(86400),
      )
      let v_draft : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "taskScheduleEditDraft"),
        [
          @bridge.object([
            ("id", @bridge.value("one")),
            ("title", @bridge.value("Report")),
            (
              "prompt",
              @bridge.value(
                "Write report\n\nSources in this MoonBook:\ninbox/source.csv\n\nUpdate these outputs and keep their paths:\ninbox/report.md",
              ),
            ),
            ("model", @bridge.value("provider/model")),
            ("next_due_at", v_when),
            ("interval_seconds", @bridge.value(86400)),
            ("repeat", @bridge.value(false)),
          ]),
          @bridge.object([]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_draft, "start"),
        @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
          v_when,
          @bridge.get(v_draft, "timezone"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_draft, "prompt"),
        @bridge.value("Write report"),
      ])
      |> ignore
      let v_payload : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "taskSchedulePayload"),
        [
          v_draft,
          @bridge.object([
            ("workspaceId", @bridge.value("book-a")),
            (
              "bundle",
              @bridge.object([
                (
                  "artifacts",
                  @bridge.list([
                    @bridge.object([("path", @bridge.value("inbox/report.md"))]),
                  ]),
                ),
              ]),
            ),
            (
              "thread",
              @bridge.object([
                (
                  "position",
                  @bridge.object([
                    ("files", @bridge.list([@bridge.value("inbox/source.csv")])),
                  ]),
                ),
              ]),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_payload, "action"),
        @bridge.value("update"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_payload, "repeat"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.alternative(
            @bridge.call(@bridge.get(v_payload, "prompt"), "match", [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Sources in this MoonBook:"),
                @bridge.value("g"),
              ]),
            ]),
            () => @bridge.list([]),
          ),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "schedule form saves a real request and retains its origin through refresh and retry",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_saved_fetch : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        let v_saved_storage : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "localStorage",
        )
        let v_values : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        let v_requests : @bridge.V = @bridge.list([])
        let mut v_unavailable : @bridge.V = @bridge.value(true)
        @bridge.put(
          @bridge.global("globalThis"),
          "localStorage",
          @bridge.object([
            (
              "getItem",
              @bridge.value((v_key : @bridge.V) => {
                @bridge.call(v_values, "get", [v_key])
              }),
            ),
            (
              "setItem",
              @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
                @bridge.call(v_values, "set", [v_key, v_value])
              }),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
            @bridge.promise(() => {
              @bridge.checked_call(v_requests, "push", [
                @bridge.object([
                  ("url", v_url),
                  (
                    "body",
                    @bridge.checked_call(@bridge.global("JSON"), "parse", [
                      @bridge.get(v_options, "body"),
                    ]),
                  ),
                ]),
              ])
              |> ignore
              return if @bridge.truth(v_unavailable) {
                @bridge.object([
                  ("ok", @bridge.value(false)),
                  ("status", @bridge.value(503)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([
                          ("message", @bridge.value("Owner unavailable")),
                        ])
                      })
                    }),
                  ),
                ])
              } else {
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([
                          (
                            "schedules",
                            @bridge.list([
                              @bridge.object([
                                (
                                  "id",
                                  @bridge.get(
                                    @bridge.get(
                                      @bridge.checked_call(v_requests, "at", [
                                        @bridge.value(
                                          -@bridge.number(@bridge.value(1)),
                                        ),
                                      ]),
                                      "body",
                                    ),
                                    "id",
                                  ),
                                ),
                              ]),
                            ]),
                          ),
                        ])
                      })
                    }),
                  ),
                ])
              }
            })
          }),
        )
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            let v_origin : @bridge.V = @bridge.object([
              ("workspaceId", @bridge.value("book-report")),
              ("model", @bridge.value("provider/model")),
              ("models", @bridge.list([@bridge.value("provider/model")])),
              (
                "bundle",
                @bridge.object([
                  ("title", @bridge.value("Weekly report")),
                  (
                    "artifacts",
                    @bridge.list([
                      @bridge.object([
                        ("path", @bridge.value("inbox/report.md")),
                      ]),
                    ]),
                  ),
                ]),
              ),
              (
                "thread",
                @bridge.object([
                  ("id", @bridge.value("report-chat")),
                  (
                    "position",
                    @bridge.object([
                      (
                        "files",
                        @bridge.list([@bridge.value("inbox/revenue.csv")]),
                      ),
                    ]),
                  ),
                  (
                    "chat",
                    @bridge.list([
                      @bridge.object([
                        ("role", @bridge.value("user")),
                        ("content", @bridge.value("Write the weekly report")),
                      ]),
                    ]),
                  ),
                ]),
              ),
            ])
            let mut v_root : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "renderTaskSchedule"),
              [
                v_origin,
                @bridge.object([
                  ("el", v_el),
                  ("onClose", @bridge.value(() => @bridge.missing)),
                ]),
              ],
            )
            let v_form : @bridge.V = @bridge.checked_call(
              @bridge.checked_invoke(v_nodes.val, [v_root]),
              "find",
              [
                @bridge.value((v_node : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_node, "tagName"),
                      @bridge.value("form"),
                    ),
                  )
                }),
              ],
            )
            @bridge.resolve(
              @bridge.checked_call(v_form, "onsubmit", [
                @bridge.object([
                  ("preventDefault", @bridge.value(() => @bridge.missing)),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_origin, "saved"),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_invoke(v_nodes.val, [v_root]),
                  "map",
                  [
                    @bridge.value((v_node : @bridge.V) => {
                      @bridge.get(v_node, "textContent")
                    }),
                  ],
                ),
                "join",
                [@bridge.value(" ")],
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Your draft is kept"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            let v_first_id : @bridge.V = @bridge.get(
              @bridge.get(
                @bridge.get(v_requests, @bridge.text(@bridge.value(0))),
                "body",
              ),
              "id",
            )
            ({
              v_unavailable = @bridge.value(false)
              v_unavailable
            })
            |> ignore
            ({
              v_root = @bridge.checked_invoke(
                @bridge.get(bindings, "renderTaskSchedule"),
                [
                  v_origin,
                  @bridge.object([
                    ("el", v_el),
                    ("onClose", @bridge.value(() => @bridge.missing)),
                  ]),
                ],
              )
              v_root
            })
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_invoke(v_nodes.val, [v_root]),
                  "find",
                  [
                    @bridge.value((v_node : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_node, "tagName"),
                          @bridge.value("form"),
                        ),
                      )
                    }),
                  ],
                ),
                "onsubmit",
                [
                  @bridge.object([
                    ("preventDefault", @bridge.value(() => @bridge.missing)),
                  ]),
                ],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_requests, @bridge.text(@bridge.value(1))),
                  "body",
                ),
                "id",
              ),
              v_first_id,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_requests, @bridge.text(@bridge.value(1))),
                  "body",
                ),
                "book_id",
              ),
              @bridge.value("book-report"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_requests, @bridge.text(@bridge.value(1))),
                  "body",
                ),
                "prompt",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("inbox\\/revenue.csv"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_requests, @bridge.text(@bridge.value(1))),
                  "body",
                ),
                "prompt",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("inbox\\/report.md"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            let v_binding : @bridge.V = @bridge.get(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                @bridge.checked_call(v_values, "get", [
                  @bridge.value("moondesk.task-schedules.v1"),
                ]),
              ]),
              @bridge.text(v_first_id),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_binding, "conversationId"),
              @bridge.value("report-chat"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_origin, "saved"),
              v_first_id,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.checked_invoke(v_nodes.val, [
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "renderTaskSchedule"),
                    [
                      v_origin,
                      @bridge.object([
                        ("el", v_el),
                        ("onClose", @bridge.value(() => @bridge.missing)),
                      ]),
                    ],
                  ),
                ]),
                "some",
                [
                  @bridge.value((v_node : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_node, "tagName"),
                        @bridge.value("form"),
                      ),
                    )
                  }),
                ],
              ),
              @bridge.value(false),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_saved_fetch)
          |> ignore
          @bridge.put(
            @bridge.global("globalThis"),
            "localStorage",
            v_saved_storage,
          )
          |> ignore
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
      "real MoonDesk proxy and MoonTown owner retain, update and finish schedule intent",
    ),
    @bridge.object([
      (
        "skip",
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.get(@bridge.global("process"), "env"),
              "MOONDESK_JOURNEY_API",
            ),
          ),
        ),
      ),
    ]),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_base : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("process"), "env"),
          "MOONDESK_JOURNEY_API",
        )
        let v_id : @bridge.V = @bridge.value(
          "journey-check-" +
          @bridge.text(@bridge.checked_call(@bridge.global("Date"), "now", [])) +
          "",
        )
        let v_post : @bridge.V = @bridge.value((v_payload : @bridge.V) => {
          @bridge.promise(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value(
                  "" + @bridge.text(v_base) + "/api/mooncode/schedules",
                ),
                @bridge.object([
                  ("method", @bridge.value("POST")),
                  (
                    "headers",
                    @bridge.object([
                      ("content-type", @bridge.value("application/json")),
                      ("origin", v_base),
                    ]),
                  ),
                  (
                    "body",
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      v_payload,
                    ]),
                  ),
                ]),
              ]),
            )
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_response, "ok"),
              @bridge.value(true),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_result,
              ]),
            ])
            |> ignore
            return v_result
          })
        })
        {
          let outcome = @bridge.attempt_async(() => {
            let v_created : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post, [
                @bridge.object([
                  ("action", @bridge.value("create")),
                  ("id", v_id),
                  ("book_id", @bridge.value("book-journey-check")),
                  ("title", @bridge.value("Weekly report check")),
                  (
                    "task_binding",
                    @bridge.object([
                      ("workspaceId", @bridge.value("book-journey-check")),
                      ("conversationId", @bridge.value("report-chat")),
                      ("title", @bridge.value("Weekly")),
                      (
                        "outputPaths",
                        @bridge.list([@bridge.value("inbox/report.md")]),
                      ),
                    ]),
                  ),
                  (
                    "prompt",
                    @bridge.value(
                      "Refresh inbox/report.md using inbox/revenue.csv",
                    ),
                  ),
                  ("model", @bridge.value("moongate/deepseek-v4.1-flash")),
                  ("interval_seconds", @bridge.value(604800)),
                  (
                    "next_due_at",
                    @bridge.add(
                      @bridge.checked_call(@bridge.global("Math"), "floor", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.checked_call(
                              @bridge.global("Date"),
                              "now",
                              [],
                            ),
                          ) /
                          @bridge.number(@bridge.value(1000)),
                        ),
                      ]),
                      @bridge.value(86400),
                    ),
                  ),
                  ("repeat", @bridge.value(false)),
                  ("recurrence", @bridge.value("weekly")),
                  ("timezone", @bridge.value("Asia/Shanghai")),
                ]),
              ]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(v_created, "schedules"),
                  "find",
                  [
                    @bridge.value((v_schedule : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(@bridge.get(v_schedule, "id"), v_id),
                      )
                    }),
                  ],
                ),
                "book_id",
              ),
              @bridge.value("book-journey-check"),
            ])
            |> ignore
            let v_loaded : @bridge.V = @bridge.resolve(
              @bridge.checked_call(
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    @bridge.value(
                      "" + @bridge.text(v_base) + "/api/mooncode/schedules",
                    ),
                  ]),
                ),
                "json",
                [],
              ),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(v_loaded, "schedules"),
                  "find",
                  [
                    @bridge.value((v_schedule : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(@bridge.get(v_schedule, "id"), v_id),
                      )
                    }),
                  ],
                ),
                "title",
              ),
              @bridge.value("Weekly report check"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "taskScheduleBindings"),
                    [@bridge.get(v_loaded, "schedules")],
                  ),
                  @bridge.text(v_id),
                ),
                "conversationId",
              ),
              @bridge.value("report-chat"),
            ])
            |> ignore
            let v_paused : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post, [
                @bridge.object([
                  ("action", @bridge.value("pause")),
                  ("id", v_id),
                ]),
              ]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(v_paused, "schedules"),
                  "find",
                  [
                    @bridge.value((v_schedule : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(@bridge.get(v_schedule, "id"), v_id),
                      )
                    }),
                  ],
                ),
                "enabled",
              ),
              @bridge.value(false),
            ])
            |> ignore
            let v_resumed : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post, [
                @bridge.object([
                  ("action", @bridge.value("resume")),
                  ("id", v_id),
                ]),
              ]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(v_resumed, "schedules"),
                  "find",
                  [
                    @bridge.value((v_schedule : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(@bridge.get(v_schedule, "id"), v_id),
                      )
                    }),
                  ],
                ),
                "enabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            let v_queued : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_post, [
                @bridge.object([
                  ("action", @bridge.value("run-now")),
                  ("id", v_id),
                ]),
              ]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_invoke(@bridge.global("Number"), [
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.get(v_queued, "schedules"),
                        "find",
                        [
                          @bridge.value((v_schedule : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(@bridge.get(v_schedule, "id"), v_id),
                            )
                          }),
                        ],
                      ),
                      "next_due_at",
                    ),
                  ]),
                  @bridge.value(
                    @bridge.number(
                      @bridge.checked_call(@bridge.global("Date"), "now", []),
                    ) /
                    @bridge.number(@bridge.value(1000)),
                  ),
                  "<=",
                ),
              ),
            ])
            |> ignore
            None
          })
          @bridge.resolve(
            @bridge.checked_invoke(v_post, [
              @bridge.object([("action", @bridge.value("delete")), ("id", v_id)]),
            ]),
          )
          |> ignore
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
      "fresh clients use the owner-acknowledged conversation and retained outcomes, never an in-flight attempt",
    ),
    @bridge.value(() => {
      let v_schedule : @bridge.V = @bridge.object([
        ("id", @bridge.value("weekly")),
        ("book_id", @bridge.value("book-a")),
        ("session_id", @bridge.value("S")),
        ("last_command_id", @bridge.value("2")),
        ("last_status", @bridge.value("accepted")),
        ("last_finished_at", @bridge.value(12)),
        (
          "task_binding",
          @bridge.object([
            ("workspaceId", @bridge.value("book-a")),
            ("conversationId", @bridge.value("chat")),
            ("sessionId", @bridge.value("S")),
          ]),
        ),
        (
          "task_receipts",
          @bridge.list([
            @bridge.object([
              ("workspace_id", @bridge.value("book-a")),
              ("run_id", @bridge.value("1")),
              ("conversation_id", @bridge.value("chat")),
              ("decision", @bridge.value("done")),
              ("created_at", @bridge.value(12)),
            ]),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "taskScheduleBindings"), [
              @bridge.list([v_schedule]),
            ]),
            "weekly",
          ),
          "conversationId",
        ),
        @bridge.value("chat"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "linkedScheduleResults"), [
            @bridge.list([v_schedule]),
            @bridge.object([]),
            @bridge.value("book-a"),
            @bridge.value("chat"),
          ]),
          "map",
          [@bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "run_id"))],
        ),
        @bridge.list([@bridge.value("1")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "linkedScheduleResults"), [
            @bridge.list([v_schedule]),
            @bridge.object([]),
            @bridge.value("other"),
          ]),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "linkedScheduleResults"), [
            @bridge.list([
              {
                let object_6455 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_6455, v_schedule,
                ])
                |> ignore
                @bridge.put(object_6455, "task_receipts", @bridge.null_value)
                |> ignore
                object_6455
              },
            ]),
            @bridge.object([]),
            @bridge.value("book-a"),
          ]),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
