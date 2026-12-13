///|
/// ui/rabbita-desk/source-table-deduplicate-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_identity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_supported : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_separator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_table_deduplicate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_table_deduplicate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_table_deduplicate : Ref[@bridge.V] = Ref(@bridge.missing)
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
  v_sync_table_deduplicate.val = @bridge.value((v_parts : @bridge.V) => {
    let mut v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-table-deduplicate]")],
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
        @bridge.value("data-table-deduplicate"),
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
        @bridge.value("Resolve duplicate table keys"),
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
          "Select exact key columns and explicitly keep the first or last record for each nonblank duplicate key. All values and original record numbers are shown below. Blank keys remain unresolved and retained. Apply changes only this unsaved draft; Save is your choice. Output quotes cells and uses LF. Limits: 512 KiB, 100 data records, 32 columns. Record numbers include the header as record 1, not physical lines.",
        ),
      )
      |> ignore
      @bridge.call(v_panel, "append", [v_help]) |> ignore
      let v_keys : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("fieldset")],
      )
      @bridge.call(v_keys, "setAttribute", [
        @bridge.value("data-table-deduplicate-keys"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(v_panel, "append", [v_keys]) |> ignore
      for
        item_1908 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("first"), @bridge.value("Keep first")]),
            @bridge.list([@bridge.value("last"), @bridge.value("Keep last")]),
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
              @bridge.value("Undo key resolution"),
            ]),
          ]),
        ) {
        let group_1919 : @bridge.V = item_1908
        let v_name : @bridge.V = @bridge.get(group_1919, "0")
        let v_label : @bridge.V = @bridge.get(group_1919, "1")
        let v_control : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_control, "type", @bridge.value("button")) |> ignore
        @bridge.put(
          @bridge.get(v_control, "dataset"),
          "action",
          @bridge.value("source-table-deduplicate-" + @bridge.text(v_name) + ""),
        )
        |> ignore
        @bridge.put(
          v_control,
          "textContent",
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_name, @bridge.value("first"))),
                () => {
                  @bridge.value(@bridge.equal(v_name, @bridge.value("last")))
                },
              ),
            ) {
            @bridge.value("Preview: " + @bridge.text(v_label) + "")
          } else {
            v_label
          },
        )
        |> ignore
        @bridge.call(v_panel, "append", [v_control]) |> ignore
      }
      for
        item_2351 in @bridge.entries(
          @bridge.list([@bridge.value("status"), @bridge.value("preview")]),
        ) {
        let v_name : @bridge.V = item_2351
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
          @bridge.value("data-table-deduplicate-" + @bridge.text(v_name) + ""),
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
          ("text", @bridge.null_value),
          ("disabled", @bridge.get(@bridge.get(v_parts, "editor"), "disabled")),
          ("plan", @bridge.null_value),
          ("undo", @bridge.null_value),
          ("headers", @bridge.null_value),
          ("policy", @bridge.null_value),
        ])
        v_state
      })
      |> ignore
      @bridge.call(v_states.val, "set", [v_panel, v_state]) |> ignore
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
        @bridge.value(
          "Choose key columns, then preview keep first or keep last.",
        ),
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
          @bridge.call(
            @bridge.invoke(v_field.val, [v_panel, @bridge.value("keys")]),
            "replaceChildren",
            [],
          )
          |> ignore
          for item_3394 in @bridge.entries(v_headers.val) {
            let v_name : @bridge.V = item_3394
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
              @bridge.value("data-table-deduplicate-key"),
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
              @bridge.invoke(v_field.val, [v_panel, @bridge.value("keys")]),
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
          @bridge.invoke(v_field.val, [v_panel, @bridge.value("keys")]),
          "replaceChildren",
          [],
        )
        |> ignore
        @bridge.put(v_state, "headers", @bridge.null_value) |> ignore
        @bridge.invoke(v_clear.val, [
          v_panel,
          v_state,
          @bridge.invoke(@bridge.global("String"), [
            @bridge.alternative(@bridge.get(v_error, "message"), () => v_error),
          ]),
        ])
        |> ignore
      }
    }
    for
      item_3875 in @bridge.entries(
        @bridge.call(v_panel, "querySelectorAll", [
          @bridge.value("[data-table-deduplicate-key]"),
        ]),
      ) {
      let v_input : @bridge.V = item_3875
      @bridge.put(
        v_input,
        "disabled",
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
      )
      |> ignore
    }
    for
      item_3992 in @bridge.entries(
        @bridge.list([@bridge.value("first"), @bridge.value("last")]),
      ) {
      let v_name : @bridge.V = item_3992
      @bridge.put(
        @bridge.invoke(v_button.val, [v_panel, v_name]),
        "disabled",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_state, "headers"))),
        ),
      )
      |> ignore
    }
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
  v_change_table_deduplicate.val = @bridge.value((v_parts : @bridge.V) => {
    let v_panel : @bridge.V = @bridge.method_if(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-table-deduplicate]")],
    )
    let v_state : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    if @bridge.truth(v_state) {
      @bridge.invoke(v_clear.val, [
        v_panel,
        v_state,
        @bridge.value("Key settings changed. Preview again."),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_act_table_deduplicate.val = @bridge.value((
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
    @bridge.invoke(v_sync_table_deduplicate.val, [v_parts]) |> ignore
    let v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-table-deduplicate]")],
    )
    v_state.val = @bridge.call(v_states.val, "get", [v_panel])
    let v_kind : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_action, "dataset"), "action"),
      "slice",
      [@bridge.get(@bridge.value("source-table-deduplicate-"), "length")],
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
        @bridge.call(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_panel, "querySelectorAll", [
                    @bridge.value("[data-table-deduplicate-key]"),
                  ]),
                ]),
              ]),
            ),
            "filter",
            [@bridge.value((v_i : @bridge.V) => @bridge.get(v_i, "checked"))],
          ),
          "map",
          [@bridge.value((v_i : @bridge.V) => @bridge.get(v_i, "value"))],
        ),
        @bridge.get(v_state.val, "policy"),
      ])
    })
    match
      @bridge.attempt(() => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("first"))),
              () => @bridge.value(@bridge.equal(v_kind, @bridge.value("last"))),
            ),
          ) {
          @bridge.put(v_state.val, "policy", v_kind) |> ignore
          @bridge.put(
            v_state.val,
            "plan",
            @bridge.invoke(
              @bridge.get(bindings, "prepareDuplicateKeys"),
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
              "Keep " +
              @bridge.text(v_kind) +
              ": " +
              @bridge.text(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_state.val, "plan"), "preview"),
                    "retained",
                  ),
                  "length",
                ),
              ) +
              " retained, " +
              @bridge.text(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_state.val, "plan"), "preview"),
                    "removed",
                  ),
                  "length",
                ),
              ) +
              " removed, " +
              @bridge.text(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_state.val, "plan"), "preview"),
                    "unresolvedBlankKeys",
                  ),
                  "length",
                ),
              ) +
              " blank-key records unresolved and retained. Review every group before Apply.",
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
            @bridge.get(bindings, "applyDuplicateKeys"),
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
              "Key resolution applied to unsaved draft. Blank keys remain for explicit correction. Save explicitly to persist.",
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
          ])
          |> ignore
          @bridge.put(v_state.val, "undo", @bridge.null_value) |> ignore
          @bridge.invoke(v_clear.val, [
            v_panel,
            v_state.val,
            @bridge.value("Original draft restored."),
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
  v_field.val = @bridge.value((v_p : @bridge.V, v_n : @bridge.V) => {
    @bridge.call(v_p, "querySelector", [
      @bridge.value("[data-table-deduplicate-" + @bridge.text(v_n) + "]"),
    ])
  })
  v_button.val = @bridge.value((v_p : @bridge.V, v_n : @bridge.V) => {
    @bridge.call(v_p, "querySelector", [
      @bridge.value(
        "[data-action=\"source-table-deduplicate-" + @bridge.text(v_n) + "\"]",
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
  @bridge.object([
    ("syncTableDeduplicate", v_sync_table_deduplicate.val),
    ("changeTableDeduplicate", v_change_table_deduplicate.val),
    ("actTableDeduplicate", v_act_table_deduplicate.val),
  ])
}
