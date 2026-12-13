///|
/// ui/rabbita-desk/source-json-move-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_edits : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_json_move_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reset_json_move : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_json_move : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_json_move : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_json_move : Ref[@bridge.V] = Ref(@bridge.missing)
  v_create_json_move_panel.val = @bridge.value((
    v_panel : @bridge.V,
    v_make_button : @bridge.V,
  ) => {
    @bridge.call(v_panel, "append", [
      @bridge.invoke(v_make_button, [
        @bridge.value("move-open"),
        @bridge.value("Move displayed member or item"),
      ]),
    ])
    |> ignore
    let v_section : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.call(v_section, "setAttribute", [
      @bridge.value("data-json-move-section"),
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
        "Move this exact value to another container, or reorder it within its current container. Destination pointer refers to the current draft. Position is zero-based AFTER removing the source; zero means first. Object destinations require a new unique key. Preview both stages before applying once to the unsaved draft.",
      ),
    )
    |> ignore
    @bridge.call(v_section, "append", [v_help]) |> ignore
    for
      item_994 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("destination"),
            @bridge.value(
              "Destination container JSON Pointer (empty means root)",
            ),
          ]),
          @bridge.list([
            @bridge.value("key"),
            @bridge.value("Destination object key (ignored for arrays)"),
          ]),
          @bridge.list([
            @bridge.value("position"),
            @bridge.value("Position after removal (zero-based)"),
          ]),
        ]),
      ) {
      let group_1005 : @bridge.V = item_994
      let v_name : @bridge.V = @bridge.get(group_1005, "0")
      let v_label : @bridge.V = @bridge.get(group_1005, "1")
      let v_item : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("input")],
      )
      @bridge.call(v_item, "setAttribute", [
        @bridge.value("data-json-move-" + @bridge.text(v_name) + ""),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(v_item, "setAttribute", [
        @bridge.value("aria-label"),
        v_label,
      ])
      |> ignore
      @bridge.put(v_item, "placeholder", v_label) |> ignore
      @bridge.call(v_section, "append", [v_item]) |> ignore
    }
    @bridge.call(v_section, "append", [
      @bridge.invoke(v_make_button, [
        @bridge.value("move-review"),
        @bridge.value("Preview move"),
      ]),
      @bridge.invoke(v_make_button, [
        @bridge.value("move-apply"),
        @bridge.value("Move in draft"),
      ]),
      @bridge.invoke(v_make_button, [
        @bridge.value("move-cancel"),
        @bridge.value("Cancel move"),
      ]),
    ])
    |> ignore
    for
      item_1546 in @bridge.entries(
        @bridge.list([
          @bridge.value("status"),
          @bridge.value("source"),
          @bridge.value("destination-preview"),
        ]),
      ) {
      let v_name : @bridge.V = item_1546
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
        @bridge.value("data-json-move-" + @bridge.text(v_name) + ""),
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
        @bridge.put(
          @bridge.get(v_item, "style"),
          "maxHeight",
          @bridge.value("16rem"),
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
  v_reset_json_move.val = @bridge.value((v_panel : @bridge.V) => {
    @bridge.call(v_edits.val, "delete", [v_panel]) |> ignore
    @bridge.put(
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("section")]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("apply")]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    for
      item_2105 in @bridge.entries(
        @bridge.list([
          @bridge.value("destination"),
          @bridge.value("key"),
          @bridge.value("position"),
        ]),
      ) {
      let v_name : @bridge.V = item_2105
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
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("source")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_field.val, [
        v_panel,
        @bridge.value("destination-preview"),
      ]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.missing
  })
  v_sync_json_move.val = @bridge.value((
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
      @bridge.invoke(v_reset_json_move.val, [v_panel]) |> ignore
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
          "Draft or editor availability changed. Preview the move again.",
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
      @bridge.alternative(
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
        () => @bridge.value(!@bridge.truth(@bridge.get(v_state, "node"))),
      ),
      () => @bridge.value(!@bridge.truth(@bridge.get(v_state, "pointer"))),
    )
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("open")]),
      "disabled",
      v_unavailable,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("section")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_edit)),
    )
    |> ignore
    for
      item_3046 in @bridge.entries(
        @bridge.list([
          @bridge.value("destination"),
          @bridge.value("key"),
          @bridge.value("position"),
        ]),
      ) {
      let v_name : @bridge.V = item_3046
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, v_name]),
        "disabled",
        v_unavailable,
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
  v_change_json_move.val = @bridge.value((v_parts : @bridge.V) => {
    let v_panel : @bridge.V = @bridge.method_if(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-json-explorer]")],
    )
    let v_edit : @bridge.V = @bridge.call(v_edits.val, "get", [v_panel])
    if @bridge.truth(v_edit) {
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_edit,
        @bridge.value("Move fields changed. Preview again before applying."),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_act_json_move.val = @bridge.value((
    v_parts : @bridge.V,
    v_panel : @bridge.V,
    v_state : @bridge.V,
    v_kind : @bridge.V,
  ) => {
    let mut v_edit : @bridge.V = @bridge.call(v_edits.val, "get", [v_panel])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("open"))),
            () => @bridge.get(v_state, "node"),
          ),
          () => @bridge.get(v_state, "pointer"),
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
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("destination")]),
        "value",
        @bridge.call(@bridge.get(v_state, "pointer"), "slice", [
          @bridge.value(0),
          @bridge.call(@bridge.get(v_state, "pointer"), "lastIndexOf", [
            @bridge.value("/"),
          ]),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("key")]),
        "value",
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "jsonPointerTokens"), [
            @bridge.get(v_state, "pointer"),
          ]),
          "at",
          [@bridge.value(-@bridge.number(@bridge.value(1)))],
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("position")]),
        "value",
        @bridge.value("0"),
      )
      |> ignore
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_edit,
        @bridge.value(
          "Choose the destination and final position. The draft is unchanged.",
        ),
      ])
      |> ignore
      @bridge.invoke(v_sync_json_move.val, [v_parts, v_panel, v_state])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("destination")]),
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
      @bridge.invoke(v_reset_json_move.val, [v_panel]) |> ignore
      return @bridge.missing
    }
    match
      @bridge.attempt(() => {
        let v_args : @bridge.V = @bridge.list([
          @bridge.get(@bridge.get(v_parts, "editor"), "value"),
          @bridge.get(v_state, "pointer"),
          @bridge.get(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("destination")]),
            "value",
          ),
          @bridge.get(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("key")]),
            "value",
          ),
          @bridge.get(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("position")]),
            "value",
          ),
        ])
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("review"))),
          ) {
          let v_plan : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "prepareJsonMove"),
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_args]),
            ]),
          )
          @bridge.put(v_edit, "plan", v_plan) |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("source")]),
            "textContent",
            @bridge.value(
              "Source container before removal:\n" +
              @bridge.text(
                @bridge.call(@bridge.get(v_plan, "sourceBefore"), "slice", [
                  @bridge.value(0),
                  @bridge.value(4000),
                ]),
              ) +
              "\nAfter removal (intermediate):\n" +
              @bridge.text(
                @bridge.call(@bridge.get(v_plan, "sourceAfter"), "slice", [
                  @bridge.value(0),
                  @bridge.value(4000),
                ]),
              ) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [
              v_panel,
              @bridge.value("destination-preview"),
            ]),
            "textContent",
            @bridge.value(
              "Destination after removal:\n" +
              @bridge.text(
                @bridge.call(
                  @bridge.get(v_plan, "destinationBefore"),
                  "slice",
                  [@bridge.value(0), @bridge.value(4000)],
                ),
              ) +
              "\nAfter insertion (final):\n" +
              @bridge.text(
                @bridge.call(@bridge.get(v_plan, "destinationAfter"), "slice", [
                  @bridge.value(0),
                  @bridge.value(4000),
                ]),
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
                "Move " +
                @bridge.text(@bridge.get(v_state, "pointer")) +
                " to " +
                @bridge.text(@bridge.get(v_plan, "movedPointer")) +
                ". The value's exact JSON text is kept.",
              ),
              if @bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.get(v_plan, "sourceBefore"),
                      @bridge.get(v_plan, "sourceAfter"),
                      @bridge.get(v_plan, "destinationBefore"),
                      @bridge.get(v_plan, "destinationAfter"),
                    ]),
                    "some",
                    [
                      @bridge.value((v_value : @bridge.V) => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_value, "length"),
                            @bridge.value(4000),
                            ">",
                          ),
                        )
                      }),
                    ],
                  ),
                ) {
                @bridge.value(
                  " Each preview is shortened at 4,000 units; apply uses the complete draft.",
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
            @bridge.get(bindings, "applyJsonMove"),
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
                v_output,
                @bridge.value(0),
                @bridge.get(
                  @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                  "length",
                ),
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
                      @bridge.value("Editor did not retain the prepared move."),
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
          @bridge.invoke(v_reset_json_move.val, [v_panel]) |> ignore
          @bridge.put(
            v_state,
            "pointer",
            @bridge.get(v_plan.val, "movedPointer"),
          )
          |> ignore
          @bridge.put(v_state, "page", @bridge.value(0)) |> ignore
          @bridge.put(
            @bridge.call(v_panel, "querySelector", [
              @bridge.value("[data-json-pointer]"),
            ]),
            "value",
            @bridge.get(v_state, "pointer"),
          )
          |> ignore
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
              "Moved to " +
              @bridge.text(@bridge.get(v_plan.val, "movedPointer")) +
              " in the unsaved draft. Inspect the result and use the existing Save controls when ready.",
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
      @bridge.value("[data-json-move-" + @bridge.text(v_name) + "]"),
    ])
  })
  v_button.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value(
        "[data-action=\"source-json-move-" + @bridge.text(v_name) + "\"]",
      ),
    ])
  })
  @bridge.object([
    ("createJsonMovePanel", v_create_json_move_panel.val),
    ("resetJsonMove", v_reset_json_move.val),
    ("syncJsonMove", v_sync_json_move.val),
    ("changeJsonMove", v_change_json_move.val),
    ("actJsonMove", v_act_json_move.val),
  ])
}
