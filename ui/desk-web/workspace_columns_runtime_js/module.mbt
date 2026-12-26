///|
/// ui/rabbita-desk/workspace-columns-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_column_destinations : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_destination_column : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_composer_row : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_workspace_columns : Ref[@bridge.V] = Ref(@bridge.missing)
  v_create_destination_column.val = @bridge.value((
    v_target : @bridge.V,
    v_spec : @bridge.V,
  ) => {
    let v_pane : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_row : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_value : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_control : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
    v_refresh.val = @bridge.value(() => {
      let v_variable : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_target, "isConnected"))),
        ) {
        return @bridge.missing
      }
      let v_pixels : @bridge.V = @bridge.value(
        "" + @bridge.text(@bridge.invoke(v_value.val, [])) + "px",
      )
      v_variable.val = if @bridge.truth(@bridge.invoke(v_row.val, [])) {
        @bridge.get(v_spec, "rowVariable")
      } else {
        @bridge.get(v_spec, "variable")
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(@bridge.get(v_target, "style"), "getPropertyValue", [
                v_variable.val,
              ]),
              v_pixels,
            ),
          ),
        ) {
        @bridge.call(@bridge.get(v_target, "style"), "setProperty", [
          v_variable.val,
          v_pixels,
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_target, "dataset"), "resizablePane"),
              @bridge.get(v_spec, "id"),
            ),
          ),
        ) {
        @bridge.put(
          @bridge.get(v_target, "dataset"),
          "resizablePane",
          @bridge.get(v_spec, "id"),
        )
        |> ignore
      }
      @bridge.method_if(v_control.val, "refresh", []) |> ignore
      @bridge.missing
    })
    let v_doc : @bridge.V = @bridge.get(v_target, "ownerDocument")
    let v_win : @bridge.V = @bridge.get(v_doc, "defaultView")
    v_pane.val = if @bridge.truth(@bridge.get(v_spec, "pane")) {
      @bridge.call(v_target, "querySelector", [@bridge.get(v_spec, "pane")])
    } else {
      v_target
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_pane.val))) {
      return @bridge.null_value
    }
    let v_key : @bridge.V = @bridge.value(
      "moondesk.columns." + @bridge.text(@bridge.get(v_spec, "id")) + "",
    )
    let mut v_preferred : @bridge.V = @bridge.get(v_spec, "initial")
    let mut v_row_preferred : @bridge.V = @bridge.get(v_spec, "rowInitial")
    match
      @bridge.attempt(() => {
        let v_saved : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "parse",
          [@bridge.call(@bridge.get(v_win, "localStorage"), "getItem", [v_key])],
        )
        let v_row : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
          @bridge.call(@bridge.get(v_win, "localStorage"), "getItem", [
            @bridge.add(v_key, @bridge.value(".row")),
          ]),
        ])
        if @bridge.truth(
            @bridge.call(@bridge.global("Number"), "isFinite", [v_saved]),
          ) {
          ({
            v_preferred = v_saved
            v_preferred
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.call(@bridge.global("Number"), "isFinite", [v_row]),
          ) {
          ({
            v_row_preferred = v_row
            v_row_preferred
          })
          |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    v_row.val = @bridge.value(() => {
      @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.and_then(@bridge.get(v_spec, "rowVariable"), () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_win, "innerWidth"),
              @bridge.value(760),
              "<=",
            ),
          )
        }),
      ])
    })
    let v_total : @bridge.V = @bridge.value(() => {
      if @bridge.truth(@bridge.invoke(v_row.val, [])) {
        @bridge.get(v_target, "clientHeight")
      } else if @bridge.truth(@bridge.get(v_spec, "right")) {
        @bridge.get(v_win, "innerWidth")
      } else {
        @bridge.get(v_target, "clientWidth")
      }
    })
    let v_bounds : @bridge.V = @bridge.value(() => {
      if @bridge.truth(@bridge.invoke(v_row.val, [])) {
        @bridge.list([
          @bridge.get(v_spec, "rowMin"),
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.get(v_spec, "rowMin"),
            @bridge.value(
              @bridge.number(@bridge.invoke(v_total, [])) -
              @bridge.number(@bridge.value(240)),
            ),
          ]),
        ])
      } else {
        @bridge.list([
          @bridge.get(v_spec, "min"),
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.get(v_spec, "min"),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.get(v_spec, "max"),
              @bridge.value(
                @bridge.number(@bridge.invoke(v_total, [])) -
                @bridge.number(
                  if @bridge.truth(@bridge.get(v_spec, "ratio")) {
                    @bridge.value(360)
                  } else {
                    @bridge.value(320)
                  },
                ),
              ),
            ]),
          ]),
        ])
      }
    })
    v_value.val = @bridge.value(() => {
      let group_2151 : @bridge.V = @bridge.invoke(v_bounds, [])
      let v_min : @bridge.V = @bridge.get(group_2151, "0")
      let v_max : @bridge.V = @bridge.get(group_2151, "1")
      let v_size : @bridge.V = if @bridge.truth(@bridge.invoke(v_row.val, [])) {
        v_row_preferred
      } else {
        v_preferred
      }
      return @bridge.call(@bridge.global("Math"), "round", [
        @bridge.call(@bridge.global("Math"), "max", [
          v_min,
          @bridge.call(@bridge.global("Math"), "min", [
            v_max,
            if @bridge.truth(@bridge.get(v_spec, "ratio")) {
              @bridge.value(
                @bridge.number(v_size) *
                @bridge.number(@bridge.invoke(v_total, [])),
              )
            } else {
              v_size
            },
          ]),
        ]),
      ])
    })
    v_control.val = @bridge.missing
    ({
      v_control.val = @bridge.invoke(
        @bridge.get(bindings, "createColumnResizeControl"),
        [
          v_doc,
          @bridge.object([
            ("id", @bridge.get(v_spec, "id")),
            ("label", @bridge.get(v_spec, "label")),
            (
              "controls",
              @bridge.value(
                "workspace-pane-" + @bridge.text(@bridge.get(v_spec, "id")) + "",
              ),
            ),
            (
              "direction",
              if @bridge.truth(@bridge.get(v_spec, "right")) {
                @bridge.value(-@bridge.number(@bridge.value(1)))
              } else {
                @bridge.value(1)
              },
            ),
            ("layer", @bridge.get(v_spec, "layer")),
            (
              "orientation",
              @bridge.value(() => {
                if @bridge.truth(@bridge.invoke(v_row.val, [])) {
                  @bridge.value("horizontal")
                } else {
                  @bridge.value("vertical")
                }
              }),
            ),
            ("rowLabel", @bridge.get(v_spec, "rowLabel")),
            ("bounds", v_bounds),
            ("value", v_value.val),
            (
              "change",
              @bridge.value((v_pixels : @bridge.V) => {
                if @bridge.truth(@bridge.invoke(v_row.val, [])) {
                  ({
                    v_row_preferred = if @bridge.truth(
                        @bridge.get(v_spec, "ratio"),
                      ) {
                      @bridge.value(
                        @bridge.number(v_pixels) /
                        @bridge.number(@bridge.invoke(v_total, [])),
                      )
                    } else {
                      v_pixels
                    }
                    v_row_preferred
                  })
                  |> ignore
                } else {
                  ({
                    v_preferred = if @bridge.truth(@bridge.get(v_spec, "ratio")) {
                      @bridge.value(
                        @bridge.number(v_pixels) /
                        @bridge.number(@bridge.invoke(v_total, [])),
                      )
                    } else {
                      v_pixels
                    }
                    v_preferred
                  })
                  |> ignore
                }
                @bridge.invoke(v_refresh.val, []) |> ignore
                @bridge.missing
              }),
            ),
            (
              "reset",
              @bridge.value(() => {
                if @bridge.truth(@bridge.invoke(v_row.val, [])) {
                  ({
                    v_row_preferred = @bridge.get(v_spec, "rowInitial")
                    v_row_preferred
                  })
                  |> ignore
                } else {
                  ({
                    v_preferred = @bridge.get(v_spec, "initial")
                    v_preferred
                  })
                  |> ignore
                }
                @bridge.invoke(v_refresh.val, []) |> ignore
                @bridge.missing
              }),
            ),
            (
              "persist",
              @bridge.value(() => {
                match
                  @bridge.attempt(() => {
                    @bridge.call(
                      @bridge.get(v_win, "localStorage"),
                      "setItem",
                      [
                        @bridge.add(
                          v_key,
                          if @bridge.truth(@bridge.invoke(v_row.val, [])) {
                            @bridge.value(".row")
                          } else {
                            @bridge.value("")
                          },
                        ),
                        @bridge.call(@bridge.global("JSON"), "stringify", [
                          if @bridge.truth(@bridge.invoke(v_row.val, [])) {
                            v_row_preferred
                          } else {
                            v_preferred
                          },
                        ]),
                      ],
                    )
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(_) => ()
                }
                @bridge.missing
              }),
            ),
            (
              "rect",
              @bridge.value(() => {
                let v_rect : @bridge.V = @bridge.call(
                  v_pane.val,
                  "getBoundingClientRect",
                  [],
                )
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.and_then(@bridge.invoke(v_row.val, []), () => {
                        @bridge.get(v_rect, "width")
                      }),
                      () => @bridge.get(v_rect, "height"),
                    ),
                  ) {
                  return @bridge.object([
                    ("left", @bridge.get(v_rect, "left")),
                    ("y", @bridge.get(v_rect, "bottom")),
                    ("width", @bridge.get(v_rect, "width")),
                  ])
                }
                return if @bridge.truth(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_win, "innerWidth"),
                            @bridge.value(760),
                            ">",
                          ),
                        ),
                        () => @bridge.get(v_rect, "width"),
                      ),
                      () => @bridge.get(v_rect, "height"),
                    ),
                  ) {
                  @bridge.object([
                    (
                      "x",
                      if @bridge.truth(@bridge.get(v_spec, "right")) {
                        @bridge.get(v_rect, "left")
                      } else {
                        @bridge.get(v_rect, "right")
                      },
                    ),
                    (
                      "top",
                      @bridge.call(@bridge.global("Math"), "max", [
                        @bridge.value(0),
                        @bridge.get(v_rect, "top"),
                      ]),
                    ),
                    (
                      "height",
                      @bridge.value(
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "min", [
                            @bridge.get(v_win, "innerHeight"),
                            @bridge.get(v_rect, "bottom"),
                          ]),
                        ) -
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "max", [
                            @bridge.value(0),
                            @bridge.get(v_rect, "top"),
                          ]),
                        ),
                      ),
                    ),
                  ])
                } else {
                  @bridge.null_value
                }
              }),
            ),
          ]),
        ],
      )
      v_control.val
    })
    |> ignore
    let v_previous_id : @bridge.V = @bridge.get(v_pane.val, "id")
    @bridge.put(
      v_pane.val,
      "id",
      @bridge.value(
        "workspace-pane-" + @bridge.text(@bridge.get(v_spec, "id")) + "",
      ),
    )
    |> ignore
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.get(v_win, "ResizeObserver"),
      [v_refresh.val],
    )
    @bridge.call(v_observer, "observe", [v_target]) |> ignore
    @bridge.invoke(v_refresh.val, []) |> ignore
    return @bridge.object([
      ("refresh", v_refresh.val),
      (
        "dispose",
        @bridge.value(() => {
          @bridge.call(v_observer, "disconnect", []) |> ignore
          @bridge.call(v_control.val, "dispose", []) |> ignore
          @bridge.call(@bridge.get(v_target, "style"), "removeProperty", [
            @bridge.get(v_spec, "variable"),
          ])
          |> ignore
          if @bridge.truth(@bridge.get(v_spec, "rowVariable")) {
            @bridge.call(@bridge.get(v_target, "style"), "removeProperty", [
              @bridge.get(v_spec, "rowVariable"),
            ])
            |> ignore
          }
          @bridge.call(v_target, "removeAttribute", [
            @bridge.value("data-resizable-pane"),
          ])
          |> ignore
          if @bridge.truth(v_previous_id) {
            @bridge.put(v_pane.val, "id", v_previous_id) |> ignore
          } else {
            @bridge.call(v_pane.val, "removeAttribute", [@bridge.value("id")])
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  v_create_composer_row.val = @bridge.value((v_target : @bridge.V) => {
    let v_input : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_preferred : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_control : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_bounds : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
    v_refresh.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_preferred.val, @bridge.null_value)),
        ) {
        @bridge.call(@bridge.get(v_target, "style"), "removeProperty", [
          @bridge.value("--code-composer-height"),
        ])
        |> ignore
        @bridge.call(v_target, "removeAttribute", [
          @bridge.value("data-resizable-composer"),
        ])
        |> ignore
      } else {
        let group_5256 : @bridge.V = @bridge.invoke(v_bounds.val, [])
        let v_min : @bridge.V = @bridge.get(group_5256, "0")
        let v_max : @bridge.V = @bridge.get(group_5256, "1")
        @bridge.call(@bridge.get(v_target, "style"), "setProperty", [
          @bridge.value("--code-composer-height"),
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.call(@bridge.global("Math"), "max", [
                v_min,
                @bridge.call(@bridge.global("Math"), "min", [
                  v_max,
                  v_preferred.val,
                ]),
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(v_target, "dataset"),
          "resizableComposer",
          @bridge.value("true"),
        )
        |> ignore
      }
      @bridge.invoke(@bridge.get(bindings, "resizePrompt"), [v_input.val])
      |> ignore
      @bridge.method_if(v_control.val, "refresh", []) |> ignore
      @bridge.missing
    })
    let v_doc : @bridge.V = @bridge.get(v_target, "ownerDocument")
    let v_win : @bridge.V = @bridge.get(v_doc, "defaultView")
    v_input.val = @bridge.call(v_target, "querySelector", [
      @bridge.value(".mooncode-input"),
    ])
    let v_composer : @bridge.V = @bridge.call(v_target, "querySelector", [
      @bridge.value(".mooncode-composer"),
    ])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_input.val)), () => {
          @bridge.value(!@bridge.truth(v_composer))
        }),
      ) {
      return @bridge.null_value
    }
    let v_key : @bridge.V = @bridge.value("moondesk.code-composer-height")
    v_preferred.val = @bridge.null_value
    v_control.val = @bridge.missing
    match
      @bridge.attempt(() => {
        let v_saved : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "parse",
          [@bridge.call(@bridge.get(v_win, "localStorage"), "getItem", [v_key])],
        )
        if @bridge.truth(
            @bridge.call(@bridge.global("Number"), "isFinite", [v_saved]),
          ) {
          ({
            v_preferred.val = v_saved
            v_preferred.val
          })
          |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    v_bounds.val = @bridge.value(() => {
      @bridge.list([
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_win, "innerWidth"),
                @bridge.value(760),
                "<=",
              ),
            ),
          ) {
          @bridge.value(44)
        } else {
          @bridge.value(40)
        },
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(80),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(300),
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.value(
                @bridge.number(@bridge.get(v_win, "innerHeight")) *
                @bridge.number(@bridge.value(0.4)),
              ),
            ]),
          ]),
        ]),
      ])
    })
    let v_value : @bridge.V = @bridge.value(() => {
      let group_4941 : @bridge.V = @bridge.invoke(v_bounds.val, [])
      let v_min : @bridge.V = @bridge.get(group_4941, "0")
      let v_max : @bridge.V = @bridge.get(group_4941, "1")
      return if @bridge.truth(
          @bridge.value(@bridge.equal(v_preferred.val, @bridge.null_value)),
        ) {
        @bridge.get(
          @bridge.call(v_input.val, "getBoundingClientRect", []),
          "height",
        )
      } else {
        @bridge.call(@bridge.global("Math"), "max", [
          v_min,
          @bridge.call(@bridge.global("Math"), "min", [v_max, v_preferred.val]),
        ])
      }
    })
    ({
      v_control.val = @bridge.invoke(
        @bridge.get(bindings, "createColumnResizeControl"),
        [
          v_doc,
          @bridge.object([
            ("id", @bridge.value("composer")),
            ("label", @bridge.value("Resize message input")),
            ("controls", @bridge.value("workspace-message-input")),
            ("direction", @bridge.value(-@bridge.number(@bridge.value(1)))),
            ("orientation", @bridge.value(() => @bridge.value("horizontal"))),
            ("bounds", v_bounds.val),
            ("value", v_value),
            (
              "change",
              @bridge.value((v_pixels : @bridge.V) => {
                ({
                  v_preferred.val = v_pixels
                  v_preferred.val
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
                  v_preferred.val = @bridge.null_value
                  v_preferred.val
                })
                |> ignore
                @bridge.invoke(v_refresh.val, []) |> ignore
                @bridge.missing
              }),
            ),
            (
              "persist",
              @bridge.value(() => {
                match
                  @bridge.attempt(() => {
                    @bridge.call(
                      @bridge.get(v_win, "localStorage"),
                      "setItem",
                      [
                        v_key,
                        @bridge.call(@bridge.global("JSON"), "stringify", [
                          v_preferred.val,
                        ]),
                      ],
                    )
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(_) => ()
                }
                @bridge.missing
              }),
            ),
            (
              "rect",
              @bridge.value(() => {
                let v_rect : @bridge.V = @bridge.call(
                  v_composer,
                  "getBoundingClientRect",
                  [],
                )
                return if @bridge.truth(
                    @bridge.and_then(@bridge.get(v_rect, "width"), () => {
                      @bridge.get(v_rect, "height")
                    }),
                  ) {
                  @bridge.object([
                    ("left", @bridge.get(v_rect, "left")),
                    ("y", @bridge.get(v_rect, "top")),
                    ("width", @bridge.get(v_rect, "width")),
                  ])
                } else {
                  @bridge.null_value
                }
              }),
            ),
          ]),
        ],
      )
      v_control.val
    })
    |> ignore
    let v_previous_id : @bridge.V = @bridge.get(v_input.val, "id")
    @bridge.put(v_input.val, "id", @bridge.value("workspace-message-input"))
    |> ignore
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.get(v_win, "ResizeObserver"),
      [v_refresh.val],
    )
    @bridge.call(v_observer, "observe", [v_composer]) |> ignore
    @bridge.invoke(v_refresh.val, []) |> ignore
    return @bridge.object([
      ("refresh", v_refresh.val),
      (
        "dispose",
        @bridge.value(() => {
          @bridge.call(v_observer, "disconnect", []) |> ignore
          @bridge.call(v_control.val, "dispose", []) |> ignore
          @bridge.call(@bridge.get(v_target, "style"), "removeProperty", [
            @bridge.value("--code-composer-height"),
          ])
          |> ignore
          @bridge.call(v_target, "removeAttribute", [
            @bridge.value("data-resizable-composer"),
          ])
          |> ignore
          if @bridge.truth(v_previous_id) {
            @bridge.put(v_input.val, "id", v_previous_id) |> ignore
          } else {
            @bridge.call(v_input.val, "removeAttribute", [@bridge.value("id")])
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
  })
  // through the current selector, not merely isConnected or their old identity.
  v_install_workspace_columns.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_doc : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.global("document")
    })
    let v_win : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mounted : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_specs : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_schedule : Ref[@bridge.V] = Ref(@bridge.missing)
    v_refresh.val = @bridge.value(() => {
      for item_7015 in @bridge.entries(v_specs.val) {
        let v_spec : @bridge.V = item_7015
        let v_target : @bridge.V = @bridge.call(v_doc, "querySelector", [
          @bridge.get(v_spec, "selector"),
        ])
        let mut v_entry : @bridge.V = @bridge.call(v_mounted.val, "get", [
          @bridge.get(v_spec, "id"),
        ])
        if @bridge.truth(
            @bridge.and_then(v_entry, () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_entry, "target"), v_target),
              )
            }),
          ) {
          @bridge.call(@bridge.get(v_entry, "controller"), "dispose", [])
          |> ignore
          @bridge.call(v_mounted.val, "delete", [@bridge.get(v_spec, "id")])
          |> ignore
          ({
            v_entry = @bridge.null_value
            v_entry
          })
          |> ignore
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_target))) {
          continue
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_entry))) {
          let v_controller : @bridge.V = if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_spec, "id"), @bridge.value("code")),
              ),
            ) {
            @bridge.invoke(@bridge.get(bindings, "createWorkbenchResizing"), [
              v_target,
              @bridge.value(() => {
                @bridge.invoke(@bridge.get(bindings, "resizePrompt"), [
                  @bridge.call(v_target, "querySelector", [
                    @bridge.value(".mooncode-input"),
                  ]),
                ])
              }),
            ])
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_spec, "id"),
                  @bridge.value("composer"),
                ),
              ),
            ) {
            @bridge.invoke(v_create_composer_row.val, [v_target])
          } else {
            @bridge.invoke(v_create_destination_column.val, [v_target, v_spec])
          }
          if @bridge.truth(@bridge.value(!@bridge.truth(v_controller))) {
            continue
          }
          ({
            v_entry = @bridge.object([
              ("target", v_target),
              ("controller", v_controller),
            ])
            v_entry
          })
          |> ignore
          @bridge.call(v_mounted.val, "set", [
            @bridge.get(v_spec, "id"),
            v_entry,
          ])
          |> ignore
        }
        @bridge.call(@bridge.get(v_entry, "controller"), "refresh", [])
        |> ignore
      }
      @bridge.missing
    })
    v_schedule.val = @bridge.value(() => {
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
            @bridge.invoke(v_refresh.val, []) |> ignore
            @bridge.missing
          }),
        ])
        v_frame.val
      })
      |> ignore
      @bridge.missing
    })
    v_win.val = @bridge.get(v_doc, "defaultView")
    v_mounted.val = @bridge.construct(@bridge.global("Map"), [])
    v_specs.val = @bridge.list(
      @bridge.spread([
        @bridge.list([
          @bridge.object([
            ("id", @bridge.value("code")),
            ("selector", @bridge.value(".code-main .mooncode-center")),
          ]),
        ]),
        @bridge.list([
          @bridge.object([
            ("id", @bridge.value("composer")),
            (
              "selector",
              @bridge.value(
                ".code-main .mooncode-chat-surface:has(.mooncode-composer)",
              ),
            ),
          ]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          v_column_destinations.val,
        ]),
      ]),
    )
    v_frame.val = @bridge.null_value
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.get(v_win.val, "MutationObserver"),
      [
        @bridge.value((records : @bridge.V) => {
          if @observers.transcript_only(records) {
            return @bridge.missing
          }
          for item_8039 in @bridge.entries(v_specs.val) {
            let v_spec : @bridge.V = item_8039
            let v_entry : @bridge.V = @bridge.call(v_mounted.val, "get", [
              @bridge.get(v_spec, "id"),
            ])
            if @bridge.truth(
                @bridge.and_then(v_entry, () => {
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.get(v_entry, "target"),
                          "isConnected",
                        ),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.get(v_entry, "target"),
                            "matches",
                            [@bridge.get(v_spec, "selector")],
                          ),
                        ),
                      )
                    },
                  )
                }),
              ) {
              @bridge.call(@bridge.get(v_entry, "controller"), "dispose", [])
              |> ignore
              @bridge.call(v_mounted.val, "delete", [@bridge.get(v_spec, "id")])
              |> ignore
            }
          }
          @bridge.invoke(v_schedule.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    @bridge.call(v_observer, "observe", [
      @bridge.alternative(
        @bridge.call(v_doc, "getElementById", [@bridge.value("app")]),
        () => @bridge.get(v_doc, "body"),
      ),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        (
          "attributeFilter",
          @bridge.list([
            @bridge.value("class"),
            @bridge.value("data-workbench-focus"),
            @bridge.value("data-navigation"),
            @bridge.value("open"),
          ]),
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_win.val, "addEventListener", [
      @bridge.value("resize"),
      v_schedule.val,
    ])
    |> ignore
    let on_scroll = @bridge.value((event : @bridge.V) => {
      if !@observers.in_transcript(@bridge.get(event, "target")) {
        @bridge.invoke(v_schedule.val, []) |> ignore
      }
      @bridge.missing
    })
    @bridge.call(v_doc, "addEventListener", [
      @bridge.value("scroll"),
      on_scroll,
      @bridge.value(true),
    ])
    |> ignore
    @bridge.invoke(v_refresh.val, []) |> ignore
    return @bridge.object([
      ("refresh", v_refresh.val),
      (
        "dispose",
        @bridge.value(() => {
          @bridge.call(v_observer, "disconnect", []) |> ignore
          if @bridge.truth(
              @bridge.value(!@bridge.equal(v_frame.val, @bridge.null_value)),
            ) {
            @bridge.call(v_win.val, "cancelAnimationFrame", [v_frame.val])
            |> ignore
          }
          @bridge.call(v_win.val, "removeEventListener", [
            @bridge.value("resize"),
            v_schedule.val,
          ])
          |> ignore
          @bridge.call(v_doc, "removeEventListener", [
            @bridge.value("scroll"),
            on_scroll,
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(v_mounted.val, "forEach", [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.call(@bridge.get(v_entry, "controller"), "dispose", [])
            }),
          ])
          |> ignore
          @bridge.call(v_mounted.val, "clear", []) |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_column_destinations.val = @bridge.list([
    @bridge.object([
      ("id", @bridge.value("desk")),
      ("selector", @bridge.value(".file-desk-main")),
      ("pane", @bridge.value(".desk-sidebar")),
      ("variable", @bridge.value("--workspace-rail")),
      ("rowVariable", @bridge.value("--desk-sidebar-height")),
      ("rowInitial", @bridge.value(220)),
      ("rowMin", @bridge.value(120)),
      ("label", @bridge.value("Resize book list")),
      ("rowLabel", @bridge.value("Resize book list height")),
      ("initial", @bridge.value(240)),
      ("min", @bridge.value(180)),
      ("max", @bridge.value(420)),
    ]),
    @bridge.object([
      ("id", @bridge.value("book")),
      ("selector", @bridge.value(".wiki-focus-workspace")),
      ("pane", @bridge.value(".wiki-chat")),
      ("variable", @bridge.value("--wiki-chat-width")),
      ("rowVariable", @bridge.value("--wiki-chat-height")),
      ("rowInitial", @bridge.value(0.42)),
      ("rowMin", @bridge.value(220)),
      ("label", @bridge.value("Resize document chat")),
      ("rowLabel", @bridge.value("Resize document chat height")),
      ("initial", @bridge.value(0.38)),
      ("min", @bridge.value(280)),
      ("max", @bridge.value(900)),
      ("ratio", @bridge.value(true)),
    ]),
    @bridge.object([
      ("id", @bridge.value("desk-details")),
      ("selector", @bridge.value(".desk-inspector[open] > .desk-details")),
      ("variable", @bridge.value("--desk-details-width")),
      ("label", @bridge.value("Resize file details")),
      ("initial", @bridge.value(300)),
      ("min", @bridge.value(260)),
      ("max", @bridge.value(640)),
      ("right", @bridge.value(true)),
      ("layer", @bridge.value(26)),
    ]),
    @bridge.object([
      ("id", @bridge.value("packs")),
      ("selector", @bridge.value(".pack-home-main > .pack-inspector")),
      ("variable", @bridge.value("--pack-inspector-width")),
      ("label", @bridge.value("Resize pack details")),
      ("initial", @bridge.value(380)),
      ("min", @bridge.value(300)),
      ("max", @bridge.value(760)),
      ("right", @bridge.value(true)),
      ("layer", @bridge.value(161)),
    ]),
  ])
  @bridge.object([
    ("columnDestinations", v_column_destinations.val),
    ("createDestinationColumn", v_create_destination_column.val),
    ("createComposerRow", v_create_composer_row.val),
    ("installWorkspaceColumns", v_install_workspace_columns.val),
  ])
}
