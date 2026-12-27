///|
fn sync_code_outline(
  bindings : @bridge.V,
  v_sync_code_outline : Ref[@bridge.V],
  v_semantic_context : Ref[@bridge.V],
  v_outline_cache : Ref[@bridge.V],
) -> Unit {
  v_sync_code_outline.val = @bridge.value((v_parts : @bridge.V) => {
    // The outline is local to Edit tools. Closed drawers do not need a
    // declaration scan or a fresh list of buttons on each keystroke.
    let tools = source_query(
      @bridge.get(v_parts, "surface"),
      ".source-edit-tools",
    )
    if @bridge.present(tools) && !@bridge.truth(@bridge.get(tools, "open")) {
      return @bridge.missing
    }
    let v_filter : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_entries : Ref[@bridge.V] = Ref(@bridge.missing)
    let mut v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-code-outline]")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_panel))) {
      ({
        v_panel = @bridge.call(@bridge.global("document"), "createElement", [
          @bridge.value("div"),
        ])
        v_panel
      })
      |> ignore
      @bridge.call(v_panel, "setAttribute", [
        @bridge.value("data-code-outline"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(v_panel, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Local code declaration outline"),
      ])
      |> ignore
      let v_filter : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("input")],
      )
      @bridge.call(v_filter, "setAttribute", [
        @bridge.value("data-code-outline-filter"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.put(v_filter, "placeholder", @bridge.value("Filter declarations"))
      |> ignore
      @bridge.call(v_filter, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Filter local code declarations"),
      ])
      |> ignore
      let v_status : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("p")],
      )
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("data-code-outline-status"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      let v_list : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.call(v_list, "setAttribute", [
        @bridge.value("data-code-outline-list"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(v_panel, "append", [v_filter, v_status, v_list]) |> ignore
      let v_tools : @bridge.V = @bridge.alternative(
        @bridge.call(@bridge.get(v_parts, "surface"), "querySelector", [
          @bridge.value(".source-edit-tools .source-quiet-disclosure-body"),
        ]),
        () => @bridge.get(v_parts, "surface"),
      )
      @bridge.call(v_tools, "append", [v_panel]) |> ignore
    }
    v_filter.val = @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-code-outline-filter]"),
    ])
    let v_context : @bridge.V = @bridge.invoke(v_semantic_context.val, [v_parts])
    let v_identity : @bridge.V = @bridge.value(
      "" +
      @bridge.text(@bridge.get(v_context, "workspaceId")) +
      "\u{0000}" +
      @bridge.text(@bridge.get(v_context, "path")) +
      "",
    )
    let v_previous : @bridge.V = @bridge.call(v_outline_cache.val, "get", [
      v_panel,
    ])
    if @bridge.truth(
        @bridge.and_then(v_previous, () => {
          @bridge.value(
            !@bridge.equal(@bridge.get(v_previous, "identity"), v_identity),
          )
        }),
      ) {
      @bridge.put(v_filter.val, "value", @bridge.value("")) |> ignore
    }
    let editor = @bridge.get(v_parts, "editor")
    let text = @bridge.get(editor, "value")
    let language = @bridge.get(v_parts, "language")
    let disabled = @bridge.get(editor, "disabled")
    let filter = @bridge.get(v_filter.val, "value")
    let unchanged = @bridge.present(v_previous) &&
      @bridge.equal(@bridge.get(v_previous, "identity"), v_identity) &&
      @bridge.equal(@bridge.get(v_previous, "language"), language) &&
      @bridge.equal(@bridge.get(v_previous, "text"), text)
    if unchanged &&
      @bridge.equal(@bridge.get(v_previous, "disabled"), disabled) &&
      @bridge.equal(@bridge.get(v_previous, "filter"), filter) {
      return @bridge.missing
    }
    let v_outline = if unchanged {
      @bridge.get(v_previous, "outline")
    } else {
      @bridge.invoke(@bridge.get(bindings, "codeOutline"), [text, language])
    }
    let entries = @bridge.get(v_outline, "entries")
    let query = @bridge.text(filter).to_lower()
    v_entries.val = if query == "" {
      entries
    } else {
      @bridge.call(entries, "filter", [
        @bridge.value((entry : @bridge.V) => {
          @bridge.text(@bridge.get(entry, "name")).to_lower().contains(query)
        }),
      ])
    }
    @bridge.put(
      v_panel,
      "hidden",
      @bridge.value(!@bridge.truth(@bridge.get(v_outline, "supported"))),
    )
    |> ignore
    @bridge.put(
      v_filter.val,
      "disabled",
      @bridge.alternative(
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
        () => {
          @bridge.invoke(@bridge.global("Boolean"), [
            @bridge.get(v_outline, "unavailable"),
          ])
        },
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_panel, "querySelector", [
        @bridge.value("[data-code-outline-status]"),
      ]),
      "textContent",
      @bridge.alternative(@bridge.get(v_outline, "unavailable"), () => {
        @bridge.value(
          "Local declaration hints · " +
          @bridge.text(@bridge.get(v_entries.val, "length")) +
          " matching; showing " +
          @bridge.text(
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.get(v_entries.val, "length"),
              @bridge.value(100),
            ]),
          ) +
          ". Not compiler symbols.",
        )
      }),
    )
    |> ignore
    @bridge.call(
      @bridge.call(v_panel, "querySelector", [
        @bridge.value("[data-code-outline-list]"),
      ]),
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.call(v_entries.val, "slice", [
              @bridge.value(0),
              @bridge.value(100),
            ]),
            "map",
            [
              @bridge.value((v_entry : @bridge.V) => {
                let v_button : @bridge.V = @bridge.call(
                  @bridge.global("document"),
                  "createElement",
                  [@bridge.value("button")],
                )
                @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
                @bridge.put(
                  v_button,
                  "className",
                  @bridge.value("secondary-button"),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_button, "dataset"),
                  "action",
                  @bridge.value("source-code-outline-select"),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_button, "dataset"),
                  "codeOutlineStart",
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.get(v_entry, "start"),
                  ]),
                )
                |> ignore
                @bridge.put(
                  v_button,
                  "textContent",
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_entry, "kind")) +
                    " " +
                    @bridge.text(@bridge.get(v_entry, "name")) +
                    " · L" +
                    @bridge.text(@bridge.get(v_entry, "line")) +
                    "",
                  ),
                )
                |> ignore
                @bridge.put(
                  v_button,
                  "disabled",
                  @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
                )
                |> ignore
                return v_button
              }),
            ],
          ),
        ]),
      ]),
    )
    |> ignore
    @bridge.call(v_outline_cache.val, "set", [
      v_panel,
      @bridge.object([
        ("identity", v_identity),
        ("language", language),
        ("disabled", disabled),
        ("filter", filter),
        ("outline", v_outline),
        ("text", text),
        ("entries", v_entries.val),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
}

///|
fn select_code_outline(
  v_select_code_outline : Ref[@bridge.V],
  v_outline_cache : Ref[@bridge.V],
  v_semantic_context : Ref[@bridge.V],
  v_sync_code_outline : Ref[@bridge.V],
  v_reveal_source_location : Ref[@bridge.V],
) -> Unit {
  v_select_code_outline.val = @bridge.value((
    v_parts : @bridge.V,
    v_action : @bridge.V,
  ) => {
    let v_entry : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_parts)), () => {
          @bridge.get(@bridge.get(v_parts, "editor"), "disabled")
        }),
      ) {
      return @bridge.missing
    }
    let v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-code-outline]")],
    )
    let v_snapshot : @bridge.V = @bridge.call(v_outline_cache.val, "get", [
      v_panel,
    ])
    let v_context : @bridge.V = @bridge.invoke(v_semantic_context.val, [v_parts])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_snapshot)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_snapshot, "text"),
                @bridge.get(@bridge.get(v_parts, "editor"), "value"),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_snapshot, "identity"),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_context, "workspaceId")) +
                  "\u{0000}" +
                  @bridge.text(@bridge.get(v_context, "path")) +
                  "",
                ),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_sync_code_outline.val, [v_parts]) |> ignore
      return @bridge.missing
    }
    v_entry.val = @bridge.call(@bridge.get(v_snapshot, "entries"), "find", [
      @bridge.value((v_entry : @bridge.V) => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_entry, "start"),
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(@bridge.get(v_action, "dataset"), "codeOutlineStart"),
            ]),
          ),
        )
      }),
    ])
    if @bridge.truth(v_entry.val) {
      @bridge.invoke(v_reveal_source_location.val, [
        v_parts,
        {
          let object_14352 = @bridge.object([])
          @bridge.put(object_14352, "path", @bridge.get(v_context, "path"))
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_14352,
            v_entry.val,
          ])
          |> ignore
          object_14352
        },
      ])
      |> ignore
    }
    @bridge.missing
  })
}

///|
fn navigation_message(v_navigation_message : Ref[@bridge.V]) -> Unit {
  v_navigation_message.val = @bridge.value((
    v_parts : @bridge.V,
    v_message : @bridge.V,
  ) => {
    let v_status : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-source-navigation-status]")],
    )
    if @bridge.truth(
        @bridge.and_then(v_status, () => {
          @bridge.value(
            !@bridge.equal(@bridge.get(v_status, "textContent"), v_message),
          )
        }),
      ) {
      @bridge.put(v_status, "textContent", v_message) |> ignore
    }
    @bridge.missing
  })
}

///|
fn sync_navigation(
  v_sync_navigation : Ref[@bridge.V],
  v_navigation : Ref[@bridge.V],
  v_semantic_context : Ref[@bridge.V],
) -> Unit {
  v_sync_navigation.val = @bridge.value((v_parts : @bridge.V) => {
    @bridge.call(v_navigation.val, "context", [
      @bridge.get(
        @bridge.invoke(v_semantic_context.val, [v_parts]),
        "workspaceId",
      ),
    ])
    |> ignore
    let mut v_toolbar : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-source-navigation]")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_toolbar))) {
      ({
        v_toolbar = @bridge.call(@bridge.global("document"), "createElement", [
          @bridge.value("div"),
        ])
        v_toolbar
      })
      |> ignore
      @bridge.put(
        v_toolbar,
        "className",
        @bridge.value("source-editor-toolbar"),
      )
      |> ignore
      @bridge.call(v_toolbar, "setAttribute", [
        @bridge.value("data-source-navigation"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(v_toolbar, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Source location navigation"),
      ])
      |> ignore
      for
        item_27096 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("back"),
              @bridge.value("Back to location"),
            ]),
            @bridge.list([
              @bridge.value("forward"),
              @bridge.value("Forward to location"),
            ]),
            @bridge.list([
              @bridge.value("cancel"),
              @bridge.value("Cancel navigation"),
            ]),
          ]),
        ) {
        let group_27107 : @bridge.V = item_27096
        let v_action : @bridge.V = @bridge.get(group_27107, "0")
        let v_label : @bridge.V = @bridge.get(group_27107, "1")
        let v_button : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
        @bridge.put(v_button, "className", @bridge.value("secondary-button"))
        |> ignore
        @bridge.put(
          @bridge.get(v_button, "dataset"),
          "action",
          @bridge.value("source-navigation-" + @bridge.text(v_action) + ""),
        )
        |> ignore
        @bridge.put(v_button, "textContent", v_label) |> ignore
        @bridge.call(v_toolbar, "append", [v_button]) |> ignore
      }
      let v_input : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("input")],
      )
      @bridge.put(
        @bridge.get(v_input, "dataset"),
        "sourceLocation",
        @bridge.value(""),
      )
      |> ignore
      @bridge.put(v_input, "placeholder", @bridge.value("Line:column"))
      |> ignore
      @bridge.call(v_input, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Go to source line and UTF-16 column"),
      ])
      |> ignore
      @bridge.call(v_toolbar, "append", [v_input]) |> ignore
      let v_go : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_go, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_go, "className", @bridge.value("secondary-button"))
      |> ignore
      @bridge.put(
        @bridge.get(v_go, "dataset"),
        "action",
        @bridge.value("source-navigation-go"),
      )
      |> ignore
      @bridge.put(v_go, "textContent", @bridge.value("Go to location"))
      |> ignore
      @bridge.call(v_toolbar, "append", [v_go]) |> ignore
      let v_status : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("span")],
      )
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("data-source-navigation-status"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      @bridge.call(v_toolbar, "append", [v_status]) |> ignore
      let v_tools : @bridge.V = @bridge.alternative(
        @bridge.call(@bridge.get(v_parts, "surface"), "querySelector", [
          @bridge.value(".source-edit-tools .source-quiet-disclosure-body"),
        ]),
        () => @bridge.get(v_parts, "surface"),
      )
      @bridge.call(v_tools, "append", [v_toolbar]) |> ignore
    }
    let disabled = @bridge.truth(
      @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
    )
    let pending = @bridge.truth(@bridge.get(v_navigation.val, "pending"))
    for direction in ["back", "forward", "cancel", "go"] {
      let button = source_query(
        v_toolbar,
        "[data-action=\"source-navigation-" + direction + "\"]",
      )
      let unavailable = match direction {
        "cancel" => !pending
        "go" => disabled
        _ =>
          disabled ||
          pending ||
          @bridge.number(
            @bridge.get(@bridge.get(v_navigation.val, direction), "length"),
          ) ==
          0
      }
      set_source_disabled(button, unavailable)
    }
    @bridge.missing
  })
}

///|
fn navigate_action(
  bindings : @bridge.V,
  v_navigate_action : Ref[@bridge.V],
  v_navigation : Ref[@bridge.V],
  v_navigation_message : Ref[@bridge.V],
  v_sync_navigation : Ref[@bridge.V],
  v_reveal_source_location : Ref[@bridge.V],
  v_semantic_context : Ref[@bridge.V],
) -> Unit {
  v_navigate_action.val = @bridge.value((
    v_parts : @bridge.V,
    v_action : @bridge.V,
  ) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_action, @bridge.value("cancel"))),
      ) {
      @bridge.call(v_navigation.val, "cancel", []) |> ignore
      @bridge.invoke(v_navigation_message.val, [
        v_parts,
        @bridge.value("Navigation canceled"),
      ])
      |> ignore
      @bridge.invoke(v_sync_navigation.val, [v_parts]) |> ignore
      return @bridge.missing
    }
    if @bridge.truth(@bridge.get(@bridge.get(v_parts, "editor"), "disabled")) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_action, @bridge.value("go"))),
      ) {
      match
        @bridge.attempt(() => {
          let v_location : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "parseSourceLocation"),
            [
              @bridge.get(
                @bridge.call(@bridge.get(v_parts, "surface"), "querySelector", [
                  @bridge.value("[data-source-location]"),
                ]),
                "value",
              ),
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
            ],
          )
          @bridge.invoke(v_reveal_source_location.val, [
            v_parts,
            {
              let object_29090 = @bridge.object([])
              @bridge.put(
                object_29090,
                "path",
                @bridge.get(
                  @bridge.invoke(v_semantic_context.val, [v_parts]),
                  "path",
                ),
              )
              |> ignore
              @bridge.call(@bridge.global("Object"), "assign", [
                object_29090, v_location,
              ])
              |> ignore
              object_29090
            },
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.invoke(v_navigation_message.val, [
            v_parts,
            @bridge.get(v_error, "message"),
          ])
          |> ignore
        }
      }
    } else {
      let v_target : @bridge.V = @bridge.method_if(
        @bridge.get(v_navigation.val, @bridge.text(v_action)),
        "at",
        [@bridge.value(-@bridge.number(@bridge.value(1)))],
      )
      if @bridge.truth(
          @bridge.and_then(v_target, () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_navigation.val, "pending")),
            )
          }),
        ) {
        @bridge.invoke(v_reveal_source_location.val, [
          v_parts, v_target, v_action,
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
}

///|
fn reveal_source_location(
  v_reveal_source_location : Ref[@bridge.V],
  v_semantic_context : Ref[@bridge.V],
  v_navigation : Ref[@bridge.V],
  v_navigation_snapshot : Ref[@bridge.V],
  v_navigation_message : Ref[@bridge.V],
  v_sync_navigation : Ref[@bridge.V],
  v_apply_pending_reveal : Ref[@bridge.V],
) -> Unit {
  v_reveal_source_location.val = @bridge.value((
    v_parts : @bridge.V,
    v_location : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_direction : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("jump")
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_location, "path"))),
          () => @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
        ),
      ) {
      return @bridge.missing
    }
    let v_context : @bridge.V = @bridge.invoke(v_semantic_context.val, [v_parts])
    @bridge.call(v_navigation.val, "context", [
      @bridge.get(v_context, "workspaceId"),
    ])
    |> ignore
    @bridge.call(v_navigation.val, "begin", [
      @bridge.invoke(v_navigation_snapshot.val, [v_parts]),
      v_location,
      v_direction,
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_context, "path"),
            @bridge.get(v_location, "path"),
          ),
        ),
      ) {
      let v_path_input : @bridge.V = @bridge.call(
        @bridge.get(v_parts, "surface"),
        "querySelector",
        [@bridge.value("[data-testid=\"source-path\"]")],
      )
      let v_open : @bridge.V = @bridge.call(
        @bridge.get(v_parts, "surface"),
        "querySelector",
        [@bridge.value("[data-testid=\"source-open\"]")],
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [v_path_input],
              ),
              () => {
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLButtonElement"), "prototype"),
                  "isPrototypeOf",
                  [v_open],
                )
              },
            ),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_open, "disabled"))),
          ),
        ) {
        @bridge.put(v_path_input, "value", @bridge.get(v_location, "path"))
        |> ignore
        @bridge.call(v_path_input, "dispatchEvent", [
          @bridge.construct(@bridge.global("Event"), [
            @bridge.value("input"),
            @bridge.object([("bubbles", @bridge.value(true))]),
          ]),
        ])
        |> ignore
        @bridge.call(v_open, "click", []) |> ignore
        @bridge.invoke(v_navigation_message.val, [
          v_parts,
          @bridge.value(
            "Opening " + @bridge.text(@bridge.get(v_location, "path")) + "…",
          ),
        ])
        |> ignore
      } else {
        @bridge.call(v_navigation.val, "cancel", []) |> ignore
      }
      @bridge.invoke(v_sync_navigation.val, [v_parts]) |> ignore
      return @bridge.missing
    }
    @bridge.invoke(v_apply_pending_reveal.val, [v_parts]) |> ignore
    @bridge.missing
  })
}

///|
/// Only the host input controls editability. Ignore changes to derived
/// buttons and the CodeMirror canvas, including updates from other panels.
fn ignored_source_mutation(record : @bridge.V) -> Bool {
  let target = @bridge.get(record, "target")
  if @bridge.text(@bridge.get(record, "attributeName")) == "disabled" {
    return source_data(target, "testid") != "source-editor-input"
  }
  @bridge.truth(
    @bridge.method_if(target, "closest", [
      @bridge.value(".source-editor-canvas"),
    ]),
  )
}

///|
fn install_source_editor_runtime(
  bindings : @bridge.V,
  detach_editor : () -> Unit,
  v_install_source_editor_runtime : Ref[@bridge.V],
  v_installed : Ref[@bridge.V],
  v_editor_parts : Ref[@bridge.V],
  v_sync_code_outline : Ref[@bridge.V],
  v_navigation : Ref[@bridge.V],
  v_sync_editor : Ref[@bridge.V],
  v_close_completions : Ref[@bridge.V],
  v_remember_position : Ref[@bridge.V],
  v_accept_completion : Ref[@bridge.V],
  v_completion_state : Ref[@bridge.V],
  v_reveal_source_location : Ref[@bridge.V],
  v_select_code_outline : Ref[@bridge.V],
  v_navigate_action : Ref[@bridge.V],
  v_run_compiler_diagnostics : Ref[@bridge.V],
  v_run_definition_lookup : Ref[@bridge.V],
  v_run_references_lookup : Ref[@bridge.V],
  v_show_completions : Ref[@bridge.V],
  v_semantic_context : Ref[@bridge.V],
  v_reveal_local_definition : Ref[@bridge.V],
  v_move_completion : Ref[@bridge.V],
) -> Unit {
  v_install_source_editor_runtime.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_schedule_frame : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value((v_callback : @bridge.V) => {
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [v_callback])
      })
    })
    if @bridge.truth(v_installed.val) {
      return @bridge.missing
    }
    ({
      v_installed.val = @bridge.value(true)
      v_installed.val
    })
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("toggle"),
      @bridge.value((event : @bridge.V) => {
        let tools = @bridge.get(event, "target")
        if @bridge.truth(@bridge.get(tools, "open")) &&
          @bridge.truth(
            @bridge.method_if(tools, "matches", [
              @bridge.value(".source-edit-tools"),
            ]),
          ) {
          let parts = @bridge.invoke(v_editor_parts.val, [tools])
          if @bridge.present(parts) {
            @bridge.invoke(v_sync_code_outline.val, [parts]) |> ignore
          }
        }
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("input"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value("column"),
                    @bridge.value("delimiter"),
                    @bridge.value("part"),
                    @bridge.value("name"),
                    @bridge.value("trim"),
                  ]),
                  "some",
                  [
                    @bridge.value((v_name : @bridge.V) => {
                      @bridge.call(@bridge.get(v_event, "target"), "matches", [
                        @bridge.value(
                          "[data-table-derive-" + @bridge.text(v_name) + "]",
                        ),
                      ])
                    }),
                  ],
                )
              },
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "changeTableDerive"), [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(@bridge.get(v_event, "target"), "matches", [
                  @bridge.value("[data-table-deduplicate-key]"),
                ])
              },
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "changeTableDeduplicate"), [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value("measure"),
                    @bridge.value("variable"),
                    @bridge.value("value"),
                  ]),
                  "some",
                  [
                    @bridge.value((v_name : @bridge.V) => {
                      @bridge.call(@bridge.get(v_event, "target"), "matches", [
                        @bridge.value(
                          "[data-table-reshape-" + @bridge.text(v_name) + "]",
                        ),
                      ])
                    }),
                  ],
                )
              },
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "changeTableReshape"), [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value("field"),
                    @bridge.value("type"),
                    @bridge.value("direction"),
                    @bridge.value("missing"),
                  ]),
                  "some",
                  [
                    @bridge.value((v_name : @bridge.V) => {
                      @bridge.call(@bridge.get(v_event, "target"), "matches", [
                        @bridge.value(
                          "[data-json-order-" + @bridge.text(v_name) + "]",
                        ),
                      ])
                    }),
                  ],
                )
              },
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "changeJsonOrder"), [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value("destination"),
                    @bridge.value("key"),
                    @bridge.value("position"),
                  ]),
                  "some",
                  [
                    @bridge.value((v_name : @bridge.V) => {
                      @bridge.call(@bridge.get(v_event, "target"), "matches", [
                        @bridge.value(
                          "[data-json-copy-" + @bridge.text(v_name) + "]",
                        ),
                      ])
                    }),
                  ],
                )
              },
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "changeJsonCopy"), [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value("destination"),
                    @bridge.value("key"),
                    @bridge.value("position"),
                  ]),
                  "some",
                  [
                    @bridge.value((v_name : @bridge.V) => {
                      @bridge.call(@bridge.get(v_event, "target"), "matches", [
                        @bridge.value(
                          "[data-json-move-" + @bridge.text(v_name) + "]",
                        ),
                      ])
                    }),
                  ],
                )
              },
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "changeJsonMove"), [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(@bridge.get(v_event, "target"), "matches", [
                  @bridge.value("[data-markdown-links-replacement]"),
                ])
              },
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "changeMarkdownLinks"), [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(@bridge.get(v_event, "target"), "matches", [
                  @bridge.value("[data-json-compare-reference]"),
                ])
              },
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "changeJsonComparison"), [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.alternative(
                @bridge.call(
                  @bridge.get(
                    @bridge.global("HTMLTextAreaElement"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [@bridge.get(v_event, "target")],
                ),
                () => {
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                    "isPrototypeOf",
                    [@bridge.get(v_event, "target")],
                  )
                },
              ),
              () => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value("key"),
                    @bridge.value("position"),
                    @bridge.value("value"),
                  ]),
                  "some",
                  [
                    @bridge.value((v_name : @bridge.V) => {
                      @bridge.call(@bridge.get(v_event, "target"), "matches", [
                        @bridge.value(
                          "[data-json-insert-" + @bridge.text(v_name) + "]",
                        ),
                      ])
                    }),
                  ],
                )
              },
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "changeJsonInsertion"), [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(@bridge.get(v_event, "target"), "matches", [
                  @bridge.value("[data-json-replacement]"),
                ])
              },
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "changeJsonReplacement"), [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
              () => {
                @bridge.call(@bridge.get(v_event, "target"), "matches", [
                  @bridge.value("[data-code-outline-filter]"),
                ])
              },
            ),
          ) {
          let v_parts : @bridge.V = @bridge.invoke(v_editor_parts.val, [
            @bridge.get(v_event, "target"),
          ])
          if @bridge.truth(v_parts) {
            @bridge.invoke(v_sync_code_outline.val, [v_parts]) |> ignore
          }
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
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
          @bridge.call(v_navigation.val, "cancel", []) |> ignore
          let v_parts : @bridge.V = @bridge.invoke(v_editor_parts.val, [
            @bridge.get(v_event, "target"),
          ])
          if @bridge.truth(v_parts) {
            @bridge.put(
              @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
              "sourceRuntimeDirty",
              @bridge.value("true"),
            )
            |> ignore
          }
          @bridge.invoke(v_sync_editor.val, [@bridge.get(v_event, "target")])
          |> ignore
          @bridge.invoke(v_close_completions.val, []) |> ignore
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
                @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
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
          @bridge.invoke(v_sync_editor.val, [@bridge.get(v_event, "target")])
          |> ignore
          @bridge.invoke(v_remember_position.val, [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("select"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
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
          @bridge.invoke(v_remember_position.val, [
            @bridge.invoke(v_editor_parts.val, [@bridge.get(v_event, "target")]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        let v_completion : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("Element"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_event, "target")],
            ),
          ) {
          @bridge.call(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("[data-completion-index]"),
          ])
        } else {
          @bridge.null_value
        }
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_completion],
            ),
          ) {
          @bridge.invoke(v_accept_completion.val, [
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(
                @bridge.get(v_completion, "dataset"),
                "completionIndex",
              ),
            ]),
          ])
          |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(v_completion_state.val, () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_event, "target"),
                  @bridge.get(
                    @bridge.get(v_completion_state.val, "parts"),
                    "editor",
                  ),
                ),
              )
            }),
          ) {
          @bridge.invoke(v_close_completions.val, []) |> ignore
        }
        let v_location : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("Element"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_event, "target")],
            ),
          ) {
          @bridge.call(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("[data-semantic-path]"),
          ])
        } else {
          @bridge.null_value
        }
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_location],
            ),
          ) {
          let v_parts : @bridge.V = @bridge.invoke(v_editor_parts.val, [
            v_location,
          ])
          if @bridge.truth(v_parts) {
            @bridge.invoke(v_reveal_source_location.val, [
              v_parts,
              @bridge.object([
                (
                  "path",
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.get(v_location, "dataset"),
                      "semanticPath",
                    ),
                    () => @bridge.value(""),
                  ),
                ),
                (
                  "line",
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.alternative(
                      @bridge.get(
                        @bridge.get(v_location, "dataset"),
                        "semanticLine",
                      ),
                      () => @bridge.value(1),
                    ),
                  ]),
                ),
                (
                  "column",
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.alternative(
                      @bridge.get(
                        @bridge.get(v_location, "dataset"),
                        "semanticColumn",
                      ),
                      () => @bridge.value(1),
                    ),
                  ]),
                ),
              ]),
            ])
            |> ignore
          }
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
            @bridge.value("[data-action]"),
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
            @bridge.call(
              @bridge.get(@bridge.get(v_action, "dataset"), "action"),
              "startsWith",
              [@bridge.value("source-table-derive-")],
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "actTableDerive"), [
            @bridge.invoke(v_editor_parts.val, [v_action]),
            v_action,
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.get(v_action, "dataset"), "action"),
              "startsWith",
              [@bridge.value("source-table-deduplicate-")],
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "actTableDeduplicate"), [
            @bridge.invoke(v_editor_parts.val, [v_action]),
            v_action,
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.get(v_action, "dataset"), "action"),
              "startsWith",
              [@bridge.value("source-table-reshape-")],
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "actTableReshape"), [
            @bridge.invoke(v_editor_parts.val, [v_action]),
            v_action,
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.get(v_action, "dataset"), "action"),
              "startsWith",
              [@bridge.value("source-markdown-links-")],
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "actMarkdownLinks"), [
            @bridge.invoke(v_editor_parts.val, [v_action]),
            v_action,
            v_reveal_source_location.val,
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.get(v_action, "dataset"), "action"),
              "startsWith",
              [@bridge.value("source-json-compare-")],
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "actJsonComparison"), [
            @bridge.invoke(v_editor_parts.val, [v_action]),
            v_action,
            v_reveal_source_location.val,
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.get(v_action, "dataset"), "action"),
              "startsWith",
              [@bridge.value("source-json-")],
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "actJsonExplorer"), [
            @bridge.invoke(v_editor_parts.val, [v_action]),
            v_action,
            v_reveal_source_location.val,
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_action, "dataset"), "action"),
                @bridge.value("source-code-outline-select"),
              ),
            ),
          ) {
          @bridge.invoke(v_select_code_outline.val, [
            @bridge.invoke(v_editor_parts.val, [v_action]),
            v_action,
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.get(v_action, "dataset"), "action"),
              "startsWith",
              [@bridge.value("source-navigation-")],
            ),
          ) {
          @bridge.invoke(v_navigate_action.val, [
            @bridge.invoke(v_editor_parts.val, [v_action]),
            @bridge.call(
              @bridge.get(@bridge.get(v_action, "dataset"), "action"),
              "slice",
              [@bridge.get(@bridge.value("source-navigation-"), "length")],
            ),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_action, "dataset"), "action"),
                  @bridge.value("source-latex-build"),
                ),
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_action, "disabled")))
              },
            ),
          ) {
          let v_parts : @bridge.V = @bridge.invoke(v_editor_parts.val, [
            v_action,
          ])
          if @bridge.truth(v_parts) {
            ({
              @bridge.call(
                @bridge.invoke(
                  @bridge.get(bindings, "load:./moonstem-preview-runtime.js"),
                  [],
                ),
                "then",
                [
                  @bridge.value((v_module : @bridge.V) => {
                    @bridge.call(v_module, "buildMoonStemPreview", [
                      @bridge.get(v_parts, "surface"),
                    ])
                  }),
                ],
              )
              |> ignore
              @bridge.missing
            })
            |> ignore
          }
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_action, "dataset"), "action"),
                @bridge.value("source-compiler-check"),
              ),
            ),
          ) {
          ({
            @bridge.invoke(v_run_compiler_diagnostics.val, [v_action]) |> ignore
            @bridge.missing
          })
          |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_action, "dataset"), "action"),
                @bridge.value("source-go-definition"),
              ),
            ),
          ) {
          ({
            @bridge.invoke(v_run_definition_lookup.val, [v_action]) |> ignore
            @bridge.missing
          })
          |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_action, "dataset"), "action"),
                @bridge.value("source-find-references"),
              ),
            ),
          ) {
          ({
            @bridge.invoke(v_run_references_lookup.val, [v_action]) |> ignore
            @bridge.missing
          })
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        let v_editor : @bridge.V = @bridge.get(v_event, "target")
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                    "isPrototypeOf",
                    [v_editor],
                  ),
                  () => {
                    @bridge.call(v_editor, "matches", [
                      @bridge.value("[data-json-pointer]"),
                    ])
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("Enter"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_event, "isComposing")),
                )
              },
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          let v_parts : @bridge.V = @bridge.invoke(v_editor_parts.val, [
            v_editor,
          ])
          let v_action : @bridge.V = @bridge.method_if(
            @bridge.get(v_parts, "surface"),
            "querySelector",
            [@bridge.value("[data-action=\"source-json-go\"]")],
          )
          if @bridge.truth(v_action) {
            @bridge.invoke(@bridge.get(bindings, "actJsonExplorer"), [
              v_parts,
              v_action,
              v_reveal_source_location.val,
            ])
            |> ignore
          }
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLInputElement"), "prototype"),
                  "isPrototypeOf",
                  [v_editor],
                ),
                () => {
                  @bridge.call(v_editor, "matches", [
                    @bridge.value("[data-source-location]"),
                  ])
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Enter"),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_navigate_action.val, [
            @bridge.invoke(v_editor_parts.val, [v_editor]),
            @bridge.value("go"),
          ])
          |> ignore
          return @bridge.missing
        }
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
                    [v_editor],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_editor, "matches", [
                      @bridge.value("[data-testid=\"source-editor-input\"]"),
                    ]),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(@bridge.get(v_event, "isComposing")) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.alternative(@bridge.get(v_event, "metaKey"), () => {
                    @bridge.get(v_event, "ctrlKey")
                  }),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.call(
                          @bridge.get(v_event, "key"),
                          "toLowerCase",
                          [],
                        ),
                        @bridge.value("g"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_event, "altKey")))
                },
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_event, "shiftKey")))
              },
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.method_if(
            @bridge.method_if(
              @bridge.get(
                @bridge.invoke(v_editor_parts.val, [v_editor]),
                "surface",
              ),
              "querySelector",
              [@bridge.value("[data-source-location]")],
            ),
            "focus",
            [],
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.and_then(@bridge.get(v_event, "altKey"), () => {
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("ArrowLeft"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("ArrowRight"),
                    ),
                  )
                },
              )
            }),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_navigate_action.val, [
            @bridge.invoke(v_editor_parts.val, [v_editor]),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("ArrowLeft"),
                  ),
                ),
              ) {
              @bridge.value("back")
            } else {
              @bridge.value("forward")
            },
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.alternative(@bridge.get(v_event, "metaKey"), () => {
                @bridge.get(v_event, "ctrlKey")
              }),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "code"),
                    @bridge.value("Space"),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_show_completions.val, [v_editor]) |> ignore
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("F12")),
              ),
              () => @bridge.get(v_event, "shiftKey"),
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(
              @bridge.get(
                @bridge.invoke(v_semantic_context.val, [
                  @bridge.invoke(v_editor_parts.val, [v_editor]),
                ]),
                "available",
              ),
            ) {
            ({
              @bridge.invoke(v_run_references_lookup.val, [v_editor]) |> ignore
              @bridge.missing
            })
            |> ignore
          }
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("F12")),
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(
              @bridge.get(
                @bridge.invoke(v_semantic_context.val, [
                  @bridge.invoke(v_editor_parts.val, [v_editor]),
                ]),
                "available",
              ),
            ) {
            ({
              @bridge.invoke(v_run_definition_lookup.val, [v_editor]) |> ignore
              @bridge.missing
            })
            |> ignore
          } else {
            @bridge.invoke(v_reveal_local_definition.val, [v_editor]) |> ignore
          }
        } else if @bridge.truth(
            @bridge.and_then(v_completion_state.val, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("ArrowDown"),
                ),
              )
            }),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_move_completion.val, [@bridge.value(1)]) |> ignore
        } else if @bridge.truth(
            @bridge.and_then(v_completion_state.val, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("ArrowUp"),
                ),
              )
            }),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_move_completion.val, [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.and_then(v_completion_state.val, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Enter"),
                ),
              )
            }),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_accept_completion.val, [
            @bridge.get(v_completion_state.val, "selected"),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.and_then(v_completion_state.val, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Escape"),
                ),
              )
            }),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_close_completions.val, []) |> ignore
        } else if @bridge.truth(
            @bridge.and_then(v_completion_state.val, () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("Tab")),
              )
            }),
          ) {
          @bridge.invoke(v_close_completions.val, []) |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    let mut v_editor_sync_pending : @bridge.V = @bridge.value(false)
    let v_schedule_editor_sync : @bridge.V = @bridge.value(() => {
      if @bridge.truth(v_editor_sync_pending) {
        return @bridge.missing
      }
      ({
        v_editor_sync_pending = @bridge.value(true)
        v_editor_sync_pending
      })
      |> ignore
      @bridge.invoke(v_schedule_frame, [
        @bridge.value(() => {
          ({
            v_editor_sync_pending = @bridge.value(false)
            v_editor_sync_pending
          })
          |> ignore
          detach_editor()
          for
            item_41767 in @bridge.entries(
              @bridge.call(@bridge.global("document"), "querySelectorAll", [
                @bridge.value("[data-testid=\"source-editor-input\"]"),
              ]),
            ) {
            let v_editor : @bridge.V = item_41767
            @bridge.invoke(v_sync_editor.val, [v_editor]) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.missing
    })
    @bridge.call(
      @bridge.construct(@bridge.global("MutationObserver"), [
        @bridge.value((v_records : @bridge.V) => {
          if @observers.transcript_only(v_records) ||
            @bridge.entries(v_records).all(ignored_source_mutation) {
            return @bridge.missing
          }
          for item_41924 in @bridge.entries(v_records) {
            let v_record : @bridge.V = item_41924
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_record, "type"),
                          @bridge.value("attributes"),
                        ),
                      ),
                      () => {
                        @bridge.call(
                          @bridge.get(
                            @bridge.global("HTMLElement"),
                            "prototype",
                          ),
                          "isPrototypeOf",
                          [@bridge.get(v_record, "target")],
                        )
                      },
                    ),
                    () => {
                      @bridge.call(@bridge.get(v_record, "target"), "matches", [
                        @bridge.value("[data-testid=\"source-editor\"]"),
                      ])
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_record, "target"),
                            "dataset",
                          ),
                          "sourceDirty",
                        ),
                        @bridge.value("false"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.put(
                @bridge.get(@bridge.get(v_record, "target"), "dataset"),
                "sourceRuntimeDirty",
                @bridge.value("false"),
              )
              |> ignore
            }
          }
          @bridge.invoke(v_schedule_editor_sync, []) |> ignore
          @bridge.missing
        }),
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
          ("attributes", @bridge.value(true)),
          (
            "attributeFilter",
            @bridge.list([
              @bridge.value("data-source-dirty"),
              @bridge.value("data-source-path"),
              @bridge.value("data-source-ready"),
              @bridge.value("data-source-revision"),
              @bridge.value("data-source-indent"),
              @bridge.value("disabled"),
            ]),
          ),
        ]),
      ],
    )
    |> ignore
    @bridge.invoke(v_schedule_editor_sync, []) |> ignore
    @bridge.missing
  })
}
