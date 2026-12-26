///|
/// ui/rabbita-desk/shell-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_install_moon_desk_shell_startup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_workspace_editor_split_bounds : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_workspace_editor_split_ratio : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_workspace_editor_split : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_workspace_editor_splitter : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source_editor_parts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_text_content : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source_editor_matches : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_source_editor_chrome : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select_source_editor_match : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_indent_source_editor_selection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_workspace_editor_interactions : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_source_editor_runtime_loading : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_source_editor_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mooncode_markdown_runtime_loading : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_load_moon_code_markdown_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wiki_docx_runtime_loading : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_wiki_docx_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wiki_pptx_runtime_loading : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_wiki_pptx_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mooncode_transcript : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mooncode_transcript_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mooncode_transcript_scope : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mooncode_stick_to_bottom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mooncode_scroll_frame : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mooncode_scroll_distance : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mooncode_scroll_transcript_to_bottom : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  v_install_moon_desk_shell_startup.val = @bridge.value(() => {
    let v_click_when_ready : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moondeskShellStartupInstalled",
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.global("globalThis"),
      "__moondeskShellStartupInstalled",
      @bridge.value(true),
    )
    |> ignore
    let mut v_command_palette : @bridge.V = @bridge.null_value
    let mut v_command_palette_return_focus : @bridge.V = @bridge.null_value
    let v_is_visible_control : @bridge.V = @bridge.value((v_element : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                  "isPrototypeOf",
                  [v_element],
                ),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(v_element, "isConnected")),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_rect : @bridge.V = @bridge.call(
        v_element,
        "getBoundingClientRect",
        [],
      )
      let v_style : @bridge.V = @bridge.invoke(
        @bridge.global("getComputedStyle"),
        [v_element],
      )
      return @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_rect, "width"),
                    @bridge.value(0),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_rect, "height"),
                      @bridge.value(0),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_style, "display"),
                    @bridge.value("none"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_style, "visibility"),
                  @bridge.value("hidden"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.call(v_element, "getAttribute", [
                  @bridge.value("aria-hidden"),
                ]),
                @bridge.value("true"),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_element, "matches", [@bridge.value(":disabled")]),
            ),
          )
        },
      )
    })
    let v_is_editable_target : @bridge.V = @bridge.value((v_element : @bridge.V) => {
      @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
              "isPrototypeOf",
              [v_element],
            ),
            () => {
              @bridge.call(
                @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
                "isPrototypeOf",
                [v_element],
              )
            },
          ),
          () => {
            @bridge.call(
              @bridge.get(@bridge.global("HTMLSelectElement"), "prototype"),
              "isPrototypeOf",
              [v_element],
            )
          },
        ),
        () => {
          @bridge.and_then(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_element],
            ),
            () => @bridge.get(v_element, "isContentEditable"),
          )
        },
      )
    })
    let v_remember_command_palette_trigger : @bridge.V = @bridge.value((
      arg_0 : @bridge.V,
    ) => {
      let v_fallback : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.null_value
      })
      let v_focused : @bridge.V = @bridge.get(
        @bridge.global("document"),
        "activeElement",
      )
      let v_candidate : @bridge.V = if @bridge.truth(
          @bridge.invoke(v_is_visible_control, [v_focused]),
        ) {
        v_focused
      } else {
        v_fallback
      }
      if @bridge.truth(@bridge.invoke(v_is_visible_control, [v_candidate])) {
        ({
          v_command_palette_return_focus = v_candidate
          v_command_palette_return_focus
        })
        |> ignore
      }
      @bridge.missing
    })
    let v_command_palette_focusables : @bridge.V = @bridge.value((
      v_panel : @bridge.V,
    ) => {
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_panel, "querySelectorAll", [
                @bridge.value(
                  "a[href], button, input, textarea, select, [tabindex]:not([tabindex=\"-1\"])",
                ),
              ]),
            ]),
          ]),
        ),
        "filter",
        [v_is_visible_control],
      )
    })
    let v_command_palette_commands : @bridge.V = @bridge.value((
      v_panel : @bridge.V,
    ) => {
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_panel, "querySelectorAll", [
                @bridge.value(".palette-command"),
              ]),
            ]),
          ]),
        ),
        "filter",
        [v_is_visible_control],
      )
    })
    let v_sync_command_palette_focus : @bridge.V = @bridge.value(() => {
      let v_next : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "querySelector",
        [@bridge.value("[data-testid=\"command-palette-panel\"]")],
      )
      if @bridge.truth(@bridge.value(@bridge.equal(v_next, v_command_palette))) {
        return @bridge.missing
      }
      let v_previous : @bridge.V = v_command_palette
      ({
        v_command_palette = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_next],
            ),
          ) {
          v_next
        } else {
          @bridge.null_value
        }
        v_command_palette
      })
      |> ignore
      if @bridge.truth(v_command_palette) {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(v_command_palette_return_focus)),
          ) {
          @bridge.invoke(v_remember_command_palette_trigger, []) |> ignore
        }
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          @bridge.value(() => {
            let v_input : @bridge.V = @bridge.method_if(
              v_command_palette,
              "querySelector",
              [@bridge.value("[data-testid=\"command-palette-input\"]")],
            )
            if @bridge.truth(@bridge.invoke(v_is_visible_control, [v_input])) {
              @bridge.call(v_input, "focus", []) |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        return @bridge.missing
      }
      if @bridge.truth(v_previous) {
        let v_restore : @bridge.V = if @bridge.truth(
            @bridge.invoke(v_is_visible_control, [
              v_command_palette_return_focus,
            ]),
          ) {
          v_command_palette_return_focus
        } else {
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(@bridge.global("document"), "querySelectorAll", [
                    @bridge.value(
                      "[data-testid=\"command-palette-toggle\"], [data-testid=\"primary-nav-summary\"]",
                    ),
                  ]),
                ]),
              ]),
            ),
            "find",
            [v_is_visible_control],
          )
        }
        ({
          v_command_palette_return_focus = @bridge.null_value
          v_command_palette_return_focus
        })
        |> ignore
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_restore],
            ),
          ) {
          @bridge.invoke(@bridge.global("requestAnimationFrame"), [
            @bridge.value(() => @bridge.call(v_restore, "focus", [])),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
    @bridge.call(
      @bridge.construct(@bridge.global("MutationObserver"), [
        @observers.outside_transcript(v_sync_command_palette_focus),
      ]),
      "observe",
      [
        @bridge.get(@bridge.global("document"), "documentElement"),
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("subtree", @bridge.value(true)),
        ]),
      ],
    )
    |> ignore
    v_click_when_ready.val = @bridge.value((
      v_test_id : @bridge.V,
      arg_1 : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_attempt : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(0)
      })
      let v_clicked : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(false)
      })
      let v_loaded : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "querySelector",
        [
          @bridge.value(
            "[data-testid=\"pack-product-card\"], [data-testid=\"desk-workspace-row\"]",
          ),
        ],
      )
      let v_empty : @bridge.V = @bridge.alternative(
        @bridge.method_if(
          @bridge.get(
            @bridge.get(@bridge.global("document"), "body"),
            "textContent",
          ),
          "includes",
          [@bridge.value("No domain packs are installed")],
        ),
        () => {
          @bridge.method_if(
            @bridge.get(
              @bridge.get(@bridge.global("document"), "body"),
              "textContent",
            ),
            "includes",
            [@bridge.value("No MoonBooks in this workspace")],
          )
        },
      )
      if @bridge.truth(
          @bridge.alternative(v_loaded, () => {
            @bridge.and_then(v_empty, () => {
              @bridge.value(@bridge.compare(v_attempt, @bridge.value(3), ">"))
            })
          }),
        ) {
        return @bridge.missing
      }
      let v_button : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "querySelector",
        [@bridge.value("[data-testid=\"" + @bridge.text(v_test_id) + "\"]")],
      )
      let mut v_next_clicked : @bridge.V = v_clicked
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_clicked)), () =>
              v_button),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.value(@bridge.kind(@bridge.get(v_button, "click"))),
                  @bridge.value("function"),
                ),
              )
            },
          ),
        ) {
        @bridge.call(v_button, "click", []) |> ignore
        ({
          v_next_clicked = @bridge.value(true)
          v_next_clicked
        })
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_attempt, @bridge.value(30), "<")),
        ) {
        @bridge.invoke(@bridge.global("setTimeout"), [
          @bridge.value(() => {
            @bridge.invoke(v_click_when_ready.val, [
              v_test_id,
              @bridge.add(v_attempt, @bridge.value(1)),
              v_next_clicked,
            ])
          }),
          @bridge.value(300),
        ])
        |> ignore
      }
      @bridge.missing
    })
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        let v_trigger : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("Element"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_event, "target")],
            ),
          ) {
          @bridge.call(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("[data-testid=\"command-palette-toggle\"]"),
          ])
        } else {
          @bridge.null_value
        }
        if @bridge.truth(v_trigger) {
          @bridge.invoke(v_remember_command_palette_trigger, [v_trigger])
          |> ignore
        }
        let v_compact_destination : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("Element"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_event, "target")],
            ),
          ) {
          @bridge.call(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("[data-testid^=\"compact-mode-\"]"),
          ])
        } else {
          @bridge.null_value
        }
        let v_compact_navigation : @bridge.V = @bridge.method_if(
          v_compact_destination,
          "closest",
          [@bridge.value("details.primary-nav-compact")],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                  "isPrototypeOf",
                  [v_compact_destination],
                ),
                () => {
                  @bridge.call(
                    @bridge.get(
                      @bridge.global("HTMLDetailsElement"),
                      "prototype",
                    ),
                    "isPrototypeOf",
                    [v_compact_navigation],
                  )
                },
              ),
              () => @bridge.get(v_compact_navigation, "open"),
            ),
          ) {
          @bridge.put(v_compact_navigation, "open", @bridge.value(false))
          |> ignore
          @bridge.invoke(@bridge.global("requestAnimationFrame"), [
            @bridge.value(() => {
              let v_summary : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "querySelector",
                [@bridge.value("[data-testid=\"primary-nav-summary\"]")],
              )
              if @bridge.truth(
                  @bridge.invoke(v_is_visible_control, [v_summary]),
                ) {
                @bridge.call(v_summary, "focus", []) |> ignore
              }
              @bridge.missing
            }),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.invoke(@bridge.global("setTimeout"), [
      @bridge.value(() => {
        @bridge.invoke(v_click_when_ready.val, [
          @bridge.value("pack-home-refresh"),
        ])
      }),
      @bridge.value(150),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        let palette_key = match @bridge.text(@bridge.get(v_event, "key")) {
          "Tab" | "Enter" | "ArrowUp" | "ArrowDown" | "Escape" => true
          _ => false
        }
        if !palette_key &&
          !@bridge.truth(@bridge.get(v_event, "metaKey")) &&
          !@bridge.truth(@bridge.get(v_event, "ctrlKey")) {
          return @bridge.missing
        }
        let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_palette : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"command-palette-panel\"]")],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                "isPrototypeOf",
                [v_palette],
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Tab"),
                  ),
                )
              },
            ),
          ) {
          let v_focusables : @bridge.V = @bridge.invoke(
            v_command_palette_focusables,
            [v_palette],
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_focusables, "length"),
                  @bridge.value(0),
                ),
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            return @bridge.missing
          }
          let v_first : @bridge.V = @bridge.get(
            v_focusables,
            @bridge.text(@bridge.value(0)),
          )
          let v_last : @bridge.V = @bridge.get(
            v_focusables,
            @bridge.text(
              @bridge.value(
                @bridge.number(@bridge.get(v_focusables, "length")) -
                @bridge.number(@bridge.value(1)),
              ),
            ),
          )
          let v_focused : @bridge.V = @bridge.get(
            @bridge.global("document"),
            "activeElement",
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_palette, "contains", [v_focused]),
                    ),
                  ),
                  () => {
                    @bridge.and_then(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_event, "shiftKey")),
                      ),
                      () => @bridge.value(@bridge.equal(v_focused, v_last)),
                    )
                  },
                ),
                () => {
                  @bridge.and_then(@bridge.get(v_event, "shiftKey"), () => {
                    @bridge.value(@bridge.equal(v_focused, v_first))
                  })
                },
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(
              if @bridge.truth(@bridge.get(v_event, "shiftKey")) {
                v_last
              } else {
                v_first
              },
              "focus",
              [],
            )
            |> ignore
          }
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                  "isPrototypeOf",
                  [v_palette],
                ),
                () => {
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                    "isPrototypeOf",
                    [@bridge.get(v_event, "target")],
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_event, "target"), "dataset"),
                      "testid",
                    ),
                    @bridge.value("command-palette-input"),
                  ),
                )
              },
            ),
          ) {
          let v_commands : @bridge.V = @bridge.invoke(
            v_command_palette_commands,
            [v_palette],
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Enter"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_commands, "length"),
                      @bridge.value(0),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(v_event, "stopPropagation", []) |> ignore
            @bridge.call(
              @bridge.get(v_commands, @bridge.text(@bridge.value(0))),
              "click",
              [],
            )
            |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("ArrowDown"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_event, "key"),
                        @bridge.value("ArrowUp"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_commands, "length"),
                      @bridge.value(0),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("ArrowDown"),
                    ),
                  ),
                ) {
                @bridge.get(v_commands, @bridge.text(@bridge.value(0)))
              } else {
                @bridge.get(
                  v_commands,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_commands, "length")) -
                      @bridge.number(@bridge.value(1)),
                    ),
                  ),
                )
              },
              "focus",
              [],
            )
            |> ignore
            return @bridge.missing
          }
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "key"),
                @bridge.value("Escape"),
              ),
            ),
          ) {
          if @bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                "isPrototypeOf",
                [v_palette],
              ),
            ) {
            let v_close : @bridge.V = @bridge.call(v_palette, "querySelector", [
              @bridge.value("[data-testid=\"command-palette-close\"]"),
            ])
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                      "isPrototypeOf",
                      [v_close],
                    ),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(v_event, "stopPropagation", []) |> ignore
            @bridge.call(v_close, "click", []) |> ignore
            return @bridge.missing
          }
          let v_focused : @bridge.V = @bridge.get(
            @bridge.global("document"),
            "activeElement",
          )
          let v_disclosure : @bridge.V = if @bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("Element"), "prototype"),
                "isPrototypeOf",
                [v_focused],
              ),
            ) {
            @bridge.call(v_focused, "closest", [@bridge.value("details[open]")])
          } else {
            @bridge.null_value
          }
          let v_summary : @bridge.V = @bridge.method_if(
            v_disclosure,
            "querySelector",
            [@bridge.value(":scope > summary")],
          )
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_disclosure)), () => {
                @bridge.value(!@bridge.truth(v_summary))
              }),
            ) {
            return @bridge.missing
          }
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(v_event, "stopPropagation", []) |> ignore
          @bridge.put(v_disclosure, "open", @bridge.value(false)) |> ignore
          @bridge.call(v_summary, "focus", []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.alternative(@bridge.get(v_event, "metaKey"), () => {
                    @bridge.get(v_event, "ctrlKey")
                  }),
                ),
              ),
              () => @bridge.get(v_event, "shiftKey"),
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.invoke(v_is_editable_target, [
              @bridge.get(v_event, "target"),
            ]),
          ) {
          return @bridge.missing
        }
        v_target.val = @bridge.get(
          @bridge.object([
            ("1", @bridge.value("mode-desk")),
            ("2", @bridge.value("mode-wiki")),
            ("3", @bridge.value("mode-code")),
            ("4", @bridge.value("mode-flow")),
            ("5", @bridge.value("mode-packs")),
            ("k", @bridge.value("command-palette-toggle")),
          ]),
          @bridge.text(
            @bridge.call(
              @bridge.invoke(@bridge.global("String"), [
                @bridge.alternative(@bridge.get(v_event, "key"), () => {
                  @bridge.value("")
                }),
              ]),
              "toLowerCase",
              [],
            ),
          ),
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_target.val))) {
          return @bridge.missing
        }
        let v_button : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [
            @bridge.value(
              "[data-testid=\"" + @bridge.text(v_target.val) + "\"]",
            ),
          ],
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_button)), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(@bridge.get(v_button, "click"))),
                  @bridge.value("function"),
                ),
              )
            }),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.call(v_event, "stopPropagation", []) |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                v_target.val,
                @bridge.value("command-palette-toggle"),
              ),
            ),
          ) {
          @bridge.invoke(v_remember_command_palette_trigger, [v_button])
          |> ignore
        }
        @bridge.call(v_button, "click", []) |> ignore
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.missing
  })
  v_workspace_editor_split_bounds.val = @bridge.value((v_body : @bridge.V) => {
    let v_rect : @bridge.V = @bridge.call(v_body, "getBoundingClientRect", [])
    let v_splitter : @bridge.V = @bridge.call(v_body, "querySelector", [
      @bridge.value("[data-action=\"resize-workspace-editors\"]"),
    ])
    let v_splitter_width : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.method_if(v_splitter, "getBoundingClientRect", []),
        "width",
      ),
      () => @bridge.value(9),
    )
    let v_minimum : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      @bridge.value(320),
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(220),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_rect, "width")) -
              @bridge.number(v_splitter_width),
            ),
          ) *
          @bridge.number(@bridge.value(0.36)),
        ),
      ]),
    ])
    return @bridge.object([
      ("rect", v_rect),
      ("minimum", v_minimum),
      (
        "maximum",
        @bridge.call(@bridge.global("Math"), "max", [
          v_minimum,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_rect, "width")) -
                @bridge.number(v_splitter_width),
              ),
            ) -
            @bridge.number(v_minimum),
          ),
        ]),
      ),
    ])
  })
  v_set_workspace_editor_split.val = @bridge.value((
    v_body : @bridge.V,
    v_source_width : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_remember : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    let group_8025 : @bridge.V = @bridge.invoke(
      v_workspace_editor_split_bounds.val,
      [v_body],
    )
    let v_rect : @bridge.V = @bridge.get(group_8025, "rect")
    let v_minimum : @bridge.V = @bridge.get(group_8025, "minimum")
    let v_maximum : @bridge.V = @bridge.get(group_8025, "maximum")
    let v_width : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      v_maximum,
      @bridge.call(@bridge.global("Math"), "max", [v_minimum, v_source_width]),
    ])
    if @bridge.truth(
        @bridge.and_then(v_remember, () => {
          @bridge.value(
            @bridge.compare(@bridge.get(v_rect, "width"), @bridge.value(0), ">"),
          )
        }),
      ) {
      ({
        v_workspace_editor_split_ratio.val = @bridge.value(
          @bridge.number(v_width) / @bridge.number(@bridge.get(v_rect, "width")),
        )
        v_workspace_editor_split_ratio.val
      })
      |> ignore
    }
    @bridge.call(@bridge.get(v_body, "style"), "setProperty", [
      @bridge.value("--workspace-editor-source-width"),
      @bridge.value(
        "" +
        @bridge.text(@bridge.call(@bridge.global("Math"), "round", [v_width])) +
        "px",
      ),
    ])
    |> ignore
    let v_handle : @bridge.V = @bridge.call(v_body, "querySelector", [
      @bridge.value("[data-action=\"resize-workspace-editors\"]"),
    ])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.call(
            @bridge.get(@bridge.global("HTMLElement"), "prototype"),
            "isPrototypeOf",
            [v_handle],
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_rect, "width"),
                @bridge.value(0),
                ">",
              ),
            )
          },
        ),
      ) {
      @bridge.call(v_handle, "setAttribute", [
        @bridge.value("aria-valuemin"),
        @bridge.value("25"),
      ])
      |> ignore
      @bridge.call(v_handle, "setAttribute", [
        @bridge.value("aria-valuemax"),
        @bridge.value("75"),
      ])
      |> ignore
      @bridge.call(v_handle, "setAttribute", [
        @bridge.value("aria-valuenow"),
        @bridge.invoke(@bridge.global("String"), [
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width) /
                  @bridge.number(@bridge.get(v_rect, "width")),
                ),
              ) *
              @bridge.number(@bridge.value(100)),
            ),
          ]),
        ]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_sync_workspace_editor_splitter.val = @bridge.value(() => {
    for
      item_8688 in @bridge.entries(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value(".mooncode-workspace-editors-body"),
        ]),
      ) {
      let v_body : @bridge.V = item_8688
      let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_handle : @bridge.V = @bridge.call(v_body, "querySelector", [
        @bridge.value("[data-action=\"resize-workspace-editors\"]"),
      ])
      let v_source : @bridge.V = @bridge.call(v_body, "querySelector", [
        @bridge.value(".source-editor"),
      ])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                  "isPrototypeOf",
                  [v_handle],
                ),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                    "isPrototypeOf",
                    [v_source],
                  ),
                ),
              )
            },
          ),
        ) {
        continue
      }
      v_width.val = @bridge.get(
        @bridge.call(v_body, "getBoundingClientRect", []),
        "width",
      )
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_width.val, @bridge.value(0), ">")),
        ) {
        let v_ratio : @bridge.V = @bridge.or_else(
          v_workspace_editor_split_ratio.val,
          () => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_body, "dataset"), "codingFocus"),
                    @bridge.value("true"),
                  ),
                ),
              ) {
              @bridge.value(0.64)
            } else {
              @bridge.value(0.5)
            }
          },
        )
        @bridge.invoke(v_set_workspace_editor_split.val, [
          v_body,
          @bridge.value(@bridge.number(v_width.val) * @bridge.number(v_ratio)),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_source_editor_parts.val = @bridge.value((v_element : @bridge.V) => {
    let v_surface : @bridge.V = if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.global("Element"), "prototype"),
          "isPrototypeOf",
          [v_element],
        ),
      ) {
      @bridge.call(v_element, "closest", [@bridge.value(".source-editor")])
    } else {
      @bridge.null_value
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_surface],
            ),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    let v_editor : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value("[data-testid=\"source-editor-input\"]"),
    ])
    let v_find : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value("[data-testid=\"source-find\"]"),
    ])
    let v_result : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value("[data-testid=\"source-find-result\"]"),
    ])
    let v_gutter : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value("[data-testid=\"source-line-numbers\"]"),
    ])
    let v_cursor : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value("[data-testid=\"source-cursor-position\"]"),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
              "isPrototypeOf",
              [v_editor],
            ),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    return @bridge.object([
      ("surface", v_surface),
      ("editor", v_editor),
      ("find", v_find),
      ("result", v_result),
      ("gutter", v_gutter),
      ("cursor", v_cursor),
    ])
  })
  v_set_text_content.val = @bridge.value((
    v_element : @bridge.V,
    v_value : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.global("HTMLElement"), "prototype"),
          "isPrototypeOf",
          [v_element],
        ),
      ) {
      @bridge.invoke(@bridge.get(bindings, "setUiText"), [v_element, v_value])
      |> ignore
    }
    @bridge.missing
  })
  v_source_editor_matches.val = @bridge.value((v_parts : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_parts, "find")],
            ),
          ),
        ),
      ) {
      return @bridge.list([])
    }
    let v_query : @bridge.V = @bridge.get(@bridge.get(v_parts, "find"), "value")
    if @bridge.truth(@bridge.value(!@bridge.truth(v_query))) {
      return @bridge.list([])
    }
    let v_haystack : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_parts, "editor"), "value"),
      "toLocaleLowerCase",
      [],
    )
    let v_needle : @bridge.V = @bridge.call(v_query, "toLocaleLowerCase", [])
    let v_matches : @bridge.V = @bridge.list([])
    {
      let mut v_offset : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_offset,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_haystack, "length")) -
                    @bridge.number(@bridge.get(v_needle, "length")),
                  ),
                  "<=",
                ),
              ),
            ) {
        let v_start : @bridge.V = @bridge.call(v_haystack, "indexOf", [
          v_needle, v_offset,
        ])
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_start, @bridge.value(0), "<")),
          ) {
          break
        }
        @bridge.call(v_matches, "push", [
          @bridge.object([
            ("start", v_start),
            ("end", @bridge.add(v_start, @bridge.get(v_needle, "length"))),
          ]),
        ])
        |> ignore
        ({
          v_offset = @bridge.add(
            v_start,
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.get(v_needle, "length"),
              @bridge.value(1),
            ]),
          )
          v_offset
        })
        |> ignore
      }
    }
    return v_matches
  })
  v_sync_source_editor_chrome.val = @bridge.value((v_element : @bridge.V) => {
    let v_parts : @bridge.V = @bridge.invoke(v_source_editor_parts.val, [
      v_element,
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
      return @bridge.missing
    }
    let group_10708 : @bridge.V = v_parts
    let v_editor : @bridge.V = @bridge.get(group_10708, "editor")
    let v_gutter : @bridge.V = @bridge.get(group_10708, "gutter")
    let v_cursor : @bridge.V = @bridge.get(group_10708, "cursor")
    let v_result : @bridge.V = @bridge.get(group_10708, "result")
    let v_line_count : @bridge.V = @bridge.get(
      @bridge.call(@bridge.get(v_editor, "value"), "split", [
        @bridge.value("\n"),
      ]),
      "length",
    )
    @bridge.invoke(v_set_text_content.val, [
      v_gutter,
      @bridge.call(
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", v_line_count)]),
          @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
            @bridge.invoke(@bridge.global("String"), [
              @bridge.add(v_index, @bridge.value(1)),
            ])
          }),
        ]),
        "join",
        [@bridge.value("\n")],
      ),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.global("HTMLElement"), "prototype"),
          "isPrototypeOf",
          [v_gutter],
        ),
      ) {
      @bridge.put(v_gutter, "scrollTop", @bridge.get(v_editor, "scrollTop"))
      |> ignore
    }
    let v_before_cursor : @bridge.V = @bridge.call(
      @bridge.get(v_editor, "value"),
      "slice",
      [@bridge.value(0), @bridge.get(v_editor, "selectionStart")],
    )
    let v_line : @bridge.V = @bridge.get(
      @bridge.call(v_before_cursor, "split", [@bridge.value("\n")]),
      "length",
    )
    let v_last_break : @bridge.V = @bridge.call(
      v_before_cursor,
      "lastIndexOf",
      [@bridge.value("\n")],
    )
    let v_column : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_editor, "selectionStart")) -
      @bridge.number(v_last_break),
    )
    let v_selected : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.get(v_editor, "selectionEnd")) -
        @bridge.number(@bridge.get(v_editor, "selectionStart")),
      ),
    ])
    @bridge.invoke(v_set_text_content.val, [
      v_cursor,
      @bridge.value(
        "Ln " +
        @bridge.text(v_line) +
        ", Col " +
        @bridge.text(v_column) +
        "" +
        @bridge.text(
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_selected, @bridge.value(0), ">")),
            ) {
            @bridge.value(" · " + @bridge.text(v_selected) + " selected")
          } else {
            @bridge.value("")
          },
        ) +
        "",
      ),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
              "searchEngine",
            ),
            @bridge.value("moonedit"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_matches : @bridge.V = @bridge.invoke(v_source_editor_matches.val, [
      v_parts,
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_parts, "find")],
              ),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(@bridge.get(v_parts, "find"), "value")),
            )
          },
        ),
      ) {
      @bridge.invoke(v_set_text_content.val, [
        v_result,
        @bridge.value("No search"),
      ])
      |> ignore
      return @bridge.missing
    }
    let v_active : @bridge.V = @bridge.call(v_matches, "findIndex", [
      @bridge.value((v_match : @bridge.V) => {
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_match, "start"),
              @bridge.get(v_editor, "selectionStart"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_match, "end"),
                @bridge.get(v_editor, "selectionEnd"),
              ),
            )
          },
        )
      }),
    ])
    @bridge.invoke(v_set_text_content.val, [
      v_result,
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_matches, "length"), @bridge.value(0)),
          ),
        ) {
        @bridge.value("0 results")
      } else {
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.alternative(@bridge.add(v_active, @bridge.value(1)), () => {
              @bridge.value(0)
            }),
          ) +
          "/" +
          @bridge.text(@bridge.get(v_matches, "length")) +
          "",
        )
      },
    ])
    |> ignore
    @bridge.missing
  })
  v_select_source_editor_match.val = @bridge.value((
    v_element : @bridge.V,
    v_direction : @bridge.V,
  ) => {
    let v_parts : @bridge.V = @bridge.invoke(v_source_editor_parts.val, [
      v_element,
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
              "searchEngine",
            ),
            @bridge.value("moonedit"),
          ),
        ),
      ) {
      @bridge.method_if(
        @bridge.call(@bridge.get(v_parts, "surface"), "querySelector", [
          @bridge.value(
            "[data-testid=\"source-find-" +
            @bridge.text(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_direction, @bridge.value(0), "<"),
                  ),
                ) {
                @bridge.value("previous")
              } else {
                @bridge.value("next")
              },
            ) +
            "\"]",
          ),
        ]),
        "click",
        [],
      )
      |> ignore
      return @bridge.missing
    }
    let v_matches : @bridge.V = @bridge.invoke(v_source_editor_matches.val, [
      v_parts,
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_matches, "length"), @bridge.value(0)),
        ),
      ) {
      @bridge.invoke(v_sync_source_editor_chrome.val, [
        @bridge.get(v_parts, "editor"),
      ])
      |> ignore
      return @bridge.missing
    }
    let v_current : @bridge.V = @bridge.get(
      @bridge.get(v_parts, "editor"),
      "selectionStart",
    )
    let mut v_match : @bridge.V = @bridge.missing
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_direction, @bridge.value(0), "<")),
      ) {
      ({
        v_match = @bridge.alternative(
          @bridge.call(
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_matches]),
                ]),
              ),
              "reverse",
              [],
            ),
            "find",
            [
              @bridge.value((v_candidate : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_candidate, "start"),
                    v_current,
                    "<",
                  ),
                )
              }),
            ],
          ),
          () => {
            @bridge.get(
              v_matches,
              @bridge.text(
                @bridge.value(
                  @bridge.number(@bridge.get(v_matches, "length")) -
                  @bridge.number(@bridge.value(1)),
                ),
              ),
            )
          },
        )
        v_match
      })
      |> ignore
    } else {
      ({
        v_match = @bridge.alternative(
          @bridge.call(v_matches, "find", [
            @bridge.value((v_candidate : @bridge.V) => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_candidate, "start"),
                  v_current,
                  ">",
                ),
              )
            }),
          ]),
          () => @bridge.get(v_matches, @bridge.text(@bridge.value(0))),
        )
        v_match
      })
      |> ignore
    }
    @bridge.call(@bridge.get(v_parts, "editor"), "focus", []) |> ignore
    @bridge.call(@bridge.get(v_parts, "editor"), "setSelectionRange", [
      @bridge.get(v_match, "start"),
      @bridge.get(v_match, "end"),
    ])
    |> ignore
    @bridge.invoke(v_sync_source_editor_chrome.val, [
      @bridge.get(v_parts, "editor"),
    ])
    |> ignore
    @bridge.missing
  })
  v_indent_source_editor_selection.val = @bridge.value((
    v_editor : @bridge.V,
    v_unindent : @bridge.V,
  ) => {
    let v_value : Ref[@bridge.V] = Ref(@bridge.missing)
    v_value.val = @bridge.get(v_editor, "value")
    let v_start : @bridge.V = @bridge.get(v_editor, "selectionStart")
    let v_end : @bridge.V = @bridge.get(v_editor, "selectionEnd")
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_unindent)), () => {
          @bridge.value(@bridge.equal(v_start, v_end))
        }),
      ) {
      @bridge.call(v_editor, "setRangeText", [
        @bridge.value("  "),
        v_start,
        v_end,
        @bridge.value("end"),
      ])
      |> ignore
      @bridge.call(v_editor, "dispatchEvent", [
        @bridge.construct(@bridge.global("Event"), [
          @bridge.value("input"),
          @bridge.object([("bubbles", @bridge.value(true))]),
        ]),
      ])
      |> ignore
      @bridge.invoke(v_sync_source_editor_chrome.val, [v_editor]) |> ignore
      return @bridge.missing
    }
    let v_line_start : @bridge.V = @bridge.add(
      @bridge.call(v_value.val, "lastIndexOf", [
        @bridge.value("\n"),
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_start) - @bridge.number(@bridge.value(1)),
          ),
        ]),
      ]),
      @bridge.value(1),
    )
    let v_next_break : @bridge.V = @bridge.call(v_value.val, "indexOf", [
      @bridge.value("\n"),
      v_end,
    ])
    let v_line_end : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_next_break, @bridge.value(0), "<")),
      ) {
      @bridge.get(v_value.val, "length")
    } else {
      v_next_break
    }
    let v_lines : @bridge.V = @bridge.call(
      @bridge.call(v_value.val, "slice", [v_line_start, v_line_end]),
      "split",
      [@bridge.value("\n")],
    )
    let v_transformed : @bridge.V = @bridge.call(
      @bridge.call(v_lines, "map", [
        @bridge.value((v_line : @bridge.V) => {
          if @bridge.truth(@bridge.value(!@bridge.truth(v_unindent))) {
            return @bridge.value("  " + @bridge.text(v_line) + "")
          }
          if @bridge.truth(
              @bridge.call(v_line, "startsWith", [@bridge.value("  ")]),
            ) {
            return @bridge.call(v_line, "slice", [@bridge.value(2)])
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.call(v_line, "startsWith", [@bridge.value("\t")]),
                () => @bridge.call(v_line, "startsWith", [@bridge.value(" ")]),
              ),
            ) {
            return @bridge.call(v_line, "slice", [@bridge.value(1)])
          }
          return v_line
        }),
      ]),
      "join",
      [@bridge.value("\n")],
    )
    @bridge.call(v_editor, "setRangeText", [
      v_transformed,
      v_line_start,
      v_line_end,
      @bridge.value("select"),
    ])
    |> ignore
    if @bridge.truth(@bridge.value(@bridge.equal(v_start, v_end))) {
      let v_removed : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.get(
            @bridge.call(v_value.val, "slice", [v_line_start, v_start]),
            "length",
          ),
        ) -
        @bridge.number(
          @bridge.get(
            @bridge.call(v_transformed, "slice", [
              @bridge.value(0),
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(v_start) - @bridge.number(v_line_start),
                ),
              ]),
            ]),
            "length",
          ),
        ),
      )
      let v_caret : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        v_line_start,
        @bridge.value(
          @bridge.number(v_start) -
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              v_removed,
            ]),
          ),
        ),
      ])
      @bridge.call(v_editor, "setSelectionRange", [v_caret, v_caret]) |> ignore
    }
    @bridge.call(v_editor, "dispatchEvent", [
      @bridge.construct(@bridge.global("Event"), [
        @bridge.value("input"),
        @bridge.object([("bubbles", @bridge.value(true))]),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_sync_source_editor_chrome.val, [v_editor]) |> ignore
    @bridge.missing
  })
  v_install_workspace_editor_interactions.val = @bridge.value(() => {
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        let v_open_source : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("Element"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_event, "target")],
            ),
          ) {
          @bridge.call(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("[data-action=\"git-open-source\"]"),
          ])
        } else {
          @bridge.null_value
        }
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_open_source],
            ),
          ) {
          @bridge.invoke(@bridge.global("requestAnimationFrame"), [
            @bridge.value(() => {
              @bridge.invoke(@bridge.global("requestAnimationFrame"), [
                @bridge.value(() => {
                  @bridge.method_if(
                    @bridge.call(@bridge.global("document"), "querySelector", [
                      @bridge.value("[data-testid=\"source-editor\"]"),
                    ]),
                    "scrollIntoView",
                    [@bridge.object([("block", @bridge.value("start"))])],
                  )
                  |> ignore
                  @bridge.missing
                }),
              ])
            }),
          ])
          |> ignore
          return @bridge.missing
        }
        let v_action : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("Element"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_event, "target")],
            ),
          ) {
          @bridge.call(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("[data-action^=\"source-find-\"]"),
          ])
        } else {
          @bridge.null_value
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                  "isPrototypeOf",
                  [v_action],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_action, "dataset"), "action"),
                @bridge.value("source-find-previous"),
              ),
            ),
          ) {
          @bridge.invoke(v_select_source_editor_match.val, [
            v_action,
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_action, "dataset"), "action"),
                @bridge.value("source-find-next"),
              ),
            ),
          ) {
          @bridge.invoke(v_select_source_editor_match.val, [
            v_action,
            @bridge.value(1),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("input"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("Element"), "prototype"),
                  "isPrototypeOf",
                  [@bridge.get(v_event, "target")],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.call(@bridge.get(v_event, "target"), "matches", [
              @bridge.value(
                "[data-testid=\"source-editor-input\"], [data-testid=\"source-find\"]",
              ),
            ]),
          ) {
          @bridge.invoke(v_sync_source_editor_chrome.val, [
            @bridge.get(v_event, "target"),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("scroll"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("Element"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(@bridge.get(v_event, "target"), "matches", [
                  @bridge.value("[data-testid=\"source-editor-input\"]"),
                ])
              },
            ),
          ) {
          @bridge.invoke(v_sync_source_editor_chrome.val, [
            @bridge.get(v_event, "target"),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("selectionchange"),
      @bridge.value(() => {
        let v_active : @bridge.V = @bridge.get(
          @bridge.global("document"),
          "activeElement",
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
                "isPrototypeOf",
                [v_active],
              ),
              () => {
                @bridge.call(v_active, "matches", [
                  @bridge.value("[data-testid=\"source-editor-input\"]"),
                ])
              },
            ),
          ) {
          @bridge.invoke(v_sync_source_editor_chrome.val, [v_active]) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("pointerdown"),
      @bridge.value((v_event : @bridge.V) => {
        let v_finish : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_handle : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("Element"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_event, "target")],
            ),
          ) {
          @bridge.call(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("[data-action=\"resize-workspace-editors\"]"),
          ])
        } else {
          @bridge.null_value
        }
        let v_body : @bridge.V = @bridge.method_if(v_handle, "closest", [
          @bridge.value(".mooncode-workspace-editors-body"),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                    "isPrototypeOf",
                    [v_handle],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                      "isPrototypeOf",
                      [v_body],
                    ),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_event, "preventDefault", []) |> ignore
        let v_bounds : @bridge.V = @bridge.invoke(
          v_workspace_editor_split_bounds.val,
          [v_body],
        )
        let v_saved_cursor : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(@bridge.global("document"), "body"), "style"),
          "cursor",
        )
        let v_saved_user_select : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(@bridge.global("document"), "body"), "style"),
          "userSelect",
        )
        @bridge.put(
          @bridge.get(@bridge.get(@bridge.global("document"), "body"), "style"),
          "cursor",
          @bridge.value("ew-resize"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(@bridge.global("document"), "body"), "style"),
          "userSelect",
          @bridge.value("none"),
        )
        |> ignore
        @bridge.call(@bridge.get(v_handle, "classList"), "add", [
          @bridge.value("is-dragging"),
        ])
        |> ignore
        let v_move : @bridge.V = @bridge.value((v_move_event : @bridge.V) => {
          @bridge.invoke(v_set_workspace_editor_split.val, [
            v_body,
            @bridge.value(
              @bridge.number(@bridge.get(v_move_event, "clientX")) -
              @bridge.number(@bridge.get(@bridge.get(v_bounds, "rect"), "left")),
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.missing
        })
        v_finish.val = @bridge.value(() => {
          @bridge.call(@bridge.global("window"), "removeEventListener", [
            @bridge.value("pointermove"),
            v_move,
          ])
          |> ignore
          @bridge.call(@bridge.global("window"), "removeEventListener", [
            @bridge.value("pointerup"),
            v_finish.val,
          ])
          |> ignore
          @bridge.call(@bridge.global("window"), "removeEventListener", [
            @bridge.value("pointercancel"),
            v_finish.val,
          ])
          |> ignore
          @bridge.put(
            @bridge.get(
              @bridge.get(@bridge.global("document"), "body"),
              "style",
            ),
            "cursor",
            v_saved_cursor,
          )
          |> ignore
          @bridge.put(
            @bridge.get(
              @bridge.get(@bridge.global("document"), "body"),
              "style",
            ),
            "userSelect",
            v_saved_user_select,
          )
          |> ignore
          @bridge.call(@bridge.get(v_handle, "classList"), "remove", [
            @bridge.value("is-dragging"),
          ])
          |> ignore
          @bridge.call(v_handle, "focus", []) |> ignore
          @bridge.missing
        })
        @bridge.call(@bridge.global("window"), "addEventListener", [
          @bridge.value("pointermove"),
          v_move,
        ])
        |> ignore
        @bridge.call(@bridge.global("window"), "addEventListener", [
          @bridge.value("pointerup"),
          v_finish.val,
          @bridge.object([("once", @bridge.value(true))]),
        ])
        |> ignore
        @bridge.call(@bridge.global("window"), "addEventListener", [
          @bridge.value("pointercancel"),
          v_finish.val,
          @bridge.object([("once", @bridge.value(true))]),
        ])
        |> ignore
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_editor : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_handle : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("Element"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_event, "target")],
            ),
          ) {
          @bridge.call(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("[data-action=\"resize-workspace-editors\"]"),
          ])
        } else {
          @bridge.null_value
        }
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_handle],
            ),
          ) {
          let v_body : @bridge.V = @bridge.call(v_handle, "closest", [
            @bridge.value(".mooncode-workspace-editors-body"),
          ])
          let v_source : @bridge.V = @bridge.method_if(
            v_body,
            "querySelector",
            [@bridge.value(".source-editor")],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                      "isPrototypeOf",
                      [v_body],
                    ),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                        "isPrototypeOf",
                        [v_source],
                      ),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          let v_current : @bridge.V = @bridge.get(
            @bridge.call(v_source, "getBoundingClientRect", []),
            "width",
          )
          let v_direction : @bridge.V = if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("ArrowLeft"),
                ),
              ),
            ) {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("ArrowRight"),
                ),
              ),
            ) {
            @bridge.value(1)
          } else {
            @bridge.value(0)
          }
          if @bridge.truth(
              @bridge.value(!@bridge.equal(v_direction, @bridge.value(0))),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.invoke(v_set_workspace_editor_split.val, [
              v_body,
              @bridge.add(
                v_current,
                @bridge.value(
                  @bridge.number(v_direction) *
                  @bridge.number(
                    if @bridge.truth(@bridge.get(v_event, "shiftKey")) {
                      @bridge.value(64)
                    } else {
                      @bridge.value(24)
                    },
                  ),
                ),
              ),
              @bridge.value(true),
            ])
            |> ignore
          }
          return @bridge.missing
        }
        v_target.val = @bridge.get(v_event, "target")
        let v_parts : @bridge.V = @bridge.invoke(v_source_editor_parts.val, [
          v_target.val,
        ])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [v_target.val],
              ),
              () => {
                @bridge.call(v_target.val, "matches", [
                  @bridge.value("[data-testid=\"source-find\"]"),
                ])
              },
            ),
          ) {
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Enter"),
                ),
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.invoke(v_select_source_editor_match.val, [
              v_target.val,
              if @bridge.truth(@bridge.get(v_event, "shiftKey")) {
                @bridge.value(-@bridge.number(@bridge.value(1)))
              } else {
                @bridge.value(1)
              },
            ])
            |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Escape"),
                ),
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            let v_disclosure : @bridge.V = @bridge.call(
              @bridge.get(v_parts, "find"),
              "closest",
              [@bridge.value(".source-find-disclosure")],
            )
            if @bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLDetailsElement"), "prototype"),
                  "isPrototypeOf",
                  [v_disclosure],
                ),
              ) {
              @bridge.put(v_disclosure, "open", @bridge.value(false)) |> ignore
            }
            @bridge.call(@bridge.get(v_parts, "editor"), "focus", []) |> ignore
          }
          return @bridge.missing
        }
        v_editor.val = v_target.val
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(
                      @bridge.global("HTMLTextAreaElement"),
                      "prototype",
                    ),
                    "isPrototypeOf",
                    [v_editor.val],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_editor.val, "matches", [
                      @bridge.value("[data-testid=\"source-editor-input\"]"),
                    ]),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("Tab")),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_editor.val, "disabled")),
                )
              },
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_indent_source_editor_selection.val, [
            v_editor.val,
            @bridge.get(v_event, "shiftKey"),
          ])
          |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.alternative(@bridge.get(v_event, "metaKey"), () => {
                @bridge.get(v_event, "ctrlKey")
              }),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(@bridge.get(v_event, "key"), "toLowerCase", []),
                    @bridge.value("f"),
                  ),
                )
              },
            ),
          ) {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                  "isPrototypeOf",
                  [@bridge.get(v_parts, "find")],
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(@bridge.get(v_parts, "find"), "disabled"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            let v_disclosure : @bridge.V = @bridge.call(
              @bridge.get(v_parts, "find"),
              "closest",
              [@bridge.value(".source-find-disclosure")],
            )
            if @bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLDetailsElement"), "prototype"),
                  "isPrototypeOf",
                  [v_disclosure],
                ),
              ) {
              @bridge.put(v_disclosure, "open", @bridge.value(true)) |> ignore
            }
            @bridge.call(@bridge.get(v_parts, "find"), "focus", []) |> ignore
            @bridge.call(@bridge.get(v_parts, "find"), "select", []) |> ignore
          }
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.alternative(@bridge.get(v_event, "metaKey"), () => {
                @bridge.get(v_event, "ctrlKey")
              }),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(@bridge.get(v_event, "key"), "toLowerCase", []),
                    @bridge.value("g"),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_select_source_editor_match.val, [
            v_editor.val,
            if @bridge.truth(@bridge.get(v_event, "shiftKey")) {
              @bridge.value(-@bridge.number(@bridge.value(1)))
            } else {
              @bridge.value(1)
            },
          ])
          |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.alternative(@bridge.get(v_event, "metaKey"), () => {
                @bridge.get(v_event, "ctrlKey")
              }),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(@bridge.get(v_event, "key"), "toLowerCase", []),
                    @bridge.value("s"),
                  ),
                )
              },
            ),
          ) {
          let v_save : @bridge.V = @bridge.method_if(
            @bridge.call(v_editor.val, "closest", [
              @bridge.value(".source-editor"),
            ]),
            "querySelector",
            [@bridge.value("[data-testid=\"source-save\"]")],
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLButtonElement"), "prototype"),
                  "isPrototypeOf",
                  [v_save],
                ),
                () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_save, "disabled")))
                },
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(v_save, "click", []) |> ignore
          }
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
                      "searchEngine",
                    ),
                    @bridge.value("moonedit"),
                  ),
                ),
                () => {
                  @bridge.alternative(@bridge.get(v_event, "metaKey"), () => {
                    @bridge.get(v_event, "ctrlKey")
                  })
                },
              ),
              () => {
                @bridge.call(
                  @bridge.list([@bridge.value("z"), @bridge.value("y")]),
                  "includes",
                  [@bridge.call(@bridge.get(v_event, "key"), "toLowerCase", [])],
                )
              },
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          let v_redo : @bridge.V = @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.call(@bridge.get(v_event, "key"), "toLowerCase", []),
                @bridge.value("y"),
              ),
            ),
            () => @bridge.get(v_event, "shiftKey"),
          )
          @bridge.method_if(
            @bridge.call(@bridge.get(v_parts, "surface"), "querySelector", [
              @bridge.value(
                "[data-testid=\"source-" +
                @bridge.text(
                  if @bridge.truth(v_redo) {
                    @bridge.value("redo")
                  } else {
                    @bridge.value("undo")
                  },
                ) +
                "\"]",
              ),
            ]),
            "click",
            [],
          )
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.missing
  })
  v_load_source_editor_runtime.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.alternative(v_source_editor_runtime_loading.val, () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("[data-testid=\"source-editor-input\"]"),
              ]),
            ),
          )
        }),
      ) {
      return @bridge.missing
    }
    ({
      v_source_editor_runtime_loading.val = @bridge.value(true)
      v_source_editor_runtime_loading.val
    })
    |> ignore
    ({
      @bridge.call(
        @bridge.call(
          @bridge.invoke(
            @bridge.get(bindings, "load:./source-editor-runtime.js"),
            [],
          ),
          "then",
          [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.call(v_module, "installSourceEditorRuntime", [
                @bridge.value((v_paint : @bridge.V) => {
                  @bridge.invoke(
                    @bridge.get(bindings, "requestWorkspaceFrame"),
                    [@bridge.global("window"), v_paint],
                  )
                }),
              ])
              |> ignore
              @bridge.missing
            }),
          ],
        ),
        "catch",
        [
          @bridge.value((v_error : @bridge.V) => {
            ({
              v_source_editor_runtime_loading.val = @bridge.value(false)
              v_source_editor_runtime_loading.val
            })
            |> ignore
            @bridge.call(@bridge.global("console"), "error", [
              @bridge.value("Source editor assistance failed to load"),
              v_error,
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    @bridge.missing
  })
  v_load_moon_code_markdown_runtime.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.alternative(v_mooncode_markdown_runtime_loading.val, () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("[data-testid=\"mooncode-markdown-source\"]"),
              ]),
            ),
          )
        }),
      ) {
      return @bridge.missing
    }
    ({
      v_mooncode_markdown_runtime_loading.val = @bridge.value(true)
      v_mooncode_markdown_runtime_loading.val
    })
    |> ignore
    ({
      @bridge.call(
        @bridge.call(
          @bridge.invoke(
            @bridge.get(bindings, "load:./mooncode-markdown-runtime.js"),
            [],
          ),
          "then",
          [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.call(v_module, "installMoonCodeMarkdownRuntime", [])
              |> ignore
              @bridge.missing
            }),
          ],
        ),
        "catch",
        [
          @bridge.value((v_error : @bridge.V) => {
            ({
              v_mooncode_markdown_runtime_loading.val = @bridge.value(false)
              v_mooncode_markdown_runtime_loading.val
            })
            |> ignore
            @bridge.call(@bridge.global("console"), "error", [
              @bridge.value("MoonCode Markdown route runtime failed to load"),
              v_error,
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    @bridge.missing
  })
  v_load_wiki_docx_runtime.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.alternative(v_wiki_docx_runtime_loading.val, () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("[data-testid=\"wiki-docx-document\"]"),
              ]),
            ),
          )
        }),
      ) {
      return @bridge.missing
    }
    ({
      v_wiki_docx_runtime_loading.val = @bridge.value(true)
      v_wiki_docx_runtime_loading.val
    })
    |> ignore
    ({
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "load:./wiki-docx-runtime.js"), []),
          "then",
          [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.call(v_module, "installWikiDocxRuntime", [])
            }),
          ],
        ),
        "catch",
        [
          @bridge.value((v_error : @bridge.V) => {
            ({
              v_wiki_docx_runtime_loading.val = @bridge.value(false)
              v_wiki_docx_runtime_loading.val
            })
            |> ignore
            @bridge.call(@bridge.global("console"), "error", [
              @bridge.value("Document editor failed to load"),
              v_error,
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    @bridge.missing
  })
  v_load_wiki_pptx_runtime.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.alternative(v_wiki_pptx_runtime_loading.val, () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("[data-testid=\"office-pptx-preview\"]"),
              ]),
            ),
          )
        }),
      ) {
      return @bridge.missing
    }
    ({
      v_wiki_pptx_runtime_loading.val = @bridge.value(true)
      v_wiki_pptx_runtime_loading.val
    })
    |> ignore
    ({
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "load:./wiki-pptx-runtime.js"), []),
          "then",
          [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.call(v_module, "installWikiPptxRuntime", [])
            }),
          ],
        ),
        "catch",
        [
          @bridge.value((v_error : @bridge.V) => {
            ({
              v_wiki_pptx_runtime_loading.val = @bridge.value(false)
              v_wiki_pptx_runtime_loading.val
            })
            |> ignore
            @bridge.call(@bridge.global("console"), "error", [
              @bridge.value("Presentation editor failed to load"),
              v_error,
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    @bridge.missing
  })
  v_mooncode_scroll_distance.val = @bridge.value((v_list : @bridge.V) => {
    return @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.get(v_list, "scrollHeight")) -
          @bridge.number(@bridge.get(v_list, "scrollTop")),
        ),
      ) -
      @bridge.number(@bridge.get(v_list, "clientHeight")),
    )
  })
  v_mooncode_scroll_transcript_to_bottom.val = @bridge.value(() => {
    @bridge.invoke(@bridge.global("cancelAnimationFrame"), [
      v_mooncode_scroll_frame.val,
    ])
    |> ignore
    ({
      v_mooncode_scroll_frame.val = @bridge.invoke(
        @bridge.global("requestAnimationFrame"),
        [
          @bridge.value(() => {
            let v_list : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value(".mooncode-transcript-list")],
            )
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_list)), () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_list, "dataset"),
                        "mdScrollBound",
                      ),
                      @bridge.value("true"),
                    ),
                  )
                }),
              ) {
              return @bridge.missing
            }
            let v_surface : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"mooncode-center\"]")],
            )
            let v_scope : @bridge.V = @bridge.call(
              @bridge.global("JSON"),
              "stringify",
              [
                @bridge.list([
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.get(v_surface, "dataset"),
                      "workspaceId",
                    ),
                    () => @bridge.value(""),
                  ),
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_surface, "dataset"), "sessionId"),
                    () => @bridge.value(""),
                  ),
                ]),
              ],
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(v_scope, v_mooncode_transcript_scope.val),
                ),
              ) {
              ({
                v_mooncode_transcript_scope.val = v_scope
                v_mooncode_transcript_scope.val
              })
              |> ignore
              ({
                v_mooncode_transcript_key.val = @bridge.value("")
                v_mooncode_transcript_key.val
              })
              |> ignore
              ({
                v_mooncode_stick_to_bottom.val = @bridge.value(true)
                v_mooncode_stick_to_bottom.val
              })
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(!@bridge.equal(v_list, v_mooncode_transcript.val)),
              ) {
              ({
                v_mooncode_transcript.val = v_list
                v_mooncode_transcript.val
              })
              |> ignore
              ({
                v_mooncode_transcript_key.val = @bridge.value("")
                v_mooncode_transcript_key.val
              })
              |> ignore
              ({
                v_mooncode_stick_to_bottom.val = @bridge.value(true)
                v_mooncode_stick_to_bottom.val
              })
              |> ignore
            }
            if @bridge.truth(v_mooncode_stick_to_bottom.val) {
              @bridge.put(
                v_list,
                "scrollTop",
                @bridge.get(v_list, "scrollHeight"),
              )
              |> ignore
            }
            @bridge.missing
          }),
        ],
      )
      v_mooncode_scroll_frame.val
    })
    |> ignore
    @bridge.missing
  })
  @bridge.invoke(v_install_moon_desk_shell_startup.val, []) |> ignore
  v_workspace_editor_split_ratio.val = @bridge.null_value
  @bridge.invoke(v_install_workspace_editor_interactions.val, []) |> ignore
  v_source_editor_runtime_loading.val = @bridge.value(false)
  @bridge.call(
    @bridge.construct(@bridge.global("MutationObserver"), [
      @observers.outside_transcript(v_load_source_editor_runtime.val),
    ]),
    "observe",
    [
      @bridge.alternative(
        @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("app"),
        ]),
        () => @bridge.get(@bridge.global("document"), "body"),
      ),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
      ]),
    ],
  )
  |> ignore
  @bridge.invoke(v_load_source_editor_runtime.val, []) |> ignore
  v_mooncode_markdown_runtime_loading.val = @bridge.value(false)
  @bridge.call(
    @bridge.construct(@bridge.global("MutationObserver"), [
      v_load_moon_code_markdown_runtime.val,
    ]),
    "observe",
    [
      @bridge.alternative(
        @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("app"),
        ]),
        () => @bridge.get(@bridge.global("document"), "body"),
      ),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
      ]),
    ],
  )
  |> ignore
  @bridge.invoke(v_load_moon_code_markdown_runtime.val, []) |> ignore
  v_wiki_docx_runtime_loading.val = @bridge.value(false)
  @bridge.call(
    @bridge.construct(@bridge.global("MutationObserver"), [
      @observers.outside_transcript(v_load_wiki_docx_runtime.val),
    ]),
    "observe",
    [
      @bridge.alternative(
        @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("app"),
        ]),
        () => @bridge.get(@bridge.global("document"), "body"),
      ),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
      ]),
    ],
  )
  |> ignore
  @bridge.invoke(v_load_wiki_docx_runtime.val, []) |> ignore
  v_wiki_pptx_runtime_loading.val = @bridge.value(false)
  @bridge.call(
    @bridge.construct(@bridge.global("MutationObserver"), [
      @observers.outside_transcript(v_load_wiki_pptx_runtime.val),
    ]),
    "observe",
    [
      @bridge.alternative(
        @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("app"),
        ]),
        () => @bridge.get(@bridge.global("document"), "body"),
      ),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
      ]),
    ],
  )
  |> ignore
  @bridge.invoke(v_load_wiki_pptx_runtime.val, []) |> ignore
  v_mooncode_transcript.val = @bridge.null_value
  v_mooncode_transcript_key.val = @bridge.value("")
  v_mooncode_transcript_scope.val = @bridge.value("")
  v_mooncode_stick_to_bottom.val = @bridge.value(true)
  v_mooncode_scroll_frame.val = @bridge.value(0)
  let v_app : @bridge.V = @bridge.call(
    @bridge.global("document"),
    "getElementById",
    [@bridge.value("app")],
  )
  @bridge.call(
    @bridge.construct(@bridge.global("MutationObserver"), [
      v_mooncode_scroll_transcript_to_bottom.val,
    ]),
    "observe",
    [
      @bridge.alternative(v_app, () => {
        @bridge.get(@bridge.global("document"), "body")
      }),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
      ]),
    ],
  )
  |> ignore
  @bridge.invoke(v_mooncode_scroll_transcript_to_bottom.val, []) |> ignore
  @bridge.call(
    @bridge.construct(@bridge.global("MutationObserver"), [
      @observers.outside_transcript(v_sync_workspace_editor_splitter.val),
    ]),
    "observe",
    [
      @bridge.alternative(v_app, () => {
        @bridge.get(@bridge.global("document"), "body")
      }),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        ("attributeFilter", @bridge.list([@bridge.value("data-coding-focus")])),
      ]),
    ],
  )
  |> ignore
  @bridge.call(@bridge.global("window"), "addEventListener", [
    @bridge.value("resize"),
    v_sync_workspace_editor_splitter.val,
    @bridge.object([("passive", @bridge.value(true))]),
  ])
  |> ignore
  @bridge.invoke(v_sync_workspace_editor_splitter.val, []) |> ignore
  @bridge.call(
    @bridge.construct(@bridge.global("MutationObserver"), [
      @bridge.value((records : @bridge.V) => {
        if @observers.transcript_only(records) {
          return @bridge.missing
        }
        for
          item_24161 in @bridge.entries(
            @bridge.call(@bridge.global("document"), "querySelectorAll", [
              @bridge.value("[data-testid=\"source-editor-input\"]"),
            ]),
          ) {
          let v_editor : @bridge.V = item_24161
          @bridge.invoke(v_sync_source_editor_chrome.val, [v_editor]) |> ignore
        }
        @bridge.missing
      }),
    ]),
    "observe",
    [
      @bridge.alternative(v_app, () => {
        @bridge.get(@bridge.global("document"), "body")
      }),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
      ]),
    ],
  )
  |> ignore
  for
    item_24363 in @bridge.entries(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-testid=\"source-editor-input\"]"),
      ]),
    ) {
    let v_editor : @bridge.V = item_24363
    @bridge.invoke(v_sync_source_editor_chrome.val, [v_editor]) |> ignore
  }
  @bridge.object([])
}
