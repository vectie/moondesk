///|
/// ui/rabbita-desk/source-navigation-dom.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed source runtime jumps, restores selection/scroll, opens files and cancels pending navigation",
    ),
    @bridge.value(() => {
      let v_emit : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_dataset_key : Ref[@bridge.V] = Ref(@bridge.missing)
      let v__element : Ref[@bridge.V] = Ref(@bridge.missing)
      let v__input : Ref[@bridge.V] = Ref(@bridge.missing)
      let v__button : Ref[@bridge.V] = Ref(@bridge.missing)
      let v__textarea : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_listeners : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      v_emit.val = @bridge.value((
        v_type : @bridge.V,
        v_target : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_rest : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.object([])
        })
        let v_event : @bridge.V = {
          let object_350 = @bridge.object([])
          @bridge.put(object_350, "target", v_target) |> ignore
          @bridge.put(object_350, "key", @bridge.value("")) |> ignore
          @bridge.put(
            object_350,
            "preventDefault",
            @bridge.value(() => {
              @bridge.put(object_350, "prevented", @bridge.value(true))
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [object_350, v_rest])
          |> ignore
          object_350
        }
        for
          item_424 in @bridge.entries(
            @bridge.alternative(@bridge.call(v_listeners, "get", [v_type]), () => {
              @bridge.list([])
            }),
          ) {
          let v_fn : @bridge.V = item_424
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
        let instance_598 = @bridge.call(@bridge.global("Object"), "create", [
          @bridge.get(@bridge.global("Object"), "prototype"),
        ])
        @bridge.put(
          instance_598,
          "setAttribute",
          @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
            @bridge.put(
              @bridge.get(instance_598, "attrs"),
              @bridge.text(v_key),
              v_value,
            )
            |> ignore
            if @bridge.truth(
                @bridge.call(v_key, "startsWith", [@bridge.value("data-")]),
              ) {
              @bridge.put(
                @bridge.get(instance_598, "dataset"),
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
          instance_598,
          "removeAttribute",
          @bridge.value((v_key : @bridge.V) => {
            @bridge.remove(
              @bridge.get(instance_598, "attrs"),
              @bridge.text(v_key),
            )
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          instance_598,
          "append",
          @bridge.variadic(
            @bridge.value((v_nodes : @bridge.V) => {
              for item_1071 in @bridge.entries(v_nodes) {
                let v_node : @bridge.V = item_1071
                @bridge.put(v_node, "parentElement", instance_598) |> ignore
                @bridge.call(@bridge.get(instance_598, "children"), "push", [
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
          instance_598,
          "replaceChildren",
          @bridge.variadic(
            @bridge.value((v_nodes : @bridge.V) => {
              @bridge.put(instance_598, "children", @bridge.list([])) |> ignore
              @bridge.call(
                instance_598,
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
          instance_598,
          "matches",
          @bridge.value((v_selector : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_selector, @bridge.value(".source-editor")),
                ),
              ) {
              return @bridge.value(
                @bridge.equal(
                  @bridge.get(instance_598, "className"),
                  @bridge.value("source-editor"),
                ),
              )
            }
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_selector, @bridge.value("code"))),
              ) {
              return @bridge.value(
                @bridge.equal(
                  @bridge.get(instance_598, "tagName"),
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
                @bridge.get(instance_598, "dataset"),
                @bridge.text(
                  @bridge.invoke(v_dataset_key.val, [
                    @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                  ]),
                ),
              )
            } else {
              @bridge.get(
                @bridge.get(instance_598, "attrs"),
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
          instance_598,
          "closest",
          @bridge.value((v_selector : @bridge.V) => {
            return if @bridge.truth(
                @bridge.call(instance_598, "matches", [v_selector]),
              ) {
              instance_598
            } else {
              @bridge.alternative(
                @bridge.method_if(
                  @bridge.get(instance_598, "parentElement"),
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
          instance_598,
          "querySelectorAll",
          @bridge.value((v_selector : @bridge.V) => {
            if @bridge.truth(
                @bridge.call(v_selector, "includes", [@bridge.value(" ")]),
              ) {
              let group_1883 : @bridge.V = @bridge.call(v_selector, "split", [
                @bridge.value(" "),
              ])
              let v_first : @bridge.V = @bridge.get(group_1883, "0")
              let v_second : @bridge.V = @bridge.get(group_1883, "1")
              return @bridge.alternative(
                @bridge.method_if(
                  @bridge.call(instance_598, "querySelector", [v_first]),
                  "querySelectorAll",
                  [v_second],
                ),
                () => @bridge.list([]),
              )
            }
            return @bridge.call(
              @bridge.get(instance_598, "children"),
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
          instance_598,
          "querySelector",
          @bridge.value((v_selector : @bridge.V) => {
            return @bridge.alternative(
              @bridge.get(
                @bridge.call(instance_598, "querySelectorAll", [v_selector]),
                @bridge.text(@bridge.value(0)),
              ),
              () => @bridge.null_value,
            )
          }),
        )
        |> ignore
        @bridge.put(
          instance_598,
          "focus",
          @bridge.value(() => {
            @bridge.put(
              @bridge.global("document"),
              "activeElement",
              instance_598,
            )
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          instance_598,
          "click",
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(instance_598, "disabled")),
                ),
              ) {
              @bridge.invoke(v_emit.val, [@bridge.value("click"), instance_598])
              |> ignore
              @bridge.method_if(instance_598, "onClick", []) |> ignore
            }
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          instance_598,
          "dispatchEvent",
          @bridge.value((v_event : @bridge.V) => {
            @bridge.invoke(v_emit.val, [
              @bridge.get(v_event, "type"),
              instance_598,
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
            @bridge.put(instance_598, "tagName", v_tag) |> ignore
            @bridge.put(instance_598, "dataset", @bridge.object([])) |> ignore
            @bridge.put(instance_598, "children", @bridge.list([])) |> ignore
            @bridge.put(instance_598, "attrs", @bridge.object([])) |> ignore
            @bridge.put(instance_598, "textContent", @bridge.value(""))
            |> ignore
            @bridge.put(instance_598, "className", @bridge.value("")) |> ignore
            @bridge.put(instance_598, "disabled", @bridge.value(false))
            |> ignore
            @bridge.put(instance_598, "isConnected", @bridge.value(true))
            |> ignore
            @bridge.put(
              instance_598,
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
        instance_598
      })
      v__input.val = @bridge.factory(
        arguments => {
          let instance_2400 = @bridge.inherit_instance(
            v__element.val,
            @bridge.invoke(
              @bridge.value(() => @bridge.list([@bridge.value("input")])),
              arguments,
            ),
          )
          @bridge.invoke(
            @bridge.value(() => {
              @bridge.put(instance_2400, "value", @bridge.value("")) |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_2400
        },
        base=v__element.val,
      )
      v__button.val = @bridge.factory(
        arguments => {
          let instance_2484 = @bridge.inherit_instance(
            v__element.val,
            @bridge.invoke(
              @bridge.value(() => @bridge.list([@bridge.value("button")])),
              arguments,
            ),
          )
          @bridge.invoke(@bridge.value(() => @bridge.missing), arguments)
          |> ignore
          instance_2484
        },
        base=v__element.val,
      )
      v__textarea.val = @bridge.factory(
        arguments => {
          let instance_2553 = @bridge.inherit_instance(
            v__element.val,
            @bridge.invoke(
              @bridge.value(() => @bridge.list([@bridge.value("textarea")])),
              arguments,
            ),
          )
          @bridge.put(
            instance_2553,
            "setSelectionRange",
            @bridge.value((
              v_start : @bridge.V,
              v_end : @bridge.V,
              arg_2 : @bridge.V,
            ) => {
              let v_direction : @bridge.V = @bridge.defaulted(arg_2, () => {
                @bridge.value("none")
              })
              @bridge.put(instance_2553, "selectionStart", v_start) |> ignore
              @bridge.put(instance_2553, "selectionEnd", v_end) |> ignore
              @bridge.put(instance_2553, "selectionDirection", v_direction)
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.invoke(
            @bridge.value(() => {
              @bridge.put(
                instance_2553,
                "value",
                @bridge.value("first\nsecond\nthird"),
              )
              |> ignore
              @bridge.put(instance_2553, "selectionStart", @bridge.value(1))
              |> ignore
              @bridge.put(instance_2553, "selectionEnd", @bridge.value(4))
              |> ignore
              @bridge.put(
                instance_2553,
                "selectionDirection",
                @bridge.value("backward"),
              )
              |> ignore
              @bridge.put(instance_2553, "scrollTop", @bridge.value(12))
              |> ignore
              @bridge.put(instance_2553, "scrollLeft", @bridge.value(7))
              |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_2553
        },
        base=v__element.val,
      )
      @bridge.call(@bridge.global("Object"), "assign", [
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
              let instance_3194 = @bridge.call(
                @bridge.global("Object"),
                "create",
                [@bridge.get(@bridge.global("Object"), "prototype")],
              )
              @bridge.put(
                instance_3194,
                "observe",
                @bridge.value(() => @bridge.missing),
              )
              |> ignore
              instance_3194
            }),
          ),
        ]),
      ])
      |> ignore
      let v_surface : @bridge.V = @bridge.construct(v__element.val, [])
      @bridge.put(v_surface, "className", @bridge.value("source-editor"))
      |> ignore
      @bridge.put(
        v_surface,
        "dataset",
        @bridge.object([
          ("testid", @bridge.value("source-editor")),
          ("sourcePath", @bridge.value("a.mbt")),
          ("workspaceId", @bridge.value("book")),
          ("sourceDirty", @bridge.value("false")),
        ]),
      )
      |> ignore
      v_node.val = @bridge.value((v_tag : @bridge.V, v_id : @bridge.V) => {
        let v_item : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_tag, @bridge.value("textarea"))),
          ) {
          @bridge.construct(v__textarea.val, [])
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_tag, @bridge.value("input"))),
          ) {
          @bridge.construct(v__input.val, [])
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_tag, @bridge.value("button"))),
          ) {
          @bridge.construct(v__button.val, [])
        } else {
          @bridge.construct(v__element.val, [v_tag])
        }
        @bridge.put(@bridge.get(v_item, "dataset"), "testid", v_id) |> ignore
        @bridge.call(v_surface, "append", [v_item]) |> ignore
        return v_item
      })
      let v_editor : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("textarea"),
        @bridge.value("source-editor-input"),
      ])
      let v_highlight : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("pre"),
        @bridge.value("source-highlight"),
      ])
      @bridge.call(v_highlight, "append", [
        @bridge.construct(v__element.val, [@bridge.value("code")]),
      ])
      |> ignore
      @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("source-completions"),
      ])
      |> ignore
      @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("source-local-diagnostics"),
      ])
      |> ignore
      @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("source-semantic-results"),
      ])
      |> ignore
      @bridge.put(
        @bridge.invoke(v_node.val, [
          @bridge.value("span"),
          @bridge.value("source-language"),
        ]),
        "textContent",
        @bridge.value("MoonBit"),
      )
      |> ignore
      let v_path : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("input"),
        @bridge.value("source-path"),
      ])
      let v_open : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("button"),
        @bridge.value("source-open"),
      ])
      let mut v_opened : @bridge.V = @bridge.value("")
      @bridge.put(
        v_open,
        "onClick",
        @bridge.value(() => {
          ({
            v_opened = @bridge.get(v_path, "value")
            v_opened
          })
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "document",
        @bridge.object([
          ("body", v_surface),
          ("activeElement", @bridge.null_value),
          ("getElementById", @bridge.value(() => { return v_surface })),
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
          (
            "createElement",
            @bridge.value((v_tag : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_tag, @bridge.value("input"))),
                ) {
                @bridge.construct(v__input.val, [])
              } else if @bridge.truth(
                  @bridge.value(@bridge.equal(v_tag, @bridge.value("button"))),
                ) {
                @bridge.construct(v__button.val, [])
              } else {
                @bridge.construct(v__element.val, [v_tag])
              }
            }),
          ),
          (
            "querySelectorAll",
            @bridge.value((v_selector : @bridge.V) => {
              @bridge.call(v_surface, "querySelectorAll", [v_selector])
            }),
          ),
        ]),
      )
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "installSourceEditorRuntime"), [])
      |> ignore
      let v_control : @bridge.V = @bridge.value((v_action : @bridge.V) => {
        @bridge.call(v_surface, "querySelector", [
          @bridge.value(
            "[data-action=\"source-navigation-" + @bridge.text(v_action) + "\"]",
          ),
        ])
      })
      let v_location : @bridge.V = @bridge.call(v_surface, "querySelector", [
        @bridge.value("[data-source-location]"),
      ])
      let v_status : @bridge.V = @bridge.value(() => {
        @bridge.get(
          @bridge.call(v_surface, "querySelector", [
            @bridge.value("[data-source-navigation-status]"),
          ]),
          "textContent",
        )
      })
      let v_original : @bridge.V = @bridge.get(v_editor, "value")
      let scroll = @bridge.object([
        ("scrollTop", @bridge.value(217)),
        ("scrollLeft", @bridge.value(35)),
      ])
      @bridge.put(v_editor, "moonScroller", scroll) |> ignore
      @bridge.put(v_location, "value", @bridge.value("3:2")) |> ignore
      @bridge.call(@bridge.invoke(v_control, [@bridge.value("go")]), "click", [])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(14),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionEnd"),
        @bridge.value(14),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(scroll, "scrollTop"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_control, [@bridge.value("back")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionEnd"),
        @bridge.value(4),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionDirection"),
        @bridge.value("backward"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "scrollTop"),
        @bridge.value(12),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "scrollLeft"),
        @bridge.value(7),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(scroll, "scrollTop"),
        @bridge.value(217),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(scroll, "scrollLeft"),
        @bridge.value(35),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_control, [@bridge.value("forward")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(14),
      ])
      |> ignore
      @bridge.put(v_location, "value", @bridge.value("99")) |> ignore
      @bridge.call(@bridge.invoke(v_control, [@bridge.value("go")]), "click", [])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_status, []),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("3 lines"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(14),
      ])
      |> ignore
      @bridge.put(v_location, "value", @bridge.value("2")) |> ignore
      @bridge.invoke(v_emit.val, [
        @bridge.value("keydown"),
        v_location,
        @bridge.object([("key", @bridge.value("Enter"))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(6),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_emit.val, [
            @bridge.value("keydown"),
            v_editor,
            @bridge.object([
              ("key", @bridge.value("g")),
              ("ctrlKey", @bridge.value(true)),
            ]),
          ]),
          "prevented",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.global("document"), "activeElement"),
        v_location,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_original,
      ])
      |> ignore
      let v_result : @bridge.V = @bridge.construct(v__button.val, [])
      @bridge.put(
        v_result,
        "dataset",
        @bridge.object([
          ("semanticPath", @bridge.value("b.mbt")),
          ("semanticLine", @bridge.value("2")),
          ("semanticColumn", @bridge.value("2")),
        ]),
      )
      |> ignore
      @bridge.call(v_surface, "append", [v_result]) |> ignore
      @bridge.call(v_result, "click", []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_opened,
        @bridge.value("b.mbt"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_control, [@bridge.value("back")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_control, [@bridge.value("cancel")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_control, [@bridge.value("cancel")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_status, []),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("canceled"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(v_result, "click", []) |> ignore
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "sourcePath",
        @bridge.value("b.mbt"),
      )
      |> ignore
      @bridge.put(v_editor, "value", @bridge.value("other\nfile")) |> ignore
      @bridge.put(v_editor, "disabled", @bridge.value(true)) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_control, [@bridge.value("back")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.put(v_editor, "disabled", @bridge.value(false)) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(7),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_control, [@bridge.value("back")]),
          "disabled",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_control, [@bridge.value("back")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_opened,
        @bridge.value("a.mbt"),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "sourcePath",
        @bridge.value("a.mbt"),
      )
      |> ignore
      @bridge.put(v_editor, "value", v_original) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(6),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_original,
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "sourceDirty",
        @bridge.value("true"),
      )
      |> ignore
      @bridge.put(v_editor, "value", @bridge.value("fn target() {}\ntarget()"))
      |> ignore
      @bridge.call(v_editor, "setSelectionRange", [
        @bridge.value(17),
        @bridge.value(17),
      ])
      |> ignore
      @bridge.invoke(v_emit.val, [
        @bridge.value("keydown"),
        v_editor,
        @bridge.object([("key", @bridge.value("F12"))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(3),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionEnd"),
        @bridge.value(9),
      ])
      |> ignore
      @bridge.put(v_editor, "value", @bridge.value("short")) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor]) |> ignore
      @bridge.call(
        @bridge.invoke(v_control, [@bridge.value("back")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(5),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_status, []),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("text changed"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_emit.val, [
            @bridge.value("keydown"),
            v_editor,
            @bridge.object([
              ("key", @bridge.value("g")),
              ("ctrlKey", @bridge.value(true)),
              ("isComposing", @bridge.value(true)),
            ]),
          ]),
          "prevented",
        ),
        @bridge.missing,
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_control, [@bridge.value("forward")]),
        "click",
        [],
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "workspaceId",
        @bridge.value("different"),
      )
      |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_control, [@bridge.value("back")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_control, [@bridge.value("forward")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_control, [@bridge.value("cancel")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
