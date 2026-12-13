///|
/// ui/rabbita-desk/source-json-comparison-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__p_a_g_e__s_i_z_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__p_r_e_v_i_e_w__s_i_z_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_find : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_identity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_invalidate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_json_comparison : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_json_comparison : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_json_comparison : Ref[@bridge.V] = Ref(@bridge.missing)
  v_button.val = @bridge.value((v_name : @bridge.V, v_label : @bridge.V) => {
    let v_item : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    @bridge.put(v_item, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_item, "className", @bridge.value("secondary-button"))
    |> ignore
    @bridge.put(
      @bridge.get(v_item, "dataset"),
      "action",
      @bridge.value("source-json-compare-" + @bridge.text(v_name) + ""),
    )
    |> ignore
    @bridge.put(v_item, "textContent", v_label) |> ignore
    return v_item
  })
  v_create_panel.val = @bridge.value((v_surface : @bridge.V) => {
    let v_panel : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("details")],
    )
    @bridge.call(v_panel, "setAttribute", [
      @bridge.value("data-json-comparison"),
      @bridge.value(""),
    ])
    |> ignore
    let v_title : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("summary")],
    )
    @bridge.put(v_title, "textContent", @bridge.value("Compare JSON versions"))
    |> ignore
    let v_help : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    @bridge.put(
      v_help,
      "textContent",
      @bridge.value(
        "Paste reference JSON to compare against the entire current draft. Object order and equivalent string escapes are ignored; number tokens are exact. Arrays compare by position, not record ID. Neither input is changed or saved.",
      ),
    )
    |> ignore
    let v_reference : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("textarea")],
    )
    @bridge.call(v_reference, "setAttribute", [
      @bridge.value("data-json-compare-reference"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_reference, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Reference JSON before the current draft"),
    ])
    |> ignore
    @bridge.put(v_reference, "rows", @bridge.value(6)) |> ignore
    @bridge.put(v_reference, "spellcheck", @bridge.value(false)) |> ignore
    let v_status : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("data-json-compare-status"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_results : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.call(v_results, "setAttribute", [
      @bridge.value("data-json-compare-results"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_panel, "append", [
      v_title,
      v_help,
      v_reference,
      @bridge.invoke(v_button.val, [
        @bridge.value("run"),
        @bridge.value("Compare versions"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("clear"),
        @bridge.value("Clear comparison"),
      ]),
      v_status,
      @bridge.invoke(v_button.val, [
        @bridge.value("download"),
        @bridge.value("Download difference report"),
      ]),
      v_results,
      @bridge.invoke(v_button.val, [
        @bridge.value("previous"),
        @bridge.value("Previous differences"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("next"),
        @bridge.value("Next differences"),
      ]),
    ])
    |> ignore
    @bridge.call(v_surface, "append", [v_panel]) |> ignore
    return v_panel
  })
  v_invalidate.val = @bridge.value((
    v_panel : @bridge.V,
    v_state : @bridge.V,
    v_message : @bridge.V,
  ) => {
    @bridge.put(v_state, "result", @bridge.null_value) |> ignore
    @bridge.put(v_state, "page", @bridge.value(0)) |> ignore
    @bridge.put(
      v_state,
      "generation",
      @bridge.add(@bridge.get(v_state, "generation"), @bridge.value(1)),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("results")]),
      "replaceChildren",
      [],
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
      "textContent",
      v_message,
    )
    |> ignore
    for
      item_2208 in @bridge.entries(
        @bridge.list([
          @bridge.value("download"),
          @bridge.value("previous"),
          @bridge.value("next"),
        ]),
      ) {
      let v_name : @bridge.V = item_2208
      @bridge.put(
        @bridge.invoke(v_action.val, [v_panel, v_name]),
        "disabled",
        @bridge.value(true),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_sync_json_comparison.val = @bridge.value((v_parts : @bridge.V) => {
    let mut v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-json-comparison]")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_parts, "language"),
            @bridge.value("JSON"),
          ),
        ),
      ) {
      if @bridge.truth(v_panel) {
        @bridge.put(v_panel, "hidden", @bridge.value(true)) |> ignore
        @bridge.put(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("reference")]),
          "value",
          @bridge.value(""),
        )
        |> ignore
        @bridge.call(v_states.val, "delete", [v_panel]) |> ignore
        @bridge.call(
          @bridge.invoke(v_find.val, [v_panel, @bridge.value("results")]),
          "replaceChildren",
          [],
        )
        |> ignore
      }
      return @bridge.missing
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_panel))) {
      ({
        v_panel = @bridge.invoke(v_create_panel.val, [
          @bridge.get(v_parts, "surface"),
        ])
        v_panel
      })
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
          ("generation", @bridge.value(0)),
        ])
        v_state
      })
      |> ignore
      @bridge.call(v_states.val, "set", [v_panel, v_state]) |> ignore
      @bridge.put(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("reference")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_invalidate.val, [
        v_panel,
        v_state,
        @bridge.value(
          "Paste a reference JSON document, then compare it with the current draft.",
        ),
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
      @bridge.invoke(v_invalidate.val, [
        v_panel,
        v_state,
        @bridge.value(
          "Draft or editor availability changed. Compare versions again; the reference is retained.",
        ),
      ])
      |> ignore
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
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("reference")]),
      "disabled",
      @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_action.val, [v_panel, @bridge.value("run")]),
      "disabled",
      @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_action.val, [v_panel, @bridge.value("clear")]),
      "disabled",
      @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
    )
    |> ignore
    @bridge.missing
  })
  v_change_json_comparison.val = @bridge.value((v_parts : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
      return @bridge.missing
    }
    @bridge.invoke(v_sync_json_comparison.val, [v_parts]) |> ignore
    let v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-json-comparison]")],
    )
    let v_state : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    if @bridge.truth(v_state) {
      @bridge.invoke(v_invalidate.val, [
        v_panel,
        v_state,
        @bridge.value("Reference changed. Compare versions again."),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_render.val = @bridge.value((v_panel : @bridge.V, v_state : @bridge.V) => {
    let v_total : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_start : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_state, "page")) *
      @bridge.number(v__p_a_g_e__s_i_z_e.val),
    )
    v_total.val = @bridge.get(
      @bridge.get(@bridge.get(v_state, "result"), "counts"),
      "total",
    )
    @bridge.put(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
      "textContent",
      if @bridge.truth(v_total.val) {
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.get(
              @bridge.get(@bridge.get(v_state, "result"), "counts"),
              "added",
            ),
          ) +
          " added, " +
          @bridge.text(
            @bridge.get(
              @bridge.get(@bridge.get(v_state, "result"), "counts"),
              "removed",
            ),
          ) +
          " removed, " +
          @bridge.text(
            @bridge.get(
              @bridge.get(@bridge.get(v_state, "result"), "counts"),
              "changed",
            ),
          ) +
          " changed subtrees. Differences " +
          @bridge.text(@bridge.add(v_start, @bridge.value(1))) +
          "–" +
          @bridge.text(
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.add(v_start, v__p_a_g_e__s_i_z_e.val),
              v_total.val,
            ]),
          ) +
          " of " +
          @bridge.text(v_total.val) +
          ". Previews show up to 1,000 UTF-16 units; the report contains complete changed values.",
        )
      } else {
        @bridge.value(
          "No value differences under these comparison rules. Formatting, object member order and equivalent string escapes may still differ.",
        )
      },
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_find.val, [v_panel, @bridge.value("results")]),
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.call(
              @bridge.get(@bridge.get(v_state, "result"), "changes"),
              "slice",
              [v_start, @bridge.add(v_start, v__p_a_g_e__s_i_z_e.val)],
            ),
            "map",
            [
              @bridge.value((v_change : @bridge.V, v_offset : @bridge.V) => {
                let v_row : @bridge.V = @bridge.call(
                  @bridge.global("document"),
                  "createElement",
                  [@bridge.value("div")],
                )
                let v_heading : @bridge.V = @bridge.call(
                  @bridge.global("document"),
                  "createElement",
                  [@bridge.value("p")],
                )
                @bridge.put(
                  v_heading,
                  "textContent",
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_change, "kind")) +
                    " · " +
                    @bridge.text(
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.get(v_change, "pointer"),
                      ]),
                    ) +
                    "" +
                    @bridge.text(
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_change, "pointer"),
                              @bridge.value(""),
                            ),
                          ),
                        ) {
                        @bridge.value(" (root)")
                      } else {
                        @bridge.value("")
                      },
                    ) +
                    "",
                  ),
                )
                |> ignore
                @bridge.call(v_row, "append", [v_heading]) |> ignore
                for
                  item_4740 in @bridge.entries(
                    @bridge.list([
                      @bridge.list([
                        @bridge.value("Reference"),
                        @bridge.get(v_change, "before"),
                      ]),
                      @bridge.list([
                        @bridge.value("Current draft"),
                        @bridge.get(v_change, "after"),
                      ]),
                    ]),
                  ) {
                  let group_4751 : @bridge.V = item_4740
                  let v_label : @bridge.V = @bridge.get(group_4751, "0")
                  let v_value : @bridge.V = @bridge.get(group_4751, "1")
                  let v_preview : @bridge.V = @bridge.call(
                    @bridge.global("document"),
                    "createElement",
                    [@bridge.value("pre")],
                  )
                  @bridge.put(
                    @bridge.get(v_preview, "style"),
                    "whiteSpace",
                    @bridge.value("pre-wrap"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_preview, "style"),
                    "maxHeight",
                    @bridge.value("10rem"),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_preview, "style"),
                    "overflow",
                    @bridge.value("auto"),
                  )
                  |> ignore
                  @bridge.put(
                    v_preview,
                    "textContent",
                    if @bridge.truth(v_value) {
                      @bridge.value(
                        "" +
                        @bridge.text(v_label) +
                        " (" +
                        @bridge.text(@bridge.get(v_value, "type")) +
                        "):\n" +
                        @bridge.text(
                          @bridge.call(@bridge.get(v_value, "json"), "slice", [
                            @bridge.value(0),
                            v__p_r_e_v_i_e_w__s_i_z_e.val,
                          ]),
                        ) +
                        "" +
                        @bridge.text(
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.get(
                                    @bridge.get(v_value, "json"),
                                    "length",
                                  ),
                                  v__p_r_e_v_i_e_w__s_i_z_e.val,
                                  ">",
                                ),
                              ),
                            ) {
                            @bridge.value(
                              "\n[Preview shortened; full value in report]",
                            )
                          } else {
                            @bridge.value("")
                          },
                        ) +
                        "",
                      )
                    } else {
                      @bridge.value("" + @bridge.text(v_label) + ": absent")
                    },
                  )
                  |> ignore
                  @bridge.call(v_row, "append", [v_preview]) |> ignore
                }
                let v_select : @bridge.V = @bridge.invoke(v_button.val, [
                  @bridge.value("select"),
                  @bridge.value("Select current value in editor"),
                ])
                @bridge.put(
                  @bridge.get(v_select, "dataset"),
                  "jsonCompareIndex",
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.add(v_start, v_offset),
                  ]),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_select, "dataset"),
                  "jsonCompareGeneration",
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.get(v_state, "generation"),
                  ]),
                )
                |> ignore
                @bridge.put(
                  v_select,
                  "disabled",
                  @bridge.value(!@bridge.truth(@bridge.get(v_change, "after"))),
                )
                |> ignore
                @bridge.call(v_row, "append", [v_select]) |> ignore
                return v_row
              }),
            ],
          ),
        ]),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_action.val, [v_panel, @bridge.value("download")]),
      "disabled",
      @bridge.value(false),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_action.val, [v_panel, @bridge.value("previous")]),
      "disabled",
      @bridge.value(
        @bridge.equal(@bridge.get(v_state, "page"), @bridge.value(0)),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_action.val, [v_panel, @bridge.value("next")]),
      "disabled",
      @bridge.value(
        @bridge.compare(
          @bridge.add(v_start, v__p_a_g_e__s_i_z_e.val),
          v_total.val,
          ">=",
        ),
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_act_json_comparison.val = @bridge.value((
    v_parts : @bridge.V,
    v_target : @bridge.V,
    v_reveal : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_parts)), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_parts, "language"),
                    @bridge.value("JSON"),
                  ),
                )
              }),
              () => @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_parts, "surface"), "isConnected"),
                ),
              )
            },
          ),
          () => @bridge.get(v_target, "disabled"),
        ),
      ) {
      return @bridge.missing
    }
    let v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-json-comparison]")],
    )
    let v_previous : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    @bridge.invoke(v_sync_json_comparison.val, [v_parts]) |> ignore
    let v_state : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_previous)), () => {
          @bridge.value(!@bridge.equal(v_previous, v_state))
        }),
      ) {
      return @bridge.missing
    }
    let v_kind : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_target, "dataset"), "action"),
      "slice",
      [@bridge.get(@bridge.value("source-json-compare-"), "length")],
    )
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("clear"))),
      ) {
      @bridge.put(
        @bridge.invoke(v_find.val, [v_panel, @bridge.value("reference")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_invalidate.val, [
        v_panel,
        v_state,
        @bridge.value(
          "Comparison cleared. Paste reference JSON to start again.",
        ),
      ])
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(@bridge.value(@bridge.equal(v_kind, @bridge.value("run")))) {
      @bridge.invoke(v_invalidate.val, [v_panel, v_state, @bridge.value("")])
      |> ignore
      match
        @bridge.attempt(() => {
          @bridge.put(
            v_state,
            "reference",
            @bridge.get(
              @bridge.invoke(v_find.val, [v_panel, @bridge.value("reference")]),
              "value",
            ),
          )
          |> ignore
          @bridge.put(
            v_state,
            "result",
            @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
              @bridge.get(v_state, "reference"),
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
            ]),
          )
          |> ignore
          @bridge.invoke(v_render.val, [v_panel, v_state]) |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.invoke(v_invalidate.val, [
            v_panel,
            v_state,
            @bridge.get(v_error, "message"),
          ])
          |> ignore
        }
      }
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_state, "result"))),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_state, "reference"),
            @bridge.get(
              @bridge.invoke(v_find.val, [v_panel, @bridge.value("reference")]),
              "value",
            ),
          ),
        ),
      ) {
      @bridge.invoke(v_invalidate.val, [
        v_panel,
        v_state,
        @bridge.value("Reference changed. Compare versions again."),
      ])
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("previous"))),
          () => @bridge.value(@bridge.equal(v_kind, @bridge.value("next"))),
        ),
      ) {
      @bridge.put(
        v_state,
        "page",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "ceil", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(@bridge.get(v_state, "result"), "counts"),
                        "total",
                      ),
                    ) /
                    @bridge.number(v__p_a_g_e__s_i_z_e.val),
                  ),
                ]),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
            @bridge.add(
              @bridge.get(v_state, "page"),
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_kind, @bridge.value("next"))),
                ) {
                @bridge.value(1)
              } else {
                @bridge.value(-@bridge.number(@bridge.value(1)))
              },
            ),
          ]),
        ]),
      )
      |> ignore
      @bridge.put(
        v_state,
        "generation",
        @bridge.add(@bridge.get(v_state, "generation"), @bridge.value(1)),
      )
      |> ignore
      @bridge.invoke(v_render.val, [v_panel, v_state]) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("select"))),
      ) {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(
                @bridge.get(v_target, "dataset"),
                "jsonCompareGeneration",
              ),
              @bridge.invoke(@bridge.global("String"), [
                @bridge.get(v_state, "generation"),
              ]),
            ),
          ),
        ) {
        return @bridge.missing
      }
      let v_selected : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.get(@bridge.get(v_state, "result"), "changes"),
          @bridge.text(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(@bridge.get(v_target, "dataset"), "jsonCompareIndex"),
            ]),
          ),
        ),
        "after",
      )
      if @bridge.truth(v_selected) {
        @bridge.invoke(v_reveal, [
          v_parts,
          @bridge.object([
            (
              "path",
              @bridge.get(
                @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
                "sourcePath",
              ),
            ),
            ("start", @bridge.get(v_selected, "start")),
            ("end", @bridge.get(v_selected, "end")),
            (
              "line",
              @bridge.get(
                @bridge.call(
                  @bridge.call(
                    @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                    "slice",
                    [@bridge.value(0), @bridge.get(v_selected, "start")],
                  ),
                  "split",
                  [@bridge.value("\n")],
                ),
                "length",
              ),
            ),
          ]),
        ])
        |> ignore
      }
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("download"))),
      ) {
      let mut v_url : @bridge.V = @bridge.missing
      defer (if @bridge.truth(v_url) {
        @bridge.invoke(@bridge.global("setTimeout"), [
          @bridge.value(() => {
            @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
          }),
          @bridge.value(1000),
        ])
        |> ignore
      })
      match
        @bridge.attempt(() => {
          ({
            v_url = @bridge.call(@bridge.global("URL"), "createObjectURL", [
              @bridge.construct(@bridge.global("Blob"), [
                @bridge.list([
                  @bridge.invoke(
                    @bridge.get(bindings, "jsonComparisonReport"),
                    [
                      @bridge.get(v_state, "result"),
                      @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
                    ],
                  ),
                ]),
                @bridge.object([
                  ("type", @bridge.value("application/json;charset=utf-8")),
                ]),
              ]),
            ])
            v_url
          })
          |> ignore
          let v_link : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("a")],
          )
          @bridge.put(v_link, "href", v_url) |> ignore
          @bridge.put(
            v_link,
            "download",
            @bridge.value("json-differences.json"),
          )
          |> ignore
          {
            let outcome = @bridge.attempt(() => {
              @bridge.call(
                @bridge.get(@bridge.global("document"), "body"),
                "append",
                [v_link],
              )
              |> ignore
              @bridge.call(v_link, "click", []) |> ignore
              None
            })
            @bridge.call(v_link, "remove", []) |> ignore
            match outcome {
              Ok(_) => ()
              Err(cause) => @bridge.throw_error(cause) |> ignore
            }
          }
          @bridge.put(
            @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
            "textContent",
            @bridge.value(
              "Difference report download requested. It contains complete changed values from the reference and current draft; neither input was saved.",
            ),
          )
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.put(
            @bridge.invoke(v_find.val, [v_panel, @bridge.value("status")]),
            "textContent",
            @bridge.value(
              "Could not download comparison: " +
              @bridge.text(@bridge.get(v_error, "message")) +
              "",
            ),
          )
          |> ignore
        }
      }
    }
    @bridge.missing
  })
  v_states.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v__p_a_g_e__s_i_z_e.val = @bridge.value(25)
  v__p_r_e_v_i_e_w__s_i_z_e.val = @bridge.value(1000)
  v_find.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-json-compare-" + @bridge.text(v_name) + "]"),
    ])
  })
  v_action.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value(
        "[data-action=\"source-json-compare-" + @bridge.text(v_name) + "\"]",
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
  @bridge.object([
    ("syncJsonComparison", v_sync_json_comparison.val),
    ("changeJsonComparison", v_change_json_comparison.val),
    ("actJsonComparison", v_act_json_comparison.val),
  ])
}
