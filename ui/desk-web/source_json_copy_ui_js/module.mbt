///|
/// ui/rabbita-desk/source-json-copy-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_edits : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_json_copy_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reset_json_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_json_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_json_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_json_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  v_create_json_copy_panel.val = @bridge.value((
    v_panel : @bridge.V,
    v_make_button : @bridge.V,
  ) => {
    @bridge.call(v_panel, "append", [
      @bridge.invoke(v_make_button, [
        @bridge.value("copy-open"),
        @bridge.value("Copy displayed value into container"),
      ]),
    ])
    |> ignore
    let v_section : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.call(v_section, "setAttribute", [
      @bridge.value("data-json-copy-section"),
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
        "Duplicate the exact displayed JSON value within this draft. The source is not removed. Destination is a JSON Pointer in the current draft; position is zero-based before insertion. Object destinations need a unique key. Copying into a descendant inserts a snapshot, not a recursive reference. Preview before applying to the unsaved draft.",
      ),
    )
    |> ignore
    @bridge.call(v_section, "append", [v_help]) |> ignore
    for
      item_1024 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("destination"),
            @bridge.value(
              "Copy destination container JSON Pointer (empty means root)",
            ),
          ]),
          @bridge.list([
            @bridge.value("key"),
            @bridge.value("Copy destination object key (ignored for arrays)"),
          ]),
          @bridge.list([
            @bridge.value("position"),
            @bridge.value("Copy position before insertion (zero-based)"),
          ]),
        ]),
      ) {
      let group_1035 : @bridge.V = item_1024
      let v_name : @bridge.V = @bridge.get(group_1035, "0")
      let v_label : @bridge.V = @bridge.get(group_1035, "1")
      let v_item : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("input")],
      )
      @bridge.call(v_item, "setAttribute", [
        @bridge.value("data-json-copy-" + @bridge.text(v_name) + ""),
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
        @bridge.value("copy-review"),
        @bridge.value("Preview copy"),
      ]),
      @bridge.invoke(v_make_button, [
        @bridge.value("copy-apply"),
        @bridge.value("Copy in draft"),
      ]),
      @bridge.invoke(v_make_button, [
        @bridge.value("copy-cancel"),
        @bridge.value("Cancel copy"),
      ]),
    ])
    |> ignore
    for
      item_1594 in @bridge.entries(
        @bridge.list([
          @bridge.value("status"),
          @bridge.value("source"),
          @bridge.value("before"),
          @bridge.value("after"),
        ]),
      ) {
      let v_name : @bridge.V = item_1594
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
        @bridge.value("data-json-copy-" + @bridge.text(v_name) + ""),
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
  v_reset_json_copy.val = @bridge.value((v_panel : @bridge.V) => {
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
      item_2149 in @bridge.entries(
        @bridge.list([
          @bridge.value("destination"),
          @bridge.value("key"),
          @bridge.value("position"),
        ]),
      ) {
      let v_name : @bridge.V = item_2149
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
    for
      item_2382 in @bridge.entries(
        @bridge.list([
          @bridge.value("source"),
          @bridge.value("before"),
          @bridge.value("after"),
        ]),
      ) {
      let v_name : @bridge.V = item_2382
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, v_name]),
        "textContent",
        @bridge.value(""),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_sync_json_copy.val = @bridge.value((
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
      @bridge.invoke(v_reset_json_copy.val, [v_panel]) |> ignore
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
          "Draft or editor availability changed. Preview the copy again.",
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
      item_3064 in @bridge.entries(
        @bridge.list([
          @bridge.value("destination"),
          @bridge.value("key"),
          @bridge.value("position"),
        ]),
      ) {
      let v_name : @bridge.V = item_3064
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
  v_change_json_copy.val = @bridge.value((v_parts : @bridge.V) => {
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
        @bridge.value("Copy fields changed. Preview again before applying."),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_act_json_copy.val = @bridge.value((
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
        if @bridge.truth(@bridge.get(v_state, "pointer")) {
          @bridge.add(
            @bridge.call(
              @bridge.invoke(@bridge.get(bindings, "jsonPointerTokens"), [
                @bridge.get(v_state, "pointer"),
              ]),
              "at",
              [@bridge.value(-@bridge.number(@bridge.value(1)))],
            ),
            @bridge.value("-copy"),
          )
        } else {
          @bridge.value("copy")
        },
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
          "Choose the destination and position. The draft is unchanged.",
        ),
      ])
      |> ignore
      @bridge.invoke(v_sync_json_copy.val, [v_parts, v_panel, v_state])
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
      @bridge.invoke(v_reset_json_copy.val, [v_panel]) |> ignore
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
            @bridge.get(bindings, "prepareJsonCopy"),
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_args]),
            ]),
          )
          @bridge.put(v_edit, "plan", v_plan) |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("source")]),
            "textContent",
            @bridge.value(
              "Exact value to copy:\n" +
              @bridge.text(
                @bridge.call(@bridge.get(v_plan, "raw"), "slice", [
                  @bridge.value(0),
                  @bridge.value(4000),
                ]),
              ) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("before")]),
            "textContent",
            @bridge.value(
              "Destination before:\n" +
              @bridge.text(
                @bridge.call(@bridge.get(v_plan, "before"), "slice", [
                  @bridge.value(0),
                  @bridge.value(4000),
                ]),
              ) +
              "",
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("after")]),
            "textContent",
            @bridge.value(
              "Destination after:\n" +
              @bridge.text(
                @bridge.call(@bridge.get(v_plan, "after"), "slice", [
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
                "Copy " +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_state, "pointer"), () => {
                    @bridge.value("(root)")
                  }),
                ) +
                " to " +
                @bridge.text(@bridge.get(v_plan, "copiedPointer")) +
                ". Source is retained; the copied value keeps its exact JSON text.",
              ),
              if @bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.get(v_plan, "raw"),
                      @bridge.get(v_plan, "before"),
                      @bridge.get(v_plan, "after"),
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
            @bridge.get(bindings, "applyJsonCopy"),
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
                      @bridge.value("Editor did not retain the prepared copy."),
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
          @bridge.invoke(v_reset_json_copy.val, [v_panel]) |> ignore
          @bridge.put(
            v_state,
            "pointer",
            @bridge.get(v_plan.val, "copiedPointer"),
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
              "Copied to " +
              @bridge.text(@bridge.get(v_plan.val, "copiedPointer")) +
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
      @bridge.value("[data-json-copy-" + @bridge.text(v_name) + "]"),
    ])
  })
  v_button.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value(
        "[data-action=\"source-json-copy-" + @bridge.text(v_name) + "\"]",
      ),
    ])
  })
  @bridge.object([
    ("createJsonCopyPanel", v_create_json_copy_panel.val),
    ("resetJsonCopy", v_reset_json_copy.val),
    ("syncJsonCopy", v_sync_json_copy.val),
    ("changeJsonCopy", v_change_json_copy.val),
    ("actJsonCopy", v_act_json_copy.val),
  ])
}
