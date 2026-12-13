///|
/// ui/rabbita-desk/source-json-explorer.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__p_a_g_e__s_i_z_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__p_r_e_v_i_e_w__s_i_z_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_control : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_identity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_json_explorer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_json_explorer : Ref[@bridge.V] = Ref(@bridge.missing)
  v_button.val = @bridge.value((v_action : @bridge.V, v_label : @bridge.V) => {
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
      @bridge.value("source-json-" + @bridge.text(v_action) + ""),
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
      @bridge.value("data-json-explorer"),
      @bridge.value(""),
    ])
    |> ignore
    let v_summary : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("summary")],
    )
    @bridge.put(v_summary, "textContent", @bridge.value("Explore JSON values"))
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
        "Inspect the current draft, including unsaved changes. Downloads contain only the chosen value; they do not save the source.",
      ),
    )
    |> ignore
    let v_pointer : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("input")],
    )
    @bridge.call(v_pointer, "setAttribute", [
      @bridge.value("data-json-pointer"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_pointer, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("JSON Pointer; empty means root"),
    ])
    |> ignore
    @bridge.put(v_pointer, "placeholder", @bridge.value("/orders/0")) |> ignore
    let v_status : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("data-json-status"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_preview : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("pre")],
    )
    @bridge.call(v_preview, "setAttribute", [
      @bridge.value("data-json-preview"),
      @bridge.value(""),
    ])
    |> ignore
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
    let v_children : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.call(v_children, "setAttribute", [
      @bridge.value("data-json-children"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_children, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("JSON child values"),
    ])
    |> ignore
    @bridge.call(v_panel, "append", [
      v_summary,
      v_help,
      v_pointer,
      @bridge.invoke(v_button.val, [
        @bridge.value("go"),
        @bridge.value("Inspect pointer"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("parent"),
        @bridge.value("Parent"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("root"),
        @bridge.value("Root"),
      ]),
      v_status,
      @bridge.invoke(v_button.val, [
        @bridge.value("select"),
        @bridge.value("Select value in editor"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("download"),
        @bridge.value("Download value JSON"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("replace-open"),
        @bridge.value("Replace displayed value"),
      ]),
      v_preview,
      v_children,
      @bridge.invoke(v_button.val, [
        @bridge.value("previous"),
        @bridge.value("Previous values"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("next"),
        @bridge.value("Next values"),
      ]),
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "createJsonReplacementPanel"), [
      v_panel,
      v_button.val,
    ])
    |> ignore
    @bridge.call(v_panel, "append", [
      @bridge.invoke(v_button.val, [
        @bridge.value("insert-open"),
        @bridge.value("Insert member or item"),
      ]),
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "createJsonInsertionPanel"), [
      v_panel,
      v_button.val,
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "createJsonRemovalPanel"), [
      v_panel,
      v_button.val,
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "createJsonMovePanel"), [
      v_panel,
      v_button.val,
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "createJsonCopyPanel"), [
      v_panel,
      v_button.val,
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "createJsonOrderPanel"), [
      v_panel,
      v_button.val,
    ])
    |> ignore
    @bridge.call(v_surface, "append", [v_panel]) |> ignore
    return v_panel
  })
  v_sync_json_explorer.val = @bridge.value((v_parts : @bridge.V) => {
    let v_message : Ref[@bridge.V] = Ref(@bridge.missing)
    let mut v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-json-explorer]")],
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
        @bridge.call(v_states.val, "delete", [v_panel]) |> ignore
        @bridge.invoke(@bridge.get(bindings, "resetJsonReplacement"), [v_panel])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "resetJsonInsertion"), [v_panel])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "resetJsonRemoval"), [v_panel])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "resetJsonMove"), [v_panel])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "resetJsonCopy"), [v_panel])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "resetJsonOrder"), [v_panel])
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
    let v_key : @bridge.V = @bridge.invoke(v_identity.val, [v_parts])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_state)), () => {
          @bridge.value(!@bridge.equal(@bridge.get(v_state, "identity"), v_key))
        }),
      ) {
      ({
        v_state = @bridge.object([
          ("identity", v_key),
          ("pointer", @bridge.value("")),
          ("page", @bridge.value(0)),
          ("text", @bridge.null_value),
          ("root", @bridge.null_value),
          ("node", @bridge.null_value),
          ("generation", @bridge.value(0)),
        ])
        v_state
      })
      |> ignore
      @bridge.call(v_states.val, "set", [v_panel, v_state]) |> ignore
      @bridge.put(
        @bridge.invoke(v_control.val, [v_panel, @bridge.value("pointer")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "resetJsonReplacement"), [v_panel])
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "resetJsonInsertion"), [v_panel])
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "resetJsonRemoval"), [v_panel])
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "resetJsonMove"), [v_panel])
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "resetJsonCopy"), [v_panel])
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "resetJsonOrder"), [v_panel])
      |> ignore
    }
    let v_signature : @bridge.V = @bridge.call(
      @bridge.global("JSON"),
      "stringify",
      [
        @bridge.list([
          @bridge.get(@bridge.get(v_parts, "editor"), "value"),
          @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
          @bridge.get(v_state, "pointer"),
          @bridge.get(v_state, "page"),
        ]),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_state, "signature"), v_signature),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(v_state, "signature", v_signature) |> ignore
    @bridge.put(
      v_state,
      "generation",
      @bridge.add(@bridge.get(v_state, "generation"), @bridge.value(1)),
    )
    |> ignore
    let mut v_error : @bridge.V = @bridge.value("")
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_state, "text"),
            @bridge.get(@bridge.get(v_parts, "editor"), "value"),
          ),
        ),
      ) {
      @bridge.put(
        v_state,
        "text",
        @bridge.get(@bridge.get(v_parts, "editor"), "value"),
      )
      |> ignore
      @bridge.put(v_state, "root", @bridge.null_value) |> ignore
      @bridge.put(v_state, "parseError", @bridge.value("")) |> ignore
      @bridge.put(v_state, "page", @bridge.value(0)) |> ignore
      match
        @bridge.attempt(() => {
          @bridge.put(
            v_state,
            "root",
            @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [
              @bridge.get(v_state, "text"),
            ]),
          )
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_problem : @bridge.V = failure
          @bridge.put(v_state, "parseError", @bridge.get(v_problem, "message"))
          |> ignore
        }
      }
    }
    @bridge.put(v_state, "node", @bridge.null_value) |> ignore
    match
      @bridge.attempt(() => {
        if @bridge.truth(@bridge.get(v_state, "parseError")) {
          return Some(
            @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.get(v_state, "parseError"),
              ]),
            ),
          )
        }
        @bridge.put(
          v_state,
          "node",
          @bridge.invoke(@bridge.get(bindings, "resolveJsonPointer"), [
            @bridge.get(v_state, "root"),
            @bridge.get(v_state, "pointer"),
          ]),
        )
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_problem : @bridge.V = failure
        ({
          v_error = @bridge.get(v_problem, "message")
          v_error
        })
        |> ignore
      }
    }
    let v_children : @bridge.V = if @bridge.truth(@bridge.get(v_state, "node")) {
      @bridge.invoke(@bridge.get(bindings, "jsonChildPointers"), [
        @bridge.get(v_state, "node"),
        @bridge.get(v_state, "pointer"),
      ])
    } else {
      @bridge.list([])
    }
    @bridge.put(
      v_state,
      "page",
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.get(v_state, "page"),
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "ceil", [
                @bridge.value(
                  @bridge.number(@bridge.get(v_children, "length")) /
                  @bridge.number(v__p_a_g_e__s_i_z_e.val),
                ),
              ]),
            ) -
            @bridge.number(@bridge.value(1)),
          ),
        ]),
      ]),
    )
    |> ignore
    let v_start : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_state, "page")) *
      @bridge.number(v__p_a_g_e__s_i_z_e.val),
    )
    let v_raw : @bridge.V = if @bridge.truth(@bridge.get(v_state, "node")) {
      @bridge.call(@bridge.get(v_state, "text"), "slice", [
        @bridge.get(@bridge.get(v_state, "node"), "start"),
        @bridge.get(@bridge.get(v_state, "node"), "end"),
      ])
    } else {
      @bridge.value("")
    }
    v_message.val = @bridge.alternative(v_error, () => {
      @bridge.add(
        @bridge.add(
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_state, "pointer"), () => {
                @bridge.value("(root)")
              }),
            ) +
            " · " +
            @bridge.text(@bridge.get(@bridge.get(v_state, "node"), "type")) +
            " · " +
            @bridge.text(@bridge.get(v_raw, "length")) +
            " UTF-16 units · ",
          ),
          if @bridge.truth(@bridge.get(v_children, "length")) {
            @bridge.value(
              "children " +
              @bridge.text(@bridge.add(v_start, @bridge.value(1))) +
              "–" +
              @bridge.text(
                @bridge.call(@bridge.global("Math"), "min", [
                  @bridge.add(v_start, v__p_a_g_e__s_i_z_e.val),
                  @bridge.get(v_children, "length"),
                ]),
              ) +
              " of " +
              @bridge.text(@bridge.get(v_children, "length")) +
              "",
            )
          } else {
            @bridge.value("no child values")
          },
        ),
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_raw, "length"),
                v__p_r_e_v_i_e_w__s_i_z_e.val,
                ">",
              ),
            ),
          ) {
          @bridge.value(
            " · preview shortened; selection and download include the full value",
          )
        } else {
          @bridge.value("")
        },
      )
    })
    @bridge.put(
      @bridge.invoke(v_control.val, [v_panel, @bridge.value("status")]),
      "textContent",
      v_message.val,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_control.val, [v_panel, @bridge.value("preview")]),
      "textContent",
      @bridge.call(v_raw, "slice", [
        @bridge.value(0),
        v__p_r_e_v_i_e_w__s_i_z_e.val,
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_control.val, [v_panel, @bridge.value("pointer")]),
      "disabled",
      @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
    )
    |> ignore
    let v_set_disabled : @bridge.V = @bridge.value((
      v_action : @bridge.V,
      v_unavailable : @bridge.V,
    ) => {
      @bridge.put(
        @bridge.call(v_panel, "querySelector", [
          @bridge.value(
            "[data-action=\"source-json-" + @bridge.text(v_action) + "\"]",
          ),
        ]),
        "disabled",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
          () => v_unavailable,
        ),
      )
      |> ignore
      @bridge.missing
    })
    @bridge.invoke(v_set_disabled, [@bridge.value("go"), @bridge.value(false)])
    |> ignore
    @bridge.invoke(v_set_disabled, [
      @bridge.value("parent"),
      @bridge.value(!@bridge.truth(@bridge.get(v_state, "pointer"))),
    ])
    |> ignore
    @bridge.invoke(v_set_disabled, [
      @bridge.value("root"),
      @bridge.value(!@bridge.truth(@bridge.get(v_state, "pointer"))),
    ])
    |> ignore
    @bridge.invoke(v_set_disabled, [
      @bridge.value("select"),
      @bridge.value(!@bridge.truth(@bridge.get(v_state, "node"))),
    ])
    |> ignore
    @bridge.invoke(v_set_disabled, [
      @bridge.value("download"),
      @bridge.value(!@bridge.truth(@bridge.get(v_state, "node"))),
    ])
    |> ignore
    @bridge.invoke(v_set_disabled, [
      @bridge.value("replace-open"),
      @bridge.value(!@bridge.truth(@bridge.get(v_state, "node"))),
    ])
    |> ignore
    @bridge.invoke(v_set_disabled, [
      @bridge.value("insert-open"),
      @bridge.value(
        !@bridge.truth(
          @bridge.call(
            @bridge.list([@bridge.value("object"), @bridge.value("array")]),
            "includes",
            [@bridge.get(@bridge.get(v_state, "node"), "type")],
          ),
        ),
      ),
    ])
    |> ignore
    @bridge.invoke(v_set_disabled, [
      @bridge.value("previous"),
      @bridge.value(
        @bridge.equal(@bridge.get(v_state, "page"), @bridge.value(0)),
      ),
    ])
    |> ignore
    @bridge.invoke(v_set_disabled, [
      @bridge.value("next"),
      @bridge.value(
        @bridge.compare(
          @bridge.add(v_start, v__p_a_g_e__s_i_z_e.val),
          @bridge.get(v_children, "length"),
          ">=",
        ),
      ),
    ])
    |> ignore
    @bridge.put(
      v_state,
      "signature",
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.list([
          @bridge.get(@bridge.get(v_parts, "editor"), "value"),
          @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
          @bridge.get(v_state, "pointer"),
          @bridge.get(v_state, "page"),
        ]),
      ]),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v_control.val, [v_panel, @bridge.value("children")]),
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.call(v_children, "slice", [
              v_start,
              @bridge.add(v_start, v__p_a_g_e__s_i_z_e.val),
            ]),
            "map",
            [
              @bridge.value((v_child : @bridge.V) => {
                let v_item : @bridge.V = @bridge.invoke(v_button.val, [
                  @bridge.value("child"),
                  @bridge.value(
                    "" +
                    @bridge.text(
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.get(v_child, "key"),
                      ]),
                    ) +
                    " · " +
                    @bridge.text(
                      @bridge.get(@bridge.get(v_child, "node"), "type"),
                    ) +
                    "" +
                    @bridge.text(
                      if @bridge.truth(@bridge.get(v_child, "ambiguous")) {
                        @bridge.value(" · duplicate key; inspect parent")
                      } else {
                        @bridge.value("")
                      },
                    ) +
                    "",
                  ),
                ])
                @bridge.put(
                  @bridge.get(v_item, "dataset"),
                  "jsonTarget",
                  @bridge.get(v_child, "pointer"),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_item, "dataset"),
                  "jsonSnapshot",
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.get(v_state, "generation"),
                  ]),
                )
                |> ignore
                @bridge.put(
                  v_item,
                  "disabled",
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
                    () => @bridge.get(v_child, "ambiguous"),
                  ),
                )
                |> ignore
                return v_item
              }),
            ],
          ),
        ]),
      ]),
    )
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncJsonReplacement"), [
      v_parts, v_panel, v_state,
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncJsonInsertion"), [
      v_parts, v_panel, v_state,
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncJsonRemoval"), [
      v_parts, v_panel, v_state,
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncJsonMove"), [
      v_parts, v_panel, v_state,
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncJsonCopy"), [
      v_parts, v_panel, v_state,
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncJsonOrder"), [
      v_parts, v_panel, v_state,
    ])
    |> ignore
    @bridge.missing
  })
  v_act_json_explorer.val = @bridge.value((
    v_parts : @bridge.V,
    v_action : @bridge.V,
    v_reveal : @bridge.V,
  ) => {
    if @bridge.truth(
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
      ) {
      return @bridge.missing
    }
    let v_panel : @bridge.V = @bridge.call(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-json-explorer]")],
    )
    let v_before : @bridge.V = @bridge.call(v_states.val, "get", [v_panel])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_before)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_before, "identity"),
                @bridge.invoke(v_identity.val, [v_parts]),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_before, "text"),
                @bridge.get(@bridge.get(v_parts, "editor"), "value"),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_sync_json_explorer.val, [v_parts]) |> ignore
      if @bridge.truth(v_panel) {
        @bridge.put(
          @bridge.invoke(v_control.val, [v_panel, @bridge.value("status")]),
          "textContent",
          @bridge.value(
            "Draft changed. Inspect the refreshed value before selecting, downloading or replacing.",
          ),
        )
        |> ignore
      }
      return @bridge.missing
    }
    let v_kind : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_action, "dataset"), "action"),
      "slice",
      [@bridge.get(@bridge.value("source-json-"), "length")],
    )
    if @bridge.truth(
        @bridge.call(v_kind, "startsWith", [@bridge.value("copy-")]),
      ) {
      @bridge.invoke(@bridge.get(bindings, "actJsonCopy"), [
        v_parts,
        v_panel,
        v_before,
        @bridge.call(v_kind, "slice", [
          @bridge.get(@bridge.value("copy-"), "length"),
        ]),
      ])
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.call(v_kind, "startsWith", [@bridge.value("order-")]),
      ) {
      @bridge.invoke(@bridge.get(bindings, "actJsonOrder"), [
        v_parts,
        v_panel,
        v_before,
        @bridge.call(v_kind, "slice", [
          @bridge.get(@bridge.value("order-"), "length"),
        ]),
      ])
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.call(v_kind, "startsWith", [@bridge.value("move-")]),
      ) {
      @bridge.invoke(@bridge.get(bindings, "actJsonMove"), [
        v_parts,
        v_panel,
        v_before,
        @bridge.call(v_kind, "slice", [
          @bridge.get(@bridge.value("move-"), "length"),
        ]),
      ])
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.call(v_kind, "startsWith", [@bridge.value("remove-")]),
      ) {
      @bridge.invoke(@bridge.get(bindings, "actJsonRemoval"), [
        v_parts,
        v_panel,
        v_before,
        @bridge.call(v_kind, "slice", [
          @bridge.get(@bridge.value("remove-"), "length"),
        ]),
      ])
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.call(v_kind, "startsWith", [@bridge.value("insert-")]),
      ) {
      @bridge.invoke(@bridge.get(bindings, "actJsonInsertion"), [
        v_parts,
        v_panel,
        v_before,
        @bridge.call(v_kind, "slice", [
          @bridge.get(@bridge.value("insert-"), "length"),
        ]),
      ])
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.call(v_kind, "startsWith", [@bridge.value("replace-")]),
      ) {
      @bridge.invoke(@bridge.get(bindings, "actJsonReplacement"), [
        v_parts,
        v_panel,
        v_before,
        @bridge.call(v_kind, "slice", [
          @bridge.get(@bridge.value("replace-"), "length"),
        ]),
      ])
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(@bridge.value(@bridge.equal(v_kind, @bridge.value("go")))) {
      @bridge.put(
        v_before,
        "pointer",
        @bridge.get(
          @bridge.invoke(v_control.val, [v_panel, @bridge.value("pointer")]),
          "value",
        ),
      )
      |> ignore
      @bridge.put(v_before, "page", @bridge.value(0)) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("root"))),
      ) {
      @bridge.put(v_before, "pointer", @bridge.value("")) |> ignore
      @bridge.put(v_before, "page", @bridge.value(0)) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("parent"))),
      ) {
      @bridge.put(
        v_before,
        "pointer",
        @bridge.call(@bridge.get(v_before, "pointer"), "slice", [
          @bridge.value(0),
          @bridge.call(@bridge.get(v_before, "pointer"), "lastIndexOf", [
            @bridge.value("/"),
          ]),
        ]),
      )
      |> ignore
      @bridge.put(v_before, "page", @bridge.value(0)) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("child"))),
      ) {
      if @bridge.truth(
          @bridge.alternative(@bridge.get(v_action, "disabled"), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_action, "dataset"), "jsonSnapshot"),
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.get(v_before, "generation"),
                ]),
              ),
            )
          }),
        ) {
        return @bridge.missing
      }
      @bridge.put(
        v_before,
        "pointer",
        @bridge.get(@bridge.get(v_action, "dataset"), "jsonTarget"),
      )
      |> ignore
      @bridge.put(v_before, "page", @bridge.value(0)) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("previous"))),
      ) {
      @bridge.put(
        v_before,
        "page",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(v_before, "page")) -
            @bridge.number(@bridge.value(1)),
          ),
        ]),
      )
      |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("next"))),
      ) {
      @bridge.put(
        v_before,
        "page",
        @bridge.add(@bridge.get(v_before, "page"), @bridge.value(1)),
      )
      |> ignore
    } else if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("select"))),
          () => @bridge.get(v_before, "node"),
        ),
      ) {
      let v_line : @bridge.V = @bridge.get(
        @bridge.call(
          @bridge.call(@bridge.get(v_before, "text"), "slice", [
            @bridge.value(0),
            @bridge.get(@bridge.get(v_before, "node"), "start"),
          ]),
          "split",
          [@bridge.value("\n")],
        ),
        "length",
      )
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
          ("start", @bridge.get(@bridge.get(v_before, "node"), "start")),
          ("end", @bridge.get(@bridge.get(v_before, "node"), "end")),
          ("line", v_line),
        ]),
      ])
      |> ignore
      return @bridge.missing
    } else if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("download"))),
          () => @bridge.get(v_before, "node"),
        ),
      ) {
      let mut v_url : @bridge.V = @bridge.missing
      {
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
            let v_raw : @bridge.V = @bridge.call(
              @bridge.get(v_before, "text"),
              "slice",
              [
                @bridge.get(@bridge.get(v_before, "node"), "start"),
                @bridge.get(@bridge.get(v_before, "node"), "end"),
              ],
            )
            ({
              v_url = @bridge.call(@bridge.global("URL"), "createObjectURL", [
                @bridge.construct(@bridge.global("Blob"), [
                  @bridge.list([v_raw]),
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
            @bridge.put(v_link, "download", @bridge.value("json-value.json"))
            |> ignore
            @bridge.call(
              @bridge.get(@bridge.global("document"), "body"),
              "append",
              [v_link],
            )
            |> ignore
            @bridge.call(v_link, "click", []) |> ignore
            @bridge.call(v_link, "remove", []) |> ignore
            @bridge.put(
              @bridge.invoke(v_control.val, [v_panel, @bridge.value("status")]),
              "textContent",
              @bridge.value(
                "JSON value download requested from the current draft. The source is unchanged.",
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
              @bridge.invoke(v_control.val, [v_panel, @bridge.value("status")]),
              "textContent",
              @bridge.value(
                "Could not download JSON value: " +
                @bridge.text(@bridge.get(v_error, "message")) +
                "",
              ),
            )
            |> ignore
          }
        }
      }
      return @bridge.missing
    } else {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.invoke(v_control.val, [v_panel, @bridge.value("pointer")]),
      "value",
      @bridge.get(v_before, "pointer"),
    )
    |> ignore
    @bridge.invoke(v_sync_json_explorer.val, [v_parts]) |> ignore
    @bridge.missing
  })
  v_states.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v__p_a_g_e__s_i_z_e.val = @bridge.value(50)
  v__p_r_e_v_i_e_w__s_i_z_e.val = @bridge.value(4000)
  v_control.val = @bridge.value((v_panel : @bridge.V, v_name : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-json-" + @bridge.text(v_name) + "]"),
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
    ("syncJsonExplorer", v_sync_json_explorer.val),
    ("actJsonExplorer", v_act_json_explorer.val),
  ])
}
