///|
/// ui/rabbita-desk/source-json-explorer-dom.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed editor explores, selects, downloads and refreshes exact JSON draft values",
    ),
    @bridge.value(() => {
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
        let mut v_active_surface : @bridge.V = @bridge.missing
        v_emit.val = @bridge.value((
          v_type : @bridge.V,
          v_target : @bridge.V,
          arg_2 : @bridge.V,
        ) => {
          let v_rest : @bridge.V = @bridge.defaulted(arg_2, () => {
            @bridge.object([])
          })
          let v_event : @bridge.V = {
            let object_616 = @bridge.object([])
            @bridge.put(object_616, "target", v_target) |> ignore
            @bridge.put(object_616, "key", @bridge.value("")) |> ignore
            @bridge.put(
              object_616,
              "preventDefault",
              @bridge.value(() => {
                @bridge.put(object_616, "prevented", @bridge.value(true))
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_616, v_rest,
            ])
            |> ignore
            object_616
          }
          for
            item_690 in @bridge.entries(
              @bridge.alternative(@bridge.call(v_listeners, "get", [v_type]), () => {
                @bridge.list([])
              }),
            ) {
            let v_fn : @bridge.V = item_690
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
          let instance_864 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_864,
            "setAttribute",
            @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
              @bridge.put(
                @bridge.get(instance_864, "attrs"),
                @bridge.text(v_key),
                v_value,
              )
              |> ignore
              if @bridge.truth(
                  @bridge.call(v_key, "startsWith", [@bridge.value("data-")]),
                ) {
                @bridge.put(
                  @bridge.get(instance_864, "dataset"),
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
            instance_864,
            "removeAttribute",
            @bridge.value((v_key : @bridge.V) => {
              @bridge.remove(
                @bridge.get(instance_864, "attrs"),
                @bridge.text(v_key),
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_864,
            "append",
            @bridge.variadic(
              @bridge.value((v_nodes : @bridge.V) => {
                for item_1354 in @bridge.entries(v_nodes) {
                  let v_node : @bridge.V = item_1354
                  @bridge.put(v_node, "parentElement", instance_864) |> ignore
                  @bridge.call(@bridge.get(instance_864, "children"), "push", [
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
            instance_864,
            "replaceChildren",
            @bridge.variadic(
              @bridge.value((v_nodes : @bridge.V) => {
                @bridge.put(instance_864, "children", @bridge.list([]))
                |> ignore
                @bridge.call(
                  instance_864,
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
            instance_864,
            "remove",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(instance_864, "parentElement"),
                "children",
                @bridge.call(
                  @bridge.get(
                    @bridge.get(instance_864, "parentElement"),
                    "children",
                  ),
                  "filter",
                  [
                    @bridge.value((v_child : @bridge.V) => {
                      @bridge.value(!@bridge.equal(v_child, instance_864))
                    }),
                  ],
                ),
              )
              |> ignore
              @bridge.put(instance_864, "isConnected", @bridge.value(false))
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_864,
            "matches",
            @bridge.value((v_selector : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_selector, @bridge.value(".source-editor")),
                  ),
                ) {
                return @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_864, "className"),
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
                    @bridge.get(instance_864, "tagName"),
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
                  @bridge.get(instance_864, "dataset"),
                  @bridge.text(
                    @bridge.invoke(v_dataset_key.val, [
                      @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                    ]),
                  ),
                )
              } else {
                @bridge.get(
                  @bridge.get(instance_864, "attrs"),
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
            instance_864,
            "closest",
            @bridge.value((v_selector : @bridge.V) => {
              return if @bridge.truth(
                  @bridge.call(instance_864, "matches", [v_selector]),
                ) {
                instance_864
              } else {
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(instance_864, "parentElement"),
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
            instance_864,
            "querySelectorAll",
            @bridge.value((v_selector : @bridge.V) => {
              if @bridge.truth(
                  @bridge.call(v_selector, "includes", [@bridge.value(" ")]),
                ) {
                let group_2299 : @bridge.V = @bridge.call(v_selector, "split", [
                  @bridge.value(" "),
                ])
                let v_first : @bridge.V = @bridge.get(group_2299, "0")
                let v_second : @bridge.V = @bridge.get(group_2299, "1")
                return @bridge.alternative(
                  @bridge.method_if(
                    @bridge.call(instance_864, "querySelector", [v_first]),
                    "querySelectorAll",
                    [v_second],
                  ),
                  () => @bridge.list([]),
                )
              }
              return @bridge.call(
                @bridge.get(instance_864, "children"),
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
            instance_864,
            "querySelector",
            @bridge.value((v_selector : @bridge.V) => {
              return @bridge.alternative(
                @bridge.get(
                  @bridge.call(instance_864, "querySelectorAll", [v_selector]),
                  @bridge.text(@bridge.value(0)),
                ),
                () => @bridge.null_value,
              )
            }),
          )
          |> ignore
          @bridge.put(
            instance_864,
            "focus",
            @bridge.value(() => {
              @bridge.put(
                @bridge.global("document"),
                "activeElement",
                instance_864,
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_864,
            "click",
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(instance_864, "disabled")),
                  ),
                ) {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(instance_864, "tagName"),
                        @bridge.value("a"),
                      ),
                    ),
                  ) {
                  @bridge.call(v_downloads.val, "push", [
                    @bridge.object([
                      ("name", @bridge.get(instance_864, "download")),
                      (
                        "blob",
                        @bridge.call(v_blobs.val, "get", [
                          @bridge.get(instance_864, "href"),
                        ]),
                      ),
                    ]),
                  ])
                  |> ignore
                } else {
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("click"),
                    instance_864,
                  ])
                  |> ignore
                }
              }
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_864,
            "dispatchEvent",
            @bridge.value((v_event : @bridge.V) => {
              @bridge.invoke(v_emit.val, [
                @bridge.get(v_event, "type"),
                instance_864,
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
              @bridge.put(instance_864, "tagName", v_tag) |> ignore
              @bridge.put(instance_864, "dataset", @bridge.object([])) |> ignore
              @bridge.put(instance_864, "children", @bridge.list([])) |> ignore
              @bridge.put(instance_864, "attrs", @bridge.object([])) |> ignore
              @bridge.put(instance_864, "style", @bridge.object([])) |> ignore
              @bridge.put(instance_864, "textContent", @bridge.value(""))
              |> ignore
              @bridge.put(instance_864, "className", @bridge.value(""))
              |> ignore
              @bridge.put(instance_864, "disabled", @bridge.value(false))
              |> ignore
              @bridge.put(instance_864, "isConnected", @bridge.value(true))
              |> ignore
              @bridge.put(
                instance_864,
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
          instance_864
        })
        v__input.val = @bridge.factory(
          arguments => {
            let instance_2898 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("input")])),
                arguments,
              ),
            )
            @bridge.invoke(
              @bridge.value(() => {
                @bridge.put(instance_2898, "value", @bridge.value("")) |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_2898
          },
          base=v__element.val,
        )
        v__button.val = @bridge.factory(
          arguments => {
            let instance_2982 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("button")])),
                arguments,
              ),
            )
            @bridge.invoke(@bridge.value(() => @bridge.missing), arguments)
            |> ignore
            instance_2982
          },
          base=v__element.val,
        )
        v__textarea.val = @bridge.factory(
          arguments => {
            let instance_3051 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("textarea")])),
                arguments,
              ),
            )
            @bridge.put(
              instance_3051,
              "setSelectionRange",
              @bridge.value((
                v_start : @bridge.V,
                v_end : @bridge.V,
                arg_2 : @bridge.V,
              ) => {
                let v_direction : @bridge.V = @bridge.defaulted(arg_2, () => {
                  @bridge.value("none")
                })
                @bridge.put(instance_3051, "selectionStart", v_start) |> ignore
                @bridge.put(instance_3051, "selectionEnd", v_end) |> ignore
                @bridge.put(instance_3051, "selectionDirection", v_direction)
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.invoke(
              @bridge.value(() => {
                @bridge.put(instance_3051, "value", @bridge.value("")) |> ignore
                @bridge.put(instance_3051, "selectionStart", @bridge.value(1))
                |> ignore
                @bridge.put(instance_3051, "selectionEnd", @bridge.value(4))
                |> ignore
                @bridge.put(
                  instance_3051,
                  "selectionDirection",
                  @bridge.value("backward"),
                )
                |> ignore
                @bridge.put(instance_3051, "scrollTop", @bridge.value(12))
                |> ignore
                @bridge.put(instance_3051, "scrollLeft", @bridge.value(7))
                |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_3051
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
                let instance_4040 = @bridge.call(
                  @bridge.global("Object"),
                  "create",
                  [@bridge.get(@bridge.global("Object"), "prototype")],
                )
                @bridge.put(
                  instance_4040,
                  "observe",
                  @bridge.value(() => @bridge.missing),
                )
                |> ignore
                instance_4040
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
            let group_5691 : @bridge.V = @bridge.checked_invoke(v_open, [])
            let mut v_surface : @bridge.V = @bridge.get(group_5691, "surface")
            let mut v_editor : @bridge.V = @bridge.get(group_5691, "editor")
            let mut v_language : @bridge.V = @bridge.get(group_5691, "language")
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
            let v_status : @bridge.V = @bridge.value(() => {
              @bridge.get(
                @bridge.invoke(v_field, [@bridge.value("status")]),
                "textContent",
              )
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
            let v_child : @bridge.V = @bridge.value((v_pointer : @bridge.V) => {
              @bridge.call(
                @bridge.get(
                  @bridge.invoke(v_field, [@bridge.value("children")]),
                  "children",
                ),
                "find",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_item, "dataset"),
                          "jsonTarget",
                        ),
                        v_pointer,
                      ),
                    )
                  }),
                ],
              )
            })
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("explorer")]),
                "tagName",
              ),
              @bridge.value("details"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\\(root\\) · object"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_invoke(v_field, [@bridge.value("children")]),
                  "children",
                ),
                "length",
              ),
              @bridge.value(5),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_child, [@bridge.value("/orders")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_child, [@bridge.value("/orders/0")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_child, [@bridge.value("/orders/0/id")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("pointer")]),
                "value",
              ),
              @bridge.value("/orders/0/id"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("preview")]),
                "textContent",
              ),
              @bridge.value("900719925474099312345"),
            ])
            |> ignore
            let v_before_selection : @bridge.V = @bridge.list([
              @bridge.get(v_editor, "selectionStart"),
              @bridge.get(v_editor, "selectionEnd"),
              @bridge.get(v_editor, "selectionDirection"),
            ])
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("select")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(@bridge.get(v_editor, "value"), "slice", [
                @bridge.get(v_editor, "selectionStart"),
                @bridge.get(v_editor, "selectionEnd"),
              ]),
              @bridge.value("900719925474099312345"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_surface, "querySelector", [
                @bridge.value("[data-action=\"source-navigation-back\"]"),
              ]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.list([
                @bridge.get(v_editor, "selectionStart"),
                @bridge.get(v_editor, "selectionEnd"),
                @bridge.get(v_editor, "selectionDirection"),
              ]),
              v_before_selection,
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("download")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_downloads.val, @bridge.text(@bridge.value(0))),
                "name",
              ),
              @bridge.value("json-value.json"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_downloads.val, @bridge.text(@bridge.value(0))),
                  "blob",
                ),
                "type",
              ),
              @bridge.value("application/json;charset=utf-8"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.get(v_downloads.val, @bridge.text(@bridge.value(0))),
                    "blob",
                  ),
                  "text",
                  [],
                ),
              ),
              @bridge.value("900719925474099312345"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_editor, "value"),
              v_fixture,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_surface, "dataset"),
                "sourceRuntimeDirty",
              ),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("parent")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("download")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.get(v_downloads.val, @bridge.text(@bridge.value(1))),
                    "blob",
                  ),
                  "text",
                  [],
                ),
              ),
              @bridge.value(
                "{ \"id\": 900719925474099312345, \"amount\": -0.00E+09, \"details\": { \"paid\": false, \"note\": \"\\u4e2D\" } }",
              ),
            ])
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v_field, [@bridge.value("pointer")]),
              "value",
              @bridge.value("/a~1b/~0label"),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_emit.val, [
                  @bridge.value("keydown"),
                  @bridge.checked_invoke(v_field, [@bridge.value("pointer")]),
                  @bridge.object([
                    ("key", @bridge.value("Enter")),
                    ("isComposing", @bridge.value(true)),
                  ]),
                ]),
                "prevented",
              ),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_emit.val, [
                  @bridge.value("keydown"),
                  @bridge.checked_invoke(v_field, [@bridge.value("pointer")]),
                  @bridge.object([("key", @bridge.value("Enter"))]),
                ]),
                "prevented",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("preview")]),
                "textContent",
              ),
              @bridge.value("\"🚀\""),
            ])
            |> ignore
            @bridge.checked_invoke(v_inspect, [@bridge.value("/review")])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.get(
                  @bridge.checked_invoke(v_field, [@bridge.value("children")]),
                  "children",
                ),
                "every",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.get(v_item, "disabled")
                  }),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_invoke(v_inspect, [@bridge.value("/review/tag")])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("ambiguous"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_control, [@bridge.value("download")]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("parent")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("object"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_invoke(v_inspect, [@bridge.value("/orders/0/id")])
            |> ignore
            @bridge.put(
              v_editor,
              "value",
              @bridge.checked_call(v_fixture, "replace", [
                @bridge.value("900719925474099312345"),
                @bridge.value("900719925474099399999"),
              ]),
            )
            |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("input"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("preview")]),
                "textContent",
              ),
              @bridge.value("900719925474099399999"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("download")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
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
              @bridge.value("900719925474099399999"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_surface, "dataset"),
                "sourceRuntimeDirty",
              ),
              @bridge.value("true"),
            ])
            |> ignore
            @bridge.put(v_editor, "value", v_fixture) |> ignore
            let v_count : @bridge.V = @bridge.get(v_downloads.val, "length")
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("download")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_downloads.val, "length"),
              v_count,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Draft changed"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("download")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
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
              @bridge.value("900719925474099312345"),
            ])
            |> ignore
            @bridge.put(v_editor, "value", @bridge.value("{\"orders\":"))
            |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("input"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_control, [@bridge.value("select")]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_control, [@bridge.value("download")]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("preview")]),
                "textContent",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("offset"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.put(v_editor, "value", @bridge.value("{\"other\":true}"))
            |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("input"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("does not exist"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("root")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("root"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.put(v_editor, "disabled", @bridge.value(true)) |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("scroll"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_control, [@bridge.value("go")]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_control, [@bridge.value("download")]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.put(v_editor, "disabled", @bridge.value(false)) |> ignore
            @bridge.put(
              v_editor,
              "value",
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.checked_call(@bridge.global("Array"), "from", [
                  @bridge.object([("length", @bridge.value(125))]),
                  @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                    return v_i
                  }),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("input"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_invoke(v_field, [@bridge.value("children")]),
                  "children",
                ),
                "length",
              ),
              @bridge.value(50),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("1–50 of 125"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            let v_old_child : @bridge.V = @bridge.checked_invoke(v_child, [
              @bridge.value("/0"),
            ])
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("next")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("51–100 of 125"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_old_child, "click", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("pointer")]),
                "value",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("next")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_invoke(v_field, [@bridge.value("children")]),
                  "children",
                ),
                "length",
              ),
              @bridge.value(25),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("101–125 of 125"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_child, [@bridge.value("/124")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("preview")]),
                "textContent",
              ),
              @bridge.value("124"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("parent")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("next")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("previous")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("1–50 of 125"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.put(
              v_editor,
              "value",
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  (
                    "long",
                    @bridge.checked_call(@bridge.value("x"), "repeat", [
                      @bridge.value(4500),
                    ]),
                  ),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("input"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_invoke(v_inspect, [@bridge.value("/long")])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_invoke(v_field, [@bridge.value("preview")]),
                  "textContent",
                ),
                "length",
              ),
              @bridge.value(4000),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("preview shortened"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("download")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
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
                "length",
              ),
              @bridge.value(4502),
            ])
            |> ignore
            @bridge.put(
              @bridge.get(v_surface, "dataset"),
              "sourcePath",
              @bridge.value("other.json"),
            )
            |> ignore
            @bridge.put(v_editor, "value", @bridge.value("{\"safe\":true}"))
            |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("scroll"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("pointer")]),
                "value",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_invoke(v_inspect, [@bridge.value("/safe")])
            |> ignore
            @bridge.put(
              @bridge.get(v_surface, "dataset"),
              "workspaceId",
              @bridge.value("another-book"),
            )
            |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("scroll"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("pointer")]),
                "value",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.put(v_language, "textContent", @bridge.value("Plain text"))
            |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("scroll"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("explorer")]),
                "hidden",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.put(v_language, "textContent", @bridge.value("JSON"))
            |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("scroll"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("explorer")]),
                "hidden",
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_invoke(v_inspect, [@bridge.value("/safe")])
            |> ignore
            let v_closed_download : @bridge.V = @bridge.checked_invoke(
              v_control,
              [@bridge.value("download")],
            )
            @bridge.checked_call(v_surface, "remove", []) |> ignore
            ({
              let destructured_11068 = @bridge.checked_invoke(v_open, [
                @bridge.value("other.json"),
                @bridge.value("{\"new\":false}"),
              ])
              ({
                v_surface = @bridge.get(destructured_11068, "surface")
                v_surface
              })
              |> ignore
              ({
                v_editor = @bridge.get(destructured_11068, "editor")
                v_editor
              })
              |> ignore
              ({
                v_language = @bridge.get(destructured_11068, "language")
                v_language
              })
              |> ignore
              destructured_11068
            })
            |> ignore
            @bridge.checked_invoke(v_emit.val, [
              @bridge.value("scroll"),
              v_editor,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("pointer")]),
                "value",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.checked_invoke(v_field, [@bridge.value("preview")]),
                "textContent",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("new"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            let v_closed_count : @bridge.V = @bridge.get(
              v_downloads.val,
              "length",
            )
            @bridge.checked_call(v_closed_download, "click", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_downloads.val, "length"),
              v_closed_count,
            ])
            |> ignore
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
            @bridge.checked_call(
              @bridge.checked_invoke(v_control, [@bridge.value("download")]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_status, []),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value(
                  "Could not download JSON value: download unavailable",
                ),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_editor, "value"),
              @bridge.value("{\"new\":false}"),
            ])
            |> ignore
            for item_11672 in @bridge.entries(v_timers) {
              let v_fn : @bridge.V = item_11672
              @bridge.checked_invoke(v_fn, []) |> ignore
            }
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_revoked, "length"),
              @bridge.get(v_downloads.val, "length"),
            ])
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
