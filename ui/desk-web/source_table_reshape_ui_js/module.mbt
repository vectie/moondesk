///|
/// ui/rabbita-desk/source-table-reshape-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_identity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_supported : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_separator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_blocked : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_settings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_invalidate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_table_reshape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_table_reshape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_table_reshape : Ref[@bridge.V] = Ref(@bridge.missing)
  v_clear.val = @bridge.value((
    v_panel : @bridge.V,
    v_state : @bridge.V,
    v_message : @bridge.V,
  ) => {
    @bridge.put(v_state, "plan", @bridge.null_value) |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("apply")]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("preview")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("status")]),
      "textContent",
      v_message,
    )
    |> ignore
    @bridge.missing
  })
  v_invalidate.val = @bridge.value((
    v_panel : @bridge.V,
    v_state : @bridge.V,
    v_message : @bridge.V,
  ) => {
    @bridge.invoke(v_clear.val, [v_panel, v_state, v_message]) |> ignore
    @bridge.put(v_state, "undo", @bridge.null_value) |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("undo")]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.missing
  })
  v_sync_table_reshape.val = @bridge.value((v_parts : @bridge.V) => {
    let mut v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-table-reshape]")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.invoke(v_supported.val, [v_parts])),
        ),
      ) {
      if @bridge.truth(v_panel) {
        @bridge.put(v_panel, "hidden", @bridge.value(true)) |> ignore
        @bridge.call(v_states.val, "delete", [v_panel]) |> ignore
      }
      return @bridge.missing
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_panel))) {
      ({
        v_panel = @bridge.call(@bridge.global("document"), "createElement", [
          @bridge.value("section"),
        ])
        v_panel
      })
      |> ignore
      @bridge.call(v_panel, "setAttribute", [
        @bridge.value("data-table-reshape"),
        @bridge.value(""),
      ])
      |> ignore
      let v_heading : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("h3")],
      )
      @bridge.put(
        v_heading,
        "textContent",
        @bridge.value("Reshape draft columns into rows"),
      )
      |> ignore
      @bridge.call(v_panel, "append", [v_heading]) |> ignore
      let v_help : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("p")],
      )
      @bridge.put(
        v_help,
        "textContent",
        @bridge.value(
          "Choose exact measurement columns; unchecked columns remain identifiers. Enter variable and value output names. Preview shows every output record in source-record then source-column order, retaining blanks and literal text. Apply edits only this unsaved CSV/TSV draft; Save is your choice. Output quotes cells and uses LF. Limits: 512 KiB input/output, 100 input/output records, 32 input/output columns. Source record numbers include the header as record 1, not physical lines. Spreadsheet apps may reinterpret exported formula-like text.",
        ),
      )
      |> ignore
      @bridge.call(v_panel, "append", [v_help]) |> ignore
      let v_measures : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("fieldset")],
      )
      @bridge.call(v_measures, "setAttribute", [
        @bridge.value("data-table-reshape-measures"),
        @bridge.value(""),
      ])
      |> ignore
      let v_legend : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("legend")],
      )
      @bridge.put(v_legend, "textContent", @bridge.value("Measurement columns"))
      |> ignore
      @bridge.call(v_measures, "append", [v_legend]) |> ignore
      @bridge.call(v_panel, "append", [v_measures]) |> ignore
      for
        item_2616 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("variable"),
              @bridge.value("Variable output name"),
            ]),
            @bridge.list([
              @bridge.value("value"),
              @bridge.value("Value output name"),
            ]),
          ]),
        ) {
        let group_2627 : @bridge.V = item_2616
        let v_name : @bridge.V = @bridge.get(group_2627, "0")
        let v_label : @bridge.V = @bridge.get(group_2627, "1")
        let v_wrapper : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("label")],
        )
        let v_input : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("input")],
        )
        @bridge.put(
          v_wrapper,
          "textContent",
          @bridge.add(v_label, @bridge.value(" ")),
        )
        |> ignore
        @bridge.put(v_input, "type", @bridge.value("text")) |> ignore
        @bridge.call(v_input, "setAttribute", [
          @bridge.value("data-table-reshape-" + @bridge.text(v_name) + ""),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.call(v_input, "setAttribute", [
          @bridge.value("aria-label"),
          v_label,
        ])
        |> ignore
        @bridge.call(v_wrapper, "append", [v_input]) |> ignore
        @bridge.call(v_panel, "append", [v_wrapper]) |> ignore
      }
      for
        item_3025 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("review"),
              @bridge.value("Preview reshape"),
            ]),
            @bridge.list([
              @bridge.value("apply"),
              @bridge.value("Apply to unsaved draft"),
            ]),
            @bridge.list([
              @bridge.value("cancel"),
              @bridge.value("Cancel preview"),
            ]),
            @bridge.list([@bridge.value("undo"), @bridge.value("Undo reshape")]),
          ]),
        ) {
        let group_3036 : @bridge.V = item_3025
        let v_name : @bridge.V = @bridge.get(group_3036, "0")
        let v_label : @bridge.V = @bridge.get(group_3036, "1")
        let v_control : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_control, "type", @bridge.value("button")) |> ignore
        @bridge.put(
          @bridge.get(v_control, "dataset"),
          "action",
          @bridge.value("source-table-reshape-" + @bridge.text(v_name) + ""),
        )
        |> ignore
        @bridge.put(v_control, "textContent", v_label) |> ignore
        @bridge.call(v_panel, "append", [v_control]) |> ignore
      }
      for
        item_3380 in @bridge.entries(
          @bridge.list([@bridge.value("status"), @bridge.value("preview")]),
        ) {
        let v_name : @bridge.V = item_3380
        let v_item : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_name, @bridge.value("status"))),
              ) {
              @bridge.value("p")
            } else {
              @bridge.value("pre")
            },
          ],
        )
        @bridge.call(v_item, "setAttribute", [
          @bridge.value("data-table-reshape-" + @bridge.text(v_name) + ""),
          @bridge.value(""),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_name, @bridge.value("status"))),
          ) {
          @bridge.call(v_item, "setAttribute", [
            @bridge.value("role"),
            @bridge.value("status"),
          ])
          |> ignore
        }
        @bridge.call(v_panel, "append", [v_item]) |> ignore
      }
      @bridge.call(@bridge.get(v_parts, "surface"), "append", [v_panel])
      |> ignore
    }
    @bridge.put(v_panel, "hidden", @bridge.value(false)) |> ignore
    let mut v_state : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_state)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_state, "identity"),
                @bridge.invoke(v_identity.val, [v_parts]),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_state, "editor"),
                @bridge.get(v_parts, "editor"),
              ),
            )
          },
        ),
      ) {
      ({
        v_state = @bridge.object([
          ("identity", @bridge.invoke(v_identity.val, [v_parts])),
          ("editor", @bridge.get(v_parts, "editor")),
          ("text", @bridge.null_value),
          ("blocked", @bridge.invoke(v_blocked.val, [v_parts])),
          ("plan", @bridge.null_value),
          ("undo", @bridge.null_value),
          ("headers", @bridge.null_value),
          ("settings", @bridge.null_value),
        ])
        v_state
      })
      |> ignore
      @bridge.call(v_states.val, "set", [v_panel, v_state]) |> ignore
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("variable")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("value")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_state, "text"),
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_state, "blocked"),
                @bridge.invoke(v_blocked.val, [v_parts]),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalidate.val, [
        v_panel,
        v_state,
        @bridge.value("Choose measurements and output names, then preview."),
      ])
      |> ignore
      @bridge.put(
        v_state,
        "text",
        @bridge.get(@bridge.get(v_parts, "editor"), "value"),
      )
      |> ignore
      @bridge.put(v_state, "blocked", @bridge.invoke(v_blocked.val, [v_parts]))
      |> ignore
    }
    match
      @bridge.attempt(() => {
        let v_headers : Ref[@bridge.V] = Ref(@bridge.missing)
        v_headers.val = @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
            @bridge.get(@bridge.get(v_parts, "editor"), "value"),
            @bridge.invoke(v_separator.val, [v_parts]),
          ]),
          "headers",
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  v_headers.val,
                ]),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_state, "headers"),
                ]),
              ),
            ),
          ) {
          let v_legend : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("legend")],
          )
          @bridge.put(
            v_legend,
            "textContent",
            @bridge.value("Measurement columns"),
          )
          |> ignore
          @bridge.call(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("measures")]),
            "replaceChildren",
            [v_legend],
          )
          |> ignore
          for item_4606 in @bridge.entries(v_headers.val) {
            let v_name : @bridge.V = item_4606
            let v_label : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("label")],
            )
            let v_input : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("input")],
            )
            @bridge.put(v_input, "type", @bridge.value("checkbox")) |> ignore
            @bridge.call(v_input, "setAttribute", [
              @bridge.value("data-table-reshape-measure"),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.put(v_input, "value", v_name) |> ignore
            @bridge.put(
              v_label,
              "textContent",
              @bridge.add(v_name, @bridge.value(" ")),
            )
            |> ignore
            @bridge.call(v_label, "append", [v_input]) |> ignore
            @bridge.call(
              @bridge.invoke(v_field.val, [v_panel, @bridge.value("measures")]),
              "append",
              [v_label],
            )
            |> ignore
          }
          @bridge.put(v_state, "headers", v_headers.val) |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        @bridge.call(
          @bridge.invoke(v_field.val, [v_panel, @bridge.value("measures")]),
          "replaceChildren",
          [],
        )
        |> ignore
        @bridge.put(v_state, "headers", @bridge.null_value) |> ignore
        @bridge.invoke(v_invalidate.val, [
          v_panel,
          v_state,
          @bridge.invoke(@bridge.global("String"), [
            @bridge.alternative(@bridge.get(v_error, "message"), () => v_error),
          ]),
        ])
        |> ignore
      }
    }
    let v_current_settings : @bridge.V = @bridge.invoke(v_settings.val, [
      v_panel,
    ])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_state, "settings"), @bridge.null_value),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_state, "settings"),
                v_current_settings,
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalidate.val, [
        v_panel,
        v_state,
        @bridge.value("Reshape settings changed. Preview again."),
      ])
      |> ignore
    }
    @bridge.put(v_state, "settings", v_current_settings) |> ignore
    for
      item_5315 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_panel, "querySelectorAll", [
                @bridge.value("[data-table-reshape-measure]"),
              ]),
            ]),
            @bridge.list([
              @bridge.invoke(v_field.val, [v_panel, @bridge.value("variable")]),
            ]),
            @bridge.list([
              @bridge.invoke(v_field.val, [v_panel, @bridge.value("value")]),
            ]),
          ]),
        ),
      ) {
      let v_input : @bridge.V = item_5315
      @bridge.put(v_input, "disabled", @bridge.invoke(v_blocked.val, [v_parts]))
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("review")]),
      "disabled",
      @bridge.alternative(@bridge.invoke(v_blocked.val, [v_parts]), () => {
        @bridge.value(!@bridge.truth(@bridge.get(v_state, "headers")))
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("apply")]),
      "disabled",
      @bridge.alternative(@bridge.invoke(v_blocked.val, [v_parts]), () => {
        @bridge.value(!@bridge.truth(@bridge.get(v_state, "plan")))
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("undo")]),
      "disabled",
      @bridge.alternative(@bridge.invoke(v_blocked.val, [v_parts]), () => {
        @bridge.value(!@bridge.truth(@bridge.get(v_state, "undo")))
      }),
    )
    |> ignore
    @bridge.missing
  })
  v_change_table_reshape.val = @bridge.value((v_parts : @bridge.V) => {
    let v_panel : @bridge.V = @bridge.method_if(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-table-reshape]")],
    )
    let v_state : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    if @bridge.truth(v_state) {
      @bridge.invoke(v_invalidate.val, [
        v_panel,
        v_state,
        @bridge.value("Reshape settings changed. Preview again."),
      ])
      |> ignore
      @bridge.put(
        v_state,
        "settings",
        @bridge.invoke(v_settings.val, [v_panel]),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_act_table_reshape.val = @bridge.value((
    v_parts : @bridge.V,
    v_action : @bridge.V,
  ) => {
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_replace : Ref[@bridge.V] = Ref(@bridge.missing)
    v_replace.val = @bridge.value((
      v_output : @bridge.V,
      v_restored_selection : @bridge.V,
    ) => {
      let v_before : @bridge.V = @bridge.get(
        @bridge.get(v_parts, "editor"),
        "value",
      )
      let v_selection : @bridge.V = @bridge.list([
        @bridge.get(@bridge.get(v_parts, "editor"), "selectionStart"),
        @bridge.get(@bridge.get(v_parts, "editor"), "selectionEnd"),
        @bridge.get(@bridge.get(v_parts, "editor"), "selectionDirection"),
      ])
      match
        @bridge.attempt(() => {
          @bridge.call(@bridge.get(v_parts, "editor"), "setRangeText", [
            v_output,
            @bridge.value(0),
            @bridge.get(v_before, "length"),
            @bridge.value("select"),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                  v_output,
                ),
              ),
            ) {
            return Some(
              @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value("Editor did not retain the prepared table."),
                ]),
              ),
            )
          }
          if @bridge.truth(v_restored_selection) {
            @bridge.call(
              @bridge.get(v_parts, "editor"),
              "setSelectionRange",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  v_restored_selection,
                ]),
              ]),
            )
            |> ignore
          }
          @bridge.put(v_state.val, "text", v_output) |> ignore
          @bridge.call(@bridge.get(v_parts, "editor"), "dispatchEvent", [
            @bridge.construct(@bridge.global("Event"), [
              @bridge.value("input"),
              @bridge.object([("bubbles", @bridge.value(true))]),
            ]),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                  v_output,
                ),
              ),
            ) {
            return Some(
              @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value(
                    "Draft changed while applying; original draft restored.",
                  ),
                ]),
              ),
            )
          }
          @bridge.call(@bridge.get(v_parts, "editor"), "focus", []) |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.put(@bridge.get(v_parts, "editor"), "value", v_before)
          |> ignore
          @bridge.call(
            @bridge.get(v_parts, "editor"),
            "setSelectionRange",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_selection]),
            ]),
          )
          |> ignore
          @bridge.put(v_state.val, "text", v_before) |> ignore
          @bridge.invoke(v_sync_table_reshape.val, [v_parts]) |> ignore
          return @bridge.throw_error(v_error)
        }
      }
      return v_selection
    })
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_parts)), () => {
          @bridge.value(
            !@bridge.truth(@bridge.invoke(v_supported.val, [v_parts])),
          )
        }),
      ) {
      return @bridge.missing
    }
    @bridge.invoke(v_sync_table_reshape.val, [v_parts]) |> ignore
    let v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-table-reshape]")],
    )
    v_state.val = @bridge.call(v_states.val, "get", [v_panel])
    let v_kind : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_action, "dataset"), "action"),
      "slice",
      [@bridge.get(@bridge.value("source-table-reshape-"), "length")],
    )
    if @bridge.truth(@bridge.invoke(v_blocked.val, [v_parts])) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("cancel"))),
      ) {
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_state.val,
        @bridge.value("Preview cancelled. Draft unchanged."),
      ])
      |> ignore
      return @bridge.missing
    }
    let v_args : @bridge.V = @bridge.value(() => {
      @bridge.list([
        @bridge.get(@bridge.get(v_parts, "editor"), "value"),
        @bridge.invoke(v_separator.val, [v_parts]),
        @bridge.call(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_panel, "querySelectorAll", [
                    @bridge.value("[data-table-reshape-measure]"),
                  ]),
                ]),
              ]),
            ),
            "filter",
            [
              @bridge.value((v_input : @bridge.V) => {
                @bridge.get(v_input, "checked")
              }),
            ],
          ),
          "map",
          [
            @bridge.value((v_input : @bridge.V) => @bridge.get(v_input, "value")),
          ],
        ),
        @bridge.get(
          @bridge.invoke(v_field.val, [v_panel, @bridge.value("variable")]),
          "value",
        ),
        @bridge.get(
          @bridge.invoke(v_field.val, [v_panel, @bridge.value("value")]),
          "value",
        ),
      ])
    })
    match
      @bridge.attempt(() => {
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("review"))),
          ) {
          @bridge.put(
            v_state.val,
            "plan",
            @bridge.invoke(
              @bridge.get(bindings, "prepareTableReshape"),
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.invoke(v_args, []),
                ]),
              ]),
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("preview")]),
            "textContent",
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.get(@bridge.get(v_state.val, "plan"), "preview"),
              @bridge.null_value,
              @bridge.value(2),
            ]),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("status")]),
            "textContent",
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.get(@bridge.get(v_state.val, "plan"), "count"),
              ) +
              " output records, " +
              @bridge.text(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_state.val, "plan"), "preview"),
                    "headers",
                  ),
                  "length",
                ),
              ) +
              " columns, " +
              @bridge.text(
                @bridge.get(@bridge.get(v_state.val, "plan"), "bytes"),
              ) +
              " UTF-8 bytes. All records shown. Review before Apply.",
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_button.val, [v_panel, @bridge.value("apply")]),
            "disabled",
            @bridge.value(false),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("apply"))),
          ) {
          let v_output : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "applyTableReshape"),
            @bridge.spread([
              @bridge.list([@bridge.get(v_state.val, "plan")]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.invoke(v_args, []),
              ]),
            ]),
          )
          let v_before : @bridge.V = @bridge.get(
            @bridge.get(v_parts, "editor"),
            "value",
          )
          let v_selection : @bridge.V = @bridge.invoke(v_replace.val, [v_output])
          @bridge.put(
            v_state.val,
            "undo",
            @bridge.object([
              ("before", v_before),
              ("after", v_output),
              ("selection", v_selection),
            ]),
          )
          |> ignore
          @bridge.invoke(v_clear.val, [
            v_panel,
            v_state.val,
            @bridge.value(
              "Reshape applied to unsaved draft. Save explicitly to persist.",
            ),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v_button.val, [v_panel, @bridge.value("undo")]),
            "disabled",
            @bridge.value(false),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("undo"))),
          ) {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "undo"))),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                      @bridge.get(@bridge.get(v_state.val, "undo"), "after"),
                    ),
                  )
                },
              ),
            ) {
            return Some(
              @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value("Draft changed; scoped undo is unavailable."),
                ]),
              ),
            )
          }
          @bridge.invoke(v_replace.val, [
            @bridge.get(@bridge.get(v_state.val, "undo"), "before"),
            @bridge.get(@bridge.get(v_state.val, "undo"), "selection"),
          ])
          |> ignore
          @bridge.put(v_state.val, "undo", @bridge.null_value) |> ignore
          @bridge.invoke(v_clear.val, [
            v_panel,
            v_state.val,
            @bridge.value("Original draft and selection restored."),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v_button.val, [v_panel, @bridge.value("undo")]),
            "disabled",
            @bridge.value(true),
          )
          |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        @bridge.invoke(v_invalidate.val, [
          v_panel,
          v_state.val,
          @bridge.invoke(@bridge.global("String"), [
            @bridge.alternative(@bridge.get(v_error, "message"), () => v_error),
          ]),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_states.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_field.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-table-reshape-" + @bridge.text(v_name) + "]"),
    ])
  })
  v_button.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value(
        "[data-action=\"source-table-reshape-" + @bridge.text(v_name) + "\"]",
      ),
    ])
  })
  v_identity.val = @bridge.value((v_parts : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.list([
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
            "workspaceId",
          ),
          () => @bridge.value(""),
        ),
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
            "sourcePath",
          ),
          () => @bridge.value(""),
        ),
      ]),
    ])
  })
  v_supported.val = @bridge.value((v_parts : @bridge.V) => {
    @bridge.call(
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("\\.(csv|tsv)$"),
        @bridge.value("i"),
      ]),
      "test",
      [
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
            "sourcePath",
          ),
          () => @bridge.value(""),
        ),
      ],
    )
  })
  v_separator.val = @bridge.value((v_parts : @bridge.V) => {
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\.tsv$"),
            @bridge.value("i"),
          ]),
          "test",
          [
            @bridge.alternative(
              @bridge.get(
                @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
                "sourcePath",
              ),
              () => @bridge.value(""),
            ),
          ],
        ),
      ) {
      @bridge.value("\t")
    } else {
      @bridge.value(",")
    }
  })
  v_blocked.val = @bridge.value((v_parts : @bridge.V) => {
    @bridge.invoke(@bridge.global("Boolean"), [
      @bridge.alternative(
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
        () => @bridge.get(@bridge.get(v_parts, "editor"), "readOnly"),
      ),
    ])
  })
  v_settings.val = @bridge.value((v_panel : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.list([
        @bridge.call(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_panel, "querySelectorAll", [
                    @bridge.value("[data-table-reshape-measure]"),
                  ]),
                ]),
              ]),
            ),
            "filter",
            [
              @bridge.value((v_input : @bridge.V) => {
                @bridge.get(v_input, "checked")
              }),
            ],
          ),
          "map",
          [
            @bridge.value((v_input : @bridge.V) => @bridge.get(v_input, "value")),
          ],
        ),
        @bridge.get(
          @bridge.invoke(v_field.val, [v_panel, @bridge.value("variable")]),
          "value",
        ),
        @bridge.get(
          @bridge.invoke(v_field.val, [v_panel, @bridge.value("value")]),
          "value",
        ),
      ]),
    ])
  })
  @bridge.object([
    ("syncTableReshape", v_sync_table_reshape.val),
    ("changeTableReshape", v_change_table_reshape.val),
    ("actTableReshape", v_act_table_reshape.val),
  ])
}
