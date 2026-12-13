///|
/// ui/rabbita-desk/specialist-composition.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_passport : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_originals : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compose : Ref[@bridge.V] = Ref(@bridge.missing)
  v_harness.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_records : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.invoke(v_originals.val, [])
    })
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_storage : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_values : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.list([
        @bridge.list([
          v_key.val,
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", v_records),
            ]),
          ]),
        ]),
      ]),
    ])
    v_storage.val = @bridge.alternative(@bridge.get(v_options, "storage"), () => {
      @bridge.object([
        (
          "getItem",
          @bridge.value((v_k : @bridge.V) => {
            @bridge.or_else(@bridge.call(v_values, "get", [v_k]), () => {
              @bridge.null_value
            })
          }),
        ),
        (
          "setItem",
          @bridge.value((v_k : @bridge.V, v_value : @bridge.V) => {
            @bridge.call(v_values, "set", [v_k, v_value])
          }),
        ),
      ])
    })
    let v_calls : @bridge.V = @bridge.list([])
    let v_dispatches : @bridge.V = @bridge.list([])
    let mut v_serial : @bridge.V = @bridge.value(0)
    let mut v_agents : @bridge.V = @bridge.list([v_passport.val])
    let v_controller : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "createSpecialistController"),
      [
        {
          let object_1479 = @bridge.object([])
          @bridge.put(object_1479, "scope", v_scope.val) |> ignore
          @bridge.put(object_1479, "storage", v_storage.val) |> ignore
          @bridge.put(
            object_1479,
            "fetch",
            @bridge.value((v_url : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.checked_call(v_calls, "push", [v_url]) |> ignore
                return @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([
                          (
                            "contract_id",
                            @bridge.value("moonsuite.agent-catalog.v1"),
                          ),
                          ("ok", @bridge.value(true)),
                          ("agents", v_agents),
                        ])
                      })
                    }),
                  ),
                ])
              })
            }),
          )
          |> ignore
          @bridge.put(
            object_1479,
            "id",
            @bridge.value(() => {
              @bridge.value(
                "composition-" +
                @bridge.text(
                  {
                    v_serial = @bridge.add(v_serial, @bridge.value(1))
                    v_serial
                  },
                ) +
                "",
              )
            }),
          )
          |> ignore
          @bridge.put(
            object_1479,
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1479, v_options,
          ])
          |> ignore
          object_1479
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
        @bridge.value((v_next : @bridge.V) => {
          ({
            v_agents = v_next
            v_agents
          })
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_compose.val = @bridge.value((v_h : @bridge.V) => {
    @bridge.promise(() => {
      let v_c : @bridge.V = @bridge.get(v_h, "controller")
      @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(v_c, "newComposition", []),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(v_c, "edit", [
        @bridge.value("name"),
        @bridge.value("Evidence brief creator"),
      ])
      |> ignore
      @bridge.checked_call(v_c, "edit", [
        @bridge.value("purpose"),
        @bridge.value("Create a reviewed evidence brief."),
      ])
      |> ignore
      @bridge.checked_call(v_c, "edit", [
        @bridge.value("example"),
        @bridge.value("Evaluate the October report."),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(v_c, "addStage", [@bridge.value("Researcher")]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(v_c, "addStage", [@bridge.value("Critic")]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(v_c, "editHandoff", [
        @bridge.value(0),
        @bridge.value("Hand off cited findings and unresolved questions."),
      ])
      |> ignore
      @bridge.checked_call(v_c, "editHandoff", [
        @bridge.value(1),
        @bridge.value(
          "Return the reviewed brief with contradictory claims identified.",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_scope.val = @bridge.value("composition-library")
  v_key.val = @bridge.invoke(@bridge.get(bindings, "specialistStorageKeyFor"), [
    v_scope.val,
  ])
  let v_book : @bridge.V = @bridge.object([
    ("workspace_id", @bridge.value("research")),
    ("book_id", @bridge.value("research-book")),
    ("version", @bridge.value("1.2.0")),
    ("name", @bridge.value("Research Book")),
  ])
  v_passport.val = {
    let object_488 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [object_488, v_book])
    |> ignore
    @bridge.put(
      object_488,
      "contract_id",
      @bridge.value("moonsuite.agent-passport.v1"),
    )
    |> ignore
    @bridge.put(object_488, "source_kind", @bridge.value("moonbook")) |> ignore
    @bridge.put(object_488, "status", @bridge.value("ready")) |> ignore
    @bridge.put(
      object_488,
      "capabilities",
      @bridge.list([
        @bridge.value("Find evidence"),
        @bridge.value("Review claims"),
        @bridge.value("Write"),
      ]),
    )
    |> ignore
    object_488
  }
  let v_source : @bridge.V = @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
    let v_changes : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let object_683 = @bridge.object([])
    @bridge.put(
      object_683,
      "contract",
      @bridge.value("moondesk.specialist-preset.v1"),
    )
    |> ignore
    @bridge.put(object_683, "id", v_id) |> ignore
    @bridge.put(object_683, "revision", @bridge.value(1)) |> ignore
    @bridge.put(object_683, "name", v_id) |> ignore
    @bridge.put(
      object_683,
      "purpose",
      @bridge.value("Perform " + @bridge.text(v_id) + " work"),
    )
    |> ignore
    @bridge.put(
      object_683,
      "example",
      @bridge.value("Example for " + @bridge.text(v_id) + ""),
    )
    |> ignore
    @bridge.put(object_683, "book", v_book) |> ignore
    @bridge.put(
      object_683,
      "knowledge_paths",
      @bridge.list([
        @bridge.value("wiki/" + @bridge.text(v_id) + ".md"),
        @bridge.value("raw/shared.md"),
      ]),
    )
    |> ignore
    @bridge.put(
      object_683,
      "capabilities",
      @bridge.list([@bridge.value("Find evidence")]),
    )
    |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [object_683, v_changes])
    |> ignore
    object_683
  })
  v_originals.val = @bridge.value(() => {
    @bridge.list([
      @bridge.invoke(v_source, [@bridge.value("Researcher")]),
      @bridge.invoke(v_source, [
        @bridge.value("Critic"),
        @bridge.object([
          ("capabilities", @bridge.list([@bridge.value("Review claims")])),
        ]),
      ]),
      @bridge.invoke(v_source, [
        @bridge.value("Writer"),
        @bridge.object([
          ("capabilities", @bridge.list([@bridge.value("Write")])),
        ]),
      ]),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "saved specialist revisions compose into a new usable ordered brief, then prepare through the existing chat bridge",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h])) |> ignore
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_record : @bridge.V = @bridge.get(
          @bridge.get(v_c, "state"),
          "created",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_record, "revision"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_record, "composition"), "contract"),
          @bridge.get(bindings, "compositionContract"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_record, "knowledge_paths"),
          @bridge.list([
            @bridge.value("wiki/Researcher.md"),
            @bridge.value("raw/shared.md"),
            @bridge.value("wiki/Critic.md"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_record, "capabilities"),
          @bridge.list([
            @bridge.value("Find evidence"),
            @bridge.value("Review claims"),
          ]),
        ])
        |> ignore
        let v_brief : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "specialistBrief"),
          [v_record],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(v_brief, "indexOf", [
                @bridge.value("Stage 1: Researcher"),
              ]),
              @bridge.checked_call(v_brief, "indexOf", [
                @bridge.value("Stage 2: Critic"),
              ]),
              "<",
            ),
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_brief,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("October report"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_brief,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Source representative example \\(context only\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_brief,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Hand off cited findings"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_brief,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("do not create separate agents"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.value("prepare-specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.get(v_book, "workspace_id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          v_brief,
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_binding, "book_id"),
          @bridge.get(v_book, "book_id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_binding, "version"),
          @bridge.get(v_book, "version"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_binding, "knowledge_paths"),
          @bridge.get(v_record, "knowledge_paths"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_binding, "library_scope"),
          v_scope.val,
        ])
        |> ignore
        @bridge.checked_call(v_c, "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "open"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "prepared"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("No trial result"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "calls"),
          @bridge.list([
            @bridge.value("/api/desktop/agents"),
            @bridge.value("/api/desktop/agents"),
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
      "stage reorder and removal update the actual brief and exact union without changing source specialists",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_saved : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "storage"),
          "getItem",
          [v_key.val],
        )
        @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h])) |> ignore
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "addStage", [@bridge.value("Writer")]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editHandoff", [
          @bridge.value(2),
          @bridge.value("Deliver final copy."),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "moveStage", [
            @bridge.value(2),
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "moveStage", [
            @bridge.value(0),
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "moveStage", [
            @bridge.value(0),
            @bridge.value(5),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "removeStage", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "removeStage", [@bridge.value(2)]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_brief : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "specialistBrief"),
          [@bridge.get(@bridge.get(v_c, "state"), "created")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_brief,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 1: Researcher"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_brief,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 2: Writer"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_brief,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 3|wiki\\/Critic"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "created"),
            "capabilities",
          ),
          @bridge.list([@bridge.value("Find evidence"), @bridge.value("Write")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            v_key.val,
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
      "composition save/reload and revision retain pinned source snapshots despite later upstream edits",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h])) |> ignore
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.checked_call(v_c, "create", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "save", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_composed_id : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_c, "state"), "created"),
          "id",
        )
        let v_saved : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
              v_key.val,
            ]),
          ],
        )
        let v_original : @bridge.V = @bridge.checked_call(
          @bridge.get(v_saved, "records"),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.value("Researcher"),
                ),
              )
            }),
          ],
        )
        @bridge.put(v_original, "revision", @bridge.value(9)) |> ignore
        @bridge.put(
          v_original,
          "purpose",
          @bridge.value("New upstream purpose"),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
          v_key.val,
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [v_saved]),
        ])
        |> ignore
        let v_restarted : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([]),
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_restarted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_restarted, "controller"), "reopen", [
          v_composed_id,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_restarted, "controller"),
                        "state",
                      ),
                      "created",
                    ),
                    "composition",
                  ),
                  "stages",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "source",
            ),
            "revision",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            @bridge.get(
              @bridge.get(@bridge.get(v_restarted, "controller"), "state"),
              "created",
            ),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Perform Researcher work"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            @bridge.get(
              @bridge.get(@bridge.get(v_restarted, "controller"), "state"),
              "created",
            ),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("New upstream purpose"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_restarted, "controller"), "revise", [])
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_restarted, "controller"),
          "moveStage",
          [@bridge.value(1), @bridge.value(-@bridge.number(@bridge.value(1)))],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_restarted, "controller"),
            "create",
            [],
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_restarted, "controller"), "state"),
              "created",
            ),
            "id",
          ),
          v_composed_id,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_restarted, "controller"), "state"),
              "created",
            ),
            "revision",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_restarted, "controller"), "save", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
                    v_key.val,
                  ]),
                ]),
                "records",
              ),
              "find",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "id"),
                      @bridge.value("Researcher"),
                    ),
                  )
                }),
              ],
            ),
            "revision",
          ),
          @bridge.value(9),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "compatible exact Book identity is required; mismatch never drops existing stages",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_6246 in @bridge.entries(
            @bridge.list([
              @bridge.object([
                ("workspace_id", @bridge.value("other-workspace")),
              ]),
              @bridge.object([("book_id", @bridge.value("other-book"))]),
              @bridge.object([("version", @bridge.value("2.0.0"))]),
            ]),
          ) {
          let v_changes : @bridge.V = item_6246
          let v_other_book : @bridge.V = {
            let object_6380 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_6380, v_book,
            ])
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_6380, v_changes,
            ])
            |> ignore
            object_6380
          }
          let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_invoke(v_originals.val, []),
                ]),
                @bridge.list([
                  @bridge.checked_invoke(v_source, [
                    @bridge.value("Other"),
                    @bridge.object([("book", v_other_book)]),
                  ]),
                ]),
              ]),
            ),
          ])
          @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h]))
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_h, "controller"), "state"),
            "agents",
            @bridge.list([
              v_passport.val,
              {
                let object_6534 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_6534,
                  v_passport.val,
                ])
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_6534, v_other_book,
                ])
                |> ignore
                object_6534
              },
            ]),
          )
          |> ignore
          let v_before : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "stringify",
            [
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "controller"), "state"),
                "draft",
              ),
            ],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(@bridge.get(v_h, "controller"), "addStage", [
              @bridge.value("Other"),
            ]),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "status",
            ),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("same exact|changed"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "controller"), "state"),
                "draft",
              ),
            ]),
            v_before,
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
      "create requires complete output handoffs and 2–4 stages, rejects duplicate and nested sources",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h])) |> ignore
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "addStage", [@bridge.value("Researcher")]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("already"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editHandoff", [
          @bridge.value(1),
          @bridge.value(" "),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editHandoff", [
          @bridge.value(1),
          @bridge.checked_call(@bridge.value("x"), "repeat", [
            @bridge.value(2001),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editHandoff", [
          @bridge.value(1),
          @bridge.value("Return a reviewed brief."),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "save", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_saved_id : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_c, "state"), "created"),
          "id",
        )
        @bridge.checked_call(v_c, "newComposition", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "addStage", [v_saved_id]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("single-stage"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "addStage", [@bridge.value("Researcher")])
        |> ignore
        @bridge.checked_call(v_c, "editHandoff", [
          @bridge.value(0),
          @bridge.value("Final"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.get(@bridge.get(v_c, "state"), "records"),
          "push",
          [
            @bridge.checked_invoke(v_source, [@bridge.value("Fourth")]),
            @bridge.checked_invoke(v_source, [@bridge.value("Fifth")]),
          ],
        )
        |> ignore
        @bridge.checked_call(v_c, "addStage", [@bridge.value("Critic")])
        |> ignore
        @bridge.checked_call(v_c, "addStage", [@bridge.value("Writer")])
        |> ignore
        @bridge.checked_call(v_c, "addStage", [@bridge.value("Fourth")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "addStage", [@bridge.value("Fifth")]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "draft"),
                "composition",
              ),
              "stages",
            ),
            "length",
          ),
          @bridge.value(4),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "combined reference overflow is rejected atomically and shared paths count only once",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_many : @bridge.V = @bridge.checked_call(
          @bridge.global("Array"),
          "from",
          [
            @bridge.object([("length", @bridge.value(20))]),
            @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
              @bridge.value("wiki/file-" + @bridge.text(v_index) + ".md")
            }),
          ],
        )
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([
            @bridge.checked_invoke(v_source, [
              @bridge.value("Researcher"),
              @bridge.object([("knowledge_paths", v_many)]),
            ]),
            @bridge.checked_invoke(v_source, [
              @bridge.value("Critic"),
              @bridge.object([
                (
                  "knowledge_paths",
                  @bridge.list([@bridge.value("wiki/new.md")]),
                ),
              ]),
            ]),
            @bridge.checked_invoke(v_source, [
              @bridge.value("Writer"),
              @bridge.object([
                (
                  "knowledge_paths",
                  @bridge.list([@bridge.value("wiki/file-0.md")]),
                ),
              ]),
            ]),
          ]),
        ])
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "newComposition", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "addStage", [@bridge.value("Researcher")]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "addStage", [@bridge.value("Critic")]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("exceed 20"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "draft"),
                "composition",
              ),
              "stages",
            ),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "addStage", [@bridge.value("Writer")]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "draft"),
              "knowledge_paths",
            ),
            "length",
          ),
          @bridge.value(20),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "composition snapshots cannot silently lose inherited knowledge or switch Book",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h])) |> ignore
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        let v_before : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [@bridge.get(@bridge.get(v_c, "state"), "draft")],
        )
        @bridge.checked_call(v_c, "chooseBook", [@bridge.value("other")])
        |> ignore
        @bridge.checked_call(v_c, "toggleKnowledge", [
          @bridge.value("raw/shared.md"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "toggleCapability", [
          @bridge.value("Find evidence"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "search", [@bridge.value("unrelated")]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
          ]),
          v_before,
        ])
        |> ignore
        @bridge.checked_call(v_c, "removeStage", [@bridge.value(1)]) |> ignore
        @bridge.checked_call(v_c, "removeStage", [@bridge.value(0)]) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "draft"), "book"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            "knowledge_paths",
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
      "saved composition tampering fails closed and leaves local bytes unchanged",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h])) |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "create", [])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "controller"), "save", [])
        |> ignore
        let v_base : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
              v_key.val,
            ]),
          ],
        )
        for
          item_9331 in @bridge.entries(
            @bridge.list([
              @bridge.value((v_item : @bridge.V) => {
                @bridge.put(
                  @bridge.get(v_item, "composition"),
                  "contract",
                  @bridge.value("wrong"),
                )
                |> ignore
                @bridge.missing
              }),
              @bridge.value((v_item : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_item, "composition"),
                          "stages",
                        ),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "source",
                    ),
                    "book",
                  ),
                  "version",
                  @bridge.value("other"),
                )
                |> ignore
                @bridge.missing
              }),
              @bridge.value((v_item : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_item, "composition"), "stages"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "source",
                  ),
                  "contract",
                  @bridge.value("wrong"),
                )
                |> ignore
                @bridge.missing
              }),
              @bridge.value((v_item : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_item, "composition"), "stages"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "source",
                  ),
                  "composition",
                  @bridge.object([]),
                )
                |> ignore
                @bridge.missing
              }),
              @bridge.value((v_item : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_item, "composition"), "stages"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "source",
                  ),
                  "id",
                  @bridge.get(v_item, "id"),
                )
                |> ignore
                @bridge.missing
              }),
              @bridge.value((v_item : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_item, "composition"), "stages"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "source",
                  ),
                  "knowledge_paths",
                  @bridge.list([@bridge.value("../outside")]),
                )
                |> ignore
                @bridge.missing
              }),
              @bridge.value((v_item : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_item, "composition"), "stages"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "handoff",
                  @bridge.value(""),
                )
                |> ignore
                @bridge.missing
              }),
              @bridge.value((v_item : @bridge.V) => {
                @bridge.put(v_item, "knowledge_paths", @bridge.list([]))
                |> ignore
                @bridge.missing
              }),
              @bridge.value((v_item : @bridge.V) => {
                @bridge.put(v_item, "capabilities", @bridge.list([])) |> ignore
                @bridge.missing
              }),
            ]),
          ) {
          let v_corrupt : @bridge.V = item_9331
          let v_data : @bridge.V = @bridge.checked_invoke(
            @bridge.global("structuredClone"),
            [v_base],
          )
          @bridge.checked_invoke(v_corrupt, [
            @bridge.get(
              @bridge.get(v_data, "records"),
              @bridge.text(@bridge.value(0)),
            ),
          ])
          |> ignore
          let v_raw : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "stringify",
            [v_data],
          )
          @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
            v_key.val,
            v_raw,
          ])
          |> ignore
          let v_restarted : @bridge.V = @bridge.checked_invoke(v_harness.val, [
            @bridge.list([]),
            @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
          ])
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_restarted, "controller"),
              "open",
              [],
            ),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(
              @bridge.get(@bridge.get(v_restarted, "controller"), "state"),
              "storage_error",
            ),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("could not be read"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(
              @bridge.get(@bridge.get(v_restarted, "controller"), "state"),
              "records",
            ),
            @bridge.list([]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
              v_key.val,
            ]),
            v_raw,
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
      "a large composed prompt is blocked before create or chat dispatch",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_long : @bridge.V = @bridge.checked_call(
          @bridge.value("x"),
          "repeat",
          [@bridge.value(8000)],
        )
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.checked_call(
            @bridge.checked_invoke(v_originals.val, []),
            "map",
            [
              @bridge.value((v_item : @bridge.V) => {
                let object_10486 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_10486, v_item,
                ])
                |> ignore
                @bridge.put(object_10486, "purpose", v_long) |> ignore
                @bridge.put(object_10486, "example", v_long) |> ignore
                object_10486
              }),
            ],
          ),
        ])
        @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h])) |> ignore
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.checked_call(v_c, "addStage", [@bridge.value("Writer")])
        |> ignore
        @bridge.checked_call(v_c, "editHandoff", [
          @bridge.value(2),
          @bridge.value("Final output"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("48,000-character"),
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
      "composition remains recoverable across close, repeated preparation and rejected native staging",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h])) |> ignore
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        v_draft.val = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [@bridge.get(@bridge.get(v_c, "state"), "draft")],
        )
        @bridge.checked_call(v_c, "close", []) |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "draft"),
          v_draft.val,
        ])
        |> ignore
        @bridge.checked_call(v_c, "create", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "newComposition", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "newDraft", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        let v_request_id : @bridge.V = @bridge.get(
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
        )
        @bridge.checked_call(v_c, "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", v_request_id),
              ("message", @bridge.value("Finish your current Code draft.")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "open"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Code draft"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "created"),
                "composition",
              ),
              "stages",
            ),
            "length",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "fresh Book catalog rejects stale composite use and preserves the local definition",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_11688 in @bridge.entries(
            @bridge.list([
              @bridge.list([]),
              @bridge.list([
                {
                  let object_11713 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_11713,
                    v_passport.val,
                  ])
                  |> ignore
                  @bridge.put(object_11713, "version", @bridge.value("2"))
                  |> ignore
                  object_11713
                },
              ]),
              @bridge.list([
                {
                  let object_11746 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_11746,
                    v_passport.val,
                  ])
                  |> ignore
                  @bridge.put(
                    object_11746,
                    "status",
                    @bridge.value("needs_attention"),
                  )
                  |> ignore
                  object_11746
                },
              ]),
              @bridge.list([
                {
                  let object_11792 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_11792,
                    v_passport.val,
                  ])
                  |> ignore
                  @bridge.put(
                    object_11792,
                    "capabilities",
                    @bridge.list([@bridge.value("Find evidence")]),
                  )
                  |> ignore
                  object_11792
                },
              ]),
            ]),
          ) {
          let v_next : @bridge.V = item_11688
          let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
          @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h]))
          |> ignore
          @bridge.checked_call(@bridge.get(v_h, "controller"), "create", [])
          |> ignore
          let v_definition : @bridge.V = @bridge.checked_invoke(
            @bridge.global("structuredClone"),
            [
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "controller"), "state"),
                "created",
              ),
            ],
          )
          @bridge.checked_call(v_h, "setAgents", [v_next]) |> ignore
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
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "created",
            ),
            v_definition,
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
      "conflicting and failed composition saves never overwrite saved source revisions or report success",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h])) |> ignore
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.checked_call(v_c, "create", []) |> ignore
        let v_changed : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
              v_key.val,
            ]),
          ],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(v_changed, "records"),
            @bridge.text(@bridge.value(0)),
          ),
          "revision",
          @bridge.value(2),
        )
        |> ignore
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [v_changed],
        )
        @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
          v_key.val,
          v_raw,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "save", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("another window"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            v_key.val,
          ]),
          v_raw,
        ])
        |> ignore
        @bridge.checked_call(v_c, "close", []) |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        let v_before : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "storage"),
          "getItem",
          [v_key.val],
        )
        @bridge.put(
          @bridge.get(v_h, "storage"),
          "setItem",
          @bridge.value(() => {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value("quota exceeded"),
              ]),
            )
          }),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "save", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("quota"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            v_key.val,
          ]),
          v_before,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "created"),
            "composition",
          ),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "validated composition helper rejects self inclusion and derives order-sensitive stable unions",
    ),
    @bridge.value(() => {
      let v_composition : @bridge.V = @bridge.object([
        ("contract", @bridge.get(bindings, "compositionContract")),
        (
          "stages",
          @bridge.call(
            @bridge.call(@bridge.invoke(v_originals.val, []), "slice", [
              @bridge.value(0),
              @bridge.value(2),
            ]),
            "map",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.object([
                  ("source", v_item),
                  ("handoff", @bridge.value("Cited handoff")),
                ])
              }),
            ],
          ),
        ),
      ])
      let v_record : @bridge.V = {
        let object_13193 = @bridge.object([])
        @bridge.put(object_13193, "id", @bridge.value("combined")) |> ignore
        @bridge.put(object_13193, "book", v_book) |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [
          object_13193,
          @bridge.invoke(@bridge.get(bindings, "compositionSelections"), [
            v_composition,
          ]),
        ])
        |> ignore
        object_13193
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "validComposition"), [
          v_composition, v_record,
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "validComposition"), [
          v_composition,
          {
            let object_13362 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_13362, v_record,
            ])
            |> ignore
            @bridge.put(object_13362, "id", @bridge.value("Researcher"))
            |> ignore
            object_13362
          },
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_composition, "stages"), "reverse", [])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "validComposition"), [
          v_composition, v_record,
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "composed creator fills a new task while preserving every captured stage and its handoff",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_compose.val, [v_h])) |> ignore
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.checked_call(v_c, "editTaskTemplate", [
          @bridge.value("Evaluate {{period}} for {{audience}}"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_snapshot : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [@bridge.get(@bridge.get(v_c, "state"), "created")],
        )
        @bridge.checked_call(v_c, "editTaskInput", [
          @bridge.value("period"),
          @bridge.value("November"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editTaskInput", [
          @bridge.value("audience"),
          @bridge.value("operators"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "previewTask", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTask", [])),
          @bridge.value(true),
        ])
        |> ignore
        let v_prompt : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.get(v_h, "dispatches"),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.text(@bridge.value(2)),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Evaluate November for operators"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 1: Researcher"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 2: Critic"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Hand off cited findings"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.get(@bridge.get(v_c, "state"), "created"),
          ]),
          v_snapshot,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
