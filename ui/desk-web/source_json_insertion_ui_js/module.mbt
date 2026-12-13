///|
/// ui/rabbita-desk/source-json-insertion-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_edits : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_json_insertion_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reset_json_insertion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_json_insertion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_json_insertion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_json_insertion : Ref[@bridge.V] = Ref(@bridge.missing)
  v_create_json_insertion_panel.val = @bridge.value((
    v_panel : @bridge.V,
    v_make_button : @bridge.V,
  ) => {
    let v_section : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.call(v_section, "setAttribute", [
      @bridge.value("data-json-insert-section"),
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
        "Insert one member or item into the displayed container. Position is zero-based; the child count appends. Object keys are plain text, including empty keys; existing decoded keys are rejected. Preview, then apply to the unsaved draft and use Undo/Redo or Save.",
      ),
    )
    |> ignore
    @bridge.call(v_section, "append", [v_help]) |> ignore
    for
      item_832 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("key"),
            @bridge.value("input"),
            @bridge.value("New object key (plain text)"),
          ]),
          @bridge.list([
            @bridge.value("position"),
            @bridge.value("input"),
            @bridge.value("Insertion position (zero-based)"),
          ]),
          @bridge.list([
            @bridge.value("value"),
            @bridge.value("textarea"),
            @bridge.value("Inserted JSON value"),
          ]),
        ]),
      ) {
      let group_843 : @bridge.V = item_832
      let v_name : @bridge.V = @bridge.get(group_843, "0")
      let v_tag : @bridge.V = @bridge.get(group_843, "1")
      let v_label : @bridge.V = @bridge.get(group_843, "2")
      let v_item : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [v_tag],
      )
      @bridge.call(v_item, "setAttribute", [
        @bridge.value("data-json-insert-" + @bridge.text(v_name) + ""),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(v_item, "setAttribute", [
        @bridge.value("aria-label"),
        v_label,
      ])
      |> ignore
      @bridge.put(v_item, "placeholder", v_label) |> ignore
      @bridge.put(v_item, "spellcheck", @bridge.value(false)) |> ignore
      @bridge.call(v_section, "append", [v_item]) |> ignore
    }
    @bridge.call(v_section, "append", [
      @bridge.invoke(v_make_button, [
        @bridge.value("insert-review"),
        @bridge.value("Preview insertion"),
      ]),
      @bridge.invoke(v_make_button, [
        @bridge.value("insert-apply"),
        @bridge.value("Apply insertion to draft"),
      ]),
      @bridge.invoke(v_make_button, [
        @bridge.value("insert-cancel"),
        @bridge.value("Cancel insertion"),
      ]),
    ])
    |> ignore
    for
      item_1412 in @bridge.entries(
        @bridge.list([
          @bridge.value("status"),
          @bridge.value("before"),
          @bridge.value("after"),
        ]),
      ) {
      let v_name : @bridge.V = item_1412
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
        @bridge.value("data-json-insert-" + @bridge.text(v_name) + ""),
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
      } else {
        @bridge.call(v_item, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("" + @bridge.text(v_name) + " insertion"),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(v_item, "style"),
          "maxHeight",
          @bridge.value("12rem"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_item, "style"),
          "overflow",
          @bridge.value("auto"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_item, "style"),
          "whiteSpace",
          @bridge.value("pre-wrap"),
        )
        |> ignore
      }
      @bridge.call(v_section, "append", [v_item]) |> ignore
    }
    @bridge.call(v_panel, "append", [v_section]) |> ignore
    @bridge.missing
  })
  v_reset_json_insertion.val = @bridge.value((v_panel : @bridge.V) => {
    @bridge.call(v_edits.val, "delete", [v_panel]) |> ignore
    @bridge.put(
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("section")]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    for
      item_1978 in @bridge.entries(
        @bridge.list([
          @bridge.value("key"),
          @bridge.value("position"),
          @bridge.value("value"),
        ]),
      ) {
      let v_name : @bridge.V = item_1978
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, v_name]),
        "value",
        @bridge.value(""),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_clear.val = @bridge.value((
    v_panel : @bridge.V,
    v_edit : @bridge.V,
    v_message : @bridge.V,
  ) => {
    @bridge.put(v_edit, "plan", @bridge.null_value) |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("apply")]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("status")]),
      "textContent",
      v_message,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("before")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("after")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.missing
  })
  v_sync_json_insertion.val = @bridge.value((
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
      @bridge.invoke(v_reset_json_insertion.val, [v_panel]) |> ignore
      ({
        v_edit = @bridge.null_value
        v_edit
      })
      |> ignore
    }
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
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_edit,
        @bridge.value(
          "Draft or editor availability changed. Preview the insertion again.",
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
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([@bridge.value("object"), @bridge.value("array")]),
              "includes",
              [@bridge.get(@bridge.get(v_state, "node"), "type")],
            ),
          ),
        )
      },
    )
    @bridge.put(
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("section")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_edit)),
    )
    |> ignore
    for
      item_2892 in @bridge.entries(
        @bridge.list([
          @bridge.value("key"),
          @bridge.value("position"),
          @bridge.value("value"),
        ]),
      ) {
      let v_name : @bridge.V = item_2892
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, v_name]),
        "disabled",
        @bridge.alternative(v_unavailable, () => {
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_name, @bridge.value("key"))),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_state, "node"), "type"),
                  @bridge.value("object"),
                ),
              )
            },
          )
        }),
      )
      |> ignore
    }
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
        @bridge.value(!@bridge.truth(@bridge.get(v_edit, "plan")))
      }),
    )
    |> ignore
    @bridge.missing
  })
  v_change_json_insertion.val = @bridge.value((v_parts : @bridge.V) => {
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
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_edit,
        @bridge.value("Insertion changed. Preview it before applying."),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_act_json_insertion.val = @bridge.value((
    v_parts : @bridge.V,
    v_panel : @bridge.V,
    v_state : @bridge.V,
    v_kind : @bridge.V,
  ) => {
    let mut v_edit : @bridge.V = @bridge.call(v_edits.val, "get", [v_panel])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("open"))),
          () => {
            @bridge.call(
              @bridge.list([@bridge.value("object"), @bridge.value("array")]),
              "includes",
              [@bridge.get(@bridge.get(v_state, "node"), "type")],
            )
          },
        ),
      ) {
      ({
        v_edit = @bridge.object([
          ("identity", @bridge.get(v_state, "identity")),
          ("pointer", @bridge.get(v_state, "pointer")),
          ("text", @bridge.get(v_state, "text")),
          ("disabled", @bridge.get(@bridge.get(v_parts, "editor"), "disabled")),
          ("plan", @bridge.null_value),
        ])
        v_edit
      })
      |> ignore
      @bridge.call(v_edits.val, "set", [v_panel, v_edit]) |> ignore
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("key")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("position")]),
        "value",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.get(
            @bridge.get(@bridge.get(v_state, "node"), "children"),
            "length",
          ),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("value")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_edit,
        @bridge.value(
          "Insert into " +
          @bridge.text(
            @bridge.alternative(@bridge.get(v_state, "pointer"), () => {
              @bridge.value("(root)")
            }),
          ) +
          " (" +
          @bridge.text(@bridge.get(@bridge.get(v_state, "node"), "type")) +
          "); positions 0–" +
          @bridge.text(
            @bridge.get(
              @bridge.get(@bridge.get(v_state, "node"), "children"),
              "length",
            ),
          ) +
          ".",
        ),
      ])
      |> ignore
      @bridge.invoke(v_sync_json_insertion.val, [v_parts, v_panel, v_state])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_field.val, [
          v_panel,
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_state, "node"), "type"),
                  @bridge.value("object"),
                ),
              ),
            ) {
            @bridge.value("key")
          } else {
            @bridge.value("value")
          },
        ]),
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
      @bridge.invoke(v_reset_json_insertion.val, [v_panel]) |> ignore
      return @bridge.missing
    }
    match
      @bridge.attempt(() => {
        let v_args : @bridge.V = @bridge.list([
          @bridge.get(@bridge.get(v_parts, "editor"), "value"),
          @bridge.get(v_state, "pointer"),
          @bridge.get(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("key")]),
            "value",
          ),
          @bridge.get(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("position")]),
            "value",
          ),
          @bridge.get(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("value")]),
            "value",
          ),
        ])
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("review"))),
          ) {
          @bridge.put(
            v_edit,
            "plan",
            @bridge.invoke(
              @bridge.get(bindings, "prepareJsonInsertion"),
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_args]),
              ]),
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("before")]),
            "textContent",
            @bridge.value(
              "Before:\n" +
              @bridge.text(
                @bridge.call(
                  @bridge.get(@bridge.get(v_edit, "plan"), "before"),
                  "slice",
                  [@bridge.value(0), @bridge.value(4000)],
                ),
              ) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("after")]),
            "textContent",
            @bridge.value(
              "After:\n" +
              @bridge.text(
                @bridge.call(
                  @bridge.get(@bridge.get(v_edit, "plan"), "after"),
                  "slice",
                  [@bridge.value(0), @bridge.value(4000)],
                ),
              ) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("status")]),
            "textContent",
            @bridge.add(
              @bridge.value(
                "Preview for " +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_state, "pointer"), () => {
                    @bridge.value("(root)")
                  }),
                ) +
                ", position " +
                @bridge.text(
                  @bridge.get(v_args, @bridge.text(@bridge.value(3))),
                ) +
                ". Existing bytes remain unchanged.",
              ),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_edit, "plan"), "after"),
                        "length",
                      ),
                      @bridge.value(4000),
                      ">",
                    ),
                  ),
                ) {
                @bridge.value(
                  " Preview shortened at 4,000 units; apply uses the complete value.",
                )
              } else {
                @bridge.value("")
              },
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
          let v_plan : Ref[@bridge.V] = Ref(@bridge.missing)
          v_plan.val = @bridge.get(v_edit, "plan")
          let v_output : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "applyJsonInsertion"),
            @bridge.spread([
              @bridge.list([v_plan.val]),
              @bridge.call(@bridge.global("Array"), "from", [v_args]),
            ]),
          )
          let v_selection : @bridge.V = @bridge.list([
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionStart"),
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionEnd"),
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionDirection"),
          ])
          match
            @bridge.attempt(() => {
              @bridge.call(@bridge.get(v_parts, "editor"), "setRangeText", [
                @bridge.get(v_plan.val, "insertion"),
                @bridge.get(v_plan.val, "start"),
                @bridge.get(v_plan.val, "start"),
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
                        "Editor did not retain the prepared insertion.",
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
              return Some(@bridge.throw_error(v_error))
            }
          }
          @bridge.invoke(v_reset_json_insertion.val, [v_panel]) |> ignore
          @bridge.call(@bridge.get(v_parts, "editor"), "dispatchEvent", [
            @bridge.construct(@bridge.global("Event"), [
              @bridge.value("input"),
              @bridge.object([("bubbles", @bridge.value(true))]),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_parts, "editor"), "focus", []) |> ignore
          @bridge.put(
            @bridge.call(v_panel, "querySelector", [
              @bridge.value("[data-json-status]"),
            ]),
            "textContent",
            @bridge.value(
              "Inserted at " +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_state, "pointer"), () => {
                  @bridge.value("(root)")
                }),
              ) +
              ", position " +
              @bridge.text(@bridge.get(v_plan.val, "position")) +
              " in the unsaved draft. Use Undo or Save when ready.",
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
        @bridge.invoke(v_clear.val, [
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
  v_field.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-json-insert-" + @bridge.text(v_name) + "]"),
    ])
  })
  v_button.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value(
        "[data-action=\"source-json-insert-" + @bridge.text(v_name) + "\"]",
      ),
    ])
  })
  @bridge.object([
    ("createJsonInsertionPanel", v_create_json_insertion_panel.val),
    ("resetJsonInsertion", v_reset_json_insertion.val),
    ("syncJsonInsertion", v_sync_json_insertion.val),
    ("changeJsonInsertion", v_change_json_insertion.val),
    ("actJsonInsertion", v_act_json_insertion.val),
  ])
}
