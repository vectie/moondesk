///|
/// ui/rabbita-desk/source-table-derive-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_identity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_separator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_supported : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_table_derive : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_table_derive : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_table_derive : Ref[@bridge.V] = Ref(@bridge.missing)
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
  v_sync_table_derive.val = @bridge.value((v_parts : @bridge.V) => {
    let mut v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-table-derive]")],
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
        @bridge.value("data-table-derive"),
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
        @bridge.value("Derive a column by splitting text"),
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
          "Append a new column to this CSV/TSV draft. Enter the exact source header, literal delimiter and one-based part. Missing parts become blank. Trim is optional. Preview does not edit; Apply changes only the unsaved draft. Save remains your choice. Output quotes every cell and uses LF; original cell values stay unchanged. Limits: 512 KiB input/output, 100 data rows, 31 input columns, nonblank distinct headers.",
        ),
      )
      |> ignore
      @bridge.call(v_panel, "append", [v_help]) |> ignore
      for
        item_1691 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("column"),
              @bridge.value("Exact source header"),
            ]),
            @bridge.list([
              @bridge.value("delimiter"),
              @bridge.value("Literal split delimiter"),
            ]),
            @bridge.list([
              @bridge.value("part"),
              @bridge.value("Part (one-based)"),
            ]),
            @bridge.list([
              @bridge.value("name"),
              @bridge.value("New column name"),
            ]),
            @bridge.list([
              @bridge.value("trim"),
              @bridge.value("Trim selected part"),
            ]),
          ]),
        ) {
        let group_1701 : @bridge.V = item_1691
        let v_name : @bridge.V = @bridge.get(group_1701, "0")
        let v_label : @bridge.V = @bridge.get(group_1701, "1")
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
        @bridge.call(v_input, "setAttribute", [
          @bridge.value("data-table-derive-" + @bridge.text(v_name) + ""),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.call(v_input, "setAttribute", [
          @bridge.value("aria-label"),
          v_label,
        ])
        |> ignore
        @bridge.put(
          v_input,
          "type",
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_name, @bridge.value("trim"))),
            ) {
            @bridge.value("checkbox")
          } else {
            @bridge.value("text")
          },
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_name, @bridge.value("part"))),
          ) {
          @bridge.put(v_input, "value", @bridge.value("1")) |> ignore
        }
        @bridge.call(v_wrapper, "append", [v_input]) |> ignore
        @bridge.call(v_panel, "append", [v_wrapper]) |> ignore
      }
      for
        item_2220 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("review"),
              @bridge.value("Preview derived column"),
            ]),
            @bridge.list([
              @bridge.value("apply"),
              @bridge.value("Apply to unsaved draft"),
            ]),
            @bridge.list([
              @bridge.value("cancel"),
              @bridge.value("Cancel preview"),
            ]),
            @bridge.list([
              @bridge.value("undo"),
              @bridge.value("Undo derived column"),
            ]),
          ]),
        ) {
        let group_2230 : @bridge.V = item_2220
        let v_name : @bridge.V = @bridge.get(group_2230, "0")
        let v_label : @bridge.V = @bridge.get(group_2230, "1")
        let v_control : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_control, "type", @bridge.value("button")) |> ignore
        @bridge.put(
          @bridge.get(v_control, "dataset"),
          "action",
          @bridge.value("source-table-derive-" + @bridge.text(v_name) + ""),
        )
        |> ignore
        @bridge.put(v_control, "textContent", v_label) |> ignore
        @bridge.call(v_panel, "append", [v_control]) |> ignore
      }
      for
        item_2557 in @bridge.entries(
          @bridge.list([@bridge.value("status"), @bridge.value("preview")]),
        ) {
        let v_name : @bridge.V = item_2557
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
          @bridge.value("data-table-derive-" + @bridge.text(v_name) + ""),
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
        @bridge.alternative(@bridge.value(!@bridge.truth(v_state)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_state, "identity"),
              @bridge.invoke(v_identity.val, [v_parts]),
            ),
          )
        }),
      ) {
      ({
        v_state = @bridge.object([
          ("identity", @bridge.invoke(v_identity.val, [v_parts])),
          ("text", @bridge.get(@bridge.get(v_parts, "editor"), "value")),
          ("disabled", @bridge.get(@bridge.get(v_parts, "editor"), "disabled")),
          ("plan", @bridge.null_value),
          ("undo", @bridge.null_value),
        ])
        v_state
      })
      |> ignore
      @bridge.call(v_states.val, "set", [v_panel, v_state]) |> ignore
      for
        item_3061 in @bridge.entries(
          @bridge.list([
            @bridge.value("column"),
            @bridge.value("delimiter"),
            @bridge.value("name"),
          ]),
        ) {
        let v_name : @bridge.V = item_3061
        @bridge.put(
          @bridge.invoke(v_field.val, [v_panel, v_name]),
          "value",
          @bridge.value(""),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("part")]),
        "value",
        @bridge.value("1"),
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, @bridge.value("trim")]),
        "checked",
        @bridge.value(false),
      )
      |> ignore
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_state,
        @bridge.value("Choose a column and preview before applying."),
      ])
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
                @bridge.get(v_state, "disabled"),
                @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_state,
        @bridge.value("Draft or editor availability changed. Preview again."),
      ])
      |> ignore
      @bridge.put(v_state, "undo", @bridge.null_value) |> ignore
      @bridge.put(
        v_state,
        "text",
        @bridge.get(@bridge.get(v_parts, "editor"), "value"),
      )
      |> ignore
      @bridge.put(
        v_state,
        "disabled",
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
      )
      |> ignore
    }
    for
      item_3527 in @bridge.entries(
        @bridge.list([
          @bridge.value("column"),
          @bridge.value("delimiter"),
          @bridge.value("part"),
          @bridge.value("name"),
          @bridge.value("trim"),
        ]),
      ) {
      let v_name : @bridge.V = item_3527
      @bridge.put(
        @bridge.invoke(v_field.val, [v_panel, v_name]),
        "disabled",
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
      )
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("review")]),
      "disabled",
      @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("apply")]),
      "disabled",
      @bridge.alternative(
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
        () => @bridge.value(!@bridge.truth(@bridge.get(v_state, "plan"))),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_button.val, [v_panel, @bridge.value("undo")]),
      "disabled",
      @bridge.alternative(
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
        () => @bridge.value(!@bridge.truth(@bridge.get(v_state, "undo"))),
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_change_table_derive.val = @bridge.value((v_parts : @bridge.V) => {
    let v_panel : @bridge.V = @bridge.method_if(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-table-derive]")],
    )
    let v_state : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    if @bridge.truth(v_state) {
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_state,
        @bridge.value("Settings changed. Preview again."),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_act_table_derive.val = @bridge.value((
    v_parts : @bridge.V,
    v_action : @bridge.V,
  ) => {
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_replace : Ref[@bridge.V] = Ref(@bridge.missing)
    v_replace.val = @bridge.value((v_output : @bridge.V) => {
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
          return @bridge.throw_error(v_error)
        }
      }
      @bridge.put(v_state.val, "text", v_output) |> ignore
      @bridge.call(@bridge.get(v_parts, "editor"), "dispatchEvent", [
        @bridge.construct(@bridge.global("Event"), [
          @bridge.value("input"),
          @bridge.object([("bubbles", @bridge.value(true))]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_parts, "editor"), "focus", []) |> ignore
      @bridge.missing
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
    @bridge.invoke(v_sync_table_derive.val, [v_parts]) |> ignore
    let v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-table-derive]")],
    )
    v_state.val = @bridge.call(v_states.val, "get", [v_panel])
    let v_kind : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_action, "dataset"), "action"),
      "slice",
      [@bridge.get(@bridge.value("source-table-derive-"), "length")],
    )
    if @bridge.truth(@bridge.get(@bridge.get(v_parts, "editor"), "disabled")) {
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
        @bridge.get(
          @bridge.invoke(v_field.val, [v_panel, @bridge.value("column")]),
          "value",
        ),
        @bridge.get(
          @bridge.invoke(v_field.val, [v_panel, @bridge.value("delimiter")]),
          "value",
        ),
        @bridge.get(
          @bridge.invoke(v_field.val, [v_panel, @bridge.value("part")]),
          "value",
        ),
        @bridge.get(
          @bridge.invoke(v_field.val, [v_panel, @bridge.value("name")]),
          "value",
        ),
        @bridge.value(
          !@bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.invoke(v_field.val, [v_panel, @bridge.value("trim")]),
                  "checked",
                ),
              ),
            ),
          ),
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
              @bridge.get(bindings, "prepareDerivedColumn"),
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
              " records. First 10 shown; Apply uses all records. Existing cell values preserved; quoting and line endings normalized.",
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
            @bridge.get(bindings, "applyDerivedColumn"),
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
          @bridge.invoke(v_replace.val, [v_output]) |> ignore
          @bridge.put(
            v_state.val,
            "undo",
            @bridge.object([("before", v_before), ("after", v_output)]),
          )
          |> ignore
          @bridge.invoke(v_clear.val, [
            v_panel,
            v_state.val,
            @bridge.value(
              "Derived column applied to the unsaved draft. Save explicitly to persist.",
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
          let v_before : Ref[@bridge.V] = Ref(@bridge.missing)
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
          v_before.val = @bridge.get(@bridge.get(v_state.val, "undo"), "before")
          @bridge.invoke(v_replace.val, [v_before.val]) |> ignore
          @bridge.put(v_state.val, "undo", @bridge.null_value) |> ignore
          @bridge.invoke(v_clear.val, [
            v_panel,
            v_state.val,
            @bridge.value("Derived column undone. Original draft restored."),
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
        @bridge.invoke(v_clear.val, [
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
      @bridge.value("[data-table-derive-" + @bridge.text(v_name) + "]"),
    ])
  })
  v_button.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value(
        "[data-action=\"source-table-derive-" + @bridge.text(v_name) + "\"]",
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
  @bridge.object([
    ("syncTableDerive", v_sync_table_derive.val),
    ("changeTableDerive", v_change_table_derive.val),
    ("actTableDerive", v_act_table_derive.val),
  ])
}
