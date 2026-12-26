///|
/// ui/rabbita-desk/quiet-controls-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_popup_selector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_icon_selector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dismissing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tooltip_position : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dismiss_popup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_quiet_controls : Ref[@bridge.V] = Ref(@bridge.missing)
  v_tooltip_position.val = @bridge.value((
    v_anchor : @bridge.V,
    v_size : @bridge.V,
    v_viewport : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_gap : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(8))
    let v_left : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_top : Ref[@bridge.V] = Ref(@bridge.missing)
    v_left.val = @bridge.call(@bridge.environment(bindings, "Math"), "max", [
      v_gap,
      @bridge.call(@bridge.environment(bindings, "Math"), "min", [
        @bridge.add(
          @bridge.get(v_anchor, "left"),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_anchor, "width")) -
                @bridge.number(@bridge.get(v_size, "width")),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_viewport, "width")) -
              @bridge.number(@bridge.get(v_size, "width")),
            ),
          ) -
          @bridge.number(v_gap),
        ),
      ]),
    ])
    let v_below : @bridge.V = @bridge.add(
      @bridge.get(v_anchor, "bottom"),
      v_gap,
    )
    v_top.val = if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.add(v_below, @bridge.get(v_size, "height")),
            @bridge.value(
              @bridge.number(@bridge.get(v_viewport, "height")) -
              @bridge.number(v_gap),
            ),
            "<=",
          ),
        ),
      ) {
      v_below
    } else {
      @bridge.call(@bridge.environment(bindings, "Math"), "max", [
        v_gap,
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_anchor, "top")) -
              @bridge.number(@bridge.get(v_size, "height")),
            ),
          ) -
          @bridge.number(v_gap),
        ),
      ])
    }
    return @bridge.object([("left", v_left.val), ("top", v_top.val)])
  })
  v_dismiss_popup.val = @bridge.value((v_panel : @bridge.V, arg_1 : @bridge.V) => {
    let group_740 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_restore_focus : @bridge.V = @bridge.defaulted(
      @bridge.get(group_740, "restoreFocus"),
      () => @bridge.value(false),
    )
    let v_doc : @bridge.V = @bridge.defaulted(
      @bridge.get(group_740, "document"),
      () => @bridge.environment(bindings, "document"),
    )
    if @bridge.truth(@bridge.call(v_dismissing.val, "has", [v_panel])) {
      return @bridge.missing
    }
    let v_trigger : @bridge.V = if @bridge.truth(
        @bridge.get(@bridge.get(v_panel, "dataset"), "popupTrigger"),
      ) {
      @bridge.call(v_doc, "querySelector", [
        @bridge.get(@bridge.get(v_panel, "dataset"), "popupTrigger"),
      ])
    } else {
      @bridge.call(v_panel, "querySelector", [@bridge.value(":scope > summary")])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_panel, "tagName"),
            @bridge.value("DETAILS"),
          ),
        ),
      ) {
      @bridge.put(v_panel, "open", @bridge.value(false)) |> ignore
    } else {
      let v_close : @bridge.V = @bridge.call(v_panel, "querySelector", [
        @bridge.value("[data-popup-dismiss]"),
      ])
      if @bridge.truth(v_close) {
        @bridge.call(v_dismissing.val, "add", [v_panel]) |> ignore
        let v_previous : @bridge.V = @bridge.get(
          @bridge.get(v_close, "dataset"),
          "popupRestoreFocus",
        )
        @bridge.put(
          @bridge.get(v_close, "dataset"),
          "popupRestoreFocus",
          @bridge.invoke(@bridge.environment(bindings, "String"), [
            v_restore_focus,
          ]),
        )
        |> ignore
        @bridge.call(v_close, "click", []) |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_previous, @bridge.missing)),
          ) {
          @bridge.remove(@bridge.get(v_close, "dataset"), "popupRestoreFocus")
          |> ignore
        } else {
          @bridge.put(
            @bridge.get(v_close, "dataset"),
            "popupRestoreFocus",
            v_previous,
          )
          |> ignore
        }
      }
    }
    if @bridge.truth(v_restore_focus) {
      @bridge.method_if(v_trigger, "focus", []) |> ignore
    }
    @bridge.missing
  })
  v_install_quiet_controls.val = @bridge.value((
    arg_0 : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_doc : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.environment(bindings, "document")
    })
    let v_win : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.environment(bindings, "window")
    })
    let v_tooltip : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_owner : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_previous_title : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_hide_tooltip : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_show_tooltip : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_popups : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_trigger_for : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_belongs_to_popup : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_pointer_over : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_pointer_out : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_focus_in : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_pointer_down : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_key_down : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_toggle : Ref[@bridge.V] = Ref(@bridge.missing)
    v_hide_tooltip.val = @bridge.value(() => {
      @bridge.call(v_win, "clearTimeout", [v_pending.val]) |> ignore
      ({
        v_pending.val = @bridge.null_value
        v_pending.val
      })
      |> ignore
      if @bridge.truth(v_owner.val) {
        let v_described : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.alternative(
              @bridge.call(v_owner.val, "getAttribute", [
                @bridge.value("aria-describedby"),
              ]),
              () => @bridge.value(""),
            ),
            "split",
            [
              @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                @bridge.value("\\s+"),
                @bridge.value(""),
              ]),
            ],
          ),
          "filter",
          [
            @bridge.value((v_id : @bridge.V) => {
              @bridge.and_then(v_id, () => {
                @bridge.value(
                  !@bridge.equal(v_id, @bridge.get(v_tooltip.val, "id")),
                )
              })
            }),
          ],
        )
        if @bridge.truth(@bridge.get(v_described, "length")) {
          @bridge.call(v_owner.val, "setAttribute", [
            @bridge.value("aria-describedby"),
            @bridge.call(v_described, "join", [@bridge.value(" ")]),
          ])
          |> ignore
        } else {
          @bridge.call(v_owner.val, "removeAttribute", [
            @bridge.value("aria-describedby"),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                !@bridge.equal(v_previous_title.val, @bridge.null_value),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_owner.val, "hasAttribute", [
                      @bridge.value("title"),
                    ]),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(v_owner.val, "setAttribute", [
            @bridge.value("title"),
            v_previous_title.val,
          ])
          |> ignore
        }
      }
      ({
        v_owner.val = @bridge.null_value
        v_owner.val
      })
      |> ignore
      ({
        v_previous_title.val = @bridge.null_value
        v_previous_title.val
      })
      |> ignore
      @bridge.put(v_tooltip.val, "hidden", @bridge.value(true)) |> ignore
      @bridge.missing
    })
    v_show_tooltip.val = @bridge.value((
      v_control : @bridge.V,
      arg_1 : @bridge.V,
    ) => {
      let v_immediate : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(false)
      })
      let v_expanded : @bridge.V = @bridge.value(() => {
        @bridge.alternative(
          @bridge.value(
            @bridge.equal(
              @bridge.call(v_control, "getAttribute", [
                @bridge.value("aria-expanded"),
              ]),
              @bridge.value("true"),
            ),
          ),
          () => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_control, "tagName"),
                  @bridge.value("SUMMARY"),
                ),
              ),
              () => @bridge.get(@bridge.get(v_control, "parentElement"), "open"),
            )
          },
        )
      })
      if @bridge.truth(@bridge.invoke(v_expanded, [])) {
        @bridge.invoke(v_hide_tooltip.val, []) |> ignore
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_owner.val, v_control)),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(v_tooltip.val, "hidden")),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      @bridge.invoke(v_hide_tooltip.val, []) |> ignore
      ({
        v_owner.val = v_control
        v_owner.val
      })
      |> ignore
      let v_show : @bridge.V = @bridge.value(() => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.equal(v_owner.val, v_control)),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_control, "isConnected")),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.call(v_control, "getClientRects", []),
                        "length",
                      ),
                    ),
                  )
                },
              ),
              () => @bridge.invoke(v_expanded, []),
            ),
          ) {
          return @bridge.invoke(v_hide_tooltip.val, [])
        }
        @bridge.put(
          v_tooltip.val,
          "textContent",
          @bridge.alternative(
            @bridge.call(v_control, "getAttribute", [
              @bridge.value("aria-label"),
            ]),
            () => @bridge.get(v_control, "title"),
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(v_tooltip.val, "textContent")),
            ),
          ) {
          return @bridge.invoke(v_hide_tooltip.val, [])
        }
        ({
          v_previous_title.val = @bridge.call(v_control, "getAttribute", [
            @bridge.value("title"),
          ])
          v_previous_title.val
        })
        |> ignore
        @bridge.call(v_control, "removeAttribute", [@bridge.value("title")])
        |> ignore
        @bridge.put(v_tooltip.val, "hidden", @bridge.value(false)) |> ignore
        let v_position : @bridge.V = @bridge.invoke(v_tooltip_position.val, [
          @bridge.call(v_control, "getBoundingClientRect", []),
          @bridge.call(v_tooltip.val, "getBoundingClientRect", []),
          @bridge.object([
            ("width", @bridge.get(v_win, "innerWidth")),
            ("height", @bridge.get(v_win, "innerHeight")),
          ]),
        ])
        @bridge.put(
          @bridge.get(v_tooltip.val, "style"),
          "left",
          @bridge.value(
            "" + @bridge.text(@bridge.get(v_position, "left")) + "px",
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_tooltip.val, "style"),
          "top",
          @bridge.value(
            "" + @bridge.text(@bridge.get(v_position, "top")) + "px",
          ),
        )
        |> ignore
        let v_described : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.alternative(
              @bridge.call(v_control, "getAttribute", [
                @bridge.value("aria-describedby"),
              ]),
              () => @bridge.value(""),
            ),
            "split",
            [
              @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                @bridge.value("\\s+"),
                @bridge.value(""),
              ]),
            ],
          ),
          "filter",
          [@bridge.environment(bindings, "Boolean")],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_described, "includes", [
                  @bridge.get(v_tooltip.val, "id"),
                ]),
              ),
            ),
          ) {
          @bridge.call(v_described, "push", [@bridge.get(v_tooltip.val, "id")])
          |> ignore
        }
        @bridge.call(v_control, "setAttribute", [
          @bridge.value("aria-describedby"),
          @bridge.call(v_described, "join", [@bridge.value(" ")]),
        ])
        |> ignore
        @bridge.missing
      })
      if @bridge.truth(v_immediate) {
        @bridge.invoke(v_show, []) |> ignore
      } else {
        ({
          v_pending.val = @bridge.call(v_win, "setTimeout", [
            v_show,
            @bridge.value(400),
          ])
          v_pending.val
        })
        |> ignore
      }
      @bridge.missing
    })
    v_popups.val = @bridge.value(() => {
      return @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              @bridge.call(v_doc, "querySelectorAll", [v_popup_selector.val]),
            ]),
          ]),
        ),
        "filter",
        [
          @bridge.value((v_panel : @bridge.V) => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_dismissing.val, "has", [v_panel]),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(v_panel, "closest", [
                          @bridge.value("[inert]"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.get(
                    @bridge.call(v_panel, "getClientRects", []),
                    "length",
                  )
                },
              ),
              () => {
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_panel, "tagName"),
                      @bridge.value("DETAILS"),
                    ),
                  ),
                  () => @bridge.get(v_panel, "open"),
                )
              },
            )
          }),
        ],
      )
    })
    v_trigger_for.val = @bridge.value((v_panel : @bridge.V) => {
      return if @bridge.truth(
          @bridge.get(@bridge.get(v_panel, "dataset"), "popupTrigger"),
        ) {
        @bridge.call(v_doc, "querySelector", [
          @bridge.get(@bridge.get(v_panel, "dataset"), "popupTrigger"),
        ])
      } else {
        @bridge.call(v_panel, "querySelector", [
          @bridge.value(":scope > summary"),
        ])
      }
    })
    v_belongs_to_popup.val = @bridge.value((
      v_panel : @bridge.V,
      v_target : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.alternative(@bridge.call(v_panel, "contains", [v_target]), () => {
            @bridge.method_if(
              @bridge.invoke(v_trigger_for.val, [v_panel]),
              "contains",
              [v_target],
            )
          }),
        ) {
        return @bridge.value(true)
      }
      let v_control : @bridge.V = @bridge.method_if(v_target, "closest", [
        @bridge.value("[aria-controls]"),
      ])
      return @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
        @bridge.method_if(
          @bridge.method_if(
            @bridge.method_if(v_control, "getAttribute", [
              @bridge.value("aria-controls"),
            ]),
            "split",
            [
              @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                @bridge.value("\\s+"),
                @bridge.value(""),
              ]),
            ],
          ),
          "some",
          [
            @bridge.value((v_id : @bridge.V) => {
              let v_controlled : @bridge.V = @bridge.call(
                v_doc,
                "getElementById",
                [v_id],
              )
              return @bridge.alternative(
                @bridge.value(@bridge.equal(v_id, @bridge.get(v_panel, "id"))),
                () => {
                  @bridge.and_then(v_controlled, () => {
                    @bridge.call(v_panel, "contains", [v_controlled])
                  })
                },
              )
            }),
          ],
        ),
      ])
    })
    v_on_pointer_over.val = @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_event, "pointerType"),
              @bridge.value("touch"),
            ),
          ),
        ) {
        return @bridge.missing
      }
      let v_control : @bridge.V = @bridge.method_if(
        @bridge.get(v_event, "target"),
        "closest",
        [v_icon_selector.val],
      )
      if @bridge.truth(v_control) {
        @bridge.invoke(v_show_tooltip.val, [v_control]) |> ignore
      }
      @bridge.missing
    })
    v_on_pointer_out.val = @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.and_then(v_owner.val, () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_owner.val, "contains", [
                  @bridge.get(v_event, "relatedTarget"),
                ]),
              ),
            )
          }),
        ) {
        @bridge.invoke(v_hide_tooltip.val, []) |> ignore
      }
      @bridge.missing
    })
    v_on_focus_in.val = @bridge.value((v_event : @bridge.V) => {
      for
        item_5217 in @bridge.entries(
          @bridge.call(@bridge.invoke(v_popups.val, []), "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_item, "tagName"),
                  @bridge.value("DETAILS"),
                ),
              )
            }),
          ]),
        ) {
        let v_panel : @bridge.V = item_5217
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(v_panel, "dataset"),
                  "popupFocusDismiss",
                ),
                @bridge.value("false"),
              ),
            ),
          ) {
          continue
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_belongs_to_popup.val, [
                  v_panel,
                  @bridge.get(v_event, "target"),
                ]),
              ),
            ),
          ) {
          @bridge.invoke(v_dismiss_popup.val, [
            v_panel,
            @bridge.object([("document", v_doc)]),
          ])
          |> ignore
        }
      }
      let v_control : @bridge.V = @bridge.method_if(
        @bridge.get(v_event, "target"),
        "closest",
        [v_icon_selector.val],
      )
      if @bridge.truth(v_control) {
        @bridge.invoke(v_show_tooltip.val, [v_control, @bridge.value(true)])
        |> ignore
      } else {
        @bridge.invoke(v_hide_tooltip.val, []) |> ignore
      }
      @bridge.missing
    })
    v_on_pointer_down.val = @bridge.value((v_event : @bridge.V) => {
      @bridge.invoke(v_hide_tooltip.val, []) |> ignore
      for
        item_5633 in @bridge.entries(
          @bridge.call(@bridge.invoke(v_popups.val, []), "reverse", []),
        ) {
        let v_panel : @bridge.V = item_5633
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_belongs_to_popup.val, [
                  v_panel,
                  @bridge.get(v_event, "target"),
                ]),
              ),
            ),
          ) {
          @bridge.invoke(v_dismiss_popup.val, [
            v_panel,
            @bridge.object([("document", v_doc)]),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    v_on_key_down.val = @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_event, "key"),
                @bridge.value("Escape"),
              ),
            ),
            () => @bridge.get(v_event, "defaultPrevented"),
          ),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.call(v_doc, "querySelector", [
            @bridge.value("[data-testid=\"command-palette-panel\"]"),
          ]),
        ) {
        return @bridge.missing
      }
      let v_candidates : @bridge.V = @bridge.invoke(v_popups.val, [])
      let v_disclosure : @bridge.V = @bridge.method_if(
        @bridge.get(v_event, "target"),
        "closest",
        [@bridge.value("details[open]")],
      )
      let v_nested : @bridge.V = if @bridge.truth(
          @bridge.and_then(v_disclosure, () => {
            @bridge.call(v_candidates, "some", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(@bridge.equal(v_item, v_disclosure)),
                  () => @bridge.call(v_item, "contains", [v_disclosure]),
                )
              }),
            ])
          }),
        ) {
        v_disclosure
      } else {
        @bridge.null_value
      }
      let v_panel : @bridge.V = @bridge.alternative(
        @bridge.alternative(v_nested, () => {
          @bridge.call(v_candidates, "findLast", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.call(v_item, "contains", [@bridge.get(v_event, "target")])
            }),
          ])
        }),
        () => {
          @bridge.call(v_candidates, "at", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ])
        },
      )
      if @bridge.truth(v_panel) {
        @bridge.invoke(v_hide_tooltip.val, []) |> ignore
        @bridge.invoke(v_dismiss_popup.val, [
          v_panel,
          @bridge.object([
            ("restoreFocus", @bridge.value(true)),
            ("document", v_doc),
          ]),
        ])
        |> ignore
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.call(v_event, "stopImmediatePropagation", []) |> ignore
      } else if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_tooltip.val, "hidden"))),
        ) {
        @bridge.invoke(v_hide_tooltip.val, []) |> ignore
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.call(v_event, "stopImmediatePropagation", []) |> ignore
      }
      @bridge.missing
    })
    v_on_toggle.val = @bridge.value((v_event : @bridge.V) => {
      let v_panel : @bridge.V = @bridge.get(v_event, "target")
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(@bridge.get(v_panel, "open"), () => v_owner.val),
            () => @bridge.call(v_panel, "contains", [v_owner.val]),
          ),
        ) {
        @bridge.invoke(v_hide_tooltip.val, []) |> ignore
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.method_if(v_panel, "matches", [v_popup_selector.val]),
              ),
            ),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_panel, "open"))),
          ),
        ) {
        return @bridge.missing
      }
      for item_6839 in @bridge.entries(@bridge.invoke(v_popups.val, [])) {
        let v_other : @bridge.V = item_6839
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(!@bridge.equal(v_other, v_panel)),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.call(v_other, "contains", [v_panel])),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.call(v_panel, "contains", [v_other])),
                )
              },
            ),
          ) {
          @bridge.invoke(v_dismiss_popup.val, [
            v_other,
            @bridge.object([("document", v_doc)]),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(@bridge.get(v_doc, "documentElement"), "dataset"),
              "quietControls",
            ),
            @bridge.value("ready"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.get(@bridge.get(v_doc, "documentElement"), "dataset"),
      "quietControls",
      @bridge.value("ready"),
    )
    |> ignore
    v_tooltip.val = @bridge.call(v_doc, "createElement", [@bridge.value("div")])
    @bridge.put(
      v_tooltip.val,
      "className",
      @bridge.value("moon-control-tooltip"),
    )
    |> ignore
    @bridge.put(v_tooltip.val, "id", @bridge.value("moon-control-tooltip"))
    |> ignore
    @bridge.call(v_tooltip.val, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("tooltip"),
    ])
    |> ignore
    @bridge.put(v_tooltip.val, "hidden", @bridge.value(true)) |> ignore
    @bridge.call(@bridge.get(v_doc, "body"), "append", [v_tooltip.val])
    |> ignore
    v_owner.val = @bridge.null_value
    v_pending.val = @bridge.null_value
    v_previous_title.val = @bridge.null_value
    @bridge.call(v_doc, "addEventListener", [
      @bridge.value("pointerover"),
      v_on_pointer_over.val,
    ])
    |> ignore
    @bridge.call(v_doc, "addEventListener", [
      @bridge.value("pointerout"),
      v_on_pointer_out.val,
    ])
    |> ignore
    @bridge.call(v_doc, "addEventListener", [
      @bridge.value("focusin"),
      v_on_focus_in.val,
    ])
    |> ignore
    @bridge.call(v_doc, "addEventListener", [
      @bridge.value("focusout"),
      v_hide_tooltip.val,
    ])
    |> ignore
    @bridge.call(v_doc, "addEventListener", [
      @bridge.value("pointerdown"),
      v_on_pointer_down.val,
    ])
    |> ignore
    @bridge.call(v_doc, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.invoke(v_hide_tooltip.val, []) |> ignore
        let v_close : @bridge.V = @bridge.method_if(
          @bridge.get(v_event, "target"),
          "closest",
          [@bridge.value("[data-popup-dismiss]")],
        )
        let v_panel : @bridge.V = @bridge.method_if(v_close, "closest", [
          @bridge.value("[data-popup]"),
        ])
        let v_trigger : @bridge.V = @bridge.and_then(v_panel, () => {
          @bridge.invoke(v_trigger_for.val, [v_panel])
        })
        if @bridge.truth(
            @bridge.and_then(v_trigger, () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.get(v_close, "dataset"),
                    "popupRestoreFocus",
                  ),
                  @bridge.value("false"),
                ),
              )
            }),
          ) {
          @bridge.call(v_win, "requestAnimationFrame", [
            @bridge.value(() => {
              @bridge.and_then(@bridge.get(v_trigger, "isConnected"), () => {
                @bridge.call(v_trigger, "focus", [])
              })
            }),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(v_doc, "addEventListener", [
      @bridge.value("toggle"),
      v_on_toggle.val,
      @bridge.value(true),
    ])
    |> ignore
    let v_seen : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "WeakSet"),
      [],
    )
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "MutationObserver"),
      [
        @bridge.value((records : @bridge.V) => {
          if @observers.transcript_only(records) {
            return @bridge.missing
          }
          for
            item_7748 in @bridge.entries(
              @bridge.call(@bridge.invoke(v_popups.val, []), "filter", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_item, "tagName"),
                      @bridge.value("DETAILS"),
                    ),
                  )
                }),
              ]),
            ) {
            let v_panel : @bridge.V = item_7748
            if @bridge.truth(@bridge.call(v_seen, "has", [v_panel])) {
              continue
            }
            @bridge.call(v_seen, "add", [v_panel]) |> ignore
            for item_7887 in @bridge.entries(@bridge.invoke(v_popups.val, [])) {
              let v_other : @bridge.V = item_7887
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(!@bridge.equal(v_other, v_panel)),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(v_other, "contains", [v_panel]),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(v_panel, "contains", [v_other]),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.invoke(v_dismiss_popup.val, [
                  v_other,
                  @bridge.object([("document", v_doc)]),
                ])
                |> ignore
              }
            }
            @bridge.method_if(
              @bridge.call(v_panel, "querySelector", [
                @bridge.value("[data-popup-dismiss]"),
              ]),
              "focus",
              [],
            )
            |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(v_owner.val, () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_owner.val, "isConnected")),
                )
              }),
            ) {
            @bridge.invoke(v_hide_tooltip.val, []) |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    @bridge.call(v_observer, "observe", [
      @bridge.get(v_doc, "body"),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        ("attributeFilter", @bridge.list([@bridge.value("data-popup")])),
      ]),
    ])
    |> ignore
    @bridge.call(v_win, "addEventListener", [
      @bridge.value("keydown"),
      v_on_key_down.val,
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(v_win, "addEventListener", [
      @bridge.value("resize"),
      v_hide_tooltip.val,
    ])
    |> ignore
    @bridge.call(v_win, "addEventListener", [
      @bridge.value("scroll"),
      v_hide_tooltip.val,
      @bridge.value(true),
    ])
    |> ignore
    @bridge.missing
  })
  v_popup_selector.val = @bridge.value(
    "[data-popup], details.desk-toolbar-disclosure, details.primary-nav-compact, details.toolbar-disclosure",
  )
  v_icon_selector.val = @bridge.value(
    ".moon-icon-button[aria-label], .mooncode-composer-icon-button[aria-label]",
  )
  v_dismissing.val = @bridge.construct(
    @bridge.environment(bindings, "WeakSet"),
    [],
  )
  if @bridge.truth(
      @bridge.and_then(
        @bridge.value(
          !@bridge.equal(
            @bridge.value(
              @bridge.kind(@bridge.environment(bindings, "document")),
            ),
            @bridge.value("undefined"),
          ),
        ),
        () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.value(
                @bridge.kind(@bridge.environment(bindings, "window")),
              ),
              @bridge.value("undefined"),
            ),
          )
        },
      ),
    ) {
    @bridge.invoke(v_install_quiet_controls.val, []) |> ignore
  }
  @bridge.object([
    ("tooltipPosition", v_tooltip_position.val),
    ("dismissPopup", v_dismiss_popup.val),
    ("installQuietControls", v_install_quiet_controls.val),
  ])
}
