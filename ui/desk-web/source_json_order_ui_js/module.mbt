///|
/// ui/rabbita-desk/source-json-order-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_edits : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_names : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_json_order_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reset_json_order : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_json_order : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_json_order : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_json_order : Ref[@bridge.V] = Ref(@bridge.missing)
  v_create_json_order_panel.val = @bridge.value((
    v_panel : @bridge.V,
    v_make_button : @bridge.V,
  ) => {
    @bridge.call(v_panel, "append", [
      @bridge.invoke(v_make_button, [
        @bridge.value("order-open"),
        @bridge.value("Order displayed record array"),
      ]),
    ])
    |> ignore
    let v_section : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.call(v_section, "setAttribute", [
      @bridge.value("data-json-order-section"),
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
        "Choose a relative field pointer, type (number, string or boolean), direction (asc or desc), and missing-field policy (error, first or last). Null and wrong types refuse. Numbers compare exactly; strings use case-sensitive UTF-16 ordering. Ties retain their original order. Preview, then apply to the unsaved draft.",
      ),
    )
    |> ignore
    @bridge.call(v_section, "append", [v_help]) |> ignore
    for
      item_998 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("field"),
            @bridge.value("Relative field JSON Pointer, e.g. /priority"),
          ]),
          @bridge.list([
            @bridge.value("type"),
            @bridge.value("Field type: number, string or boolean"),
          ]),
          @bridge.list([
            @bridge.value("direction"),
            @bridge.value("Order: asc or desc"),
          ]),
          @bridge.list([
            @bridge.value("missing"),
            @bridge.value("Missing field: error, first or last"),
          ]),
        ]),
      ) {
      let group_1009 : @bridge.V = item_998
      let v_name : @bridge.V = @bridge.get(group_1009, "0")
      let v_label : @bridge.V = @bridge.get(group_1009, "1")
      let v_item : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("input")],
      )
      @bridge.call(v_item, "setAttribute", [
        @bridge.value("data-json-order-" + @bridge.text(v_name) + ""),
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
        @bridge.value("order-review"),
        @bridge.value("Preview ordering"),
      ]),
      @bridge.invoke(v_make_button, [
        @bridge.value("order-apply"),
        @bridge.value("Order in draft"),
      ]),
      @bridge.invoke(v_make_button, [
        @bridge.value("order-cancel"),
        @bridge.value("Cancel ordering"),
      ]),
    ])
    |> ignore
    for
      item_1578 in @bridge.entries(
        @bridge.list([@bridge.value("status"), @bridge.value("preview")]),
      ) {
      let v_name : @bridge.V = item_1578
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
        @bridge.value("data-json-order-" + @bridge.text(v_name) + ""),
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
          @bridge.value("20rem"),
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
  v_reset_json_order.val = @bridge.value((v_panel : @bridge.V) => {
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
    for item_2116 in @bridge.entries(v_names.val) {
      let v_name : @bridge.V = item_2116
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
      @bridge.invoke(v_field.val, [v_panel, @bridge.value("preview")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.missing
  })
  v_sync_json_order.val = @bridge.value((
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
      @bridge.invoke(v_reset_json_order.val, [v_panel]) |> ignore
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
        @bridge.value("Draft or editor availability changed. Preview again."),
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
          !@bridge.equal(
            @bridge.get(@bridge.get(v_state, "node"), "type"),
            @bridge.value("array"),
          ),
        )
      },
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
    for item_2966 in @bridge.entries(v_names.val) {
      let v_name : @bridge.V = item_2966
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
        @bridge.value(
          !@bridge.truth(@bridge.get(@bridge.get(v_edit, "plan"), "changed")),
        )
      }),
    )
    |> ignore
    @bridge.missing
  })
  v_change_json_order.val = @bridge.value((v_parts : @bridge.V) => {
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
        @bridge.value(
          "Ordering settings changed. Preview again before applying.",
        ),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_act_json_order.val = @bridge.value((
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
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_state, "node"), "type"),
                @bridge.value("array"),
              ),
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
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_edit,
        @bridge.value(
          "Choose all four settings explicitly. The draft is unchanged.",
        ),
      ])
      |> ignore
      @bridge.invoke(v_sync_json_order.val, [v_parts, v_panel, v_state])
      |> ignore
      @bridge.call(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("field")]),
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
      @bridge.invoke(v_reset_json_order.val, [v_panel]) |> ignore
      return @bridge.missing
    }
    match
      @bridge.attempt(() => {
        let v_args : @bridge.V = @bridge.list(
          @bridge.spread([
            @bridge.list([@bridge.get(@bridge.get(v_parts, "editor"), "value")]),
            @bridge.list([@bridge.get(v_state, "pointer")]),
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_names.val, "map", [
                @bridge.value((v_name : @bridge.V) => {
                  @bridge.get(
                    @bridge.invoke(v_field.val, [v_panel, v_name]),
                    "value",
                  )
                }),
              ]),
            ]),
          ]),
        )
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("review"))),
          ) {
          let v_plan : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "prepareJsonOrder"),
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_args]),
            ]),
          )
          @bridge.put(v_edit, "plan", v_plan) |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("preview")]),
            "textContent",
            @bridge.value(
              "Before:\n" +
              @bridge.text(
                @bridge.call(@bridge.get(v_plan, "before"), "slice", [
                  @bridge.value(0),
                  @bridge.value(4000),
                ]),
              ) +
              "\nAfter:\n" +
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
              @bridge.add(
                @bridge.value(
                  "" +
                  @bridge.text(
                    if @bridge.truth(@bridge.get(v_plan, "changed")) {
                      @bridge.value("Ready to order")
                    } else {
                      @bridge.value("Already in this order; no edit needed")
                    },
                  ) +
                  ". Original zero-based item indexes in output order: " +
                  @bridge.text(
                    @bridge.alternative(
                      @bridge.call(
                        @bridge.call(
                          @bridge.get(v_plan, "originalIndexes"),
                          "slice",
                          [@bridge.value(0), @bridge.value(100)],
                        ),
                        "join",
                        [@bridge.value(", ")],
                      ),
                      () => @bridge.value("(empty)"),
                    ),
                  ) +
                  ".",
                ),
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(v_plan, "originalIndexes"),
                          "length",
                        ),
                        @bridge.value(100),
                        ">",
                      ),
                    ),
                  ) {
                  @bridge.value(" Index list shortened at 100 items.")
                } else {
                  @bridge.value("")
                },
              ),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "max", [
                        @bridge.get(@bridge.get(v_plan, "before"), "length"),
                        @bridge.get(@bridge.get(v_plan, "after"), "length"),
                      ]),
                      @bridge.value(4000),
                      ">",
                    ),
                  ),
                ) {
                @bridge.value(
                  " Before/after shortened at 4,000 units; apply uses the complete draft.",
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
            @bridge.value(!@bridge.truth(@bridge.get(v_plan, "changed"))),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("apply"))),
          ) {
          let v_plan : Ref[@bridge.V] = Ref(@bridge.missing)
          v_plan.val = @bridge.get(v_edit, "plan")
          let v_output : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "applyJsonOrder"),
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
                      @bridge.value(
                        "Editor did not retain the prepared ordering.",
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
          @bridge.invoke(v_reset_json_order.val, [v_panel]) |> ignore
          @bridge.put(v_state, "page", @bridge.value(0)) |> ignore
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
              "Ordered " +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_state, "pointer"), () => {
                  @bridge.value("(root)")
                }),
              ) +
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
  v_names.val = @bridge.list([
    @bridge.value("field"),
    @bridge.value("type"),
    @bridge.value("direction"),
    @bridge.value("missing"),
  ])
  v_field.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-json-order-" + @bridge.text(v_name) + "]"),
    ])
  })
  v_button.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value(
        "[data-action=\"source-json-order-" + @bridge.text(v_name) + "\"]",
      ),
    ])
  })
  @bridge.object([
    ("createJsonOrderPanel", v_create_json_order_panel.val),
    ("resetJsonOrder", v_reset_json_order.val),
    ("syncJsonOrder", v_sync_json_order.val),
    ("changeJsonOrder", v_change_json_order.val),
    ("actJsonOrder", v_act_json_order.val),
  ])
}
