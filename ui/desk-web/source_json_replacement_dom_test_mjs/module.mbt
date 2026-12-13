///|
/// ui/rabbita-desk/source-json-replacement-dom.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed source editor reviews and applies JSON replacements through one draft input event",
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
            let object_755 = @bridge.object([])
            @bridge.put(object_755, "target", v_target) |> ignore
            @bridge.put(object_755, "key", @bridge.value("")) |> ignore
            @bridge.put(
              object_755,
              "preventDefault",
              @bridge.value(() => {
                @bridge.put(object_755, "prevented", @bridge.value(true))
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_755, v_rest,
            ])
            |> ignore
            object_755
          }
          for
            item_829 in @bridge.entries(
              @bridge.alternative(@bridge.call(v_listeners, "get", [v_type]), () => {
                @bridge.list([])
              }),
            ) {
            let v_fn : @bridge.V = item_829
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
          let instance_1003 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_1003,
            "setAttribute",
            @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
              @bridge.put(
                @bridge.get(instance_1003, "attrs"),
                @bridge.text(v_key),
                v_value,
              )
              |> ignore
              if @bridge.truth(
                  @bridge.call(v_key, "startsWith", [@bridge.value("data-")]),
                ) {
                @bridge.put(
                  @bridge.get(instance_1003, "dataset"),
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
            instance_1003,
            "removeAttribute",
            @bridge.value((v_key : @bridge.V) => {
              @bridge.remove(
                @bridge.get(instance_1003, "attrs"),
                @bridge.text(v_key),
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1003,
            "append",
            @bridge.variadic(
              @bridge.value((v_nodes : @bridge.V) => {
                for item_1493 in @bridge.entries(v_nodes) {
                  let v_node : @bridge.V = item_1493
                  @bridge.put(v_node, "parentElement", instance_1003) |> ignore
                  @bridge.call(@bridge.get(instance_1003, "children"), "push", [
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
            instance_1003,
            "replaceChildren",
            @bridge.variadic(
              @bridge.value((v_nodes : @bridge.V) => {
                @bridge.put(instance_1003, "children", @bridge.list([]))
                |> ignore
                @bridge.call(
                  instance_1003,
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
            instance_1003,
            "remove",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(instance_1003, "parentElement"),
                "children",
                @bridge.call(
                  @bridge.get(
                    @bridge.get(instance_1003, "parentElement"),
                    "children",
                  ),
                  "filter",
                  [
                    @bridge.value((v_child : @bridge.V) => {
                      @bridge.value(!@bridge.equal(v_child, instance_1003))
                    }),
                  ],
                ),
              )
              |> ignore
              @bridge.put(instance_1003, "isConnected", @bridge.value(false))
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1003,
            "matches",
            @bridge.value((v_selector : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_selector, @bridge.value(".source-editor")),
                  ),
                ) {
                return @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_1003, "className"),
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
                    @bridge.get(instance_1003, "tagName"),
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
                  @bridge.get(instance_1003, "dataset"),
                  @bridge.text(
                    @bridge.invoke(v_dataset_key.val, [
                      @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                    ]),
                  ),
                )
              } else {
                @bridge.get(
                  @bridge.get(instance_1003, "attrs"),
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
            instance_1003,
            "closest",
            @bridge.value((v_selector : @bridge.V) => {
              return if @bridge.truth(
                  @bridge.call(instance_1003, "matches", [v_selector]),
                ) {
                instance_1003
              } else {
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(instance_1003, "parentElement"),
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
            instance_1003,
            "querySelectorAll",
            @bridge.value((v_selector : @bridge.V) => {
              if @bridge.truth(
                  @bridge.call(v_selector, "includes", [@bridge.value(" ")]),
                ) {
                let group_2438 : @bridge.V = @bridge.call(v_selector, "split", [
                  @bridge.value(" "),
                ])
                let v_first : @bridge.V = @bridge.get(group_2438, "0")
                let v_second : @bridge.V = @bridge.get(group_2438, "1")
                return @bridge.alternative(
                  @bridge.method_if(
                    @bridge.call(instance_1003, "querySelector", [v_first]),
                    "querySelectorAll",
                    [v_second],
                  ),
                  () => @bridge.list([]),
                )
              }
              return @bridge.call(
                @bridge.get(instance_1003, "children"),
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
            instance_1003,
            "querySelector",
            @bridge.value((v_selector : @bridge.V) => {
              return @bridge.alternative(
                @bridge.get(
                  @bridge.call(instance_1003, "querySelectorAll", [v_selector]),
                  @bridge.text(@bridge.value(0)),
                ),
                () => @bridge.null_value,
              )
            }),
          )
          |> ignore
          @bridge.put(
            instance_1003,
            "focus",
            @bridge.value(() => {
              @bridge.put(
                @bridge.global("document"),
                "activeElement",
                instance_1003,
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1003,
            "click",
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(instance_1003, "disabled")),
                  ),
                ) {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(instance_1003, "tagName"),
                        @bridge.value("a"),
                      ),
                    ),
                  ) {
                  @bridge.call(v_downloads.val, "push", [
                    @bridge.object([
                      ("name", @bridge.get(instance_1003, "download")),
                      (
                        "blob",
                        @bridge.call(v_blobs.val, "get", [
                          @bridge.get(instance_1003, "href"),
                        ]),
                      ),
                    ]),
                  ])
                  |> ignore
                } else {
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("click"),
                    instance_1003,
                  ])
                  |> ignore
                }
              }
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1003,
            "dispatchEvent",
            @bridge.value((v_event : @bridge.V) => {
              @bridge.invoke(v_emit.val, [
                @bridge.get(v_event, "type"),
                instance_1003,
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
              @bridge.put(instance_1003, "tagName", v_tag) |> ignore
              @bridge.put(instance_1003, "dataset", @bridge.object([]))
              |> ignore
              @bridge.put(instance_1003, "children", @bridge.list([])) |> ignore
              @bridge.put(instance_1003, "attrs", @bridge.object([])) |> ignore
              @bridge.put(instance_1003, "style", @bridge.object([])) |> ignore
              @bridge.put(instance_1003, "textContent", @bridge.value(""))
              |> ignore
              @bridge.put(instance_1003, "className", @bridge.value(""))
              |> ignore
              @bridge.put(instance_1003, "disabled", @bridge.value(false))
              |> ignore
              @bridge.put(instance_1003, "isConnected", @bridge.value(true))
              |> ignore
              @bridge.put(
                instance_1003,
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
          instance_1003
        })
        v__input.val = @bridge.factory(
          arguments => {
            let instance_3037 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("input")])),
                arguments,
              ),
            )
            @bridge.invoke(
              @bridge.value(() => {
                @bridge.put(instance_3037, "value", @bridge.value("")) |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_3037
          },
          base=v__element.val,
        )
        v__button.val = @bridge.factory(
          arguments => {
            let instance_3121 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("button")])),
                arguments,
              ),
            )
            @bridge.invoke(@bridge.value(() => @bridge.missing), arguments)
            |> ignore
            instance_3121
          },
          base=v__element.val,
        )
        v__textarea.val = @bridge.factory(
          arguments => {
            let instance_3190 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("textarea")])),
                arguments,
              ),
            )
            @bridge.put(
              instance_3190,
              "setRangeText",
              @bridge.value((
                v_value : @bridge.V,
                v_start : @bridge.V,
                v_end : @bridge.V,
              ) => {
                @bridge.put(
                  instance_3190,
                  "value",
                  @bridge.add(
                    @bridge.add(
                      @bridge.call(
                        @bridge.get(instance_3190, "value"),
                        "slice",
                        [@bridge.value(0), v_start],
                      ),
                      v_value,
                    ),
                    @bridge.call(@bridge.get(instance_3190, "value"), "slice", [
                      v_end,
                    ]),
                  ),
                )
                |> ignore
                @bridge.call(instance_3190, "setSelectionRange", [
                  v_start,
                  @bridge.add(v_start, @bridge.get(v_value, "length")),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.put(
              instance_3190,
              "setSelectionRange",
              @bridge.value((
                v_start : @bridge.V,
                v_end : @bridge.V,
                arg_2 : @bridge.V,
              ) => {
                let v_direction : @bridge.V = @bridge.defaulted(arg_2, () => {
                  @bridge.value("none")
                })
                @bridge.put(instance_3190, "selectionStart", v_start) |> ignore
                @bridge.put(instance_3190, "selectionEnd", v_end) |> ignore
                @bridge.put(instance_3190, "selectionDirection", v_direction)
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.invoke(
              @bridge.value(() => {
                @bridge.put(instance_3190, "value", @bridge.value("")) |> ignore
                @bridge.put(instance_3190, "selectionStart", @bridge.value(1))
                |> ignore
                @bridge.put(instance_3190, "selectionEnd", @bridge.value(4))
                |> ignore
                @bridge.put(
                  instance_3190,
                  "selectionDirection",
                  @bridge.value("backward"),
                )
                |> ignore
                @bridge.put(instance_3190, "scrollTop", @bridge.value(12))
                |> ignore
                @bridge.put(instance_3190, "scrollLeft", @bridge.value(7))
                |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_3190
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
                let instance_4344 = @bridge.call(
                  @bridge.global("Object"),
                  "create",
                  [@bridge.get(@bridge.global("Object"), "prototype")],
                )
                @bridge.put(
                  instance_4344,
                  "observe",
                  @bridge.value(() => @bridge.missing),
                )
                |> ignore
                instance_4344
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
              @bridge.value("../../docs/samples/json-values/orders.json"),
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
            @bridge.value("orders.json")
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
            let group_5995 : @bridge.V = @bridge.checked_invoke(v_open, [])
            let mut v_surface : @bridge.V = @bridge.get(group_5995, "surface")
            let mut v_editor : @bridge.V = @bridge.get(group_5995, "editor")
            let mut v_language : @bridge.V = @bridge.get(group_5995, "language")
            @bridge.checked_invoke(
              @bridge.get(bindings, "installSourceEditorRuntime"),
              [],
            )
            |> ignore
            let v_control : @bridge.V = @bridge.value((v_action : @bridge.V) => {
              @bridge.call(v_active_surface, "querySelector", [
                @bridge.value(
                  "[data-action=\"source-json-" + @bridge.text(v_action) + "\"]",
                ),
              ])
            })
            let v_field : @bridge.V = @bridge.value((v_name : @bridge.V) => {
              @bridge.call(v_active_surface, "querySelector", [
                @bridge.value("[data-json-" + @bridge.text(v_name) + "]"),
              ])
            })
            let v_inspect : @bridge.V = @bridge.value((v_pointer : @bridge.V) => {
              @bridge.put(
                @bridge.invoke(v_field, [@bridge.value("pointer")]),
                "value",
                v_pointer,
              )
              |> ignore
              @bridge.call(
                @bridge.invoke(v_control, [@bridge.value("go")]),
                "click",
                [],
              )
              |> ignore
              @bridge.missing
            })
            let v_input : @bridge.V = @bridge.value((v_value : @bridge.V) => {
              @bridge.put(
                @bridge.invoke(v_field, [@bridge.value("replacement")]),
                "value",
                v_value,
              )
              |> ignore
              @bridge.invoke(v_emit.val, [
                @bridge.value("input"),
                @bridge.invoke(v_field, [@bridge.value("replacement")]),
              ])
              |> ignore
              @bridge.missing
            })
            let v_preview : @bridge.V = @bridge.value((v_value : @bridge.V) => {
              @bridge.invoke(v_input, [v_value]) |> ignore
              @bridge.call(
                @bridge.invoke(v_control, [@bridge.value("replace-review")]),
                "click",
                [],
              )
              |> ignore
              @bridge.missing
            })
            let v_reopen : @bridge.V = @bridge.value((
              arg_0 : @bridge.V,
              arg_1 : @bridge.V,
            ) => {
              let v_path : @bridge.V = @bridge.defaulted(arg_0, () => {
                @bridge.value("orders.json")
              })
              let v_text : @bridge.V = @bridge.defaulted(arg_1, () => v_fixture)
              @bridge.call(v_surface, "remove", []) |> ignore
              ({
                let destructured_6606 = @bridge.invoke(v_open, [v_path, v_text])
                ({
                  v_surface = @bridge.get(destructured_6606, "surface")
                  v_surface
                })
                |> ignore
                ({
                  v_editor = @bridge.get(destructured_6606, "editor")
                  v_editor
                })
                |> ignore
                ({
                  v_language = @bridge.get(destructured_6606, "language")
                  v_language
                })
                |> ignore
                destructured_6606
              })
              |> ignore
              @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
              |> ignore
              @bridge.missing
            })
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "copy journey keeps original subtree, previews destination and emits one ordinary draft input",
                ),
                @bridge.value(() => {
                  let v_raw : @bridge.V = @bridge.value(
                    "{\"source\":{\"id\":9007199254740993,\"n\":-0,\"s\":\"\\u0061\"},\"dest\":[]}",
                  )
                  @bridge.invoke(v_reopen, [@bridge.value("copy.json"), v_raw])
                  |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/source")])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("copy-destination")]),
                    "value",
                    @bridge.value("/dest"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("input"),
                    @bridge.invoke(v_field, [@bridge.value("copy-destination")]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_raw,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.get(v_surface, "dataset"),
                      "sourceRuntimeDirty",
                    ),
                    @bridge.missing,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("copy-source")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("9007199254740993"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("copy-before")]),
                      "textContent",
                    ),
                    @bridge.value("Destination before:\n[]"),
                  ])
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value(
                      "{\"source\":{\"id\":9007199254740993,\"n\":-0,\"s\":\"\\u0061\"},\"dest\":[{\"id\":9007199254740993,\"n\":-0,\"s\":\"\\u0061\"}]}",
                    ),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.get(v_surface, "dataset"),
                      "sourceRuntimeDirty",
                    ),
                    @bridge.value("true"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("pointer")]),
                      "value",
                    ),
                    @bridge.value("/dest/0"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("copy-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("unsaved draft"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/source")])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("replacement")]),
                      "value",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("9007199254740993"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.put(v_source_inputs, "length", @bridge.value(0))
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "copy cancellation, changed review inputs, draft, identity and availability invalidate review",
                ),
                @bridge.value(() => {
                  let v_raw : @bridge.V = @bridge.value("[1e+02,[]]")
                  let v_prepare : @bridge.V = @bridge.value(() => {
                    @bridge.invoke(v_reopen, [@bridge.value("copy.json"), v_raw])
                    |> ignore
                    @bridge.invoke(v_inspect, [@bridge.value("/0")]) |> ignore
                    @bridge.call(
                      @bridge.invoke(v_control, [@bridge.value("copy-open")]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.invoke(v_field, [
                        @bridge.value("copy-destination"),
                      ]),
                      "value",
                      @bridge.value("/1"),
                    )
                    |> ignore
                    @bridge.call(
                      @bridge.invoke(v_control, [@bridge.value("copy-review")]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                      @bridge.get(
                        @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                        "disabled",
                      ),
                      @bridge.value(false),
                    ])
                    |> ignore
                    @bridge.missing
                  })
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-cancel")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_raw,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  for
                    item_8645 in @bridge.entries(
                      @bridge.list([
                        @bridge.value("destination"),
                        @bridge.value("key"),
                        @bridge.value("position"),
                      ]),
                    ) {
                    let v_name : @bridge.V = item_8645
                    @bridge.invoke(v_prepare, []) |> ignore
                    @bridge.put(
                      @bridge.invoke(v_field, [
                        @bridge.add(@bridge.value("copy-"), v_name),
                      ]),
                      "value",
                      @bridge.add(
                        @bridge.get(
                          @bridge.invoke(v_field, [
                            @bridge.add(@bridge.value("copy-"), v_name),
                          ]),
                          "value",
                        ),
                        @bridge.value(" "),
                      ),
                    )
                    |> ignore
                    @bridge.invoke(v_emit.val, [
                      @bridge.value("input"),
                      @bridge.invoke(v_field, [
                        @bridge.add(@bridge.value("copy-"), v_name),
                      ]),
                    ])
                    |> ignore
                    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                      @bridge.get(
                        @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                        "disabled",
                      ),
                      @bridge.value(true),
                    ])
                    |> ignore
                    @bridge.invoke(v_prepare, []) |> ignore
                    @bridge.put(
                      @bridge.invoke(v_field, [
                        @bridge.add(@bridge.value("copy-"), v_name),
                      ]),
                      "value",
                      @bridge.add(
                        @bridge.get(
                          @bridge.invoke(v_field, [
                            @bridge.add(@bridge.value("copy-"), v_name),
                          ]),
                          "value",
                        ),
                        @bridge.value(" "),
                      ),
                    )
                    |> ignore
                    @bridge.call(
                      @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                      @bridge.get(v_editor, "value"),
                      v_raw,
                    ])
                    |> ignore
                    @bridge.call(@bridge.get(bindings, "assert"), "match", [
                      @bridge.get(
                        @bridge.invoke(v_field, [@bridge.value("copy-status")]),
                        "textContent",
                      ),
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("changed"),
                        @bridge.value(""),
                      ]),
                    ])
                    |> ignore
                  }
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(v_editor, "value", @bridge.value("[2,[]]"))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(v_editor, "disabled", @bridge.value(true))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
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
                      @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/1")]) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("copy-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "sourcePath",
                    @bridge.value("other.json"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("copy-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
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
                      @bridge.invoke(v_field, [@bridge.value("copy-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(
                    v_language,
                    "textContent",
                    @bridge.value("Markdown"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("copy-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("copy-destination")]),
                    "value",
                    @bridge.value("/0"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_raw,
                  ])
                  |> ignore
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.put(v_source_inputs, "length", @bridge.value(0))
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "root snapshot copy reports shortened preview and applies complete value",
                ),
                @bridge.value(() => {
                  let v_raw : @bridge.V = @bridge.add(
                    @bridge.add(
                      @bridge.value("{\"items\":[],\"text\":\""),
                      @bridge.call(@bridge.value("x"), "repeat", [
                        @bridge.value(4500),
                      ]),
                    ),
                    @bridge.value("\"}"),
                  )
                  @bridge.invoke(v_reopen, [@bridge.value("copy.json"), v_raw])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("copy-destination")]),
                    "value",
                    @bridge.value("/items"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("copy-status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("shortened"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("copy-status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("\\(root\\)"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.add(
                      @bridge.add(
                        @bridge.add(
                          @bridge.add(@bridge.value("{\"items\":["), v_raw),
                          @bridge.value("],\"text\":\""),
                        ),
                        @bridge.call(@bridge.value("x"), "repeat", [
                          @bridge.value(4500),
                        ]),
                      ),
                      @bridge.value("\"}"),
                    ),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.put(v_source_inputs, "length", @bridge.value(0))
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "failed copy adapter restores exact original draft and selection without input",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, [
                    @bridge.value("copy.json"),
                    @bridge.value("[1,[]]"),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/0")]) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("copy-destination")]),
                    "value",
                    @bridge.value("/1"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  let v_selection : @bridge.V = @bridge.list([
                    @bridge.get(v_editor, "selectionStart"),
                    @bridge.get(v_editor, "selectionEnd"),
                    @bridge.get(v_editor, "selectionDirection"),
                  ])
                  @bridge.put(
                    v_editor,
                    "setRangeText",
                    @bridge.value(() => {
                      @bridge.put(v_editor, "value", @bridge.value("partial"))
                      |> ignore
                      return @bridge.throw_error(
                        @bridge.construct(@bridge.global("Error"), [
                          @bridge.value("copy adapter refused"),
                        ]),
                      )
                    }),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value("[1,[]]"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_count,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
                    @bridge.list([
                      @bridge.get(v_editor, "selectionStart"),
                      @bridge.get(v_editor, "selectionEnd"),
                      @bridge.get(v_editor, "selectionDirection"),
                    ]),
                    v_selection,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("copy-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("copy-status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("adapter refused"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.put(v_source_inputs, "length", @bridge.value(0))
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "record ordering uses installed settings/preview/apply handlers and exactly one ordinary input",
                ),
                @bridge.value(() => {
                  let v_raw : @bridge.V = @bridge.value(
                    "{\"steps\":[{\"n\":2,\"id\":\"\\u0061\"},{\"n\":1,\"id\":9007199254740993},{\"n\":1,\"id\":-0}]}",
                  )
                  @bridge.invoke(v_reopen, [
                    @bridge.value("ordering.json"),
                    v_raw,
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/steps")]) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("order-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  for
                    item_11959 in @bridge.entries(
                      @bridge.list([
                        @bridge.list([
                          @bridge.value("field"),
                          @bridge.value("/n"),
                        ]),
                        @bridge.list([
                          @bridge.value("type"),
                          @bridge.value("number"),
                        ]),
                        @bridge.list([
                          @bridge.value("direction"),
                          @bridge.value("asc"),
                        ]),
                        @bridge.list([
                          @bridge.value("missing"),
                          @bridge.value("error"),
                        ]),
                      ]),
                    ) {
                    let group_11970 : @bridge.V = item_11959
                    let v_name : @bridge.V = @bridge.get(group_11970, "0")
                    let v_value : @bridge.V = @bridge.get(group_11970, "1")
                    @bridge.put(
                      @bridge.invoke(v_field, [
                        @bridge.add(@bridge.value("order-"), v_name),
                      ]),
                      "value",
                      v_value,
                    )
                    |> ignore
                    @bridge.invoke(v_emit.val, [
                      @bridge.value("input"),
                      @bridge.invoke(v_field, [
                        @bridge.add(@bridge.value("order-"), v_name),
                      ]),
                    ])
                    |> ignore
                  }
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("order-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_raw,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("order-status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("1, 2, 0"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("order-preview")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Before:"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("order-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value(
                      "{\"steps\":[{\"n\":1,\"id\":9007199254740993},{\"n\":1,\"id\":-0},{\"n\":2,\"id\":\"\\u0061\"}]}",
                    ),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.get(v_surface, "dataset"),
                      "sourceRuntimeDirty",
                    ),
                    @bridge.value("true"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("pointer")]),
                      "value",
                    ),
                    @bridge.value("/steps"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("order-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("order-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.put(v_source_inputs, "length", @bridge.value(0))
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "ordering cancellation, stale settings/source/pointer/identity, disabled and failed editor refuse safely",
                ),
                @bridge.value(() => {
                  let v_raw : @bridge.V = @bridge.value("[{\"n\":2},{\"n\":1}]")
                  let v_prepare : @bridge.V = @bridge.value(() => {
                    @bridge.invoke(v_reopen, [
                      @bridge.value("order.json"),
                      v_raw,
                    ])
                    |> ignore
                    @bridge.call(
                      @bridge.invoke(v_control, [@bridge.value("order-open")]),
                      "click",
                      [],
                    )
                    |> ignore
                    for
                      item_13167 in @bridge.entries(
                        @bridge.list([
                          @bridge.list([
                            @bridge.value("field"),
                            @bridge.value("/n"),
                          ]),
                          @bridge.list([
                            @bridge.value("type"),
                            @bridge.value("number"),
                          ]),
                          @bridge.list([
                            @bridge.value("direction"),
                            @bridge.value("asc"),
                          ]),
                          @bridge.list([
                            @bridge.value("missing"),
                            @bridge.value("error"),
                          ]),
                        ]),
                      ) {
                      let group_13178 : @bridge.V = item_13167
                      let v_name : @bridge.V = @bridge.get(group_13178, "0")
                      let v_value : @bridge.V = @bridge.get(group_13178, "1")
                      @bridge.put(
                        @bridge.invoke(v_field, [
                          @bridge.add(@bridge.value("order-"), v_name),
                        ]),
                        "value",
                        v_value,
                      )
                      |> ignore
                    }
                    @bridge.call(
                      @bridge.invoke(v_control, [@bridge.value("order-review")]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                      @bridge.get(
                        @bridge.invoke(v_control, [@bridge.value("order-apply")]),
                        "disabled",
                      ),
                      @bridge.value(false),
                    ])
                    |> ignore
                    @bridge.missing
                  })
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("order-cancel")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_raw,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("order-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  for
                    item_13548 in @bridge.entries(
                      @bridge.list([
                        @bridge.value("field"),
                        @bridge.value("type"),
                        @bridge.value("direction"),
                        @bridge.value("missing"),
                      ]),
                    ) {
                    let v_name : @bridge.V = item_13548
                    @bridge.invoke(v_prepare, []) |> ignore
                    @bridge.put(
                      @bridge.invoke(v_field, [
                        @bridge.add(@bridge.value("order-"), v_name),
                      ]),
                      "value",
                      @bridge.add(
                        @bridge.get(
                          @bridge.invoke(v_field, [
                            @bridge.add(@bridge.value("order-"), v_name),
                          ]),
                          "value",
                        ),
                        @bridge.value(" "),
                      ),
                    )
                    |> ignore
                    @bridge.invoke(v_emit.val, [
                      @bridge.value("input"),
                      @bridge.invoke(v_field, [
                        @bridge.add(@bridge.value("order-"), v_name),
                      ]),
                    ])
                    |> ignore
                    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                      @bridge.get(
                        @bridge.invoke(v_control, [@bridge.value("order-apply")]),
                        "disabled",
                      ),
                      @bridge.value(true),
                    ])
                    |> ignore
                    @bridge.invoke(v_prepare, []) |> ignore
                    @bridge.put(
                      @bridge.invoke(v_field, [
                        @bridge.add(@bridge.value("order-"), v_name),
                      ]),
                      "value",
                      @bridge.add(
                        @bridge.get(
                          @bridge.invoke(v_field, [
                            @bridge.add(@bridge.value("order-"), v_name),
                          ]),
                          "value",
                        ),
                        @bridge.value(" "),
                      ),
                    )
                    |> ignore
                    @bridge.call(
                      @bridge.invoke(v_control, [@bridge.value("order-apply")]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                      @bridge.get(v_editor, "value"),
                      v_raw,
                    ])
                    |> ignore
                    @bridge.call(@bridge.get(bindings, "assert"), "match", [
                      @bridge.get(
                        @bridge.invoke(v_field, [@bridge.value("order-status")]),
                        "textContent",
                      ),
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("changed"),
                        @bridge.value(""),
                      ]),
                    ])
                    |> ignore
                  }
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.value("[{\"n\":3},{\"n\":1}]"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("order-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(v_editor, "disabled", @bridge.value(true))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("order-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/0")]) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("order-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "sourcePath",
                    @bridge.value("other.json"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("order-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.put(
                    v_editor,
                    "setRangeText",
                    @bridge.value(() => {
                      @bridge.put(v_editor, "value", @bridge.value("broken"))
                      |> ignore
                      return @bridge.throw_error(
                        @bridge.construct(@bridge.global("Error"), [
                          @bridge.value("simulated editor refusal"),
                        ]),
                      )
                    }),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("order-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_raw,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_count,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("order-status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("refusal"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(
                    v_language,
                    "textContent",
                    @bridge.value("Markdown"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("order-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.put(v_source_inputs, "length", @bridge.value(0))
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "move journey previews both locations, applies once and inspects shifted destination",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, [
                    @bridge.value("creator.json"),
                    @bridge.value("[1e+02,{\"steps\":[-0]}]"),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/0")]) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("move-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("move-destination")]),
                    "value",
                    @bridge.value("/1/steps"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("input"),
                    @bridge.invoke(v_field, [@bridge.value("move-destination")]),
                  ])
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("move-position")]),
                    "value",
                    @bridge.value("1"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("input"),
                    @bridge.invoke(v_field, [@bridge.value("move-position")]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("move-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("move-source")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Source container before removal"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("move-destination-preview"),
                      ]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("After insertion \\(final\\)"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value("[1e+02,{\"steps\":[-0]}]"),
                  ])
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("move-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value("[{\"steps\":[-0,1e+02]}]"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("pointer")]),
                      "value",
                    ),
                    @bridge.value("/0/steps/1"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("move-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("move-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.put(v_source_inputs, "length", @bridge.value(0))
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "move cancel, changed fields, changed source and disabled editor keep draft intact",
                ),
                @bridge.value(() => {
                  let v_raw : @bridge.V = @bridge.value("{\"steps\":[0,1]}")
                  let v_prepare : @bridge.V = @bridge.value(() => {
                    @bridge.invoke(v_reopen, [
                      @bridge.value("creator.json"),
                      v_raw,
                    ])
                    |> ignore
                    @bridge.invoke(v_inspect, [@bridge.value("/steps/0")])
                    |> ignore
                    @bridge.call(
                      @bridge.invoke(v_control, [@bridge.value("move-open")]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.invoke(v_field, [@bridge.value("move-position")]),
                      "value",
                      @bridge.value("1"),
                    )
                    |> ignore
                    @bridge.invoke(v_emit.val, [
                      @bridge.value("input"),
                      @bridge.invoke(v_field, [@bridge.value("move-position")]),
                    ])
                    |> ignore
                    @bridge.call(
                      @bridge.invoke(v_control, [@bridge.value("move-review")]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.missing
                  })
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("move-cancel")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_raw,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("move-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("move-position")]),
                    "value",
                    @bridge.value("0"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("input"),
                    @bridge.invoke(v_field, [@bridge.value("move-position")]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("move-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("move-position")]),
                    "value",
                    @bridge.value("0"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("move-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_raw,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("move-status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.value("{\"steps\":[2,1]}"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("move-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(v_editor, "disabled", @bridge.value(true))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("move-review")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("move-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/steps/1")])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("move-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_prepare, []) |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "sourcePath",
                    @bridge.value("other.json"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("move-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.put(v_source_inputs, "length", @bridge.value(0))
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "removal previews and edits the installed draft and returns to parent",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, [
                    @bridge.value("remove.json"),
                    @bridge.value("{\"items\":[1e+02,-0,9007199254740993123]}"),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/items/1")])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("remove-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("remove-preview")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Before:"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("remove-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value("{\"items\":[1e+02,9007199254740993123]}"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("pointer")]),
                      "value",
                    ),
                    @bridge.value("/items"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("remove-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/items/0")])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("remove-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.value("{\"items\":[5]}"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("remove-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.put(v_source_inputs, "length", @bridge.value(0))
                  |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "sample correction previews exact before/after then emits one editor edit; repeated apply does nothing",
                ),
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.checked_invoke(v_inspect, [
                      @bridge.value("/orders/0/details/paid"),
                    ])
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [
                        @bridge.value("replace-open"),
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
                          @bridge.checked_invoke(v_field, [
                            @bridge.value("replacement"),
                          ]),
                          "value",
                        ),
                        @bridge.value("false"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_field, [
                            @bridge.value("replacement-section"),
                          ]),
                          "hidden",
                        ),
                        @bridge.value(false),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(@bridge.global("document"), "activeElement"),
                        @bridge.checked_invoke(v_field, [
                          @bridge.value("replacement"),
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
                            @bridge.value("replace-apply"),
                          ]),
                          "disabled",
                        ),
                        @bridge.value(true),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [
                        @bridge.value("replace-review"),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_field, [
                            @bridge.value("replacement-status"),
                          ]),
                          "textContent",
                        ),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("No change"),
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
                            @bridge.value("replace-apply"),
                          ]),
                          "disabled",
                        ),
                        @bridge.value(true),
                      ],
                    )
                    |> ignore
                    @bridge.checked_invoke(v_preview, [@bridge.value(" true ")])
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
                      [@bridge.get(v_source_inputs, "length"), @bridge.value(0)],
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
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_field, [
                            @bridge.value("replacement-before"),
                          ]),
                          "textContent",
                        ),
                        @bridge.value("Before (boolean):\nfalse"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_field, [
                            @bridge.value("replacement-after"),
                          ]),
                          "textContent",
                        ),
                        @bridge.value("After (boolean):\ntrue"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_field, [
                            @bridge.value("replacement-status"),
                          ]),
                          "textContent",
                        ),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("\\/orders\\/0\\/details\\/paid"),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.checked_invoke(v_field, [@bridge.value("pointer")]),
                      "value",
                      @bridge.value("/orders/1/amount"),
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [
                        @bridge.value("replace-apply"),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(v_editor, "value"),
                        @bridge.checked_call(v_fixture, "replace", [
                          @bridge.value("\"paid\": false"),
                          @bridge.value("\"paid\": true"),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [@bridge.get(v_source_inputs, "length"), @bridge.value(1)],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          v_source_inputs,
                          @bridge.text(@bridge.value(0)),
                        ),
                        @bridge.get(v_editor, "value"),
                      ],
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
                        @bridge.value("true"),
                      ],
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
                        @bridge.value("true"),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_field, [
                            @bridge.value("replacement-section"),
                          ]),
                          "hidden",
                        ),
                        @bridge.value(true),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "match",
                      [
                        @bridge.get(
                          @bridge.checked_invoke(v_field, [
                            @bridge.value("status"),
                          ]),
                          "textContent",
                        ),
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value(
                            "Replaced \\/orders\\/0\\/details\\/paid in the unsaved draft",
                          ),
                          @bridge.value(""),
                        ]),
                      ],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_control, [
                        @bridge.value("replace-apply"),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(bindings, "assert"),
                      "equal",
                      [@bridge.get(v_source_inputs, "length"), @bridge.value(1)],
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
                        @bridge.resolve(
                          @bridge.checked_call(
                            @bridge.get(
                              @bridge.checked_call(v_downloads.val, "at", [
                                @bridge.value(-@bridge.number(@bridge.value(1))),
                              ]),
                              "blob",
                            ),
                            "text",
                            [],
                          ),
                        ),
                        @bridge.value("true"),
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
                  "cancel and invalid replacement leave source and input history untouched; correction remains possible",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/orders/0/details")])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  let v_before : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.invoke(v_preview, [@bridge.value("{\"paid\":true,}")])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-status"),
                      ]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("strict JSON value"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_fixture,
                  ])
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("{\"paid\":true}")])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-cancel")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_fixture,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_before,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-section"),
                      ]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("replacement")]),
                      "value",
                    ),
                    @bridge.value(""),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("{\"paid\":true}")])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.call(v_fixture, "replace", [
                      @bridge.value(
                        "{ \"paid\": false, \"note\": \"\\u4e2D\" }",
                      ),
                      @bridge.value("{\"paid\":true}"),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_before, @bridge.value(1)),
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
                  "editing replacement or source requires a new preview before any apply",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_inspect, [
                    @bridge.value("/orders/0/details/paid"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("true")]) |> ignore
                  @bridge.invoke(v_input, [@bridge.value("null")]) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("replacement")]),
                    "value",
                    @bridge.value("false"),
                  )
                  |> ignore
                  let v_before : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-status"),
                      ]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_fixture,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_before,
                  ])
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("true")]) |> ignore
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.call(v_fixture, "replace", [
                      @bridge.value("12.50"),
                      @bridge.value("25.00"),
                    ]),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("replacement")]),
                      "value",
                    ),
                    @bridge.value("true"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-status"),
                      ]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Draft or editor availability changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "ok", [
                    @bridge.call(@bridge.get(v_editor, "value"), "includes", [
                      @bridge.value("25.00"),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "ok", [
                    @bridge.call(@bridge.get(v_editor, "value"), "includes", [
                      @bridge.value("\"paid\": true"),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("null")]) |> ignore
                  @bridge.put(v_editor, "value", v_fixture) |> ignore
                  let v_unchanged_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_fixture,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_unchanged_count,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Draft changed"),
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
                  "target changes and unavailable editors clear or invalidate review without editing",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/orders/0")])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("null")]) |> ignore
                  @bridge.put(v_editor, "disabled", @bridge.value(true))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("replacement")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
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
                      @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/orders/1")])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-section"),
                      ]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("replacement")]),
                      "value",
                    ),
                    @bridge.value(""),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("[]")]) |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "sourcePath",
                    @bridge.value("different.json"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-section"),
                      ]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("null")]) |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "workspaceId",
                    @bridge.value("different-book"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-section"),
                      ]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("null")]) |> ignore
                  @bridge.put(
                    v_language,
                    "textContent",
                    @bridge.value("Plain text"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.put(v_language, "textContent", @bridge.value("JSON"))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-section"),
                      ]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("null")]) |> ignore
                  let v_old_apply : @bridge.V = @bridge.invoke(v_control, [
                    @bridge.value("replace-apply"),
                  ])
                  let v_before : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.invoke(v_reopen, [
                    @bridge.value("orders.json"),
                    @bridge.value("{\"new\":false}"),
                  ])
                  |> ignore
                  @bridge.call(v_old_apply, "click", []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value("{\"new\":false}"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_before,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-section"),
                      ]),
                      "hidden",
                    ),
                    @bridge.value(true),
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
                  "large root replacement reports shortened previews but applies full exact value",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, [
                    @bridge.value("array.json"),
                    @bridge.value(" [0, 1] \n"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  let v_replacement : @bridge.V = @bridge.add(
                    @bridge.add(
                      @bridge.value("{\"label\":\""),
                      @bridge.call(@bridge.value("x"), "repeat", [
                        @bridge.value(4500),
                      ]),
                    ),
                    @bridge.value("\",\"id\":900719925474099312345}"),
                  )
                  @bridge.invoke(v_preview, [v_replacement]) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-status"),
                      ]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Preview shortened"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-status"),
                      ]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("\\(root\\)"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  let v_before : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value(" " + @bridge.text(v_replacement) + " \n"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_before, @bridge.value(1)),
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
                  "mounted insertion previews then emits one ordinary draft event at first, middle and last positions",
                ),
                @bridge.value(() => {
                  for
                    item_25022 in @bridge.entries(
                      @bridge.list([
                        @bridge.list([
                          @bridge.value("[1e+02, 3]"),
                          @bridge.value(""),
                          @bridge.list([
                            @bridge.value("[2.00,1e+02, 3]"),
                            @bridge.value("[1e+02, 2.00,3]"),
                            @bridge.value("[1e+02, 3,2.00]"),
                          ]),
                        ]),
                        @bridge.list([
                          @bridge.value("{\"a\":1e+02, \"b\":3}"),
                          @bridge.value("c"),
                          @bridge.list([
                            @bridge.value("{\"c\": 2.00,\"a\":1e+02, \"b\":3}"),
                            @bridge.value("{\"a\":1e+02, \"c\": 2.00,\"b\":3}"),
                            @bridge.value("{\"a\":1e+02, \"b\":3,\"c\": 2.00}"),
                          ]),
                        ]),
                      ]),
                    ) {
                    let group_25033 : @bridge.V = item_25022
                    let v_text : @bridge.V = @bridge.get(group_25033, "0")
                    let v_key : @bridge.V = @bridge.get(group_25033, "1")
                    let v_expected : @bridge.V = @bridge.get(group_25033, "2")
                    let mut v_position : @bridge.V = @bridge.value(0)
                    while @bridge.truth(
                            @bridge.value(
                              @bridge.compare(v_position, @bridge.value(3), "<"),
                            ),
                          ) {
                      @bridge.invoke(v_reopen, [
                        @bridge.value("insert.json"),
                        v_text,
                      ])
                      |> ignore
                      @bridge.call(
                        @bridge.invoke(v_control, [@bridge.value("insert-open")]),
                        "click",
                        [],
                      )
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(
                          @bridge.invoke(v_field, [
                            @bridge.value("insert-section"),
                          ]),
                          "hidden",
                        ),
                        @bridge.value(false),
                      ])
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(
                          @bridge.invoke(v_field, [
                            @bridge.value("insert-position"),
                          ]),
                          "value",
                        ),
                        @bridge.value("2"),
                      ])
                      |> ignore
                      @bridge.put(
                        @bridge.invoke(v_field, [@bridge.value("insert-key")]),
                        "value",
                        v_key,
                      )
                      |> ignore
                      @bridge.put(
                        @bridge.invoke(v_field, [
                          @bridge.value("insert-position"),
                        ]),
                        "value",
                        @bridge.invoke(@bridge.global("String"), [v_position]),
                      )
                      |> ignore
                      @bridge.put(
                        @bridge.invoke(v_field, [@bridge.value("insert-value")]),
                        "value",
                        @bridge.value("2.00"),
                      )
                      |> ignore
                      @bridge.invoke(v_emit.val, [
                        @bridge.value("input"),
                        @bridge.invoke(v_field, [@bridge.value("insert-value")]),
                      ])
                      |> ignore
                      @bridge.call(
                        @bridge.invoke(v_control, [
                          @bridge.value("insert-review"),
                        ]),
                        "click",
                        [],
                      )
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(
                          @bridge.invoke(v_field, [
                            @bridge.value("insert-before"),
                          ]),
                          "textContent",
                        ),
                        @bridge.value("Before:\n" + @bridge.text(v_text) + ""),
                      ])
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(
                          @bridge.invoke(v_field, [
                            @bridge.value("insert-after"),
                          ]),
                          "textContent",
                        ),
                        @bridge.value(
                          "After:\n" +
                          @bridge.text(
                            @bridge.get(v_expected, @bridge.text(v_position)),
                          ) +
                          "",
                        ),
                      ])
                      |> ignore
                      let v_count : @bridge.V = @bridge.get(
                        v_source_inputs, "length",
                      )
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(v_editor, "value"),
                        v_text,
                      ])
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(
                          @bridge.get(v_surface, "dataset"),
                          "sourceRuntimeDirty",
                        ),
                        @bridge.missing,
                      ])
                      |> ignore
                      @bridge.call(
                        @bridge.invoke(v_control, [
                          @bridge.value("insert-apply"),
                        ]),
                        "click",
                        [],
                      )
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(v_editor, "value"),
                        @bridge.get(v_expected, @bridge.text(v_position)),
                      ])
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(v_source_inputs, "length"),
                        @bridge.add(v_count, @bridge.value(1)),
                      ])
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(
                          @bridge.get(v_surface, "dataset"),
                          "sourceRuntimeDirty",
                        ),
                        @bridge.value("true"),
                      ])
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(
                          @bridge.invoke(v_field, [
                            @bridge.value("insert-section"),
                          ]),
                          "hidden",
                        ),
                        @bridge.value(true),
                      ])
                      |> ignore
                      @bridge.call(
                        @bridge.invoke(v_control, [
                          @bridge.value("insert-apply"),
                        ]),
                        "click",
                        [],
                      )
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(v_source_inputs, "length"),
                        @bridge.add(v_count, @bridge.value(1)),
                      ])
                      |> ignore
                      @bridge.invoke(v_inspect, [
                        if @bridge.truth(
                            @bridge.call(v_text, "startsWith", [
                              @bridge.value("["),
                            ]),
                          ) {
                          @bridge.value("/" + @bridge.text(v_position) + "")
                        } else {
                          @bridge.value("/c")
                        },
                      ])
                      |> ignore
                      @bridge.call(
                        @bridge.invoke(v_control, [
                          @bridge.value("replace-open"),
                        ]),
                        "click",
                        [],
                      )
                      |> ignore
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        @bridge.get(
                          @bridge.invoke(v_field, [@bridge.value("replacement")]),
                          "value",
                        ),
                        @bridge.value("2.00"),
                      ])
                      |> ignore
                      ({
                        let prior = v_position
                        ({
                          v_position = @bridge.add(v_position, @bridge.value(1))
                          v_position
                        })
                        |> ignore
                        prior
                      })
                      |> ignore
                    }
                  }
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "mounted insertion invalidates previews on edits, target and file changes; rejects duplicate keys",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, [
                    @bridge.value("insert.json"),
                    @bridge.value("{\"a\":[],\"b\":0}"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("insert-key")]),
                    "value",
                    @bridge.value("a"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("insert-value")]),
                    "value",
                    @bridge.value("1"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("insert-status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("decoded key"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("insert-key")]),
                    "value",
                    @bridge.value("c"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("input"),
                    @bridge.invoke(v_field, [@bridge.value("insert-key")]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("insert-position")]),
                    "value",
                    @bridge.value("0"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("input"),
                    @bridge.invoke(v_field, [@bridge.value("insert-position")]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("insert-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("insert-value")]),
                    "value",
                    @bridge.value("2"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("insert-status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value("{\"a\":[],\"b\":0}"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.value("{\"a\":[],\"b\":1}"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("insert-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(v_editor, "disabled", @bridge.value(true))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("insert-apply")]),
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
                      @bridge.invoke(v_control, [@bridge.value("insert-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/a")]) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("insert-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("insert-value")]),
                    "value",
                    @bridge.value("true"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-cancel")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("insert-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("insert-value")]),
                    "value",
                    @bridge.value("true"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "sourcePath",
                    @bridge.value("another.json"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("insert-section")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, [@bridge.value("/b")]) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("insert-open")]),
                      "disabled",
                    ),
                    @bridge.value(true),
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
                  "mounted insertion failed adapter restores exact source without a draft event",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, [
                    @bridge.value("insert.json"),
                    @bridge.value("[1]"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("insert-value")]),
                    "value",
                    @bridge.value("true"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  let v_selection : @bridge.V = @bridge.list([
                    @bridge.get(v_editor, "selectionStart"),
                    @bridge.get(v_editor, "selectionEnd"),
                    @bridge.get(v_editor, "selectionDirection"),
                  ])
                  @bridge.put(
                    v_editor,
                    "setRangeText",
                    @bridge.value(() => {
                      @bridge.put(v_editor, "value", @bridge.value("partial"))
                      |> ignore
                      return @bridge.throw_error(
                        @bridge.construct(@bridge.global("Error"), [
                          @bridge.value("insertion refused"),
                        ]),
                      )
                    }),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("insert-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value("[1]"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_count,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
                    @bridge.list([
                      @bridge.get(v_editor, "selectionStart"),
                      @bridge.get(v_editor, "selectionEnd"),
                      @bridge.get(v_editor, "selectionDirection"),
                    ]),
                    v_selection,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("insert-status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("insertion refused"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("insert-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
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
                  "CSV derived column production preview Apply Undo and cancellation preserve ordinary draft semantics",
                ),
                @bridge.value(() => {
                  let v_original : @bridge.V = @bridge.value(
                    "id,value\n001, A:: B \n002,C\n",
                  )
                  @bridge.invoke(v_reopen, [
                    @bridge.value("orders.csv"),
                    v_original,
                  ])
                  |> ignore
                  @bridge.put(
                    v_language,
                    "textContent",
                    @bridge.value("Plain text"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  let v_f : @bridge.V = @bridge.value((v_name : @bridge.V) => {
                    @bridge.call(v_active_surface, "querySelector", [
                      @bridge.value(
                        "[data-table-derive-" + @bridge.text(v_name) + "]",
                      ),
                    ])
                  })
                  let v_b : @bridge.V = @bridge.value((v_name : @bridge.V) => {
                    @bridge.call(v_active_surface, "querySelector", [
                      @bridge.value(
                        "[data-action=\"source-table-derive-" +
                        @bridge.text(v_name) +
                        "\"]",
                      ),
                    ])
                  })
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("column")]),
                    "value",
                    @bridge.value("value"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("delimiter")]),
                    "value",
                    @bridge.value("::"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("part")]),
                    "value",
                    @bridge.value("2"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("name")]),
                    "value",
                    @bridge.value("key"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("trim")]),
                    "checked",
                    @bridge.value(true),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_original,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_f, [@bridge.value("preview")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("\"derived\": \"B\""),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(v_editor, "value"),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("\"001\",\" A:: B \",\"B\""),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.get(v_surface, "dataset"),
                      "sourceRuntimeDirty",
                    ),
                    @bridge.value("true"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("undo")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_original,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(2)),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_b, [@bridge.value("undo")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("cancel")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_original,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_b, [@bridge.value("apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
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
                  "derived Apply and Undo work through real-textarea newline normalization",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, [
                    @bridge.value("normalized.csv"),
                    @bridge.value(""),
                  ])
                  |> ignore
                  @bridge.put(
                    v_language,
                    "textContent",
                    @bridge.value("Plain text"),
                  )
                  |> ignore
                  let mut v_normalized : @bridge.V = @bridge.value("")
                  @bridge.call(@bridge.global("Object"), "defineProperty", [
                    v_editor,
                    @bridge.value("value"),
                    @bridge.object([
                      ("get", @bridge.value(() => { return v_normalized })),
                      (
                        "set",
                        @bridge.value((v_value : @bridge.V) => {
                          ({
                            v_normalized = @bridge.call(
                              @bridge.invoke(@bridge.global("String"), [v_value]),
                              "replace",
                              [
                                @bridge.construct(@bridge.global("RegExp"), [
                                  @bridge.value("\\r\\n?"),
                                  @bridge.value("g"),
                                ]),
                                @bridge.value("\n"),
                              ],
                            )
                            v_normalized
                          })
                          |> ignore
                          @bridge.missing
                        }),
                      ),
                      ("configurable", @bridge.value(true)),
                    ]),
                  ])
                  |> ignore
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.value("id,value\r\n001,\"A|B\r\nC\"\r\n"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  let v_original : @bridge.V = @bridge.get(v_editor, "value")
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  let v_f : @bridge.V = @bridge.value((v_name : @bridge.V) => {
                    @bridge.call(v_active_surface, "querySelector", [
                      @bridge.value(
                        "[data-table-derive-" + @bridge.text(v_name) + "]",
                      ),
                    ])
                  })
                  let v_b : @bridge.V = @bridge.value((v_name : @bridge.V) => {
                    @bridge.call(v_active_surface, "querySelector", [
                      @bridge.value(
                        "[data-action=\"source-table-derive-" +
                        @bridge.text(v_name) +
                        "\"]",
                      ),
                    ])
                  })
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("column")]),
                    "value",
                    @bridge.value("value"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("delimiter")]),
                    "value",
                    @bridge.value("|"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("part")]),
                    "value",
                    @bridge.value("2"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("name")]),
                    "value",
                    @bridge.value("key"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value(
                      "\"id\",\"value\",\"key\"\n\"001\",\"A|B\nC\",\"B\nC\"\n",
                    ),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_f, [@bridge.value("status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("applied"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_b, [@bridge.value("undo")]),
                      "disabled",
                    ),
                    @bridge.value(false),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("undo")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_original,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(2)),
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
                  "derived column rejects stale settings, draft, file identity and unavailable editors",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, [
                    @bridge.value("sample.tsv"),
                    @bridge.value("id\tvalue\n001\t A|B \n"),
                  ])
                  |> ignore
                  @bridge.put(
                    v_language,
                    "textContent",
                    @bridge.value("Plain text"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  let v_f : @bridge.V = @bridge.value((v_name : @bridge.V) => {
                    @bridge.call(v_active_surface, "querySelector", [
                      @bridge.value(
                        "[data-table-derive-" + @bridge.text(v_name) + "]",
                      ),
                    ])
                  })
                  let v_b : @bridge.V = @bridge.value((v_name : @bridge.V) => {
                    @bridge.call(v_active_surface, "querySelector", [
                      @bridge.value(
                        "[data-action=\"source-table-derive-" +
                        @bridge.text(v_name) +
                        "\"]",
                      ),
                    ])
                  })
                  let v_configure : @bridge.V = @bridge.value(() => {
                    @bridge.put(
                      @bridge.invoke(v_f, [@bridge.value("column")]),
                      "value",
                      @bridge.value("value"),
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.invoke(v_f, [@bridge.value("delimiter")]),
                      "value",
                      @bridge.value("|"),
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.invoke(v_f, [@bridge.value("name")]),
                      "value",
                      @bridge.value("key"),
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.invoke(v_f, [@bridge.value("part")]),
                      "value",
                      @bridge.value("2"),
                    )
                    |> ignore
                    @bridge.missing
                  })
                  @bridge.invoke(v_configure, []) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("part")]),
                    "value",
                    @bridge.value("1"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_f, [@bridge.value("status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("name")]),
                    "value",
                    @bridge.value("other"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("input"),
                    @bridge.invoke(v_f, [@bridge.value("name")]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_b, [@bridge.value("apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(v_editor, "disabled", @bridge.value(true))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_b, [@bridge.value("apply")]),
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
                      @bridge.invoke(v_b, [@bridge.value("apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_configure, []) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(v_editor, "value"),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("\"001\"\\t\" A\\|B \"\\t\"B \""),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.add(
                      @bridge.get(v_editor, "value"),
                      @bridge.value("\n"),
                    ),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_b, [@bridge.value("undo")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "sourcePath",
                    @bridge.value("other.tsv"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_b, [@bridge.value("apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_f, [@bridge.value("column")]),
                      "value",
                    ),
                    @bridge.value(""),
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
                  "derived column editor failure rolls back bytes and selection without input event",
                ),
                @bridge.value(() => {
                  let v_original : @bridge.V = @bridge.value("value\na:b\n")
                  @bridge.invoke(v_reopen, [
                    @bridge.value("fail.csv"),
                    v_original,
                  ])
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  let v_f : @bridge.V = @bridge.value((v_name : @bridge.V) => {
                    @bridge.call(v_active_surface, "querySelector", [
                      @bridge.value(
                        "[data-table-derive-" + @bridge.text(v_name) + "]",
                      ),
                    ])
                  })
                  let v_b : @bridge.V = @bridge.value((v_name : @bridge.V) => {
                    @bridge.call(v_active_surface, "querySelector", [
                      @bridge.value(
                        "[data-action=\"source-table-derive-" +
                        @bridge.text(v_name) +
                        "\"]",
                      ),
                    ])
                  })
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("column")]),
                    "value",
                    @bridge.value("value"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("delimiter")]),
                    "value",
                    @bridge.value(":"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("part")]),
                    "value",
                    @bridge.value("2"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.invoke(v_f, [@bridge.value("name")]),
                    "value",
                    @bridge.value("key"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("review")]),
                    "click",
                    [],
                  )
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  let v_selection : @bridge.V = @bridge.list([
                    @bridge.get(v_editor, "selectionStart"),
                    @bridge.get(v_editor, "selectionEnd"),
                    @bridge.get(v_editor, "selectionDirection"),
                  ])
                  @bridge.put(
                    v_editor,
                    "setRangeText",
                    @bridge.value(() => {
                      @bridge.put(v_editor, "value", @bridge.value("partial"))
                      |> ignore
                      return @bridge.throw_error(
                        @bridge.invoke(@bridge.global("Error"), [
                          @bridge.value("table adapter failed"),
                        ]),
                      )
                    }),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_b, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_original,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_count,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
                    @bridge.list([
                      @bridge.get(v_editor, "selectionStart"),
                      @bridge.get(v_editor, "selectionEnd"),
                      @bridge.get(v_editor, "selectionDirection"),
                    ]),
                    v_selection,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_f, [@bridge.value("status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("table adapter failed"),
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
                  "failed editor insertion restores exact draft and selection without reporting success",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_inspect, [
                    @bridge.value("/orders/0/details/paid"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-open")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("true")]) |> ignore
                  let v_selection : @bridge.V = @bridge.list([
                    @bridge.get(v_editor, "selectionStart"),
                    @bridge.get(v_editor, "selectionEnd"),
                    @bridge.get(v_editor, "selectionDirection"),
                  ])
                  let v_before : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.put(
                    v_editor,
                    "setRangeText",
                    @bridge.value(() => {
                      @bridge.put(v_editor, "value", @bridge.value("partial"))
                      |> ignore
                      return @bridge.throw_error(
                        @bridge.construct(@bridge.global("Error"), [
                          @bridge.value("adapter insertion refused"),
                        ]),
                      )
                    }),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    v_fixture,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_before,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
                    @bridge.list([
                      @bridge.get(v_editor, "selectionStart"),
                      @bridge.get(v_editor, "selectionEnd"),
                      @bridge.get(v_editor, "selectionDirection"),
                    ]),
                    v_selection,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-status"),
                      ]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("adapter insertion refused"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [
                        @bridge.value("replacement-section"),
                      ]),
                      "hidden",
                    ),
                    @bridge.value(false),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("replace-apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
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
