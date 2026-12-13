///|
/// ui/rabbita-desk/source-json-replacement-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_edits : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_find : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__p_r_e_v_i_e_w__s_i_z_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_json_replacement_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reset_json_replacement : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_json_replacement : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_json_replacement : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_json_replacement : Ref[@bridge.V] = Ref(@bridge.missing)
  v_create_json_replacement_panel.val = @bridge.value((
    v_panel : @bridge.V,
    v_make_button : @bridge.V,
  ) => {
    let v_section : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.call(v_section, "setAttribute", [
      @bridge.value("data-json-replacement-section"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.put(v_section, "hidden", @bridge.value(true)) |> ignore
    let v_help : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    @bridge.put(
      v_help,
      "textContent",
      @bridge.value(
        "Replace the displayed value with one JSON value. Preview first, then apply to the unsaved draft. Use the source editor Undo/Redo and Save controls.",
      ),
    )
    |> ignore
    let v_replacement : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("textarea")],
    )
    @bridge.call(v_replacement, "setAttribute", [
      @bridge.value("data-json-replacement"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_replacement, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Replacement JSON value"),
    ])
    |> ignore
    @bridge.put(v_replacement, "spellcheck", @bridge.value(false)) |> ignore
    @bridge.put(v_replacement, "rows", @bridge.value(5)) |> ignore
    let v_status : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("data-json-replacement-status"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_before : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("pre")],
    )
    @bridge.call(v_before, "setAttribute", [
      @bridge.value("data-json-replacement-before"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_before, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Before replacement"),
    ])
    |> ignore
    let v_after : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("pre")],
    )
    @bridge.call(v_after, "setAttribute", [
      @bridge.value("data-json-replacement-after"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_after, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("After replacement"),
    ])
    |> ignore
    for item_1421 in @bridge.entries(@bridge.list([v_before, v_after])) {
      let v_preview : @bridge.V = item_1421
      @bridge.put(
        @bridge.get(v_preview, "style"),
        "maxHeight",
        @bridge.value("12rem"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_preview, "style"),
        "overflow",
        @bridge.value("auto"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_preview, "style"),
        "whiteSpace",
        @bridge.value("pre-wrap"),
      )
      |> ignore
    }
    @bridge.call(v_section, "append", [
      v_help,
      v_replacement,
      @bridge.invoke(v_make_button, [
        @bridge.value("replace-review"),
        @bridge.value("Preview replacement"),
      ]),
      @bridge.invoke(v_make_button, [
        @bridge.value("replace-apply"),
        @bridge.value("Apply replacement to draft"),
      ]),
      @bridge.invoke(v_make_button, [
        @bridge.value("replace-cancel"),
        @bridge.value("Cancel replacement"),
      ]),
      v_status,
      v_before,
      v_after,
    ])
    |> ignore
    @bridge.call(v_panel, "append", [v_section]) |> ignore
    @bridge.missing
  })
  v_reset_json_replacement.val = @bridge.value((v_panel : @bridge.V) => {
    @bridge.call(v_edits.val, "delete", [v_panel]) |> ignore
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
      "value",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement-section")]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    @bridge.missing
  })
  v_clear_review.val = @bridge.value((
    v_panel : @bridge.V,
    v_edit : @bridge.V,
    v_message : @bridge.V,
  ) => {
    @bridge.put(v_edit, "plan", @bridge.null_value) |> ignore
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement-before")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement-after")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("apply")]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement-status")]),
      "textContent",
      v_message,
    )
    |> ignore
    @bridge.missing
  })
  v_sync_json_replacement.val = @bridge.value((
    v_parts : @bridge.V,
    v_panel : @bridge.V,
    v_state : @bridge.V,
  ) => {
    let mut v_edit : @bridge.V = @bridge.call(v_edits.val, "get", [v_panel])
    if @bridge.truth(
        @bridge.and_then(v_edit, () => {
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_edit, "identity"),
                @bridge.get(v_state, "identity"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_edit, "pointer"),
                  @bridge.get(v_state, "pointer"),
                ),
              )
            },
          )
        }),
      ) {
      @bridge.call(v_edits.val, "delete", [v_panel]) |> ignore
      ({
        v_edit = @bridge.null_value
        v_edit
      })
      |> ignore
      @bridge.put(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement-section")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_edit)),
    )
    |> ignore
    if @bridge.truth(
        @bridge.and_then(v_edit, () => {
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_edit, "text"),
                @bridge.get(v_state, "text"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_edit, "disabled"),
                  @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
                ),
              )
            },
          )
        }),
      ) {
      @bridge.invoke(v_clear_review.val, [
        v_panel,
        v_edit,
        @bridge.value(
          "Draft or editor availability changed. Preview the replacement again.",
        ),
      ])
      |> ignore
      @bridge.put(v_edit, "text", @bridge.get(v_state, "text")) |> ignore
      @bridge.put(
        v_edit,
        "disabled",
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
      )
      |> ignore
    }
    let v_unavailable : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
      () => @bridge.value(!@bridge.truth(@bridge.get(v_state, "node"))),
    )
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
      "disabled",
      v_unavailable,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("review")]),
      "disabled",
      v_unavailable,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("apply")]),
      "disabled",
      @bridge.alternative(v_unavailable, () => {
        @bridge.value(
          !@bridge.truth(@bridge.get(@bridge.get(v_edit, "plan"), "changed")),
        )
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("cancel")]),
      "disabled",
      @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
    )
    |> ignore
    @bridge.missing
  })
  v_change_json_replacement.val = @bridge.value((v_parts : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
      return @bridge.missing
    }
    let v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-json-explorer]")],
    )
    let v_edit : @bridge.V = @bridge.call(v_edits.val, "get", [v_panel])
    if @bridge.truth(v_edit) {
      @bridge.invoke(v_clear_review.val, [
        v_panel,
        v_edit,
        @bridge.value("Replacement changed. Preview it before applying."),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_act_json_replacement.val = @bridge.value((
    v_parts : @bridge.V,
    v_panel : @bridge.V,
    v_state : @bridge.V,
    v_kind : @bridge.V,
  ) => {
    let mut v_edit : @bridge.V = @bridge.call(v_edits.val, "get", [v_panel])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("open"))),
          () => @bridge.get(v_state, "node"),
        ),
      ) {
      ({
        v_edit = @bridge.object([
          ("identity", @bridge.get(v_state, "identity")),
          ("pointer", @bridge.get(v_state, "pointer")),
          ("text", @bridge.get(v_state, "text")),
          ("disabled", @bridge.value(false)),
          ("plan", @bridge.null_value),
        ])
        v_edit
      })
      |> ignore
      @bridge.call(v_edits.val, "set", [v_panel, v_edit]) |> ignore
      @bridge.put(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
        "value",
        @bridge.call(@bridge.get(v_state, "text"), "slice", [
          @bridge.get(@bridge.get(v_state, "node"), "start"),
          @bridge.get(@bridge.get(v_state, "node"), "end"),
        ]),
      )
      |> ignore
      @bridge.invoke(v_clear_review.val, [
        v_panel,
        v_edit,
        @bridge.value(
          "Editing " +
          @bridge.text(
            @bridge.alternative(@bridge.get(v_state, "pointer"), () => {
              @bridge.value("(root)")
            }),
          ) +
          ". Enter a replacement, then preview it.",
        ),
      ])
      |> ignore
      @bridge.invoke(v_sync_json_replacement.val, [v_parts, v_panel, v_state])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
        "focus",
        [],
      )
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_edit)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_edit, "identity"),
                @bridge.get(v_state, "identity"),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_edit, "pointer"),
                @bridge.get(v_state, "pointer"),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("cancel"))),
      ) {
      @bridge.call(v_edits.val, "delete", [v_panel]) |> ignore
      @bridge.put(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_clear_review.val, [v_panel, v_edit, @bridge.value("")])
      |> ignore
      @bridge.put(
        @bridge.invoke(v_find.val, [
          v_panel,
          @bridge.value("replacement-section"),
        ]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_state, "node"))),
      ) {
      return @bridge.missing
    }
    match
      @bridge.attempt(() => {
        let v_replacement_input : @bridge.V = @bridge.get(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
          "value",
        )
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("review"))),
          ) {
          let v_plan : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "prepareJsonReplacement"),
            [
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
              @bridge.get(v_state, "pointer"),
              v_replacement_input,
            ],
          )
          @bridge.put(v_edit, "plan", v_plan) |> ignore
          @bridge.put(
            @bridge.invoke(v_find.val, [
              v_panel,
              @bridge.value("replacement-before"),
            ]),
            "textContent",
            @bridge.value(
              "Before (" +
              @bridge.text(@bridge.get(v_plan, "beforeType")) +
              "):\n" +
              @bridge.text(
                @bridge.call(@bridge.get(v_plan, "before"), "slice", [
                  @bridge.value(0),
                  v__p_r_e_v_i_e_w__s_i_z_e.val,
                ]),
              ) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_find.val, [
              v_panel,
              @bridge.value("replacement-after"),
            ]),
            "textContent",
            @bridge.value(
              "After (" +
              @bridge.text(@bridge.get(v_plan, "afterType")) +
              "):\n" +
              @bridge.text(
                @bridge.call(@bridge.get(v_plan, "replacement"), "slice", [
                  @bridge.value(0),
                  v__p_r_e_v_i_e_w__s_i_z_e.val,
                ]),
              ) +
              "",
            ),
          )
          |> ignore
          let v_shortened : @bridge.V = @bridge.value(
            @bridge.compare(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.get(@bridge.get(v_plan, "before"), "length"),
                @bridge.get(@bridge.get(v_plan, "replacement"), "length"),
              ]),
              v__p_r_e_v_i_e_w__s_i_z_e.val,
              ">",
            ),
          )
          @bridge.put(
            @bridge.invoke(v_find.val, [
              v_panel,
              @bridge.value("replacement-status"),
            ]),
            "textContent",
            if @bridge.truth(@bridge.get(v_plan, "changed")) {
              @bridge.add(
                @bridge.value(
                  "Preview for " +
                  @bridge.text(
                    @bridge.alternative(@bridge.get(v_state, "pointer"), () => {
                      @bridge.value("(root)")
                    }),
                  ) +
                  ": " +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_plan, "before"), "length"),
                  ) +
                  " → " +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_plan, "replacement"), "length"),
                  ) +
                  " UTF-16 units. Surrounding text is unchanged.",
                ),
                if @bridge.truth(v_shortened) {
                  @bridge.value(
                    " Preview shortened at 4,000 units per value; apply uses the full replacement. Inspect the editor and replacement field for complete values.",
                  )
                } else {
                  @bridge.value("")
                },
              )
            } else {
              @bridge.value(
                "No change: replacement tokens already match the displayed value.",
              )
            },
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_button.val, [v_panel, @bridge.value("apply")]),
            "disabled",
            @bridge.value(!@bridge.truth(@bridge.get(v_plan, "changed"))),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("apply"))),
          ) {
          let v_plan : Ref[@bridge.V] = Ref(@bridge.missing)
          v_plan.val = @bridge.get(v_edit, "plan")
          let v_output : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "applyJsonReplacement"),
            [
              v_plan.val,
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
              @bridge.get(v_state, "pointer"),
              v_replacement_input,
            ],
          )
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_plan.val, "changed"))),
            ) {
            return Some(@bridge.missing)
          }
          @bridge.call(v_edits.val, "delete", [v_panel]) |> ignore
          @bridge.put(
            @bridge.invoke(v_find.val, [v_panel, @bridge.value("replacement")]),
            "value",
            @bridge.value(""),
          )
          |> ignore
          @bridge.invoke(v_clear_review.val, [
            v_panel,
            v_edit,
            @bridge.value(""),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v_find.val, [
              v_panel,
              @bridge.value("replacement-section"),
            ]),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
          let v_selection : @bridge.V = @bridge.list([
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionStart"),
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionEnd"),
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionDirection"),
          ])
          match
            @bridge.attempt(() => {
              @bridge.call(@bridge.get(v_parts, "editor"), "setRangeText", [
                @bridge.get(v_plan.val, "replacement"),
                @bridge.get(v_plan.val, "start"),
                @bridge.get(v_plan.val, "end"),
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
                      @bridge.value(
                        "Editor did not retain the prepared replacement.",
                      ),
                    ]),
                  ),
                )
              }
              None
            }) {
            Ok(Some(result)) => return Some(result)
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.put(
                @bridge.get(v_parts, "editor"),
                "value",
                @bridge.get(v_plan.val, "text"),
              )
              |> ignore
              @bridge.call(
                @bridge.get(v_parts, "editor"),
                "setSelectionRange",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_selection]),
                ]),
              )
              |> ignore
              @bridge.call(v_edits.val, "set", [v_panel, v_edit]) |> ignore
              @bridge.put(
                @bridge.invoke(v_find.val, [
                  v_panel,
                  @bridge.value("replacement"),
                ]),
                "value",
                v_replacement_input,
              )
              |> ignore
              @bridge.put(
                @bridge.invoke(v_find.val, [
                  v_panel,
                  @bridge.value("replacement-section"),
                ]),
                "hidden",
                @bridge.value(false),
              )
              |> ignore
              return Some(@bridge.throw_error(v_error))
            }
          }
          @bridge.call(@bridge.get(v_parts, "editor"), "dispatchEvent", [
            @bridge.construct(@bridge.global("Event"), [
              @bridge.value("input"),
              @bridge.object([("bubbles", @bridge.value(true))]),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_parts, "editor"), "focus", []) |> ignore
          @bridge.put(
            @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
            "textContent",
            @bridge.value(
              "Replaced " +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_state, "pointer"), () => {
                  @bridge.value("(root)")
                }),
              ) +
              " in the unsaved draft. Use Undo to restore it or Save when ready.",
            ),
          )
          |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        @bridge.invoke(v_clear_review.val, [
          v_panel,
          v_edit,
          @bridge.get(v_error, "message"),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_edits.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_find.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-json-" + @bridge.text(v_name) + "]"),
    ])
  })
  v_button.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value(
        "[data-action=\"source-json-replace-" + @bridge.text(v_name) + "\"]",
      ),
    ])
  })
  v__p_r_e_v_i_e_w__s_i_z_e.val = @bridge.value(4000)
  @bridge.object([
    ("createJsonReplacementPanel", v_create_json_replacement_panel.val),
    ("resetJsonReplacement", v_reset_json_replacement.val),
    ("syncJsonReplacement", v_sync_json_replacement.val),
    ("changeJsonReplacement", v_change_json_replacement.val),
    ("actJsonReplacement", v_act_json_replacement.val),
  ])
}
