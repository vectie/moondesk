///|
/// ui/rabbita-desk/source-markdown-links-dom.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed source runtime inspects and retargets Markdown links through the draft input boundary",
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
            let object_759 = @bridge.object([])
            @bridge.put(object_759, "target", v_target) |> ignore
            @bridge.put(object_759, "key", @bridge.value("")) |> ignore
            @bridge.put(
              object_759,
              "preventDefault",
              @bridge.value(() => {
                @bridge.put(object_759, "prevented", @bridge.value(true))
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_759, v_rest,
            ])
            |> ignore
            object_759
          }
          for
            item_833 in @bridge.entries(
              @bridge.alternative(@bridge.call(v_listeners, "get", [v_type]), () => {
                @bridge.list([])
              }),
            ) {
            let v_fn : @bridge.V = item_833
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
          let instance_1007 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_1007,
            "setAttribute",
            @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
              @bridge.put(
                @bridge.get(instance_1007, "attrs"),
                @bridge.text(v_key),
                v_value,
              )
              |> ignore
              if @bridge.truth(
                  @bridge.call(v_key, "startsWith", [@bridge.value("data-")]),
                ) {
                @bridge.put(
                  @bridge.get(instance_1007, "dataset"),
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
            instance_1007,
            "removeAttribute",
            @bridge.value((v_key : @bridge.V) => {
              @bridge.remove(
                @bridge.get(instance_1007, "attrs"),
                @bridge.text(v_key),
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1007,
            "append",
            @bridge.variadic(
              @bridge.value((v_nodes : @bridge.V) => {
                for item_1497 in @bridge.entries(v_nodes) {
                  let v_node : @bridge.V = item_1497
                  @bridge.put(v_node, "parentElement", instance_1007) |> ignore
                  @bridge.call(@bridge.get(instance_1007, "children"), "push", [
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
            instance_1007,
            "replaceChildren",
            @bridge.variadic(
              @bridge.value((v_nodes : @bridge.V) => {
                @bridge.put(instance_1007, "children", @bridge.list([]))
                |> ignore
                @bridge.call(
                  instance_1007,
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
            instance_1007,
            "remove",
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(instance_1007, "parentElement"),
                "children",
                @bridge.call(
                  @bridge.get(
                    @bridge.get(instance_1007, "parentElement"),
                    "children",
                  ),
                  "filter",
                  [
                    @bridge.value((v_child : @bridge.V) => {
                      @bridge.value(!@bridge.equal(v_child, instance_1007))
                    }),
                  ],
                ),
              )
              |> ignore
              @bridge.put(instance_1007, "isConnected", @bridge.value(false))
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1007,
            "matches",
            @bridge.value((v_selector : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_selector, @bridge.value(".source-editor")),
                  ),
                ) {
                return @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_1007, "className"),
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
                    @bridge.get(instance_1007, "tagName"),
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
                  @bridge.get(instance_1007, "dataset"),
                  @bridge.text(
                    @bridge.invoke(v_dataset_key.val, [
                      @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                    ]),
                  ),
                )
              } else {
                @bridge.get(
                  @bridge.get(instance_1007, "attrs"),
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
            instance_1007,
            "closest",
            @bridge.value((v_selector : @bridge.V) => {
              return if @bridge.truth(
                  @bridge.call(instance_1007, "matches", [v_selector]),
                ) {
                instance_1007
              } else {
                @bridge.alternative(
                  @bridge.method_if(
                    @bridge.get(instance_1007, "parentElement"),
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
            instance_1007,
            "querySelectorAll",
            @bridge.value((v_selector : @bridge.V) => {
              if @bridge.truth(
                  @bridge.call(v_selector, "includes", [@bridge.value(" ")]),
                ) {
                let group_2442 : @bridge.V = @bridge.call(v_selector, "split", [
                  @bridge.value(" "),
                ])
                let v_first : @bridge.V = @bridge.get(group_2442, "0")
                let v_second : @bridge.V = @bridge.get(group_2442, "1")
                return @bridge.alternative(
                  @bridge.method_if(
                    @bridge.call(instance_1007, "querySelector", [v_first]),
                    "querySelectorAll",
                    [v_second],
                  ),
                  () => @bridge.list([]),
                )
              }
              return @bridge.call(
                @bridge.get(instance_1007, "children"),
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
            instance_1007,
            "querySelector",
            @bridge.value((v_selector : @bridge.V) => {
              return @bridge.alternative(
                @bridge.get(
                  @bridge.call(instance_1007, "querySelectorAll", [v_selector]),
                  @bridge.text(@bridge.value(0)),
                ),
                () => @bridge.null_value,
              )
            }),
          )
          |> ignore
          @bridge.put(
            instance_1007,
            "focus",
            @bridge.value(() => {
              @bridge.put(
                @bridge.global("document"),
                "activeElement",
                instance_1007,
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1007,
            "click",
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(instance_1007, "disabled")),
                  ),
                ) {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(instance_1007, "tagName"),
                        @bridge.value("a"),
                      ),
                    ),
                  ) {
                  @bridge.call(v_downloads.val, "push", [
                    @bridge.object([
                      ("name", @bridge.get(instance_1007, "download")),
                      (
                        "blob",
                        @bridge.call(v_blobs.val, "get", [
                          @bridge.get(instance_1007, "href"),
                        ]),
                      ),
                    ]),
                  ])
                  |> ignore
                } else {
                  @bridge.invoke(v_emit.val, [
                    @bridge.value("click"),
                    instance_1007,
                  ])
                  |> ignore
                }
              }
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            instance_1007,
            "dispatchEvent",
            @bridge.value((v_event : @bridge.V) => {
              @bridge.invoke(v_emit.val, [
                @bridge.get(v_event, "type"),
                instance_1007,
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
              @bridge.put(instance_1007, "tagName", v_tag) |> ignore
              @bridge.put(instance_1007, "dataset", @bridge.object([]))
              |> ignore
              @bridge.put(instance_1007, "children", @bridge.list([])) |> ignore
              @bridge.put(instance_1007, "attrs", @bridge.object([])) |> ignore
              @bridge.put(instance_1007, "style", @bridge.object([])) |> ignore
              @bridge.put(instance_1007, "textContent", @bridge.value(""))
              |> ignore
              @bridge.put(instance_1007, "className", @bridge.value(""))
              |> ignore
              @bridge.put(instance_1007, "disabled", @bridge.value(false))
              |> ignore
              @bridge.put(instance_1007, "isConnected", @bridge.value(true))
              |> ignore
              @bridge.put(
                instance_1007,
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
          instance_1007
        })
        v__input.val = @bridge.factory(
          arguments => {
            let instance_3041 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("input")])),
                arguments,
              ),
            )
            @bridge.invoke(
              @bridge.value(() => {
                @bridge.put(instance_3041, "value", @bridge.value("")) |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_3041
          },
          base=v__element.val,
        )
        v__button.val = @bridge.factory(
          arguments => {
            let instance_3125 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("button")])),
                arguments,
              ),
            )
            @bridge.invoke(@bridge.value(() => @bridge.missing), arguments)
            |> ignore
            instance_3125
          },
          base=v__element.val,
        )
        v__textarea.val = @bridge.factory(
          arguments => {
            let instance_3194 = @bridge.inherit_instance(
              v__element.val,
              @bridge.invoke(
                @bridge.value(() => @bridge.list([@bridge.value("textarea")])),
                arguments,
              ),
            )
            @bridge.put(
              instance_3194,
              "setRangeText",
              @bridge.value((
                v_value : @bridge.V,
                v_start : @bridge.V,
                v_end : @bridge.V,
              ) => {
                @bridge.put(
                  instance_3194,
                  "value",
                  @bridge.add(
                    @bridge.add(
                      @bridge.call(
                        @bridge.get(instance_3194, "value"),
                        "slice",
                        [@bridge.value(0), v_start],
                      ),
                      v_value,
                    ),
                    @bridge.call(@bridge.get(instance_3194, "value"), "slice", [
                      v_end,
                    ]),
                  ),
                )
                |> ignore
                @bridge.call(instance_3194, "setSelectionRange", [
                  v_start,
                  @bridge.add(v_start, @bridge.get(v_value, "length")),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.put(
              instance_3194,
              "setSelectionRange",
              @bridge.value((
                v_start : @bridge.V,
                v_end : @bridge.V,
                arg_2 : @bridge.V,
              ) => {
                let v_direction : @bridge.V = @bridge.defaulted(arg_2, () => {
                  @bridge.value("none")
                })
                @bridge.put(instance_3194, "selectionStart", v_start) |> ignore
                @bridge.put(instance_3194, "selectionEnd", v_end) |> ignore
                @bridge.put(instance_3194, "selectionDirection", v_direction)
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.invoke(
              @bridge.value(() => {
                @bridge.put(instance_3194, "value", @bridge.value("")) |> ignore
                @bridge.put(instance_3194, "selectionStart", @bridge.value(1))
                |> ignore
                @bridge.put(instance_3194, "selectionEnd", @bridge.value(4))
                |> ignore
                @bridge.put(
                  instance_3194,
                  "selectionDirection",
                  @bridge.value("backward"),
                )
                |> ignore
                @bridge.put(instance_3194, "scrollTop", @bridge.value(12))
                |> ignore
                @bridge.put(instance_3194, "scrollLeft", @bridge.value(7))
                |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_3194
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
                let instance_4348 = @bridge.call(
                  @bridge.global("Object"),
                  "create",
                  [@bridge.get(@bridge.global("Object"), "prototype")],
                )
                @bridge.put(
                  instance_4348,
                  "observe",
                  @bridge.value(() => @bridge.missing),
                )
                |> ignore
                instance_4348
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
              @bridge.value("../../docs/samples/markdown-links/guide-before.md"),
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
            @bridge.value("guide.md")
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
          @bridge.put(v_language, "textContent", @bridge.value("Plain text"))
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
            let group_6009 : @bridge.V = @bridge.checked_invoke(v_open, [])
            let mut v_surface : @bridge.V = @bridge.get(group_6009, "surface")
            let mut v_editor : @bridge.V = @bridge.get(group_6009, "editor")
            let mut v_language : @bridge.V = @bridge.get(group_6009, "language")
            @bridge.checked_invoke(
              @bridge.get(bindings, "installSourceEditorRuntime"),
              [],
            )
            |> ignore
            let v_control : @bridge.V = @bridge.value((v_name : @bridge.V) => {
              @bridge.call(v_active_surface, "querySelector", [
                @bridge.value(
                  "[data-action=\"source-markdown-links-" +
                  @bridge.text(v_name) +
                  "\"]",
                ),
              ])
            })
            let v_field : @bridge.V = @bridge.value((v_name : @bridge.V) => {
              @bridge.call(v_active_surface, "querySelector", [
                @bridge.value(
                  "[data-markdown-links-" + @bridge.text(v_name) + "]",
                ),
              ])
            })
            let v_controls : @bridge.V = @bridge.value((v_name : @bridge.V) => {
              @bridge.call(v_active_surface, "querySelectorAll", [
                @bridge.value(
                  "[data-action=\"source-markdown-links-" +
                  @bridge.text(v_name) +
                  "\"]",
                ),
              ])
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
            let v_inspect : @bridge.V = @bridge.value(() => {
              @bridge.call(
                @bridge.invoke(v_control, [@bridge.value("inspect")]),
                "click",
                [],
              )
            })
            let v_edit : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
              let v_index : @bridge.V = @bridge.defaulted(arg_0, () => {
                @bridge.value(0)
              })
              @bridge.call(
                @bridge.get(
                  @bridge.invoke(v_controls, [@bridge.value("edit")]),
                  @bridge.text(v_index),
                ),
                "click",
                [],
              )
            })
            let v_preview : @bridge.V = @bridge.value((
              arg_0 : @bridge.V,
              arg_1 : @bridge.V,
            ) => {
              let v_replacement : @bridge.V = @bridge.defaulted(arg_0, () => {
                @bridge.value("docs/new-guide.md")
              })
              let v_scope : @bridge.V = @bridge.defaulted(arg_1, () => {
                @bridge.value("matching")
              })
              @bridge.invoke(v_input, [v_replacement]) |> ignore
              @bridge.call(
                @bridge.invoke(v_control, [
                  @bridge.value("review-" + @bridge.text(v_scope) + ""),
                ]),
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
                @bridge.value("guide.md")
              })
              let v_text : @bridge.V = @bridge.defaulted(arg_1, () => v_fixture)
              @bridge.call(v_surface, "remove", []) |> ignore
              ({
                let destructured_6825 = @bridge.invoke(v_open, [v_path, v_text])
                ({
                  v_surface = @bridge.get(destructured_6825, "surface")
                  v_surface
                })
                |> ignore
                ({
                  v_editor = @bridge.get(destructured_6825, "editor")
                  v_editor
                })
                |> ignore
                ({
                  v_language = @bridge.get(destructured_6825, "language")
                  v_language
                })
                |> ignore
                destructured_6825
              })
              |> ignore
              @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
              |> ignore
              @bridge.missing
            })
            @bridge.resolve(
              @bridge.checked_call(v_t, "test", [
                @bridge.value(
                  "sample inspection, selection, reviewed all-match edit and one input event preserve exact output",
                ),
                @bridge.value(() => {
                  @bridge.call(@bridge.get(bindings, "assert"), "ok", [
                    @bridge.call(v_surface, "querySelector", [
                      @bridge.value("[data-markdown-links]"),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_controls, [@bridge.value("edit")]),
                      "length",
                    ),
                    @bridge.value(4),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.get(
                      @bridge.invoke(v_controls, [@bridge.value("select")]),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.call(@bridge.get(v_editor, "value"), "slice", [
                      @bridge.get(v_editor, "selectionStart"),
                      @bridge.get(v_editor, "selectionEnd"),
                    ]),
                    @bridge.value("docs/old-guide.md"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.global("document"), "activeElement"),
                    v_editor,
                  ])
                  |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("replacement")]),
                      "value",
                    ),
                    @bridge.value("docs/old-guide.md"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(@bridge.global("document"), "activeElement"),
                    @bridge.invoke(v_field, [@bridge.value("replacement")]),
                  ])
                  |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("review")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Affected occurrences \\(2\\)"),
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
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
                      @bridge.construct(@bridge.global("URL"), [
                        @bridge.value(
                          "../../docs/samples/markdown-links/guide-after.md",
                        ),
                        @bridge.get(@bridge.get(bindings, "meta"), "url"),
                      ]),
                      @bridge.value("utf8"),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.value(1),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, @bridge.text(@bridge.value(0))),
                    @bridge.get(v_editor, "value"),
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
                      @bridge.invoke(v_field, [@bridge.value("edit")]),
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
                      @bridge.value(
                        "Replaced 2 destinations in the unsaved draft",
                      ),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.value(1),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_downloads.val, "length"),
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
                  "bulk replacement grows and shrinks exact tokens in links and images in one draft step",
                ),
                @bridge.value(() => {
                  let v_text : @bridge.V = @bridge.value(
                    "[a](old) before ![b](old \"Title\") after [c](keep)",
                  )
                  @bridge.invoke(v_reopen, [@bridge.value("links.md"), v_text])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, [
                    @bridge.value("<a longer path 😀.md>"),
                  ])
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value(
                      "[a](<a longer path 😀.md>) before ![b](<a longer path 😀.md> \"Title\") after [c](keep)",
                    ),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, [@bridge.value("x")]) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value(
                      "[a](x) before ![b](x \"Title\") after [c](keep)",
                    ),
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
                  "single occurrence edits leave equal later destinations unchanged and no-op preserves history",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("review-one")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("No change"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.invoke(v_preview, [
                    @bridge.value("<new guide.md>"),
                    @bridge.value("one"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.call(v_fixture, "replace", [
                      @bridge.value("docs/old-guide.md"),
                      @bridge.value("<new guide.md>"),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.call(@bridge.get(v_editor, "value"), "slice", [
                      @bridge.get(v_editor, "selectionStart"),
                      @bridge.get(v_editor, "selectionEnd"),
                    ]),
                    @bridge.value("<new guide.md>"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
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
                  "invalid destinations, cancellation and input changes require another review without edits",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.invoke(v_preview, [@bridge.value("bad path")])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("destination token"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("apply")]),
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
                  @bridge.invoke(v_preview, []) |> ignore
                  @bridge.invoke(v_input, [@bridge.value("docs/another.md")])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("review-one")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("cancel")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("edit")]),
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
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
                  @bridge.put(
                    @bridge.invoke(v_field, [@bridge.value("replacement")]),
                    "value",
                    @bridge.value("changed-without-event"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("status")]),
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
                    v_count,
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
                  "draft changes invalidate inspected ranges and direct changes cannot replay stale reviews",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.add(@bridge.value("# Changed\n"), v_fixture),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_controls, [@bridge.value("edit")]),
                      "length",
                    ),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("edit")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.put(
                    v_editor,
                    "value",
                    @bridge.add(@bridge.value("# Changed again\n"), v_fixture),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.add(@bridge.value("# Changed again\n"), v_fixture),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_count,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Draft or editor availability changed"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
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
                  "loading, path/workspace changes and removed editors cannot mutate a replacement context",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  @bridge.put(v_editor, "disabled", @bridge.value(true))
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("inspect")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("apply")]),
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
                      @bridge.invoke(v_control, [@bridge.value("apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "sourcePath",
                    @bridge.value("other.md"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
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
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("replacement")]),
                      "value",
                    ),
                    @bridge.value(""),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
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
                      @bridge.invoke(v_field, [@bridge.value("edit")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "sourcePath",
                    @bridge.value("other.txt"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.call(v_surface, "querySelector", [
                        @bridge.value("[data-markdown-links]"),
                      ]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_surface, "dataset"),
                    "sourcePath",
                    @bridge.value("other.md"),
                  )
                  |> ignore
                  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("edit")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
                  let v_old_apply : @bridge.V = @bridge.invoke(v_control, [
                    @bridge.value("apply"),
                  ])
                  @bridge.invoke(v_reopen, [
                    @bridge.value("other.md"),
                    @bridge.value("[new](keep)"),
                  ])
                  |> ignore
                  @bridge.call(v_old_apply, "click", []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value("[new](keep)"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    v_count,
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
                  "paginated inventories reach the final occurrence and old row controls are ignored",
                ),
                @bridge.value(() => {
                  let v_text : @bridge.V = @bridge.call(
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.object([("length", @bridge.value(31))]),
                      @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
                        @bridge.value(
                          "[Item " +
                          @bridge.text(v_index) +
                          "](target" +
                          @bridge.text(v_index) +
                          ".md)",
                        )
                      }),
                    ]),
                    "join",
                    [@bridge.value("\n")],
                  )
                  @bridge.invoke(v_reopen, [
                    @bridge.value("many.markdown"),
                    v_text,
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_controls, [@bridge.value("edit")]),
                      "length",
                    ),
                    @bridge.value(25),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("previous")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  let v_stale : @bridge.V = @bridge.get(
                    @bridge.invoke(v_controls, [@bridge.value("edit")]),
                    @bridge.text(@bridge.value(0)),
                  )
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("next")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_controls, [@bridge.value("edit")]),
                      "length",
                    ),
                    @bridge.value(6),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_control, [@bridge.value("next")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.call(v_stale, "click", []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("edit")]),
                      "hidden",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.invoke(v_edit, [@bridge.value(5)]) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("replacement")]),
                      "value",
                    ),
                    @bridge.value("target30.md"),
                  ])
                  |> ignore
                  @bridge.invoke(v_preview, [
                    @bridge.value("last.md"),
                    @bridge.value("one"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.call(v_text, "replace", [
                      @bridge.value("target30.md"),
                      @bridge.value("last.md"),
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
                  "failed insertion restores source/selection; a fresh preview can recover",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, []) |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, []) |> ignore
                  let v_count : @bridge.V = @bridge.get(
                    v_source_inputs, "length",
                  )
                  let v_selection : @bridge.V = @bridge.list([
                    @bridge.get(v_editor, "selectionStart"),
                    @bridge.get(v_editor, "selectionEnd"),
                    @bridge.get(v_editor, "selectionDirection"),
                  ])
                  let v_original_set_range_text : @bridge.V = @bridge.get(
                    v_editor, "setRangeText",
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
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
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
                      @bridge.invoke(v_field, [@bridge.value("status")]),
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
                      @bridge.invoke(v_control, [@bridge.value("apply")]),
                      "disabled",
                    ),
                    @bridge.value(true),
                  ])
                  |> ignore
                  @bridge.put(
                    v_editor, "setRangeText", v_original_set_range_text,
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("review-matching")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_source_inputs, "length"),
                    @bridge.add(v_count, @bridge.value(1)),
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
                  "bounds and long previews disclose unavailable or shortened output without partial editing",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_reopen, [
                    @bridge.value("large.md"),
                    @bridge.call(@bridge.value("x"), "repeat", [
                      @bridge.value(120001),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("status")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("120,000"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(
                      @bridge.invoke(v_controls, [@bridge.value("edit")]),
                      "length",
                    ),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.invoke(v_reopen, [
                    @bridge.value("long.md"),
                    @bridge.add(
                      @bridge.add(
                        @bridge.value("[Long]("),
                        @bridge.call(@bridge.value("x"), "repeat", [
                          @bridge.value(4200),
                        ]),
                      ),
                      @bridge.value(")"),
                    ),
                  ])
                  |> ignore
                  @bridge.invoke(v_inspect, []) |> ignore
                  @bridge.invoke(v_edit, []) |> ignore
                  @bridge.invoke(v_preview, [
                    @bridge.value("new"),
                    @bridge.value("one"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "match", [
                    @bridge.get(
                      @bridge.invoke(v_field, [@bridge.value("review")]),
                      "textContent",
                    ),
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("Token previews shortened"),
                      @bridge.value(""),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.invoke(v_control, [@bridge.value("apply")]),
                    "click",
                    [],
                  )
                  |> ignore
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    @bridge.get(v_editor, "value"),
                    @bridge.value("[Long](new)"),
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
