///|
/// ui/rabbita-desk/source-table-deduplicate-installed.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_listeners : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inputs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_emit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__el : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__input : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__textarea : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_surface : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_b : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_editor : Ref[@bridge.V] = Ref(@bridge.missing)
  v_emit.val = @bridge.value((v_type : @bridge.V, v_target : @bridge.V) => {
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
      @bridge.call(v_inputs.val, "push", [@bridge.get(v_target, "value")])
      |> ignore
    }
    for
      item_660 in @bridge.entries(
        @bridge.alternative(@bridge.call(v_listeners.val, "get", [v_type]), () => {
          @bridge.list([])
        }),
      ) {
      let v_handler : @bridge.V = item_660
      @bridge.invoke(v_handler, [
        @bridge.object([
          ("type", v_type),
          ("target", v_target),
          ("preventDefault", @bridge.value(() => @bridge.missing)),
        ]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_open.val = @bridge.value((v_path : @bridge.V, v_raw : @bridge.V) => {
    ({
      v_surface.val = @bridge.construct(v__el.val, [])
      v_surface.val
    })
    |> ignore
    @bridge.put(v_surface.val, "className", @bridge.value("source-editor"))
    |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      @bridge.get(v_surface.val, "dataset"),
      @bridge.object([
        ("testid", @bridge.value("source-editor")),
        ("sourcePath", v_path),
        ("workspaceId", @bridge.value("review-workspace")),
        ("sourceDirty", @bridge.value("false")),
      ]),
    ])
    |> ignore
    let v_add : @bridge.V = @bridge.value((v_tag : @bridge.V, v_id : @bridge.V) => {
      let v_el : @bridge.V = @bridge.invoke(v_make.val, [v_tag])
      @bridge.put(@bridge.get(v_el, "dataset"), "testid", v_id) |> ignore
      @bridge.call(v_surface.val, "append", [v_el]) |> ignore
      return v_el
    })
    let v_editor : @bridge.V = @bridge.invoke(v_add, [
      @bridge.value("textarea"),
      @bridge.value("source-editor-input"),
    ])
    @bridge.put(v_editor, "value", v_raw) |> ignore
    @bridge.call(
      @bridge.invoke(v_add, [
        @bridge.value("pre"),
        @bridge.value("source-highlight"),
      ]),
      "append",
      [@bridge.construct(v__el.val, [@bridge.value("code")])],
    )
    |> ignore
    for
      item_4027 in @bridge.entries(
        @bridge.list([
          @bridge.value("source-completions"),
          @bridge.value("source-local-diagnostics"),
          @bridge.value("source-semantic-results"),
        ]),
      ) {
      let v_id : @bridge.V = item_4027
      @bridge.invoke(v_add, [@bridge.value("div"), v_id]) |> ignore
    }
    @bridge.put(
      @bridge.invoke(v_add, [
        @bridge.value("span"),
        @bridge.value("source-language"),
      ]),
      "textContent",
      @bridge.value("Plain text"),
    )
    |> ignore
    @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor]) |> ignore
    return v_editor
  })
  v_listeners.val = @bridge.construct(@bridge.global("Map"), [])
  v_inputs.val = @bridge.list([])
  v_key.val = @bridge.value((v_s : @bridge.V) => {
    @bridge.call(
      @bridge.call(v_s, "replace", [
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
        @bridge.value((_v__ : @bridge.V, v_c : @bridge.V) => {
          @bridge.call(v_c, "toUpperCase", [])
        }),
      ],
    )
  })
  v__el.val = @bridge.factory(arguments => {
    let instance_758 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_758,
      "setAttribute",
      @bridge.value((v_k : @bridge.V, v_v : @bridge.V) => {
        @bridge.put(@bridge.get(instance_758, "attrs"), @bridge.text(v_k), v_v)
        |> ignore
        if @bridge.truth(
            @bridge.call(v_k, "startsWith", [@bridge.value("data-")]),
          ) {
          @bridge.put(
            @bridge.get(instance_758, "dataset"),
            @bridge.text(@bridge.invoke(v_key.val, [v_k])),
            v_v,
          )
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_758,
      "removeAttribute",
      @bridge.value((v_k : @bridge.V) => {
        @bridge.remove(@bridge.get(instance_758, "attrs"), @bridge.text(v_k))
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_758,
      "append",
      @bridge.variadic(
        @bridge.value((v_items : @bridge.V) => {
          for item_1168 in @bridge.entries(v_items) {
            let v_child : @bridge.V = item_1168
            @bridge.put(v_child, "parentElement", instance_758) |> ignore
            @bridge.call(@bridge.get(instance_758, "children"), "push", [
              v_child,
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ),
    )
    |> ignore
    @bridge.put(
      instance_758,
      "replaceChildren",
      @bridge.variadic(
        @bridge.value((v_items : @bridge.V) => {
          @bridge.put(instance_758, "children", @bridge.list([])) |> ignore
          @bridge.call(
            instance_758,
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
      instance_758,
      "matches",
      @bridge.value((v_s : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_s, @bridge.value(".source-editor"))),
          ) {
          return @bridge.value(
            @bridge.equal(
              @bridge.get(instance_758, "className"),
              @bridge.value("source-editor"),
            ),
          )
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_s, @bridge.value("code"))),
          ) {
          return @bridge.value(
            @bridge.equal(
              @bridge.get(instance_758, "tagName"),
              @bridge.value("code"),
            ),
          )
        }
        let v_m : @bridge.V = @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^\\[([^=\\]]+)(?:=\"([^\"]*)\")?\\]$"),
            @bridge.value(""),
          ]),
          "exec",
          [v_s],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_m))) {
          return @bridge.value(false)
        }
        let v_v : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(v_m, @bridge.text(@bridge.value(1))),
              "startsWith",
              [@bridge.value("data-")],
            ),
          ) {
          @bridge.get(
            @bridge.get(instance_758, "dataset"),
            @bridge.text(
              @bridge.invoke(v_key.val, [
                @bridge.get(v_m, @bridge.text(@bridge.value(1))),
              ]),
            ),
          )
        } else {
          @bridge.get(
            @bridge.get(instance_758, "attrs"),
            @bridge.text(@bridge.get(v_m, @bridge.text(@bridge.value(1)))),
          )
        }
        return @bridge.and_then(
          @bridge.value(!@bridge.equal(v_v, @bridge.missing)),
          () => {
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_m, @bridge.text(@bridge.value(2))),
                  @bridge.missing,
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_m, @bridge.text(@bridge.value(2))),
                    v_v,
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
      instance_758,
      "closest",
      @bridge.value((v_s : @bridge.V) => {
        return if @bridge.truth(@bridge.call(instance_758, "matches", [v_s])) {
          instance_758
        } else {
          @bridge.alternative(
            @bridge.method_if(
              @bridge.get(instance_758, "parentElement"),
              "closest",
              [v_s],
            ),
            () => @bridge.null_value,
          )
        }
      }),
    )
    |> ignore
    @bridge.put(
      instance_758,
      "querySelectorAll",
      @bridge.value((v_s : @bridge.V) => {
        if @bridge.truth(@bridge.call(v_s, "includes", [@bridge.value(" ")])) {
          let group_1849 : @bridge.V = @bridge.call(v_s, "split", [
            @bridge.value(" "),
          ])
          let v_a : @bridge.V = @bridge.get(group_1849, "0")
          let v_b : @bridge.V = @bridge.get(group_1849, "1")
          return @bridge.alternative(
            @bridge.method_if(
              @bridge.call(instance_758, "querySelector", [v_a]),
              "querySelectorAll",
              [v_b],
            ),
            () => @bridge.list([]),
          )
        }
        return @bridge.call(@bridge.get(instance_758, "children"), "flatMap", [
          @bridge.value((v_c : @bridge.V) => {
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  if @bridge.truth(@bridge.call(v_c, "matches", [v_s])) {
                    @bridge.list([v_c])
                  } else {
                    @bridge.list([])
                  },
                ]),
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_c, "querySelectorAll", [v_s]),
                ]),
              ]),
            )
          }),
        ])
      }),
    )
    |> ignore
    @bridge.put(
      instance_758,
      "querySelector",
      @bridge.value((v_s : @bridge.V) => {
        return @bridge.alternative(
          @bridge.get(
            @bridge.call(instance_758, "querySelectorAll", [v_s]),
            @bridge.text(@bridge.value(0)),
          ),
          () => @bridge.null_value,
        )
      }),
    )
    |> ignore
    @bridge.put(
      instance_758,
      "focus",
      @bridge.value(() => {
        @bridge.put(@bridge.global("document"), "activeElement", instance_758)
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_758,
      "click",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(instance_758, "disabled"))),
          ) {
          @bridge.invoke(v_emit.val, [@bridge.value("click"), instance_758])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_758,
      "dispatchEvent",
      @bridge.value((v_e : @bridge.V) => {
        @bridge.invoke(v_emit.val, [@bridge.get(v_e, "type"), instance_758])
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
        @bridge.call(@bridge.global("Object"), "assign", [
          instance_758,
          @bridge.object([
            ("tagName", v_tag),
            ("dataset", @bridge.object([])),
            ("attrs", @bridge.object([])),
            ("children", @bridge.list([])),
            ("style", @bridge.object([])),
            ("textContent", @bridge.value("")),
            ("className", @bridge.value("")),
            ("disabled", @bridge.value(false)),
            ("isConnected", @bridge.value(true)),
            (
              "classList",
              @bridge.object([
                ("toggle", @bridge.value(() => @bridge.missing)),
                ("add", @bridge.value(() => @bridge.missing)),
                ("remove", @bridge.value(() => @bridge.missing)),
              ]),
            ),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
      arguments,
    )
    |> ignore
    instance_758
  })
  v__input.val = @bridge.factory(
    arguments => {
      let instance_2250 = @bridge.inherit_instance(
        v__el.val,
        @bridge.invoke(
          @bridge.value(() => @bridge.list([@bridge.value("input")])),
          arguments,
        ),
      )
      @bridge.invoke(
        @bridge.value(() => {
          @bridge.put(instance_2250, "value", @bridge.value("")) |> ignore
          @bridge.put(instance_2250, "checked", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_2250
    },
    base=v__el.val,
  )
  v__textarea.val = @bridge.factory(
    arguments => {
      let instance_2349 = @bridge.inherit_instance(
        v__el.val,
        @bridge.invoke(
          @bridge.value(() => @bridge.list([@bridge.value("textarea")])),
          arguments,
        ),
      )
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        instance_2349,
        @bridge.value("value"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => {
              return @bridge.call(
                @bridge.get(instance_2349, "raw"),
                "replace",
                [
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("\\r\\n?"),
                    @bridge.value("g"),
                  ]),
                  @bridge.value("\n"),
                ],
              )
            }),
          ),
          (
            "set",
            @bridge.value((v_v : @bridge.V) => {
              @bridge.put(
                instance_2349,
                "raw",
                @bridge.invoke(@bridge.global("String"), [v_v]),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ]),
      ])
      |> ignore
      @bridge.put(
        instance_2349,
        "setRangeText",
        @bridge.value((v_s : @bridge.V, v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.put(
            instance_2349,
            "value",
            @bridge.add(
              @bridge.add(
                @bridge.call(@bridge.get(instance_2349, "value"), "slice", [
                  @bridge.value(0),
                  v_a,
                ]),
                v_s,
              ),
              @bridge.call(@bridge.get(instance_2349, "value"), "slice", [v_b]),
            ),
          )
          |> ignore
          @bridge.call(instance_2349, "setSelectionRange", [
            v_a,
            @bridge.add(v_a, @bridge.get(v_s, "length")),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_2349,
        "setSelectionRange",
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V, arg_2 : @bridge.V) => {
          let v_d : @bridge.V = @bridge.defaulted(arg_2, () => {
            @bridge.value("none")
          })
          @bridge.put(
            instance_2349,
            "selectionStart",
            @bridge.call(@bridge.global("Math"), "min", [
              v_a,
              @bridge.get(@bridge.get(instance_2349, "value"), "length"),
            ]),
          )
          |> ignore
          @bridge.put(
            instance_2349,
            "selectionEnd",
            @bridge.call(@bridge.global("Math"), "min", [
              v_b,
              @bridge.get(@bridge.get(instance_2349, "value"), "length"),
            ]),
          )
          |> ignore
          @bridge.put(instance_2349, "selectionDirection", v_d) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value(() => {
          @bridge.put(instance_2349, "raw", @bridge.value("")) |> ignore
          @bridge.put(instance_2349, "selectionStart", @bridge.value(0))
          |> ignore
          @bridge.put(instance_2349, "selectionEnd", @bridge.value(0)) |> ignore
          @bridge.put(
            instance_2349,
            "selectionDirection",
            @bridge.value("none"),
          )
          |> ignore
          @bridge.put(instance_2349, "scrollTop", @bridge.value(0)) |> ignore
          @bridge.put(instance_2349, "scrollLeft", @bridge.value(0)) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_2349
    },
    base=v__el.val,
  )
  v_make.val = @bridge.value((v_tag : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_tag, @bridge.value("textarea"))),
      ) {
      @bridge.construct(v__textarea.val, [])
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_tag, @bridge.value("input"))),
      ) {
      @bridge.construct(v__input.val, [])
    } else {
      @bridge.construct(v__el.val, [v_tag])
    }
  })
  v_surface.val = @bridge.missing
  @bridge.call(@bridge.global("Object"), "assign", [
    @bridge.global("globalThis"),
    @bridge.object([
      ("Element", v__el.val),
      ("HTMLElement", v__el.val),
      ("HTMLInputElement", v__input.val),
      ("HTMLTextAreaElement", v__textarea.val),
      ("HTMLButtonElement", v__el.val),
      (
        "requestAnimationFrame",
        @bridge.value((v_fn : @bridge.V) => @bridge.invoke(v_fn, [])),
      ),
      (
        "MutationObserver",
        @bridge.factory(_ => {
          let instance_3252 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_3252,
            "observe",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          instance_3252
        }),
      ),
      (
        "getComputedStyle",
        @bridge.value(() => {
          @bridge.object([("lineHeight", @bridge.value("20px"))])
        }),
      ),
      (
        "document",
        @bridge.object([
          ("body", @bridge.construct(v__el.val, [@bridge.value("body")])),
          ("activeElement", @bridge.null_value),
          ("createElement", v_make.val),
          ("getElementById", @bridge.value(() => v_surface.val)),
          (
            "querySelectorAll",
            @bridge.value((v_s : @bridge.V) => {
              @bridge.alternative(
                @bridge.method_if(v_surface.val, "querySelectorAll", [v_s]),
                () => @bridge.list([]),
              )
            }),
          ),
          (
            "addEventListener",
            @bridge.value((v_type : @bridge.V, v_fn : @bridge.V) => {
              @bridge.call(v_listeners.val, "set", [
                v_type,
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.alternative(
                        @bridge.call(v_listeners.val, "get", [v_type]),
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
        ]),
      ),
    ]),
  ])
  |> ignore
  let v_f : @bridge.V = @bridge.value((v_name : @bridge.V) => {
    @bridge.call(v_surface.val, "querySelector", [
      @bridge.value("[data-table-deduplicate-" + @bridge.text(v_name) + "]"),
    ])
  })
  v_b.val = @bridge.value((v_name : @bridge.V) => {
    @bridge.call(v_surface.val, "querySelector", [
      @bridge.value(
        "[data-action=\"source-table-deduplicate-" +
        @bridge.text(v_name) +
        "\"]",
      ),
    ])
  })
  let v_keys : @bridge.V = @bridge.value(() => {
    @bridge.call(v_surface.val, "querySelectorAll", [
      @bridge.value("[data-table-deduplicate-key]"),
    ])
  })
  let v_choose : @bridge.V = @bridge.value((v_name : @bridge.V) => {
    let v_input : @bridge.V = @bridge.call(@bridge.invoke(v_keys, []), "find", [
      @bridge.value((v_i : @bridge.V) => {
        @bridge.value(@bridge.equal(@bridge.get(v_i, "value"), v_name))
      }),
    ])
    @bridge.put(v_input, "checked", @bridge.value(true)) |> ignore
    @bridge.invoke(v_emit.val, [@bridge.value("input"), v_input]) |> ignore
    @bridge.missing
  })
  v_editor.val = @bridge.invoke(v_open.val, [
    @bridge.value("lookup.csv"),
    @bridge.value("id,name\r\n001,\"old\r\nvalue\"\r\n002,other\r\n001,new\r\n"),
  ])
  @bridge.invoke(@bridge.get(bindings, "installSourceEditorRuntime"), [])
  |> ignore
  let v_original : @bridge.V = @bridge.get(v_editor.val, "value")
  @bridge.invoke(v_choose, [@bridge.value("id")]) |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("last")]), "click", [])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(v_editor.val, "value"),
    v_original,
  ])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(v_inputs.val, "length"),
    @bridge.value(0),
  ])
  |> ignore
  let v_preview : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
    @bridge.get(@bridge.invoke(v_f, [@bridge.value("preview")]), "textContent"),
  ])
  @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
    @bridge.call(@bridge.get(v_preview, "removed"), "map", [
      @bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "number")),
    ]),
    @bridge.list([@bridge.value(2)]),
  ])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(
      @bridge.get(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_preview, "duplicates"),
              @bridge.text(@bridge.value(0)),
            ),
            "records",
          ),
          @bridge.text(@bridge.value(0)),
        ),
        "cells",
      ),
      @bridge.text(@bridge.value(1)),
    ),
    @bridge.value("old\nvalue"),
  ])
  |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("apply")]), "click", [])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(v_inputs.val, "length"),
    @bridge.value(1),
  ])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
    @bridge.call(
      @bridge.get(
        @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
          @bridge.get(v_editor.val, "value"),
        ]),
        "rows",
      ),
      "map",
      [@bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "cells"))],
    ),
    @bridge.list([
      @bridge.list([@bridge.value("002"), @bridge.value("other")]),
      @bridge.list([@bridge.value("001"), @bridge.value("new")]),
    ]),
  ])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.call(@bridge.get(v_editor.val, "value"), "includes", [
      @bridge.value("\r"),
    ]),
    @bridge.value(false),
  ])
  |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("undo")]), "click", [])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(v_editor.val, "value"),
    v_original,
  ])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(v_inputs.val, "length"),
    @bridge.value(2),
  ])
  |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("first")]), "click", [])
  |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("cancel")]), "click", [])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(@bridge.invoke(v_b.val, [@bridge.value("apply")]), "disabled"),
    @bridge.value(true),
  ])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(v_editor.val, "value"),
    v_original,
  ])
  |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("first")]), "click", [])
  |> ignore
  @bridge.put(
    @bridge.get(@bridge.invoke(v_keys, []), @bridge.text(@bridge.value(0))),
    "checked",
    @bridge.value(false),
  )
  |> ignore
  @bridge.invoke(v_emit.val, [
    @bridge.value("input"),
    @bridge.get(@bridge.invoke(v_keys, []), @bridge.text(@bridge.value(0))),
  ])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(@bridge.invoke(v_b.val, [@bridge.value("apply")]), "disabled"),
    @bridge.value(true),
  ])
  |> ignore
  @bridge.invoke(v_choose, [@bridge.value("id")]) |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("first")]), "click", [])
  |> ignore
  @bridge.put(
    v_editor.val,
    "value",
    @bridge.add(
      @bridge.get(v_editor.val, "value"),
      @bridge.value("003,extra\n"),
    ),
  )
  |> ignore
  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor.val]) |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(@bridge.invoke(v_b.val, [@bridge.value("apply")]), "disabled"),
    @bridge.value(true),
  ])
  |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("last")]), "click", [])
  |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("apply")]), "click", [])
  |> ignore
  @bridge.put(
    v_editor.val,
    "value",
    @bridge.add(@bridge.get(v_editor.val, "value"), @bridge.value("004,next\n")),
  )
  |> ignore
  @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor.val]) |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(@bridge.invoke(v_b.val, [@bridge.value("undo")]), "disabled"),
    @bridge.value(true),
  ])
  |> ignore
  @bridge.put(
    @bridge.get(v_surface.val, "dataset"),
    "sourcePath",
    @bridge.value("different.csv"),
  )
  |> ignore
  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor.val]) |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.call(@bridge.invoke(v_keys, []), "some", [
      @bridge.value((v_i : @bridge.V) => @bridge.get(v_i, "checked")),
    ]),
    @bridge.value(false),
  ])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(@bridge.invoke(v_b.val, [@bridge.value("undo")]), "disabled"),
    @bridge.value(true),
  ])
  |> ignore
  @bridge.invoke(v_choose, [@bridge.value("id")]) |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("last")]), "click", [])
  |> ignore
  @bridge.put(v_editor.val, "disabled", @bridge.value(true)) |> ignore
  @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor.val]) |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
    @bridge.get(@bridge.invoke(v_b.val, [@bridge.value("apply")]), "disabled"),
    @bridge.value(true),
  ])
  |> ignore
  ({
    v_editor.val = @bridge.invoke(v_open.val, [
      @bridge.value("lookup.tsv"),
      @bridge.value("id\tname\n\tblank\n\tother\na\tfirst\na\tlast\n"),
    ])
    v_editor.val
  })
  |> ignore
  @bridge.invoke(v_choose, [@bridge.value("id")]) |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("last")]), "click", [])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "match", [
    @bridge.get(@bridge.invoke(v_f, [@bridge.value("status")]), "textContent"),
    @bridge.construct(@bridge.global("RegExp"), [
      @bridge.value("2 blank-key"),
      @bridge.value(""),
    ]),
  ])
  |> ignore
  @bridge.call(@bridge.invoke(v_b.val, [@bridge.value("apply")]), "click", [])
  |> ignore
  @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
    @bridge.call(
      @bridge.get(
        @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
          @bridge.get(v_editor.val, "value"),
          @bridge.value("\t"),
        ]),
        "rows",
      ),
      "map",
      [@bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "cells"))],
    ),
    @bridge.list([
      @bridge.list([@bridge.value(""), @bridge.value("blank")]),
      @bridge.list([@bridge.value(""), @bridge.value("other")]),
      @bridge.list([@bridge.value("a"), @bridge.value("last")]),
    ]),
  ])
  |> ignore
  @bridge.call(@bridge.global("console"), "log", [
    @bridge.value(
      "Installed production event handlers: preview, first/last, Apply, cancel, scoped Undo, LF textarea, stale draft/settings/file and TSV blank-key retention passed. Native save/reopen/lookup unrun.",
    ),
  ])
  |> ignore
  @bridge.object([])
}
