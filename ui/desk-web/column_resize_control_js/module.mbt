///|
/// ui/rabbita-desk/column-resize-control.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_clamp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_column_resize_control : Ref[@bridge.V] = Ref(@bridge.missing)
  // Outside Rabbita's reconciled tree: main/section nodes are reused between pages.
  v_create_column_resize_control.val = @bridge.value((
    v_doc : @bridge.V,
    v_config : @bridge.V,
  ) => {
    let v_win : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_handle : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_menu : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_drag : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_next_x : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ignore_click : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_horizontal : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_direction : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_apply : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_buttons : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_finish : Ref[@bridge.V] = Ref(@bridge.missing)
    v_refresh.val = @bridge.value(() => {
      let v_rect : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_label : Ref[@bridge.V] = Ref(@bridge.missing)
      v_rect.val = @bridge.call(v_config, "rect", [])
      @bridge.put(
        v_handle.val,
        "hidden",
        @bridge.value(!@bridge.truth(v_rect.val)),
      )
      |> ignore
      if @bridge.truth(@bridge.value(!@bridge.truth(v_rect.val))) {
        @bridge.put(v_menu.val, "open", @bridge.value(false)) |> ignore
        return @bridge.missing
      }
      let v_row : @bridge.V = @bridge.invoke(v_horizontal.val, [])
      v_label.val = @bridge.invoke(@bridge.get(bindings, "uiText"), [
        if @bridge.truth(
            @bridge.and_then(v_row, () => @bridge.get(v_config, "rowLabel")),
          ) {
          @bridge.get(v_config, "rowLabel")
        } else {
          @bridge.get(v_config, "label")
        },
      ])
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(v_handle.val, "getAttribute", [
                @bridge.value("aria-label"),
              ]),
              v_label.val,
            ),
          ),
        ) {
        @bridge.call(v_handle.val, "setAttribute", [
          @bridge.value("aria-label"),
          v_label.val,
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(v_menu.val, "getAttribute", [
                @bridge.value("aria-label"),
              ]),
              v_label.val,
            ),
          ),
        ) {
        @bridge.call(v_menu.val, "setAttribute", [
          @bridge.value("aria-label"),
          v_label.val,
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(v_handle.val, "classList"), "toggle", [
        @bridge.value("workspace-row-resizer"),
        v_row,
      ])
      |> ignore
      @bridge.call(v_handle.val, "setAttribute", [
        @bridge.value("aria-orientation"),
        if @bridge.truth(v_row) {
          @bridge.value("horizontal")
        } else {
          @bridge.value("vertical")
        },
      ])
      |> ignore
      let v_labels : @bridge.V = if @bridge.truth(v_row) {
        @bridge.list([
          @bridge.value("Shorter"),
          @bridge.value("Taller"),
          @bridge.value("Reset height"),
        ])
      } else {
        @bridge.list([
          @bridge.value("Narrower"),
          @bridge.value("Wider"),
          @bridge.value("Reset width"),
        ])
      }
      @bridge.call(v_buttons.val, "forEach", [
        @bridge.value((v_button : @bridge.V, v_index : @bridge.V) => {
          let v_text : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "uiText"),
            [@bridge.get(v_labels, @bridge.text(v_index))],
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_button, "textContent"), v_text),
              ),
            ) {
            @bridge.put(v_button, "textContent", v_text) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      let v_geometry : @bridge.V = if @bridge.truth(v_row) {
        @bridge.object([
          (
            "left",
            @bridge.value(
              "" + @bridge.text(@bridge.get(v_rect.val, "left")) + "px",
            ),
          ),
          (
            "top",
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.value(
                  @bridge.number(@bridge.get(v_rect.val, "y")) -
                  @bridge.number(@bridge.value(6)),
                ),
              ) +
              "px",
            ),
          ),
          (
            "width",
            @bridge.value(
              "" + @bridge.text(@bridge.get(v_rect.val, "width")) + "px",
            ),
          ),
          ("height", @bridge.value("12px")),
        ])
      } else {
        @bridge.object([
          (
            "left",
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.value(
                  @bridge.number(@bridge.get(v_rect.val, "x")) -
                  @bridge.number(@bridge.value(6)),
                ),
              ) +
              "px",
            ),
          ),
          (
            "top",
            @bridge.value(
              "" + @bridge.text(@bridge.get(v_rect.val, "top")) + "px",
            ),
          ),
          ("width", @bridge.value("12px")),
          (
            "height",
            @bridge.value(
              "" + @bridge.text(@bridge.get(v_rect.val, "height")) + "px",
            ),
          ),
        ])
      }
      for
        item_3078 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [v_geometry]),
        ) {
        let group_3089 : @bridge.V = item_3078
        let v_key : @bridge.V = @bridge.get(group_3089, "0")
        let v_value : @bridge.V = @bridge.get(group_3089, "1")
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.get(v_handle.val, "style"),
                  @bridge.text(v_key),
                ),
                v_value,
              ),
            ),
          ) {
          @bridge.put(
            @bridge.get(v_handle.val, "style"),
            @bridge.text(v_key),
            v_value,
          )
          |> ignore
        }
      }
      let group_3214 : @bridge.V = @bridge.call(v_config, "bounds", [])
      let v_min : @bridge.V = @bridge.get(group_3214, "0")
      let v_max : @bridge.V = @bridge.get(group_3214, "1")
      for
        item_3247 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [
            @bridge.object([
              ("aria-valuemin", v_min),
              ("aria-valuemax", v_max),
              (
                "aria-valuenow",
                @bridge.call(@bridge.global("Math"), "round", [
                  @bridge.call(v_config, "value", []),
                ]),
              ),
            ]),
          ]),
        ) {
        let group_3258 : @bridge.V = item_3247
        let v_key : @bridge.V = @bridge.get(group_3258, "0")
        let v_value : @bridge.V = @bridge.get(group_3258, "1")
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.call(v_handle.val, "getAttribute", [v_key]),
                @bridge.invoke(@bridge.global("String"), [v_value]),
              ),
            ),
          ) {
          @bridge.call(v_handle.val, "setAttribute", [v_key, v_value]) |> ignore
        }
      }
      @bridge.missing
    })
    v_finish.val = @bridge.value((arg_0 : @bridge.V) => {
      let v_cancel : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.value(false)
      })
      if @bridge.truth(@bridge.value(!@bridge.truth(v_drag.val))) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.value(!@bridge.equal(v_frame.val, @bridge.null_value)),
        ) {
        @bridge.call(v_win.val, "cancelAnimationFrame", [v_frame.val]) |> ignore
      }
      ({
        v_frame.val = @bridge.null_value
        v_frame.val
      })
      |> ignore
      let v_previous : @bridge.V = v_drag.val
      if @bridge.truth(v_cancel) {
        @bridge.invoke(v_apply.val, [@bridge.get(v_previous, "width")])
        |> ignore
      } else if @bridge.truth(
          @bridge.value(!@bridge.equal(v_next_x.val, @bridge.null_value)),
        ) {
        @bridge.invoke(v_apply.val, [
          @bridge.add(
            @bridge.get(v_previous, "width"),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_next_x.val) -
                  @bridge.number(@bridge.get(v_previous, "x")),
                ),
              ) *
              @bridge.number(@bridge.get(v_previous, "direction")),
            ),
          ),
        ])
        |> ignore
      }
      ({
        v_next_x.val = @bridge.null_value
        v_next_x.val
      })
      |> ignore
      ({
        v_drag.val = @bridge.null_value
        v_drag.val
      })
      |> ignore
      ({
        v_ignore_click.val = @bridge.get(v_previous, "moved")
        v_ignore_click.val
      })
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_doc, "body"), "classList"),
        "remove",
        [@bridge.value("is-resizing-workspace")],
      )
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_doc, "body"), "classList"),
        "remove",
        [@bridge.value("is-resizing-workspace-row")],
      )
      |> ignore
      @bridge.call(@bridge.get(v_handle.val, "classList"), "remove", [
        @bridge.value("is-dragging"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.method_if(v_handle.val, "hasPointerCapture", [
            @bridge.get(v_previous, "id"),
          ]),
        ) {
        @bridge.call(v_handle.val, "releasePointerCapture", [
          @bridge.get(v_previous, "id"),
        ])
        |> ignore
      }
      if @bridge.truth(@bridge.value(!@bridge.truth(v_cancel))) {
        @bridge.call(v_config, "persist", []) |> ignore
      }
      @bridge.invoke(v_refresh.val, []) |> ignore
      @bridge.missing
    })
    v_win.val = @bridge.get(v_doc, "defaultView")
    v_handle.val = @bridge.call(v_doc, "createElement", [@bridge.value("div")])
    @bridge.put(
      v_handle.val,
      "className",
      @bridge.value("workspace-column-resizer"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_handle.val, "style"),
      "zIndex",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(@bridge.get(v_config, "layer"), () => {
          @bridge.value(20)
        }),
      ]),
    )
    |> ignore
    @bridge.put(
      v_handle.val,
      "id",
      @bridge.value(
        "workspace-resize-" + @bridge.text(@bridge.get(v_config, "id")) + "",
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_handle.val, "dataset"),
      "columnResize",
      @bridge.get(v_config, "id"),
    )
    |> ignore
    @bridge.put(v_handle.val, "tabIndex", @bridge.value(0)) |> ignore
    @bridge.call(v_handle.val, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("separator"),
    ])
    |> ignore
    @bridge.call(v_handle.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.invoke(@bridge.get(bindings, "uiText"), [
        @bridge.get(v_config, "label"),
      ]),
    ])
    |> ignore
    @bridge.call(v_handle.val, "setAttribute", [
      @bridge.value("aria-controls"),
      @bridge.get(v_config, "controls"),
    ])
    |> ignore
    @bridge.put(
      v_handle.val,
      "title",
      @bridge.invoke(@bridge.get(bindings, "uiText"), [
        @bridge.value("Drag to resize; click for options"),
      ]),
    )
    |> ignore
    v_menu.val = @bridge.call(v_doc, "createElement", [@bridge.value("details")])
    @bridge.put(
      v_menu.val,
      "className",
      @bridge.value("code-column-resize-menu"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_menu.val, "dataset"),
      "popup",
      @bridge.value("true"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_menu.val, "dataset"),
      "popupTrigger",
      @bridge.value("#" + @bridge.text(@bridge.get(v_handle.val, "id")) + ""),
    )
    |> ignore
    @bridge.call(v_menu.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.invoke(@bridge.get(bindings, "uiText"), [
        @bridge.get(v_config, "label"),
      ]),
    ])
    |> ignore
    let v_summary : @bridge.V = @bridge.call(v_doc, "createElement", [
      @bridge.value("summary"),
    ])
    @bridge.put(v_summary, "hidden", @bridge.value(true)) |> ignore
    @bridge.call(v_menu.val, "append", [v_summary]) |> ignore
    v_drag.val = @bridge.null_value
    v_frame.val = @bridge.null_value
    v_next_x.val = @bridge.null_value
    v_ignore_click.val = @bridge.value(false)
    v_horizontal.val = @bridge.value(() => {
      @bridge.value(
        @bridge.equal(
          @bridge.method_if(v_config, "orientation", []),
          @bridge.value("horizontal"),
        ),
      )
    })
    v_direction.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(@bridge.get(v_config, "direction"))),
              @bridge.value("function"),
            ),
          ),
        ) {
        @bridge.call(v_config, "direction", [])
      } else {
        @bridge.alternative(@bridge.get(v_config, "direction"), () => {
          @bridge.value(1)
        })
      }
    })
    let v_coordinate : @bridge.V = @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          if @bridge.truth(v_drag.val) {
            @bridge.get(v_drag.val, "horizontal")
          } else {
            @bridge.invoke(v_horizontal.val, [])
          },
        ) {
        @bridge.get(v_event, "clientY")
      } else {
        @bridge.get(v_event, "clientX")
      }
    })
    v_apply.val = @bridge.value((v_pixels : @bridge.V) => {
      let group_1439 : @bridge.V = @bridge.call(v_config, "bounds", [])
      let v_min : @bridge.V = @bridge.get(group_1439, "0")
      let v_max : @bridge.V = @bridge.get(group_1439, "1")
      @bridge.call(v_config, "change", [
        @bridge.invoke(v_clamp.val, [v_pixels, v_min, v_max]),
      ])
      |> ignore
      @bridge.missing
    })
    v_buttons.val = @bridge.list([])
    for
      item_1533 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("Narrower"),
            @bridge.value(-@bridge.number(@bridge.value(32))),
          ]),
          @bridge.list([@bridge.value("Wider"), @bridge.value(32)]),
          @bridge.list([@bridge.value("Reset width"), @bridge.value(0)]),
        ]),
      ) {
      let group_1544 : @bridge.V = item_1533
      let v_name : @bridge.V = @bridge.get(group_1544, "0")
      let v_amount : @bridge.V = @bridge.get(group_1544, "1")
      let v_button : @bridge.V = @bridge.call(v_doc, "createElement", [
        @bridge.value("button"),
      ])
      @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
      @bridge.put(
        v_button,
        "textContent",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [v_name]),
      )
      |> ignore
      @bridge.call(v_button, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          if @bridge.truth(v_amount) {
            @bridge.invoke(v_apply.val, [
              @bridge.add(@bridge.call(v_config, "value", []), v_amount),
            ])
            |> ignore
          } else {
            @bridge.call(v_config, "reset", []) |> ignore
          }
          @bridge.call(v_config, "persist", []) |> ignore
          @bridge.put(v_menu.val, "open", @bridge.value(false)) |> ignore
          @bridge.invoke(v_refresh.val, []) |> ignore
          @bridge.call(v_handle.val, "focus", [
            @bridge.object([("preventScroll", @bridge.value(true))]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_menu.val, "append", [v_button]) |> ignore
      @bridge.call(v_buttons.val, "push", [v_button]) |> ignore
    }
    @bridge.call(@bridge.get(v_doc, "body"), "append", [
      v_handle.val,
      v_menu.val,
    ])
    |> ignore
    let v_open_menu : @bridge.V = @bridge.value((v_event : @bridge.V) => {
      let v_rect : @bridge.V = @bridge.call(
        v_handle.val,
        "getBoundingClientRect",
        [],
      )
      @bridge.put(
        @bridge.get(v_menu.val, "style"),
        "left",
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.invoke(v_clamp.val, [
              @bridge.add(@bridge.get(v_rect, "right"), @bridge.value(6)),
              @bridge.value(8),
              @bridge.value(
                @bridge.number(@bridge.get(v_win.val, "innerWidth")) -
                @bridge.number(@bridge.value(156)),
              ),
            ]),
          ) +
          "px",
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_menu.val, "style"),
        "top",
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.invoke(v_clamp.val, [
              @bridge.alternative(@bridge.get(v_event, "clientY"), () => {
                @bridge.add(@bridge.get(v_rect, "top"), @bridge.value(80))
              }),
              @bridge.value(8),
              @bridge.value(
                @bridge.number(@bridge.get(v_win.val, "innerHeight")) -
                @bridge.number(@bridge.value(140)),
              ),
            ]),
          ) +
          "px",
        ),
      )
      |> ignore
      @bridge.put(v_menu.val, "open", @bridge.value(true)) |> ignore
      @bridge.call(
        @bridge.call(v_menu.val, "querySelector", [@bridge.value("button")]),
        "focus",
        [@bridge.object([("preventScroll", @bridge.value(true))])],
      )
      |> ignore
      @bridge.missing
    })
    @bridge.call(v_handle.val, "addEventListener", [
      @bridge.value("pointerdown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_event, "button"), @bridge.value(0)),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.put(v_menu.val, "open", @bridge.value(false)) |> ignore
        @bridge.call(v_handle.val, "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
        ({
          v_drag.val = @bridge.object([
            ("id", @bridge.get(v_event, "pointerId")),
            ("x", @bridge.invoke(v_coordinate, [v_event])),
            ("horizontal", @bridge.invoke(v_horizontal.val, [])),
            ("direction", @bridge.invoke(v_direction.val, [])),
            ("width", @bridge.call(v_config, "value", [])),
            ("moved", @bridge.value(false)),
          ])
          v_drag.val
        })
        |> ignore
        ({
          v_ignore_click.val = @bridge.value(false)
          v_ignore_click.val
        })
        |> ignore
        @bridge.call(v_handle.val, "setPointerCapture", [
          @bridge.get(v_event, "pointerId"),
        ])
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.get(v_doc, "body"), "classList"),
          "add",
          [@bridge.value("is-resizing-workspace")],
        )
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.get(v_doc, "body"), "classList"),
          "toggle",
          [
            @bridge.value("is-resizing-workspace-row"),
            @bridge.get(v_drag.val, "horizontal"),
          ],
        )
        |> ignore
        @bridge.call(@bridge.get(v_handle.val, "classList"), "add", [
          @bridge.value("is-dragging"),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_handle.val, "addEventListener", [
      @bridge.value("pointermove"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_drag.val)), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_event, "pointerId"),
                  @bridge.get(v_drag.val, "id"),
                ),
              )
            }),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(@bridge.invoke(v_coordinate, [v_event])) -
                    @bridge.number(@bridge.get(v_drag.val, "x")),
                  ),
                ]),
                @bridge.value(3),
                ">",
              ),
            ),
          ) {
          @bridge.put(v_drag.val, "moved", @bridge.value(true)) |> ignore
        }
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_drag.val, "moved"))),
          ) {
          return @bridge.missing
        }
        ({
          v_next_x.val = @bridge.invoke(v_coordinate, [v_event])
          v_next_x.val
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_frame.val, @bridge.null_value)),
          ) {
          return @bridge.missing
        }
        ({
          v_frame.val = @bridge.call(v_win.val, "requestAnimationFrame", [
            @bridge.value(() => {
              ({
                v_frame.val = @bridge.null_value
                v_frame.val
              })
              |> ignore
              if @bridge.truth(
                  @bridge.and_then(v_drag.val, () => {
                    @bridge.value(
                      !@bridge.equal(v_next_x.val, @bridge.null_value),
                    )
                  }),
                ) {
                @bridge.invoke(v_apply.val, [
                  @bridge.add(
                    @bridge.get(v_drag.val, "width"),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_next_x.val) -
                          @bridge.number(@bridge.get(v_drag.val, "x")),
                        ),
                      ) *
                      @bridge.number(@bridge.get(v_drag.val, "direction")),
                    ),
                  ),
                ])
                |> ignore
              }
              @bridge.invoke(v_refresh.val, []) |> ignore
              @bridge.missing
            }),
          ])
          v_frame.val
        })
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_handle.val, "addEventListener", [
      @bridge.value("pointerup"),
      @bridge.value(() => @bridge.invoke(v_finish.val, [])),
    ])
    |> ignore
    @bridge.call(v_handle.val, "addEventListener", [
      @bridge.value("pointercancel"),
      @bridge.value(() => @bridge.invoke(v_finish.val, [@bridge.value(true)])),
    ])
    |> ignore
    @bridge.call(v_handle.val, "addEventListener", [
      @bridge.value("lostpointercapture"),
      @bridge.value(() => @bridge.invoke(v_finish.val, [])),
    ])
    |> ignore
    @bridge.call(v_handle.val, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(v_ignore_click.val) {
          ({
            v_ignore_click.val = @bridge.value(false)
            v_ignore_click.val
          })
          |> ignore
          return @bridge.missing
        }
        @bridge.invoke(v_open_menu, [v_event]) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_handle.val, "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Escape"),
                ),
              ),
              () => v_drag.val,
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_finish.val, [@bridge.value(true)]) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Enter"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_event, "key"), @bridge.value(" ")),
                )
              },
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_open_menu, []) |> ignore
          return @bridge.missing
        }
        let group_6033 : @bridge.V = @bridge.call(v_config, "bounds", [])
        let v_min : @bridge.V = @bridge.get(group_6033, "0")
        let v_max : @bridge.V = @bridge.get(group_6033, "1")
        let v_step : @bridge.V = @bridge.value(
          @bridge.number(
            if @bridge.truth(@bridge.get(v_event, "shiftKey")) {
              @bridge.value(64)
            } else {
              @bridge.value(16)
            },
          ) *
          @bridge.number(@bridge.invoke(v_direction.val, [])),
        )
        let v_pixels : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "key"),
                if @bridge.truth(@bridge.invoke(v_horizontal.val, [])) {
                  @bridge.value("ArrowUp")
                } else {
                  @bridge.value("ArrowLeft")
                },
              ),
            ),
          ) {
          @bridge.value(
            @bridge.number(@bridge.call(v_config, "value", [])) -
            @bridge.number(v_step),
          )
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "key"),
                if @bridge.truth(@bridge.invoke(v_horizontal.val, [])) {
                  @bridge.value("ArrowDown")
                } else {
                  @bridge.value("ArrowRight")
                },
              ),
            ),
          ) {
          @bridge.add(@bridge.call(v_config, "value", []), v_step)
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("Home")),
            ),
          ) {
          v_min
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("End")),
            ),
          ) {
          v_max
        } else {
          @bridge.null_value
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_pixels, @bridge.null_value)),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.invoke(v_apply.val, [v_pixels]) |> ignore
        @bridge.call(v_config, "persist", []) |> ignore
        @bridge.invoke(v_refresh.val, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(v_refresh.val, []) |> ignore
    return @bridge.object([
      ("refresh", v_refresh.val),
      (
        "dispose",
        @bridge.value(() => {
          @bridge.invoke(v_finish.val, [@bridge.value(true)]) |> ignore
          @bridge.call(v_handle.val, "remove", []) |> ignore
          @bridge.call(v_menu.val, "remove", []) |> ignore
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
  @bridge.object([
    ("createColumnResizeControl", v_create_column_resize_control.val),
  ])
}
