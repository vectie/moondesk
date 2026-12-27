///|
/// ui/rabbita-desk/code-workbench-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prompt_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prompt_sizes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_selection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_history_cursor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scheduled : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending_navigation_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending_task_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_announcement_timer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__v_i_e_w_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_initial_workbench_layout : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_file_entry_layout : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_navigation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_navigate_tab_list : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_panel_tabs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_context_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_normalize_code_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compose_code_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_add_context_to_list : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_root : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_identity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_layout_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_file_layout_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_layout : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_stored : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_stored : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prompt_input : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resize_prompt : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_write_prompt : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_announce : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_contexts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_add_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_capture_selection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_selection_actions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_schedule_enhance : Ref[@bridge.V] = Ref(@bridge.missing)
  // when there is enough room to keep both columns useful.
  v_initial_workbench_layout.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_stored : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.object([]))
    return @bridge.object([
      (
        "view",
        if @bridge.truth(
            @bridge.call(v__v_i_e_w_s.val, "includes", [
              @bridge.get(v_stored, "view"),
            ]),
          ) {
          @bridge.get(v_stored, "view")
        } else {
          @bridge.value("source")
        },
      ),
      (
        "focus",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_stored, "focus"),
                @bridge.value("split"),
              ),
            ),
          ) {
          @bridge.value("split")
        } else {
          @bridge.value("chat")
        },
      ),
    ])
  })
  v_file_entry_layout.val = @bridge.value((
    v_path : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_977 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_session : @bridge.V = @bridge.defaulted(
      @bridge.get(group_977, "session"),
      () => @bridge.value(""),
    )
    let v_draft : @bridge.V = @bridge.defaulted(
      @bridge.get(group_977, "draft"),
      () => @bridge.value(""),
    )
    let v_stored : @bridge.V = @bridge.defaulted(
      @bridge.get(group_977, "stored"),
      () => @bridge.object([]),
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_path))) {
      return @bridge.invoke(v_initial_workbench_layout.val, [v_stored])
    }
    return @bridge.object([
      ("view", @bridge.value("source")),
      (
        "focus",
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(v_session, () => {
                @bridge.call(v_draft, "trim", [])
              }),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_stored, "focus"),
                    @bridge.value("split"),
                  ),
                )
              },
            ),
          ) {
          @bridge.value("split")
        } else {
          @bridge.value("file")
        },
      ),
    ])
  })
  v_sync_navigation.val = @bridge.value((v_surface : @bridge.V) => {
    let v_shell : @bridge.V = @bridge.call(v_surface, "closest", [
      @bridge.value(".code-main"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_shell))) {
      return @bridge.missing
    }
    let v_stored : @bridge.V = @bridge.invoke(v_read_stored.val, [
      @bridge.value("moondesk.code-navigation"),
      @bridge.null_value,
    ])
    let v_open : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.equal(v_stored, @bridge.null_value)),
      ) {
      @bridge.get(
        @bridge.call(@bridge.environment(bindings, "window"), "matchMedia", [
          @bridge.value("(min-width: 1100px)"),
        ]),
        "matches",
      )
    } else {
      @bridge.value(@bridge.equal(v_stored, @bridge.value(true)))
    }
    @bridge.put(
      @bridge.get(v_shell, "dataset"),
      "navigation",
      if @bridge.truth(v_open) {
        @bridge.value("open")
      } else {
        @bridge.value("closed")
      },
    )
    |> ignore
    let v_rail : @bridge.V = @bridge.call(v_shell, "querySelector", [
      @bridge.value(".mooncode-rail"),
    ])
    if @bridge.truth(v_rail) {
      @bridge.put(v_rail, "id", @bridge.value("code-chat-navigation")) |> ignore
    }
    @bridge.method_if(
      @bridge.call(v_surface, "querySelector", [
        @bridge.value("[data-workbench-action=\"navigation\"]"),
      ]),
      "setAttribute",
      [
        @bridge.value("aria-expanded"),
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_open]),
      ],
    )
    |> ignore
    @bridge.missing
  })
  // Workbench and file tabs share this behavior without intercepting editor keys.
  v_navigate_tab_list.val = @bridge.value((
    v_event : @bridge.V,
    v_tabs : @bridge.V,
    v_activate : @bridge.V,
  ) => {
    let v_tab : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_event, "altKey"), () => {
                @bridge.get(v_event, "ctrlKey")
              }),
              () => @bridge.get(v_event, "metaKey"),
            ),
            () => @bridge.get(v_event, "shiftKey"),
          ),
          () => @bridge.get(v_event, "isComposing"),
        ),
      ) {
      return @bridge.value(false)
    }
    let v_enabled : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.environment(bindings, "Array"), "from", [v_tabs]),
        ]),
      ),
      "filter",
      [
        @bridge.value((v_tab : @bridge.V) => {
          @bridge.value(!@bridge.truth(@bridge.get(v_tab, "disabled")))
        }),
      ],
    )
    let v_current : @bridge.V = @bridge.call(v_enabled, "indexOf", [
      @bridge.get(v_event, "target"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.compare(v_current, @bridge.value(0), "<")),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_enabled, "length"))),
        ),
      ) {
      return @bridge.value(false)
    }
    let mut v_next : @bridge.V = @bridge.missing
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_event, "key"),
            @bridge.value("ArrowRight"),
          ),
        ),
      ) {
      ({
        v_next = @bridge.value(
          @bridge.number(@bridge.add(v_current, @bridge.value(1))) %
          @bridge.number(@bridge.get(v_enabled, "length")),
        )
        v_next
      })
      |> ignore
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("ArrowLeft")),
        ),
      ) {
      ({
        v_next = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.add(v_current, @bridge.get(v_enabled, "length")),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ) %
          @bridge.number(@bridge.get(v_enabled, "length")),
        )
        v_next
      })
      |> ignore
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("Home")),
        ),
      ) {
      ({
        v_next = @bridge.value(0)
        v_next
      })
      |> ignore
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("End")),
        ),
      ) {
      ({
        v_next = @bridge.value(
          @bridge.number(@bridge.get(v_enabled, "length")) -
          @bridge.number(@bridge.value(1)),
        )
        v_next
      })
      |> ignore
    } else {
      return @bridge.value(false)
    }
    @bridge.call(v_event, "preventDefault", []) |> ignore
    v_tab.val = @bridge.get(v_enabled, @bridge.text(v_next))
    @bridge.invoke(v_activate, [v_tab.val]) |> ignore
    @bridge.call(v_tab.val, "focus", [
      @bridge.object([("preventScroll", @bridge.value(true))]),
    ])
    |> ignore
    @bridge.method_if(v_tab.val, "scrollIntoView", [
      @bridge.object([
        ("block", @bridge.value("nearest")),
        ("inline", @bridge.value("nearest")),
      ]),
    ])
    |> ignore
    return @bridge.value(true)
  })
  v_sync_panel_tabs.val = @bridge.value((v_surface : @bridge.V) => {
    let v_view : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_surface, "dataset"), "workbenchView"),
      () => @bridge.value("source"),
    )
    let v_panel_open : @bridge.V = @bridge.value(
      !@bridge.equal(
        @bridge.get(@bridge.get(v_surface, "dataset"), "workbenchFocus"),
        @bridge.value("chat"),
      ),
    )
    @bridge.method_if(
      @bridge.call(v_surface, "querySelector", [
        @bridge.value("[data-workbench-action=\"chat\"]"),
      ]),
      "setAttribute",
      [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_surface, "dataset"), "workbenchFocus"),
              @bridge.value("file"),
            ),
          ),
        ]),
      ],
    )
    |> ignore
    for
      item_2969 in @bridge.entries(
        @bridge.call(v_surface, "querySelectorAll", [
          @bridge.value("button[data-workbench-view]"),
        ]),
      ) {
      let v_tab : @bridge.V = item_2969
      @bridge.put(v_tab, "disabled", @bridge.value(false)) |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(v_tab, "getAttribute", [
                @bridge.value("aria-disabled"),
              ]),
              @bridge.value("false"),
            ),
          ),
        ) {
        @bridge.call(v_tab, "setAttribute", [
          @bridge.value("aria-disabled"),
          @bridge.value("false"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_tab, "dataset"), "panelClickInstalled"),
            ),
          ),
        ) {
        @bridge.put(
          @bridge.get(v_tab, "dataset"),
          "panelClickInstalled",
          @bridge.value("true"),
        )
        |> ignore
        @bridge.call(v_tab, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_set_view.val, [
              v_surface,
              @bridge.get(@bridge.get(v_tab, "dataset"), "workbenchView"),
            ])
            |> ignore
            @bridge.method_if(v_tab, "scrollIntoView", [
              @bridge.object([
                ("block", @bridge.value("nearest")),
                ("inline", @bridge.value("nearest")),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
      }
      let v_active : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.get(@bridge.get(v_tab, "dataset"), "workbenchView"),
          v_view,
        ),
      )
      @bridge.call(v_tab, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("button"),
      ])
      |> ignore
      @bridge.call(v_tab, "removeAttribute", [@bridge.value("aria-selected")])
      |> ignore
      @bridge.call(v_tab, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.and_then(v_panel_open, () => v_active),
        ]),
      ])
      |> ignore
      @bridge.call(v_tab, "setAttribute", [
        @bridge.value("aria-expanded"),
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.and_then(v_panel_open, () => v_active),
        ]),
      ])
      |> ignore
      @bridge.put(v_tab, "tabIndex", @bridge.value(0)) |> ignore
    }
    @bridge.method_if(
      @bridge.call(v_surface, "querySelector", [
        @bridge.value(".code-workbench-tabs"),
      ]),
      "setAttribute",
      [@bridge.value("role"), @bridge.value("group")],
    )
    |> ignore
    let v_selection_control : @bridge.V = @bridge.call(
      v_surface,
      "querySelector",
      [@bridge.value("[data-workbench-action=\"selection\"]")],
    )
    if @bridge.truth(v_selection_control) {
      @bridge.put(
        v_selection_control,
        "disabled",
        @bridge.value(
          !@bridge.truth(
            @bridge.method_if(
              @bridge.get(v_last_selection.val, "text"),
              "trim",
              [],
            ),
          ),
        ),
      )
      |> ignore
    }
    let v_panel : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value(".code-workbench-work"),
    ])
    if @bridge.truth(v_panel) {
      @bridge.put(v_panel, "id", @bridge.value("code-workbench-panel"))
      |> ignore
      @bridge.call(v_panel, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("region"),
      ])
      |> ignore
      @bridge.call(v_panel, "setAttribute", [
        @bridge.value("aria-labelledby"),
        @bridge.value("code-workbench-tab-" + @bridge.text(v_view) + ""),
      ])
      |> ignore
      @bridge.put(v_panel, "tabIndex", @bridge.value(0)) |> ignore
    }
    let v_file_tabs : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.call(v_surface, "querySelectorAll", [
            @bridge.value(".source-editor-tab-select"),
          ]),
        ]),
      ]),
    )
    for item_4471 in @bridge.entries(v_file_tabs) {
      let v_tab : @bridge.V = item_4471
      @bridge.put(
        v_tab,
        "id",
        @bridge.value(
          "source-buffer-" +
          @bridge.text(
            @bridge.invoke(
              @bridge.environment(bindings, "encodeURIComponent"),
              [
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_tab, "dataset"), "testid"),
                  () => @bridge.value(""),
                ),
              ],
            ),
          ) +
          "",
        ),
      )
      |> ignore
      @bridge.put(
        v_tab,
        "tabIndex",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.call(v_tab, "getAttribute", [
                  @bridge.value("aria-selected"),
                ]),
                @bridge.value("true"),
              ),
            ),
          ) {
          @bridge.value(0)
        } else {
          @bridge.value(-@bridge.number(@bridge.value(1)))
        },
      )
      |> ignore
    }
    let v_active_file : @bridge.V = @bridge.call(v_file_tabs, "find", [
      @bridge.value((v_tab : @bridge.V) => {
        @bridge.value(
          @bridge.equal(
            @bridge.call(v_tab, "getAttribute", [@bridge.value("aria-selected")]),
            @bridge.value("true"),
          ),
        )
      }),
    ])
    let v_source_panel : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value(".source-editor-workbench"),
    ])
    if @bridge.truth(@bridge.and_then(v_source_panel, () => v_active_file)) {
      @bridge.put(v_source_panel, "id", @bridge.value("source-buffer-panel"))
      |> ignore
      @bridge.call(v_source_panel, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("tabpanel"),
      ])
      |> ignore
      @bridge.call(v_source_panel, "setAttribute", [
        @bridge.value("aria-labelledby"),
        @bridge.get(v_active_file, "id"),
      ])
      |> ignore
    } else if @bridge.truth(v_source_panel) {
      @bridge.call(v_source_panel, "removeAttribute", [@bridge.value("role")])
      |> ignore
      @bridge.call(v_source_panel, "removeAttribute", [
        @bridge.value("aria-labelledby"),
      ])
      |> ignore
    }
    let v_file_list : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value(".source-editor-tabs"),
    ])
    if @bridge.truth(
        @bridge.and_then(@bridge.and_then(v_file_list, () => v_active_file), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_file_list, "dataset"), "activeTab"),
              @bridge.get(v_active_file, "id"),
            ),
          )
        }),
      ) {
      @bridge.put(
        @bridge.get(v_file_list, "dataset"),
        "activeTab",
        @bridge.get(v_active_file, "id"),
      )
      |> ignore
      @bridge.method_if(v_active_file, "scrollIntoView", [
        @bridge.object([
          ("block", @bridge.value("nearest")),
          ("inline", @bridge.value("nearest")),
        ]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_context_key.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_workspace : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("")
    })
    let v_session : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
    return @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
      @bridge.list([
        v_workspace,
        @bridge.alternative(v_session, () => @bridge.value("draft")),
      ]),
    ])
  })
  v_normalize_code_context.val = @bridge.value((v_value : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_value)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(@bridge.get(v_value, "text"))),
                @bridge.value("string"),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_value, "text"), "trim", []),
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    return @bridge.object([
      (
        "kind",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(@bridge.get(v_value, "kind"), () => {
            @bridge.value("selection")
          }),
        ]),
      ),
      (
        "label",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_value, "label"), () => {
              @bridge.get(v_value, "path")
            }),
            () => @bridge.value("Selected text"),
          ),
        ]),
      ),
      ("text", @bridge.get(v_value, "text")),
      (
        "path",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(@bridge.get(v_value, "path"), () => {
            @bridge.value("")
          }),
        ]),
      ),
      (
        "line",
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.environment(bindings, "Number"),
                "isInteger",
                [@bridge.get(v_value, "line")],
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_value, "line"),
                    @bridge.value(0),
                    ">",
                  ),
                )
              },
            ),
          ) {
          @bridge.get(v_value, "line")
        } else {
          @bridge.null_value
        },
      ),
      (
        "workspaceId",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(@bridge.get(v_value, "workspaceId"), () => {
            @bridge.value("")
          }),
        ]),
      ),
    ])
  })
  v_compose_code_context.val = @bridge.value((
    v_prompt : @bridge.V,
    v_contexts : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_contexts, "length"))),
      ) {
      return v_prompt
    }
    let v_blocks : @bridge.V = @bridge.call(v_contexts, "map", [
      @bridge.value((v_item : @bridge.V) => {
        let v_location : @bridge.V = if @bridge.truth(
            @bridge.get(v_item, "path"),
          ) {
          @bridge.value(
            "\nSource: " +
            @bridge.text(@bridge.get(v_item, "path")) +
            "" +
            @bridge.text(
              if @bridge.truth(@bridge.get(v_item, "line")) {
                @bridge.value(
                  ":" + @bridge.text(@bridge.get(v_item, "line")) + "",
                )
              } else {
                @bridge.value("")
              },
            ) +
            "",
          )
        } else {
          @bridge.value("")
        }
        return @bridge.value(
          "### " +
          @bridge.text(@bridge.get(v_item, "label")) +
          "" +
          @bridge.text(v_location) +
          "\n" +
          @bridge.text(@bridge.get(v_item, "text")) +
          "",
        )
      }),
    ])
    return @bridge.call(
      @bridge.value(
        "" +
        @bridge.text(@bridge.call(v_prompt, "trim", [])) +
        "\n\nAttached context\n" +
        @bridge.text(@bridge.call(v_blocks, "join", [@bridge.value("\n\n")])) +
        "",
      ),
      "trim",
      [],
    )
  })
  v_add_context_to_list.val = @bridge.value((
    v_contexts : @bridge.V,
    v_value : @bridge.V,
  ) => {
    let v_item : @bridge.V = @bridge.invoke(v_normalize_code_context.val, [
      v_value,
    ])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_item)), () => {
          @bridge.call(v_contexts, "some", [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_entry, "kind"),
                      @bridge.get(v_item, "kind"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "path"),
                        @bridge.get(v_item, "path"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_entry, "text"),
                      @bridge.get(v_item, "text"),
                    ),
                  )
                },
              )
            }),
          ])
        }),
      ) {
      return v_contexts
    }
    return @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          v_contexts,
        ]),
        @bridge.list([v_item]),
      ]),
    )
  })
  v_root.val = @bridge.value(() => {
    return @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value("[data-testid=\"mooncode-center\"]")],
    )
  })
  v_identity.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_surface : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.invoke(v_root.val, [])
    })
    return @bridge.object([
      (
        "workspace",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_surface, "dataset"), "workspaceId"),
          () => @bridge.value(""),
        ),
      ),
      (
        "session",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_surface, "dataset"), "sessionId"),
          () => @bridge.value(""),
        ),
      ),
    ])
  })
  v_key.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_surface : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.invoke(v_root.val, [])
    })
    let v_current : @bridge.V = @bridge.invoke(v_identity.val, [v_surface])
    return @bridge.invoke(v_context_key.val, [
      @bridge.get(v_current, "workspace"),
      @bridge.get(v_current, "session"),
    ])
  })
  v_layout_key.val = @bridge.value((v_surface : @bridge.V) => {
    return @bridge.value(
      "moondesk.workbench." +
      @bridge.text(@bridge.invoke(v_key.val, [v_surface])) +
      "",
    )
  })
  v_file_layout_key.val = @bridge.value((v_surface : @bridge.V) => {
    return @bridge.add(
      @bridge.invoke(v_layout_key.val, [v_surface]),
      @bridge.value(".files"),
    )
  })
  v_read_layout.val = @bridge.value((v_surface : @bridge.V) => {
    return @bridge.invoke(v_read_stored.val, [
      @bridge.invoke(v_layout_key.val, [v_surface]),
      @bridge.invoke(v_read_stored.val, [
        @bridge.value(
          "moondesk.workbench." +
          @bridge.text(
            @bridge.get(
              @bridge.invoke(v_identity.val, [v_surface]),
              "workspace",
            ),
          ) +
          "",
        ),
        @bridge.object([]),
      ]),
    ])
  })
  v_read_stored.val = @bridge.value((v_name : @bridge.V, v_fallback : @bridge.V) => {
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.or_else(
            @bridge.call(@bridge.environment(bindings, "JSON"), "parse", [
              @bridge.call(
                @bridge.environment(bindings, "localStorage"),
                "getItem",
                [v_name],
              ),
            ]),
            () => v_fallback,
          ),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return v_fallback
    }
    @bridge.missing
  })
  v_save_stored.val = @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
    match
      @bridge.attempt(() => {
        @bridge.call(@bridge.environment(bindings, "localStorage"), "setItem", [
          v_name,
          @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
            v_value,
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
  v_prompt_input.val = @bridge.value(() => {
    return @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value("[data-testid=\"mooncode-input\"]")],
    )
  })
  // Native field sizing follows wraps, programmatic changes and width
  // changes without a forced layout in the input handler.
  let field_sizing = @bridge.truth(
    @bridge.method_if(@bridge.global("CSS"), "supports", [
      @bridge.value("field-sizing"),
      @bridge.value("content"),
    ]),
  )
  v_resize_prompt.val = @bridge.value((v_input : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_input))) {
      return @bridge.missing
    }
    let v_manual : @bridge.V = @bridge.alternative(
      @bridge.method_if(
        @bridge.get(
          @bridge.call(v_input, "closest", [
            @bridge.value(".mooncode-chat-surface"),
          ]),
          "style",
        ),
        "getPropertyValue",
        [@bridge.value("--code-composer-height")],
      ),
      () => @bridge.value(""),
    )
    if field_sizing || @bridge.truth(v_manual) {
      let height = if @bridge.truth(v_manual) {
        @bridge.text(v_manual) + "px"
      } else {
        ""
      }
      let style = @bridge.get(v_input, "style")
      if !@bridge.equal(@bridge.get(style, "height"), @bridge.value(height)) {
        @bridge.put(style, "height", @bridge.value(height)) |> ignore
      }
      @bridge.call(v_prompt_sizes.val, "delete", [v_input]) |> ignore
      return @bridge.missing
    }
    let v_width : @bridge.V = @bridge.get(v_input, "clientWidth")
    let v_previous : @bridge.V = @bridge.call(v_prompt_sizes.val, "get", [
      v_input,
    ])
    let value = @bridge.get(v_input, "value")
    if @bridge.equal(@bridge.get(v_previous, "value"), value) &&
      @bridge.equal(@bridge.get(v_previous, "width"), v_width) {
      return @bridge.missing
    }
    @bridge.call(v_prompt_sizes.val, "set", [
      v_input,
      @bridge.object([("value", value), ("width", v_width)]),
    ])
    |> ignore
    @bridge.put(@bridge.get(v_input, "style"), "height", @bridge.value("0px"))
    |> ignore
    @bridge.put(
      @bridge.get(v_input, "style"),
      "height",
      @bridge.value(
        "" + @bridge.text(@bridge.get(v_input, "scrollHeight")) + "px",
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_write_prompt.val = @bridge.value((v_value : @bridge.V) => {
    let v_input : @bridge.V = @bridge.invoke(v_prompt_input.val, [])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_input))) {
      return @bridge.missing
    }
    @bridge.put(v_input, "value", v_value) |> ignore
    @bridge.call(v_input, "dispatchEvent", [
      @bridge.construct(@bridge.environment(bindings, "Event"), [
        @bridge.value("input"),
        @bridge.object([("bubbles", @bridge.value(true))]),
      ]),
    ])
    |> ignore
    @bridge.call(v_input, "focus", []) |> ignore
    @bridge.call(v_input, "setSelectionRange", [
      @bridge.get(v_value, "length"),
      @bridge.get(v_value, "length"),
    ])
    |> ignore
    @bridge.missing
  })
  v_announce.val = @bridge.value((v_message : @bridge.V) => {
    let v_surface : @bridge.V = @bridge.invoke(v_root.val, [])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_surface))) {
      return @bridge.missing
    }
    let mut v_status : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value(".code-workbench-status"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_status))) {
      ({
        v_status = @bridge.call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("span")],
        )
        v_status
      })
      |> ignore
      @bridge.put(v_status, "className", @bridge.value("code-workbench-status"))
      |> ignore
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      @bridge.method_if(
        @bridge.call(v_surface, "querySelector", [
          @bridge.value(".code-workbench-toolbar"),
        ]),
        "append",
        [v_status],
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_status, "textContent"), v_message),
        ),
      ) {
      @bridge.put(v_status, "textContent", v_message) |> ignore
    }
    @bridge.invoke(@bridge.environment(bindings, "clearTimeout"), [
      v_announcement_timer.val,
    ])
    |> ignore
    ({
      v_announcement_timer.val = @bridge.invoke(
        @bridge.environment(bindings, "setTimeout"),
        [
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.and_then(@bridge.get(v_status, "isConnected"), () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_status, "textContent"),
                      v_message,
                    ),
                  )
                }),
              ) {
              @bridge.put(v_status, "textContent", @bridge.value("")) |> ignore
            }
            @bridge.missing
          }),
          @bridge.value(8000),
        ],
      )
      v_announcement_timer.val
    })
    |> ignore
    @bridge.missing
  })
  v_render_contexts.val = @bridge.value(() => {
    let v_tray : @bridge.V = @bridge.method_if(
      @bridge.invoke(v_root.val, []),
      "querySelector",
      [@bridge.value("[data-testid=\"code-context-tray\"]")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_tray))) {
      return @bridge.missing
    }
    let v_contexts : @bridge.V = @bridge.alternative(
      @bridge.call(v_drafts.val, "get", [@bridge.invoke(v_key.val, [])]),
      () => @bridge.list([]),
    )
    let v_signature : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "JSON"),
      "stringify",
      [v_contexts],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_tray, "dataset"), "signature"),
            v_signature,
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(@bridge.get(v_tray, "dataset"), "signature", v_signature)
    |> ignore
    @bridge.call(
      v_tray,
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.call(v_contexts, "map", [
            @bridge.value((v_item : @bridge.V, v_index : @bridge.V) => {
              let v_remove : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_chip : @bridge.V = @bridge.call(
                @bridge.environment(bindings, "document"),
                "createElement",
                [@bridge.value("span")],
              )
              @bridge.put(
                v_chip,
                "className",
                @bridge.value("code-context-chip"),
              )
              |> ignore
              let v_inspect : @bridge.V = @bridge.call(
                @bridge.environment(bindings, "document"),
                "createElement",
                [@bridge.value("button")],
              )
              @bridge.put(v_inspect, "type", @bridge.value("button")) |> ignore
              @bridge.put(
                v_inspect,
                "textContent",
                @bridge.get(v_item, "label"),
              )
              |> ignore
              @bridge.put(v_inspect, "title", @bridge.get(v_item, "text"))
              |> ignore
              @bridge.put(
                @bridge.get(v_inspect, "dataset"),
                "i18nScope",
                @bridge.value("content"),
              )
              |> ignore
              @bridge.call(v_inspect, "addEventListener", [
                @bridge.value("click"),
                @bridge.value(() => {
                  let mut v_preview : @bridge.V = @bridge.call(
                    v_tray,
                    "querySelector",
                    [@bridge.value(".code-context-preview")],
                  )
                  if @bridge.truth(v_preview) {
                    @bridge.call(v_preview, "remove", []) |> ignore
                    return @bridge.missing
                  }
                  ({
                    v_preview = @bridge.call(
                      @bridge.environment(bindings, "document"),
                      "createElement",
                      [@bridge.value("pre")],
                    )
                    v_preview
                  })
                  |> ignore
                  @bridge.put(
                    v_preview,
                    "className",
                    @bridge.value("code-context-preview"),
                  )
                  |> ignore
                  @bridge.put(
                    v_preview,
                    "textContent",
                    @bridge.get(v_item, "text"),
                  )
                  |> ignore
                  @bridge.call(v_tray, "append", [v_preview]) |> ignore
                  @bridge.missing
                }),
              ])
              |> ignore
              v_remove.val = @bridge.call(
                @bridge.environment(bindings, "document"),
                "createElement",
                [@bridge.value("button")],
              )
              @bridge.put(v_remove.val, "type", @bridge.value("button"))
              |> ignore
              let v_close_icon : @bridge.V = @bridge.call(
                @bridge.environment(bindings, "document"),
                "createElement",
                [@bridge.value("span")],
              )
              @bridge.put(v_close_icon, "className", @bridge.value("moon-icon"))
              |> ignore
              @bridge.put(
                @bridge.get(v_close_icon, "dataset"),
                "icon",
                @bridge.value("close"),
              )
              |> ignore
              @bridge.call(v_close_icon, "setAttribute", [
                @bridge.value("aria-hidden"),
                @bridge.value("true"),
              ])
              |> ignore
              @bridge.call(v_remove.val, "append", [v_close_icon]) |> ignore
              @bridge.call(v_remove.val, "setAttribute", [
                @bridge.value("aria-label"),
                @bridge.value(
                  "Remove " + @bridge.text(@bridge.get(v_item, "label")) + "",
                ),
              ])
              |> ignore
              @bridge.put(
                v_remove.val,
                "title",
                @bridge.value(
                  "Remove " + @bridge.text(@bridge.get(v_item, "label")) + "",
                ),
              )
              |> ignore
              @bridge.call(v_remove.val, "addEventListener", [
                @bridge.value("click"),
                @bridge.value(() => {
                  @bridge.call(v_drafts.val, "set", [
                    @bridge.invoke(v_key.val, []),
                    @bridge.call(
                      @bridge.alternative(
                        @bridge.call(v_drafts.val, "get", [
                          @bridge.invoke(v_key.val, []),
                        ]),
                        () => @bridge.list([]),
                      ),
                      "filter",
                      [
                        @bridge.value((_v__ : @bridge.V, v_position : @bridge.V) => {
                          @bridge.value(!@bridge.equal(v_position, v_index))
                        }),
                      ],
                    ),
                  ])
                  |> ignore
                  @bridge.invoke(v_save_stored.val, [
                    @bridge.value(
                      "moondesk.contexts." +
                      @bridge.text(@bridge.invoke(v_key.val, [])) +
                      "",
                    ),
                    @bridge.call(v_drafts.val, "get", [
                      @bridge.invoke(v_key.val, []),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_render_contexts.val, []) |> ignore
                  @bridge.method_if(
                    @bridge.invoke(v_prompt_input.val, []),
                    "focus",
                    [],
                  )
                  |> ignore
                  @bridge.missing
                }),
              ])
              |> ignore
              @bridge.call(v_chip, "append", [v_inspect, v_remove.val])
              |> ignore
              return v_chip
            }),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.missing
  })
  v_add_context.val = @bridge.value((v_detail : @bridge.V) => {
    let v_surface : @bridge.V = @bridge.invoke(v_root.val, [])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_surface))) {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.invoke(v_normalize_code_context.val, [v_detail]),
            ),
          ),
        ) {
        return @bridge.missing
      }
      ({
        v_pending_context.val = v_detail
        v_pending_context.val
      })
      |> ignore
      @bridge.method_if(
        @bridge.call(
          @bridge.environment(bindings, "document"),
          "querySelector",
          [@bridge.value("[data-testid=\"mode-code\"]")],
        ),
        "click",
        [],
      )
      |> ignore
      return @bridge.missing
    }
    let v_item : @bridge.V = @bridge.invoke(v_normalize_code_context.val, [
      v_detail,
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_item))) {
      @bridge.invoke(v_announce.val, [
        @bridge.value("Select text, code or output first."),
      ])
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.and_then(@bridge.get(v_item, "workspaceId"), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_item, "workspaceId"),
              @bridge.get(
                @bridge.invoke(v_identity.val, [v_surface]),
                "workspace",
              ),
            ),
          )
        }),
      ) {
      @bridge.invoke(v_announce.val, [
        @bridge.value("Open the source book before adding this selection."),
      ])
      |> ignore
      return @bridge.missing
    }
    @bridge.call(v_drafts.val, "set", [
      @bridge.invoke(v_key.val, [v_surface]),
      @bridge.invoke(v_add_context_to_list.val, [
        @bridge.alternative(
          @bridge.call(v_drafts.val, "get", [
            @bridge.invoke(v_key.val, [v_surface]),
          ]),
          () => @bridge.list([]),
        ),
        v_item,
      ]),
    ])
    |> ignore
    @bridge.invoke(v_save_stored.val, [
      @bridge.value(
        "moondesk.contexts." +
        @bridge.text(@bridge.invoke(v_key.val, [v_surface])) +
        "",
      ),
      @bridge.call(v_drafts.val, "get", [@bridge.invoke(v_key.val, [v_surface])]),
    ])
    |> ignore
    @bridge.method_if(
      @bridge.call(v_surface, "querySelector", [
        @bridge.value(".code-selection-actions"),
      ]),
      "remove",
      [],
    )
    |> ignore
    @bridge.invoke(v_render_contexts.val, []) |> ignore
    if @bridge.truth(v_pending_context.val) {
      let v_context : @bridge.V = v_pending_context.val
      ({
        v_pending_context.val = @bridge.null_value
        v_pending_context.val
      })
      |> ignore
      @bridge.invoke(v_add_context.val, [v_context]) |> ignore
    }
    let v_input : @bridge.V = @bridge.invoke(v_prompt_input.val, [])
    if @bridge.truth(
        @bridge.and_then(v_input, () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_input, "value"), "trim", []),
            ),
          )
        }),
      ) {
      let v_initial : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_detail, "action"),
              @bridge.value("change"),
            ),
          ),
        ) {
        @bridge.value("Change this selection: ")
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_detail, "action"),
              @bridge.value("explain"),
            ),
          ),
        ) {
        @bridge.value("Explain this selection.")
      } else {
        @bridge.value("About this selection: ")
      }
      @bridge.invoke(v_write_prompt.val, [v_initial]) |> ignore
    } else {
      @bridge.method_if(v_input, "focus", []) |> ignore
    }
    @bridge.put(
      @bridge.get(v_surface, "dataset"),
      "workbenchFocus",
      @bridge.value("chat"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_surface, "dataset"),
      "workbenchMobile",
      @bridge.value("chat"),
    )
    |> ignore
    @bridge.invoke(v_save_stored.val, [
      @bridge.invoke(v_layout_key.val, [v_surface]),
      @bridge.object([
        (
          "view",
          @bridge.get(@bridge.get(v_surface, "dataset"), "workbenchView"),
        ),
        ("focus", @bridge.value("chat")),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_announce.val, [
      @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_item, "label")) +
        " added to your next message.",
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_capture_selection.val = @bridge.value((target : @bridge.V) => {
    let v_surface : @bridge.V = @bridge.invoke(v_root.val, [])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_surface))) {
      return @bridge.null_value
    }
    // CodeMirror paints selections as DOM spans and mirrors the range on
    // the source input. Its internal textarea is for composition and paste.
    let canvas = @bridge.method_if(target, "closest", [
      @bridge.value(".source-editor-canvas"),
    ])
    let v_target = if @bridge.present(canvas) {
      @bridge.method_if(@bridge.get(canvas, "parentElement"), "querySelector", [
        @bridge.value("[data-testid=source-editor-input]"),
      ])
    } else {
      target
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.call(
            @bridge.get(
              @bridge.environment(bindings, "HTMLTextAreaElement"),
              "prototype",
            ),
            "isPrototypeOf",
            [v_target],
          ),
          () => {
            @bridge.call(v_target, "matches", [
              @bridge.value("[data-testid=\"source-editor-input\"]"),
            ])
          },
        ),
      ) {
      if @bridge.present(@bridge.get(v_target, "moonSelect")) {
        let active = @bridge.get(
          @bridge.environment(bindings, "document"),
          "activeElement",
        )
        if !@bridge.truth(
            @bridge.method_if(
              @bridge.get(v_target, "parentElement"),
              "contains",
              [active],
            ),
          ) {
          return @bridge.null_value
        }
      }
      let v_text : @bridge.V = @bridge.call(
        @bridge.get(v_target, "value"),
        "slice",
        [
          @bridge.get(v_target, "selectionStart"),
          @bridge.get(v_target, "selectionEnd"),
        ],
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.call(v_text, "trim", []))),
        ) {
        return @bridge.null_value
      }
      let v_source : @bridge.V = @bridge.call(v_target, "closest", [
        @bridge.value("[data-testid=\"source-editor\"]"),
      ])
      let v_path : @bridge.V = @bridge.alternative(
        @bridge.get(@bridge.get(v_source, "dataset"), "sourcePath"),
        () => @bridge.value(""),
      )
      let v_line : @bridge.V = @bridge.get(
        @bridge.call(
          @bridge.call(@bridge.get(v_target, "value"), "slice", [
            @bridge.value(0),
            @bridge.get(v_target, "selectionStart"),
          ]),
          "split",
          [@bridge.value("\n")],
        ),
        "length",
      )
      return @bridge.object([
        ("kind", @bridge.value("code")),
        ("text", v_text),
        ("path", v_path),
        ("line", v_line),
        (
          "label",
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.alternative(v_path, () => @bridge.value("Source")),
            ) +
            ":" +
            @bridge.text(v_line) +
            "",
          ),
        ),
        (
          "workspaceId",
          @bridge.get(@bridge.invoke(v_identity.val, [v_surface]), "workspace"),
        ),
      ])
    }
    let v_selection : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "window"),
      "getSelection",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_selection)), () => {
            @bridge.get(v_selection, "isCollapsed")
          }),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_surface, "contains", [
                  @bridge.get(v_selection, "anchorNode"),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    let v_element : @bridge.V = @bridge.get(
      @bridge.get(v_selection, "anchorNode"),
      "parentElement",
    )
    if @bridge.truth(
        @bridge.method_if(v_element, "closest", [
          @bridge.value(
            "input, textarea, .code-context-tray, .code-selection-actions",
          ),
        ]),
      ) {
      return @bridge.null_value
    }
    let v_transcript : @bridge.V = @bridge.method_if(v_element, "closest", [
      @bridge.value(".mooncode-message"),
    ])
    let v_document_view : @bridge.V = @bridge.method_if(v_element, "closest", [
      @bridge.value(".office-editor"),
    ])
    return @bridge.object([
      (
        "kind",
        if @bridge.truth(v_transcript) {
          @bridge.value("quote")
        } else if @bridge.truth(v_document_view) {
          @bridge.value("document")
        } else {
          @bridge.value("selection")
        },
      ),
      ("text", @bridge.call(v_selection, "toString", [])),
      (
        "label",
        if @bridge.truth(v_transcript) {
          @bridge.value("Conversation quote")
        } else if @bridge.truth(v_document_view) {
          @bridge.value("Document selection")
        } else {
          @bridge.value("Workspace selection")
        },
      ),
      (
        "workspaceId",
        @bridge.get(@bridge.invoke(v_identity.val, [v_surface]), "workspace"),
      ),
    ])
  })
  v_show_selection_actions.val = @bridge.value((v_selection : @bridge.V) => {
    let v_surface : @bridge.V = @bridge.invoke(v_root.val, [])
    guard @bridge.present(v_surface) else { return @bridge.missing }
    let selected = @bridge.truth(
      @bridge.method_if(@bridge.get(v_selection, "text"), "trim", []),
    )
    v_last_selection.val = if selected {
      v_selection
    } else {
      @bridge.null_value
    }
    let v_selection_control : @bridge.V = @bridge.call(
      v_surface,
      "querySelector",
      [@bridge.value("[data-workbench-action=\"selection\"]")],
    )
    if @bridge.truth(v_selection_control) {
      @bridge.put(v_selection_control, "disabled", @bridge.value(!selected))
      |> ignore
    }
    let mut v_actions : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value(".code-selection-actions"),
    ])
    if !selected {
      @bridge.method_if(v_actions, "remove", []) |> ignore
      return @bridge.missing
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_actions))) {
      ({
        v_actions = @bridge.call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("div")],
        )
        v_actions
      })
      |> ignore
      @bridge.put(
        v_actions,
        "className",
        @bridge.value("code-selection-actions"),
      )
      |> ignore
      @bridge.call(v_actions, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Use selected content"),
      ])
      |> ignore
      for
        item_13994 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("ask"), @bridge.value("Ask")]),
            @bridge.list([@bridge.value("change"), @bridge.value("Change")]),
            @bridge.list([@bridge.value("explain"), @bridge.value("Explain")]),
          ]),
        ) {
        let group_14005 : @bridge.V = item_13994
        let v_action : @bridge.V = @bridge.get(group_14005, "0")
        let v_label : @bridge.V = @bridge.get(group_14005, "1")
        let v_button : @bridge.V = @bridge.call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
        @bridge.put(v_button, "textContent", v_label) |> ignore
        @bridge.call(v_button, "addEventListener", [
          @bridge.value("pointerdown"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.call(v_event, "preventDefault", [])
          }),
        ])
        |> ignore
        @bridge.call(v_button, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_add_context.val, [
              {
                let object_14342 = @bridge.object([])
                @bridge.call(
                  @bridge.environment(bindings, "Object"),
                  "assign",
                  [object_14342, v_last_selection.val],
                )
                |> ignore
                @bridge.put(object_14342, "action", v_action) |> ignore
                object_14342
              },
            ])
            |> ignore
            @bridge.call(v_actions, "remove", []) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_actions, "append", [v_button]) |> ignore
      }
      @bridge.method_if(
        @bridge.call(v_surface, "querySelector", [
          @bridge.value(".code-workbench-toolbar"),
        ]),
        "append",
        [v_actions],
      )
      |> ignore
    }
    @bridge.missing
  })
  v_set_view.val = @bridge.value((
    v_surface : @bridge.V,
    v_view : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_remember : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(true)
    })
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.call(v__v_i_e_w_s.val, "includes", [v_view])),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(@bridge.get(v_surface, "dataset"), "workbenchView", v_view)
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.get(v_surface, "dataset"), "workbenchFocus"),
            @bridge.value("file"),
          ),
        ),
      ) {
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "workbenchFocus",
        @bridge.value("split"),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.get(v_surface, "dataset"),
      "workbenchMobile",
      @bridge.value("work"),
    )
    |> ignore
    @bridge.method_if(
      @bridge.call(v_surface, "querySelector", [
        @bridge.value("[data-workbench-action=\"focus\"]"),
      ]),
      "setAttribute",
      [@bridge.value("aria-pressed"), @bridge.value("false")],
    )
    |> ignore
    @bridge.invoke(v_sync_panel_tabs.val, [v_surface]) |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_view, @bridge.value("source"))),
      ) {
      let v_editor : @bridge.V = @bridge.call(v_surface, "querySelector", [
        @bridge.value(".mooncode-workspace-editors"),
      ])
      if @bridge.truth(
          @bridge.and_then(v_editor, () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_editor, "open")))
          }),
        ) {
        @bridge.method_if(
          @bridge.call(v_editor, "querySelector", [@bridge.value("summary")]),
          "click",
          [],
        )
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.list([
            @bridge.value("terminal"),
            @bridge.value("browser"),
            @bridge.value("compare"),
          ]),
          "includes",
          [v_view],
        ),
      ) {
      let v_tools : @bridge.V = @bridge.call(v_surface, "querySelector", [
        @bridge.value(".mooncode-developer-tools"),
      ])
      if @bridge.truth(
          @bridge.and_then(v_tools, () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_tools, "open")))
          }),
        ) {
        @bridge.put(v_tools, "open", @bridge.value(true)) |> ignore
      }
      @bridge.invoke(@bridge.environment(bindings, "requestAnimationFrame"), [
        @bridge.value(() => {
          @bridge.method_if(
            @bridge.call(v_surface, "querySelector", [
              @bridge.value(
                "[data-developer-tool-tab=\"" + @bridge.text(v_view) + "\"]",
              ),
            ]),
            "click",
            [],
          )
        }),
      ])
      |> ignore
    }
    if @bridge.truth(v_remember) {
      @bridge.invoke(v_save_stored.val, [
        @bridge.invoke(v_layout_key.val, [v_surface]),
        @bridge.object([
          ("view", v_view),
          (
            "focus",
            @bridge.alternative(
              @bridge.get(@bridge.get(v_surface, "dataset"), "workbenchFocus"),
              () => @bridge.value("split"),
            ),
          ),
        ]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_enhance.val = @bridge.value(() => {
    let v_source_path : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_surface : @bridge.V = @bridge.invoke(v_root.val, [])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_surface))) {
      return @bridge.missing
    }
    let v_scope : @bridge.V = @bridge.invoke(v_key.val, [v_surface])
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.get(v_surface, "dataset"), "workbenchScope"),
            v_scope,
          ),
        ),
      ) {
      @bridge.put(@bridge.get(v_surface, "dataset"), "workbenchScope", v_scope)
      |> ignore
      @bridge.remove(@bridge.get(v_surface, "dataset"), "linkedSourceOpened")
      |> ignore
      let v_stored : @bridge.V = @bridge.invoke(
        v_initial_workbench_layout.val,
        [@bridge.invoke(v_read_layout.val, [v_surface])],
      )
      @bridge.invoke(v_set_view.val, [
        v_surface,
        @bridge.get(v_stored, "view"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "workbenchFocus",
        @bridge.get(v_stored, "focus"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "workbenchMobile",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_stored, "focus"),
                @bridge.value("chat"),
              ),
            ),
          ) {
          @bridge.value("chat")
        } else {
          @bridge.value("work")
        },
      )
      |> ignore
      @bridge.method_if(
        @bridge.call(v_surface, "querySelector", [
          @bridge.value("[data-workbench-action=\"focus\"]"),
        ]),
        "setAttribute",
        [
          @bridge.value("aria-pressed"),
          @bridge.invoke(@bridge.environment(bindings, "String"), [
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_stored, "focus"),
                @bridge.value("chat"),
              ),
            ),
          ]),
        ],
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_drafts.val, "has", [v_scope])),
          ),
        ) {
        @bridge.call(v_drafts.val, "set", [
          v_scope,
          @bridge.invoke(v_read_stored.val, [
            @bridge.value("moondesk.contexts." + @bridge.text(v_scope) + ""),
            @bridge.list([]),
          ]),
        ])
        |> ignore
      }
      ({
        v_history_cursor.val = @bridge.value(-@bridge.number(@bridge.value(1)))
        v_history_cursor.val
      })
      |> ignore
      ({
        v_last_selection.val = @bridge.null_value
        v_last_selection.val
      })
      |> ignore
    }
    let v_route : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "URLSearchParams"),
      [
        @bridge.get(
          @bridge.get(@bridge.environment(bindings, "window"), "location"),
          "search",
        ),
      ],
    )
    let v_linked_path : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_surface, "dataset"), "openedFile"),
      () => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.call(v_route, "get", [@bridge.value("activity")]),
                @bridge.value("code"),
              ),
            ),
          ) {
          @bridge.call(v_route, "get", [@bridge.value("path")])
        } else {
          @bridge.value("")
        }
      },
    )
    v_source_path.val = @bridge.get(
      @bridge.get(
        @bridge.call(v_surface, "querySelector", [
          @bridge.value("[data-testid=\"source-editor\"]"),
        ]),
        "dataset",
      ),
      "sourcePath",
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_source_path.val))) {
      @bridge.remove(@bridge.get(v_surface, "dataset"), "linkedSourceOpened")
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(v_linked_path, () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.get(v_surface, "dataset"),
                  "linkedSourceOpened",
                ),
                v_linked_path,
              ),
            )
          }),
          () => @bridge.value(@bridge.equal(v_source_path.val, v_linked_path)),
        ),
      ) {
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "linkedSourceOpened",
        v_linked_path,
      )
      |> ignore
      let v_draft : @bridge.V = @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.get(@bridge.invoke(v_prompt_input.val, []), "value"),
            () => @bridge.call(v_prompt_drafts.val, "get", [v_scope]),
          ),
          () => {
            @bridge.invoke(v_read_stored.val, [
              @bridge.add(@bridge.value("moondesk.draft."), v_scope),
              @bridge.value(""),
            ])
          },
        ),
        () => @bridge.value(""),
      )
      let v_stored : @bridge.V = @bridge.invoke(v_read_stored.val, [
        @bridge.invoke(v_file_layout_key.val, [v_surface]),
        @bridge.object([]),
      ])
      let v_layout : @bridge.V = @bridge.invoke(v_file_entry_layout.val, [
        v_linked_path,
        @bridge.object([
          (
            "session",
            @bridge.get(@bridge.invoke(v_identity.val, [v_surface]), "session"),
          ),
          ("draft", v_draft),
          ("stored", v_stored),
        ]),
      ])
      @bridge.invoke(v_set_view.val, [
        v_surface,
        @bridge.get(v_layout, "view"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "workbenchFocus",
        @bridge.get(v_layout, "focus"),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_surface, "dataset"), "workbenchInstalled"),
          ),
        ),
      ) {
      @bridge.put(
        @bridge.get(v_surface, "dataset"),
        "workbenchInstalled",
        @bridge.value("true"),
      )
      |> ignore
      @bridge.call(v_surface, "addEventListener", [
        @bridge.value("keydown"),
        @bridge.value((v_event : @bridge.V) => {
          // Ordinary typing in the editor and composer also bubbles here.
          match @bridge.text(@bridge.get(v_event, "key")) {
            "ArrowLeft" | "ArrowRight" | "Home" | "End" => ()
            _ => return @bridge.missing
          }
          let v_tab = @bridge.get(v_event, "target")
          if !@bridge.truth(
              @bridge.method_if(v_tab, "matches", [
                @bridge.value("button[data-workbench-view], [role=\"tab\"]"),
              ]),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.call(v_tab, "matches", [
                @bridge.value("button[data-workbench-view]"),
              ]),
            ) {
            @bridge.invoke(v_navigate_tab_list.val, [
              v_event,
              @bridge.call(v_surface, "querySelectorAll", [
                @bridge.value("button[data-workbench-view]"),
              ]),
              @bridge.value((v_next : @bridge.V) => {
                @bridge.invoke(v_set_view.val, [
                  v_surface,
                  @bridge.get(@bridge.get(v_next, "dataset"), "workbenchView"),
                ])
              }),
            ])
            |> ignore
          } else if @bridge.truth(
              @bridge.call(v_tab, "matches", [
                @bridge.value(".source-editor-tab-select"),
              ]),
            ) {
            @bridge.invoke(v_navigate_tab_list.val, [
              v_event,
              @bridge.call(v_surface, "querySelectorAll", [
                @bridge.value(".source-editor-tab-select"),
              ]),
              @bridge.value((v_next : @bridge.V) => {
                let v_id : @bridge.V = @bridge.get(
                  @bridge.get(v_next, "dataset"),
                  "testid",
                )
                @bridge.call(v_next, "click", []) |> ignore
                @bridge.invoke(
                  @bridge.environment(bindings, "requestAnimationFrame"),
                  [
                    @bridge.value(() => {
                      @bridge.method_if(
                        @bridge.call(
                          @bridge.list(
                            @bridge.spread([
                              @bridge.call(
                                @bridge.environment(bindings, "Array"),
                                "from",
                                [
                                  @bridge.call(v_surface, "querySelectorAll", [
                                    @bridge.value(".source-editor-tab-select"),
                                  ]),
                                ],
                              ),
                            ]),
                          ),
                          "find",
                          [
                            @bridge.value((v_item : @bridge.V) => {
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(
                                    @bridge.get(v_item, "dataset"),
                                    "testid",
                                  ),
                                  v_id,
                                ),
                              )
                            }),
                          ],
                        ),
                        "focus",
                        [
                          @bridge.object([
                            ("preventScroll", @bridge.value(true)),
                          ]),
                        ],
                      )
                    }),
                  ],
                )
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_surface, "addEventListener", [
        @bridge.value("click"),
        @bridge.value((v_event : @bridge.V) => {
          let v_tab : @bridge.V = @bridge.call(
            @bridge.get(v_event, "target"),
            "closest",
            [@bridge.value("button[data-workbench-view]")],
          )
          if @bridge.truth(v_tab) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.call(@bridge.get(v_event, "target"), "closest", [
                @bridge.value(
                  "[data-action=\"git-open-source\"],[data-action=\"preview-source-patch\"]",
                ),
              ]),
            ) {
            @bridge.invoke(v_set_view.val, [v_surface, @bridge.value("source")])
            |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.call(@bridge.get(v_event, "target"), "closest", [
                @bridge.value(".source-editor-tab-close"),
              ]),
            ) {
            @bridge.invoke(
              @bridge.environment(bindings, "requestAnimationFrame"),
              [
                @bridge.value(() => {
                  @bridge.method_if(
                    @bridge.call(v_surface, "querySelector", [
                      @bridge.value(
                        ".source-editor-tab-select[aria-selected=\"true\"]",
                      ),
                    ]),
                    "focus",
                    [@bridge.object([("preventScroll", @bridge.value(true))])],
                  )
                }),
              ],
            )
            |> ignore
            return @bridge.missing
          }
          let v_action : @bridge.V = @bridge.get(
            @bridge.get(
              @bridge.call(@bridge.get(v_event, "target"), "closest", [
                @bridge.value("[data-workbench-action]"),
              ]),
              "dataset",
            ),
            "workbenchAction",
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_action, @bridge.value("navigation")),
              ),
            ) {
            let v_open : @bridge.V = @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.get(
                    @bridge.call(v_surface, "closest", [
                      @bridge.value(".code-main"),
                    ]),
                    "dataset",
                  ),
                  "navigation",
                ),
                @bridge.value("open"),
              ),
            )
            @bridge.invoke(v_save_stored.val, [
              @bridge.value("moondesk.code-navigation"),
              v_open,
            ])
            |> ignore
            @bridge.invoke(v_sync_navigation.val, [v_surface]) |> ignore
            if @bridge.truth(v_open) {
              @bridge.method_if(
                @bridge.method_if(
                  @bridge.call(v_surface, "closest", [
                    @bridge.value(".code-main"),
                  ]),
                  "querySelector",
                  [@bridge.value(".mooncode-session-search-input")],
                ),
                "focus",
                [],
              )
              |> ignore
            }
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_action, @bridge.value("selection"))),
            ) {
            @bridge.invoke(v_add_context.val, [v_last_selection.val]) |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.call(@bridge.get(v_event, "target"), "closest", [
                @bridge.value("[data-testid=\"source-open\"]"),
              ]),
            ) {
            let v_chooser : @bridge.V = @bridge.call(
              @bridge.get(v_event, "target"),
              "closest",
              [@bridge.value(".source-path-chooser")],
            )
            if @bridge.truth(v_chooser) {
              @bridge.put(v_chooser, "open", @bridge.value(false)) |> ignore
            }
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_action, @bridge.value("chat"))),
            ) {
            let v_focus : @bridge.V = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(v_surface, "dataset"),
                      "workbenchFocus",
                    ),
                    @bridge.value("file"),
                  ),
                ),
              ) {
              @bridge.value("split")
            } else {
              @bridge.value("file")
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(v_surface, "dataset"),
                      "columnLayout",
                    ),
                    @bridge.value("single"),
                  ),
                ),
              ) {
              @bridge.put(
                @bridge.get(v_surface, "dataset"),
                "workbenchFocus",
                @bridge.value("chat"),
              )
              |> ignore
              @bridge.put(
                @bridge.get(v_surface, "dataset"),
                "workbenchMobile",
                @bridge.value("chat"),
              )
              |> ignore
            } else {
              @bridge.put(
                @bridge.get(v_surface, "dataset"),
                "workbenchFocus",
                v_focus,
              )
              |> ignore
              @bridge.invoke(v_save_stored.val, [
                @bridge.invoke(v_file_layout_key.val, [v_surface]),
                @bridge.object([("focus", v_focus)]),
              ])
              |> ignore
            }
            @bridge.invoke(v_sync_panel_tabs.val, [v_surface]) |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(v_surface, "dataset"),
                      "workbenchFocus",
                    ),
                    @bridge.value("file"),
                  ),
                ),
              ) {
              @bridge.method_if(
                @bridge.invoke(v_prompt_input.val, []),
                "focus",
                [],
              )
              |> ignore
            }
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_action, @bridge.value("focus"))),
                () => {
                  @bridge.value(
                    @bridge.equal(v_action, @bridge.value("restore")),
                  )
                },
              ),
            ) {
            @bridge.put(
              @bridge.get(v_surface, "dataset"),
              "workbenchFocus",
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_action, @bridge.value("focus"))),
                ) {
                @bridge.value("chat")
              } else {
                @bridge.value("split")
              },
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_surface, "dataset"),
              "workbenchMobile",
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_action, @bridge.value("focus"))),
                ) {
                @bridge.value("chat")
              } else {
                @bridge.value("work")
              },
            )
            |> ignore
            @bridge.method_if(
              @bridge.call(v_surface, "querySelector", [
                @bridge.value("[data-workbench-action=\"focus\"]"),
              ]),
              "setAttribute",
              [
                @bridge.value("aria-pressed"),
                @bridge.invoke(@bridge.environment(bindings, "String"), [
                  @bridge.value(@bridge.equal(v_action, @bridge.value("focus"))),
                ]),
              ],
            )
            |> ignore
            @bridge.invoke(v_save_stored.val, [
              @bridge.invoke(v_layout_key.val, [v_surface]),
              @bridge.object([
                (
                  "view",
                  @bridge.get(
                    @bridge.get(v_surface, "dataset"),
                    "workbenchView",
                  ),
                ),
                (
                  "focus",
                  @bridge.get(
                    @bridge.get(v_surface, "dataset"),
                    "workbenchFocus",
                  ),
                ),
              ]),
            ])
            |> ignore
            @bridge.invoke(v_sync_panel_tabs.val, [v_surface]) |> ignore
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_action, @bridge.value("focus"))),
              ) {
              @bridge.method_if(
                @bridge.invoke(v_prompt_input.val, []),
                "focus",
                [],
              )
              |> ignore
            } else {
              @bridge.method_if(
                @bridge.call(v_surface, "querySelector", [
                  @bridge.value(
                    "button[data-workbench-view][aria-pressed=\"true\"]",
                  ),
                ]),
                "focus",
                [@bridge.object([("preventScroll", @bridge.value(true))])],
              )
              |> ignore
            }
          }
          @bridge.missing
        }),
      ])
      |> ignore
    }
    @bridge.invoke(v_render_contexts.val, []) |> ignore
    @bridge.invoke(v_sync_navigation.val, [v_surface]) |> ignore
    @bridge.method_if(
      @bridge.call(v_surface, "querySelector", [
        @bridge.value("[data-workbench-action=\"focus\"]"),
      ]),
      "setAttribute",
      [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_surface, "dataset"), "workbenchFocus"),
              @bridge.value("chat"),
            ),
          ),
        ]),
      ],
    )
    |> ignore
    @bridge.invoke(v_sync_panel_tabs.val, [v_surface]) |> ignore
    if @bridge.truth(v_pending_context.val) {
      let v_context : @bridge.V = v_pending_context.val
      ({
        v_pending_context.val = @bridge.null_value
        v_pending_context.val
      })
      |> ignore
      @bridge.invoke(v_add_context.val, [v_context]) |> ignore
    }
    let v_composer_input : @bridge.V = @bridge.invoke(v_prompt_input.val, [])
    if @bridge.truth(
        @bridge.and_then(v_composer_input, () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(
                @bridge.get(v_composer_input, "dataset"),
                "draftScope",
              ),
              v_scope,
            ),
          )
        }),
      ) {
      @bridge.put(
        @bridge.get(v_composer_input, "dataset"),
        "draftScope",
        v_scope,
      )
      |> ignore
      let v_saved : @bridge.V = if @bridge.truth(
          @bridge.call(v_prompt_drafts.val, "has", [v_scope]),
        ) {
        @bridge.call(v_prompt_drafts.val, "get", [v_scope])
      } else {
        @bridge.invoke(v_read_stored.val, [
          @bridge.value("moondesk.draft." + @bridge.text(v_scope) + ""),
          @bridge.null_value,
        ])
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(v_saved)),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_composer_input, "value"), v_saved),
              )
            },
          ),
        ) {
        @bridge.put(v_composer_input, "value", v_saved) |> ignore
        @bridge.call(v_composer_input, "dispatchEvent", [
          @bridge.construct(@bridge.environment(bindings, "Event"), [
            @bridge.value("input"),
            @bridge.object([("bubbles", @bridge.value(true))]),
          ]),
        ])
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.and_then(v_pending_navigation_draft.val, () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.invoke(v_identity.val, [v_surface]),
                "session",
              ),
              @bridge.get(v_pending_navigation_draft.val, "sessionId"),
            ),
          )
        }),
      ) {
      @bridge.invoke(v_write_prompt.val, [
        @bridge.get(v_pending_navigation_draft.val, "draft"),
      ])
      |> ignore
      let v_files : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.alternative(
            @bridge.get(v_pending_navigation_draft.val, "images"),
            () => @bridge.list([]),
          ),
          "filter",
          [
            @bridge.value((v_image : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_image, "type"),
                    @bridge.value("image"),
                  ),
                ),
                () => @bridge.get(v_image, "data_base64"),
              )
            }),
          ],
        ),
        "map",
        [
          @bridge.value((v_image : @bridge.V, v_index : @bridge.V) => {
            let v_bytes : @bridge.V = @bridge.call(
              @bridge.environment(bindings, "Uint8Array"),
              "from",
              [
                @bridge.invoke(@bridge.environment(bindings, "atob"), [
                  @bridge.get(v_image, "data_base64"),
                ]),
                @bridge.value((v_value : @bridge.V) => {
                  @bridge.call(v_value, "charCodeAt", [@bridge.value(0)])
                }),
              ],
            )
            return @bridge.construct(@bridge.environment(bindings, "File"), [
              @bridge.list([v_bytes]),
              @bridge.alternative(@bridge.get(v_image, "name"), () => {
                @bridge.value(
                  "Earlier image " +
                  @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                  "",
                )
              }),
              @bridge.object([("type", @bridge.get(v_image, "media_type"))]),
            ])
          }),
        ],
      )
      if @bridge.truth(@bridge.get(v_files, "length")) {
        @bridge.call(@bridge.environment(bindings, "window"), "dispatchEvent", [
          @bridge.construct(@bridge.environment(bindings, "CustomEvent"), [
            @bridge.value("moondesk:code-images"),
            @bridge.object([
              (
                "detail",
                @bridge.object([
                  ("files", v_files),
                  ("source", @bridge.value("earlier turn")),
                ]),
              ),
            ]),
          ]),
        ])
        |> ignore
      }
      ({
        v_pending_navigation_draft.val = @bridge.null_value
        v_pending_navigation_draft.val
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(v_pending_task_draft.val, () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.invoke(v_identity.val, [v_surface]),
                  "workspace",
                ),
                @bridge.get(v_pending_task_draft.val, "workspaceId"),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.invoke(v_identity.val, [v_surface]),
                  "session",
                ),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_write_prompt.val, [
        @bridge.get(v_pending_task_draft.val, "prompt"),
      ])
      |> ignore
      ({
        v_pending_task_draft.val = @bridge.null_value
        v_pending_task_draft.val
      })
      |> ignore
    }
    @bridge.invoke(v_resize_prompt.val, [v_composer_input]) |> ignore
    let v_browser_toolbar : @bridge.V = @bridge.call(
      v_surface,
      "querySelector",
      [@bridge.value(".mooncode-developer-browser-toolbar")],
    )
    if @bridge.truth(
        @bridge.and_then(v_browser_toolbar, () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_browser_toolbar, "querySelector", [
                @bridge.value("[data-pick-code-element]"),
              ]),
            ),
          )
        }),
      ) {
      let v_button : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
      @bridge.put(
        v_button,
        "className",
        @bridge.value("mooncode-developer-browser-button"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_button, "dataset"),
        "pickCodeElement",
        @bridge.value("true"),
      )
      |> ignore
      @bridge.put(v_button, "textContent", @bridge.value("Select element"))
      |> ignore
      @bridge.put(
        v_button,
        "title",
        @bridge.value(
          "Select an element in a MoonDesk-served preview to discuss it",
        ),
      )
      |> ignore
      let v_frame : @bridge.V = @bridge.call(v_surface, "querySelector", [
        @bridge.value("[data-testid=\"mooncode-developer-browser-frame\"]"),
      ])
      @bridge.put(
        v_button,
        "disabled",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_frame, "src"))),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_frame, "src"),
                  @bridge.value("about:blank"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.environment(bindings, "URL"), [
                    @bridge.get(v_frame, "src"),
                    @bridge.get(
                      @bridge.environment(bindings, "location"),
                      "href",
                    ),
                  ]),
                  "origin",
                ),
                @bridge.get(@bridge.environment(bindings, "location"), "origin"),
              ),
            )
          },
        ),
      )
      |> ignore
      @bridge.call(v_button, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.method_if(
            @bridge.get(
              @bridge.call(v_surface, "querySelector", [
                @bridge.value(
                  "[data-testid=\"mooncode-developer-browser-frame\"]",
                ),
              ]),
              "contentWindow",
            ),
            "postMessage",
            [
              @bridge.object([
                ("protocol", @bridge.value("moondesk-preview-v1")),
                ("type", @bridge.value("pick-element")),
              ]),
              @bridge.value("*"),
            ],
          )
          |> ignore
          @bridge.invoke(v_announce.val, [
            @bridge.value(
              "Click an element in the preview. Escape cancels. Available on MoonDesk-served previews.",
            ),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_browser_toolbar, "append", [v_button]) |> ignore
    }
    @bridge.missing
  })
  v_schedule_enhance.val = @bridge.value(() => {
    if @bridge.truth(v_scheduled.val) {
      return @bridge.missing
    }
    ({
      v_scheduled.val = @bridge.value(true)
      v_scheduled.val
    })
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "requestWorkspaceFrame"), [
      @bridge.environment(bindings, "window"),
      @bridge.value(() => {
        ({
          v_scheduled.val = @bridge.value(false)
          v_scheduled.val
        })
        |> ignore
        @bridge.invoke(v_enhance.val, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_drafts.val = @bridge.construct(@bridge.environment(bindings, "Map"), [])
  let v_pending : @bridge.V = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  v_prompt_drafts.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  let draft_writes : DraftWrites = {
    pending: None,
    scheduled: false,
    save: (key, value) => {
      @bridge.invoke(v_save_stored.val, [
        @bridge.value("moondesk.draft." + key),
        @bridge.value(value),
      ])
      |> ignore
    },
    schedule: flush => {
      @bridge.invoke(@bridge.global("setTimeout"), [
        @bridge.value(flush),
        @bridge.value(40),
      ])
      |> ignore
    },
  }
  v_prompt_sizes.val = @bridge.construct(
    @bridge.environment(bindings, "WeakMap"),
    [],
  )
  v_last_selection.val = @bridge.null_value
  v_history_cursor.val = @bridge.value(-@bridge.number(@bridge.value(1)))
  let mut v_history_draft : @bridge.V = @bridge.value("")
  v_scheduled.val = @bridge.value(false)
  v_pending_navigation_draft.val = @bridge.null_value
  v_pending_task_draft.val = @bridge.null_value
  v_pending_context.val = @bridge.null_value
  v_announcement_timer.val = @bridge.null_value
  v__v_i_e_w_s.val = @bridge.list([
    @bridge.value("source"),
    @bridge.value("review"),
    @bridge.value("browser"),
    @bridge.value("terminal"),
    @bridge.value("compare"),
  ])
  if @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.environment(bindings, "document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    @bridge.call(@bridge.environment(bindings, "window"), "addEventListener", [
      @bridge.value("moondesk:task-draft"),
      @bridge.value((v_event : @bridge.V) => {
        ({
          v_pending_task_draft.val = @bridge.get(v_event, "detail")
          v_pending_task_draft.val
        })
        |> ignore
        @bridge.invoke(v_schedule_enhance.val, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.environment(bindings, "window"), "addEventListener", [
      @bridge.value("resize"),
      v_schedule_enhance.val,
    ])
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.method_if(@bridge.get(v_event, "target"), "closest", [
                    @bridge.value("[data-close-code-navigation]"),
                  ]),
                ),
              ),
            ) {
            return @bridge.missing
          }
          let v_surface : @bridge.V = @bridge.invoke(v_root.val, [])
          if @bridge.truth(@bridge.value(!@bridge.truth(v_surface))) {
            return @bridge.missing
          }
          @bridge.invoke(v_save_stored.val, [
            @bridge.value("moondesk.code-navigation"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.invoke(v_sync_navigation.val, [v_surface]) |> ignore
          @bridge.method_if(
            @bridge.call(v_surface, "querySelector", [
              @bridge.value("[data-workbench-action=\"navigation\"]"),
            ]),
            "focus",
            [],
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("keydown"),
        @bridge.value((v_event : @bridge.V) => {
          if !@bridge.equal(
              @bridge.get(v_event, "key"),
              @bridge.value("Escape"),
            ) {
            return @bridge.missing
          }
          let v_surface : @bridge.V = @bridge.invoke(v_root.val, [])
          let v_shell : @bridge.V = @bridge.method_if(v_surface, "closest", [
            @bridge.value(".code-main"),
          ])
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_shell)), () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(v_shell, "dataset"),
                          "navigation",
                        ),
                        @bridge.value("open"),
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.method_if(
                          @bridge.get(v_event, "target"),
                          "closest",
                          [@bridge.value(".mooncode-rail")],
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.get(
                    @bridge.call(
                      @bridge.environment(bindings, "window"),
                      "matchMedia",
                      [@bridge.value("(min-width: 1100px)")],
                    ),
                    "matches",
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_save_stored.val, [
            @bridge.value("moondesk.code-navigation"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.invoke(v_sync_navigation.val, [v_surface]) |> ignore
          @bridge.method_if(
            @bridge.call(v_surface, "querySelector", [
              @bridge.value("[data-workbench-action=\"navigation\"]"),
            ]),
            "focus",
            [],
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("pointerdown"),
        @bridge.value((v_event : @bridge.V) => {
          let v_surface : @bridge.V = @bridge.invoke(v_root.val, [])
          let v_shell : @bridge.V = @bridge.method_if(v_surface, "closest", [
            @bridge.value(".code-main"),
          ])
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_shell)), () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(v_shell, "dataset"),
                          "navigation",
                        ),
                        @bridge.value("open"),
                      ),
                    )
                  }),
                  () => {
                    @bridge.get(
                      @bridge.call(
                        @bridge.environment(bindings, "window"),
                        "matchMedia",
                        [@bridge.value("(min-width: 1100px)")],
                      ),
                      "matches",
                    )
                  },
                ),
                () => {
                  @bridge.method_if(@bridge.get(v_event, "target"), "closest", [
                    @bridge.value(
                      ".mooncode-rail, [data-workbench-action=\"navigation\"]",
                    ),
                  ])
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.invoke(v_save_stored.val, [
            @bridge.value("moondesk.code-navigation"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.invoke(v_sync_navigation.val, [v_surface]) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    for event in ["pagehide", "blur", "visibilitychange"] {
      @bridge.call(
        @bridge.environment(
          bindings,
          if event == "visibilitychange" {
            "document"
          } else {
            "window"
          },
        ),
        "addEventListener",
        [
          @bridge.value(event),
          @bridge.value(() => draft_writes.flush()),
          @bridge.value(true),
        ],
      )
      |> ignore
    }
    @bridge.put(
      @bridge.environment(bindings, "window"),
      "__moonDeskComposeContext",
      @bridge.value((v_value : @bridge.V) => {
        draft_writes.flush()
        let v_current_key : @bridge.V = @bridge.invoke(v_key.val, [])
        @bridge.call(v_pending, "set", [
          v_current_key,
          @bridge.object([
            ("value", v_value),
            (
              "contexts",
              @bridge.alternative(
                @bridge.call(v_drafts.val, "get", [v_current_key]),
                () => @bridge.list([]),
              ),
            ),
          ]),
        ])
        |> ignore
        return @bridge.invoke(v_compose_code_context.val, [
          v_value,
          @bridge.alternative(
            @bridge.call(v_drafts.val, "get", [v_current_key]),
            () => @bridge.list([]),
          ),
        ])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.environment(bindings, "window"),
      "__moonDeskContextSubmitted",
      @bridge.value((
        v_workspace : @bridge.V,
        v_source_session : @bridge.V,
        v_session : @bridge.V,
        v_turn : @bridge.V,
      ) => {
        let v_current_key : @bridge.V = @bridge.invoke(v_context_key.val, [
          v_workspace, v_source_session,
        ])
        let v_submitted : @bridge.V = @bridge.call(v_pending, "get", [
          v_current_key,
        ])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_submitted))) {
          return @bridge.missing
        }
        // A follow-up can arrive before the first turn is acknowledged.
        // Drain it before clearing or moving the source-session key.
        draft_writes.flush()
        let v_history_key : @bridge.V = @bridge.value(
          "moondesk.prompts." + @bridge.text(v_workspace) + "",
        )
        let v_history : @bridge.V = @bridge.invoke(v_read_stored.val, [
          v_history_key,
          @bridge.list([]),
        ])
        if @bridge.truth(
            @bridge.call(@bridge.get(v_submitted, "value"), "trim", []),
          ) {
          @bridge.invoke(v_save_stored.val, [
            v_history_key,
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.list([@bridge.get(v_submitted, "value")]),
                  @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                    @bridge.call(v_history, "filter", [
                      @bridge.value((v_value : @bridge.V) => {
                        @bridge.value(
                          !@bridge.equal(
                            v_value,
                            @bridge.get(v_submitted, "value"),
                          ),
                        )
                      }),
                    ]),
                  ]),
                ]),
              ),
              "slice",
              [@bridge.value(0), @bridge.value(50)],
            ),
          ])
          |> ignore
        }
        @bridge.call(@bridge.environment(bindings, "window"), "dispatchEvent", [
          @bridge.construct(@bridge.environment(bindings, "CustomEvent"), [
            @bridge.value("moondesk:context-submitted"),
            @bridge.object([
              (
                "detail",
                @bridge.object([
                  ("workspaceId", v_workspace),
                  ("sessionId", v_session),
                  ("clientTurnId", v_turn),
                  ("contexts", @bridge.get(v_submitted, "contexts")),
                  ("prompt", @bridge.get(v_submitted, "value")),
                ]),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_pending, "delete", [v_current_key]) |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.call(v_prompt_drafts.val, "get", [v_current_key]),
                @bridge.get(v_submitted, "value"),
              ),
            ),
          ) {
          @bridge.call(v_prompt_drafts.val, "delete", [v_current_key]) |> ignore
          @bridge.invoke(v_save_stored.val, [
            @bridge.value("moondesk.draft." + @bridge.text(v_current_key) + ""),
            @bridge.value(""),
          ])
          |> ignore
        }
        @bridge.call(v_drafts.val, "set", [
          v_current_key,
          @bridge.call(
            @bridge.alternative(
              @bridge.call(v_drafts.val, "get", [v_current_key]),
              () => @bridge.list([]),
            ),
            "filter",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(v_submitted, "contexts"),
                      "includes",
                      [v_item],
                    ),
                  ),
                )
              }),
            ],
          ),
        ])
        |> ignore
        // The first send assigns a real session ID. Move any edits and
        // selections made while it was in flight along with the new chat.
        let destination = @bridge.invoke(v_context_key.val, [
          v_workspace, v_session,
        ])
        if !@bridge.truth(v_source_session) &&
          !@bridge.equal(destination, v_current_key) {
          let followup = @bridge.call(v_prompt_drafts.val, "get", [
            v_current_key,
          ])
          if @bridge.truth(followup) {
            @bridge.call(v_prompt_drafts.val, "set", [destination, followup])
            |> ignore
            @bridge.invoke(v_save_stored.val, [
              @bridge.value("moondesk.draft." + @bridge.text(destination)),
              followup,
            ])
            |> ignore
            @bridge.call(v_prompt_drafts.val, "delete", [v_current_key])
            |> ignore
            @bridge.invoke(v_save_stored.val, [
              @bridge.value("moondesk.draft." + @bridge.text(v_current_key)),
              @bridge.value(""),
            ])
            |> ignore
          }
          let remaining = @bridge.call(v_drafts.val, "get", [v_current_key])
          if @bridge.truth(@bridge.get(remaining, "length")) {
            @bridge.call(v_drafts.val, "set", [destination, remaining])
            |> ignore
            @bridge.invoke(v_save_stored.val, [
              @bridge.value("moondesk.contexts." + @bridge.text(destination)),
              remaining,
            ])
            |> ignore
            @bridge.call(v_drafts.val, "set", [v_current_key, @bridge.list([])])
            |> ignore
          }
        }
        @bridge.invoke(v_save_stored.val, [
          @bridge.value("moondesk.contexts." + @bridge.text(v_current_key) + ""),
          @bridge.call(v_drafts.val, "get", [v_current_key]),
        ])
        |> ignore
        ({
          v_history_cursor.val = @bridge.value(
            -@bridge.number(@bridge.value(1)),
          )
          v_history_cursor.val
        })
        |> ignore
        @bridge.invoke(v_render_contexts.val, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(@bridge.environment(bindings, "window"), "addEventListener", [
      @bridge.value("moondesk:add-context"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.invoke(v_add_context.val, [@bridge.get(v_event, "detail")])
      }),
    ])
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("input"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.method_if(@bridge.get(v_event, "target"), "matches", [
                    @bridge.value("[data-testid=\"mooncode-input\"]"),
                  ]),
                ),
              ),
            ) {
            return @bridge.missing
          }
          let surface = @bridge.method_if(
            @bridge.get(v_event, "target"),
            "closest",
            [@bridge.value("[data-testid=\"mooncode-center\"]")],
          )
          let v_current_key = @bridge.invoke(
            v_key.val,
            if @bridge.truth(surface) {
              [surface]
            } else {
              []
            },
          )
          let value = @bridge.get(@bridge.get(v_event, "target"), "value")
          @bridge.call(v_prompt_drafts.val, "set", [v_current_key, value])
          |> ignore
          draft_writes.write(@bridge.text(v_current_key), @bridge.text(value))
          // Native field sizing follows edits. Mount and manual drag/reset
          // already apply any explicit height through resizePrompt.
          if !field_sizing {
            @bridge.invoke(v_resize_prompt.val, [@bridge.get(v_event, "target")])
            |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(@bridge.environment(bindings, "window"), "addEventListener", [
      @bridge.value("moondesk:open-code-session"),
      @bridge.value((v_event : @bridge.V) => {
        let v_id : @bridge.V = @bridge.get(
          @bridge.get(v_event, "detail"),
          "sessionId",
        )
        let v_input : @bridge.V = @bridge.call(
          @bridge.environment(bindings, "document"),
          "querySelector",
          [@bridge.value("[data-testid=\"code-session-navigation\"]")],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(@bridge.kind(v_id)),
                    @bridge.value("string"),
                  ),
                ),
                () => @bridge.value(!@bridge.truth(v_id)),
              ),
              () => @bridge.value(!@bridge.truth(v_input)),
            ),
          ) {
          return @bridge.missing
        }
        ({
          v_pending_navigation_draft.val = if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.kind(
                      @bridge.get(@bridge.get(v_event, "detail"), "draft"),
                    ),
                  ),
                  @bridge.value("string"),
                ),
              ),
            ) {
            @bridge.object([
              ("sessionId", v_id),
              ("draft", @bridge.get(@bridge.get(v_event, "detail"), "draft")),
              ("images", @bridge.get(@bridge.get(v_event, "detail"), "images")),
            ])
          } else {
            @bridge.null_value
          }
          v_pending_navigation_draft.val
        })
        |> ignore
        @bridge.put(v_input, "value", v_id) |> ignore
        @bridge.call(v_input, "dispatchEvent", [
          @bridge.construct(@bridge.environment(bindings, "Event"), [
            @bridge.value("input"),
            @bridge.object([("bubbles", @bridge.value(true))]),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.environment(bindings, "window"), "addEventListener", [
      @bridge.value("moondesk:open-workspace"),
      @bridge.value((v_event : @bridge.V) => {
        let v_id : @bridge.V = @bridge.get(
          @bridge.get(v_event, "detail"),
          "workspaceId",
        )
        let v_input : @bridge.V = @bridge.call(
          @bridge.environment(bindings, "document"),
          "querySelector",
          [@bridge.value("[data-testid=\"code-workspace-navigation\"]")],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(@bridge.kind(v_id)),
                    @bridge.value("string"),
                  ),
                ),
                () => @bridge.value(!@bridge.truth(v_id)),
              ),
              () => @bridge.value(!@bridge.truth(v_input)),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(v_input, "value", v_id) |> ignore
        @bridge.call(v_input, "dispatchEvent", [
          @bridge.construct(@bridge.environment(bindings, "Event"), [
            @bridge.value("input"),
            @bridge.object([("bubbles", @bridge.value(true))]),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.environment(bindings, "window"), "addEventListener", [
      @bridge.value("message"),
      @bridge.value((v_event : @bridge.V) => {
        let v_frame : @bridge.V = @bridge.method_if(
          @bridge.invoke(v_root.val, []),
          "querySelector",
          [@bridge.value("[data-testid=\"mooncode-developer-browser-frame\"]")],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_frame)), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_event, "source"),
                    @bridge.get(v_frame, "contentWindow"),
                  ),
                )
              }),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_event, "data"), "protocol"),
                    @bridge.value("moondesk-preview-v1"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_event, "data"), "type"),
                @bridge.value("element-pick-cancelled"),
              ),
            ),
          ) {
          @bridge.invoke(v_announce.val, [
            @bridge.value("Element selection cancelled."),
          ])
          |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_event, "data"), "type"),
                @bridge.value("element-picked"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_item : @bridge.V = @bridge.get(v_event, "data")
        @bridge.invoke(v_add_context.val, [
          @bridge.object([
            ("kind", @bridge.value("browser")),
            (
              "label",
              @bridge.alternative(
                @bridge.alternative(@bridge.get(v_item, "label"), () => {
                  @bridge.get(v_item, "selector")
                }),
                () => @bridge.value("Preview element"),
              ),
            ),
            ("action", @bridge.value("change")),
            (
              "text",
              @bridge.value(
                "Preview: " +
                @bridge.text(@bridge.get(v_item, "url")) +
                "\nElement: " +
                @bridge.text(@bridge.get(v_item, "selector")) +
                "\nRole: " +
                @bridge.text(@bridge.get(v_item, "role")) +
                "\nText: " +
                @bridge.text(@bridge.get(v_item, "text")) +
                "\nMarkup:\n" +
                @bridge.text(@bridge.get(v_item, "html")) +
                "",
              ),
            ),
            (
              "workspaceId",
              @bridge.get(@bridge.invoke(v_identity.val, []), "workspace"),
            ),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("focusin"),
        @bridge.value((event : @bridge.V) => {
          if @bridge.text(@bridge.get(v_last_selection.val, "kind")) == "code" &&
            !@bridge.truth(
              @bridge.method_if(@bridge.get(event, "target"), "closest", [
                @bridge.value(
                  ".source-editor-workbench, .code-selection-actions, .code-workbench-actions",
                ),
              ]),
            ) {
            @bridge.invoke(v_show_selection_actions.val, [@bridge.null_value])
            |> ignore
          }
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("select"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.invoke(v_show_selection_actions.val, [
            @bridge.invoke(v_capture_selection.val, [
              @bridge.get(v_event, "target"),
            ]),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("mouseup"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_event, "target"), "closest", [
                    @bridge.value(
                      ".code-selection-actions, .code-workbench-actions",
                    ),
                  ]),
                ),
              ),
            ) {
            @bridge.invoke(v_show_selection_actions.val, [
              @bridge.invoke(v_capture_selection.val, [
                @bridge.get(v_event, "target"),
              ]),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("keydown"),
        @bridge.value((v_event : @bridge.V) => {
          let key = @bridge.get(v_event, "key")
          if !@bridge.equal(key, @bridge.value("ArrowUp")) &&
            !@bridge.equal(key, @bridge.value("ArrowDown")) {
            return @bridge.missing
          }
          let v_input : @bridge.V = @bridge.get(v_event, "target")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(
                              @bridge.get(
                                @bridge.environment(
                                  bindings, "HTMLTextAreaElement",
                                ),
                                "prototype",
                              ),
                              "isPrototypeOf",
                              [v_input],
                            ),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(v_input, "matches", [
                                @bridge.value(
                                  "[data-testid=\"mooncode-input\"]",
                                ),
                              ]),
                            ),
                          )
                        },
                      ),
                      () => @bridge.get(v_event, "isComposing"),
                    ),
                    () => @bridge.get(v_event, "shiftKey"),
                  ),
                  () => @bridge.get(v_event, "ctrlKey"),
                ),
                () => @bridge.get(v_event, "metaKey"),
              ),
            ) {
            return @bridge.missing
          }
          let v_history : @bridge.V = @bridge.invoke(v_read_stored.val, [
            @bridge.value(
              "moondesk.prompts." +
              @bridge.text(
                @bridge.get(@bridge.invoke(v_identity.val, []), "workspace"),
              ) +
              "",
            ),
            @bridge.list([]),
          ])
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_event, "key"),
                        @bridge.value("ArrowUp"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_input, "selectionStart"),
                          @bridge.value(0),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_input, "selectionEnd"),
                        @bridge.value(0),
                      ),
                    )
                  },
                ),
                () => @bridge.get(v_history, "length"),
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_history_cursor.val,
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ),
                ),
              ) {
              ({
                v_history_draft = @bridge.get(v_input, "value")
                v_history_draft
              })
              |> ignore
            }
            ({
              v_history_cursor.val = @bridge.call(
                @bridge.environment(bindings, "Math"),
                "min",
                [
                  @bridge.add(v_history_cursor.val, @bridge.value(1)),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_history, "length")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ],
              )
              v_history_cursor.val
            })
            |> ignore
            @bridge.invoke(v_write_prompt.val, [
              @bridge.get(v_history, @bridge.text(v_history_cursor.val)),
            ])
            |> ignore
            @bridge.call(v_input, "setSelectionRange", [
              @bridge.value(0),
              @bridge.value(0),
            ])
            |> ignore
          } else if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("ArrowDown"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_history_cursor.val,
                        @bridge.value(0),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_input, "selectionStart"),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            ({
              v_history_cursor.val = @bridge.value(
                @bridge.number(v_history_cursor.val) -
                @bridge.number(@bridge.value(1)),
              )
              v_history_cursor.val
            })
            |> ignore
            @bridge.invoke(v_write_prompt.val, [
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_history_cursor.val, @bridge.value(0), "<"),
                  ),
                ) {
                v_history_draft
              } else {
                @bridge.get(v_history, @bridge.text(v_history_cursor.val))
              },
            ])
            |> ignore
            @bridge.call(v_input, "setSelectionRange", [
              @bridge.value(0),
              @bridge.value(0),
            ])
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.value(true),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.construct(@bridge.environment(bindings, "MutationObserver"), [
        @observers.outside_transcript(v_schedule_enhance.val),
      ]),
      "observe",
      [
        @bridge.alternative(
          @bridge.call(
            @bridge.environment(bindings, "document"),
            "getElementById",
            [@bridge.value("app")],
          ),
          () => @bridge.get(@bridge.environment(bindings, "document"), "body"),
        ),
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("subtree", @bridge.value(true)),
          ("attributes", @bridge.value(true)),
          (
            "attributeFilter",
            @bridge.list([
              @bridge.value("data-session-id"),
              @bridge.value("data-workspace-id"),
              @bridge.value("data-opened-file"),
              @bridge.value("data-source-path"),
            ]),
          ),
        ]),
      ],
    )
    |> ignore
    @bridge.invoke(v_schedule_enhance.val, []) |> ignore
  }
  // Return instance-local diagnostics only to an explicitly supplied observer.
  let observer = @bridge.get(bindings, "observe")
  if @bridge.present(observer) {
    @bridge.invoke(observer, [
      @bridge.object([("syncPanelTabs", v_sync_panel_tabs.val)]),
    ])
    |> ignore
  }

  @bridge.object([
    ("initialWorkbenchLayout", v_initial_workbench_layout.val),
    ("fileEntryLayout", v_file_entry_layout.val),
    ("navigateTabList", v_navigate_tab_list.val),
    ("contextKey", v_context_key.val),
    ("normalizeCodeContext", v_normalize_code_context.val),
    ("composeCodeContext", v_compose_code_context.val),
    ("addContextToList", v_add_context_to_list.val),
    ("resizePrompt", v_resize_prompt.val),
  ])
}
