///|
/// ui/rabbita-desk/specialist-task-form.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_agent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_catalog : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_storage_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_search_result : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_example : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_creator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fill : Ref[@bridge.V] = Ref(@bridge.missing)
  v_harness.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_overrides : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.object([])
    })
    let v_storage : Ref[@bridge.V] = Ref(@bridge.missing)
    v_storage.val = @bridge.alternative(@bridge.get(v_overrides, "storage"), () => {
      @bridge.invoke(v_storage_fixture.val, [])
    })
    let v_calls : @bridge.V = @bridge.list([])
    let v_dispatches : @bridge.V = @bridge.list([])
    let mut v_serial : @bridge.V = @bridge.value(0)
    let mut v_agents : @bridge.V = @bridge.list([v_agent.val])
    let v_request : @bridge.V = @bridge.value((v_url : @bridge.V) => {
      @bridge.promise(() => {
        @bridge.checked_call(v_calls, "push", [v_url]) |> ignore
        return @bridge.object([
          ("ok", @bridge.value(true)),
          (
            "json",
            @bridge.value(() => {
              @bridge.promise(() => {
                if @bridge.truth(
                    @bridge.checked_call(v_url, "startsWith", [
                      @bridge.value("/api/search?"),
                    ]),
                  ) {
                  @bridge.checked_invoke(v_search_result.val, [])
                } else {
                  @bridge.checked_invoke(v_catalog.val, [v_agents])
                }
              })
            }),
          ),
        ])
      })
    })
    let v_controller : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "createSpecialistController"),
      [
        {
          let object_1385 = @bridge.object([])
          @bridge.put(object_1385, "scope", @bridge.value("fixture-library"))
          |> ignore
          @bridge.put(object_1385, "storage", v_storage.val) |> ignore
          @bridge.put(object_1385, "fetch", v_request) |> ignore
          @bridge.put(
            object_1385,
            "id",
            @bridge.value(() => {
              @bridge.add(
                @bridge.value("fixture-"),
                {
                  v_serial = @bridge.add(v_serial, @bridge.value(1))
                  v_serial
                },
              )
            }),
          )
          |> ignore
          @bridge.put(
            object_1385,
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1385, v_overrides,
          ])
          |> ignore
          object_1385
        },
      ],
    )
    return @bridge.object([
      ("controller", v_controller),
      ("storage", v_storage.val),
      ("calls", v_calls),
      ("dispatches", v_dispatches),
      (
        "setAgents",
        @bridge.value((v_value : @bridge.V) => {
          ({
            v_agents = v_value
            v_agents
          })
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_create_example.val = @bridge.value((v_controller : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(@bridge.checked_call(v_controller, "open", [])) |> ignore
      @bridge.checked_call(v_controller, "edit", [
        @bridge.value("name"),
        @bridge.value("Evidence brief specialist"),
      ])
      |> ignore
      @bridge.checked_call(v_controller, "edit", [
        @bridge.value("purpose"),
        @bridge.value("Compare claims against source evidence."),
      ])
      |> ignore
      @bridge.checked_call(v_controller, "edit", [
        @bridge.value("example"),
        @bridge.value("Summarize the Q3 report with uncertainties."),
      ])
      |> ignore
      @bridge.checked_call(v_controller, "chooseBook", [
        @bridge.get(v_agent.val, "workspace_id"),
      ])
      |> ignore
      @bridge.checked_call(v_controller, "toggleCapability", [
        @bridge.value("Evidence-backed answers"),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_controller, "search", [@bridge.value("report")]),
      )
      |> ignore
      @bridge.checked_call(v_controller, "toggleKnowledge", [
        @bridge.value("raw/report.md"),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(v_controller, "create", []),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_creator.val = @bridge.value((v_h : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_invoke(v_create_example.val, [
          @bridge.get(v_h, "controller"),
        ]),
      )
      |> ignore
      @bridge.checked_call(@bridge.get(v_h, "controller"), "revise", [])
      |> ignore
      @bridge.checked_call(@bridge.get(v_h, "controller"), "editTaskTemplate", [
        @bridge.value(
          "Compare {{topic}} for {{audience}}. Check {{topic}} sources.",
        ),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(@bridge.get(v_h, "controller"), "create", []),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(@bridge.get(v_h, "controller"), "save", []),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_fill.val = @bridge.value((
    v_c : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_topic : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("October retention")
    })
    let v_audience : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("Founders")
    })
    @bridge.call(v_c, "editTaskInput", [@bridge.value("topic"), v_topic])
    |> ignore
    @bridge.call(v_c, "editTaskInput", [@bridge.value("audience"), v_audience])
    |> ignore
    @bridge.missing
  })
  v_agent.val = @bridge.object([
    ("contract_id", @bridge.value("moonsuite.agent-passport.v1")),
    ("source_kind", @bridge.value("moonbook")),
    ("workspace_id", @bridge.value("book-research")),
    ("book_id", @bridge.value("research-briefs")),
    ("name", @bridge.value("Research Book")),
    ("version", @bridge.value("1.0.0")),
    ("status", @bridge.value("ready")),
    (
      "capabilities",
      @bridge.list([
        @bridge.value("Evidence-backed answers"),
        @bridge.value("Reviewed procedures"),
      ]),
    ),
  ])
  v_catalog.val = @bridge.value((v_agents : @bridge.V) => {
    @bridge.object([
      ("contract_id", @bridge.value("moonsuite.agent-catalog.v1")),
      ("ok", @bridge.value(true)),
      ("agents", v_agents),
    ])
  })
  v_storage_fixture.val = @bridge.value(() => {
    let v_values : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    return @bridge.object([
      (
        "getItem",
        @bridge.value((v_key : @bridge.V) => {
          @bridge.or_else(@bridge.call(v_values, "get", [v_key]), () => {
            @bridge.null_value
          })
        }),
      ),
      (
        "setItem",
        @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
          @bridge.call(v_values, "set", [v_key, v_value])
        }),
      ),
    ])
  })
  v_search_result.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_workspace : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.get(v_agent.val, "workspace_id")
    })
    let v_paths : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.list([
        @bridge.value("wiki/method.md"),
        @bridge.value("raw/report.md"),
      ])
    })
    @bridge.object([
      ("contract", @bridge.value("pages-search.v1")),
      ("ok", @bridge.value(true)),
      ("workspace_id", v_workspace),
      (
        "hits",
        @bridge.call(v_paths, "map", [
          @bridge.value((v_path : @bridge.V) => {
            @bridge.object([
              ("workspace_id", v_workspace),
              ("path", v_path),
              ("title", v_path),
            ])
          }),
        ]),
      ),
    ])
  })
  let v_form : @bridge.V = @bridge.value((v_template : @bridge.V) => {
    @bridge.object([
      ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
      ("template", v_template),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "template grammar requires bounded explicit inputs and treats values literally",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "taskInputKeys"), [
          @bridge.value("{{topic}} and {{topic}} for {{audience}}"),
        ]),
        @bridge.list([@bridge.value("topic"), @bridge.value("audience")]),
      ])
      |> ignore
      for
        item_2836 in @bridge.entries(
          @bridge.list([
            @bridge.value(""),
            @bridge.value("No inputs"),
            @bridge.value("{{Mixed}}"),
            @bridge.value("{{bad-name}}"),
            @bridge.value("{{broken"),
            @bridge.value("{{constructor}}"),
            @bridge.call(
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.object([("length", @bridge.value(9))]),
                @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                  @bridge.value("{{a" + @bridge.text(v_i) + "}}")
                }),
              ]),
              "join",
              [@bridge.value(" ")],
            ),
          ]),
        ) {
        let v_invalid : @bridge.V = item_2836
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "taskInputKeys"), [v_invalid])
          }),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "validTaskForm"), [
          @bridge.object([("template", @bridge.value("{{a}}"))]),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "fillTaskForm"), [
          @bridge.invoke(v_form, [@bridge.value("{{topic}} twice {{topic}}")]),
          @bridge.object([("topic", @bridge.value("$& {{other}} <script>"))]),
        ]),
        @bridge.value("$& {{other}} <script> twice $& {{other}} <script>"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "fillTaskForm"), [
            @bridge.invoke(v_form, [@bridge.value("{{topic}}")]),
            @bridge.call(@bridge.global("Object"), "create", [
              @bridge.object([("topic", @bridge.value("inherited"))]),
            ]),
          ])
        }),
      ])
      |> ignore
      for
        item_3350 in @bridge.entries(
          @bridge.list([
            @bridge.value(""),
            @bridge.value(" "),
            @bridge.value("\u{0000}"),
            @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(4001)]),
          ]),
        ) {
        let v_value : @bridge.V = item_3350
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "fillTaskForm"), [
              @bridge.invoke(v_form, [@bridge.value("{{topic}}")]),
              @bridge.object([("topic", v_value)]),
            ])
          }),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "fillTaskForm"), [
            @bridge.invoke(v_form, [@bridge.value("{{a}}{{a}}{{a}}")]),
            @bridge.object([
              (
                "a",
                @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(3000)]),
              ),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("8,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "saved creator reloads its form and stages distinct jobs without changing saved bytes or revision",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_creator.val, [v_h])) |> ignore
        let v_saved : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "storage"),
          "getItem",
          [
            @bridge.checked_invoke(
              @bridge.get(bindings, "specialistStorageKeyFor"),
              [@bridge.value("fixture-library")],
            ),
          ],
        )
        let v_record : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_h, "controller"), "state"),
          "created",
        )
        let v_next : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_next, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_next, "controller"), "reopen", [
          @bridge.get(v_record, "id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_next, "controller"), "state"),
              "created",
            ),
            "task_form",
          ),
          @bridge.get(v_record, "task_form"),
        ])
        |> ignore
        for
          item_4040 in @bridge.entries(
            @bridge.list([
              @bridge.value("October retention"),
              @bridge.value("November revenue"),
            ]),
          ) {
          let v_topic : @bridge.V = item_4040
          @bridge.checked_invoke(v_fill.val, [
            @bridge.get(v_next, "controller"),
            v_topic,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(
              @bridge.get(v_next, "controller"),
              "previewTask",
              [],
            ),
            @bridge.value(true),
          ])
          |> ignore
          let v_preview : @bridge.V = @bridge.get(
            @bridge.get(@bridge.get(v_next, "controller"), "state"),
            "taskPreview",
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.get(v_next, "controller"),
                "prepareTask",
                [],
              ),
            ),
            @bridge.value(true),
          ])
          |> ignore
          let v_call : @bridge.V = @bridge.checked_call(
            @bridge.get(v_next, "dispatches"),
            "at",
            [@bridge.value(-@bridge.number(@bridge.value(1)))],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_call, @bridge.text(@bridge.value(2))),
            v_preview,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(
              @bridge.get(v_call, @bridge.text(@bridge.value(2))),
              "includes",
              [
                @bridge.value(
                  "Compare " + @bridge.text(v_topic) + " for Founders",
                ),
              ],
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_call, @bridge.text(@bridge.value(0))),
            @bridge.value("prepare-specialist"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_call, @bridge.text(@bridge.value(1))),
            @bridge.get(v_agent.val, "workspace_id"),
          ])
          |> ignore
          let v_binding : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "parse",
            [@bridge.get(v_call, @bridge.text(@bridge.value(3)))],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(v_binding, "knowledge_paths"),
            @bridge.list([@bridge.value("raw/report.md")]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(v_next, "controller"), "receive", [
            @bridge.value("specialist-prepared"),
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("request_id", @bridge.get(v_binding, "request_id")),
              ]),
            ]),
          ])
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_next, "controller"), "open", []),
          )
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_next, "controller"), "state"),
              "created",
            ),
            "revision",
          ),
          @bridge.get(v_record, "revision"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            @bridge.checked_invoke(
              @bridge.get(bindings, "specialistStorageKeyFor"),
              [@bridge.value("fixture-library")],
            ),
          ]),
          v_saved,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "missing input and stale preview never dispatch; failed preparation preserves inputs and retry",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_creator.val, [v_h])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "controller"), "previewTask", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_h, "controller"),
              "prepareTask",
              [],
            ),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill.val, [@bridge.get(v_h, "controller")])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "previewTask", [])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "editTaskInput", [
          @bridge.value("topic"),
          @bridge.value("Changed"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "taskPreview",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_h, "controller"),
              "prepareTask",
              [],
            ),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "previewTask", [])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_h, "controller"),
              "prepareTask",
              [],
            ),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "request_id",
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_h, "dispatches"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      @bridge.text(@bridge.value(3)),
                    ),
                  ]),
                  "request_id",
                ),
              ),
              ("message", @bridge.value("Finish unsaved edits")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "taskValues",
            ),
            "topic",
          ),
          @bridge.value("Changed"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("unsaved"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_h, "controller"),
              "prepareTask",
              [],
            ),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Book drift blocks a filled task, close cancels pending catalog and duplicate preparation is single-flight",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_creator.val, [v_h])) |> ignore
        @bridge.checked_invoke(v_fill.val, [@bridge.get(v_h, "controller")])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "previewTask", [])
        |> ignore
        @bridge.checked_call(v_h, "setAgents", [
          @bridge.list([
            {
              let object_6070 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6070,
                v_agent.val,
              ])
              |> ignore
              @bridge.put(object_6070, "version", @bridge.value("2")) |> ignore
              object_6070
            },
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_h, "controller"),
              "prepareTask",
              [],
            ),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        let mut v_resolve : @bridge.V = @bridge.missing
        let v_c : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([
            ("storage", @bridge.get(v_h, "storage")),
            (
              "fetch",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "json",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          @bridge.checked_invoke(v_catalog.val, [
                            @bridge.list([v_agent.val]),
                          ])
                        })
                      }),
                    ),
                  ])
                })
              }),
            ),
          ]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_c, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_c, "controller"), "reopen", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "created",
            ),
            "id",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill.val, [@bridge.get(v_c, "controller")])
        |> ignore
        @bridge.checked_call(@bridge.get(v_c, "controller"), "previewTask", [])
        |> ignore
        let v_d : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([
            ("storage", @bridge.get(v_h, "storage")),
            (
              "fetch",
              @bridge.value(() => {
                @bridge.construct(@bridge.global("Promise"), [
                  @bridge.value((v_r : @bridge.V) => {
                    ({
                      v_resolve = v_r
                      v_resolve
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ])
              }),
            ),
          ]),
        ])
        let v_opening : @bridge.V = @bridge.checked_call(
          @bridge.get(v_d, "controller"),
          "open",
          [],
        )
        @bridge.checked_invoke(v_resolve, [
          @bridge.object([
            ("ok", @bridge.value(true)),
            (
              "json",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.checked_invoke(v_catalog.val, [
                    @bridge.list([v_agent.val]),
                  ])
                })
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.resolve(v_opening) |> ignore
        @bridge.checked_call(@bridge.get(v_d, "controller"), "reopen", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "created",
            ),
            "id",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill.val, [@bridge.get(v_d, "controller")])
        |> ignore
        @bridge.checked_call(@bridge.get(v_d, "controller"), "previewTask", [])
        |> ignore
        let v_first : @bridge.V = @bridge.checked_call(
          @bridge.get(v_d, "controller"),
          "prepareTask",
          [],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_d, "controller"),
              "prepareTask",
              [],
            ),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_d, "controller"),
            "editTaskInput",
            [@bridge.value("topic"), @bridge.value("racing edit")],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_d, "controller"), "close", [])
        |> ignore
        @bridge.checked_invoke(v_resolve, [
          @bridge.object([
            ("ok", @bridge.value(true)),
            (
              "json",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.checked_invoke(v_catalog.val, [
                    @bridge.list([v_agent.val]),
                  ])
                })
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(v_first),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_d, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_d, "controller"), "state"),
              "taskValues",
            ),
            "topic",
          ),
          @bridge.value("October retention"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "switching creators/revision clears invocation data; malformed persisted form fails closed",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_creator.val, [v_h])) |> ignore
        @bridge.checked_invoke(v_fill.val, [@bridge.get(v_h, "controller")])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "previewTask", [])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "reopen", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "created",
            ),
            "id",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "taskValues",
          ),
          @bridge.object([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "taskPreview",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill.val, [@bridge.get(v_h, "controller")])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "revise", [])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "taskValues",
          ),
          @bridge.object([]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_h, "controller"),
          "editTaskTemplate",
          [@bridge.value("{{bad-key}}")],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "controller"), "create", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_h, "controller"),
          "editTaskTemplate",
          [@bridge.value("")],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "controller"), "create", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "created",
            ),
            "task_form",
          ),
          @bridge.missing,
        ])
        |> ignore
        let v_key : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "specialistStorageKeyFor"),
          [@bridge.value("fixture-library")],
        )
        let v_data : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [v_key]),
          ],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_data, "records"),
              @bridge.text(@bridge.value(0)),
            ),
            "task_form",
          ),
          "template",
          @bridge.value("{{bad-key}}"),
        )
        |> ignore
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [v_data],
        )
        @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
          v_key, v_raw,
        ])
        |> ignore
        let v_next : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_next, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_next, "controller"), "state"),
            "storage_error",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("could not be read"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [v_key]),
          v_raw,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
