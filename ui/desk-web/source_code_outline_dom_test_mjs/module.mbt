///|
/// ui/rabbita-desk/source-code-outline-dom.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed code outline filters current drafts and navigates without editing",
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
          let object_324 = @bridge.object([])
          @bridge.put(object_324, "target", v_target) |> ignore
          @bridge.put(object_324, "key", @bridge.value("")) |> ignore
          @bridge.put(
            object_324,
            "preventDefault",
            @bridge.value(() => {
              @bridge.put(object_324, "prevented", @bridge.value(true))
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [object_324, v_rest])
          |> ignore
          object_324
        }
        for
          item_398 in @bridge.entries(
            @bridge.alternative(@bridge.call(v_listeners, "get", [v_type]), () => {
              @bridge.list([])
            }),
          ) {
          let v_fn : @bridge.V = item_398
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
        let instance_572 = @bridge.call(@bridge.global("Object"), "create", [
          @bridge.get(@bridge.global("Object"), "prototype"),
        ])
        @bridge.put(
          instance_572,
          "setAttribute",
          @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
            @bridge.put(
              @bridge.get(instance_572, "attrs"),
              @bridge.text(v_key),
              v_value,
            )
            |> ignore
            if @bridge.truth(
                @bridge.call(v_key, "startsWith", [@bridge.value("data-")]),
              ) {
              @bridge.put(
                @bridge.get(instance_572, "dataset"),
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
          instance_572,
          "removeAttribute",
          @bridge.value((v_key : @bridge.V) => {
            @bridge.remove(
              @bridge.get(instance_572, "attrs"),
              @bridge.text(v_key),
            )
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          instance_572,
          "append",
          @bridge.variadic(
            @bridge.value((v_nodes : @bridge.V) => {
              for item_1045 in @bridge.entries(v_nodes) {
                let v_node : @bridge.V = item_1045
                @bridge.put(v_node, "parentElement", instance_572) |> ignore
                @bridge.call(@bridge.get(instance_572, "children"), "push", [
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
          instance_572,
          "replaceChildren",
          @bridge.variadic(
            @bridge.value((v_nodes : @bridge.V) => {
              @bridge.put(instance_572, "children", @bridge.list([])) |> ignore
              @bridge.call(
                instance_572,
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
          instance_572,
          "matches",
          @bridge.value((v_selector : @bridge.V) => {
            if @bridge.text(v_selector) == ".source-edit-tools" {
              return @bridge.value(
                @bridge.text(@bridge.get(instance_572, "className")) ==
                "source-edit-tools",
              )
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_selector, @bridge.value(".source-editor")),
                ),
              ) {
              return @bridge.value(
                @bridge.equal(
                  @bridge.get(instance_572, "className"),
                  @bridge.value("source-editor"),
                ),
              )
            }
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_selector, @bridge.value("code"))),
              ) {
              return @bridge.value(
                @bridge.equal(
                  @bridge.get(instance_572, "tagName"),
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
                @bridge.get(instance_572, "dataset"),
                @bridge.text(
                  @bridge.invoke(v_dataset_key.val, [
                    @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                  ]),
                ),
              )
            } else {
              @bridge.get(
                @bridge.get(instance_572, "attrs"),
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
          instance_572,
          "closest",
          @bridge.value((v_selector : @bridge.V) => {
            return if @bridge.truth(
                @bridge.call(instance_572, "matches", [v_selector]),
              ) {
              instance_572
            } else {
              @bridge.alternative(
                @bridge.method_if(
                  @bridge.get(instance_572, "parentElement"),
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
          instance_572,
          "querySelectorAll",
          @bridge.value((v_selector : @bridge.V) => {
            if @bridge.truth(
                @bridge.call(v_selector, "includes", [@bridge.value(" ")]),
              ) {
              let group_1857 : @bridge.V = @bridge.call(v_selector, "split", [
                @bridge.value(" "),
              ])
              let v_first : @bridge.V = @bridge.get(group_1857, "0")
              let v_second : @bridge.V = @bridge.get(group_1857, "1")
              return @bridge.alternative(
                @bridge.method_if(
                  @bridge.call(instance_572, "querySelector", [v_first]),
                  "querySelectorAll",
                  [v_second],
                ),
                () => @bridge.list([]),
              )
            }
            return @bridge.call(
              @bridge.get(instance_572, "children"),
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
          instance_572,
          "querySelector",
          @bridge.value((v_selector : @bridge.V) => {
            return @bridge.alternative(
              @bridge.get(
                @bridge.call(instance_572, "querySelectorAll", [v_selector]),
                @bridge.text(@bridge.value(0)),
              ),
              () => @bridge.null_value,
            )
          }),
        )
        |> ignore
        @bridge.put(
          instance_572,
          "focus",
          @bridge.value(() => {
            @bridge.put(
              @bridge.global("document"),
              "activeElement",
              instance_572,
            )
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          instance_572,
          "click",
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(instance_572, "disabled")),
                ),
              ) {
              @bridge.invoke(v_emit.val, [@bridge.value("click"), instance_572])
              |> ignore
              @bridge.method_if(instance_572, "onClick", []) |> ignore
            }
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          instance_572,
          "dispatchEvent",
          @bridge.value((v_event : @bridge.V) => {
            @bridge.invoke(v_emit.val, [
              @bridge.get(v_event, "type"),
              instance_572,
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
            @bridge.put(instance_572, "tagName", v_tag) |> ignore
            @bridge.put(instance_572, "dataset", @bridge.object([])) |> ignore
            @bridge.put(instance_572, "children", @bridge.list([])) |> ignore
            @bridge.put(instance_572, "attrs", @bridge.object([])) |> ignore
            @bridge.put(instance_572, "textContent", @bridge.value(""))
            |> ignore
            @bridge.put(instance_572, "className", @bridge.value("")) |> ignore
            @bridge.put(instance_572, "disabled", @bridge.value(false))
            |> ignore
            @bridge.put(instance_572, "isConnected", @bridge.value(true))
            |> ignore
            @bridge.put(
              instance_572,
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
        instance_572
      })
      v__input.val = @bridge.factory(
        arguments => {
          let instance_2374 = @bridge.inherit_instance(
            v__element.val,
            @bridge.invoke(
              @bridge.value(() => @bridge.list([@bridge.value("input")])),
              arguments,
            ),
          )
          @bridge.invoke(
            @bridge.value(() => {
              @bridge.put(instance_2374, "value", @bridge.value("")) |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_2374
        },
        base=v__element.val,
      )
      v__button.val = @bridge.factory(
        arguments => {
          let instance_2458 = @bridge.inherit_instance(
            v__element.val,
            @bridge.invoke(
              @bridge.value(() => @bridge.list([@bridge.value("button")])),
              arguments,
            ),
          )
          @bridge.invoke(@bridge.value(() => @bridge.missing), arguments)
          |> ignore
          instance_2458
        },
        base=v__element.val,
      )
      v__textarea.val = @bridge.factory(
        arguments => {
          let instance_2527 = @bridge.inherit_instance(
            v__element.val,
            @bridge.invoke(
              @bridge.value(() => @bridge.list([@bridge.value("textarea")])),
              arguments,
            ),
          )
          @bridge.put(
            instance_2527,
            "setSelectionRange",
            @bridge.value((
              v_start : @bridge.V,
              v_end : @bridge.V,
              arg_2 : @bridge.V,
            ) => {
              let v_direction : @bridge.V = @bridge.defaulted(arg_2, () => {
                @bridge.value("none")
              })
              @bridge.put(instance_2527, "selectionStart", v_start) |> ignore
              @bridge.put(instance_2527, "selectionEnd", v_end) |> ignore
              @bridge.put(instance_2527, "selectionDirection", v_direction)
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.invoke(
            @bridge.value(() => {
              @bridge.put(
                instance_2527,
                "value",
                @bridge.value("first\nsecond\nthird"),
              )
              |> ignore
              @bridge.put(instance_2527, "selectionStart", @bridge.value(1))
              |> ignore
              @bridge.put(instance_2527, "selectionEnd", @bridge.value(4))
              |> ignore
              @bridge.put(
                instance_2527,
                "selectionDirection",
                @bridge.value("backward"),
              )
              |> ignore
              @bridge.put(instance_2527, "scrollTop", @bridge.value(12))
              |> ignore
              @bridge.put(instance_2527, "scrollLeft", @bridge.value(7))
              |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_2527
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
              let instance_3168 = @bridge.call(
                @bridge.global("Object"),
                "create",
                [@bridge.get(@bridge.global("Object"), "prototype")],
              )
              @bridge.put(
                instance_3168,
                "observe",
                @bridge.value(() => @bridge.missing),
              )
              |> ignore
              instance_3168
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
      let tools = @bridge.construct(v__element.val, [@bridge.value("details")])
      @bridge.put(tools, "className", @bridge.value("source-edit-tools"))
      |> ignore
      @bridge.put(tools, "open", @bridge.value(false)) |> ignore
      @bridge.call(v_surface, "append", [tools]) |> ignore
      @bridge.invoke(@bridge.get(bindings, "installSourceEditorRuntime"), [])
      |> ignore
      @bridge.put(v_editor, "value", @bridge.value("fn initial() {}")) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor]) |> ignore
      let panel = @bridge.call(v_surface, "querySelector", [
        @bridge.value("[data-code-outline]"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.value(@bridge.present(panel)),
        @bridge.value(false),
        @bridge.value("editing with closed tools must not build the outline"),
      ])
      |> ignore
      @bridge.put(tools, "open", @bridge.value(true)) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("toggle"), tools]) |> ignore
      let v_filter : @bridge.V = @bridge.call(v_surface, "querySelector", [
        @bridge.value("[data-code-outline-filter]"),
      ])
      let v_status : @bridge.V = @bridge.value(() => {
        @bridge.get(
          @bridge.call(v_surface, "querySelector", [
            @bridge.value("[data-code-outline-status]"),
          ]),
          "textContent",
        )
      })
      let v_items : @bridge.V = @bridge.value(() => {
        @bridge.get(
          @bridge.call(v_surface, "querySelector", [
            @bridge.value("[data-code-outline-list]"),
          ]),
          "children",
        )
      })
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_items, []), "length"),
        @bridge.value(1),
        @bridge.value("opening Edit tools reads the current draft"),
      ])
      |> ignore
      @bridge.put(
        v_editor,
        "value",
        @bridge.value(
          "///|\npub fn Cat::jump() {}\n// fn fake() {}\nstruct Cat {}\nfn later() {}",
        ),
      )
      |> ignore
      @bridge.call(v_editor, "setSelectionRange", [
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_items, []), "length"),
        @bridge.value(3),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_items, []),
            @bridge.text(@bridge.value(0)),
          ),
          "textContent",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Cat::jump · L2"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_status, []),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Not compiler symbols"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_bytes : @bridge.V = @bridge.get(v_editor, "value")
      let v_dirty : @bridge.V = @bridge.get(
        @bridge.get(v_surface, "dataset"),
        "sourceRuntimeDirty",
      )
      @bridge.call(
        @bridge.get(@bridge.invoke(v_items, []), @bridge.text(@bridge.value(0))),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.call(v_bytes, "indexOf", [@bridge.value("Cat::jump")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionEnd"),
        @bridge.add(
          @bridge.call(v_bytes, "indexOf", [@bridge.value("Cat::jump")]),
          @bridge.get(@bridge.value("Cat::jump"), "length"),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_bytes,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_surface, "dataset"), "sourceRuntimeDirty"),
        v_dirty,
      ])
      |> ignore
      @bridge.call(
        @bridge.call(v_surface, "querySelector", [
          @bridge.value("[data-action=\"source-navigation-back\"]"),
        ]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.put(v_filter, "value", @bridge.value("LATER")) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_filter]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_items, []), "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_items, []),
            @bridge.text(@bridge.value(0)),
          ),
          "textContent",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("later"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.put(v_filter, "value", @bridge.value("missing")) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_filter]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_items, []), "length"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_status, []),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("0 matching"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.put(v_filter, "value", @bridge.value("")) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_filter]) |> ignore
      let v_stale : @bridge.V = @bridge.get(
        @bridge.invoke(v_items, []),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.put(v_editor, "value", @bridge.value("fn refreshed() {}"))
      |> ignore
      @bridge.call(v_stale, "click", []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "selectionStart"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_items, []), "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_items, []),
            @bridge.text(@bridge.value(0)),
          ),
          "textContent",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("refreshed"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.put(v_filter, "value", @bridge.value("ref")) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_filter]) |> ignore
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "sourcePath",
        @bridge.value("b.mbt"),
      )
      |> ignore
      @bridge.put(v_editor, "value", @bridge.value("fn other() {}")) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_filter, "value"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_items, []),
            @bridge.text(@bridge.value(0)),
          ),
          "textContent",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("other"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.put(v_editor, "disabled", @bridge.value(true)) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_items, []),
            @bridge.text(@bridge.value(0)),
          ),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_filter, "disabled"),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(v_surface, "querySelector", [
            @bridge.value("[data-testid=\"source-local-diagnostics\"]"),
          ]),
          "textContent",
        ),
        @bridge.value(""),
        @bridge.value("unavailable source is not a successful diagnostic check"),
      ])
      |> ignore
      @bridge.put(v_editor, "disabled", @bridge.value(false)) |> ignore
      @bridge.put(
        v_editor,
        "value",
        @bridge.call(
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.object([("length", @bridge.value(105))]),
            @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
              @bridge.value("fn item" + @bridge.text(v_i) + "() {}")
            }),
          ]),
          "join",
          [@bridge.value("\n")],
        ),
      )
      |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_items, []), "length"),
        @bridge.value(100),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_status, []),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("105 matching; showing 100"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.put(v_filter, "value", @bridge.value("item104")) |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_filter]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_items, []), "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.put(
        v_editor,
        "value",
        @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(120001)]),
      )
      |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_items, []), "length"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(v_status, []),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("unavailable above"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.invoke(v_node.val, [
        @bridge.value("span"),
        @bridge.value("unused"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
