///|
/// ui/rabbita-desk/source-json-comparison-dom.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed source editor compares reference JSON, inspects changes and exports a read-only report",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_blobs : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_downloads : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_emit : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_dataset_key : Ref[@bridge.V] = Ref(@bridge.missing)
        let v__element : Ref[@bridge.V] = Ref(@bridge.missing)
        let v__input : Ref[@bridge.V] = Ref(@bridge.missing)
        let v__button : Ref[@bridge.V] = Ref(@bridge.missing)
        let v__textarea : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_listeners : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        v_blobs.val = @bridge.checked_construct(@bridge.global("Map"), [])
        v_downloads.val = @bridge.list([])
        let v_timers : @bridge.V = @bridge.list([])
        let v_revoked : @bridge.V = @bridge.list([])
        let v_source_inputs : @bridge.V = @bridge.list([])
        let mut v_active_surface : @bridge.V = @bridge.missing
        v_emit.val = @bridge.value((
          v_type : @bridge.V,
          v_target : @bridge.V,
          arg_2 : @bridge.V,
        ) => {
          let v_rest : @bridge.V = @bridge.defaulted(arg_2, () => {
            @bridge.object([])
          })
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_type, @bridge.value("input"))),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_target, "dataset"), "testid"),
                      @bridge.value("source-editor-input"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(v_source_inputs, "push", [
              @bridge.get(v_target, "value"),
            ])
            |> ignore
          }
          let v_event : @bridge.V = {
            let object_760 = @bridge.object([])
            @bridge.put(object_760, "target", v_target) |> ignore
            @bridge.put(object_760, "key", @bridge.value("")) |> ignore
            @bridge.put(
              object_760,
              "preventDefault",
              @bridge.value(() => {
                @bridge.put(object_760, "prevented", @bridge.value(true))
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_760, v_rest,
            ])
            |> ignore
            object_760
          }
          for
            item_834 in @bridge.entries(
              @bridge.alternative(@bridge.call(v_listeners, "get", [v_type]), () => {
                @bridge.list([])
              }),
            ) {
            let v_fn : @bridge.V = item_834
            @bridge.invoke(v_fn, [v_event]) |> ignore
          }
          return v_event
        })
        v_dataset_key.val = @bridge.value((v_key : @bridge.V) => {
          @bridge.call(
            @bridge.call(v_key, "replace", [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^data-"),
                @bridge.value(""),
              ]),
              @bridge.value(""),
            ]),
            "replace",
            [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("-([a-z])"),
                @bridge.value("g"),
              ]),
              @bridge.value((_v__ : @bridge.V, v_x : @bridge.V) => {
                @bridge.call(v_x, "toUpperCase", [])
              }),
            ],
          )
        })
        v__element.val = @bridge.factory(arguments => {
          let instance_1008 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_1008,
            "setAttribute",
            @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
              @bridge.put(
                @bridge.get(instance_1008, "attrs"),
                @bridge.text(v_key),
                v_value,
              )
              |> ignore
              if @bridge.truth(
                  @bridge.call(v_key, "startsWith", [@bridge.value("data-")]),
                ) {
                @bridge.put(
                  @bridge.get(instance_1008, "dataset"),
                  @bridge.text(@bridge.invoke(v_dataset_key.val, [v_key])),
                  v_value,
                )
                |> ignore
              }
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1008,
            "removeAttribute",
            @bridge.value((v_key : @bridge.V) => {
              @bridge.remove(
                @bridge.get(instance_1008, "attrs"),
                @bridge.text(v_key),
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1008,
            "append",
            @bridge.variadic(
              @bridge.value((v_nodes : @bridge.V) => {
                for item_1498 in @bridge.entries(v_nodes) {
                  let v_node : @bridge.V = item_1498
                  @bridge.put(v_node, "parentElement", instance_1008) |> ignore
                  @bridge.call(@bridge.get(instance_1008, "children"), "push", [
                    v_node,
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ),
          )
          |> ignore
          @bridge.put(
            instance_1008,
            "replaceChildren",
            @bridge.variadic(
              @bridge.value((v_nodes : @bridge.V) => {
                @bridge.put(instance_1008, "children", @bridge.list([]))
                |> ignore
                @bridge.call(
                  instance_1008,
                  "append",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_nodes]),
                  ]),
                )
                |> ignore
                @bridge.missing
              }),
            ),
          )
          |> ignore
          @bridge.put(
            instance_1008,
            "remove",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(instance_1008, "parentElement"),
                "children",
                @bridge.call(
                  @bridge.get(
                    @bridge.get(instance_1008, "parentElement"),
                    "children",
                  ),
                  "filter",
                  [
                    @bridge.value((v_child : @bridge.V) => {
                      @bridge.value(!@bridge.equal(v_child, instance_1008))
                    }),
                  ],
                ),
              )
              |> ignore
              @bridge.put(instance_1008, "isConnected", @bridge.value(false))
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1008,
            "matches",
            @bridge.value((v_selector : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_selector, @bridge.value(".source-editor")),
                  ),
                ) {
                return @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_1008, "className"),
                    @bridge.value("source-editor"),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_selector, @bridge.value("code")),
                  ),
                ) {
                return @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_1008, "tagName"),
                    @bridge.value("code"),
                  ),
                )
              }
              let v_match : @bridge.V = @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^\\[([^=\\]]+)(?:=\"([^\"]*)\")?\\]$"),
                  @bridge.value(""),
                ]),
                "exec",
                [v_selector],
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_match))) {
                return @bridge.value(false)
              }
              let v_value : @bridge.V = if @bridge.truth(
                  @bridge.call(
                    @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                    "startsWith",
                    [@bridge.value("data-")],
                  ),
                ) {
                @bridge.get(
                  @bridge.get(instance_1008, "dataset"),
                  @bridge.text(
                    @bridge.invoke(v_dataset_key.val, [
                      @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                    ]),
                  ),
                )
              } else {
                @bridge.get(
                  @bridge.get(instance_1008, "attrs"),
                  @bridge.text(
                    @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                  ),
                )
              }
              return @bridge.and_then(
                @bridge.value(!@bridge.equal(v_value, @bridge.missing)),
                () => {
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_match, @bridge.text(@bridge.value(2))),
                        @bridge.missing,
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          v_value,
                          @bridge.get(v_match, @bridge.text(@bridge.value(2))),
                        ),
                      )
                    },
                  )
                },
              )
            }),
          )
          |> ignore
          @bridge.put(
            instance_1008,
            "closest",
            @bridge.value((v_selector : @bridge.V) => {
              return if @bridge.truth(
                  @bridge.call(instance_1008, "matches", [v_selector]),
                ) {
                instance_1008
              } else {
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(instance_1008, "parentElement"),
                    "closest",
                    [v_selector],
                  ),
                  () => @bridge.null_value,
                )
              }
            }),
          )
          |> ignore
          @bridge.put(
            instance_1008,
            "querySelectorAll",
            @bridge.value((v_selector : @bridge.V) => {
              if @bridge.truth(
                  @bridge.call(v_selector, "includes", [@bridge.value(" ")]),
                ) {
                let group_2443 : @bridge.V = @bridge.call(v_selector, "split", [
                  @bridge.value(" "),
                ])
                let v_first : @bridge.V = @bridge.get(group_2443, "0")
                let v_second : @bridge.V = @bridge.get(group_2443, "1")
                return @bridge.alternative(
                  @bridge.method_if(
                    @bridge.call(instance_1008, "querySelector", [v_first]),
                    "querySelectorAll",
                    [v_second],
                  ),
                  () => @bridge.list([]),
                )
              }
              return @bridge.call(
                @bridge.get(instance_1008, "children"),
                "flatMap",
                [
                  @bridge.value((v_child : @bridge.V) => {
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          if @bridge.truth(
                              @bridge.call(v_child, "matches", [v_selector]),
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
            instance_1008,
            "querySelector",
            @bridge.value((v_selector : @bridge.V) => {
              return @bridge.alternative(
                @bridge.get(
                  @bridge.call(instance_1008, "querySelectorAll", [v_selector]),
                  @bridge.text(@bridge.value(0)),
                ),
                () => @bridge.null_value,
              )
            }),
          )
          |> ignore
          @bridge.put(
            instance_1008,
            "focus",
            @bridge.value(() => {
              @bridge.put(
                @bridge.global("document"),
                "activeElement",
                instance_1008,
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1008,
            "click",
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(instance_1008, "disabled")),
                  ),
                ) {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(instance_1008, "tagName"),
                        @bridge.value("a"),
                      ),
                    ),
                  ) {
                  @bridge.call(v_downloads.val, "push", [
                    @bridge.object([
                      ("name", @bridge.get(instance_1008, "download")),
                      (
                        "blob",
                        @bridge.call(v_blobs.val, "get", [
                          @bridge.get(instance_1008, "href"),
                        ]),
                      ),
                    ]),
                  ])
                  |> ignore
                } else {
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("click"),
                    instance_1008,
                  ])
                  |> ignore
                }
              }
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1008,
            "dispatchEvent",
            @bridge.value((v_event : @bridge.V) => {
              @bridge.invoke(v_emit.val, [
                @bridge.get(v_event, "type"),
                instance_1008,
              ])
              |> ignore
              return @bridge.value(true)
            }),
          )
          |> ignore
          @bridge.invoke(
            @bridge.value((arg_0 : @bridge.V) => {
              let v_tag : @bridge.V = @bridge.defaulted(arg_0, () => {
                @bridge.value("div")
              })
              @bridge.put(instance_1008, "tagName", v_tag) |> ignore
              @bridge.put(instance_1008, "dataset", @bridge.object([]))
              |> ignore
              @bridge.put(instance_1008, "children", @bridge.list([])) |> ignore
              @bridge.put(instance_1008, "attrs", @bridge.object([])) |> ignore
              @bridge.put(instance_1008, "style", @bridge.object([])) |> ignore
              @bridge.put(instance_1008, "textContent", @bridge.value(""))
              |> ignore
              @bridge.put(instance_1008, "className", @bridge.value(""))
              |> ignore
              @bridge.put(instance_1008, "disabled", @bridge.value(false))
              |> ignore
              @bridge.put(instance_1008, "isConnected", @bridge.value(true))
              |> ignore
              @bridge.put(
                instance_1008,
                "classList",
                @bridge.object([
                  ("toggle", @bridge.value(() => @bridge.missing)),
                  ("add", @bridge.value(() => @bridge.missing)),
                  ("remove", @bridge.value(() => @bridge.missing)),
                ]),
              )
              |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_1008
        })
        v__input.val = @bridge.factory(
          arguments => {
            let instance_3042 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("input")])),
                arguments,
              ),
            )
            @bridge.invoke(
              @bridge.value(() => {
                @bridge.put(instance_3042, "value", @bridge.value("")) |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_3042
          },
          base=v__element.val,
        )
        v__button.val = @bridge.factory(
          arguments => {
            let instance_3126 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("button")])),
                arguments,
              ),
            )
            @bridge.invoke(@bridge.value(() => @bridge.missing), arguments)
            |> ignore
            instance_3126
          },
          base=v__element.val,
        )
        v__textarea.val = @bridge.factory(
          arguments => {
            let instance_3195 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("textarea")])),
                arguments,
              ),
            )
            @bridge.put(
              instance_3195,
              "setRangeText",
              @bridge.value((
                v_value : @bridge.V,
                v_start : @bridge.V,
                v_end : @bridge.V,
              ) => {
                @bridge.put(
                  instance_3195,
                  "value",
                  @bridge.add(
                    @bridge.add(
                      @bridge.call(
                        @bridge.get(instance_3195, "value"),
                        "slice",
                        [@bridge.value(0), v_start],
                      ),
                      v_value,
                    ),
                    @bridge.call(@bridge.get(instance_3195, "value"), "slice", [
                      v_end,
                    ]),
                  ),
                )
                |> ignore
                @bridge.call(instance_3195, "setSelectionRange", [
                  v_start,
                  @bridge.add(v_start, @bridge.get(v_value, "length")),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.put(
              instance_3195,
              "setSelectionRange",
              @bridge.value((
                v_start : @bridge.V,
                v_end : @bridge.V,
                arg_2 : @bridge.V,
              ) => {
                let v_direction : @bridge.V = @bridge.defaulted(arg_2, () => {
                  @bridge.value("none")
                })
                @bridge.put(instance_3195, "selectionStart", v_start) |> ignore
                @bridge.put(instance_3195, "selectionEnd", v_end) |> ignore
                @bridge.put(instance_3195, "selectionDirection", v_direction)
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.invoke(
              @bridge.value(() => {
                @bridge.put(instance_3195, "value", @bridge.value("")) |> ignore
                @bridge.put(instance_3195, "selectionStart", @bridge.value(1))
                |> ignore
                @bridge.put(instance_3195, "selectionEnd", @bridge.value(4))
                |> ignore
                @bridge.put(
                  instance_3195,
                  "selectionDirection",
                  @bridge.value("backward"),
                )
                |> ignore
                @bridge.put(instance_3195, "scrollTop", @bridge.value(12))
                |> ignore
                @bridge.put(instance_3195, "scrollLeft", @bridge.value(7))
                |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_3195
          },
          base=v__element.val,
        )
        let v_globals : @bridge.V = @bridge.list([
          @bridge.value("Element"),
          @bridge.value("HTMLElement"),
          @bridge.value("HTMLInputElement"),
          @bridge.value("HTMLButtonElement"),
          @bridge.value("HTMLTextAreaElement"),
          @bridge.value("getComputedStyle"),
          @bridge.value("requestAnimationFrame"),
          @bridge.value("MutationObserver"),
          @bridge.value("document"),
          @bridge.value("setTimeout"),
        ])
        let v_original : @bridge.V = @bridge.checked_call(
          @bridge.global("Object"),
          "fromEntries",
          [
            @bridge.checked_call(v_globals, "map", [
              @bridge.value((v_name : @bridge.V) => {
                @bridge.list([
                  v_name,
                  @bridge.get(
                    @bridge.global("globalThis"),
                    @bridge.text(v_name),
                  ),
                ])
              }),
            ]),
          ],
        )
        let v_original_create : @bridge.V = @bridge.get(
          @bridge.global("URL"),
          "createObjectURL",
        )
        let v_original_revoke : @bridge.V = @bridge.get(
          @bridge.global("URL"),
          "revokeObjectURL",
        )
        @bridge.checked_call(@bridge.global("Object"), "assign", [
          @bridge.global("globalThis"),
          @bridge.object([
            ("Element", v__element.val),
            ("HTMLElement", v__element.val),
            ("HTMLInputElement", v__input.val),
            ("HTMLButtonElement", v__button.val),
            ("HTMLTextAreaElement", v__textarea.val),
            (
              "getComputedStyle",
              @bridge.value(() => {
                @bridge.object([("lineHeight", @bridge.value("20px"))])
              }),
            ),
            (
              "requestAnimationFrame",
              @bridge.value((v_fn : @bridge.V) => @bridge.invoke(v_fn, [])),
            ),
            (
              "MutationObserver",
              @bridge.factory(_ => {
                let instance_4349 = @bridge.call(
                  @bridge.global("Object"),
                  "create",
                  [@bridge.get(@bridge.global("Object"), "prototype")],
                )
                @bridge.put(
                  instance_4349,
                  "observe",
                  @bridge.value(() => @bridge.missing),
                )
                |> ignore
                instance_4349
              }),
            ),
            (
              "setTimeout",
              @bridge.value((v_fn : @bridge.V) => {
                @bridge.call(v_timers, "push", [v_fn]) |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.put(
          @bridge.global("URL"),
          "createObjectURL",
          @bridge.value((v_blob : @bridge.V) => {
            let v_key : @bridge.V = @bridge.value(
              "blob:test-" + @bridge.text(@bridge.get(v_blobs.val, "size")) + "",
            )
            @bridge.call(v_blobs.val, "set", [v_key, v_blob]) |> ignore
            return v_key
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.global("URL"),
          "revokeObjectURL",
          @bridge.value((v_key : @bridge.V) => {
            @bridge.call(v_revoked, "push", [v_key])
          }),
        )
        |> ignore
        let v_element : @bridge.V = @bridge.value((v_tag : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_tag, @bridge.value("input"))),
            ) {
            @bridge.construct(v__input.val, [])
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_tag, @bridge.value("button"))),
            ) {
            @bridge.construct(v__button.val, [])
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_tag, @bridge.value("textarea"))),
            ) {
            @bridge.construct(v__textarea.val, [])
          } else {
            @bridge.construct(v__element.val, [v_tag])
          }
        })
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.object([
            (
              "body",
              @bridge.checked_construct(v__element.val, [@bridge.value("body")]),
            ),
            ("activeElement", @bridge.null_value),
            ("getElementById", @bridge.value(() => { return v_active_surface })),
            (
              "addEventListener",
              @bridge.value((v_type : @bridge.V, v_fn : @bridge.V) => {
                @bridge.call(v_listeners, "set", [
                  v_type,
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.alternative(
                          @bridge.call(v_listeners, "get", [v_type]),
                          () => @bridge.list([]),
                        ),
                      ]),
                      @bridge.list([v_fn]),
                    ]),
                  ),
                ])
                |> ignore
                @bridge.missing
              }),
            ),
            ("createElement", v_element),
            (
              "querySelectorAll",
              @bridge.value((v_selector : @bridge.V) => {
                @bridge.alternative(
                  @bridge.method_if(v_active_surface, "querySelectorAll", [
                    v_selector,
                  ]),
                  () => @bridge.list([]),
                )
              }),
            ),
          ]),
        )
        |> ignore
        let v_fixture : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "readFileSync"),
          [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../../docs/samples/json-comparison/current.json"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ],
        )
        let v_reference : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "readFileSync"),
          [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../../docs/samples/json-comparison/reference.json"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ],
        )
        let v_open : @bridge.V = @bridge.value((
          arg_0 : @bridge.V,
          arg_1 : @bridge.V,
        ) => {
          let v_path : @bridge.V = @bridge.defaulted(arg_0, () => {
            @bridge.value("current.json")
          })
          let v_text : @bridge.V = @bridge.defaulted(arg_1, () => v_fixture)
          let v_surface : @bridge.V = @bridge.construct(v__element.val, [])
          @bridge.put(v_surface, "className", @bridge.value("source-editor"))
          |> ignore
          @bridge.put(
            v_surface,
            "dataset",
            @bridge.object([
              ("testid", @bridge.value("source-editor")),
              ("sourcePath", v_path),
              ("workspaceId", @bridge.value("book")),
              ("sourceDirty", @bridge.value("false")),
            ]),
          )
          |> ignore
          let v_node : @bridge.V = @bridge.value((
            v_tag : @bridge.V,
            v_id : @bridge.V,
          ) => {
            let v_item : @bridge.V = @bridge.invoke(v_element, [v_tag])
            @bridge.put(@bridge.get(v_item, "dataset"), "testid", v_id)
            |> ignore
            @bridge.call(v_surface, "append", [v_item]) |> ignore
            return v_item
          })
          let v_editor : @bridge.V = @bridge.invoke(v_node, [
            @bridge.value("textarea"),
            @bridge.value("source-editor-input"),
          ])
          @bridge.put(v_editor, "value", v_text) |> ignore
          let v_highlight : @bridge.V = @bridge.invoke(v_node, [
            @bridge.value("pre"),
            @bridge.value("source-highlight"),
          ])
          @bridge.call(v_highlight, "append", [
            @bridge.construct(v__element.val, [@bridge.value("code")]),
          ])
          |> ignore
          @bridge.invoke(v_node, [
            @bridge.value("div"),
            @bridge.value("source-completions"),
          ])
          |> ignore
          @bridge.invoke(v_node, [
            @bridge.value("div"),
            @bridge.value("source-local-diagnostics"),
          ])
          |> ignore
          @bridge.invoke(v_node, [
            @bridge.value("div"),
            @bridge.value("source-semantic-results"),
          ])
          |> ignore
          let v_language : @bridge.V = @bridge.invoke(v_node, [
            @bridge.value("span"),
            @bridge.value("source-language"),
          ])
          @bridge.put(v_language, "textContent", @bridge.value("JSON"))
          |> ignore
          @bridge.call(
            @bridge.get(@bridge.global("document"), "body"),
            "append",
            [v_surface],
          )
          |> ignore
          ({
            v_active_surface = v_surface
            v_active_surface
          })
          |> ignore
          return @bridge.object([
            ("surface", v_surface),
            ("editor", v_editor),
            ("language", v_language),
          ])
        })
        {
          let outcome = @bridge.attempt_async(() => {
            let group_6126 : @bridge.V = @bridge.checked_invoke(v_open, [])
            let mut v_surface : @bridge.V = @bridge.get(group_6126, "surface")
            let mut v_editor : @bridge.V = @bridge.get(group_6126, "editor")
            let mut v_language : @bridge.V = @bridge.get(group_6126, "language")
            @bridge.checked_invoke(
              @bridge.get(bindings, "installSourceEditorRuntime"),
              [],
            )
            |> ignore
            let v_control : @bridge.V = @bridge.value((v_name : @bridge.V) => {
              @bridge.call(v_active_surface, "querySelector", [
                @bridge.value(
                  "[data-action=\"source-json-compare-" +
                  @bridge.text(v_name) +
                  "\"]",
                ),
              ])
            })
            let v_field : @bridge.V = @bridge.value((v_name : @bridge.V) => {
              @bridge.call(v_active_surface, "querySelector", [
                @bridge.value(
                  "[data-json-compare-" + @bridge.text(v_name) + "]",
                ),
              ])
            })
            let v_status : @bridge.V = @bridge.value(() => {
              @bridge.get(
                @bridge.invoke(v_field, [@bridge.value("status")]),
                "textContent",
              )
            })
            let v_input : @bridge.V = @bridge.value((v_value : @bridge.V) => {
              @bridge.put(
                @bridge.invoke(v_field, [@bridge.value("reference")]),
                "value",
                v_value,
              )
              |> ignore
              @bridge.invoke(v_emit.val, [
                @bridge.value("input"),
                @bridge.invoke(v_field, [@bridge.value("reference")]),
              ])
              |> ignore
              @bridge.missing
            })
            let v_compare : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
              let v_value : @bridge.V = @bridge.defaulted(arg_0, () =>
                v_reference)
              @bridge.invoke(v_input, [v_value]) |> ignore
              @bridge.call(
                @bridge.invoke(v_control, [@bridge.value("run")]),
                "click",
                [],
              )
              |> ignore
              @bridge.missing
            })
            let v_rows : @bridge.V = @bridge.value(() => {
              @bridge.get(
                @bridge.invoke(v_field, [@bridge.value("results")]),
                "children",
              )
            })
            let v_selects : @bridge.V = @bridge.value(() => {
              @bridge.call(
                @bridge.invoke(v_field, [@bridge.value("results")]),
                "querySelectorAll",
                [@bridge.value("[data-action=\"source-json-compare-select\"]")],
              )
            })
            let v_reopen : @bridge.V = @bridge.value((
              arg_0 : @bridge.V,
              arg_1 : @bridge.V,
            ) => {
              let v_path : @bridge.V = @bridge.defaulted(arg_0, () => {
                @bridge.value("current.json")
              })
              let v_text : @bridge.V = @bridge.defaulted(arg_1, () => v_fixture)
              @bridge.call(v_surface, "remove", []) |> ignore
              ({
                let destructured_6866 = @bridge.invoke(v_open, [v_path, v_text])
                ({
                  v_surface = @bridge.get(destructured_6866, "surface")
                  v_surface
                })
                |> ignore
                ({
                  v_editor = @bridge.get(destructured_6866, "editor")
                  v_editor
                })
                |> ignore
                ({
                  v_language = @bridge.get(destructured_6866, "language")
                  v_language
                })
                |> ignore
                destructured_6866
              })
              |> ignore
              @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
              |> ignore
              @bridge.missing
            })
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "sample comparison shows precise changes, navigates and downloads without a draft input",
                ),
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_call(v_surface, "querySelector", [
                            @bridge.value("[data-json-comparison]"),
                          ]),
                          "tagName",
                        ),
                        @bridge.value("details"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_control, [
                            @bridge.value("download"),
                          ]),
                          "disabled",
                        ),
                        @bridge.value(true),
                      ],
                    )
                    |> ignore
                    @bridge.checked_invoke(v_compare, []) |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.checked_invoke(v_status, []),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("2 added, 1 removed, 3 changed"),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_rows, []),
                          "length",
                        ),
                        @bridge.value(6),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(
                                @bridge.checked_invoke(v_rows, []),
                                @bridge.text(@bridge.value(0)),
                              ),
                              "children",
                            ),
                            @bridge.text(@bridge.value(0)),
                          ),
                          "textContent",
                        ),
                        @bridge.value("changed · \"/account/plan\""),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(
                                @bridge.checked_invoke(v_rows, []),
                                @bridge.text(@bridge.value(0)),
                              ),
                              "children",
                            ),
                            @bridge.text(@bridge.value(1)),
                          ),
                          "textContent",
                        ),
                        @bridge.value("Reference (string):\n\"trial\""),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(
                                @bridge.checked_invoke(v_rows, []),
                                @bridge.text(@bridge.value(0)),
                              ),
                              "children",
                            ),
                            @bridge.text(@bridge.value(2)),
                          ),
                          "textContent",
                        ),
                        @bridge.value("Current draft (string):\n\"paid\""),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.checked_invoke(v_selects, []),
                            @bridge.text(@bridge.value(1)),
                          ),
                          "disabled",
                        ),
                        @bridge.value(true),
                      ],
                    )
                    |> ignore
                    let v_old_selection : @bridge.V = @bridge.list([
                      @bridge.get(v_editor, "selectionStart"),
                      @bridge.get(v_editor, "selectionEnd"),
                      @bridge.get(v_editor, "selectionDirection"),
                    ])
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.checked_invoke(v_selects, []),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.checked_call(
                          @bridge.get(v_editor, "value"),
                          "slice",
                          [
                            @bridge.get(v_editor, "selectionStart"),
                            @bridge.get(v_editor, "selectionEnd"),
                          ],
                        ),
                        @bridge.value("\"paid\""),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_call(v_surface, "querySelector", [
                        @bridge.value(
                          "[data-action=\"source-navigation-back\"]",
                        ),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "deepEqual",
                      [
                        @bridge.list([
                          @bridge.get(v_editor, "selectionStart"),
                          @bridge.get(v_editor, "selectionEnd"),
                          @bridge.get(v_editor, "selectionDirection"),
                        ]),
                        v_old_selection,
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [
                        @bridge.value("download"),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                    let v_download : @bridge.V = @bridge.checked_call(
                      v_downloads.val,
                      "at",
                      [@bridge.value(-@bridge.number(@bridge.value(1)))],
                    )
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(v_download, "name"),
                        @bridge.value("json-differences.json"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(@bridge.get(v_download, "blob"), "type"),
                        @bridge.value("application/json;charset=utf-8"),
                      ],
                    )
                    |> ignore
                    let v_report : @bridge.V = @bridge.checked_call(
                      @bridge.global("JSON"),
                      "parse",
                      [
                        @bridge.resolve(
                          @bridge.checked_call(
                            @bridge.get(v_download, "blob"),
                            "text",
                            [],
                          ),
                        ),
                      ],
                    )
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "deepEqual",
                      [
                        @bridge.get(v_report, "counts"),
                        @bridge.object([
                          ("added", @bridge.value(2)),
                          ("removed", @bridge.value(1)),
                          ("changed", @bridge.value(3)),
                          ("total", @bridge.value(6)),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(@bridge.get(v_report, "source"), "path"),
                        @bridge.value("current.json"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.get(v_report, "source"),
                          "workspaceId",
                        ),
                        @bridge.value("book"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_report, "changes"),
                              @bridge.text(@bridge.value(3)),
                            ),
                            "after",
                          ),
                          "json",
                        ),
                        @bridge.value("{\"sku\": \"003\", \"amount\": 3}"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.checked_invoke(v_status, []),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("download requested"),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [@bridge.get(v_source_inputs, "length"), @bridge.value(0)],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [@bridge.get(v_editor, "value"), v_fixture],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.get(v_surface, "dataset"),
                          "sourceRuntimeDirty",
                        ),
                        @bridge.missing,
                      ],
                    )
                    |> ignore
                    @bridge.missing
                  })
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "reference edits invalidate reports, including a silent textarea change",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_input, [@bridge.value("{}")]) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("download")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.invoke(v_rows, []), "length"),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Reference changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("run")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("4 added"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("reference")]),
                    "value",
                    @bridge.value("[]"),
                  )
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_downloads.val,
                    "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("download")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_downloads.val, "length"),
                    v_count,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Reference changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("download")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_compare, []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("2 added, 1 removed, 3 changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "draft changes discard stale reports but retain reference for another comparison",
                ),
                @bridge.value(() => {
                  let v_old : @bridge.V = @bridge.get(
                    @bridge.invoke(v_selects, []),
                    @bridge.text(@bridge.value(0)),
                  )
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.call(v_fixture, "replace", [
                      @bridge.value("\"paid\""),
                      @bridge.value("\"premium\""),
                    ]),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("reference")]),
                      "value",
                    ),
                    v_reference,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.invoke(v_rows, []), "length"),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("download")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Draft or editor availability changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(v_old, "click", []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.invoke(v_rows, []), "length"),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("run")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(
                            @bridge.invoke(v_rows, []),
                            @bridge.text(@bridge.value(0)),
                          ),
                          "children",
                        ),
                        @bridge.text(@bridge.value(2)),
                      ),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("premium"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  let v_before : @bridge.V = @bridge.list([
                    @bridge.get(v_editor, "selectionStart"),
                    @bridge.get(v_editor, "selectionEnd"),
                  ])
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.add(
                      @bridge.value(" "),
                      @bridge.get(v_editor, "value"),
                    ),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.get(
                      @bridge.invoke(v_selects, []),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
                    @bridge.list([
                      @bridge.get(v_editor, "selectionStart"),
                      @bridge.get(v_editor, "selectionEnd"),
                    ]),
                    v_before,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("download")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.invoke(v_rows, []), "length"),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("run")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("6"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "invalid or ambiguous inputs yield recoverable errors and never a partial export",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_compare, [@bridge.value("{\"bad\":}")])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Reference JSON:.*offset"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("download")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_compare, [@bridge.value("{\"x\":1,\"x\":2}")])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("duplicate object member"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_compare, []) |> ignore
                  @bridge.put(v_editor, "value", @bridge.value("{")) |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("run")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Current draft:"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("download")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.put(v_editor, "value", v_fixture) |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("run")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("2 added, 1 removed, 3 changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_input, [
                    @bridge.call(@bridge.value(" "), "repeat", [
                      @bridge.value(120001),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("run")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("120,000"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.invoke(v_rows, []), "length"),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_fixture,
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "pagination covers all differences and stale page controls cannot select",
                ),
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.checked_invoke(v_reopen, [
                      @bridge.value("list.json"),
                      @bridge.checked_call(
                        @bridge.global("JSON"),
                        "stringify",
                        [
                          @bridge.checked_call(
                            @bridge.global("Array"),
                            "from",
                            [
                              @bridge.object([("length", @bridge.value(61))]),
                              @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                                @bridge.add(v_i, @bridge.value(1))
                              }),
                            ],
                          ),
                        ],
                      ),
                    ])
                    |> ignore
                    @bridge.checked_invoke(v_compare, [
                      @bridge.checked_call(
                        @bridge.global("JSON"),
                        "stringify",
                        [
                          @bridge.checked_call(
                            @bridge.checked_invoke(@bridge.global("Array"), [
                              @bridge.value(61),
                            ]),
                            "fill",
                            [@bridge.value(0)],
                          ),
                        ],
                      ),
                    ])
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_rows, []),
                          "length",
                        ),
                        @bridge.value(25),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.checked_invoke(v_status, []),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("1–25 of 61"),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    let v_old : @bridge.V = @bridge.get(
                      @bridge.checked_invoke(v_selects, []),
                      @bridge.text(@bridge.value(0)),
                    )
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [@bridge.value("next")]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.checked_invoke(v_status, []),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("26–50 of 61"),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    let v_before : @bridge.V = @bridge.list([
                      @bridge.get(v_editor, "selectionStart"),
                      @bridge.get(v_editor, "selectionEnd"),
                    ])
                    @bridge.checked_call(v_old, "click", []) |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "deepEqual",
                      [
                        @bridge.list([
                          @bridge.get(v_editor, "selectionStart"),
                          @bridge.get(v_editor, "selectionEnd"),
                        ]),
                        v_before,
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [@bridge.value("next")]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_rows, []),
                          "length",
                        ),
                        @bridge.value(11),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.checked_invoke(v_status, []),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("51–61 of 61"),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_control, [
                            @bridge.value("next"),
                          ]),
                          "disabled",
                        ),
                        @bridge.value(true),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_call(
                        @bridge.checked_invoke(v_selects, []),
                        "at",
                        [@bridge.value(-@bridge.number(@bridge.value(1)))],
                      ),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.checked_call(
                          @bridge.get(v_editor, "value"),
                          "slice",
                          [
                            @bridge.get(v_editor, "selectionStart"),
                            @bridge.get(v_editor, "selectionEnd"),
                          ],
                        ),
                        @bridge.value("61"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [
                        @bridge.value("download"),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.checked_call(
                              @bridge.global("JSON"),
                              "parse",
                              [
                                @bridge.resolve(
                                  @bridge.checked_call(
                                    @bridge.get(
                                      @bridge.checked_call(
                                        v_downloads.val,
                                        "at",
                                        [
                                          @bridge.value(
                                            -@bridge.number(@bridge.value(1)),
                                          ),
                                        ],
                                      ),
                                      "blob",
                                    ),
                                    "text",
                                    [],
                                  ),
                                ),
                              ],
                            ),
                            "changes",
                          ),
                          "length",
                        ),
                        @bridge.value(61),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [
                        @bridge.value("previous"),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.checked_invoke(v_status, []),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("26–50 of 61"),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [
                        @bridge.value("previous"),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_control, [
                            @bridge.value("previous"),
                          ]),
                          "disabled",
                        ),
                        @bridge.value(true),
                      ],
                    )
                    |> ignore
                    @bridge.missing
                  })
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "long previews remain bounded while report retains full content; root changes can be selected",
                ),
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.checked_invoke(v_reopen, [
                      @bridge.value("long.json"),
                      @bridge.add(
                        @bridge.add(
                          @bridge.value("\""),
                          @bridge.checked_call(@bridge.value("x"), "repeat", [
                            @bridge.value(4500),
                          ]),
                        ),
                        @bridge.value("\""),
                      ),
                    ])
                    |> ignore
                    @bridge.checked_invoke(v_compare, [@bridge.value("null")])
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(
                                @bridge.checked_invoke(v_rows, []),
                                @bridge.text(@bridge.value(0)),
                              ),
                              "children",
                            ),
                            @bridge.text(@bridge.value(0)),
                          ),
                          "textContent",
                        ),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("\\(root\\)"),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(
                                @bridge.checked_invoke(v_rows, []),
                                @bridge.text(@bridge.value(0)),
                              ),
                              "children",
                            ),
                            @bridge.text(@bridge.value(2)),
                          ),
                          "textContent",
                        ),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("Preview shortened"),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "ok",
                      [
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(
                                  @bridge.get(
                                    @bridge.get(
                                      @bridge.checked_invoke(v_rows, []),
                                      @bridge.text(@bridge.value(0)),
                                    ),
                                    "children",
                                  ),
                                  @bridge.text(@bridge.value(2)),
                                ),
                                "textContent",
                              ),
                              "length",
                            ),
                            @bridge.value(1200),
                            "<",
                          ),
                        ),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.checked_invoke(v_selects, []),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(v_editor, "selectionStart"),
                        @bridge.value(0),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(v_editor, "selectionEnd"),
                        @bridge.value(4502),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [
                        @bridge.value("download"),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(
                                  @bridge.checked_call(
                                    @bridge.global("JSON"),
                                    "parse",
                                    [
                                      @bridge.resolve(
                                        @bridge.checked_call(
                                          @bridge.get(
                                            @bridge.checked_call(
                                              v_downloads.val,
                                              "at",
                                              [
                                                @bridge.value(
                                                  -@bridge.number(
                                                    @bridge.value(1),
                                                  ),
                                                ),
                                              ],
                                            ),
                                            "blob",
                                          ),
                                          "text",
                                          [],
                                        ),
                                      ),
                                    ],
                                  ),
                                  "changes",
                                ),
                                @bridge.text(@bridge.value(0)),
                              ),
                              "after",
                            ),
                            "json",
                          ),
                          "length",
                        ),
                        @bridge.value(4502),
                      ],
                    )
                    |> ignore
                    @bridge.checked_invoke(v_compare, [
                      @bridge.get(v_editor, "value"),
                    ])
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_rows, []),
                          "length",
                        ),
                        @bridge.value(0),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.checked_invoke(v_status, []),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("No value differences"),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_control, [
                            @bridge.value("download"),
                          ]),
                          "disabled",
                        ),
                        @bridge.value(false),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [
                        @bridge.value("download"),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.checked_call(
                              @bridge.global("JSON"),
                              "parse",
                              [
                                @bridge.resolve(
                                  @bridge.checked_call(
                                    @bridge.get(
                                      @bridge.checked_call(
                                        v_downloads.val,
                                        "at",
                                        [
                                          @bridge.value(
                                            -@bridge.number(@bridge.value(1)),
                                          ),
                                        ],
                                      ),
                                      "blob",
                                    ),
                                    "text",
                                    [],
                                  ),
                                ),
                              ],
                            ),
                            "counts",
                          ),
                          "total",
                        ),
                        @bridge.value(0),
                      ],
                    )
                    |> ignore
                    @bridge.missing
                  })
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "loading or saving blocks actions and requires an explicit new comparison on recovery",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_compare, []) |> ignore
                  @bridge.put(v_editor, "disabled", @bridge.value(true))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("reference")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("run")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("clear")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("download")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.put(v_editor, "disabled", @bridge.value(false))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("reference")]),
                      "value",
                    ),
                    v_reference,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("run")]),
                      "disabled",
                    ),
                    @bridge.value(false),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("download")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("run")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.invoke(v_rows, []), "length"),
                    @bridge.value(6),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "context switches, non-JSON mode, clear and reopen forget previous reference and report",
                ),
                @bridge.value(() => {
                  let v_old : @bridge.V = @bridge.invoke(v_control, [
                    @bridge.value("run"),
                  ])
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "sourcePath",
                    @bridge.value("other.json"),
                  )
                  |> ignore
                  @bridge.call(v_old, "click", []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("reference")]),
                      "value",
                    ),
                    @bridge.value(""),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.invoke(v_rows, []), "length"),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.invoke(v_compare, []) |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "workspaceId",
                    @bridge.value("other-book"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("reference")]),
                      "value",
                    ),
                    @bridge.value(""),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("download")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_compare, []) |> ignore
                  @bridge.put(
                    v_language,
                    "textContent",
                    @bridge.value("Plain text"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.call(v_surface, "querySelector", [
                        @bridge.value("[data-json-comparison]"),
                      ]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("reference")]),
                      "value",
                    ),
                    @bridge.value(""),
                  ])
                  |> ignore
                  @bridge.put(v_language, "textContent", @bridge.value("JSON"))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.invoke(v_rows, []), "length"),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.invoke(v_compare, []) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("clear")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("reference")]),
                      "value",
                    ),
                    @bridge.value(""),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Comparison cleared"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("download")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_compare, []) |> ignore
                  let v_closed : @bridge.V = @bridge.invoke(v_control, [
                    @bridge.value("download"),
                  ])
                  let v_count : @bridge.V = @bridge.get(
                    v_downloads.val,
                    "length",
                  )
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.call(v_closed, "click", []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_downloads.val, "length"),
                    v_count,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("reference")]),
                      "value",
                    ),
                    @bridge.value(""),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.invoke(v_rows, []), "length"),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "download failure is visible and does not edit source or lose the report",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_compare, []) |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.put(
                    @bridge.global("URL"),
                    "createObjectURL",
                    @bridge.value(() => {
                      return @bridge.throw_error(
                        @bridge.construct(@bridge.global("Error"), [
                          @bridge.value("download unavailable"),
                        ]),
                      )
                    }),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("download")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.invoke(v_status, []),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value(
                        "Could not download comparison: download unavailable",
                      ),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.invoke(v_rows, []), "length"),
                    @bridge.value(6),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_fixture,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_count,
                  ])
                  |> ignore
                  for item_15631 in @bridge.entries(v_timers) {
                    let v_fn : @bridge.V = item_15631
                    @bridge.invoke(v_fn, []) |> ignore
                  }
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_revoked, "length"),
                    @bridge.get(v_downloads.val, "length"),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            None
          })
          @bridge.checked_call(@bridge.global("Object"), "assign", [
            @bridge.global("globalThis"),
            v_original,
          ])
          |> ignore
          @bridge.put(
            @bridge.global("URL"),
            "createObjectURL",
            v_original_create,
          )
          |> ignore
          @bridge.put(
            @bridge.global("URL"),
            "revokeObjectURL",
            v_original_revoke,
          )
          |> ignore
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
