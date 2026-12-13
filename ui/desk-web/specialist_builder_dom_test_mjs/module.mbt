///|
/// ui/rabbita-desk/specialist-builder-dom.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_browser_adapter : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_agent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_settle : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_visible_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_row_edit_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stage_replacement_dom_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  // flow and recovery only, not browser layout or native/provider integration.
  v_browser_adapter.val = @bridge.value(() => {
    let v_doc : Ref[@bridge.V] = Ref(@bridge.missing)
    let v__element : Ref[@bridge.V] = Ref(@bridge.missing)
    v_doc.val = @bridge.object([("activeElement", @bridge.null_value)])
    v__element.val = @bridge.factory(arguments => {
      let instance_551 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_551,
        "setAttribute",
        @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
          @bridge.put(
            @bridge.get(instance_551, "attrs"),
            @bridge.text(v_name),
            v_value,
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "append",
        @bridge.variadic(
          @bridge.value((v_items : @bridge.V) => {
            for item_917 in @bridge.entries(v_items) {
              let v_item : @bridge.V = item_917
              @bridge.put(v_item, "parentElement", instance_551) |> ignore
              @bridge.call(@bridge.get(instance_551, "children"), "push", [
                v_item,
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "replaceChildren",
        @bridge.variadic(
          @bridge.value((v_items : @bridge.V) => {
            @bridge.call(@bridge.get(instance_551, "children"), "forEach", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.put(v_item, "parentElement", @bridge.null_value)
                |> ignore
                @bridge.put(v_item, "isConnected", @bridge.value(false))
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.put(instance_551, "children", @bridge.list([])) |> ignore
            @bridge.call(
              instance_551,
              "append",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_items]),
              ]),
            )
            |> ignore
            @bridge.missing
          }),
        ),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "remove",
        @bridge.value(() => {
          @bridge.put(
            @bridge.get(instance_551, "parentElement"),
            "children",
            @bridge.call(
              @bridge.get(
                @bridge.get(instance_551, "parentElement"),
                "children",
              ),
              "filter",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(!@bridge.equal(v_item, instance_551))
                }),
              ],
            ),
          )
          |> ignore
          @bridge.put(instance_551, "isConnected", @bridge.value(false))
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "addEventListener",
        @bridge.value((v_type : @bridge.V, v_fn : @bridge.V) => {
          @bridge.call(
            @bridge.put(
              @bridge.get(instance_551, "listeners"),
              @bridge.text(v_type),
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(instance_551, "listeners"),
                  @bridge.text(v_type),
                ),
                () => @bridge.list([]),
              ),
            ),
            "push",
            [v_fn],
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "fire",
        @bridge.value((v_type : @bridge.V, arg_1 : @bridge.V) => {
          let v_extra : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.object([])
          })
          let v_event : @bridge.V = {
            let object_1413 = @bridge.object([])
            @bridge.put(
              object_1413,
              "preventDefault",
              @bridge.value(() => @bridge.missing),
            )
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_1413, v_extra,
            ])
            |> ignore
            object_1413
          }
          for
            item_1448 in @bridge.entries(
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(instance_551, "listeners"),
                  @bridge.text(v_type),
                ),
                () => @bridge.list([]),
              ),
            ) {
            let v_fn : @bridge.V = item_1448
            @bridge.invoke(v_fn, [v_event]) |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "click",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.get(instance_551, "disabled")),
              ),
            ) {
            @bridge.call(instance_551, "fire", [@bridge.value("click")])
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "focus",
        @bridge.value(() => {
          @bridge.put(v_doc.val, "activeElement", instance_551) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "contains",
        @bridge.value((v_node : @bridge.V) => {
          return @bridge.alternative(
            @bridge.value(@bridge.equal(v_node, instance_551)),
            () => {
              @bridge.call(@bridge.get(instance_551, "children"), "some", [
                @bridge.value((v_child : @bridge.V) => {
                  @bridge.call(v_child, "contains", [v_node])
                }),
              ])
            },
          )
        }),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "matches",
        @bridge.value((v_selector : @bridge.V) => {
          if @bridge.truth(
              @bridge.call(v_selector, "startsWith", [@bridge.value("[name=")]),
            ) {
            return @bridge.value(
              @bridge.equal(
                @bridge.get(instance_551, "name"),
                @bridge.call(v_selector, "slice", [
                  @bridge.value(7),
                  @bridge.value(-@bridge.number(@bridge.value(2))),
                ]),
              ),
            )
          }
          return @bridge.value(
            @bridge.equal(@bridge.get(instance_551, "tagName"), v_selector),
          )
        }),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "querySelectorAll",
        @bridge.value((v_selector : @bridge.V) => {
          return @bridge.call(
            @bridge.get(instance_551, "children"),
            "flatMap",
            [
              @bridge.value((v_child : @bridge.V) => {
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      if @bridge.truth(
                          @bridge.call(
                            @bridge.call(v_selector, "split", [
                              @bridge.value(", "),
                            ]),
                            "some",
                            [
                              @bridge.value((v_part : @bridge.V) => {
                                @bridge.call(v_child, "matches", [v_part])
                              }),
                            ],
                          ),
                        ) {
                        @bridge.list([v_child])
                      } else {
                        @bridge.list([])
                      },
                    ]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(v_child, "querySelectorAll", [v_selector]),
                    ]),
                  ]),
                )
              }),
            ],
          )
        }),
      )
      |> ignore
      @bridge.put(
        instance_551,
        "querySelector",
        @bridge.value((v_selector : @bridge.V) => {
          return @bridge.alternative(
            @bridge.get(
              @bridge.call(instance_551, "querySelectorAll", [v_selector]),
              @bridge.text(@bridge.value(0)),
            ),
            () => @bridge.null_value,
          )
        }),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value((v_tag : @bridge.V) => {
          @bridge.put(instance_551, "tagName", v_tag) |> ignore
          @bridge.put(instance_551, "textContent", @bridge.value("")) |> ignore
          @bridge.put(instance_551, "className", @bridge.value("")) |> ignore
          @bridge.put(instance_551, "children", @bridge.list([])) |> ignore
          @bridge.put(instance_551, "attrs", @bridge.object([])) |> ignore
          @bridge.put(instance_551, "dataset", @bridge.object([])) |> ignore
          @bridge.put(instance_551, "listeners", @bridge.object([])) |> ignore
          @bridge.put(instance_551, "value", @bridge.value("")) |> ignore
          @bridge.put(instance_551, "name", @bridge.value("")) |> ignore
          @bridge.put(instance_551, "disabled", @bridge.value(false)) |> ignore
          @bridge.put(instance_551, "checked", @bridge.value(false)) |> ignore
          @bridge.put(instance_551, "isConnected", @bridge.value(true))
          |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_551
    })
    let v_app : @bridge.V = @bridge.construct(v__element.val, [
      @bridge.value("main"),
    ])
    @bridge.put(v_app, "inert", @bridge.value(false)) |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      v_doc.val,
      @bridge.object([
        ("body", @bridge.construct(v__element.val, [@bridge.value("body")])),
        (
          "createElement",
          @bridge.value((v_tag : @bridge.V) => {
            @bridge.construct(v__element.val, [v_tag])
          }),
        ),
        (
          "getElementById",
          @bridge.value((v_id : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_id, @bridge.value("app"))),
              ) {
              v_app
            } else {
              @bridge.null_value
            }
          }),
        ),
      ]),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_doc.val, "body"), "append", [v_app]) |> ignore
    return @bridge.object([
      ("doc", v_doc.val),
      ("app", v_app),
      ("Element", v__element.val),
    ])
  })
  v_row_edit_fixture.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_options : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.object([])
      })
      let v_source : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(
          "Subject,Reader\n,Founder\nOther,Reader\nextra,columns,must-stay",
        )
      })
      let group_6396 : @bridge.V = @bridge.checked_invoke(
        v_browser_adapter.val,
        [],
      )
      let v_doc : @bridge.V = @bridge.get(group_6396, "doc")
      let v_app : @bridge.V = @bridge.get(group_6396, "app")
      let v_dispatches : @bridge.V = @bridge.list([])
      let v_creator : @bridge.V = @bridge.object([
        ("contract", @bridge.value("moondesk.specialist-preset.v1")),
        ("id", @bridge.value("row-editor")),
        ("revision", @bridge.value(3)),
        ("name", @bridge.value("Row editor")),
        ("purpose", @bridge.value("Review source material")),
        ("example", @bridge.value("Review an example")),
        (
          "book",
          @bridge.object([
            ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
            ("book_id", @bridge.get(v_agent.val, "book_id")),
            ("name", @bridge.get(v_agent.val, "name")),
            ("version", @bridge.get(v_agent.val, "version")),
          ]),
        ),
        ("capabilities", @bridge.list([])),
        ("knowledge_paths", @bridge.list([@bridge.value("wiki/reference.md")])),
        (
          "task_form",
          @bridge.object([
            ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
            ("template", @bridge.value("Review {{topic}} for {{audience}}")),
          ]),
        ),
      ])
      let mut v_raw : @bridge.V = @bridge.checked_call(
        @bridge.global("JSON"),
        "stringify",
        [
          @bridge.object([
            ("contract", @bridge.value("moondesk.specialist-library.v1")),
            ("records", @bridge.list([v_creator])),
          ]),
        ],
      )
      let mut v_serial : @bridge.V = @bridge.value(0)
      let v_mounted : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "mountSpecialistBuilder"),
        [
          {
            let object_7062 = @bridge.object([])
            @bridge.put(object_7062, "document", v_doc) |> ignore
            @bridge.put(object_7062, "scope", @bridge.value("row-edit-ui"))
            |> ignore
            @bridge.put(
              object_7062,
              "storage",
              @bridge.object([
                ("getItem", @bridge.value(() => { return v_raw })),
                (
                  "setItem",
                  @bridge.value((_v__ : @bridge.V, v_value : @bridge.V) => {
                    ({
                      v_raw = v_value
                      v_raw
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ),
              ]),
            )
            |> ignore
            @bridge.put(
              object_7062,
              "id",
              @bridge.value(() => {
                @bridge.add(
                  @bridge.value("row-ui-"),
                  {
                    v_serial = @bridge.add(v_serial, @bridge.value(1))
                    v_serial
                  },
                )
              }),
            )
            |> ignore
            @bridge.put(
              object_7062,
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
                            ("agents", @bridge.list([v_agent.val])),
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
              object_7062,
              "dispatch",
              @bridge.variadic(
                @bridge.value((v_args : @bridge.V) => {
                  @bridge.call(v_dispatches, "push", [v_args])
                }),
              ),
            )
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_7062, v_options,
            ])
            |> ignore
            object_7062
          },
        ],
      )
      let v_button : @bridge.V = @bridge.value((v_label : @bridge.V) => {
        let v_node : @bridge.V = @bridge.call(
          @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
            @bridge.value("button"),
          ]),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_item, "textContent"), v_label),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_item, "attrs"),
                        @bridge.text(@bridge.value("aria-label")),
                      ),
                      v_label,
                    ),
                  )
                },
              )
            }),
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_label])
        |> ignore
        return v_node
      })
      let v_field : @bridge.V = @bridge.value((v_name : @bridge.V) => {
        let v_node : @bridge.V = @bridge.call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_name])
        |> ignore
        return v_node
      })
      let v_fill : @bridge.V = @bridge.value((
        v_name : @bridge.V,
        v_value : @bridge.V,
      ) => {
        let v_node : @bridge.V = @bridge.invoke(v_field, [v_name])
        @bridge.put(v_node, "value", v_value) |> ignore
        @bridge.call(v_node, "fire", [@bridge.value("input")]) |> ignore
        return v_node
      })
      @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v_button, [
          @bridge.value("Row editor · revision 3"),
        ]),
        "click",
        [],
      )
      |> ignore
      let v_file : @bridge.V = @bridge.checked_invoke(v_field, [
        @bridge.value("task-csv-file"),
      ])
      @bridge.put(
        v_file,
        "files",
        @bridge.list([
          @bridge.object([
            ("name", @bridge.value("tasks.csv")),
            ("size", @bridge.get(v_source, "length")),
            (
              "arrayBuffer",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_construct(@bridge.global("TextEncoder"), []),
                      "encode",
                      [v_source],
                    ),
                    "buffer",
                  )
                })
              }),
            ),
          ]),
        ]),
      )
      |> ignore
      @bridge.checked_call(v_file, "fire", [@bridge.value("change")]) |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
      for
        item_8117 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("topic"), @bridge.value("0")]),
            @bridge.list([@bridge.value("audience"), @bridge.value("1")]),
          ]),
        ) {
        let group_8128 : @bridge.V = item_8117
        let v_key : @bridge.V = @bridge.get(group_8128, "0")
        let v_column : @bridge.V = @bridge.get(group_8128, "1")
        let v_node : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.add(@bridge.value("csv-map-"), v_key),
        ])
        @bridge.put(v_node, "value", v_column) |> ignore
        @bridge.checked_call(v_node, "fire", [@bridge.value("change")])
        |> ignore
      }
      @bridge.checked_call(
        @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
        "click",
        [],
      )
      |> ignore
      return {
        let object_8312 = @bridge.object([])
        @bridge.put(object_8312, "mounted", v_mounted) |> ignore
        @bridge.put(object_8312, "doc", v_doc) |> ignore
        @bridge.put(object_8312, "app", v_app) |> ignore
        @bridge.put(object_8312, "dispatches", v_dispatches) |> ignore
        @bridge.put(object_8312, "button", v_button) |> ignore
        @bridge.put(object_8312, "field", v_field) |> ignore
        @bridge.put(object_8312, "fill", v_fill) |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          object_8312,
          @bridge.value("saved"),
          @bridge.object([
            (
              "get",
              @bridge.value(() => {
                return @bridge.get(
                  @bridge.call(@bridge.global("JSON"), "parse", [v_raw]),
                  "records",
                )
              }),
            ),
            ("configurable", @bridge.value(true)),
            ("enumerable", @bridge.value(true)),
          ]),
        ])
        |> ignore
        object_8312
      }
    })
  })
  v_stage_replacement_dom_harness.val = @bridge.value(() => {
    let v_click : Ref[@bridge.V] = Ref(@bridge.missing)
    let group_81889 : @bridge.V = @bridge.invoke(v_browser_adapter.val, [])
    let v_doc : @bridge.V = @bridge.get(group_81889, "doc")
    let v_app : @bridge.V = @bridge.get(group_81889, "app")
    let v_values : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_dispatches : @bridge.V = @bridge.list([])
    let v_book : @bridge.V = @bridge.object([
      ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
      ("book_id", @bridge.get(v_agent.val, "book_id")),
      ("version", @bridge.get(v_agent.val, "version")),
      ("name", @bridge.get(v_agent.val, "name")),
    ])
    let v_source : @bridge.V = @bridge.value((
      v_id : @bridge.V,
      arg_1 : @bridge.V,
    ) => {
      let v_changes : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.object([])
      })
      let object_82116 = @bridge.object([])
      @bridge.put(
        object_82116,
        "contract",
        @bridge.value("moondesk.specialist-preset.v1"),
      )
      |> ignore
      @bridge.put(object_82116, "id", v_id) |> ignore
      @bridge.put(object_82116, "revision", @bridge.value(1)) |> ignore
      @bridge.put(object_82116, "name", v_id) |> ignore
      @bridge.put(
        object_82116,
        "purpose",
        @bridge.value("" + @bridge.text(v_id) + " purpose"),
      )
      |> ignore
      @bridge.put(
        object_82116,
        "example",
        @bridge.value("" + @bridge.text(v_id) + " example"),
      )
      |> ignore
      @bridge.put(object_82116, "book", v_book) |> ignore
      @bridge.put(
        object_82116,
        "capabilities",
        @bridge.list([@bridge.value("Evidence-backed answers")]),
      )
      |> ignore
      @bridge.put(
        object_82116,
        "knowledge_paths",
        @bridge.list([@bridge.value("raw/shared.md")]),
      )
      |> ignore
      @bridge.call(@bridge.global("Object"), "assign", [object_82116, v_changes])
      |> ignore
      object_82116
    })
    let v_researcher : @bridge.V = @bridge.invoke(v_source, [
      @bridge.value("Researcher"),
    ])
    let v_critic : @bridge.V = @bridge.invoke(v_source, [
      @bridge.value("Critic"),
    ])
    let v_writer : @bridge.V = @bridge.invoke(v_source, [
      @bridge.value("Writer"),
    ])
    let v_updated : @bridge.V = @bridge.invoke(v_source, [
      @bridge.value("Researcher"),
      @bridge.object([
        ("name", @bridge.value("New researcher")),
        ("revision", @bridge.value(3)),
        (
          "purpose",
          @bridge.value(
            "<img src=x onerror=alert(1)> Research with counterevidence.",
          ),
        ),
        ("knowledge_paths", @bridge.list([@bridge.value("wiki/new-method.md")])),
      ]),
    ])
    let v_composed : @bridge.V = @bridge.invoke(v_source, [
      @bridge.value("Composed"),
      @bridge.object([
        ("name", @bridge.value("Report creator")),
        (
          "composition",
          @bridge.object([
            ("contract", @bridge.value("moondesk.specialist-composition.v1")),
            (
              "stages",
              @bridge.list([
                @bridge.object([
                  ("source", v_researcher),
                  (
                    "handoff",
                    @bridge.value("Pass cited findings to the critic."),
                  ),
                ]),
                @bridge.object([
                  ("source", v_critic),
                  ("handoff", @bridge.value("Produce the final report.")),
                ]),
              ]),
            ),
          ]),
        ),
      ]),
    ])
    let v_key : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "specialistStorageKeyFor"),
      [@bridge.value("stage-replacement-ui")],
    )
    @bridge.call(v_values, "set", [
      v_key,
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("contract", @bridge.value("moondesk.specialist-library.v1")),
          (
            "records",
            @bridge.list([
              v_composed,
              v_updated,
              v_critic,
              v_writer,
              @bridge.invoke(v_source, [
                @bridge.value("Incompatible"),
                @bridge.object([
                  (
                    "book",
                    {
                      let object_83128 = @bridge.object([])
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_83128, v_book,
                      ])
                      |> ignore
                      @bridge.put(
                        object_83128,
                        "version",
                        @bridge.value("other"),
                      )
                      |> ignore
                      object_83128
                    },
                  ),
                ]),
              ]),
            ]),
          ),
        ]),
      ]),
    ])
    |> ignore
    let v_storage : @bridge.V = @bridge.object([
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
    let v_options : @bridge.V = @bridge.object([
      ("document", v_doc),
      ("scope", @bridge.value("stage-replacement-ui")),
      ("storage", v_storage),
      ("id", @bridge.value(() => @bridge.value("unused-new-id"))),
      (
        "dispatch",
        @bridge.variadic(
          @bridge.value((v_args : @bridge.V) => {
            @bridge.call(v_dispatches, "push", [v_args])
          }),
        ),
      ),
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
                      (
                        "contract_id",
                        @bridge.value("moonsuite.agent-catalog.v1"),
                      ),
                      ("ok", @bridge.value(true)),
                      ("agents", @bridge.list([v_agent.val])),
                    ])
                  })
                }),
              ),
            ])
          })
        }),
      ),
    ])
    let mut v_mounted : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "mountSpecialistBuilder"),
      [v_options],
    )
    let v_button : @bridge.V = @bridge.value((v_label : @bridge.V) => {
      let v_node : @bridge.V = @bridge.call(
        @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
          @bridge.value("button"),
        ]),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(@bridge.get(v_item, "textContent"), v_label),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(v_item, "attrs"),
                      @bridge.text(@bridge.value("aria-label")),
                    ),
                    v_label,
                  ),
                )
              },
            )
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_label])
      |> ignore
      return v_node
    })
    v_click.val = @bridge.value((v_label : @bridge.V) => {
      @bridge.call(@bridge.invoke(v_button, [v_label]), "click", [])
    })
    let v_input : @bridge.V = @bridge.value((
      v_name : @bridge.V,
      v_value : @bridge.V,
    ) => {
      let v_node : @bridge.V = @bridge.call(
        @bridge.get(v_mounted, "panel"),
        "querySelector",
        [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_name])
      |> ignore
      @bridge.put(v_node, "value", v_value) |> ignore
      @bridge.call(v_node, "fire", [@bridge.value("input")]) |> ignore
      return v_node
    })
    let v_choose : @bridge.V = @bridge.value((
      v_index : @bridge.V,
      v_id : @bridge.V,
    ) => {
      let v_select : @bridge.V = @bridge.call(
        @bridge.get(v_mounted, "panel"),
        "querySelector",
        [
          @bridge.value(
            "[name=\"stage-replacement-" + @bridge.text(v_index) + "\"]",
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_select]) |> ignore
      @bridge.put(v_select, "value", v_id) |> ignore
      @bridge.invoke(v_click.val, [
        @bridge.value(
          "Review replacement for stage " +
          @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
          "",
        ),
      ])
      |> ignore
      @bridge.missing
    })
    return {
      let object_84237 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_84237,
        @bridge.value("mounted"),
        @bridge.object([
          ("get", @bridge.value(() => { return v_mounted })),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.put(object_84237, "doc", v_doc) |> ignore
      @bridge.put(object_84237, "app", v_app) |> ignore
      @bridge.put(object_84237, "values", v_values) |> ignore
      @bridge.put(object_84237, "key", v_key) |> ignore
      @bridge.put(object_84237, "dispatches", v_dispatches) |> ignore
      @bridge.put(object_84237, "button", v_button) |> ignore
      @bridge.put(object_84237, "click", v_click.val) |> ignore
      @bridge.put(object_84237, "input", v_input) |> ignore
      @bridge.put(object_84237, "choose", v_choose) |> ignore
      @bridge.put(
        object_84237,
        "reload",
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.checked_call(
              @bridge.get(v_mounted, "controller"),
              "close",
              [],
            )
            |> ignore
            ({
              v_mounted = @bridge.checked_invoke(
                @bridge.get(bindings, "mountSpecialistBuilder"),
                [v_options],
              )
              v_mounted
            })
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.get(v_mounted, "controller"),
                "open",
                [],
              ),
            )
            |> ignore
            @bridge.missing
          })
        }),
      )
      |> ignore
      object_84237
    }
  })
  v_agent.val = @bridge.object([
    ("contract_id", @bridge.value("moonsuite.agent-passport.v1")),
    ("source_kind", @bridge.value("moonbook")),
    ("workspace_id", @bridge.value("book-a")),
    ("book_id", @bridge.value("source-book")),
    ("name", @bridge.value("Source Book")),
    ("version", @bridge.value("1.0.0")),
    ("status", @bridge.value("ready")),
    ("capabilities", @bridge.list([@bridge.value("Evidence-backed answers")])),
  ])
  v_settle.val = @bridge.value(() => {
    @bridge.promise(() => {
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(@bridge.compare(v_i, @bridge.value(10), "<")),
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
      @bridge.missing
    })
  })
  v_visible_text.val = @bridge.value((v_node : @bridge.V) => {
    @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.list([@bridge.get(v_node, "textContent")]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.get(v_node, "children"), "map", [
              v_visible_text.val,
            ]),
          ]),
        ]),
      ),
      "join",
      [@bridge.value("\n")],
    )
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "new specialist enables creation only after its required fields and Book are selected",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_2886 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_2886, "doc")
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("required-inputs")),
              (
                "storage",
                @bridge.object([
                  ("getItem", @bridge.value(() => @bridge.null_value)),
                ]),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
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
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        let v_create : @bridge.V = @bridge.value(() => {
          @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "textContent"),
                    @bridge.value("Create specialist"),
                  ),
                )
              }),
            ],
          )
        })
        let v_fill : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          let v_input : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
          )
          @bridge.put(v_input, "value", v_value) |> ignore
          @bridge.call(v_input, "fire", [@bridge.value("input")]) |> ignore
          @bridge.missing
        })
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.checked_invoke(v_create, []), "disabled"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("name"),
          @bridge.value("Report writer"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("purpose"),
          @bridge.value("Write a report"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("example"),
          @bridge.value("Write the weekly report"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.checked_invoke(v_create, []), "disabled"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_mounted, "controller"),
          "chooseBook",
          [@bridge.get(v_agent.val, "workspace_id")],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.checked_invoke(v_create, []), "disabled"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("purpose"),
          @bridge.value("  "),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.checked_invoke(v_create, []), "disabled"),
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
      "mounted stage work prepares one stage and exposes incoming and final observed output",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_3926 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_3926, "doc")
        let v_sent : @bridge.V = @bridge.list([])
        let v_source : @bridge.V = @bridge.value((v_name : @bridge.V) => {
          @bridge.object([
            ("contract", @bridge.value("moondesk.specialist-preset.v1")),
            ("id", v_name),
            ("revision", @bridge.value(1)),
            ("name", v_name),
            ("purpose", @bridge.value("Do " + @bridge.text(v_name) + "")),
            ("example", @bridge.value("Original example")),
            ("book", v_agent.val),
            ("capabilities", @bridge.list([])),
            (
              "knowledge_paths",
              @bridge.list([
                @bridge.value("wiki/" + @bridge.text(v_name) + ".md"),
              ]),
            ),
          ])
        })
        let v_composition : @bridge.V = @bridge.object([
          ("contract", @bridge.get(bindings, "compositionContract")),
          (
            "stages",
            @bridge.list([
              @bridge.object([
                (
                  "source",
                  @bridge.checked_invoke(v_source, [@bridge.value("Research")]),
                ),
                ("handoff", @bridge.value("Findings")),
              ]),
              @bridge.object([
                (
                  "source",
                  @bridge.checked_invoke(v_source, [@bridge.value("Write")]),
                ),
                ("handoff", @bridge.value("Final answer")),
              ]),
            ]),
          ),
        ])
        let v_creator : @bridge.V = {
          let object_4378 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_4378,
            @bridge.checked_invoke(v_source, [@bridge.value("Journey")]),
          ])
          |> ignore
          @bridge.put(object_4378, "composition", v_composition) |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_4378,
            @bridge.checked_invoke(
              @bridge.get(bindings, "compositionSelections"),
              [v_composition],
            ),
          ])
          |> ignore
          object_4378
        }
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", @bridge.list([v_creator])),
            ]),
          ],
        )
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("stage-ui")),
              (
                "storage",
                @bridge.object([
                  ("getItem", @bridge.value(() => { return v_raw })),
                ]),
              ),
              ("id", @bridge.value(() => @bridge.value("stage-ui-request"))),
              (
                "dispatch",
                @bridge.variadic(
                  @bridge.value((v_args : @bridge.V) => {
                    @bridge.call(v_sent, "push", [v_args])
                  }),
                ),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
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
          ],
        )
        let v_button : @bridge.V = @bridge.value((v_label : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_item, "textContent"), v_label),
                )
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_label])
          |> ignore
          return v_node
        })
        let v_fill : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_name])
          |> ignore
          @bridge.put(v_node, "value", v_value) |> ignore
          @bridge.call(v_node, "fire", [@bridge.value("input")]) |> ignore
          @bridge.missing
        })
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Journey · revision 1"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("stage-task"),
          @bridge.value("Compare the two projects"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Start stage work")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [@bridge.value("Stage 2: Write")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Preview this stage")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare this stage in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_sent, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_sent, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Compare the two projects"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([("request_id", @bridge.value("stage-ui-request"))]),
          ]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("stage-output"),
          @bridge.value("Observed research findings"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Record stage response"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Stage 2: Write")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Preview this stage")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Incoming response:\\nObserved research findings"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("stage-output"),
          @bridge.value("Final reviewed draft"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Record stage response"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Final recorded output\\nFinal reviewed draft"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Clear stage work")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "stageJourney",
          ),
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
      "mounted task exploration searches, orders, edits and checkpoints exact source rows before unsent preparation",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_saved : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_downloads : @bridge.V = @bridge.list([])
        let v_source : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "readFileSync"),
          [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../../docs/samples/creator-exploration/tasks.csv"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ],
        )
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, [
            @bridge.object([
              (
                "download",
                @bridge.value((v_packet : @bridge.V) => {
                  @bridge.call(v_downloads, "push", [v_packet])
                }),
              ),
            ]),
            v_source,
          ]),
        )
        let group_8771 : @bridge.V = v_h
        let v_mounted : @bridge.V = @bridge.get(group_8771, "mounted")
        let v_button : @bridge.V = @bridge.get(group_8771, "button")
        let v_field : @bridge.V = @bridge.get(group_8771, "field")
        let v_fill : @bridge.V = @bridge.get(group_8771, "fill")
        let v_dispatches : @bridge.V = @bridge.get(group_8771, "dispatches")
        let v_source_rows : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "rows",
            ),
          ],
        )
        v_saved.val = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [@bridge.get(v_h, "saved")],
        )
        let v_selected_buttons : @bridge.V = @bridge.value(() => {
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.get(v_mounted, "panel"),
                "querySelectorAll",
                [@bridge.value("button")],
              ),
              "filter",
              [
                @bridge.value((v_node : @bridge.V) => {
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^Select CSV row"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [@bridge.get(v_node, "textContent")],
                  )
                }),
              ],
            ),
            "map",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.get(v_node, "textContent")
              }),
            ],
          )
        })
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-exploration-query"),
          @bridge.value("FOUNDER"),
        ])
        |> ignore
        @bridge.put(
          @bridge.checked_invoke(v_field, [
            @bridge.value("task-exploration-field"),
          ]),
          "value",
          @bridge.value("audience"),
        )
        |> ignore
        @bridge.put(
          @bridge.checked_invoke(v_field, [
            @bridge.value("task-exploration-sort"),
          ]),
          "value",
          @bridge.value("topic"),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply task exploration"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([
            @bridge.value("Select CSV row 4"),
            @bridge.value("Select CSV row 5"),
            @bridge.value("Select CSV row 2"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "Showing 3 of 5 tasks · 4 ready · 1 need correction",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 4")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 5")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "selected",
          ),
          @bridge.value(3),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Exact brief for CSV row 5"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 5"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("csv-row-input-topic"),
          @bridge.value("Adapted alpha"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [
              @bridge.value("Apply task exploration"),
            ]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply row corrections"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                  "csv",
                ),
                "corrections",
              ),
              @bridge.text(@bridge.value(3)),
            ),
            "topic",
          ),
          @bridge.value("Adapted alpha"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "rows",
          ),
          v_source_rows,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 5")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Review Adapted alpha for Founder"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Save task checkpoint to file"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_downloads, "length"),
          @bridge.value(1),
        ])
        |> ignore
        let v_checkpoint : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
              "content",
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_checkpoint, "csv"), "source"),
          v_source,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_checkpoint, "corrections"),
              @bridge.text(@bridge.value(3)),
            ),
            "topic",
          ),
          @bridge.value("Adapted alpha"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("Object"), "hasOwn", [
            v_checkpoint,
            @bridge.value("exploration"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("Object"), "hasOwn", [
            @bridge.get(v_checkpoint, "csv"),
            @bridge.value("exploration"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Close")]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [
              @bridge.value("task-exploration-query"),
            ]),
            "value",
          ),
          @bridge.value("FOUNDER"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([
            @bridge.value("Select CSV row 4"),
            @bridge.value("Select CSV row 5"),
            @bridge.value("Select CSV row 2"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Clear CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        let v_bytes : @bridge.V = @bridge.checked_call(
          @bridge.checked_construct(@bridge.global("TextEncoder"), []),
          "encode",
          [
            @bridge.get(
              @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
              "content",
            ),
          ],
        )
        let v_input : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("task-checkpoint-file"),
        ])
        @bridge.put(
          v_input,
          "files",
          @bridge.list([
            @bridge.object([
              ("name", @bridge.value("exploration.creator-tasks.json")),
              ("size", @bridge.get(v_bytes, "length")),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => @bridge.get(v_bytes, "buffer"))
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_input, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [
              @bridge.value("task-exploration-query"),
            ]),
            "value",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Inspect CSV tasks to populate this view"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([
            @bridge.value("Select CSV row 2"),
            @bridge.value("Select CSV row 3"),
            @bridge.value("Select CSV row 4"),
            @bridge.value("Select CSV row 5"),
            @bridge.value("Select CSV row 6"),
          ]),
        ])
        |> ignore
        @bridge.put(
          @bridge.checked_invoke(v_field, [
            @bridge.value("task-exploration-status"),
          ]),
          "value",
          @bridge.value("corrected"),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply task exploration"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([@bridge.value("Select CSV row 5")]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 5")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "controller"),
            "selectTaskCsvRow",
            [@bridge.value(0)],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare selected CSV task in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.value("prepare-specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "Representative task:\\nReview Adapted alpha for Founder",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "saved"),
          v_saved.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "rows",
          ),
          v_source_rows,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "mounted observation filters follow exact current tasks, keep historical evidence and never narrow exports",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, [
            @bridge.object([]),
            @bridge.value("Subject,Reader\nZulu,Founder\nAlpha,Ops"),
          ]),
        )
        let group_12273 : @bridge.V = v_h
        let v_mounted : @bridge.V = @bridge.get(group_12273, "mounted")
        let v_button : @bridge.V = @bridge.get(group_12273, "button")
        let v_field : @bridge.V = @bridge.get(group_12273, "field")
        let v_fill : @bridge.V = @bridge.get(group_12273, "fill")
        let v_dispatches : @bridge.V = @bridge.get(group_12273, "dispatches")
        let v_selected_buttons : @bridge.V = @bridge.value(() => {
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.get(v_mounted, "panel"),
                "querySelectorAll",
                [@bridge.value("button")],
              ),
              "filter",
              [
                @bridge.value((v_node : @bridge.V) => {
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^Select CSV row"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [@bridge.get(v_node, "textContent")],
                  )
                }),
              ],
            ),
            "map",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.get(v_node, "textContent")
              }),
            ],
          )
        })
        @bridge.put(
          @bridge.checked_invoke(v_field, [
            @bridge.value("task-exploration-status"),
          ]),
          "value",
          @bridge.value("unobserved"),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply task exploration"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Record an observed response for selected task"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [
              @bridge.value("Apply task exploration"),
            ]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "controller"),
            "exploreTaskCsv",
            [
              @bridge.object([
                ("query", @bridge.value("")),
                ("field", @bridge.value("")),
                ("sort", @bridge.value("")),
                ("status", @bridge.value("all")),
                ("direction", @bridge.value("asc")),
              ]),
            ],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-result-output"),
          @bridge.value("Actual operator response"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Save operator observation"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([@bridge.value("Select CSV row 3")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "selected",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "some",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "textContent"),
                    @bridge.value("Prepare selected CSV task in chat"),
                  ),
                )
              }),
            ],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.put(
          @bridge.checked_invoke(v_field, [
            @bridge.value("task-exploration-status"),
          ]),
          "value",
          @bridge.value("observed"),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply task exploration"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([@bridge.value("Select CSV row 2")]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 2"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("csv-row-input-topic"),
          @bridge.value("Changed Zulu"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply row corrections"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("No tasks match this exploration"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.put(
          @bridge.checked_invoke(v_field, [
            @bridge.value("task-exploration-status"),
          ]),
          "value",
          @bridge.value("historical"),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply task exploration"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([@bridge.value("Select CSV row 2")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "0 matching observation\\(s\\) · 1 historical observation\\(s\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_original_observation : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                  "csv",
                ),
                "observations",
              ),
              @bridge.text(@bridge.value(0)),
            ),
          ],
        )
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-exploration-query"),
          @bridge.value("no-matches"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply task exploration"),
          ]),
          "click",
          [],
        )
        |> ignore
        let v_report : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.checked_call(
                @bridge.get(v_mounted, "controller"),
                "exportTaskResults",
                [@bridge.value("json")],
              ),
              "content",
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_report, "observations"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_report, "observations"),
              @bridge.text(@bridge.value(0)),
            ),
            "row_index",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_report, "observations"),
              @bridge.text(@bridge.value(0)),
            ),
            "matches_current_task",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_report, "observations"),
              @bridge.text(@bridge.value(0)),
            ),
            "output",
          ),
          @bridge.value("Actual operator response"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "observations",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          v_original_observation,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Reset task exploration"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 3")]),
          "click",
          [],
        )
        |> ignore
        let v_file_text : @bridge.V = @bridge.checked_call(
          @bridge.checked_construct(@bridge.global("TextEncoder"), []),
          "encode",
          [@bridge.value("Additional context")],
        )
        let v_file : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("task-text-file"),
        ])
        @bridge.put(
          v_file,
          "files",
          @bridge.list([
            @bridge.object([
              ("name", @bridge.value("context.txt")),
              ("size", @bridge.get(v_file_text, "length")),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => @bridge.get(v_file_text, "buffer"))
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_file, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Inspect CSV tasks to populate"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.put(
          @bridge.checked_invoke(v_field, [
            @bridge.value("task-exploration-status"),
          ]),
          "value",
          @bridge.value("unobserved"),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply task exploration"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_invoke(v_selected_buttons, []),
          @bridge.list([
            @bridge.value("Select CSV row 2"),
            @bridge.value("Select CSV row 3"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_dispatches,
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "mounted exploration applies Enter, rejects invalid options, clears hidden selection and ignores detached controls",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, [
            @bridge.object([]),
            @bridge.value("Subject,Reader\n.*[a],Founder\n海😀,Research"),
          ]),
        )
        let group_15430 : @bridge.V = v_h
        let v_mounted : @bridge.V = @bridge.get(group_15430, "mounted")
        let v_button : @bridge.V = @bridge.get(group_15430, "button")
        let v_field : @bridge.V = @bridge.get(group_15430, "field")
        let v_fill : @bridge.V = @bridge.get(group_15430, "fill")
        let v_dispatches : @bridge.V = @bridge.get(group_15430, "dispatches")
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
          "click",
          [],
        )
        |> ignore
        let v_detached_select : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Select CSV row 2"),
        ])
        let v_detached_apply : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Apply task exploration"),
        ])
        @bridge.checked_call(
          @bridge.checked_invoke(v_fill, [
            @bridge.value("task-exploration-query"),
            @bridge.value("海😀"),
          ]),
          "fire",
          [
            @bridge.value("keydown"),
            @bridge.object([("key", @bridge.value("Enter"))]),
          ],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "selected",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "some",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "textContent"),
                    @bridge.value("Prepare selected CSV task in chat"),
                  ),
                )
              }),
            ],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_detached_select, "click", []) |> ignore
        @bridge.checked_call(v_detached_apply, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [
              @bridge.value("task-exploration-query"),
            ]),
            "value",
          ),
          @bridge.value("海😀"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "selected",
          ),
          @bridge.null_value,
        ])
        |> ignore
        let v_before : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "exploration",
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "controller"),
            "exploreTaskCsv",
            [
              {
                let object_16179 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_16179, v_before,
                ])
                |> ignore
                @bridge.put(
                  object_16179,
                  "query",
                  @bridge.checked_call(@bridge.value("x"), "repeat", [
                    @bridge.value(201),
                  ]),
                )
                |> ignore
                object_16179
              },
            ],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "exploration",
          ),
          v_before,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Reset task exploration"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [
              @bridge.value("task-exploration-query"),
            ]),
            "value",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-exploration-query"),
          @bridge.value(".*[a]"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply task exploration"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.get(v_mounted, "panel"),
                "querySelectorAll",
                [@bridge.value("button")],
              ),
              "filter",
              [
                @bridge.value((v_node : @bridge.V) => {
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^Select CSV row"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [@bridge.get(v_node, "textContent")],
                  )
                }),
              ],
            ),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_dispatches,
          @bridge.list([]),
        ])
        |> ignore
        let v_file : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("task-jsonl-file"),
        ])
        let v_bytes : @bridge.V = @bridge.checked_call(
          @bridge.checked_construct(@bridge.global("TextEncoder"), []),
          "encode",
          [@bridge.value("{\"Subject\":\"Fresh\",\"Reader\":\"Reader\"}")],
        )
        @bridge.put(
          v_file,
          "files",
          @bridge.list([
            @bridge.object([
              ("name", @bridge.value("fresh.jsonl")),
              ("size", @bridge.get(v_bytes, "length")),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => @bridge.get(v_bytes, "buffer"))
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_file, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [
              @bridge.value("task-exploration-query"),
            ]),
            "value",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "rows",
            ),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "mounted JSONL intake maps, edits, checkpoints, reopens and prepares an ordinary unsent creator task",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_packet : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_downloads : @bridge.V = @bridge.list([])
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, [
            @bridge.object([
              (
                "download",
                @bridge.value((v_packet : @bridge.V) => {
                  @bridge.call(v_downloads, "push", [v_packet])
                }),
              ),
            ]),
          ]),
        )
        let group_17306 : @bridge.V = v_h
        let v_mounted : @bridge.V = @bridge.get(group_17306, "mounted")
        let v_button : @bridge.V = @bridge.get(group_17306, "button")
        let v_field : @bridge.V = @bridge.get(group_17306, "field")
        let v_fill : @bridge.V = @bridge.get(group_17306, "fill")
        let v_dispatches : @bridge.V = @bridge.get(group_17306, "dispatches")
        let v_original : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [@bridge.get(v_h, "saved")],
        )
        let v_input : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("task-jsonl-file"),
        ])
        let v_source : @bridge.V = @bridge.value(
          "{\"Subject\":\"\",\"Reader\":\"Founder\"}\n{\"Reader\":\"Researcher\",\"Subject\":\"001.20 海😀\"}\n",
        )
        let v_bytes : @bridge.V = @bridge.checked_call(
          @bridge.checked_construct(@bridge.global("TextEncoder"), []),
          "encode",
          [v_source],
        )
        @bridge.put(
          v_input,
          "files",
          @bridge.list([
            @bridge.object([
              ("name", @bridge.value("annotations.jsonl")),
              ("size", @bridge.get(v_bytes, "length")),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => @bridge.get(v_bytes, "buffer"))
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_input, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("JSONL string records converted"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "name",
          ),
          @bridge.value("annotations.jsonl.csv"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_dispatches,
          @bridge.list([]),
        ])
        |> ignore
        for
          item_17919 in @bridge.entries(
            @bridge.list([
              @bridge.list([@bridge.value("topic"), @bridge.value("0")]),
              @bridge.list([@bridge.value("audience"), @bridge.value("1")]),
            ]),
          ) {
          let group_17930 : @bridge.V = item_17919
          let v_key : @bridge.V = @bridge.get(group_17930, "0")
          let v_column : @bridge.V = @bridge.get(group_17930, "1")
          let v_node : @bridge.V = @bridge.checked_invoke(v_field, [
            @bridge.add(@bridge.value("csv-map-"), v_key),
          ])
          @bridge.put(v_node, "value", v_column) |> ignore
          @bridge.checked_call(v_node, "fire", [@bridge.value("change")])
          |> ignore
        }
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 2"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("csv-row-input-topic"),
          @bridge.value("Corrected annotation"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply row corrections"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Save task checkpoint to file"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_downloads, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Clear CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        let v_checkpoint : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("task-checkpoint-file"),
        ])
        v_packet.val = @bridge.checked_call(
          @bridge.checked_construct(@bridge.global("TextEncoder"), []),
          "encode",
          [
            @bridge.get(
              @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
              "content",
            ),
          ],
        )
        @bridge.put(
          v_checkpoint,
          "files",
          @bridge.list([
            @bridge.object([
              (
                "name",
                @bridge.get(
                  @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
                  "filename",
                ),
              ),
              ("size", @bridge.get(v_packet.val, "length")),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => @bridge.get(v_packet.val, "buffer"))
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_checkpoint, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Review Corrected annotation for Founder"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare selected CSV task in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.value("prepare-specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Review Corrected annotation for Founder"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "saved"),
          v_original,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "mounted observation → correction → same-task retry keeps exact files, original evidence and ordinary Save/reopen",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_preview : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_downloads : @bridge.V = @bridge.list([])
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, [
            @bridge.object([
              (
                "download",
                @bridge.value((v_packet : @bridge.V) => {
                  @bridge.call(v_downloads, "push", [v_packet])
                }),
              ),
            ]),
            @bridge.value(
              "Subject,Reader\nPilot expansion,Support lead\nNightly exports,Operations lead",
            ),
          ]),
        )
        let group_19419 : @bridge.V = v_h
        let v_mounted : @bridge.V = @bridge.get(group_19419, "mounted")
        let v_button : @bridge.V = @bridge.get(group_19419, "button")
        let v_field : @bridge.V = @bridge.get(group_19419, "field")
        let v_fill : @bridge.V = @bridge.get(group_19419, "fill")
        let v_dispatches : @bridge.V = @bridge.get(group_19419, "dispatches")
        let v_original : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [
            @bridge.get(
              @bridge.get(v_h, "saved"),
              @bridge.text(@bridge.value(0)),
            ),
          ],
        )
        let v_file_text : @bridge.V = @bridge.value(
          "﻿Actual exports run nightly.\r\n001.20 海😀",
        )
        let v_file_bytes : @bridge.V = @bridge.checked_call(
          @bridge.checked_construct(@bridge.global("TextEncoder"), []),
          "encode",
          [v_file_text],
        )
        let v_task_file : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("task-text-file"),
        ])
        @bridge.put(
          v_task_file,
          "files",
          @bridge.list([
            @bridge.object([
              ("name", @bridge.value("export-evidence.txt")),
              ("size", @bridge.get(v_file_bytes, "length")),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => @bridge.get(v_file_bytes, "buffer"))
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_task_file, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 3")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Record an observed response for selected task"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-result-output"),
          @bridge.value("Exports always finish at 02:00."),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-result-notes"),
          @bridge.value("The source gives no finish time."),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Save operator observation"),
          ]),
          "click",
          [],
        )
        |> ignore
        let v_observation : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                  "csv",
                ),
                "observations",
              ),
              @bridge.text(@bridge.value(0)),
            ),
          ],
        )
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Clear task files")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 3"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("csv-row-input-topic"),
          @bridge.value("Later task"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply row corrections"),
          ]),
          "click",
          [],
        )
        |> ignore
        let v_batch : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
          ],
        )
        let v_stale_improve : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Improve creator from observation 1"),
        ])
        @bridge.checked_call(v_stale_improve, "click", []) |> ignore
        @bridge.checked_call(v_stale_improve, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "refinement",
            ),
            "number",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Row editor \\[row-editor\\] · captured revision 3"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(
            @bridge.checked_invoke(v_visible_text.val, [
              @bridge.get(v_mounted, "panel"),
            ]),
            "includes",
            [@bridge.get(v_observation, "task")],
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(
            @bridge.checked_invoke(v_visible_text.val, [
              @bridge.get(v_mounted, "panel"),
            ]),
            "includes",
            [@bridge.get(v_observation, "output")],
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(
            @bridge.checked_invoke(v_visible_text.val, [
              @bridge.get(v_mounted, "panel"),
            ]),
            "includes",
            [v_file_text],
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [@bridge.value("purpose")]),
            "value",
          ),
          @bridge.get(v_original, "purpose"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Download original observations JSON"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_downloads, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.get(
                    @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
                    "content",
                  ),
                ]),
                "observations",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "output",
          ),
          @bridge.get(v_observation, "output"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "refinement",
            ),
            "number",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [@bridge.value("New specialist")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [
              @bridge.value("creator-import-file"),
            ]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Create specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Write a concrete correction"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_correction : @bridge.V = @bridge.value(
          "Review source material. Cite the supplied evidence; state that completion time is unknown when the source only says nightly.",
        )
        @bridge.checked_invoke(v_fill, [@bridge.value("purpose"), v_correction])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("name"),
          @bridge.value("Evidence-bound reviewer"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-template"),
          @bridge.value("For future work, review {{subject}}"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Create specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "created",
            ),
            "purpose",
          ),
          v_correction,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "saved"),
          @bridge.list([v_original]),
        ])
        |> ignore
        v_preview.val = @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "refinement",
          ),
          "preview",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_preview.val, "includes", [
            @bridge.add(
              @bridge.value("Representative task:\n"),
              @bridge.get(v_observation, "task"),
            ),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_preview.val, "includes", [
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              v_file_text,
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_preview.val,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Later task|Exports always finish at 02:00"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_dispatches,
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare same captured task in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.value("prepare-specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          v_preview.val,
        ])
        |> ignore
        let v_first_request : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(3)),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_first_request, "request_id")),
              (
                "message",
                @bridge.value("Finish the existing unsent Code draft first."),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("unsent Code draft"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "created",
            ),
            "purpose",
          ),
          v_correction,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "refinement",
            ),
            "preview",
          ),
          v_preview.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
          ]),
          v_batch,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Close")]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "created",
            ),
            "purpose",
          ),
          v_correction,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(
            @bridge.checked_invoke(v_visible_text.val, [
              @bridge.get(v_mounted, "panel"),
            ]),
            "includes",
            [@bridge.get(v_observation, "output")],
          ),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare same captured task in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "request_id",
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.get(v_dispatches, @bridge.text(@bridge.value(1))),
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_mounted, "panel"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "prepared",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Click Send"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_dispatches, "every", [
            @bridge.value((v_call : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_call, @bridge.text(@bridge.value(0))),
                  @bridge.value("prepare-specialist"),
                ),
              )
            }),
          ]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Save specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "saved"), "length"),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.get(v_h, "saved"), "find", [
            @bridge.value((v_record : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "id"),
                  @bridge.get(v_original, "id"),
                ),
              )
            }),
          ]),
          v_original,
        ])
        |> ignore
        let v_refined : @bridge.V = @bridge.checked_invoke(
          @bridge.global("structuredClone"),
          [
            @bridge.checked_call(@bridge.get(v_h, "saved"), "find", [
              @bridge.value((v_record : @bridge.V) => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_record, "id"),
                    @bridge.get(v_original, "id"),
                  ),
                )
              }),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_refined, "purpose"),
          v_correction,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_refined, "variant"), "source_id"),
          @bridge.get(v_original, "id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("Object"), "hasOwn", [
            v_refined,
            @bridge.value("refinement"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("Object"), "hasOwn", [
            v_refined,
            @bridge.value("taskFiles"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Return to original observations"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "observations",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          v_observation,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
          ]),
          v_batch,
        ])
        |> ignore
        let v_exported : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "controller"),
          "exportTaskResults",
          [@bridge.value("json")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("Object"), "hasOwn", [
            @bridge.get(
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.get(v_exported, "content"),
                ]),
                "observations",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value("task_files"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Evidence-bound reviewer · revision 1"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "refinement",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "created",
            ),
            "purpose",
          ),
          v_correction,
        ])
        |> ignore
        let v_portable : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "controller"),
          "exportSaved",
          [@bridge.get(v_refined, "id")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                @bridge.get(v_portable, "content"),
              ]),
              "creator",
            ),
            "purpose",
          ),
          v_correction,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Revise")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [@bridge.value("purpose")]),
            "value",
          ),
          v_correction,
        ])
        |> ignore
        let group_24735 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_fresh_document : @bridge.V = @bridge.get(group_24735, "doc")
        let v_reloaded : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_fresh_document),
              ("scope", @bridge.value("row-edit-ui")),
              (
                "storage",
                @bridge.object([
                  (
                    "getItem",
                    @bridge.value(() => {
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.object([
                          (
                            "contract",
                            @bridge.value("moondesk.specialist-library.v1"),
                          ),
                          ("records", @bridge.get(v_h, "saved")),
                        ]),
                      ])
                    }),
                  ),
                ]),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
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
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_reloaded, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_reloaded, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "textContent"),
                    @bridge.value("Evidence-bound reviewer · revision 1"),
                  ),
                )
              }),
            ],
          ),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_reloaded, "controller"), "state"),
              "created",
            ),
            "purpose",
          ),
          v_correction,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_reloaded, "controller"), "state"),
            "refinement",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(
            @bridge.get(v_reloaded, "panel"),
            "querySelector",
            [@bridge.value("[name=\"task-input-subject\"]")],
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_reloaded, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "textContent"),
                    @bridge.value("Try in chat"),
                  ),
                )
              }),
            ],
          ),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "env"),
                  "MOONDESK_REFINEMENT_SAMPLE",
                ),
                @bridge.value("1"),
              ),
            ),
          ) {
          @bridge.checked_call(@bridge.global("console"), "log", [
            @bridge.add(
              @bridge.value("TASK_REFINEMENT_SAMPLE="),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  (
                    "creator",
                    @bridge.checked_call(@bridge.global("JSON"), "parse", [
                      @bridge.get(v_portable, "content"),
                    ]),
                  ),
                  (
                    "original_observations",
                    @bridge.checked_call(@bridge.global("JSON"), "parse", [
                      @bridge.get(v_exported, "content"),
                    ]),
                  ),
                  ("corrected_retry_brief", v_preview.val),
                  (
                    "task_file",
                    @bridge.object([
                      ("name", @bridge.value("export-evidence.txt")),
                      ("content_utf8", v_file_text),
                    ]),
                  ),
                  (
                    "qualification",
                    @bridge.value(
                      "Mounted DOM adapter with simulated chat acknowledgements and a fresh controller save/reload; ordinary Send remains a separate native UI action. No provider execution or accepted learning.",
                    ),
                  ),
                ]),
              ]),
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
      "mounted correction survives Revise and Escape, while explicit discard returns the original observation",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_26236 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, []),
        )
        let v_mounted : @bridge.V = @bridge.get(group_26236, "mounted")
        let v_button : @bridge.V = @bridge.get(group_26236, "button")
        let v_fill : @bridge.V = @bridge.get(group_26236, "fill")
        let v_field : @bridge.V = @bridge.get(group_26236, "field")
        let v_dispatches : @bridge.V = @bridge.get(group_26236, "dispatches")
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 3")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Record an observed response for selected task"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-result-output"),
          @bridge.value("<img src=x onerror=alert(1)> literal response"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Save operator observation"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Improve creator from observation 1"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("img")],
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("purpose"),
          @bridge.value(
            "Review source material and quote only measured values.",
          ),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Create specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Revise")]),
          "click",
          [],
        )
        |> ignore
        let v_correction : @bridge.V = @bridge.get(
          @bridge.checked_invoke(v_field, [@bridge.value("purpose")]),
          "value",
        )
        @bridge.checked_call(@bridge.get(v_mounted, "panel"), "fire", [
          @bridge.value("keydown"),
          @bridge.object([("key", @bridge.value("Escape"))]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [@bridge.value("purpose")]),
            "value",
          ),
          v_correction,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "observations",
            ),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        let v_old_create : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Create revised specialist"),
        ])
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value(
              "Discard unsaved correction and return to observations",
            ),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(v_old_create, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "created",
            ),
            "id",
          ),
          @bridge.value("row-editor"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "created",
            ),
            "revision",
          ),
          @bridge.value(3),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "observations",
            ),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_dispatches,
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
      "visible creator output controls record exact selected-task observations and export without sending",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_packets : @bridge.V = @bridge.list([])
        let group_27551 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, [
            @bridge.object([
              (
                "download",
                @bridge.value((v_packet : @bridge.V) => {
                  @bridge.call(v_packets, "push", [v_packet])
                }),
              ),
            ]),
          ]),
        )
        let v_mounted : @bridge.V = @bridge.get(group_27551, "mounted")
        let v_button : @bridge.V = @bridge.get(group_27551, "button")
        let v_fill : @bridge.V = @bridge.get(group_27551, "fill")
        let v_dispatches : @bridge.V = @bridge.get(group_27551, "dispatches")
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 3")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Record an observed response for selected task"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-result-output"),
          @bridge.value("<script>literal result</script>\r\n=SUM(1,2)"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-result-notes"),
          @bridge.value("Check source before accepting"),
        ])
        |> ignore
        let v_old_save : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Save operator observation"),
        ])
        @bridge.checked_call(v_old_save, "click", []) |> ignore
        @bridge.checked_call(v_old_save, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "observations",
            ),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("script")],
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Matches current task inputs"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_old_export : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Download exact task-results JSON"),
        ])
        @bridge.checked_call(v_old_export, "click", []) |> ignore
        @bridge.checked_call(v_old_export, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_packets, "length"),
          @bridge.value(1),
        ])
        |> ignore
        let v_result : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(v_packets, @bridge.text(@bridge.value(0))),
              "content",
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "observations"),
              @bridge.text(@bridge.value(0)),
            ),
            "output",
          ),
          @bridge.value("<script>literal result</script>\r\n=SUM(1,2)"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_result, "observations"),
                @bridge.text(@bridge.value(0)),
              ),
              "inputs",
            ),
            "topic",
          ),
          @bridge.value("Other"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("download requested"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_dispatches,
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
      "visible input changes preserve historical observations and stale result controls cannot attach to a new task",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_28770 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, []),
        )
        let v_mounted : @bridge.V = @bridge.get(group_28770, "mounted")
        let v_button : @bridge.V = @bridge.get(group_28770, "button")
        let v_fill : @bridge.V = @bridge.get(group_28770, "fill")
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 3")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Record an observed response for selected task"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-result-output"),
          @bridge.value("Earlier observed output"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Save operator observation"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 3"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("csv-row-input-topic"),
          @bridge.value("New task"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply row corrections"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Historical: task inputs or brief changed"),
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
                    @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                    "csv",
                  ),
                  "observations",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "inputs",
            ),
            "topic",
          ),
          @bridge.value("Other"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 3")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Record an observed response for selected task"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-result-output"),
          @bridge.value("Unsaved response"),
        ])
        |> ignore
        let v_stale : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Save operator observation"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [
              @bridge.value("Download exact task-results JSON"),
            ]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Cancel unfinished observation"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(v_stale, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "observations",
            ),
            "length",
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
      "visible failed result downloads leave recorded responses available for retry",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_29847 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, [
            @bridge.object([
              (
                "download",
                @bridge.value(() => {
                  return @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("Download blocked by fixture"),
                    ]),
                  )
                }),
              ),
            ]),
          ]),
        )
        let v_mounted : @bridge.V = @bridge.get(group_29847, "mounted")
        let v_button : @bridge.V = @bridge.get(group_29847, "button")
        let v_fill : @bridge.V = @bridge.get(group_29847, "fill")
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 3")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Record an observed response for selected task"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-result-output"),
          @bridge.value("Preserve this response"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Save operator observation"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Download task-results Markdown"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Download blocked by fixture"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                  "csv",
                ),
                "observations",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "output",
          ),
          @bridge.value("Preserve this response"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "visible checkpoint controls save corrected data, restore it and require fresh inspect/select before guarded preparation",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_packets : @bridge.V = @bridge.list([])
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, [
            @bridge.object([
              (
                "download",
                @bridge.value((v_packet : @bridge.V) => {
                  @bridge.call(v_packets, "push", [v_packet])
                }),
              ),
            ]),
          ]),
        )
        let group_30636 : @bridge.V = v_h
        let v_mounted : @bridge.V = @bridge.get(group_30636, "mounted")
        let v_button : @bridge.V = @bridge.get(group_30636, "button")
        let v_field : @bridge.V = @bridge.get(group_30636, "field")
        let v_fill : @bridge.V = @bridge.get(group_30636, "fill")
        let v_dispatches : @bridge.V = @bridge.get(group_30636, "dispatches")
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 2"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("csv-row-input-topic"),
          @bridge.value("<script>literal checkpoint</script>"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [
              @bridge.value("Save task checkpoint to file"),
            ]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply row corrections"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
          "click",
          [],
        )
        |> ignore
        let v_exact : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "inspected",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "brief",
        )
        let v_old_export : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Save task checkpoint to file"),
        ])
        @bridge.checked_call(v_old_export, "click", []) |> ignore
        @bridge.checked_call(v_old_export, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_packets, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("download requested"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("review private information before sharing"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Clear CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        let v_restore : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("task-checkpoint-file"),
        ])
        @bridge.put(
          v_restore,
          "files",
          @bridge.list([
            @bridge.object([
              (
                "name",
                @bridge.get(
                  @bridge.get(v_packets, @bridge.text(@bridge.value(0))),
                  "filename",
                ),
              ),
              (
                "size",
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.checked_construct(@bridge.global("TextEncoder"), []),
                    "encode",
                    [
                      @bridge.get(
                        @bridge.get(v_packets, @bridge.text(@bridge.value(0))),
                        "content",
                      ),
                    ],
                  ),
                  "byteLength",
                ),
              ),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.checked_construct(
                          @bridge.global("TextEncoder"),
                          [],
                        ),
                        "encode",
                        [
                          @bridge.get(
                            @bridge.get(
                              v_packets,
                              @bridge.text(@bridge.value(0)),
                            ),
                            "content",
                          ),
                        ],
                      ),
                      "buffer",
                    )
                  })
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_restore, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Restored 3 task rows with 1 corrected row"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "selected",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "inspected",
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "some",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "textContent"),
                    @bridge.value("Prepare selected CSV task in chat"),
                  ),
                )
              }),
            ],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 4")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("script")],
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                  "csv",
                ),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          v_exact,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare selected CSV task in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          v_exact,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "detached checkpoint controls cannot restore into a revised creator and invalid restore preserves pending row edits",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, []),
        )
        let group_32547 : @bridge.V = v_h
        let v_mounted : @bridge.V = @bridge.get(group_32547, "mounted")
        let v_button : @bridge.V = @bridge.get(group_32547, "button")
        let v_field : @bridge.V = @bridge.get(group_32547, "field")
        let v_fill : @bridge.V = @bridge.get(group_32547, "fill")
        let v_dispatches : @bridge.V = @bridge.get(group_32547, "dispatches")
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 2"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("csv-row-input-topic"),
          @bridge.value("Pending correction"),
        ])
        |> ignore
        let v_restore : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("task-checkpoint-file"),
        ])
        @bridge.put(
          v_restore,
          "files",
          @bridge.list([
            @bridge.object([
              ("size", @bridge.value(4)),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.checked_construct(
                          @bridge.global("TextEncoder"),
                          [],
                        ),
                        "encode",
                        [@bridge.value("bad!")],
                      ),
                      "buffer",
                    )
                  })
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_restore, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("not valid JSON"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [
              @bridge.value("csv-row-input-topic"),
            ]),
            "value",
          ),
          @bridge.value("Pending correction"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Cancel row edit")]),
          "click",
          [],
        )
        |> ignore
        let v_stale_restore : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("task-checkpoint-file"),
        ])
        let mut v_reads : @bridge.V = @bridge.value(0)
        @bridge.put(
          v_stale_restore,
          "files",
          @bridge.list([
            @bridge.object([
              ("size", @bridge.value(4)),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => {
                    ({
                      let prior = v_reads
                      ({
                        v_reads = @bridge.add(v_reads, @bridge.value(1))
                        v_reads
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                    return @bridge.get(
                      @bridge.checked_call(
                        @bridge.checked_construct(
                          @bridge.global("TextEncoder"),
                          [],
                        ),
                        "encode",
                        [@bridge.value("bad!")],
                      ),
                      "buffer",
                    )
                  })
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Revise")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(v_stale_restore, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_reads,
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "csv",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_dispatches,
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
      "visible row repair applies reviewed inputs, refreshes the exact brief, prepares once and restores original errors on reset",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, []),
        )
        let group_33610 : @bridge.V = v_h
        let v_mounted : @bridge.V = @bridge.get(group_33610, "mounted")
        let v_dispatches : @bridge.V = @bridge.get(group_33610, "dispatches")
        let v_button : @bridge.V = @bridge.get(group_33610, "button")
        let v_field : @bridge.V = @bridge.get(group_33610, "field")
        let v_fill : @bridge.V = @bridge.get(group_33610, "fill")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [
              @bridge.value("Edit task inputs for CSV row 4"),
            ]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 2"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("imported from column 1 \\(Subject\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply row corrections"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Enter topic"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("csv-row-input-topic"),
          @bridge.value("<img src=x> $& {{audience}}"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [
              @bridge.value("csv-row-input-topic"),
            ]),
            "maxLength",
          ),
          @bridge.value(4000),
        ])
        |> ignore
        let v_old_apply : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Apply row corrections"),
        ])
        @bridge.checked_call(v_old_apply, "click", []) |> ignore
        @bridge.checked_call(v_old_apply, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "editor",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Corrected task ready to select"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [@bridge.value("csv-map-topic")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("img")],
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
          "click",
          [],
        )
        |> ignore
        let v_exact : @bridge.V = @bridge.get(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("pre")],
            ),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "className"),
                    @bridge.value("specialist-csv-preview"),
                  ),
                )
              }),
            ],
          ),
          "textContent",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_exact,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "Review <img src=x> \\$& \\{\\{audience\\}\\} for Founder",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_old_prepare : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Prepare selected CSV task in chat"),
        ])
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 2"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(v_old_prepare, "click", []) |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 3")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("csv-row-input-topic"),
          @bridge.value("Unapplied"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Cancel row edit")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                  "csv",
                ),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          v_exact,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
          "click",
          [],
        )
        |> ignore
        let v_prepare : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Prepare selected CSV task in chat"),
        ])
        @bridge.checked_call(v_prepare, "click", []) |> ignore
        @bridge.checked_call(v_prepare, "click", []) |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          v_exact,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "request_id",
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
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
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Reset CSV row 2 corrections"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "selected",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "inspected",
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                    "csv",
                  ),
                  "rows",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "cells",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("CSV row 2 · Needs correction"),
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
      "row edit Escape recovery and detached controls cannot alter a newer row, reset or creator",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_36023 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_row_edit_fixture.val, []),
        )
        let v_mounted : @bridge.V = @bridge.get(group_36023, "mounted")
        let v_app : @bridge.V = @bridge.get(group_36023, "app")
        let v_button : @bridge.V = @bridge.get(group_36023, "button")
        let v_field : @bridge.V = @bridge.get(group_36023, "field")
        let v_fill : @bridge.V = @bridge.get(group_36023, "fill")
        let v_dispatches : @bridge.V = @bridge.get(group_36023, "dispatches")
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 2"),
          ]),
          "click",
          [],
        )
        |> ignore
        let v_old_input : @bridge.V = @bridge.checked_invoke(v_fill, [
          @bridge.value("csv-row-input-topic"),
          @bridge.value("Retained pending"),
        ])
        let v_old_apply : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Apply row corrections"),
        ])
        let v_old_cancel : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Cancel row edit"),
        ])
        @bridge.checked_call(@bridge.get(v_mounted, "panel"), "fire", [
          @bridge.value("keydown"),
          @bridge.object([("key", @bridge.value("Escape"))]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_old_apply, "click", []) |> ignore
        @bridge.put(v_old_input, "value", @bridge.value("Late mutation"))
        |> ignore
        @bridge.checked_call(v_old_input, "fire", [@bridge.value("input")])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [
              @bridge.value("csv-row-input-topic"),
            ]),
            "value",
          ),
          @bridge.value("Retained pending"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Apply row corrections"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 3"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(v_old_cancel, "click", []) |> ignore
        @bridge.checked_call(v_old_apply, "click", []) |> ignore
        @bridge.checked_call(v_old_input, "fire", [@bridge.value("input")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "editor",
            ),
            "index",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_field, [
              @bridge.value("csv-row-input-topic"),
            ]),
            "value",
          ),
          @bridge.value("Other"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Cancel row edit")]),
          "click",
          [],
        )
        |> ignore
        let v_reset : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Reset all row corrections"),
        ])
        @bridge.checked_call(v_reset, "click", []) |> ignore
        let v_map : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("csv-map-topic"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_map, "disabled"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.put(v_map, "value", @bridge.value("1")) |> ignore
        @bridge.checked_call(v_map, "fire", [@bridge.value("change")]) |> ignore
        @bridge.checked_call(v_reset, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "mapping",
            ),
            "topic",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Edit task inputs for CSV row 2"),
          ]),
          "click",
          [],
        )
        |> ignore
        let v_obsolete : @bridge.V = @bridge.checked_invoke(v_field, [
          @bridge.value("csv-row-input-topic"),
        ])
        let v_apply : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Apply row corrections"),
        ])
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("New specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.put(v_obsolete, "value", @bridge.value("Detached")) |> ignore
        @bridge.checked_call(v_obsolete, "fire", [@bridge.value("input")])
        |> ignore
        @bridge.checked_call(v_apply, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "csv",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "draft",
            ),
            "name",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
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
      "visible builder controls complete define, choose, create, try, revise, save and reopen flow",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_click : Ref[@bridge.V] = Ref(@bridge.missing)
        let group_37680 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_37680, "doc")
        let v_app : @bridge.V = @bridge.get(group_37680, "app")
        let v__element : @bridge.V = @bridge.get(group_37680, "Element")
        let v_values : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        let v_dispatches : @bridge.V = @bridge.list([])
        let v_trigger : @bridge.V = @bridge.checked_construct(v__element, [
          @bridge.value("button"),
        ])
        @bridge.checked_call(v_app, "append", [v_trigger]) |> ignore
        @bridge.checked_call(v_trigger, "focus", []) |> ignore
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
        let mut v_serial : @bridge.V = @bridge.value(0)
        let v_request : @bridge.V = @bridge.value((v_url : @bridge.V) => {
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
                      @bridge.object([
                        ("contract", @bridge.value("pages-search.v1")),
                        ("ok", @bridge.value(true)),
                        ("workspace_id", @bridge.value("book-a")),
                        (
                          "hits",
                          @bridge.list([
                            @bridge.object([
                              ("workspace_id", @bridge.value("book-a")),
                              ("path", @bridge.value("wiki/decision-method.md")),
                              ("title", @bridge.value("Decision method")),
                            ]),
                            @bridge.object([
                              ("workspace_id", @bridge.value("book-a")),
                              ("path", @bridge.value("raw/quarter.md")),
                              ("title", @bridge.value("Quarter source")),
                            ]),
                          ]),
                        ),
                      ])
                    } else {
                      @bridge.object([
                        (
                          "contract_id",
                          @bridge.value("moonsuite.agent-catalog.v1"),
                        ),
                        ("ok", @bridge.value(true)),
                        ("agents", @bridge.list([v_agent.val])),
                      ])
                    }
                  })
                }),
              ),
            ])
          })
        })
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("library-a")),
              ("storage", v_storage),
              ("fetch", v_request),
              (
                "id",
                @bridge.value(() => {
                  @bridge.value(
                    "preset-" +
                    @bridge.text(
                      {
                        v_serial = @bridge.add(v_serial, @bridge.value(1))
                        v_serial
                      },
                    ) +
                    "",
                  )
                }),
              ),
              (
                "dispatch",
                @bridge.variadic(
                  @bridge.value((v_args : @bridge.V) => {
                    @bridge.call(v_dispatches, "push", [v_args])
                  }),
                ),
              ),
            ]),
          ],
        )
        v_click.val = @bridge.value((v_label : @bridge.V) => {
          let v_item : @bridge.V = @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_node, "textContent"), v_label),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_node, "attrs"),
                          @bridge.text(@bridge.value("aria-label")),
                        ),
                        v_label,
                      ),
                    )
                  },
                )
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            v_item,
            @bridge.value("visible control: " + @bridge.text(v_label) + ""),
          ])
          |> ignore
          @bridge.call(v_item, "click", []) |> ignore
          @bridge.missing
        })
        let v_fill : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          let v_item : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            v_item,
            @bridge.value("visible field: " + @bridge.text(v_name) + ""),
          ])
          |> ignore
          @bridge.put(v_item, "value", v_value) |> ignore
          @bridge.call(v_item, "fire", [@bridge.value("input")]) |> ignore
          @bridge.missing
        })
        let v_choose : @bridge.V = @bridge.value((v_label : @bridge.V) => {
          let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
          v_node.val = @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("label"),
            ]),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.call(
                  @bridge.invoke(v_visible_text.val, [v_node]),
                  "includes",
                  [v_label],
                )
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            v_node.val,
            @bridge.value("visible choice: " + @bridge.text(v_label) + ""),
          ])
          |> ignore
          let v_input : @bridge.V = @bridge.call(v_node.val, "querySelector", [
            @bridge.value("input"),
          ])
          @bridge.put(v_input, "checked", @bridge.value(true)) |> ignore
          @bridge.call(v_input, "fire", [@bridge.value("change")]) |> ignore
          @bridge.missing
        })
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "panel"), "attrs"),
            @bridge.text(@bridge.value("aria-modal")),
          ),
          @bridge.value("true"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("name"),
          @bridge.value("Research specialist"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("purpose"),
          @bridge.value("Compare claims and preserve citations."),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("example"),
          @bridge.value("Summarize this quarter with uncertainties."),
        ])
        |> ignore
        let v_book : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("select")],
        )
        @bridge.put(v_book, "value", @bridge.value("book-a")) |> ignore
        @bridge.checked_call(v_book, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.checked_invoke(v_choose, [
          @bridge.value("Evidence-backed answers"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("knowledge-query"),
          @bridge.value("quarter"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("form")],
          ),
          "fire",
          [@bridge.value("submit")],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_invoke(v_choose, [@bridge.value("raw/quarter.md")])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Create specialist")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Research specialist · revision 1"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("@raw\\/quarter.md"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Try in chat")])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Preparing…")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        let v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(3)),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_binding, "knowledge_paths"),
          @bridge.list([@bridge.value("raw/quarter.md")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_binding, "library_scope"),
          @bridge.value("library-a"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_mounted, "panel"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_doc, "activeElement"),
          v_trigger,
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Revise")]) |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("purpose"),
          @bridge.value("Flag contradictions and cite source evidence."),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Create revised specialist"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Save specialist")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Saved in this browser"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_saved : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.checked_call(v_storage, "getItem", [
                @bridge.checked_invoke(
                  @bridge.get(bindings, "specialistStorageKeyFor"),
                  [@bridge.value("library-a")],
                ),
              ]),
            ]),
            "records",
          ),
          @bridge.text(@bridge.value(0)),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_saved, "revision"),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Close")]) |> ignore
        let v_restarted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("library-a")),
              ("storage", v_storage),
              ("fetch", v_request),
            ]),
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_restarted, "controller"), "open", []),
        )
        |> ignore
        let v_reopen : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(
            @bridge.get(v_restarted, "panel"),
            "querySelectorAll",
            [@bridge.value("button")],
          ),
          "find",
          [
            @bridge.value((v_node : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_node, "textContent"),
                  @bridge.value("Research specialist · revision 2"),
                ),
              )
            }),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [v_reopen])
        |> ignore
        @bridge.checked_call(v_reopen, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_restarted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Flag contradictions"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_restarted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Preparation alone is not a completed trial"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_restarted, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "some",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "textContent"),
                    @bridge.value("Try in chat"),
                  ),
                )
              }),
            ],
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_restarted, "panel"), "fire", [
          @bridge.value("keydown"),
          @bridge.object([("key", @bridge.value("Escape"))]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_restarted, "panel"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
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
      "builder escapes user text by textContent, traps keyboard focus, and retains fields after close",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_41686 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_41686, "doc")
        let v_app : @bridge.V = @bridge.get(group_41686, "app")
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("library-a")),
              (
                "storage",
                @bridge.object([
                  ("getItem", @bridge.value(() => @bridge.null_value)),
                ]),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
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
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        let v_input : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"purpose\"]")],
        )
        @bridge.put(
          v_input,
          "value",
          @bridge.value("<img src=x onerror=alert(1)>"),
        )
        |> ignore
        @bridge.checked_call(v_input, "fire", [@bridge.value("input")])
        |> ignore
        let v_buttons : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelectorAll",
          [@bridge.value("button")],
        )
        let v_last : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("button, input, textarea, select, summary")],
            ),
            "filter",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(!@bridge.truth(@bridge.get(v_item, "disabled")))
              }),
            ],
          ),
          "at",
          [@bridge.value(-@bridge.number(@bridge.value(1)))],
        )
        @bridge.checked_call(v_last, "focus", []) |> ignore
        let mut v_prevented : @bridge.V = @bridge.value(false)
        @bridge.checked_call(@bridge.get(v_mounted, "panel"), "fire", [
          @bridge.value("keydown"),
          @bridge.object([
            ("key", @bridge.value("Tab")),
            (
              "preventDefault",
              @bridge.value(() => {
                ({
                  v_prevented = @bridge.value(true)
                  v_prevented
                })
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_prevented,
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_doc, "activeElement"),
          @bridge.get(v_buttons, @bridge.text(@bridge.value(0))),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "panel"), "fire", [
          @bridge.value("keydown"),
          @bridge.object([("key", @bridge.value("Escape"))]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"purpose\"]")],
            ),
            "value",
          ),
          @bridge.value("<img src=x onerror=alert(1)>"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "reachable Pack Home → lazy builder → exact Book preparation → existing Send contract is wired",
    ),
    @bridge.value(() => {
      let v_source : @bridge.V = @bridge.value((v_name : @bridge.V) => {
        @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
          @bridge.construct(@bridge.global("URL"), [
            v_name,
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ])
      })
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_source, [@bridge.value("main/pack_home_views.mbt")]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("render_specialist_builder_action\\(dispatch\\)"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_source, [@bridge.value("main/specialist_catalog.mbt")]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("workspace_feature_msg\\(\"open-specialist\"\\)"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_source, [
          @bridge.value("main/workspace_features_actions.mbt"),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "\"prepare-specialist\" =>\\s*prepare_specialist_example",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(
          @bridge.invoke(v_source, [
            @bridge.value("workspace-features-runtime.js"),
          ]),
          "includes",
          [@bridge.value("import(\"./specialist-builder.js\")")],
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(
          @bridge.invoke(v_source, [@bridge.value("specialist-builder.js")]),
          "includes",
          [@bridge.value("from \"./specialist-composition.js\"")],
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_source, [@bridge.value("specialist-composition.js")]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("export const compositionInstructions"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.value(
          @bridge.kind(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(bindings, "config"), "plugins"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolveId",
            ),
          ),
        ),
        @bridge.value("function"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.get(
            @bridge.get(@bridge.get(bindings, "config"), "plugins"),
            @bridge.text(@bridge.value(0)),
          ),
          "resolveId",
          [@bridge.value("./specialist-builder.js")],
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.get(
            @bridge.get(@bridge.get(bindings, "config"), "plugins"),
            @bridge.text(@bridge.value(0)),
          ),
          "resolveId",
          [@bridge.value("./app.js?import")],
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_source, [@bridge.value("main/specialist_builder.mbt")]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("wiki_chat_file_paths: binding.knowledge_paths"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        @bridge.invoke(v_source, [@bridge.value("main/specialist_builder.mbt")]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("SubmitWikiChat"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_source, [@bridge.value("main/commands_wiki_chat.mbt")]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\"file_paths\": Json::array\\(paths.map"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_source, [@bridge.value("bootstrap.js")]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("specialist-builder.css"),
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
      "visible composition controls select saved revisions, reorder handoffs, create, save, reload and prepare the actual composed brief",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_click : Ref[@bridge.V] = Ref(@bridge.missing)
        let group_44256 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_44256, "doc")
        let v_app : @bridge.V = @bridge.get(group_44256, "app")
        let v_values : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        let v_dispatches : @bridge.V = @bridge.list([])
        let v_records : @bridge.V = @bridge.checked_call(
          @bridge.list([
            @bridge.value("Researcher"),
            @bridge.value("Critic"),
            @bridge.value("Writer"),
          ]),
          "map",
          [
            @bridge.value((v_name : @bridge.V, v_index : @bridge.V) => {
              @bridge.object([
                ("contract", @bridge.value("moondesk.specialist-preset.v1")),
                ("id", @bridge.call(v_name, "toLowerCase", [])),
                ("revision", @bridge.add(v_index, @bridge.value(1))),
                ("name", v_name),
                (
                  "purpose",
                  @bridge.value("" + @bridge.text(v_name) + " purpose"),
                ),
                (
                  "example",
                  @bridge.value("" + @bridge.text(v_name) + " source example"),
                ),
                (
                  "book",
                  @bridge.object([
                    ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
                    ("book_id", @bridge.get(v_agent.val, "book_id")),
                    ("name", @bridge.get(v_agent.val, "name")),
                    ("version", @bridge.get(v_agent.val, "version")),
                  ]),
                ),
                (
                  "capabilities",
                  @bridge.list([@bridge.value("Evidence-backed answers")]),
                ),
                (
                  "knowledge_paths",
                  @bridge.list([
                    @bridge.value("wiki/" + @bridge.text(v_name) + ".md"),
                    @bridge.value("raw/shared.md"),
                  ]),
                ),
              ])
            }),
          ],
        )
        @bridge.checked_call(v_records, "push", [
          {
            let object_44800 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_44800,
              @bridge.get(v_records, @bridge.text(@bridge.value(0))),
            ])
            |> ignore
            @bridge.put(object_44800, "id", @bridge.value("other-book"))
            |> ignore
            @bridge.put(
              object_44800,
              "name",
              @bridge.value("Other Book specialist"),
            )
            |> ignore
            @bridge.put(
              object_44800,
              "book",
              {
                let object_44872 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_44872,
                  @bridge.get(
                    @bridge.get(v_records, @bridge.text(@bridge.value(0))),
                    "book",
                  ),
                ])
                |> ignore
                @bridge.put(
                  object_44872,
                  "workspace_id",
                  @bridge.value("elsewhere"),
                )
                |> ignore
                object_44872
              },
            )
            |> ignore
            object_44800
          },
        ])
        |> ignore
        @bridge.checked_call(v_values, "set", [
          @bridge.checked_invoke(
            @bridge.get(bindings, "specialistStorageKeyFor"),
            [@bridge.value("library-a")],
          ),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", v_records),
            ]),
          ]),
        ])
        |> ignore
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
        let v_request : @bridge.V = @bridge.value(() => {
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
                      ("agents", @bridge.list([v_agent.val])),
                    ])
                  })
                }),
              ),
            ])
          })
        })
        let v_options : @bridge.V = @bridge.object([
          ("document", v_doc),
          ("scope", @bridge.value("library-a")),
          ("storage", v_storage),
          ("fetch", v_request),
          ("id", @bridge.value(() => @bridge.value("composed"))),
          (
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          ),
        ])
        let mut v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [v_options],
        )
        v_click.val = @bridge.value((v_label : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_item, "textContent"), v_label),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_item, "attrs"),
                          @bridge.text(@bridge.value("aria-label")),
                        ),
                        v_label,
                      ),
                    )
                  },
                )
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            v_node,
            @bridge.value("visible button " + @bridge.text(v_label) + ""),
          ])
          |> ignore
          @bridge.call(v_node, "click", []) |> ignore
          @bridge.missing
        })
        let v_fill : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            v_node,
            @bridge.value("visible input " + @bridge.text(v_name) + ""),
          ])
          |> ignore
          @bridge.put(v_node, "value", v_value) |> ignore
          @bridge.call(v_node, "fire", [@bridge.value("input")]) |> ignore
          @bridge.missing
        })
        let v_add : @bridge.V = @bridge.value((v_value : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"stage-source\"]")],
          )
          @bridge.put(v_node, "value", v_value) |> ignore
          @bridge.invoke(v_click.val, [@bridge.value("Add stage")]) |> ignore
          @bridge.missing
        })
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Compose specialists"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("name"),
          @bridge.value("Reviewed report creator"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("purpose"),
          @bridge.value("Create a clear sourced report"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("example"),
          @bridge.value("Explain the October results"),
        ])
        |> ignore
        @bridge.checked_invoke(v_add, [@bridge.value("researcher")]) |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("handoff-0"),
          @bridge.value("Pass cited findings to the critic"),
        ])
        |> ignore
        let v_unavailable : @bridge.V = @bridge.checked_call(
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"stage-source\"]")],
            ),
            "children",
          ),
          "find",
          [
            @bridge.value((v_node : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_node, "value"),
                  @bridge.value("other-book"),
                ),
              )
            }),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_unavailable, "disabled"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_invoke(v_add, [@bridge.value("critic")]) |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("handoff-1"),
          @bridge.value("Flag contradictions for the writer"),
        ])
        |> ignore
        @bridge.checked_invoke(v_add, [@bridge.value("writer")]) |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("handoff-2"),
          @bridge.value("Produce the final reviewed report"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-0\"]")],
            ),
            "value",
          ),
          @bridge.value("Pass cited findings to the critic"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Move stage 3 up")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-1\"]")],
            ),
            "value",
          ),
          @bridge.value("Produce the final reviewed report"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Move stage 2 down")])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Remove stage 3")])
        |> ignore
        @bridge.checked_invoke(v_add, [@bridge.value("writer")]) |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("handoff-2"),
          @bridge.value("Produce the final reviewed report"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Close")]) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-2\"]")],
            ),
            "value",
          ),
          @bridge.value("Produce the final reviewed report"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Create specialist")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Researcher r1 → Critic r2 → Writer r3"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 3: Writer"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Produce the final reviewed report"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Save specialist")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Saved in this browser"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Close")]) |> ignore
        ({
          v_mounted = @bridge.checked_invoke(
            @bridge.get(bindings, "mountSpecialistBuilder"),
            [v_options],
          )
          v_mounted
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Reviewed report creator · revision 1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Researcher r1 → Critic r2 → Writer r3"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Try in chat")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 1: Researcher"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 2: Critic"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 3: Writer"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(3)),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_binding, "knowledge_paths"),
          @bridge.list([
            @bridge.value("wiki/Researcher.md"),
            @bridge.value("raw/shared.md"),
            @bridge.value("wiki/Critic.md"),
            @bridge.value("wiki/Writer.md"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_mounted, "panel"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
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
      "empty composition explains its prerequisites and Escape retains the unfinished work",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_48441 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_48441, "doc")
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("library-a")),
              (
                "storage",
                @bridge.object([
                  ("getItem", @bridge.value(() => @bridge.null_value)),
                ]),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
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
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "textContent"),
                    @bridge.value("Compose specialists"),
                  ),
                )
              }),
            ],
          ),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Create and save two single-stage specialists first"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_input : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"purpose\"]")],
        )
        @bridge.put(
          v_input,
          "value",
          @bridge.value("<img src=x onerror=alert(1)>"),
        )
        |> ignore
        @bridge.checked_call(v_input, "fire", [@bridge.value("input")])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "panel"), "fire", [
          @bridge.value("keydown"),
          @bridge.object([("key", @bridge.value("Escape"))]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"purpose\"]")],
            ),
            "value",
          ),
          @bridge.value("<img src=x onerror=alert(1)>"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "draft",
            ),
            "composition",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("img")],
          ),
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
      "detached composition controls cannot overwrite a reordered handoff or a newer draft",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_49496 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_49496, "doc")
        let v_records : @bridge.V = @bridge.checked_call(
          @bridge.list([@bridge.value("One"), @bridge.value("Two")]),
          "map",
          [
            @bridge.value((v_name : @bridge.V) => {
              @bridge.object([
                ("contract", @bridge.value("moondesk.specialist-preset.v1")),
                ("id", v_name),
                ("revision", @bridge.value(1)),
                ("name", v_name),
                ("purpose", v_name),
                ("example", v_name),
                (
                  "book",
                  @bridge.object([
                    ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
                    ("book_id", @bridge.get(v_agent.val, "book_id")),
                    ("version", @bridge.get(v_agent.val, "version")),
                    ("name", @bridge.get(v_agent.val, "name")),
                  ]),
                ),
                ("capabilities", @bridge.list([])),
                ("knowledge_paths", @bridge.list([])),
              ])
            }),
          ],
        )
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", v_records),
            ]),
          ],
        )
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("library-a")),
              (
                "storage",
                @bridge.object([
                  ("getItem", @bridge.value(() => { return v_raw })),
                ]),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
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
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_mounted, "controller"),
          "newComposition",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "addStage", [
          @bridge.value("One"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "addStage", [
          @bridge.value("Two"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_mounted, "controller"),
          "editHandoff",
          [@bridge.value(0), @bridge.value("One handoff")],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.get(v_mounted, "controller"),
          "editHandoff",
          [@bridge.value(1), @bridge.value("Two handoff")],
        )
        |> ignore
        let v_detached_input : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"handoff-0\"]")],
        )
        let v_detached_button : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelectorAll",
            [@bridge.value("button")],
          ),
          "find",
          [
            @bridge.value((v_node : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_node, "textContent"),
                  @bridge.value("Remove stage 1"),
                ),
              )
            }),
          ],
        )
        @bridge.checked_call(
          @bridge.get(v_mounted, "controller"),
          "moveStage",
          [@bridge.value(1), @bridge.value(-@bridge.number(@bridge.value(1)))],
        )
        |> ignore
        @bridge.put(v_detached_input, "value", @bridge.value("Wrong handoff"))
        |> ignore
        @bridge.checked_call(v_detached_input, "fire", [@bridge.value("input")])
        |> ignore
        @bridge.checked_call(v_detached_button, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                  "draft",
                ),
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
          @bridge.list([
            @bridge.value("Two handoff"),
            @bridge.value("One handoff"),
          ]),
        ])
        |> ignore
        let v_old_name : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"name\"]")],
        )
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "newDraft", [])
        |> ignore
        @bridge.put(v_old_name, "value", @bridge.value("Old composition"))
        |> ignore
        @bridge.checked_call(v_old_name, "fire", [@bridge.value("input")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "draft",
            ),
            "name",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "draft",
            ),
            "composition",
          ),
          @bridge.missing,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "visible reusable task form creates, fills, invalidates preview, prepares, recovers and reloads without saving input values",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_51289 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_51289, "doc")
        let v_values : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        let v_dispatches : @bridge.V = @bridge.list([])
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
        let v_options : @bridge.V = @bridge.object([
          ("document", v_doc),
          ("scope", @bridge.value("task-form-library")),
          ("storage", v_storage),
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
                          (
                            "contract_id",
                            @bridge.value("moonsuite.agent-catalog.v1"),
                          ),
                          ("ok", @bridge.value(true)),
                          ("agents", @bridge.list([v_agent.val])),
                        ])
                      })
                    }),
                  ),
                ])
              })
            }),
          ),
          ("id", @bridge.value(() => @bridge.value("task-form-creator"))),
          (
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          ),
        ])
        let mut v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [v_options],
        )
        let v_button : @bridge.V = @bridge.value((v_label : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_item, "textContent"), v_label),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_item, "attrs"),
                          @bridge.text(@bridge.value("aria-label")),
                        ),
                        v_label,
                      ),
                    )
                  },
                )
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_label])
          |> ignore
          return v_node
        })
        let v_fill : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          let v_input : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_input, v_name])
          |> ignore
          @bridge.put(v_input, "value", v_value) |> ignore
          @bridge.call(v_input, "fire", [@bridge.value("input")]) |> ignore
          return v_input
        })
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("name"),
          @bridge.value("Reusable analyst"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("purpose"),
          @bridge.value("Explain evidence"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("example"),
          @bridge.value("Explain Q3"),
        ])
        |> ignore
        let v_book : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"book\"]")],
        )
        @bridge.put(v_book, "value", @bridge.get(v_agent.val, "workspace_id"))
        |> ignore
        @bridge.checked_call(v_book, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-template"),
          @bridge.value("Explain {{topic}} for {{audience}}"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Create specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Save specialist")]),
          "click",
          [],
        )
        |> ignore
        let v_original : @bridge.V = @bridge.checked_call(v_values, "get", [
          @bridge.checked_invoke(
            @bridge.get(bindings, "specialistStorageKeyFor"),
            [@bridge.value("task-form-library")],
          ),
        ])
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-input-topic"),
          @bridge.value("September"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-input-audience"),
          @bridge.value("founders"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Preview filled task"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("pre")],
            ),
            "some",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.call(@bridge.get(v_node, "textContent"), "includes", [
                  @bridge.value("Explain September for founders"),
                ])
              }),
            ],
          ),
        ])
        |> ignore
        let v_detached : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Prepare filled task in chat"),
        ])
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-input-topic"),
          @bridge.value("October"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("pre")],
            ),
            "some",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.call(@bridge.get(v_node, "textContent"), "includes", [
                  @bridge.value("Explain September for founders"),
                ])
              }),
            ],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare filled task in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.invoke(@bridge.global("setImmediate"), [v_resolve])
            }),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Preview filled task"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(v_detached, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Close")]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"task-input-topic\"]")],
            ),
            "value",
          ),
          @bridge.value("October"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare filled task in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.invoke(@bridge.global("setImmediate"), [v_resolve])
            }),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Explain October for founders"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(3)),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_mounted, "panel"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_values, "get", [
            @bridge.checked_invoke(
              @bridge.get(bindings, "specialistStorageKeyFor"),
              [@bridge.value("task-form-library")],
            ),
          ]),
          v_original,
        ])
        |> ignore
        ({
          v_mounted = @bridge.checked_invoke(
            @bridge.get(bindings, "mountSpecialistBuilder"),
            [v_options],
          )
          v_mounted
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Reusable analyst · revision 1"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"task-input-topic\"]")],
            ),
            "value",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Revise")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"task-template\"]")],
            ),
            "value",
          ),
          @bridge.value("Explain {{topic}} for {{audience}}"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "visible saved-creator variant copies composition and form, edits independently, tries, saves and reloads with exact lineage",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_click : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_records : Ref[@bridge.V] = Ref(@bridge.missing)
        let group_54471 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_54471, "doc")
        let v_app : @bridge.V = @bridge.get(group_54471, "app")
        let v_values : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        let v_dispatches : @bridge.V = @bridge.list([])
        let v_stages : @bridge.V = @bridge.checked_call(
          @bridge.list([@bridge.value("Researcher"), @bridge.value("Critic")]),
          "map",
          [
            @bridge.value((v_name : @bridge.V, v_i : @bridge.V) => {
              @bridge.object([
                ("contract", @bridge.value("moondesk.specialist-preset.v1")),
                ("id", v_name),
                ("revision", @bridge.add(v_i, @bridge.value(2))),
                ("name", v_name),
                (
                  "purpose",
                  @bridge.value("" + @bridge.text(v_name) + " purpose"),
                ),
                (
                  "example",
                  @bridge.value("" + @bridge.text(v_name) + " example"),
                ),
                (
                  "book",
                  @bridge.object([
                    ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
                    ("book_id", @bridge.get(v_agent.val, "book_id")),
                    ("version", @bridge.get(v_agent.val, "version")),
                    ("name", @bridge.get(v_agent.val, "name")),
                  ]),
                ),
                (
                  "capabilities",
                  @bridge.list([@bridge.value("Evidence-backed answers")]),
                ),
                (
                  "knowledge_paths",
                  @bridge.list([@bridge.value("raw/quarter.md")]),
                ),
              ])
            }),
          ],
        )
        let v_original : @bridge.V = {
          let object_54954 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_54954,
            @bridge.get(v_stages, @bridge.text(@bridge.value(0))),
          ])
          |> ignore
          @bridge.put(object_54954, "id", @bridge.value("composed-source"))
          |> ignore
          @bridge.put(object_54954, "name", @bridge.value("Reviewed creator"))
          |> ignore
          @bridge.put(object_54954, "revision", @bridge.value(5)) |> ignore
          @bridge.put(
            object_54954,
            "task_form",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
              ("template", @bridge.value("Review {{topic}}")),
            ]),
          )
          |> ignore
          @bridge.put(
            object_54954,
            "composition",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-composition.v1")),
              (
                "stages",
                @bridge.checked_call(v_stages, "map", [
                  @bridge.value((v_source : @bridge.V) => {
                    @bridge.object([
                      ("source", v_source),
                      (
                        "handoff",
                        @bridge.value(
                          "" +
                          @bridge.text(@bridge.get(v_source, "name")) +
                          " handoff",
                        ),
                      ),
                    ])
                  }),
                ]),
              ),
            ]),
          )
          |> ignore
          object_54954
        }
        let v_key : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "specialistStorageKeyFor"),
          [@bridge.value("variant-ui")],
        )
        @bridge.checked_call(v_values, "set", [
          v_key,
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              (
                "records",
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_stages]),
                    @bridge.list([v_original]),
                  ]),
                ),
              ),
            ]),
          ]),
        ])
        |> ignore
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
        let mut v_serial : @bridge.V = @bridge.value(0)
        let v_options : @bridge.V = @bridge.object([
          ("document", v_doc),
          ("scope", @bridge.value("variant-ui")),
          ("storage", v_storage),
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
                          (
                            "contract_id",
                            @bridge.value("moonsuite.agent-catalog.v1"),
                          ),
                          ("ok", @bridge.value(true)),
                          ("agents", @bridge.list([v_agent.val])),
                        ])
                      })
                    }),
                  ),
                ])
              })
            }),
          ),
          (
            "id",
            @bridge.value(() => {
              @bridge.add(
                @bridge.value("variant-ui-"),
                {
                  v_serial = @bridge.add(v_serial, @bridge.value(1))
                  v_serial
                },
              )
            }),
          ),
          (
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          ),
        ])
        let mut v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [v_options],
        )
        let v_button : @bridge.V = @bridge.value((v_label : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_item, "textContent"), v_label),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_item, "attrs"),
                          @bridge.text(@bridge.value("aria-label")),
                        ),
                        v_label,
                      ),
                    )
                  },
                )
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_label])
          |> ignore
          return v_node
        })
        v_click.val = @bridge.value((v_label : @bridge.V) => {
          @bridge.call(@bridge.invoke(v_button, [v_label]), "click", [])
        })
        let v_fill : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          let v_input : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_input, v_name])
          |> ignore
          @bridge.put(v_input, "value", v_value) |> ignore
          @bridge.call(v_input, "fire", [@bridge.value("input")]) |> ignore
          @bridge.missing
        })
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Reviewed creator · revision 5"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-input-topic"),
          @bridge.value("Transient source job"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Preview filled task"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Create variant of Reviewed creator"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "created",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "taskValues",
          ),
          @bridge.object([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Variant of Reviewed creator · saved revision 5"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Knowledge files remain live"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"task-template\"]")],
            ),
            "value",
          ),
          @bridge.value("Review {{topic}}"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-0\"]")],
            ),
            "value",
          ),
          @bridge.value("Researcher handoff"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("name"),
          @bridge.value("Investor report creator"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("purpose"),
          @bridge.value("Prepare an investor report"),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("handoff-0"),
          @bridge.value("Pass investor evidence"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Move stage 2 up")])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Close")]) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-1\"]")],
            ),
            "value",
          ),
          @bridge.value("Pass investor evidence"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Create specialist")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Investor report creator · revision 1"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Critic r3 → Researcher r2"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                @bridge.checked_call(v_values, "get", [v_key]),
              ]),
              "records",
            ),
            "length",
          ),
          @bridge.value(3),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Try in chat")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [
              @bridge.value("Create variant of Reviewed creator"),
            ]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "Variant source: Reviewed creator \\[composed-source\\] · saved revision 5",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(3)),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_binding, "knowledge_paths"),
          @bridge.list([@bridge.value("raw/quarter.md")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_mounted, "panel"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Save specialist")])
        |> ignore
        let v_saved_variant : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
          "created",
        )
        v_records.val = @bridge.get(
          @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.checked_call(v_values, "get", [v_key]),
          ]),
          "records",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.get(v_saved_variant, "id"),
          @bridge.get(v_original, "id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(v_records.val, "find", [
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
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Reviewed creator · revision 5"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Revise")]) |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("purpose"),
          @bridge.value("Source revision six"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Create revised specialist"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Save specialist")])
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Investor report creator · revision 1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("saved source is now revision 6"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "created",
              ),
              "variant",
            ),
            "source_revision",
          ),
          @bridge.value(5),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [@bridge.value("Close")]) |> ignore
        ({
          v_mounted = @bridge.checked_invoke(
            @bridge.get(bindings, "mountSpecialistBuilder"),
            [v_options],
          )
          v_mounted
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Investor report creator · revision 1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"task-input-topic\"]")],
            ),
            "value",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("task-input-topic"),
          @bridge.value("Q4"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Preview filled task"),
        ])
        |> ignore
        @bridge.checked_invoke(v_click.val, [
          @bridge.value("Prepare filled task in chat"),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(1))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Review Q4"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                @bridge.checked_call(v_values, "get", [v_key]),
              ]),
              "records",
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
      "detached variant controls cannot fork over a newer draft and failed naming retains copied inputs",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_name : Ref[@bridge.V] = Ref(@bridge.missing)
        let group_59373 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_59373, "doc")
        let v_record : @bridge.V = @bridge.object([
          ("contract", @bridge.value("moondesk.specialist-preset.v1")),
          ("id", @bridge.value("source")),
          ("revision", @bridge.value(1)),
          ("name", @bridge.value("<Source>")),
          ("purpose", @bridge.value("Source purpose")),
          ("example", @bridge.value("Source example")),
          (
            "book",
            @bridge.object([
              ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
              ("book_id", @bridge.get(v_agent.val, "book_id")),
              ("version", @bridge.get(v_agent.val, "version")),
              ("name", @bridge.get(v_agent.val, "name")),
            ]),
          ),
          ("capabilities", @bridge.list([])),
          ("knowledge_paths", @bridge.list([])),
        ])
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", @bridge.list([v_record])),
            ]),
          ],
        )
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("variant-ui")),
              (
                "storage",
                @bridge.object([
                  ("getItem", @bridge.value(() => { return v_raw })),
                ]),
              ),
              ("id", @bridge.value(() => @bridge.value("new-variant"))),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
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
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        let v_get : @bridge.V = @bridge.value((v_label : @bridge.V) => {
          @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_node, "textContent"), v_label),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_node, "attrs"),
                          @bridge.text(@bridge.value("aria-label")),
                        ),
                        v_label,
                      ),
                    )
                  },
                )
              }),
            ],
          )
        })
        let v_detached : @bridge.V = @bridge.checked_invoke(v_get, [
          @bridge.value("Create variant of <Source>"),
        ])
        @bridge.checked_call(
          @bridge.checked_invoke(v_get, [@bridge.value("New specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(v_detached, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "draft",
            ),
            "name",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_get, [
            @bridge.value("Create variant of <Source>"),
          ]),
          "click",
          [],
        )
        |> ignore
        v_name.val = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"name\"]")],
        )
        @bridge.put(v_name.val, "value", @bridge.value("<Source>")) |> ignore
        @bridge.checked_call(v_name.val, "fire", [@bridge.value("input")])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_get, [@bridge.value("Create specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("different name"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "editing",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"purpose\"]")],
            ),
            "value",
          ),
          @bridge.value("Source purpose"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("script")],
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "panel"), "fire", [
          @bridge.value("keydown"),
          @bridge.object([("key", @bridge.value("Escape"))]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "draft",
              ),
              "variant",
            ),
            "source_id",
          ),
          @bridge.value("source"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "old source Book, reference, capability and search controls cannot mutate the newly forked variant",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
        let group_61155 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_61155, "doc")
        let v_calls : @bridge.V = @bridge.list([])
        let v_record : @bridge.V = @bridge.object([
          ("contract", @bridge.value("moondesk.specialist-preset.v1")),
          ("id", @bridge.value("source")),
          ("revision", @bridge.value(1)),
          ("name", @bridge.value("Source")),
          ("purpose", @bridge.value("Source purpose")),
          ("example", @bridge.value("Source example")),
          (
            "book",
            @bridge.object([
              ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
              ("book_id", @bridge.get(v_agent.val, "book_id")),
              ("version", @bridge.get(v_agent.val, "version")),
              ("name", @bridge.get(v_agent.val, "name")),
            ]),
          ),
          (
            "capabilities",
            @bridge.list([@bridge.value("Evidence-backed answers")]),
          ),
          ("knowledge_paths", @bridge.list([@bridge.value("raw/quarter.md")])),
        ])
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", @bridge.list([v_record])),
            ]),
          ],
        )
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("variant-ui")),
              (
                "storage",
                @bridge.object([
                  ("getItem", @bridge.value(() => { return v_raw })),
                ]),
              ),
              (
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
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "reopen", [
          @bridge.value("source"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "revise", [])
        |> ignore
        let v_old_book : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"book\"]")],
        )
        let v_old_form : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("form")],
        )
        let v_old_choices : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelectorAll",
            [@bridge.value("input")],
          ),
          "filter",
          [
            @bridge.value((v_node : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_node, "type"),
                  @bridge.value("checkbox"),
                ),
              )
            }),
          ],
        )
        let v_old_query : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"knowledge-query\"]")],
        )
        @bridge.put(v_old_query, "value", @bridge.value("old query")) |> ignore
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "textContent"),
                    @bridge.value("Create variant of Source"),
                  ),
                )
              }),
            ],
          ),
          "click",
          [],
        )
        |> ignore
        v_draft.val = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "draft",
            ),
          ],
        )
        v_status.val = @bridge.get(
          @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
          "status",
        )
        for item_62559 in @bridge.entries(v_old_choices) {
          let v_choice : @bridge.V = item_62559
          @bridge.put(v_choice, "checked", @bridge.value(false)) |> ignore
          @bridge.checked_call(v_choice, "fire", [@bridge.value("change")])
          |> ignore
        }
        @bridge.put(v_old_book, "value", @bridge.value("")) |> ignore
        @bridge.checked_call(v_old_book, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.checked_call(v_old_form, "fire", [@bridge.value("submit")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "draft",
            ),
          ]),
          v_draft.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "status",
          ),
          v_status.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_calls, "length"),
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
      "mounted CSV workflow maps local spreadsheet columns, inspects errors, prepares exact composed row, and returns for another",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_map : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
        let group_63041 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_63041, "doc")
        let v_app : @bridge.V = @bridge.get(group_63041, "app")
        let v_values : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        let v_dispatches : @bridge.V = @bridge.list([])
        let v_stages : @bridge.V = @bridge.checked_call(
          @bridge.list([@bridge.value("Researcher"), @bridge.value("Critic")]),
          "map",
          [
            @bridge.value((v_name : @bridge.V, v_index : @bridge.V) => {
              @bridge.object([
                ("contract", @bridge.value("moondesk.specialist-preset.v1")),
                ("id", v_name),
                ("revision", @bridge.add(v_index, @bridge.value(2))),
                ("name", v_name),
                ("purpose", @bridge.add(v_name, @bridge.value(" purpose"))),
                ("example", @bridge.add(v_name, @bridge.value(" example"))),
                (
                  "book",
                  @bridge.object([
                    ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
                    ("book_id", @bridge.get(v_agent.val, "book_id")),
                    ("name", @bridge.get(v_agent.val, "name")),
                    ("version", @bridge.get(v_agent.val, "version")),
                  ]),
                ),
                (
                  "capabilities",
                  @bridge.list([@bridge.value("Evidence-backed answers")]),
                ),
                (
                  "knowledge_paths",
                  @bridge.list([@bridge.value("raw/quarter.md")]),
                ),
              ])
            }),
          ],
        )
        let v_creator : @bridge.V = {
          let object_63531 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_63531,
            @bridge.get(v_stages, @bridge.text(@bridge.value(0))),
          ])
          |> ignore
          @bridge.put(object_63531, "id", @bridge.value("csv-creator"))
          |> ignore
          @bridge.put(object_63531, "name", @bridge.value("CSV review creator"))
          |> ignore
          @bridge.put(object_63531, "revision", @bridge.value(5)) |> ignore
          @bridge.put(
            object_63531,
            "task_form",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
              ("template", @bridge.value("Review {{topic}} for {{audience}}")),
            ]),
          )
          |> ignore
          @bridge.put(
            object_63531,
            "composition",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-composition.v1")),
              (
                "stages",
                @bridge.checked_call(v_stages, "map", [
                  @bridge.value((v_source : @bridge.V) => {
                    @bridge.object([
                      ("source", v_source),
                      (
                        "handoff",
                        @bridge.add(
                          @bridge.get(v_source, "name"),
                          @bridge.value(" handoff"),
                        ),
                      ),
                    ])
                  }),
                ]),
              ),
            ]),
          )
          |> ignore
          object_63531
        }
        let v_key : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "specialistStorageKeyFor"),
          [@bridge.value("csv-ui")],
        )
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              (
                "records",
                @bridge.list(
                  @bridge.spread([
                    @bridge.list([v_creator]),
                    @bridge.call(@bridge.global("Array"), "from", [v_stages]),
                  ]),
                ),
              ),
            ]),
          ],
        )
        @bridge.checked_call(v_values, "set", [v_key, v_raw]) |> ignore
        let mut v_serial : @bridge.V = @bridge.value(0)
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("csv-ui")),
              (
                "storage",
                @bridge.object([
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
                ]),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
                              ("agents", @bridge.list([v_agent.val])),
                            ])
                          })
                        }),
                      ),
                    ])
                  })
                }),
              ),
              (
                "id",
                @bridge.value(() => {
                  @bridge.value(
                    "csv-ui-" +
                    @bridge.text(
                      {
                        v_serial = @bridge.add(v_serial, @bridge.value(1))
                        v_serial
                      },
                    ) +
                    "",
                  )
                }),
              ),
              (
                "dispatch",
                @bridge.variadic(
                  @bridge.value((v_args : @bridge.V) => {
                    @bridge.call(v_dispatches, "push", [v_args])
                  }),
                ),
              ),
            ]),
          ],
        )
        let v_button : @bridge.V = @bridge.value((v_label : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_item, "textContent"), v_label),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_item, "attrs"),
                          @bridge.text(@bridge.value("aria-label")),
                        ),
                        v_label,
                      ),
                    )
                  },
                )
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_label])
          |> ignore
          return v_node
        })
        v_map.val = @bridge.value((v_key : @bridge.V, v_column : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"csv-map-" + @bridge.text(v_key) + "\"]")],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_key])
          |> ignore
          @bridge.put(v_node, "value", v_column) |> ignore
          @bridge.call(v_node, "fire", [@bridge.value("change")]) |> ignore
          @bridge.missing
        })
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("CSV review creator · revision 5"),
          ]),
          "click",
          [],
        )
        |> ignore
        let v_input : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"task-csv-file\"]")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_input, "type"),
          @bridge.value("file"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_input, "accept"),
          @bridge.value(".csv,text/csv"),
        ])
        |> ignore
        v_source.val = @bridge.value(
          "Reader,Subject\nFounder,\"001.50, quoted\"\n,\nAnalyst,<img src=x onerror=alert(1)>",
        )
        @bridge.put(
          v_input,
          "files",
          @bridge.list([
            @bridge.object([
              ("name", @bridge.value("<script>tasks.csv")),
              ("size", @bridge.get(v_source.val, "length")),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.checked_construct(
                          @bridge.global("TextEncoder"),
                          [],
                        ),
                        "encode",
                        [v_source.val],
                      ),
                      "buffer",
                    )
                  })
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_input, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("3 task rows"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Map topic"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_invoke(v_map.val, [
          @bridge.value("topic"),
          @bridge.value("1"),
        ])
        |> ignore
        @bridge.checked_invoke(v_map.val, [
          @bridge.value("audience"),
          @bridge.value("0"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("2 of 3 rows ready"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("CSV row 3 · Needs correction"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 3")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("img")],
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("script")],
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 2")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Exact brief for CSV row 2"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_exact : @bridge.V = @bridge.get(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("pre")],
            ),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "className"),
                    @bridge.value("specialist-csv-preview"),
                  ),
                )
              }),
            ],
          ),
          "textContent",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_exact,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Review 001.50, quoted for Founder"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_exact,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 2: Critic"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare selected CSV task in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          v_exact,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 4")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        let mut v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(3)),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
              (
                "message",
                @bridge.value("Send or clear your current chat draft first."),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("current chat draft"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.get(v_mounted, "panel"),
                "querySelectorAll",
                [@bridge.value("pre")],
              ),
              "find",
              [
                @bridge.value((v_node : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_node, "className"),
                      @bridge.value("specialist-csv-preview"),
                    ),
                  )
                }),
              ],
            ),
            "textContent",
          ),
          v_exact,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare selected CSV task in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        ({
          v_binding = @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.get(
              @bridge.get(v_dispatches, @bridge.text(@bridge.value(1))),
              @bridge.text(@bridge.value(3)),
            ),
          ])
          v_binding
        })
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_mounted, "panel"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Select CSV row 4")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Prepare selected CSV task in chat"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(3),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(2))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Review <img src=x onerror=alert\\(1\\)> for Analyst"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_values, "get", [v_key]),
          v_raw,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "detached CSV mapping, row, prepare and file controls cannot affect newer render or creator",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_67510 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_67510, "doc")
        let v_dispatches : @bridge.V = @bridge.list([])
        let v_saved : @bridge.V = @bridge.object([
          ("contract", @bridge.value("moondesk.specialist-preset.v1")),
          ("id", @bridge.value("csv-source")),
          ("revision", @bridge.value(1)),
          ("name", @bridge.value("CSV source")),
          ("purpose", @bridge.value("Review")),
          ("example", @bridge.value("Review example")),
          (
            "book",
            @bridge.object([
              ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
              ("book_id", @bridge.get(v_agent.val, "book_id")),
              ("version", @bridge.get(v_agent.val, "version")),
              ("name", @bridge.get(v_agent.val, "name")),
            ]),
          ),
          ("capabilities", @bridge.list([])),
          ("knowledge_paths", @bridge.list([])),
          (
            "task_form",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
              ("template", @bridge.value("Review {{topic}}")),
            ]),
          ),
        ])
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", @bridge.list([v_saved])),
            ]),
          ],
        )
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("csv-stale")),
              (
                "storage",
                @bridge.object([
                  ("getItem", @bridge.value(() => { return v_raw })),
                ]),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
                              ("agents", @bridge.list([v_agent.val])),
                            ])
                          })
                        }),
                      ),
                    ])
                  })
                }),
              ),
              (
                "dispatch",
                @bridge.variadic(
                  @bridge.value((v_args : @bridge.V) => {
                    @bridge.call(v_dispatches, "push", [v_args])
                  }),
                ),
              ),
            ]),
          ],
        )
        let v_button : @bridge.V = @bridge.value((v_label : @bridge.V) => {
          @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_node, "textContent"), v_label),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_node, "attrs"),
                          @bridge.text(@bridge.value("aria-label")),
                        ),
                        v_label,
                      ),
                    )
                  },
                )
              }),
            ],
          )
        })
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("CSV source · revision 1"),
          ]),
          "click",
          [],
        )
        |> ignore
        let mut v_file : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"task-csv-file\"]")],
        )
        @bridge.put(
          v_file,
          "files",
          @bridge.list([
            @bridge.object([
              ("name", @bridge.value("tasks.csv")),
              ("size", @bridge.value(7)),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.checked_construct(
                          @bridge.global("TextEncoder"),
                          [],
                        ),
                        "encode",
                        [@bridge.value("a,b\nX,Y")],
                      ),
                      "buffer",
                    )
                  })
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_file, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        let v_old_map : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"csv-map-topic\"]")],
        )
        @bridge.put(v_old_map, "value", @bridge.value("0")) |> ignore
        @bridge.checked_call(v_old_map, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Inspect CSV tasks")]),
          "click",
          [],
        )
        |> ignore
        let v_old_row : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Select CSV row 2"),
        ])
        @bridge.checked_call(v_old_row, "click", []) |> ignore
        let v_old_prepare : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Prepare selected CSV task in chat"),
        ])
        let v_map : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"csv-map-topic\"]")],
        )
        @bridge.put(v_map, "value", @bridge.value("1")) |> ignore
        @bridge.checked_call(v_map, "fire", [@bridge.value("change")]) |> ignore
        @bridge.put(v_old_map, "value", @bridge.value("0")) |> ignore
        @bridge.checked_call(v_old_map, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.checked_call(v_old_row, "click", []) |> ignore
        @bridge.checked_call(v_old_prepare, "click", []) |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "csv",
              ),
              "mapping",
            ),
            "topic",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "selected",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(0),
        ])
        |> ignore
        ({
          v_file = @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"task-csv-file\"]")],
          )
          v_file
        })
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("New specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(v_file, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "csv",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "draft",
            ),
            "name",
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
      "mounted Escape cancels a late file read and reopening retains the earlier batch",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_69783 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_69783, "doc")
        let v_app : @bridge.V = @bridge.get(group_69783, "app")
        let v_saved : @bridge.V = @bridge.object([
          ("contract", @bridge.value("moondesk.specialist-preset.v1")),
          ("id", @bridge.value("csv-source")),
          ("revision", @bridge.value(1)),
          ("name", @bridge.value("CSV source")),
          ("purpose", @bridge.value("Review")),
          ("example", @bridge.value("Review example")),
          (
            "book",
            @bridge.object([
              ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
              ("book_id", @bridge.get(v_agent.val, "book_id")),
              ("version", @bridge.get(v_agent.val, "version")),
              ("name", @bridge.get(v_agent.val, "name")),
            ]),
          ),
          ("capabilities", @bridge.list([])),
          ("knowledge_paths", @bridge.list([])),
          (
            "task_form",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
              ("template", @bridge.value("Review {{topic}}")),
            ]),
          ),
        ])
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("csv-close")),
              (
                "storage",
                @bridge.object([
                  (
                    "getItem",
                    @bridge.value(() => {
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.object([
                          (
                            "contract",
                            @bridge.value("moondesk.specialist-library.v1"),
                          ),
                          ("records", @bridge.list([v_saved])),
                        ]),
                      ])
                    }),
                  ),
                ]),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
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
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "textContent"),
                    @bridge.value("CSV source · revision 1"),
                  ),
                )
              }),
            ],
          ),
          "click",
          [],
        )
        |> ignore
        let mut v_input : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"task-csv-file\"]")],
        )
        @bridge.put(
          v_input,
          "files",
          @bridge.list([
            @bridge.object([
              ("name", @bridge.value("first.csv")),
              ("size", @bridge.value(3)),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.checked_construct(
                          @bridge.global("TextEncoder"),
                          [],
                        ),
                        "encode",
                        [@bridge.value("a\nX")],
                      ),
                      "buffer",
                    )
                  })
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_input, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        let mut v_resolve : @bridge.V = @bridge.missing
        ({
          v_input = @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"task-csv-file\"]")],
          )
          v_input
        })
        |> ignore
        @bridge.put(
          v_input,
          "files",
          @bridge.list([
            @bridge.object([
              ("name", @bridge.value("later.csv")),
              ("size", @bridge.value(3)),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.construct(@bridge.global("Promise"), [
                    @bridge.value((v_yes : @bridge.V) => {
                      ({
                        v_resolve = @bridge.value((v_text : @bridge.V) => {
                          @bridge.invoke(v_yes, [
                            @bridge.get(
                              @bridge.call(
                                @bridge.construct(
                                  @bridge.global("TextEncoder"),
                                  [],
                                ),
                                "encode",
                                [v_text],
                              ),
                              "buffer",
                            ),
                          ])
                        })
                        v_resolve
                      })
                      |> ignore
                      @bridge.missing
                    }),
                  ])
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_input, "fire", [@bridge.value("change")])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "panel"), "fire", [
          @bridge.value("keydown"),
          @bridge.object([("key", @bridge.value("Escape"))]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_invoke(v_resolve, [@bridge.value("a\nY")]) |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "csv",
            ),
            "name",
          ),
          @bridge.value("first.csv"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("first.csv"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "textContent"),
                    @bridge.value("Clear CSV tasks"),
                  ),
                )
              }),
            ],
          ),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "csv",
          ),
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
      "visible creator export/import reviews a portable composition, binds installed identity and uses ordinary Create/Try/Save",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_71743 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_71743, "doc")
        let v_app : @bridge.V = @bridge.get(group_71743, "app")
        let v_values : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        let v_downloads : @bridge.V = @bridge.list([])
        let v_dispatches : @bridge.V = @bridge.list([])
        let v_stages : @bridge.V = @bridge.checked_call(
          @bridge.list([@bridge.value("Analyst"), @bridge.value("Reviewer")]),
          "map",
          [
            @bridge.value((v_name : @bridge.V) => {
              @bridge.object([
                ("contract", @bridge.value("moondesk.specialist-preset.v1")),
                ("id", v_name),
                ("revision", @bridge.value(3)),
                ("name", v_name),
                (
                  "purpose",
                  @bridge.value("" + @bridge.text(v_name) + " evidence"),
                ),
                (
                  "example",
                  @bridge.value("" + @bridge.text(v_name) + " example"),
                ),
                (
                  "book",
                  @bridge.object([
                    ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
                    ("book_id", @bridge.get(v_agent.val, "book_id")),
                    ("name", @bridge.get(v_agent.val, "name")),
                    ("version", @bridge.get(v_agent.val, "version")),
                  ]),
                ),
                (
                  "capabilities",
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.get(v_agent.val, "capabilities"),
                      ]),
                    ]),
                  ),
                ),
                (
                  "knowledge_paths",
                  @bridge.list([@bridge.value("raw/quarter.md")]),
                ),
              ])
            }),
          ],
        )
        let v_creator : @bridge.V = {
          let object_72228 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_72228,
            @bridge.get(v_stages, @bridge.text(@bridge.value(0))),
          ])
          |> ignore
          @bridge.put(object_72228, "id", @bridge.value("portable-original"))
          |> ignore
          @bridge.put(object_72228, "name", @bridge.value("Portable reviewer"))
          |> ignore
          @bridge.put(object_72228, "revision", @bridge.value(7)) |> ignore
          @bridge.put(
            object_72228,
            "task_form",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
              ("template", @bridge.value("Review {{topic}}")),
            ]),
          )
          |> ignore
          @bridge.put(
            object_72228,
            "composition",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-composition.v1")),
              (
                "stages",
                @bridge.checked_call(v_stages, "map", [
                  @bridge.value((v_source : @bridge.V) => {
                    @bridge.object([
                      ("source", v_source),
                      (
                        "handoff",
                        @bridge.value(
                          "" +
                          @bridge.text(@bridge.get(v_source, "name")) +
                          " output",
                        ),
                      ),
                    ])
                  }),
                ]),
              ),
            ]),
          )
          |> ignore
          object_72228
        }
        let v_key : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "specialistStorageKeyFor"),
          [@bridge.value("portable-origin")],
        )
        let v_target_key : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "specialistStorageKeyFor"),
          [@bridge.value("portable-destination")],
        )
        @bridge.checked_call(v_values, "set", [
          v_key,
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", @bridge.list([v_creator])),
            ]),
          ]),
        ])
        |> ignore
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
        let v_local_agent : @bridge.V = {
          let object_72904 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_72904,
            v_agent.val,
          ])
          |> ignore
          @bridge.put(
            object_72904,
            "workspace_id",
            @bridge.value("new-installation"),
          )
          |> ignore
          @bridge.put(
            object_72904,
            "name",
            @bridge.value("Local installed Book"),
          )
          |> ignore
          object_72904
        }
        let mut v_serial : @bridge.V = @bridge.value(0)
        let mut v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("portable-origin")),
              ("storage", v_storage),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
                              ("agents", @bridge.list([v_agent.val])),
                            ])
                          })
                        }),
                      ),
                    ])
                  })
                }),
              ),
              (
                "download",
                @bridge.value((v_packet : @bridge.V) => {
                  @bridge.call(v_downloads, "push", [v_packet])
                }),
              ),
            ]),
          ],
        )
        let v_button : @bridge.V = @bridge.value((v_label : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_item, "textContent"), v_label),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_item, "attrs"),
                          @bridge.text(@bridge.value("aria-label")),
                        ),
                        v_label,
                      ),
                    )
                  },
                )
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_label])
          |> ignore
          return v_node
        })
        let v_fill : @bridge.V = @bridge.value((
          v_name : @bridge.V,
          v_value : @bridge.V,
        ) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_name])
          |> ignore
          @bridge.put(v_node, "value", v_value) |> ignore
          @bridge.call(v_node, "fire", [@bridge.value("input")]) |> ignore
          @bridge.missing
        })
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Export Portable reviewer"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_downloads, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                @bridge.get(
                  @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
                  "content",
                ),
              ]),
              "creator",
            ),
            "revision",
          ),
          @bridge.value(7),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Local download requested"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Close")]),
          "click",
          [],
        )
        |> ignore
        let v_options : @bridge.V = @bridge.object([
          ("document", v_doc),
          ("scope", @bridge.value("portable-destination")),
          ("storage", v_storage),
          (
            "id",
            @bridge.value(() => {
              @bridge.add(
                @bridge.value("imported-ui-"),
                {
                  v_serial = @bridge.add(v_serial, @bridge.value(1))
                  v_serial
                },
              )
            }),
          ),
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
                          (
                            "contract_id",
                            @bridge.value("moonsuite.agent-catalog.v1"),
                          ),
                          ("ok", @bridge.value(true)),
                          ("agents", @bridge.list([v_local_agent])),
                        ])
                      })
                    }),
                  ),
                ])
              })
            }),
          ),
          (
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          ),
        ])
        ({
          v_mounted = @bridge.checked_invoke(
            @bridge.get(bindings, "mountSpecialistBuilder"),
            [v_options],
          )
          v_mounted
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_invoke(v_fill, [
          @bridge.value("purpose"),
          @bridge.value("Keep unfinished work"),
        ])
        |> ignore
        let v_choose_file : @bridge.V = @bridge.value(() => {
          let v_input : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"creator-import-file\"]")],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_input, "type"),
            @bridge.value("file"),
          ])
          |> ignore
          let v_bytes : @bridge.V = @bridge.call(
            @bridge.construct(@bridge.global("TextEncoder"), []),
            "encode",
            [
              @bridge.get(
                @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
                "content",
              ),
            ],
          )
          @bridge.put(
            v_input,
            "files",
            @bridge.list([
              @bridge.object([
                (
                  "name",
                  @bridge.get(
                    @bridge.get(v_downloads, @bridge.text(@bridge.value(0))),
                    "filename",
                  ),
                ),
                ("size", @bridge.get(v_bytes, "length")),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => @bridge.get(v_bytes, "buffer"))
                  }),
                ),
              ]),
            ]),
          )
          |> ignore
          @bridge.call(v_input, "fire", [@bridge.value("change")]) |> ignore
          @bridge.missing
        })
        @bridge.checked_invoke(v_choose_file, []) |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [
              @bridge.value("Use imported definition"),
            ]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("source revision 7"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("original workspace is not adopted"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_values, "has", [v_target_key]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Cancel creator import"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"purpose\"]")],
            ),
            "value",
          ),
          @bridge.value("Keep unfinished work"),
        ])
        |> ignore
        @bridge.checked_invoke(v_choose_file, []) |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        let v_choice : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"creator-import-book\"]")],
        )
        @bridge.put(v_choice, "value", @bridge.value("new-installation"))
        |> ignore
        @bridge.checked_call(v_choice, "fire", [@bridge.value("change")])
        |> ignore
        let v_detached : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Use imported definition"),
        ])
        @bridge.checked_call(v_detached, "click", []) |> ignore
        @bridge.checked_call(v_detached, "click", []) |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"purpose\"]")],
            ),
            "value",
          ),
          @bridge.get(v_creator, "purpose"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"task-template\"]")],
            ),
            "value",
          ),
          @bridge.value("Review {{topic}}"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-0\"]")],
            ),
            "value",
          ),
          @bridge.value("Analyst output"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
                "draft",
              ),
              "book",
            ),
            "workspace_id",
          ),
          @bridge.value("new-installation"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
            "created",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_values, "has", [v_target_key]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Create specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Portable reviewer · revision 1"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Try in chat")]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.value("new-installation"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Analyst output"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(3)),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_binding, "library_scope"),
          @bridge.value("portable-destination"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
              (
                "message",
                @bridge.value("Finish the existing Code draft first."),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("existing Code draft"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Save specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                @bridge.checked_call(v_values, "get", [v_target_key]),
              ]),
              "records",
            ),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.checked_call(v_values, "get", [v_key]),
            ]),
            "records",
          ),
          @bridge.list([v_creator]),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Close")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
          @bridge.value(false),
        ])
        |> ignore
        ({
          v_mounted = @bridge.checked_invoke(
            @bridge.get(bindings, "mountSpecialistBuilder"),
            [v_options],
          )
          v_mounted
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Portable reviewer · revision 1"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "Imported from Portable reviewer · original revision 7",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelector",
              [@bridge.value("[name=\"task-input-topic\"]")],
            ),
            "value",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "panel"), "fire", [
          @bridge.value("keydown"),
          @bridge.object([("key", @bridge.value("Escape"))]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_mounted, "panel"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_app, "inert"),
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
      "visible import Cancel and Escape invalidate pending reads and stale import controls",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_77239 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_77239, "doc")
        let v_app : @bridge.V = @bridge.get(group_77239, "app")
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("portable-cancel")),
              (
                "storage",
                @bridge.object([
                  ("getItem", @bridge.value(() => @bridge.null_value)),
                ]),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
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
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        let v_purpose : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "panel"),
          "querySelector",
          [@bridge.value("[name=\"purpose\"]")],
        )
        @bridge.put(v_purpose, "value", @bridge.value("Keep this")) |> ignore
        @bridge.checked_call(v_purpose, "fire", [@bridge.value("input")])
        |> ignore
        for
          item_77678 in @bridge.entries(
            @bridge.list([@bridge.value(false), @bridge.value(true)]),
          ) {
          let v_close : @bridge.V = item_77678
          let mut v_release : @bridge.V = @bridge.missing
          let v_input : @bridge.V = @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"creator-import-file\"]")],
          )
          @bridge.put(
            v_input,
            "files",
            @bridge.list([
              @bridge.object([
                ("size", @bridge.value(1)),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.construct(@bridge.global("Promise"), [
                      @bridge.value((v_resolve : @bridge.V) => {
                        ({
                          v_release = v_resolve
                          v_release
                        })
                        |> ignore
                        @bridge.missing
                      }),
                    ])
                  }),
                ),
              ]),
            ]),
          )
          |> ignore
          @bridge.checked_call(v_input, "fire", [@bridge.value("change")])
          |> ignore
          let v_stale_cancel : @bridge.V = @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(v_mounted, "panel"),
              "querySelectorAll",
              [@bridge.value("button")],
            ),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "textContent"),
                    @bridge.value("Cancel creator import"),
                  ),
                )
              }),
            ],
          )
          if @bridge.truth(v_close) {
            @bridge.checked_call(@bridge.get(v_mounted, "panel"), "fire", [
              @bridge.value("keydown"),
              @bridge.object([("key", @bridge.value("Escape"))]),
            ])
            |> ignore
          } else {
            @bridge.checked_call(v_stale_cancel, "click", []) |> ignore
          }
          @bridge.checked_invoke(v_release, [
            @bridge.get(
              @bridge.checked_call(
                @bridge.checked_construct(@bridge.global("TextEncoder"), []),
                "encode",
                [@bridge.value("{}")],
              ),
              "buffer",
            ),
          ])
          |> ignore
          @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
          if @bridge.truth(v_close) {
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_mounted, "panel"),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_app, "inert"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.get(v_mounted, "controller"),
                "open",
                [],
              ),
            )
            |> ignore
          }
          @bridge.checked_call(v_stale_cancel, "click", []) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "portableImport",
            ),
            @bridge.null_value,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "importLoading",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(
                @bridge.get(v_mounted, "panel"),
                "querySelector",
                [@bridge.value("[name=\"purpose\"]")],
              ),
              "value",
            ),
            @bridge.value("Keep this"),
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
      "visible task-only files reach exact normal-chat brief, cancel late reads, recover after Close and never enter saved creator",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_78724 : @bridge.V = @bridge.checked_invoke(
          v_browser_adapter.val,
          [],
        )
        let v_doc : @bridge.V = @bridge.get(group_78724, "doc")
        let v_dispatches : @bridge.V = @bridge.list([])
        let v_values : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        let v_record : @bridge.V = @bridge.object([
          ("contract", @bridge.value("moondesk.specialist-preset.v1")),
          ("id", @bridge.value("writer")),
          ("revision", @bridge.value(1)),
          ("name", @bridge.value("Writer")),
          ("purpose", @bridge.value("Explain supplied evidence")),
          ("example", @bridge.value("Explain Q4")),
          (
            "book",
            @bridge.object([
              ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
              ("book_id", @bridge.get(v_agent.val, "book_id")),
              ("name", @bridge.get(v_agent.val, "name")),
              ("version", @bridge.get(v_agent.val, "version")),
            ]),
          ),
          ("capabilities", @bridge.list([])),
          ("knowledge_paths", @bridge.list([])),
        ])
        let v_key : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "specialistStorageKeyFor"),
          [@bridge.value("file-controls")],
        )
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", @bridge.list([v_record])),
            ]),
          ],
        )
        @bridge.checked_call(v_values, "set", [v_key, v_raw]) |> ignore
        let v_mounted : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "mountSpecialistBuilder"),
          [
            @bridge.object([
              ("document", v_doc),
              ("scope", @bridge.value("file-controls")),
              (
                "storage",
                @bridge.object([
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
                ]),
              ),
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
                              (
                                "contract_id",
                                @bridge.value("moonsuite.agent-catalog.v1"),
                              ),
                              ("ok", @bridge.value(true)),
                              ("agents", @bridge.list([v_agent.val])),
                            ])
                          })
                        }),
                      ),
                    ])
                  })
                }),
              ),
              ("id", @bridge.value(() => @bridge.value("request-file"))),
              (
                "dispatch",
                @bridge.variadic(
                  @bridge.value((v_args : @bridge.V) => {
                    @bridge.call(v_dispatches, "push", [v_args])
                  }),
                ),
              ),
            ]),
          ],
        )
        let v_button : @bridge.V = @bridge.value((v_label : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.call(@bridge.get(v_mounted, "panel"), "querySelectorAll", [
              @bridge.value("button"),
            ]),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_item, "textContent"), v_label),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_item, "attrs"),
                          @bridge.text(@bridge.value("aria-label")),
                        ),
                        v_label,
                      ),
                    )
                  },
                )
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_node, v_label])
          |> ignore
          return v_node
        })
        let v_pick : @bridge.V = @bridge.value((v_input : @bridge.V) => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("[name=\"task-text-file\"]")],
          )
          @bridge.put(v_node, "files", @bridge.list([v_input])) |> ignore
          @bridge.call(v_node, "fire", [@bridge.value("change")]) |> ignore
          @bridge.missing
        })
        let v_file : @bridge.V = @bridge.value((v_content : @bridge.V) => {
          @bridge.object([
            ("name", @bridge.value("quarter.md")),
            (
              "size",
              @bridge.get(
                @bridge.call(
                  @bridge.construct(@bridge.global("TextEncoder"), []),
                  "encode",
                  [v_content],
                ),
                "length",
              ),
            ),
            (
              "arrayBuffer",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_construct(@bridge.global("TextEncoder"), []),
                      "encode",
                      [v_content],
                    ),
                    "buffer",
                  )
                })
              }),
            ),
          ])
        })
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [
            @bridge.value("Writer · revision 1"),
          ]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_pick, [
          @bridge.checked_invoke(v_file, [
            @bridge.value("<img src=x onerror=alert(1)>\nExact 001.20"),
          ]),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Exact 001.20"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(v_mounted, "panel"),
            "querySelector",
            [@bridge.value("img")],
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Close")]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("quarter.md"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_detached_remove : @bridge.V = @bridge.checked_invoke(v_button, [
          @bridge.value("Remove task file quarter.md"),
        ])
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Clear task files")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_pick, [
          @bridge.checked_invoke(v_file, [@bridge.value("New snapshot")]),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(v_detached_remove, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "taskFiles",
            ),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Save specialist")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_values, "get", [v_key]),
          v_raw,
        ])
        |> ignore
        let mut v_resolve : @bridge.V = @bridge.missing
        @bridge.checked_invoke(v_pick, [
          {
            let object_80862 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_80862,
              @bridge.checked_invoke(v_file, [@bridge.value("late")]),
            ])
            |> ignore
            @bridge.put(object_80862, "name", @bridge.value("late.txt"))
            |> ignore
            @bridge.put(
              object_80862,
              "arrayBuffer",
              @bridge.value(() => {
                @bridge.construct(@bridge.global("Promise"), [
                  @bridge.value((v_yes : @bridge.V) => {
                    ({
                      v_resolve = v_yes
                      v_resolve
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ])
              }),
            )
            |> ignore
            object_80862
          },
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_invoke(v_button, [@bridge.value("Try in chat")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Clear task files")]),
          "click",
          [],
        )
        |> ignore
        @bridge.checked_invoke(v_resolve, [
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_construct(@bridge.global("TextEncoder"), []),
              "encode",
              [@bridge.value("late")],
            ),
            "buffer",
          ),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "taskFiles",
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_invoke(v_pick, [
          @bridge.checked_invoke(v_file, [@bridge.value("Approved snapshot")]),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        let v_preview : @bridge.V = @bridge.checked_call(
          @bridge.get(v_mounted, "controller"),
          "taskBrief",
          [
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "created",
            ),
          ],
        )
        @bridge.checked_call(
          @bridge.checked_invoke(v_button, [@bridge.value("Try in chat")]),
          "click",
          [],
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          v_preview,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Approved snapshot"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "controller"), "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([("request_id", @bridge.value("request-file"))]),
          ]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_mounted, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_mounted, "controller"), "state"),
              "taskFiles",
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(v_mounted, "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Approved snapshot"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_mounted, "panel"), "fire", [
          @bridge.value("keydown"),
          @bridge.object([("key", @bridge.value("Escape"))]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_mounted, "panel"),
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
      "visible stage comparison replaces the selected saved revision without dropping output handoff, then saves and prepares it",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(
          v_stage_replacement_dom_harness.val,
          [],
        )
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "mounted"), "controller"),
            "open",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(v_h, "click", [
          @bridge.value("Report creator · revision 1"),
        ])
        |> ignore
        @bridge.checked_call(v_h, "click", [@bridge.value("Revise")]) |> ignore
        let v_saved : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "values"),
          "get",
          [@bridge.get(v_h, "key")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("This library also has New researcher · revision 3"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_select : @bridge.V = @bridge.checked_call(
          @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          "querySelector",
          [@bridge.value("[name=\"stage-replacement-0\"]")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(@bridge.get(v_select, "children"), "find", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "value"),
                    @bridge.value("Critic"),
                  ),
                )
              }),
            ]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(@bridge.get(v_select, "children"), "find", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "value"),
                    @bridge.value("Incompatible"),
                  ),
                )
              }),
            ]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(v_h, "choose", [
          @bridge.value(0),
          @bridge.value("Researcher"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Current stage snapshot"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Proposed saved snapshot"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Researcher \\[Researcher\\] · revision 1"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("New researcher \\[Researcher\\] · revision 3"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Research with counterevidence"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("wiki\\/new-method.md"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
            "querySelector",
            [@bridge.value("img")],
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "values"), "get", [
            @bridge.get(v_h, "key"),
          ]),
          v_saved,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        let v_cancelled : @bridge.V = @bridge.checked_call(v_h, "button", [
          @bridge.value("Apply stage replacement"),
        ])
        @bridge.checked_call(v_h, "click", [
          @bridge.value("Cancel stage replacement"),
        ])
        |> ignore
        @bridge.checked_call(v_cancelled, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_h, "mounted"), "controller"),
                        "state",
                      ),
                      "draft",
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
        @bridge.checked_call(v_h, "choose", [
          @bridge.value(0),
          @bridge.value("Researcher"),
        ])
        |> ignore
        let v_apply : @bridge.V = @bridge.checked_call(v_h, "button", [
          @bridge.value("Apply stage replacement"),
        ])
        @bridge.checked_call(v_apply, "click", []) |> ignore
        @bridge.checked_call(v_apply, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_h, "mounted"), "controller"),
                        "state",
                      ),
                      "draft",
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-0\"]")],
            ),
            "value",
          ),
          @bridge.value("Pass cited findings to the critic."),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-1\"]")],
            ),
            "value",
          ),
          @bridge.value("Produce the final report."),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "values"), "get", [
            @bridge.get(v_h, "key"),
          ]),
          v_saved,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "mounted"), "controller"),
                "state",
              ),
              "created",
            ),
            "revision",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(v_h, "click", [
          @bridge.value("Create revised specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("New researcher r3 → Critic r1"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_h, "click", [@bridge.value("Save specialist")])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_h, "reload", [])) |> ignore
        @bridge.checked_call(v_h, "click", [
          @bridge.value("Report creator · revision 2"),
        ])
        |> ignore
        @bridge.checked_call(v_h, "click", [@bridge.value("Try in chat")])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_settle.val, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(1),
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
            @bridge.value("Stage 1: New researcher"),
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
            @bridge.value("Stage 2: Critic"),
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
            @bridge.value("Pass cited findings to the critic"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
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
            "knowledge_paths",
          ),
          @bridge.list([
            @bridge.value("wiki/new-method.md"),
            @bridge.value("raw/shared.md"),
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
      "visible stage comparison handles changed handoff, detached controls, reorder and Escape without overwriting work",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(
          v_stage_replacement_dom_harness.val,
          [],
        )
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "mounted"), "controller"),
            "open",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(v_h, "click", [
          @bridge.value("Report creator · revision 1"),
        ])
        |> ignore
        @bridge.checked_call(v_h, "click", [@bridge.value("Revise")]) |> ignore
        @bridge.checked_call(v_h, "choose", [
          @bridge.value(0),
          @bridge.value("Researcher"),
        ])
        |> ignore
        @bridge.checked_call(v_h, "input", [
          @bridge.value("handoff-0"),
          @bridge.value("Deliver a changed intermediate output."),
        ])
        |> ignore
        @bridge.checked_call(v_h, "click", [
          @bridge.value("Apply stage replacement"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(v_visible_text.val, [
            @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("draft changed after the comparison"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-0\"]")],
            ),
            "value",
          ),
          @bridge.value("Deliver a changed intermediate output."),
        ])
        |> ignore
        @bridge.checked_call(v_h, "choose", [
          @bridge.value(0),
          @bridge.value("Researcher"),
        ])
        |> ignore
        let v_old_apply : @bridge.V = @bridge.checked_call(v_h, "button", [
          @bridge.value("Apply stage replacement"),
        ])
        let v_old_review : @bridge.V = @bridge.checked_call(v_h, "button", [
          @bridge.value("Review replacement for stage 1"),
        ])
        @bridge.checked_call(v_h, "click", [@bridge.value("Move stage 1 down")])
        |> ignore
        @bridge.checked_call(v_old_apply, "click", []) |> ignore
        @bridge.checked_call(v_old_review, "click", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_h, "mounted"), "controller"),
                    "state",
                  ),
                  "draft",
                ),
                "composition",
              ),
              "stages",
            ),
            "map",
            [
              @bridge.value((v_stage : @bridge.V) => {
                @bridge.get(@bridge.get(v_stage, "source"), "name")
              }),
            ],
          ),
          @bridge.list([@bridge.value("Critic"), @bridge.value("Researcher")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "mounted"), "controller"),
              "state",
            ),
            "stageReplacement",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(v_h, "choose", [
          @bridge.value(1),
          @bridge.value("Researcher"),
        ])
        |> ignore
        let v_escaped : @bridge.V = @bridge.checked_call(v_h, "button", [
          @bridge.value("Apply stage replacement"),
        ])
        @bridge.checked_call(
          @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
          "fire",
          [
            @bridge.value("keydown"),
            @bridge.object([("key", @bridge.value("Escape"))]),
          ],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "app"), "inert"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_escaped, "click", []) |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "mounted"), "controller"),
            "open",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "mounted"), "controller"),
              "state",
            ),
            "stageReplacement",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-1\"]")],
            ),
            "value",
          ),
          @bridge.value("Deliver a changed intermediate output."),
        ])
        |> ignore
        @bridge.checked_call(v_h, "choose", [
          @bridge.value(1),
          @bridge.value("Researcher"),
        ])
        |> ignore
        @bridge.checked_call(v_h, "click", [
          @bridge.value("Apply stage replacement"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_h, "mounted"), "controller"),
                    "state",
                  ),
                  "draft",
                ),
                "composition",
              ),
              "stages",
            ),
            "map",
            [
              @bridge.value((v_stage : @bridge.V) => {
                @bridge.get(@bridge.get(v_stage, "source"), "name")
              }),
            ],
          ),
          @bridge.list([
            @bridge.value("Critic"),
            @bridge.value("New researcher"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_h, "mounted"), "panel"),
              "querySelector",
              [@bridge.value("[name=\"handoff-1\"]")],
            ),
            "value",
          ),
          @bridge.value("Deliver a changed intermediate output."),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
