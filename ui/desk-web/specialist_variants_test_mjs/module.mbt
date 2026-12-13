///|
/// ui/rabbita-desk/specialist-variants.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_catalog : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_setup : Ref[@bridge.V] = Ref(@bridge.missing)
  v_setup.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_records : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.list([@bridge.invoke(v_source.val, [])])
    })
    let v_overrides : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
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
    let v_storage : @bridge.V = @bridge.object([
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
    let v_dispatches : @bridge.V = @bridge.list([])
    let mut v_serial : @bridge.V = @bridge.value(0)
    let v_controller : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "createSpecialistController"),
      [
        {
          let object_1436 = @bridge.object([])
          @bridge.put(object_1436, "scope", v_scope.val) |> ignore
          @bridge.put(object_1436, "storage", v_storage) |> ignore
          @bridge.put(
            object_1436,
            "fetch",
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => @bridge.promise(() => v_catalog.val)),
                  ),
                ])
              })
            }),
          )
          |> ignore
          @bridge.put(
            object_1436,
            "id",
            @bridge.value(() => {
              @bridge.add(
                @bridge.value("variant-"),
                {
                  v_serial = @bridge.add(v_serial, @bridge.value(1))
                  v_serial
                },
              )
            }),
          )
          |> ignore
          @bridge.put(
            object_1436,
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1436, v_overrides,
          ])
          |> ignore
          object_1436
        },
      ],
    )
    return @bridge.object([
      ("controller", v_controller),
      ("storage", v_storage),
      ("dispatches", v_dispatches),
      (
        "saved",
        @bridge.value(() => {
          @bridge.get(
            @bridge.call(@bridge.global("JSON"), "parse", [
              @bridge.call(v_storage, "getItem", [v_key.val]),
            ]),
            "records",
          )
        }),
      ),
    ])
  })
  v_scope.val = @bridge.value("variant-library")
  v_key.val = @bridge.invoke(@bridge.get(bindings, "specialistStorageKeyFor"), [
    v_scope.val,
  ])
  let v_book : @bridge.V = @bridge.object([
    ("workspace_id", @bridge.value("research")),
    ("book_id", @bridge.value("research-book")),
    ("name", @bridge.value("Research Book")),
    ("version", @bridge.value("1.0.0")),
  ])
  let v_agent : @bridge.V = {
    let object_374 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [object_374, v_book])
    |> ignore
    @bridge.put(
      object_374,
      "contract_id",
      @bridge.value("moonsuite.agent-passport.v1"),
    )
    |> ignore
    @bridge.put(object_374, "source_kind", @bridge.value("moonbook")) |> ignore
    @bridge.put(object_374, "status", @bridge.value("ready")) |> ignore
    @bridge.put(
      object_374,
      "capabilities",
      @bridge.list([@bridge.value("Citations")]),
    )
    |> ignore
    object_374
  }
  v_catalog.val = @bridge.object([
    ("contract_id", @bridge.value("moonsuite.agent-catalog.v1")),
    ("ok", @bridge.value(true)),
    ("agents", @bridge.list([v_agent])),
  ])
  v_source.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_id : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("original")
    })
    @bridge.object([
      ("contract", @bridge.value("moondesk.specialist-preset.v1")),
      ("id", v_id),
      ("revision", @bridge.value(3)),
      ("name", @bridge.add(@bridge.value("Evidence creator "), v_id)),
      ("purpose", @bridge.value("Compare claims with citations")),
      ("example", @bridge.value("Summarize the October results")),
      (
        "book",
        {
          let object_813 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [object_813, v_book])
          |> ignore
          object_813
        },
      ),
      ("capabilities", @bridge.list([@bridge.value("Citations")])),
      (
        "knowledge_paths",
        @bridge.list([
          @bridge.value("wiki/method.md"),
          @bridge.value("raw/report.md"),
        ]),
      ),
      (
        "task_form",
        @bridge.object([
          ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
          ("template", @bridge.value("Explain {{topic}} for {{audience}}")),
        ]),
      ),
    ])
  })
  let v_clone : @bridge.V = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "saved creator forks to a new named identity, preserves source snapshot and uses ordinary prepare/save/revise",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        let v_original : @bridge.V = @bridge.checked_invoke(v_source.val, [])
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "reopen", [@bridge.get(v_original, "id")])
        |> ignore
        @bridge.checked_call(v_c, "editTaskInput", [
          @bridge.value("topic"),
          @bridge.value("Transient task"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editTaskInput", [
          @bridge.value("audience"),
          @bridge.value("Founders"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "previewTask", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "forkSaved", [@bridge.get(v_original, "id")]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "editing"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "taskValues"),
          @bridge.object([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "taskPreview"),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            "task_form",
          ),
          @bridge.get(v_original, "task_form"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            "knowledge_paths",
          ),
          @bridge.get(v_original, "knowledge_paths"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "draft"), "book"),
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "records"),
              @bridge.text(@bridge.value(0)),
            ),
            "book",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            "variant",
          ),
          @bridge.object([
            ("contract", @bridge.value("moondesk.specialist-variant.v1")),
            ("source_id", @bridge.get(v_original, "id")),
            ("source_revision", @bridge.value(3)),
            ("source_name", @bridge.get(v_original, "name")),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "edit", [
          @bridge.value("name"),
          @bridge.value("Investor evidence creator"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "edit", [
          @bridge.value("purpose"),
          @bridge.value("Compare financial claims with citations"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "create", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "created"),
            "revision",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "created"), "id"),
          @bridge.get(v_original, "id"),
        ])
        |> ignore
        let v_variant_id : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_c, "state"), "created"),
          "id",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.checked_call(v_h, "saved", []), "length"),
          @bridge.value(1),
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
          @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])),
          @bridge.value(false),
        ])
        |> ignore
        let group_3062 : @bridge.V = @bridge.get(
          @bridge.get(v_h, "dispatches"),
          @bridge.text(@bridge.value(0)),
        )
        let v_action : @bridge.V = @bridge.get(group_3062, "0")
        let v_workspace : @bridge.V = @bridge.get(group_3062, "1")
        let v_prompt : @bridge.V = @bridge.get(group_3062, "2")
        let v_encoded : @bridge.V = @bridge.get(group_3062, "3")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_action,
          @bridge.value("prepare-specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_workspace,
          @bridge.get(v_book, "workspace_id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "Variant source: Evidence creator original \\[original\\] · saved revision 3",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.checked_call(@bridge.global("JSON"), "parse", [v_encoded]),
            "knowledge_paths",
          ),
          @bridge.get(v_original, "knowledge_paths"),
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
                    v_encoded,
                  ]),
                  "request_id",
                ),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "save", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.checked_call(v_h, "saved", []), "find", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_row, "id"),
                  @bridge.get(v_original, "id"),
                ),
              )
            }),
          ]),
          v_original,
        ])
        |> ignore
        @bridge.checked_call(v_c, "revise", []) |> ignore
        @bridge.checked_call(v_c, "editTaskTemplate", [
          @bridge.value("Analyze {{topic}}"),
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "created"), "id"),
          v_variant_id,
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.checked_call(v_h, "saved", []), "find", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_row, "id"),
                  @bridge.get(v_original, "id"),
                ),
              )
            }),
          ]),
          v_original,
        ])
        |> ignore
        let v_fresh : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([]),
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_fresh, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_fresh, "controller"), "reopen", [
          v_variant_id,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_fresh, "controller"), "state"),
                "created",
              ),
              "variant",
            ),
            "source_revision",
          ),
          @bridge.value(3),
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
            @bridge.value("grants no tools, access"),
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
      "composed variant deeply copies all stages, task forms, handoffs and reference selections",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_first : @bridge.V = @bridge.checked_invoke(v_source.val, [
          @bridge.value("researcher"),
        ])
        let v_second : @bridge.V = @bridge.checked_invoke(v_source.val, [
          @bridge.value("critic"),
        ])
        let v_composite : @bridge.V = {
          let object_4429 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_4429,
            @bridge.checked_invoke(v_source.val, [@bridge.value("composite")]),
          ])
          |> ignore
          @bridge.put(object_4429, "revision", @bridge.value(5)) |> ignore
          @bridge.put(
            object_4429,
            "composition",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-composition.v1")),
              (
                "stages",
                @bridge.list([
                  @bridge.object([
                    ("source", v_first),
                    ("handoff", @bridge.value("Send evidence to critic")),
                  ]),
                  @bridge.object([
                    ("source", v_second),
                    ("handoff", @bridge.value("Produce final review")),
                  ]),
                ]),
              ),
            ]),
          )
          |> ignore
          object_4429
        }
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([v_first, v_second, v_composite]),
        ])
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "forkSaved", [@bridge.value("composite")]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            "composition",
          ),
          @bridge.get(v_composite, "composition"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editHandoff", [
          @bridge.value(0),
          @bridge.value("Produce investor evidence"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "moveStage", [
          @bridge.value(1),
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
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
                  @bridge.text(@bridge.value(1)),
                ),
                "source",
              ),
              "task_form",
            ),
            "template",
          ),
          @bridge.get(@bridge.get(v_first, "task_form"), "template"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_c, "state"), "records"),
            "find",
            [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_row, "id"),
                    @bridge.value("composite"),
                  ),
                )
              }),
            ],
          ),
          v_composite,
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.checked_call(v_h, "saved", []), "find", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_row, "id"),
                  @bridge.value("composite"),
                ),
              )
            }),
          ]),
          v_composite,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "created"),
              "variant",
            ),
            "source_revision",
          ),
          @bridge.value(5),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_c, "state"), "created"),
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
          @bridge.value("critic"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "fork uses the saved revision, retains it across source revisions and records direct lineage when copied again",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_variant : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "reopen", [@bridge.value("original")])
        |> ignore
        @bridge.checked_call(v_c, "revise", []) |> ignore
        @bridge.checked_call(v_c, "edit", [
          @bridge.value("purpose"),
          @bridge.value("Not saved yet"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "create", []) |> ignore
        @bridge.checked_call(v_c, "forkSaved", [@bridge.value("original")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            "purpose",
          ),
          @bridge.get(@bridge.checked_invoke(v_source.val, []), "purpose"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "draft"),
              "variant",
            ),
            "source_revision",
          ),
          @bridge.value(3),
        ])
        |> ignore
        @bridge.checked_call(v_c, "create", []) |> ignore
        @bridge.checked_call(v_c, "save", []) |> ignore
        v_variant.val = @bridge.checked_invoke(v_clone, [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
        ])
        @bridge.checked_call(v_c, "reopen", [@bridge.value("original")])
        |> ignore
        @bridge.checked_call(v_c, "revise", []) |> ignore
        @bridge.checked_call(v_c, "edit", [
          @bridge.value("purpose"),
          @bridge.value("New saved source"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "create", []) |> ignore
        @bridge.checked_call(v_c, "save", []) |> ignore
        @bridge.checked_call(v_c, "reopen", [@bridge.get(v_variant.val, "id")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
          v_variant.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "forkSaved", [
            @bridge.get(v_variant.val, "id"),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "draft"),
              "variant",
            ),
            "source_id",
          ),
          @bridge.get(v_variant.val, "id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "draft"),
              "variant",
            ),
            "source_revision",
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
      "cross-window changes block saving without discarding the variant; reopening the library preserves source lineage",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "forkSaved", [@bridge.value("original")])
        |> ignore
        @bridge.checked_call(v_c, "create", []) |> ignore
        let v_other : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([]),
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_other, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_other, "controller"), "reopen", [
          @bridge.value("original"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_other, "controller"), "revise", [])
        |> ignore
        @bridge.checked_call(@bridge.get(v_other, "controller"), "edit", [
          @bridge.value("purpose"),
          @bridge.value("Changed in other window"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_other, "controller"), "create", [])
        |> ignore
        @bridge.checked_call(@bridge.get(v_other, "controller"), "save", [])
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
        let v_variant : @bridge.V = @bridge.checked_invoke(v_clone, [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
        ])
        @bridge.checked_call(v_c, "close", []) |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
          v_variant,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "save", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "created"),
              "variant",
            ),
            "source_revision",
          ),
          @bridge.value(3),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_call(v_h, "saved", []),
              "find",
              [
                @bridge.value((v_row : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_row, "id"),
                      @bridge.value("original"),
                    ),
                  )
                }),
              ],
            ),
            "revision",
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
      "failed source lookup, same name and colliding identity never replace an existing creator",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "edit", [
          @bridge.value("purpose"),
          @bridge.value("Unfinished work"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "forkSaved", [@bridge.value("missing")]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "draft"),
            "purpose",
          ),
          @bridge.value("Unfinished work"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "forkSaved", [@bridge.value("original")])
        |> ignore
        @bridge.checked_call(v_c, "edit", [
          @bridge.value("name"),
          @bridge.get(@bridge.checked_invoke(v_source.val, []), "name"),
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
            @bridge.value("different name"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_collision : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.missing,
          @bridge.object([
            ("id", @bridge.value(() => @bridge.value("original"))),
          ]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_collision, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_collision, "controller"),
          "forkSaved",
          [@bridge.value("original")],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_collision, "controller"),
            "create",
            [],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_collision, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("distinct identity"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(v_collision, "saved", []),
          @bridge.list([@bridge.checked_invoke(v_source.val, [])]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_collision, "controller"), "save", []),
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
      "preparing forbids forks; detached search cannot rewrite a copied same-Book draft",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_created : Ref[@bridge.V] = Ref(@bridge.missing)
        let mut v_release : @bridge.V = @bridge.missing
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.missing,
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
                          v_release = v_resolve
                          v_release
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
                        @bridge.value(() => @bridge.promise(() => v_catalog.val)),
                      ),
                    ])
                  }
                })
              }),
            ),
          ]),
        ])
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "chooseBook", [
          @bridge.get(v_book, "workspace_id"),
        ])
        |> ignore
        let v_pending : @bridge.V = @bridge.checked_call(v_c, "search", [
          @bridge.value("query"),
        ])
        @bridge.checked_call(v_c, "forkSaved", [@bridge.value("original")])
        |> ignore
        @bridge.checked_invoke(v_release, [
          @bridge.object([
            ("ok", @bridge.value(true)),
            (
              "json",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.object([
                    ("contract", @bridge.value("pages-search.v1")),
                    ("ok", @bridge.value(true)),
                    ("workspace_id", @bridge.get(v_book, "workspace_id")),
                    (
                      "hits",
                      @bridge.list([
                        @bridge.object([
                          ("workspace_id", @bridge.get(v_book, "workspace_id")),
                          ("path", @bridge.value("wiki/late.md")),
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
        @bridge.resolve(v_pending) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "searching"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "hits"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "create", []) |> ignore
        v_created.val = @bridge.checked_invoke(v_clone, [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
        ])
        @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "forkSaved", [@bridge.value("original")]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
          v_created.val,
        ])
        |> ignore
        @bridge.checked_call(v_c, "receive", [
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
          @bridge.checked_call(v_c, "forkSaved", [@bridge.value("original")]),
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
      "invalid persisted lineage is rejected without changing storage; save failures retain an independent draft",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : Ref[@bridge.V] = Ref(@bridge.missing)
        for
          item_9029 in @bridge.entries(
            @bridge.list([
              @bridge.object([("source_revision", @bridge.value(0))]),
              @bridge.object([
                (
                  "source_revision",
                  @bridge.add(
                    @bridge.get(@bridge.global("Number"), "MAX_SAFE_INTEGER"),
                    @bridge.value(1),
                  ),
                ),
              ]),
              @bridge.object([("source_id", @bridge.value("bad"))]),
              @bridge.object([
                (
                  "source_id",
                  @bridge.checked_call(@bridge.value("x"), "repeat", [
                    @bridge.value(129),
                  ]),
                ),
              ]),
              @bridge.object([("source_name", @bridge.value(""))]),
              @bridge.object([
                (
                  "source_name",
                  @bridge.checked_call(@bridge.value("x"), "repeat", [
                    @bridge.value(101),
                  ]),
                ),
              ]),
              @bridge.object([("contract", @bridge.value("unknown"))]),
              @bridge.object([("unexpected", @bridge.value(true))]),
            ]),
          ) {
          let v_patch : @bridge.V = item_9029
          let v_bad : @bridge.V = {
            let object_9299 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_9299,
              @bridge.checked_invoke(v_source.val, [@bridge.value("bad")]),
            ])
            |> ignore
            @bridge.put(
              object_9299,
              "variant",
              {
                let object_9328 = @bridge.object([])
                @bridge.put(
                  object_9328,
                  "contract",
                  @bridge.value("moondesk.specialist-variant.v1"),
                )
                |> ignore
                @bridge.put(object_9328, "source_id", @bridge.value("original"))
                |> ignore
                @bridge.put(object_9328, "source_revision", @bridge.value(3))
                |> ignore
                @bridge.put(
                  object_9328,
                  "source_name",
                  @bridge.value("Original"),
                )
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_9328, v_patch,
                ])
                |> ignore
                object_9328
              },
            )
            |> ignore
            object_9299
          }
          let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [
            @bridge.list([v_bad]),
          ])
          let v_before : @bridge.V = @bridge.checked_call(
            @bridge.get(v_h, "storage"),
            "getItem",
            [v_key.val],
          )
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "controller"), "open", []),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "storage_error",
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "controller"), "state"),
              "records",
            ),
            @bridge.list([]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
              v_key.val,
            ]),
            v_before,
          ])
          |> ignore
        }
        v_h.val = @bridge.checked_invoke(v_setup.val, [])
        let v_c : @bridge.V = @bridge.get(v_h.val, "controller")
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "forkSaved", [@bridge.value("original")])
        |> ignore
        @bridge.checked_call(v_c, "create", []) |> ignore
        let v_original : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h.val, "storage"),
          "getItem",
          [v_key.val],
        )
        @bridge.put(
          @bridge.get(v_h.val, "storage"),
          "setItem",
          @bridge.value(() => {
            return @bridge.throw_error(
              @bridge.invoke(@bridge.global("Error"), [
                @bridge.value("Quota exceeded"),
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
            @bridge.value("Quota exceeded"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h.val, "storage"), "getItem", [
            v_key.val,
          ]),
          v_original,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "created"),
              "variant",
            ),
            "source_id",
          ),
          @bridge.value("original"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
