///|
/// ui/rabbita-desk/code-workbench-resize.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_clamp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_storage_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_column_sizes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_chat_column : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_workbench_resizing : Ref[@bridge.V] = Ref(@bridge.missing)
  v_column_sizes.val = @bridge.value((v_width : @bridge.V, arg_1 : @bridge.V) => {
    let v_navigation : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(240)
    })
    let v_nav_max : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(180),
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(420),
        @bridge.value(
          @bridge.number(v_width) - @bridge.number(@bridge.value(640)),
        ),
      ]),
    ])
    return @bridge.object([
      (
        "navigation",
        @bridge.call(@bridge.global("Math"), "round", [
          @bridge.invoke(v_clamp.val, [
            v_navigation,
            @bridge.value(180),
            v_nav_max,
          ]),
        ]),
      ),
      ("navMax", v_nav_max),
    ])
  })
  v_chat_column.val = @bridge.value((v_width : @bridge.V, arg_1 : @bridge.V) => {
    let v_fraction : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(0.49)
    })
    return @bridge.call(@bridge.global("Math"), "round", [
      @bridge.invoke(v_clamp.val, [
        @bridge.value(@bridge.number(v_width) * @bridge.number(v_fraction)),
        @bridge.value(360),
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(360),
          @bridge.value(
            @bridge.number(v_width) - @bridge.number(@bridge.value(360)),
          ),
        ]),
      ]),
    ])
  })
  v_create_workbench_resizing.val = @bridge.value((
    v_surface : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_on_resize : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(() => @bridge.missing)
    })
    let v_shell : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_navigation : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fraction : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_controls : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_set : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_style : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
    v_refresh.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_surface, "isConnected"))),
        ) {
        return @bridge.missing
      }
      @bridge.invoke(v_style.val, [
        v_shell.val,
        @bridge.value("--code-navigation-width"),
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.get(
              @bridge.invoke(v_column_sizes.val, [
                @bridge.get(v_shell.val, "clientWidth"),
                v_navigation.val,
              ]),
              "navigation",
            ),
          ) +
          "px",
        ),
      ])
      |> ignore
      @bridge.invoke(v_set.val, [
        v_shell.val,
        @bridge.value("data-resizable-columns"),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.invoke(v_set.val, [
        v_surface,
        @bridge.value("data-column-layout"),
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_surface, "clientWidth"),
                @bridge.value(800),
                ">=",
              ),
            ),
          ) {
          @bridge.value("split")
        } else {
          @bridge.value("single")
        },
      ])
      |> ignore
      @bridge.invoke(v_style.val, [
        v_surface,
        @bridge.value("--code-chat-width"),
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.invoke(v_chat_column.val, [
              @bridge.get(v_surface, "clientWidth"),
              v_fraction.val,
            ]),
          ) +
          "px",
        ),
      ])
      |> ignore
      @bridge.call(v_controls.val, "forEach", [
        @bridge.value((v_control : @bridge.V) => {
          @bridge.call(v_control, "refresh", [])
        }),
      ])
      |> ignore
      @bridge.invoke(v_on_resize, []) |> ignore
      @bridge.missing
    })
    v_shell.val = @bridge.call(v_surface, "closest", [
      @bridge.value(".code-main"),
    ])
    let v_workbench : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value(".code-workbench"),
    ])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_shell.val)), () => {
          @bridge.value(!@bridge.truth(v_workbench))
        }),
      ) {
      return @bridge.null_value
    }
    let v_doc : @bridge.V = @bridge.get(v_surface, "ownerDocument")
    let v_win : @bridge.V = @bridge.get(v_doc, "defaultView")
    let mut v_saved : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_saved = @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.call(@bridge.get(v_win, "localStorage"), "getItem", [
              v_storage_key.val,
            ]),
          ])
          v_saved
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    v_navigation.val = if @bridge.truth(
        @bridge.call(@bridge.global("Number"), "isFinite", [
          @bridge.get(v_saved, "navigation"),
        ]),
      ) {
      @bridge.get(v_saved, "navigation")
    } else {
      @bridge.value(240)
    }
    v_fraction.val = if @bridge.truth(
        @bridge.call(@bridge.global("Number"), "isFinite", [
          @bridge.get(v_saved, "fraction"),
        ]),
      ) {
      @bridge.get(v_saved, "fraction")
    } else {
      @bridge.value(0.49)
    }
    v_controls.val = @bridge.list([])
    v_set.val = @bridge.value((
      v_el : @bridge.V,
      v_name : @bridge.V,
      v_value : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(v_el, "getAttribute", [v_name]),
              v_value,
            ),
          ),
        ) {
        @bridge.call(v_el, "setAttribute", [v_name, v_value]) |> ignore
      }
      @bridge.missing
    })
    v_style.val = @bridge.value((
      v_el : @bridge.V,
      v_name : @bridge.V,
      v_value : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(@bridge.get(v_el, "style"), "getPropertyValue", [
                v_name,
              ]),
              v_value,
            ),
          ),
        ) {
        @bridge.call(@bridge.get(v_el, "style"), "setProperty", [
          v_name, v_value,
        ])
        |> ignore
      }
      @bridge.missing
    })
    let v_persist : @bridge.V = @bridge.value(() => {
      match
        @bridge.attempt(() => {
          @bridge.call(@bridge.get(v_win, "localStorage"), "setItem", [
            v_storage_key.val,
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("navigation", v_navigation.val),
                ("fraction", v_fraction.val),
              ]),
            ]),
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      @bridge.missing
    })
    let v_chat : @bridge.V = @bridge.call(v_workbench, "querySelector", [
      @bridge.value(".mooncode-chat-surface"),
    ])
    if @bridge.truth(v_chat) {
      @bridge.put(v_chat, "id", @bridge.value("code-chat-pane")) |> ignore
    }
    @bridge.call(v_controls.val, "push", [
      @bridge.invoke(@bridge.get(bindings, "createColumnResizeControl"), [
        v_doc,
        @bridge.object([
          ("id", @bridge.value("navigation")),
          ("label", @bridge.value("Resize conversation list")),
          ("controls", @bridge.value("code-chat-navigation")),
          (
            "bounds",
            @bridge.value(() => {
              @bridge.list([
                @bridge.value(180),
                @bridge.get(
                  @bridge.invoke(v_column_sizes.val, [
                    @bridge.get(v_shell.val, "clientWidth"),
                  ]),
                  "navMax",
                ),
              ])
            }),
          ),
          (
            "value",
            @bridge.value(() => {
              @bridge.get(
                @bridge.invoke(v_column_sizes.val, [
                  @bridge.get(v_shell.val, "clientWidth"),
                  v_navigation.val,
                ]),
                "navigation",
              )
            }),
          ),
          (
            "change",
            @bridge.value((v_value : @bridge.V) => {
              ({
                v_navigation.val = v_value
                v_navigation.val
              })
              |> ignore
              @bridge.invoke(v_refresh.val, []) |> ignore
              @bridge.missing
            }),
          ),
          (
            "reset",
            @bridge.value(() => {
              ({
                v_navigation.val = @bridge.value(240)
                v_navigation.val
              })
              |> ignore
              @bridge.invoke(v_refresh.val, []) |> ignore
              @bridge.missing
            }),
          ),
          ("persist", v_persist),
          (
            "rect",
            @bridge.value(() => {
              let v_rect : @bridge.V = @bridge.method_if(
                @bridge.call(v_shell.val, "querySelector", [
                  @bridge.value(".mooncode-rail"),
                ]),
                "getBoundingClientRect",
                [],
              )
              return if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_shell.val, "dataset"),
                            "navigation",
                          ),
                          @bridge.value("open"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_win, "innerWidth"),
                            @bridge.value(1100),
                            ">=",
                          ),
                        )
                      },
                    ),
                    () => @bridge.get(v_rect, "height"),
                  ),
                ) {
                @bridge.object([
                  ("x", @bridge.get(v_rect, "right")),
                  ("top", @bridge.get(v_rect, "top")),
                  ("height", @bridge.get(v_rect, "height")),
                ])
              } else {
                @bridge.null_value
              }
            }),
          ),
        ]),
      ]),
    ])
    |> ignore
    @bridge.call(v_controls.val, "push", [
      @bridge.invoke(@bridge.get(bindings, "createColumnResizeControl"), [
        v_doc,
        @bridge.object([
          ("id", @bridge.value("chat")),
          ("label", @bridge.value("Resize chat and work panels")),
          ("controls", @bridge.value("code-chat-pane code-workbench-panel")),
          (
            "bounds",
            @bridge.value(() => {
              @bridge.list([
                @bridge.value(360),
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(360),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_surface, "clientWidth")) -
                    @bridge.number(@bridge.value(360)),
                  ),
                ]),
              ])
            }),
          ),
          (
            "value",
            @bridge.value(() => {
              @bridge.invoke(v_chat_column.val, [
                @bridge.get(v_surface, "clientWidth"),
                v_fraction.val,
              ])
            }),
          ),
          (
            "change",
            @bridge.value((v_value : @bridge.V) => {
              ({
                v_fraction.val = @bridge.value(
                  @bridge.number(v_value) /
                  @bridge.number(@bridge.get(v_surface, "clientWidth")),
                )
                v_fraction.val
              })
              |> ignore
              @bridge.invoke(v_refresh.val, []) |> ignore
              @bridge.missing
            }),
          ),
          (
            "reset",
            @bridge.value(() => {
              ({
                v_fraction.val = @bridge.value(0.49)
                v_fraction.val
              })
              |> ignore
              @bridge.invoke(v_refresh.val, []) |> ignore
              @bridge.missing
            }),
          ),
          ("persist", v_persist),
          (
            "rect",
            @bridge.value(() => {
              let v_rect : @bridge.V = @bridge.method_if(
                v_chat,
                "getBoundingClientRect",
                [],
              )
              return if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_surface, "dataset"),
                            "workbenchFocus",
                          ),
                          @bridge.value("split"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_surface, "clientWidth"),
                            @bridge.value(800),
                            ">=",
                          ),
                        )
                      },
                    ),
                    () => @bridge.get(v_rect, "height"),
                  ),
                ) {
                @bridge.object([
                  ("x", @bridge.get(v_rect, "right")),
                  ("top", @bridge.get(v_rect, "top")),
                  ("height", @bridge.get(v_rect, "height")),
                ])
              } else {
                @bridge.null_value
              }
            }),
          ),
        ]),
      ]),
    ])
    |> ignore
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.get(v_win, "ResizeObserver"),
      [v_refresh.val],
    )
    @bridge.call(v_observer, "observe", [v_shell.val]) |> ignore
    @bridge.call(v_observer, "observe", [v_surface]) |> ignore
    @bridge.invoke(v_refresh.val, []) |> ignore
    return @bridge.object([
      ("refresh", v_refresh.val),
      (
        "dispose",
        @bridge.value(() => {
          @bridge.call(v_observer, "disconnect", []) |> ignore
          @bridge.call(v_controls.val, "forEach", [
            @bridge.value((v_control : @bridge.V) => {
              @bridge.call(v_control, "dispose", [])
            }),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_shell.val, "style"), "removeProperty", [
            @bridge.value("--code-navigation-width"),
          ])
          |> ignore
          @bridge.call(v_shell.val, "removeAttribute", [
            @bridge.value("data-resizable-columns"),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_surface, "style"), "removeProperty", [
            @bridge.value("--code-chat-width"),
          ])
          |> ignore
          @bridge.call(v_surface, "removeAttribute", [
            @bridge.value("data-column-layout"),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_clamp.val = @bridge.value((
    v_value : @bridge.V,
    v_min : @bridge.V,
    v_max : @bridge.V,
  ) => {
    @bridge.call(@bridge.global("Math"), "max", [
      v_min,
      @bridge.call(@bridge.global("Math"), "min", [v_max, v_value]),
    ])
  })
  v_storage_key.val = @bridge.value("moondesk.code-columns")
  @bridge.object([
    ("columnSizes", v_column_sizes.val),
    ("chatColumn", v_chat_column.val),
    ("createWorkbenchResizing", v_create_workbench_resizing.val),
  ])
}
