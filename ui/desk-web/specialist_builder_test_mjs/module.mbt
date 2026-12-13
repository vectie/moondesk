///|
/// ui/rabbita-desk/specialist-builder.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_agent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_catalog : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_storage_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_search_result : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_example : Ref[@bridge.V] = Ref(@bridge.missing)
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
          let object_1570 = @bridge.object([])
          @bridge.put(object_1570, "scope", @bridge.value("fixture-library"))
          |> ignore
          @bridge.put(object_1570, "storage", v_storage.val) |> ignore
          @bridge.put(object_1570, "fetch", v_request) |> ignore
          @bridge.put(
            object_1570,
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
            object_1570,
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1570, v_overrides,
          ])
          |> ignore
          object_1570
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
  let v_specialist_storage_key : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "specialistStorageKeyFor"),
    [@bridge.value("fixture-library")],
  )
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
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "purpose → exact Book knowledge → create → prepare → revise → save → reopen keeps a usable brief",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_h, "controller"),
          ]),
        )
        |> ignore
        let v_first : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_h, "controller"), "state"),
          "created",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_first, "revision"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_first, "knowledge_paths"),
          @bridge.list([@bridge.value("raw/report.md")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            v_first,
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("@raw\\/report.md"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "controller"), "tryExample", []),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        let group_2799 : @bridge.V = @bridge.get(
          @bridge.get(v_h, "dispatches"),
          @bridge.text(@bridge.value(0)),
        )
        let v_action : @bridge.V = @bridge.get(group_2799, "0")
        let v_workspace : @bridge.V = @bridge.get(group_2799, "1")
        let v_prompt : @bridge.V = @bridge.get(group_2799, "2")
        let v_encoded : @bridge.V = @bridge.get(group_2799, "3")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_action,
          @bridge.value("prepare-specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_workspace,
          @bridge.get(v_agent.val, "workspace_id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_prompt,
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            v_first,
          ]),
        ])
        |> ignore
        let v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [v_encoded],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_binding, "knowledge_paths"),
          @bridge.list([@bridge.value("raw/report.md")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_binding, "book_id"),
          @bridge.get(v_agent.val, "book_id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "preparing",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "open",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "prepared",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("No trial result"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "revise", [])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "edit", [
          @bridge.value("purpose"),
          @bridge.value("Flag contradictory claims and preserve citations."),
        ])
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
            "revision",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "prepared",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "controller"), "save", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_fresh : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_fresh, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_fresh, "controller"), "state"),
              "records",
            ),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_fresh, "controller"), "reopen", [
          @bridge.get(v_first, "id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_fresh, "controller"), "state"),
              "created",
            ),
            "revision",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            @bridge.get(
              @bridge.get(@bridge.get(v_fresh, "controller"), "state"),
              "created",
            ),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Flag contradictory"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_fresh, "controller"),
              "tryExample",
              [],
            ),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_fresh, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.get(v_agent.val, "workspace_id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_fresh, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("revision 2"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "search uses existing scoped contract and rejects cross-Book, unsafe and unrequested references",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_result : @bridge.V = @bridge.checked_invoke(
          v_search_result.val,
          [
            @bridge.get(v_agent.val, "workspace_id"),
            @bridge.list([
              @bridge.value("wiki/method.md"),
              @bridge.value("../outside.md"),
              @bridge.value("raw/../secret"),
              @bridge.value("tools/shell.json"),
              @bridge.value("wiki/a\\b"),
              @bridge.value("wiki/a\nline"),
              @bridge.value("wiki/method.md"),
            ]),
          ],
        )
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([
            (
              "fetch",
              @bridge.value((v_url : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.object([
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
                            v_result
                          } else {
                            @bridge.checked_invoke(v_catalog.val, [
                              @bridge.list([v_agent.val]),
                            ])
                          }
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
          @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "chooseBook", [
          @bridge.get(v_agent.val, "workspace_id"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "controller"), "search", [
            @bridge.value("method"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "hits",
            ),
            "map",
            [@bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "path"))],
          ),
          @bridge.list([@bridge.value("wiki/method.md")]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_h, "controller"),
          "toggleKnowledge",
          [@bridge.value("wiki/not-returned.md"), @bridge.value(true)],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "draft",
            ),
            "knowledge_paths",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_h, "controller"),
          "toggleKnowledge",
          [@bridge.value("wiki/method.md"), @bridge.value(true)],
        )
        |> ignore
        ({
          v_result = @bridge.checked_invoke(v_search_result.val, [
            @bridge.value("other-book"),
          ])
          v_result
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "controller"), "search", [
            @bridge.value("anything"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "hits",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("mismatched"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "draft",
            ),
            "knowledge_paths",
          ),
          @bridge.list([@bridge.value("wiki/method.md")]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "changing Book clears references and preferences; late search cannot mix Book identities",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_resolve_search : @bridge.V = @bridge.missing
        let v_second : @bridge.V = {
          let object_5419 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_5419,
            v_agent.val,
          ])
          |> ignore
          @bridge.put(object_5419, "workspace_id", @bridge.value("book-two"))
          |> ignore
          @bridge.put(object_5419, "book_id", @bridge.value("second")) |> ignore
          object_5419
        }
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([
            (
              "fetch",
              @bridge.value((v_url : @bridge.V) => {
                @bridge.promise(() => {
                  if @bridge.truth(
                      @bridge.checked_call(v_url, "startsWith", [
                        @bridge.value("/api/search?"),
                      ]),
                    ) {
                    @bridge.checked_construct(@bridge.global("Promise"), [
                      @bridge.value((v_resolve : @bridge.V) => {
                        ({
                          v_resolve_search = v_resolve
                          v_resolve_search
                        })
                        |> ignore
                        @bridge.missing
                      }),
                    ])
                  } else {
                    @bridge.object([
                      ("ok", @bridge.value(true)),
                      (
                        "json",
                        @bridge.value(() => {
                          @bridge.promise(() => {
                            @bridge.checked_invoke(v_catalog.val, [
                              @bridge.list([v_agent.val, v_second]),
                            ])
                          })
                        }),
                      ),
                    ])
                  }
                })
              }),
            ),
          ]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "chooseBook", [
          @bridge.get(v_agent.val, "workspace_id"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_h, "controller"),
          "toggleCapability",
          [
            @bridge.get(
              @bridge.get(v_agent.val, "capabilities"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value(true),
          ],
        )
        |> ignore
        let v_pending : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "controller"),
          "search",
          [@bridge.value("report")],
        )
        @bridge.checked_call(@bridge.get(v_h, "controller"), "chooseBook", [
          @bridge.get(v_second, "workspace_id"),
        ])
        |> ignore
        @bridge.checked_invoke(v_resolve_search, [
          @bridge.object([
            ("ok", @bridge.value(true)),
            (
              "json",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.checked_invoke(v_search_result.val, [])
                })
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.resolve(v_pending) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "controller"), "state"),
                "draft",
              ),
              "book",
            ),
            "workspace_id",
          ),
          @bridge.get(v_second, "workspace_id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "draft",
            ),
            "knowledge_paths",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "draft",
            ),
            "capabilities",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "hits",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "searching",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "create validates required work and never starts or grants a runtime",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "controller"), "create", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Enter a name"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "chooseBook", [
          @bridge.get(v_agent.val, "workspace_id"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_h, "controller"),
          "toggleCapability",
          [@bridge.value("Execute shell"), @bridge.value(true)],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "draft",
            ),
            "capabilities",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_h, "controller"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "created",
            ),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("grants no tools"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "prepare refresh rejects removed, unavailable, changed-version and removed-capability Books",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_6994 in @bridge.entries(
            @bridge.list([
              @bridge.list([]),
              @bridge.list([
                {
                  let object_7021 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_7021,
                    v_agent.val,
                  ])
                  |> ignore
                  @bridge.put(
                    object_7021,
                    "status",
                    @bridge.value("needs_attention"),
                  )
                  |> ignore
                  object_7021
                },
              ]),
              @bridge.list([
                {
                  let object_7064 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_7064,
                    v_agent.val,
                  ])
                  |> ignore
                  @bridge.put(object_7064, "version", @bridge.value("2.0.0"))
                  |> ignore
                  object_7064
                },
              ]),
              @bridge.list([
                {
                  let object_7098 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_7098,
                    v_agent.val,
                  ])
                  |> ignore
                  @bridge.put(
                    object_7098,
                    "book_id",
                    @bridge.value("replacement"),
                  )
                  |> ignore
                  object_7098
                },
              ]),
              @bridge.list([
                {
                  let object_7138 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_7138,
                    v_agent.val,
                  ])
                  |> ignore
                  @bridge.put(object_7138, "capabilities", @bridge.list([]))
                  |> ignore
                  object_7138
                },
              ]),
            ]),
          ) {
          let v_agents : @bridge.V = item_6994
          let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
          @bridge.resolve(
            @bridge.checked_invoke(v_create_example.val, [
              @bridge.get(v_h, "controller"),
            ]),
          )
          |> ignore
          @bridge.checked_call(v_h, "setAgents", [v_agents]) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.get(v_h, "controller"),
                "tryExample",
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
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "preparing",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "created",
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "status",
            ),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("unavailable|changed|no longer"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "repeated Try stays single-flight and acknowledges only its exact request",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_h, "controller"),
          ]),
        )
        |> ignore
        let v_first : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "controller"),
          "tryExample",
          [],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "controller"), "tryExample", []),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(v_first) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.value("{\"request_id\":\"unrelated\"}"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "preparing",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "open",
          ),
          @bridge.value(true),
        ])
        |> ignore
        let v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(
                @bridge.get(v_h, "dispatches"),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.text(@bridge.value(3)),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(v_h, "controller"), "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
              ("message", @bridge.value("Save the current edit first.")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "preparing",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "open",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Save the current edit"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "created",
            ),
            "revision",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "closing during catalog verification cancels preparation before dispatch",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_open : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_h, "controller"),
          ]),
        )
        |> ignore
        let mut v_release : @bridge.V = @bridge.missing
        let v_delayed : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "createSpecialistController"),
          [
            @bridge.object([
              ("scope", @bridge.value("fixture-library")),
              ("storage", @bridge.get(v_h, "storage")),
              ("id", @bridge.value(() => @bridge.value("delayed"))),
              (
                "dispatch",
                @bridge.value(() => {
                  @bridge.call(@bridge.get(bindings, "assert"), "fail", [
                    @bridge.value("cancelled trial dispatched"),
                  ])
                }),
              ),
              (
                "fetch",
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.checked_construct(@bridge.global("Promise"), [
                      @bridge.value((v_resolve : @bridge.V) => {
                        ({
                          v_release = v_resolve
                          v_release
                        })
                        |> ignore
                        @bridge.missing
                      }),
                    ])
                  })
                }),
              ),
            ]),
          ],
        )
        v_open.val = @bridge.checked_call(v_delayed, "open", [])
        @bridge.checked_call(v_delayed, "close", []) |> ignore
        @bridge.checked_invoke(v_release, [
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
        @bridge.resolve(v_open.val) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_delayed, "state"), "open"),
          @bridge.value(false),
        ])
        |> ignore
        let mut v_serial : @bridge.V = @bridge.value(0)
        let v_second : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([
            (
              "fetch",
              @bridge.value((v_url : @bridge.V) => {
                @bridge.promise(() => {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          {
                            v_serial = @bridge.add(v_serial, @bridge.value(1))
                            v_serial
                          },
                          @bridge.value(2),
                          ">",
                        ),
                      ),
                    ) {
                    return @bridge.checked_construct(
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
                  }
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
                            @bridge.checked_invoke(v_catalog.val, [
                              @bridge.list([v_agent.val]),
                            ])
                          }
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
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_second, "controller"),
          ]),
        )
        |> ignore
        let v_trying : @bridge.V = @bridge.checked_call(
          @bridge.get(v_second, "controller"),
          "tryExample",
          [],
        )
        @bridge.checked_call(@bridge.get(v_second, "controller"), "close", [])
        |> ignore
        @bridge.checked_invoke(v_release, [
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
        @bridge.resolve(v_trying) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_second, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_second, "controller"), "state"),
            "preparing",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a failed catalog refresh preserves the creator without a fabricated run",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_online : @bridge.V = @bridge.value(true)
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([
            (
              "fetch",
              @bridge.value((v_url : @bridge.V) => {
                @bridge.promise(() => {
                  if @bridge.truth(@bridge.value(!@bridge.truth(v_online))) {
                    return @bridge.invalid(
                      @bridge.checked_construct(@bridge.global("Error"), [
                        @bridge.value("Disconnected"),
                      ]),
                    )
                  }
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
                            @bridge.checked_invoke(v_catalog.val, [
                              @bridge.list([v_agent.val]),
                            ])
                          }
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
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_h, "controller"),
          ]),
        )
        |> ignore
        ({
          v_online = @bridge.value(false)
          v_online
        })
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "controller"), "tryExample", []),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Disconnected"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "created",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "prepared",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "storage failure and corrupt saved data cannot report success or overwrite prior bytes",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_broken : @bridge.V = @bridge.checked_invoke(
          v_storage_fixture.val,
          [],
        )
        let v_old : @bridge.V = @bridge.value("{broken-json")
        @bridge.checked_call(v_broken, "setItem", [
          v_specialist_storage_key, v_old,
        ])
        |> ignore
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([("storage", v_broken)]),
        ])
        @bridge.resolve(
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_h, "controller"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "controller"), "save", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_broken, "getItem", [v_specialist_storage_key]),
          v_old,
        ])
        |> ignore
        let v_denied : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([
            (
              "storage",
              @bridge.object([
                ("getItem", @bridge.value(() => @bridge.null_value)),
                (
                  "setItem",
                  @bridge.value(() => {
                    return @bridge.throw_error(
                      @bridge.construct(@bridge.global("Error"), [
                        @bridge.value("Quota exceeded"),
                      ]),
                    )
                  }),
                ),
              ]),
            ),
          ]),
        ])
        @bridge.resolve(
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_denied, "controller"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_denied, "controller"), "save", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_denied, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Quota exceeded"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_denied, "controller"), "state"),
              "records",
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "other-window save conflicts preserve both the saved record and the unsaved revision",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_h, "controller"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "save", [])
        |> ignore
        let v_other : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_other, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_other, "controller"), "reopen", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "created",
            ),
            "id",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_other, "controller"), "revise", [])
        |> ignore
        @bridge.checked_call(@bridge.get(v_other, "controller"), "edit", [
          @bridge.value("purpose"),
          @bridge.value("Other window revision"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_other, "controller"), "create", [])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_other, "controller"), "save", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "revise", [])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "edit", [
          @bridge.value("purpose"),
          @bridge.value("Unsaved current-window revision"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "create", [])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "controller"), "save", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("another window"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "close", [])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "controller"), "save", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("newer revision"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "created",
            ),
            "purpose",
          ),
          @bridge.value("Unsaved current-window revision"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
                    v_specialist_storage_key,
                  ]),
                ]),
                "records",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "purpose",
          ),
          @bridge.value("Other window revision"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "close and reopen retain unsaved fields; explicit save survives a new controller",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "edit", [
          @bridge.value("purpose"),
          @bridge.value("Unfinished specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "close", [])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "draft",
            ),
            "purpose",
          ),
          @bridge.value("Unfinished specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            v_specialist_storage_key,
          ]),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "catalog contract errors are actionable and cannot turn into a ready empty library",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([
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
                          @bridge.object([
                            ("agents", @bridge.list([v_agent.val])),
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
          @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("could not be verified"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "agents",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "saved specialists are scoped to the exact Desk library even when Book IDs repeat",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_h, "controller"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "controller"), "save", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_other : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([
            ("storage", @bridge.get(v_h, "storage")),
            ("scope", @bridge.value("another-library")),
          ]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_other, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_other, "controller"), "state"),
            "records",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_other, "controller"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_other, "controller"), "edit", [
          @bridge.value("purpose"),
          @bridge.value("This must not touch the original library"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_other, "controller"), "save", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            @bridge.checked_invoke(
              @bridge.get(bindings, "specialistStorageKeyFor"),
              [@bridge.value("another-library")],
            ),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
                    v_specialist_storage_key,
                  ]),
                ]),
                "records",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "purpose",
          ),
          @bridge.value("Compare claims against source evidence."),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "missing library scope blocks creation instead of inventing a storage or Book identity",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([("scope", @bridge.missing)]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "edit", [
          @bridge.value("name"),
          @bridge.value("Specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "edit", [
          @bridge.value("purpose"),
          @bridge.value("Read sources"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "edit", [
          @bridge.value("example"),
          @bridge.value("Summarize"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "chooseBook", [
          @bridge.get(v_agent.val, "workspace_id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "controller"), "create", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("library scope"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "missing live dispatch reports a recoverable blocker instead of hanging or claiming a trial",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.object([("dispatch", @bridge.missing)]),
        ])
        @bridge.resolve(
          @bridge.checked_invoke(v_create_example.val, [
            @bridge.get(v_h, "controller"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "controller"), "tryExample", []),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "preparing",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("chat bridge is unavailable"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([
    ("agent", v_agent.val),
    ("catalog", v_catalog.val),
    ("storageFixture", v_storage_fixture.val),
    ("searchResult", v_search_result.val),
    ("harness", v_harness.val),
    ("createExample", v_create_example.val),
  ])
}
