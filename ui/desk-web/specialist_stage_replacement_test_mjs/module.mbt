///|
/// ui/rabbita-desk/specialist-stage-replacement.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_passport : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_updated : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_critic : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_writer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_composition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_edit : Ref[@bridge.V] = Ref(@bridge.missing)
  v_harness.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_records : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.list([
        @bridge.invoke(v_composition.val, []),
        @bridge.invoke(v_updated.val, []),
        @bridge.invoke(v_critic.val, []),
        @bridge.invoke(v_writer.val, []),
      ])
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
    let v_dispatches : @bridge.V = @bridge.list([])
    let mut v_serial : @bridge.V = @bridge.value(0)
    let v_controller : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "createSpecialistController"),
      [
        {
          let object_2160 = @bridge.object([])
          @bridge.put(object_2160, "scope", v_scope.val) |> ignore
          @bridge.put(object_2160, "storage", v_storage.val) |> ignore
          @bridge.put(
            object_2160,
            "id",
            @bridge.value(() => {
              @bridge.value(
                "local-" +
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
            object_2160,
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          )
          |> ignore
          @bridge.put(
            object_2160,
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
                          (
                            "contract_id",
                            @bridge.value("moonsuite.agent-catalog.v1"),
                          ),
                          ("ok", @bridge.value(true)),
                          (
                            "agents",
                            @bridge.list([
                              @bridge.checked_invoke(
                                @bridge.global("structuredClone"),
                                [v_passport.val],
                              ),
                            ]),
                          ),
                        ])
                      })
                    }),
                  ),
                ])
              })
            }),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_2160, v_options,
          ])
          |> ignore
          object_2160
        },
      ],
    )
    return @bridge.object([
      ("controller", v_controller),
      ("storage", v_storage.val),
      ("dispatches", v_dispatches),
    ])
  })
  v_edit.val = @bridge.value((v_h : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
      )
      |> ignore
      @bridge.checked_call(@bridge.get(v_h, "controller"), "reopen", [
        @bridge.value("Composed"),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(v_h, "controller"), "revise", [])
      |> ignore
      return @bridge.get(v_h, "controller")
    })
  })
  v_scope.val = @bridge.value("stage-replacement-library")
  v_key.val = @bridge.invoke(@bridge.get(bindings, "specialistStorageKeyFor"), [
    v_scope.val,
  ])
  let v_book : @bridge.V = @bridge.object([
    ("workspace_id", @bridge.value("research")),
    ("book_id", @bridge.value("research-book")),
    ("version", @bridge.value("1")),
    ("name", @bridge.value("Research Book")),
  ])
  v_passport.val = {
    let object_472 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [object_472, v_book])
    |> ignore
    @bridge.put(
      object_472,
      "contract_id",
      @bridge.value("moonsuite.agent-passport.v1"),
    )
    |> ignore
    @bridge.put(object_472, "source_kind", @bridge.value("moonbook")) |> ignore
    @bridge.put(object_472, "status", @bridge.value("ready")) |> ignore
    @bridge.put(
      object_472,
      "capabilities",
      @bridge.list([
        @bridge.value("Find"),
        @bridge.value("Review"),
        @bridge.value("Write"),
      ]),
    )
    |> ignore
    object_472
  }
  let v_source : @bridge.V = @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
    let v_changes : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let object_651 = @bridge.object([])
    @bridge.put(
      object_651,
      "contract",
      @bridge.value("moondesk.specialist-preset.v1"),
    )
    |> ignore
    @bridge.put(object_651, "id", v_id) |> ignore
    @bridge.put(object_651, "revision", @bridge.value(1)) |> ignore
    @bridge.put(object_651, "name", v_id) |> ignore
    @bridge.put(
      object_651,
      "purpose",
      @bridge.value("Perform " + @bridge.text(v_id) + " work"),
    )
    |> ignore
    @bridge.put(
      object_651,
      "example",
      @bridge.value("Example for " + @bridge.text(v_id) + ""),
    )
    |> ignore
    @bridge.put(object_651, "book", v_book) |> ignore
    @bridge.put(
      object_651,
      "knowledge_paths",
      @bridge.list([
        @bridge.value("wiki/" + @bridge.text(v_id) + ".md"),
        @bridge.value("raw/shared.md"),
      ]),
    )
    |> ignore
    @bridge.put(
      object_651,
      "capabilities",
      @bridge.list([@bridge.value("Find")]),
    )
    |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [object_651, v_changes])
    |> ignore
    object_651
  })
  let v_old : @bridge.V = @bridge.value(() => {
    @bridge.invoke(v_source, [@bridge.value("Researcher")])
  })
  v_updated.val = @bridge.value(() => {
    @bridge.invoke(v_source, [
      @bridge.value("Researcher"),
      @bridge.object([
        ("name", @bridge.value("Evidence analyst")),
        ("revision", @bridge.value(2)),
        ("purpose", @bridge.value("Distinguish conflicting evidence.")),
        ("example", @bridge.value("Compare the new report.")),
        ("capabilities", @bridge.list([@bridge.value("Review")])),
        (
          "knowledge_paths",
          @bridge.list([
            @bridge.value("wiki/method-v2.md"),
            @bridge.value("raw/shared.md"),
          ]),
        ),
        (
          "task_form",
          @bridge.object([
            ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
            ("template", @bridge.value("Compare {{report}}")),
          ]),
        ),
      ]),
    ])
  })
  v_critic.val = @bridge.value(() => {
    @bridge.invoke(v_source, [
      @bridge.value("Critic"),
      @bridge.object([("capabilities", @bridge.list([@bridge.value("Review")]))]),
    ])
  })
  v_writer.val = @bridge.value(() => {
    @bridge.invoke(v_source, [
      @bridge.value("Writer"),
      @bridge.object([("capabilities", @bridge.list([@bridge.value("Write")]))]),
    ])
  })
  v_composition.val = @bridge.value(() => {
    let v_stages : Ref[@bridge.V] = Ref(@bridge.missing)
    v_stages.val = @bridge.object([
      ("contract", @bridge.get(bindings, "compositionContract")),
      (
        "stages",
        @bridge.list([
          @bridge.object([
            ("source", @bridge.invoke(v_old, [])),
            ("handoff", @bridge.value("Give cited findings to the critic.")),
          ]),
          @bridge.object([
            ("source", @bridge.invoke(v_critic.val, [])),
            ("handoff", @bridge.value("Deliver the final checked report.")),
          ]),
        ]),
      ),
    ])
    return @bridge.invoke(v_source, [
      @bridge.value("Composed"),
      {
        let object_1667 = @bridge.object([])
        @bridge.put(object_1667, "name", @bridge.value("Report creator"))
        |> ignore
        @bridge.put(object_1667, "composition", v_stages.val) |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [
          object_1667,
          @bridge.invoke(@bridge.get(bindings, "compositionSelections"), [
            v_stages.val,
          ]),
        ])
        |> ignore
        object_1667
      },
    ])
  })
  let v_bytes : @bridge.V = @bridge.value((v_content : @bridge.V) => {
    @bridge.get(
      @bridge.call(
        @bridge.construct(@bridge.global("TextEncoder"), []),
        "encode",
        [v_content],
      ),
      "buffer",
    )
  })
  let v_file : @bridge.V = @bridge.value((v_content : @bridge.V) => {
    @bridge.object([
      ("name", @bridge.value("task-only.txt")),
      ("size", @bridge.get(@bridge.invoke(v_bytes, [v_content]), "byteLength")),
      (
        "arrayBuffer",
        @bridge.value(() => {
          @bridge.promise(() => @bridge.checked_invoke(v_bytes, [v_content]))
        }),
      ),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "refresh a renamed/revised source in place, then save/reload and prepare the exact revised output brief",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_records : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_edit.val, [v_h]),
        )
        let v_before : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "storage"),
          "getItem",
          [v_key.val],
        )
        let v_original_draft : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [@bridge.get(@bridge.get(v_c, "state"), "draft")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "previewStageReplacement", [
            @bridge.value(0),
            @bridge.value("Researcher"),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "draft"),
          v_original_draft,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            v_key.val,
          ]),
          v_before,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_c, "state"), "stageReplacement"),
                      "candidate",
                    ),
                    "composition",
                  ),
                  "stages",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "source",
            ),
            "name",
          ),
          @bridge.value("Evidence analyst"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyStageReplacement", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "draft"),
                "composition",
              ),
              "stages",
            ),
            "map",
            [
              @bridge.value((v_stage : @bridge.V) => {
                @bridge.get(v_stage, "handoff")
              }),
            ],
          ),
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_original_draft, "composition"), "stages"),
            "map",
            [
              @bridge.value((v_stage : @bridge.V) => {
                @bridge.get(v_stage, "handoff")
              }),
            ],
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "draft"),
                "composition",
              ),
              "stages",
            ),
            "map",
            [
              @bridge.value((v_stage : @bridge.V) => {
                @bridge.get(@bridge.get(v_stage, "source"), "id")
              }),
            ],
          ),
          @bridge.list([@bridge.value("Researcher"), @bridge.value("Critic")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            "knowledge_paths",
          ),
          @bridge.list([
            @bridge.value("wiki/method-v2.md"),
            @bridge.value("raw/shared.md"),
            @bridge.value("wiki/Critic.md"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            "capabilities",
          ),
          @bridge.list([@bridge.value("Review")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_c, "state"), "draft"),
                    "composition",
                  ),
                  "stages",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "source",
            ),
            "task_form",
          ),
          @bridge.get(@bridge.checked_invoke(v_updated.val, []), "task_form"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
          @bridge.checked_invoke(v_composition.val, []),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            v_key.val,
          ]),
          v_before,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "created"), "id"),
          @bridge.value("Composed"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "created"),
            "revision",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "save", []),
          @bridge.value(true),
        ])
        |> ignore
        v_records.val = @bridge.get(
          @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
              v_key.val,
            ]),
          ]),
          "records",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(v_records.val, "find", [
            @bridge.value((v_record : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "id"),
                  @bridge.value("Researcher"),
                ),
              )
            }),
          ]),
          @bridge.checked_invoke(v_updated.val, []),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(v_records.val, "find", [
            @bridge.value((v_record : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "id"),
                  @bridge.value("Critic"),
                ),
              )
            }),
          ]),
          @bridge.checked_invoke(v_critic.val, []),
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
          @bridge.value("Composed"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_restarted, "controller"),
              "tryExample",
              [],
            ),
          ),
          @bridge.value(true),
        ])
        |> ignore
        let v_prompt : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.get(v_restarted, "dispatches"),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.text(@bridge.value(2)),
        )
        let v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(
                @bridge.get(v_restarted, "dispatches"),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.text(@bridge.value(3)),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_prompt,
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            @bridge.get(@bridge.get(v_c, "state"), "created"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 1: Evidence analyst"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Researcher · revision 2"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Give cited findings to the critic"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Perform Researcher work|@wiki\\/Researcher.md"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_binding, "knowledge_paths"),
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "created"),
            "knowledge_paths",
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
      "replace a deleted source with a different creator without losing its handoff or position",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([
            @bridge.checked_invoke(v_composition.val, []),
            @bridge.checked_invoke(v_critic.val, []),
            @bridge.checked_invoke(v_writer.val, []),
          ]),
        ])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_edit.val, [v_h]),
        )
        let v_original : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [@bridge.get(@bridge.get(v_c, "state"), "draft")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "previewStageReplacement", [
            @bridge.value(0),
            @bridge.value("Researcher"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("saved single-stage"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "draft"),
          v_original,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "previewStageReplacement", [
            @bridge.value(0),
            @bridge.value("Writer"),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyStageReplacement", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "draft"),
                "composition",
              ),
              "stages",
            ),
            "map",
            [
              @bridge.value((v_stage : @bridge.V) => {
                @bridge.get(@bridge.get(v_stage, "source"), "id")
              }),
            ],
          ),
          @bridge.list([@bridge.value("Writer"), @bridge.value("Critic")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "draft"),
                  "composition",
                ),
                "stages",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "handoff",
          ),
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_original, "composition"), "stages"),
              @bridge.text(@bridge.value(0)),
            ),
            "handoff",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            @bridge.get(@bridge.get(v_c, "state"), "created"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 1: Writer"),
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
      "cancel, repeated compare/apply, and close keep mutation explicitly bounded to the pending draft",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_edit.val, [v_h]),
        )
        let v_before : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [@bridge.get(@bridge.get(v_c, "state"), "draft")],
        )
        @bridge.checked_call(v_c, "previewStageReplacement", [
          @bridge.value(0),
          @bridge.value("Researcher"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "cancelStageReplacement", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyStageReplacement", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "draft"),
          v_before,
        ])
        |> ignore
        @bridge.checked_call(v_c, "previewStageReplacement", [
          @bridge.value(0),
          @bridge.value("Researcher"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "previewStageReplacement", [
          @bridge.value(0),
          @bridge.value("Writer"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyStageReplacement", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyStageReplacement", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_c, "state"), "draft"),
                    "composition",
                  ),
                  "stages",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "source",
            ),
            "id",
          ),
          @bridge.value("Writer"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "previewStageReplacement", [
            @bridge.value(0),
            @bridge.value("Writer"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("already uses"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "previewStageReplacement", [
          @bridge.value(0),
          @bridge.value("Researcher"),
        ])
        |> ignore
        let v_edited : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [@bridge.get(@bridge.get(v_c, "state"), "draft")],
        )
        @bridge.checked_call(v_c, "close", []) |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "stageReplacement"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyStageReplacement", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "draft"),
          v_edited,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
                    v_key.val,
                  ]),
                ]),
                "records",
              ),
              @bridge.text(@bridge.value(0)),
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
      "renaming, changing a handoff or form after comparison rejects stale apply and retains edits",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_7039 in @bridge.entries(
            @bridge.list([
              @bridge.value((v_c : @bridge.V) => {
                @bridge.call(v_c, "edit", [
                  @bridge.value("name"),
                  @bridge.value("Another creator name"),
                ])
              }),
              @bridge.value((v_c : @bridge.V) => {
                @bridge.call(v_c, "editHandoff", [
                  @bridge.value(0),
                  @bridge.value("New required output"),
                ])
              }),
              @bridge.value((v_c : @bridge.V) => {
                @bridge.call(v_c, "editTaskTemplate", [
                  @bridge.value("Create {{report}}"),
                ])
              }),
            ]),
          ) {
          let v_mutate : @bridge.V = item_7039
          let v_c : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_edit.val, [
              @bridge.checked_invoke(v_harness.val, []),
            ]),
          )
          @bridge.checked_call(v_c, "previewStageReplacement", [
            @bridge.value(0),
            @bridge.value("Researcher"),
          ])
          |> ignore
          @bridge.checked_invoke(v_mutate, [v_c]) |> ignore
          let v_edited : @bridge.V = @bridge.checked_invoke(
            @bridge.global("structuredClone"),
            [@bridge.get(@bridge.get(v_c, "state"), "draft")],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "applyStageReplacement", []),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(@bridge.get(v_c, "state"), "status"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("draft changed"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            v_edited,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_c, "state"), "stageReplacement"),
            @bridge.null_value,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "previewStageReplacement", [
              @bridge.value(0),
              @bridge.value("Researcher"),
            ]),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "applyStageReplacement", []),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "draft"), "name"),
            @bridge.get(v_edited, "name"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_c, "state"), "draft"),
                    "composition",
                  ),
                  "stages",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "handoff",
            ),
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_edited, "composition"), "stages"),
                @bridge.text(@bridge.value(0)),
              ),
              "handoff",
            ),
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
      "reordering, removing, adding stages and creator navigation invalidate pending comparisons",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_7910 in @bridge.entries(
            @bridge.list([
              @bridge.value((v_c : @bridge.V) => {
                @bridge.call(v_c, "moveStage", [
                  @bridge.value(0),
                  @bridge.value(1),
                ])
              }),
              @bridge.value((v_c : @bridge.V) => {
                @bridge.call(v_c, "removeStage", [@bridge.value(0)])
              }),
              @bridge.value((v_c : @bridge.V) => {
                @bridge.call(v_c, "addStage", [@bridge.value("Writer")])
              }),
              @bridge.value((v_c : @bridge.V) => {
                @bridge.call(v_c, "newDraft", [])
              }),
              @bridge.value((v_c : @bridge.V) => {
                @bridge.call(v_c, "reopen", [@bridge.value("Researcher")])
              }),
              @bridge.value((v_c : @bridge.V) => {
                @bridge.call(v_c, "forkSaved", [@bridge.value("Researcher")])
              }),
            ]),
          ) {
          let v_mutate : @bridge.V = item_7910
          let v_c : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_edit.val, [
              @bridge.checked_invoke(v_harness.val, []),
            ]),
          )
          @bridge.checked_call(v_c, "previewStageReplacement", [
            @bridge.value(0),
            @bridge.value("Researcher"),
          ])
          |> ignore
          @bridge.checked_invoke(v_mutate, [v_c]) |> ignore
          let v_edited : @bridge.V = @bridge.checked_invoke(
            @bridge.global("structuredClone"),
            [@bridge.get(@bridge.get(v_c, "state"), "draft")],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_c, "state"), "stageReplacement"),
            @bridge.null_value,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "applyStageReplacement", []),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            v_edited,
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
      "new or deleted saved source in another window blocks preview/apply without losing local work",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_8493 in @bridge.entries(
            @bridge.list([
              @bridge.value((v_records : @bridge.V) => {
                @bridge.put(
                  @bridge.call(v_records, "find", [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "id"),
                          @bridge.value("Researcher"),
                        ),
                      )
                    }),
                  ]),
                  "revision",
                  @bridge.value(3),
                )
                |> ignore
                @bridge.missing
              }),
              @bridge.value((v_records : @bridge.V) => {
                @bridge.call(v_records, "splice", [
                  @bridge.call(v_records, "findIndex", [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "id"),
                          @bridge.value("Researcher"),
                        ),
                      )
                    }),
                  ]),
                  @bridge.value(1),
                ])
              }),
            ]),
          ) {
          let v_change : @bridge.V = item_8493
          let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
          let v_c : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_edit.val, [v_h]),
          )
          let v_before : @bridge.V = @bridge.checked_invoke(
            @bridge.global("structuredClone"),
            [@bridge.get(@bridge.get(v_c, "state"), "draft")],
          )
          @bridge.checked_call(v_c, "previewStageReplacement", [
            @bridge.value(0),
            @bridge.value("Researcher"),
          ])
          |> ignore
          let v_store : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "parse",
            [
              @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
                v_key.val,
              ]),
            ],
          )
          @bridge.checked_invoke(v_change, [@bridge.get(v_store, "records")])
          |> ignore
          let v_raw : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "stringify",
            [v_store],
          )
          @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
            v_key.val,
            v_raw,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "applyStageReplacement", []),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(@bridge.get(v_c, "state"), "status"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("Saved specialists changed"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            v_before,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
              v_key.val,
            ]),
            v_raw,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "previewStageReplacement", [
              @bridge.value(0),
              @bridge.value("Researcher"),
            ]),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(v_c, "close", []) |> ignore
          @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            v_before,
          ])
          |> ignore
          let v_exists : @bridge.V = @bridge.checked_call(
            @bridge.get(v_store, "records"),
            "some",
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
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "previewStageReplacement", [
              @bridge.value(0),
              @bridge.value("Researcher"),
            ]),
            v_exists,
          ])
          |> ignore
          if @bridge.truth(v_exists) {
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_c, "state"),
                            "stageReplacement",
                          ),
                          "candidate",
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
              @bridge.value(3),
            ])
            |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "invalid source identity, incompatible Book, duplicate or nested creator never mutate composition",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_edit.val, [v_h]),
        )
        let v_before : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [@bridge.get(@bridge.get(v_c, "state"), "draft")],
        )
        for
          item_9742 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value(-@bridge.number(@bridge.value(1))),
                @bridge.value("Writer"),
              ]),
              @bridge.list([@bridge.value(1.5), @bridge.value("Writer")]),
              @bridge.list([@bridge.value(5), @bridge.value("Writer")]),
              @bridge.list([@bridge.value(0), @bridge.value("missing")]),
              @bridge.list([@bridge.value(0), @bridge.value("Critic")]),
              @bridge.list([@bridge.value(0), @bridge.value("Composed")]),
            ]),
          ) {
          let group_9753 : @bridge.V = item_9742
          let v_index : @bridge.V = @bridge.get(group_9753, "0")
          let v_source_id : @bridge.V = @bridge.get(group_9753, "1")
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "previewStageReplacement", [
              v_index, v_source_id,
            ]),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            v_before,
          ])
          |> ignore
        }
        for
          item_9989 in @bridge.entries(
            @bridge.list([
              @bridge.object([("workspace_id", @bridge.value("other"))]),
              @bridge.object([("book_id", @bridge.value("other"))]),
              @bridge.object([("version", @bridge.value("2"))]),
            ]),
          ) {
          let v_changes : @bridge.V = item_9989
          let v_other : @bridge.V = @bridge.checked_invoke(v_source, [
            @bridge.value("Other"),
            @bridge.object([
              (
                "book",
                {
                  let object_10124 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_10124, v_book,
                  ])
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_10124, v_changes,
                  ])
                  |> ignore
                  object_10124
                },
              ),
            ]),
          ])
          let v_separate : @bridge.V = @bridge.checked_invoke(v_harness.val, [
            @bridge.list([
              @bridge.checked_invoke(v_composition.val, []),
              v_other,
              @bridge.checked_invoke(v_critic.val, []),
            ]),
          ])
          let v_editor : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_edit.val, [v_separate]),
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_editor, "previewStageReplacement", [
              @bridge.value(0),
              @bridge.value("Other"),
            ]),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(@bridge.get(v_editor, "state"), "status"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("same exact"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_editor, "state"), "draft"),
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
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "unavailable Book and removed capability reject the replacement before draft mutation",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_10548 in @bridge.entries(
            @bridge.list([
              @bridge.list([]),
              @bridge.list([
                {
                  let object_10575 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_10575,
                    v_passport.val,
                  ])
                  |> ignore
                  @bridge.put(
                    object_10575,
                    "status",
                    @bridge.value("unavailable"),
                  )
                  |> ignore
                  object_10575
                },
              ]),
              @bridge.list([
                {
                  let object_10617 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_10617,
                    v_passport.val,
                  ])
                  |> ignore
                  @bridge.put(object_10617, "version", @bridge.value("2"))
                  |> ignore
                  object_10617
                },
              ]),
              @bridge.list([
                {
                  let object_10650 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_10650,
                    v_passport.val,
                  ])
                  |> ignore
                  @bridge.put(
                    object_10650,
                    "capabilities",
                    @bridge.list([@bridge.value("Find")]),
                  )
                  |> ignore
                  object_10650
                },
              ]),
            ]),
          ) {
          let v_agents : @bridge.V = item_10548
          let v_c : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_edit.val, [
              @bridge.checked_invoke(v_harness.val, []),
            ]),
          )
          let v_before : @bridge.V = @bridge.checked_invoke(
            @bridge.global("structuredClone"),
            [@bridge.get(@bridge.get(v_c, "state"), "draft")],
          )
          @bridge.put(@bridge.get(v_c, "state"), "agents", v_agents) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "previewStageReplacement", [
              @bridge.value(0),
              @bridge.value("Researcher"),
            ]),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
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
      "combined reference/capability bounds apply to replacement atomically",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_11007 in @bridge.entries(
            @bridge.list([
              @bridge.object([
                (
                  "knowledge_paths",
                  @bridge.checked_call(@bridge.global("Array"), "from", [
                    @bridge.object([("length", @bridge.value(20))]),
                    @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                      @bridge.value("wiki/new-" + @bridge.text(v_i) + ".md")
                    }),
                  ]),
                ),
              ]),
              @bridge.object([
                (
                  "capabilities",
                  @bridge.checked_call(@bridge.global("Array"), "from", [
                    @bridge.object([("length", @bridge.value(16))]),
                    @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                      @bridge.value("cap-" + @bridge.text(v_i) + "")
                    }),
                  ]),
                ),
              ]),
            ]),
          ) {
          let v_changes : @bridge.V = item_11007
          let v_replacement : @bridge.V = @bridge.checked_invoke(v_source, [
            @bridge.value("Large"),
            v_changes,
          ])
          let v_c : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_edit.val, [
              @bridge.checked_invoke(v_harness.val, [
                @bridge.list([
                  @bridge.checked_invoke(v_composition.val, []),
                  v_replacement,
                  @bridge.checked_invoke(v_critic.val, []),
                ]),
              ]),
            ]),
          )
          @bridge.put(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "agents"),
              @bridge.text(@bridge.value(0)),
            ),
            "capabilities",
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(v_passport.val, "capabilities"),
                ]),
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(v_replacement, "capabilities"),
                ]),
              ]),
            ),
          )
          |> ignore
          let v_before : @bridge.V = @bridge.checked_invoke(
            @bridge.global("structuredClone"),
            [@bridge.get(@bridge.get(v_c, "state"), "draft")],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "previewStageReplacement", [
              @bridge.value(0),
              @bridge.value("Large"),
            ]),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(@bridge.get(v_c, "state"), "status"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("exceed 20 knowledge files or 16 capabilities"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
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
      "replacement participates in the existing complete-brief bound and failed save recovery",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_long : @bridge.V = @bridge.checked_call(
          @bridge.value("x"),
          "repeat",
          [@bridge.value(8000)],
        )
        let v_large : @bridge.V = @bridge.checked_invoke(v_source, [
          @bridge.value("Large"),
          @bridge.object([("purpose", v_long), ("example", v_long)]),
        ])
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([
            @bridge.checked_invoke(v_composition.val, []),
            v_large,
            @bridge.checked_invoke(v_critic.val, []),
            @bridge.checked_invoke(v_writer.val, []),
          ]),
        ])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_edit.val, [v_h]),
        )
        @bridge.checked_call(v_c, "edit", [@bridge.value("purpose"), v_long])
        |> ignore
        @bridge.checked_call(v_c, "edit", [@bridge.value("example"), v_long])
        |> ignore
        @bridge.checked_call(v_c, "addStage", [@bridge.value("Writer")])
        |> ignore
        @bridge.checked_call(v_c, "editHandoff", [
          @bridge.value(2),
          @bridge.value("Final"),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "draft"),
                  "composition",
                ),
                "stages",
              ),
              @bridge.text(@bridge.value(1)),
            ),
            "source",
          ),
          "purpose",
          v_long,
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "draft"),
                  "composition",
                ),
                "stages",
              ),
              @bridge.text(@bridge.value(1)),
            ),
            "source",
          ),
          "example",
          v_long,
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "previewStageReplacement", [
            @bridge.value(0),
            @bridge.value("Large"),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyStageReplacement", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_before : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "storage"),
          "getItem",
          [v_key.val],
        )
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
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            v_key.val,
          ]),
          v_before,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        let v_normal : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_editor : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_edit.val, [v_normal]),
        )
        @bridge.checked_call(v_editor, "previewStageReplacement", [
          @bridge.value(0),
          @bridge.value("Researcher"),
        ])
        |> ignore
        @bridge.checked_call(v_editor, "applyStageReplacement", []) |> ignore
        @bridge.checked_call(v_editor, "create", []) |> ignore
        @bridge.put(
          @bridge.get(v_normal, "storage"),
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
          @bridge.checked_call(v_editor, "save", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_editor, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("quota exceeded"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_editor, "state"), "created"),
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
      "R626 task files cannot leak into stage snapshots, revised/exported creators or late replacement callbacks",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "reopen", [@bridge.value("Composed")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "addTaskFile", [
              @bridge.checked_invoke(v_file, [
                @bridge.value("old task private input"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        let mut v_finish : @bridge.V = @bridge.missing
        let v_pending : @bridge.V = @bridge.checked_call(v_c, "addTaskFile", [
          @bridge.object([
            ("name", @bridge.value("late.txt")),
            ("size", @bridge.value(4)),
            (
              "arrayBuffer",
              @bridge.value(() => {
                @bridge.construct(@bridge.global("Promise"), [
                  @bridge.value((v_resolve : @bridge.V) => {
                    ({
                      v_finish = v_resolve
                      v_finish
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ])
              }),
            ),
          ]),
        ])
        @bridge.checked_call(v_c, "revise", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "previewStageReplacement", [
          @bridge.value(0),
          @bridge.value("Researcher"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyStageReplacement", []) |> ignore
        @bridge.checked_call(v_c, "create", []) |> ignore
        @bridge.checked_invoke(v_finish, [
          @bridge.checked_invoke(v_bytes, [@bridge.value("late")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(v_pending),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "addTaskFile", [
              @bridge.checked_invoke(v_file, [
                @bridge.value("new task-only input"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "save", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.checked_call(v_c, "exportSaved", [@bridge.value("Composed")]),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("old task private input|new task-only input|late.txt"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("new task-only input"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 1: Evidence analyst"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("old task private input|late.txt"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "previewStageReplacement", [
            @bridge.value(0),
            @bridge.value("Writer"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyStageReplacement", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "receive", [
          @bridge.value("specialist-prepared"),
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
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.get(@bridge.get(v_c, "state"), "created"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("task-only input|private input|late.txt"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
