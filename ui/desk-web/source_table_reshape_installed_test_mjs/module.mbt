///|
/// ui/rabbita-desk/source-table-reshape-installed.test.mjs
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
  let v_choose : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_name : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_configure : Ref[@bridge.V] = Ref(@bridge.missing)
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
      item_702 in @bridge.entries(
        @bridge.alternative(@bridge.call(v_listeners.val, "get", [v_type]), () => {
          @bridge.list([])
        }),
      ) {
      let v_handler : @bridge.V = item_702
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
  v_open.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_path : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("draft.csv")
    })
    let v_raw : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("id,Jan,Feb\n001,10,20\n002,,=1+1\n")
    })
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
        ("workspaceId", @bridge.value("workspace-a")),
        ("sourceDirty", @bridge.value("false")),
      ]),
    ])
    |> ignore
    let v_add : @bridge.V = @bridge.value((v_tag : @bridge.V, v_id : @bridge.V) => {
      let v_element : @bridge.V = @bridge.invoke(v_make.val, [v_tag])
      @bridge.put(@bridge.get(v_element, "dataset"), "testid", v_id) |> ignore
      @bridge.call(v_surface.val, "append", [v_element]) |> ignore
      return v_element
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
      item_4458 in @bridge.entries(
        @bridge.list([
          @bridge.value("source-completions"),
          @bridge.value("source-local-diagnostics"),
          @bridge.value("source-semantic-results"),
        ]),
      ) {
      let v_id : @bridge.V = item_4458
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
    @bridge.put(v_inputs.val, "length", @bridge.value(0)) |> ignore
    return v_editor
  })
  v_configure.val = @bridge.value(() => {
    @bridge.invoke(v_choose.val, [@bridge.value("Feb")]) |> ignore
    @bridge.invoke(v_choose.val, [@bridge.value("Jan")]) |> ignore
    @bridge.invoke(v_name.val, [
      @bridge.value("variable"),
      @bridge.value("month"),
    ])
    |> ignore
    @bridge.invoke(v_name.val, [@bridge.value("value"), @bridge.value("amount")])
    |> ignore
    @bridge.missing
  })
  v_listeners.val = @bridge.construct(@bridge.global("Map"), [])
  v_inputs.val = @bridge.list([])
  v_key.val = @bridge.value((v_text : @bridge.V) => {
    @bridge.call(
      @bridge.call(v_text, "replace", [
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
        @bridge.value((_v__ : @bridge.V, v_char : @bridge.V) => {
          @bridge.call(v_char, "toUpperCase", [])
        }),
      ],
    )
  })
  v__el.val = @bridge.factory(arguments => {
    let instance_798 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_798,
      "setAttribute",
      @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
        @bridge.put(
          @bridge.get(instance_798, "attrs"),
          @bridge.text(v_name),
          v_value,
        )
        |> ignore
        if @bridge.truth(
            @bridge.call(v_name, "startsWith", [@bridge.value("data-")]),
          ) {
          @bridge.put(
            @bridge.get(instance_798, "dataset"),
            @bridge.text(@bridge.invoke(v_key.val, [v_name])),
            v_value,
          )
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_798,
      "removeAttribute",
      @bridge.value((v_name : @bridge.V) => {
        @bridge.remove(@bridge.get(instance_798, "attrs"), @bridge.text(v_name))
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_798,
      "append",
      @bridge.variadic(
        @bridge.value((v_items : @bridge.V) => {
          for item_1235 in @bridge.entries(v_items) {
            let v_child : @bridge.V = item_1235
            @bridge.put(v_child, "parentElement", instance_798) |> ignore
            @bridge.call(@bridge.get(instance_798, "children"), "push", [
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
      instance_798,
      "replaceChildren",
      @bridge.variadic(
        @bridge.value((v_items : @bridge.V) => {
          @bridge.put(instance_798, "children", @bridge.list([])) |> ignore
          @bridge.call(
            instance_798,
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
      instance_798,
      "matches",
      @bridge.value((v_selector : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_selector, @bridge.value(".source-editor")),
            ),
          ) {
          return @bridge.value(
            @bridge.equal(
              @bridge.get(instance_798, "className"),
              @bridge.value("source-editor"),
            ),
          )
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_selector, @bridge.value("code"))),
          ) {
          return @bridge.value(
            @bridge.equal(
              @bridge.get(instance_798, "tagName"),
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
            @bridge.get(instance_798, "dataset"),
            @bridge.text(
              @bridge.invoke(v_key.val, [
                @bridge.get(v_match, @bridge.text(@bridge.value(1))),
              ]),
            ),
          )
        } else {
          @bridge.get(
            @bridge.get(instance_798, "attrs"),
            @bridge.text(@bridge.get(v_match, @bridge.text(@bridge.value(1)))),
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
                    @bridge.get(v_match, @bridge.text(@bridge.value(2))),
                    v_value,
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
      instance_798,
      "closest",
      @bridge.value((v_selector : @bridge.V) => {
        return if @bridge.truth(
            @bridge.call(instance_798, "matches", [v_selector]),
          ) {
          instance_798
        } else {
          @bridge.alternative(
            @bridge.method_if(
              @bridge.get(instance_798, "parentElement"),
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
      instance_798,
      "querySelectorAll",
      @bridge.value((v_selector : @bridge.V) => {
        if @bridge.truth(
            @bridge.call(v_selector, "includes", [@bridge.value(" ")]),
          ) {
          let group_2019 : @bridge.V = @bridge.call(v_selector, "split", [
            @bridge.value(" "),
          ])
          let v_a : @bridge.V = @bridge.get(group_2019, "0")
          let v_b : @bridge.V = @bridge.get(group_2019, "1")
          return @bridge.alternative(
            @bridge.method_if(
              @bridge.call(instance_798, "querySelector", [v_a]),
              "querySelectorAll",
              [v_b],
            ),
            () => @bridge.list([]),
          )
        }
        return @bridge.call(@bridge.get(instance_798, "children"), "flatMap", [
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
        ])
      }),
    )
    |> ignore
    @bridge.put(
      instance_798,
      "querySelector",
      @bridge.value((v_selector : @bridge.V) => {
        return @bridge.alternative(
          @bridge.get(
            @bridge.call(instance_798, "querySelectorAll", [v_selector]),
            @bridge.text(@bridge.value(0)),
          ),
          () => @bridge.null_value,
        )
      }),
    )
    |> ignore
    @bridge.put(
      instance_798,
      "focus",
      @bridge.value(() => {
        @bridge.put(@bridge.global("document"), "activeElement", instance_798)
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_798,
      "click",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(instance_798, "disabled"))),
          ) {
          @bridge.invoke(v_emit.val, [@bridge.value("click"), instance_798])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_798,
      "dispatchEvent",
      @bridge.value((v_event : @bridge.V) => {
        @bridge.invoke(v_emit.val, [@bridge.get(v_event, "type"), instance_798])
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
          instance_798,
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
    instance_798
  })
  v__input.val = @bridge.factory(
    arguments => {
      let instance_2480 = @bridge.inherit_instance(
        v__el.val,
        @bridge.invoke(
          @bridge.value(() => @bridge.list([@bridge.value("input")])),
          arguments,
        ),
      )
      @bridge.invoke(
        @bridge.value(() => {
          @bridge.put(instance_2480, "value", @bridge.value("")) |> ignore
          @bridge.put(instance_2480, "checked", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_2480
    },
    base=v__el.val,
  )
  v__textarea.val = @bridge.factory(
    arguments => {
      let instance_2579 = @bridge.inherit_instance(
        v__el.val,
        @bridge.invoke(
          @bridge.value(() => @bridge.list([@bridge.value("textarea")])),
          arguments,
        ),
      )
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        instance_2579,
        @bridge.value("value"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => {
              return @bridge.call(
                @bridge.get(instance_2579, "raw"),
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
            @bridge.value((v_value : @bridge.V) => {
              @bridge.put(
                instance_2579,
                "raw",
                @bridge.invoke(@bridge.global("String"), [v_value]),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        ]),
      ])
      |> ignore
      @bridge.put(
        instance_2579,
        "setRangeText",
        @bridge.value((
          v_text : @bridge.V,
          v_start : @bridge.V,
          v_end : @bridge.V,
        ) => {
          @bridge.put(
            instance_2579,
            "value",
            @bridge.add(
              @bridge.add(
                @bridge.call(@bridge.get(instance_2579, "value"), "slice", [
                  @bridge.value(0),
                  v_start,
                ]),
                v_text,
              ),
              @bridge.call(@bridge.get(instance_2579, "value"), "slice", [v_end]),
            ),
          )
          |> ignore
          @bridge.call(instance_2579, "setSelectionRange", [
            v_start,
            @bridge.add(v_start, @bridge.get(v_text, "length")),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_2579,
        "setSelectionRange",
        @bridge.value((
          v_start : @bridge.V,
          v_end : @bridge.V,
          arg_2 : @bridge.V,
        ) => {
          let v_direction : @bridge.V = @bridge.defaulted(arg_2, () => {
            @bridge.value("none")
          })
          @bridge.put(
            instance_2579,
            "selectionStart",
            @bridge.call(@bridge.global("Math"), "min", [
              v_start,
              @bridge.get(@bridge.get(instance_2579, "value"), "length"),
            ]),
          )
          |> ignore
          @bridge.put(
            instance_2579,
            "selectionEnd",
            @bridge.call(@bridge.global("Math"), "min", [
              v_end,
              @bridge.get(@bridge.get(instance_2579, "value"), "length"),
            ]),
          )
          |> ignore
          @bridge.put(instance_2579, "selectionDirection", v_direction)
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value(() => {
          @bridge.put(instance_2579, "raw", @bridge.value("")) |> ignore
          @bridge.put(instance_2579, "selectionStart", @bridge.value(0))
          |> ignore
          @bridge.put(instance_2579, "selectionEnd", @bridge.value(0)) |> ignore
          @bridge.put(
            instance_2579,
            "selectionDirection",
            @bridge.value("none"),
          )
          |> ignore
          @bridge.put(instance_2579, "scrollTop", @bridge.value(0)) |> ignore
          @bridge.put(instance_2579, "scrollLeft", @bridge.value(0)) |> ignore
          @bridge.put(instance_2579, "readOnly", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_2579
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
          let instance_3581 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_3581,
            "observe",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          instance_3581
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
            @bridge.value((v_selector : @bridge.V) => {
              @bridge.alternative(
                @bridge.method_if(v_surface.val, "querySelectorAll", [
                  v_selector,
                ]),
                () => @bridge.list([]),
              )
            }),
          ),
          (
            "addEventListener",
            @bridge.value((v_type : @bridge.V, v_handler : @bridge.V) => {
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
                    @bridge.list([v_handler]),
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
  let v_field : @bridge.V = @bridge.value((v_name : @bridge.V) => {
    @bridge.call(v_surface.val, "querySelector", [
      @bridge.value("[data-table-reshape-" + @bridge.text(v_name) + "]"),
    ])
  })
  let v_button : @bridge.V = @bridge.value((v_name : @bridge.V) => {
    @bridge.call(v_surface.val, "querySelector", [
      @bridge.value(
        "[data-action=\"source-table-reshape-" + @bridge.text(v_name) + "\"]",
      ),
    ])
  })
  let v_measures : @bridge.V = @bridge.value(() => {
    @bridge.call(v_surface.val, "querySelectorAll", [
      @bridge.value("[data-table-reshape-measure]"),
    ])
  })
  v_choose.val = @bridge.value((v_name : @bridge.V) => {
    let v_input : @bridge.V = @bridge.call(
      @bridge.invoke(v_measures, []),
      "find",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_item, "value"), v_name))
        }),
      ],
    )
    @bridge.put(v_input, "checked", @bridge.value(true)) |> ignore
    @bridge.invoke(v_emit.val, [@bridge.value("input"), v_input]) |> ignore
    @bridge.missing
  })
  v_name.val = @bridge.value((v_kind : @bridge.V, v_value : @bridge.V) => {
    @bridge.put(@bridge.invoke(v_field, [v_kind]), "value", v_value) |> ignore
    @bridge.invoke(v_emit.val, [
      @bridge.value("input"),
      @bridge.invoke(v_field, [v_kind]),
    ])
    |> ignore
    @bridge.missing
  })
  let v_selection : @bridge.V = @bridge.value((v_editor : @bridge.V) => {
    @bridge.list([
      @bridge.get(v_editor, "selectionStart"),
      @bridge.get(v_editor, "selectionEnd"),
      @bridge.get(v_editor, "selectionDirection"),
    ])
  })
  @bridge.invoke(v_open.val, []) |> ignore
  @bridge.invoke(@bridge.get(bindings, "installSourceEditorRuntime"), [])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed Preview, Apply and Undo preserve current unsaved values and exact original selection",
    ),
    @bridge.value(() => {
      let v_editor : @bridge.V = @bridge.invoke(v_open.val, [
        @bridge.value("draft.csv"),
        @bridge.value(
          "﻿id,Jan,Feb\r\n001,\"line1\r\nline2\",\r\n002,003,=1+1\r\n",
        ),
      ])
      @bridge.put(
        v_editor,
        "value",
        @bridge.add(@bridge.get(v_editor, "value"), @bridge.value("003,9,10\n")),
      )
      |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor]) |> ignore
      @bridge.put(v_inputs.val, "length", @bridge.value(0)) |> ignore
      let v_original : @bridge.V = @bridge.get(v_editor, "value")
      @bridge.call(v_editor, "setSelectionRange", [
        @bridge.value(3),
        @bridge.value(11),
        @bridge.value("backward"),
      ])
      |> ignore
      @bridge.invoke(v_configure.val, []) |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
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
        @bridge.get(v_inputs.val, "length"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.call(@bridge.global("JSON"), "parse", [
              @bridge.get(
                @bridge.invoke(v_field, [@bridge.value("preview")]),
                "textContent",
              ),
            ]),
            "rows",
          ),
          "map",
          [@bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "cells"))],
        ),
        @bridge.list([
          @bridge.list([
            @bridge.value("001"),
            @bridge.value("Jan"),
            @bridge.value("line1\nline2"),
          ]),
          @bridge.list([
            @bridge.value("001"),
            @bridge.value("Feb"),
            @bridge.value(""),
          ]),
          @bridge.list([
            @bridge.value("002"),
            @bridge.value("Jan"),
            @bridge.value("003"),
          ]),
          @bridge.list([
            @bridge.value("002"),
            @bridge.value("Feb"),
            @bridge.value("=1+1"),
          ]),
          @bridge.list([
            @bridge.value("003"),
            @bridge.value("Jan"),
            @bridge.value("9"),
          ]),
          @bridge.list([
            @bridge.value("003"),
            @bridge.value("Feb"),
            @bridge.value("10"),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("apply")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_inputs.val, "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("undo")]),
          "disabled",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
              @bridge.get(v_editor, "value"),
            ]),
            "rows",
          ),
          "length",
        ),
        @bridge.value(6),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_editor, "value"), "includes", [
          @bridge.value("\r"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.invoke(v_button, [@bridge.value("undo")]), "click", [])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_original,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_selection, [v_editor]),
        @bridge.list([
          @bridge.value(3),
          @bridge.value(11),
          @bridge.value("backward"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_inputs.val, "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("undo")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed cancel and stale measurement/name selections do not mutate the draft",
    ),
    @bridge.value(() => {
      let v_editor : @bridge.V = @bridge.invoke(v_open.val, [])
      let v_original : @bridge.V = @bridge.get(v_editor, "value")
      @bridge.invoke(v_configure.val, []) |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("cancel")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_original,
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v_measures, []),
          @bridge.text(@bridge.value(1)),
        ),
        "checked",
        @bridge.value(false),
      )
      |> ignore
      @bridge.invoke(v_emit.val, [
        @bridge.value("input"),
        @bridge.get(
          @bridge.invoke(v_measures, []),
          @bridge.text(@bridge.value(1)),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.invoke(v_choose.val, [@bridge.value("Jan")]) |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.invoke(v_name.val, [
        @bridge.value("value"),
        @bridge.value("quantity"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_field, [@bridge.value("variable")]),
        "value",
        @bridge.value("period"),
      )
      |> ignore
      @bridge.invoke(v_emit.val, [
        @bridge.value("click"),
        @bridge.invoke(v_button, [@bridge.value("apply")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_original,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_inputs.val, "length"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("installed stale draft invalidates preview and scoped Undo"),
    @bridge.value(() => {
      let v_editor : @bridge.V = @bridge.invoke(v_open.val, [])
      @bridge.invoke(v_configure.val, []) |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.put(
        v_editor,
        "value",
        @bridge.add(@bridge.get(v_editor, "value"), @bridge.value("003,5,6\n")),
      )
      |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("apply")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("undo")]),
          "disabled",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.put(
        v_editor,
        "value",
        @bridge.add(
          @bridge.get(v_editor, "value"),
          @bridge.value("004,Jan,7\n"),
        ),
      )
      |> ignore
      let v_edited : @bridge.V = @bridge.get(v_editor, "value")
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor]) |> ignore
      @bridge.invoke(v_emit.val, [
        @bridge.value("click"),
        @bridge.invoke(v_button, [@bridge.value("undo")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("undo")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_edited,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed Apply rejects a stale draft even when its input event was missed",
    ),
    @bridge.value(() => {
      let v_editor : @bridge.V = @bridge.invoke(v_open.val, [])
      @bridge.invoke(v_configure.val, []) |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.put(
        v_editor,
        "value",
        @bridge.add(@bridge.get(v_editor, "value"), @bridge.value("003,5,6\n")),
      )
      |> ignore
      let v_edited : @bridge.V = @bridge.get(v_editor, "value")
      @bridge.invoke(v_emit.val, [
        @bridge.value("click"),
        @bridge.invoke(v_button, [@bridge.value("apply")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_edited,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_inputs.val, "length"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed replacement editor instance discards old plans even at the same path",
    ),
    @bridge.value(() => {
      let v_editor : @bridge.V = @bridge.invoke(v_open.val, [])
      @bridge.invoke(v_configure.val, []) |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      let v_replacement : @bridge.V = @bridge.construct(v__textarea.val, [])
      @bridge.put(
        @bridge.get(v_replacement, "dataset"),
        "testid",
        @bridge.value("source-editor-input"),
      )
      |> ignore
      @bridge.put(v_replacement, "value", @bridge.get(v_editor, "value"))
      |> ignore
      @bridge.put(v_replacement, "parentElement", v_surface.val) |> ignore
      @bridge.put(
        @bridge.get(v_surface.val, "children"),
        @bridge.text(@bridge.value(0)),
        v_replacement,
      )
      |> ignore
      @bridge.invoke(v_emit.val, [
        @bridge.value("click"),
        @bridge.invoke(v_button, [@bridge.value("apply")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_replacement, "value"),
        @bridge.get(v_editor, "value"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.invoke(v_measures, []), "some", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "checked")),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed settings edits invalidate scoped Undo even without an input event",
    ),
    @bridge.value(() => {
      let v_editor : @bridge.V = @bridge.invoke(v_open.val, [])
      @bridge.invoke(v_configure.val, []) |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("apply")]),
        "click",
        [],
      )
      |> ignore
      let v_applied : @bridge.V = @bridge.get(v_editor, "value")
      @bridge.put(
        @bridge.invoke(v_field, [@bridge.value("variable")]),
        "value",
        @bridge.value("different"),
      )
      |> ignore
      @bridge.invoke(v_emit.val, [
        @bridge.value("click"),
        @bridge.invoke(v_button, [@bridge.value("undo")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_applied,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("undo")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed file, workspace and unsupported context changes clear selections, preview and Undo",
    ),
    @bridge.value(() => {
      for
        item_9192 in @bridge.entries(
          @bridge.list([
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(v_surface.val, "dataset"),
                "sourcePath",
                @bridge.value("other.csv"),
              )
              |> ignore
              @bridge.missing
            }),
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(v_surface.val, "dataset"),
                "workspaceId",
                @bridge.value("workspace-b"),
              )
              |> ignore
              @bridge.missing
            }),
          ]),
        ) {
        let v_change : @bridge.V = item_9192
        let v_editor : @bridge.V = @bridge.invoke(v_open.val, [])
        @bridge.invoke(v_configure.val, []) |> ignore
        @bridge.call(
          @bridge.invoke(v_button, [@bridge.value("review")]),
          "click",
          [],
        )
        |> ignore
        @bridge.invoke(v_change, []) |> ignore
        @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(v_button, [@bridge.value("apply")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(@bridge.invoke(v_measures, []), "some", [
            @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "checked")),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(v_field, [@bridge.value("variable")]),
            "value",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.invoke(v_configure.val, []) |> ignore
        @bridge.call(
          @bridge.invoke(v_button, [@bridge.value("review")]),
          "click",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "click",
          [],
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_surface.val, "dataset"),
          "sourcePath",
          @bridge.value("notes.txt"),
        )
        |> ignore
        @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.call(v_surface.val, "querySelector", [
              @bridge.value("[data-table-reshape]"),
            ]),
            "hidden",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(v_surface.val, "dataset"),
          "sourcePath",
          @bridge.value("other.csv"),
        )
        |> ignore
        @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(v_button, [@bridge.value("undo")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed disabled and read-only access transitions invalidate plans and Undo",
    ),
    @bridge.value(() => {
      for
        item_9998 in @bridge.entries(
          @bridge.list([@bridge.value("disabled"), @bridge.value("readOnly")]),
        ) {
        let v_access : @bridge.V = item_9998
        let v_editor : @bridge.V = @bridge.invoke(v_open.val, [])
        let v_original : @bridge.V = @bridge.get(v_editor, "value")
        @bridge.invoke(v_configure.val, []) |> ignore
        @bridge.call(
          @bridge.invoke(v_button, [@bridge.value("review")]),
          "click",
          [],
        )
        |> ignore
        @bridge.put(v_editor, @bridge.text(v_access), @bridge.value(true))
        |> ignore
        @bridge.invoke(v_emit.val, [
          @bridge.value("click"),
          @bridge.invoke(v_button, [@bridge.value("apply")]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_editor, "value"),
          v_original,
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(v_button, [@bridge.value("apply")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(v_button, [@bridge.value("review")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.put(v_editor, @bridge.text(v_access), @bridge.value(false))
        |> ignore
        @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
        |> ignore
        @bridge.call(
          @bridge.invoke(v_button, [@bridge.value("review")]),
          "click",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "click",
          [],
        )
        |> ignore
        let v_applied : @bridge.V = @bridge.get(v_editor, "value")
        @bridge.put(v_editor, @bridge.text(v_access), @bridge.value(true))
        |> ignore
        @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
        |> ignore
        @bridge.put(v_editor, @bridge.text(v_access), @bridge.value(false))
        |> ignore
        @bridge.invoke(v_emit.val, [@bridge.value("scroll"), v_editor])
        |> ignore
        @bridge.invoke(v_emit.val, [
          @bridge.value("click"),
          @bridge.invoke(v_button, [@bridge.value("undo")]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_editor, "value"),
          v_applied,
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(v_button, [@bridge.value("undo")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed failed partial replacement restores content and selection without input",
    ),
    @bridge.value(() => {
      let v_editor : @bridge.V = @bridge.invoke(v_open.val, [])
      let v_original : @bridge.V = @bridge.get(v_editor, "value")
      @bridge.invoke(v_configure.val, []) |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(v_editor, "setSelectionRange", [
        @bridge.value(2),
        @bridge.value(8),
        @bridge.value("backward"),
      ])
      |> ignore
      @bridge.put(
        v_editor,
        "setRangeText",
        @bridge.bind_method(context_10933 => {
          @bridge.value(() => {
            @bridge.put(context_10933, "value", @bridge.value("partial"))
            |> ignore
            @bridge.call(context_10933, "setSelectionRange", [
              @bridge.value(0),
              @bridge.value(1),
            ])
            |> ignore
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value("Injected replacement failure"),
              ]),
            )
          })
        }),
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("apply")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_original,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_selection, [v_editor]),
        @bridge.list([
          @bridge.value(2),
          @bridge.value(8),
          @bridge.value("backward"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_inputs.val, "length"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.invoke(v_field, [@bridge.value("status")]),
          "textContent",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Injected"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("undo")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed retained-output mismatch and dispatch failure both restore original draft and selection",
    ),
    @bridge.value(() => {
      for
        item_11423 in @bridge.entries(
          @bridge.list([@bridge.value("retention"), @bridge.value("dispatch")]),
        ) {
        let v_fault : @bridge.V = item_11423
        let v_editor : @bridge.V = @bridge.invoke(v_open.val, [])
        let v_original : @bridge.V = @bridge.get(v_editor, "value")
        @bridge.invoke(v_configure.val, []) |> ignore
        @bridge.call(
          @bridge.invoke(v_button, [@bridge.value("review")]),
          "click",
          [],
        )
        |> ignore
        @bridge.call(v_editor, "setSelectionRange", [
          @bridge.value(1),
          @bridge.value(5),
          @bridge.value("forward"),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_fault, @bridge.value("retention"))),
          ) {
          @bridge.put(
            v_editor,
            "setRangeText",
            @bridge.bind_method(context_11658 => {
              @bridge.value(() => {
                @bridge.put(context_11658, "value", @bridge.value("truncated"))
                |> ignore
                @bridge.missing
              })
            }),
          )
          |> ignore
        } else {
          @bridge.put(
            v_editor,
            "dispatchEvent",
            @bridge.value(() => {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value("Injected event failure"),
                ]),
              )
            }),
          )
          |> ignore
        }
        @bridge.call(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "click",
          [],
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_editor, "value"),
          v_original,
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.invoke(v_selection, [v_editor]),
          @bridge.list([
            @bridge.value(1),
            @bridge.value(5),
            @bridge.value("forward"),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(v_button, [@bridge.value("undo")]),
            "disabled",
          ),
          @bridge.value(true),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed failed Undo restores the already-applied draft and selection",
    ),
    @bridge.value(() => {
      let v_editor : @bridge.V = @bridge.invoke(v_open.val, [])
      @bridge.invoke(v_configure.val, []) |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("apply")]),
        "click",
        [],
      )
      |> ignore
      let v_applied : @bridge.V = @bridge.get(v_editor, "value")
      @bridge.call(v_editor, "setSelectionRange", [
        @bridge.value(4),
        @bridge.value(9),
        @bridge.value("backward"),
      ])
      |> ignore
      @bridge.put(
        v_editor,
        "setRangeText",
        @bridge.bind_method(context_12230 => {
          @bridge.value(() => {
            @bridge.put(context_12230, "value", @bridge.value("partial"))
            |> ignore
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value("Injected undo failure"),
              ]),
            )
          })
        }),
      )
      |> ignore
      @bridge.call(@bridge.invoke(v_button, [@bridge.value("undo")]), "click", [])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_applied,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_selection, [v_editor]),
        @bridge.list([
          @bridge.value(4),
          @bridge.value(9),
          @bridge.value("backward"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed TSV uses exact Unicode headers and displays text without HTML interpretation",
    ),
    @bridge.value(() => {
      let v_editor : @bridge.V = @bridge.invoke(v_open.val, [
        @bridge.value("draft.tsv"),
        @bridge.value("id\t 月 \t<script>\n001\t😀\t\"a\tb\"\n"),
      ])
      @bridge.invoke(v_choose.val, [@bridge.value("<script>")]) |> ignore
      @bridge.invoke(v_choose.val, [@bridge.value(" 月 ")]) |> ignore
      @bridge.invoke(v_name.val, [
        @bridge.value("variable"),
        @bridge.value("項目"),
      ])
      |> ignore
      @bridge.invoke(v_name.val, [@bridge.value("value"), @bridge.value("値")])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.invoke(v_field, [@bridge.value("preview")]),
          "textContent",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("<script>"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("apply")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
              @bridge.get(v_editor, "value"),
              @bridge.value("\t"),
            ]),
            "rows",
          ),
          "map",
          [@bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "cells"))],
        ),
        @bridge.list([
          @bridge.list([
            @bridge.value("001"),
            @bridge.value(" 月 "),
            @bridge.value("😀"),
          ]),
          @bridge.list([
            @bridge.value("001"),
            @bridge.value("<script>"),
            @bridge.value("a\tb"),
          ]),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed malformed input, collisions and expansion errors leave the unsaved draft unchanged",
    ),
    @bridge.value(() => {
      let mut v_editor : @bridge.V = @bridge.invoke(v_open.val, [
        @bridge.value("draft.csv"),
        @bridge.add(
          @bridge.value("id,Jan,Feb\n"),
          @bridge.call(@bridge.value("x,1,2\n"), "repeat", [@bridge.value(51)]),
        ),
      ])
      let mut v_original : @bridge.V = @bridge.get(v_editor, "value")
      @bridge.invoke(v_configure.val, []) |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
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
          @bridge.value("102 records"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("apply")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_original,
      ])
      |> ignore
      ({
        v_editor = @bridge.invoke(v_open.val, [])
        v_editor
      })
      |> ignore
      ({
        v_original = @bridge.get(v_editor, "value")
        v_original
      })
      |> ignore
      @bridge.invoke(v_configure.val, []) |> ignore
      @bridge.invoke(v_name.val, [
        @bridge.value("variable"),
        @bridge.value("id"),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_button, [@bridge.value("review")]),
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
          @bridge.value("distinct"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_editor, "value"),
        v_original,
      ])
      |> ignore
      @bridge.put(v_editor, "value", @bridge.value("id,Jan\n\"unterminated"))
      |> ignore
      @bridge.invoke(v_emit.val, [@bridge.value("input"), v_editor]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("review")]),
          "disabled",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_button, [@bridge.value("undo")]),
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
