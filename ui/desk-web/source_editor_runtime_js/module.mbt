///|
/// ui/rabbita-desk/source-editor-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__k_e_y_w_o_r_d_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__d_e_f_i_n_i_t_i_o_n__w_o_r_d_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__m_a_x__h_i_g_h_l_i_g_h_t__c_h_a_r_a_c_t_e_r_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_installed : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_completion_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_completion_list_sequence : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_navigation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rendered_highlights : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_position_memory : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_editor_identities : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_buffers : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_type_script_services : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_type_script_module : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_remember_position : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_restore_position : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_is_type_script_buffer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_type_script_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_editor_parts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_escape_html : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_token_class : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_highlighted_html : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_structural_diagnostic : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_editor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_outline_cache : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_code_outline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select_code_outline : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_word_range : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_completion_candidates : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_close_completions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_accept_completion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_completions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_move_completion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reveal_local_definition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_semantic_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source_position : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_semantic_results : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_semantic_message : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_semantic_busy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_semantic_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_diagnostic_location : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_location_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_compiler_diagnostics : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_result_navigation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_semantic_locations : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_navigation_snapshot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_navigation_message : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_navigation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_navigate_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reveal_source_location : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_pending_reveal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run_compiler_diagnostics : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run_definition_lookup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run_references_lookup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_source_editor_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  v_remember_position.val = @bridge.value((v_parts : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_parts)), () => {
          @bridge.get(@bridge.get(v_parts, "editor"), "disabled")
        }),
      ) {
      return @bridge.missing
    }
    let v_context : @bridge.V = @bridge.invoke(v_semantic_context.val, [v_parts])
    @bridge.call(v_position_memory.val, "save", [
      @bridge.get(v_context, "workspaceId"),
      @bridge.get(v_context, "path"),
      @bridge.invoke(v_navigation_snapshot.val, [v_parts]),
    ])
    |> ignore
    @bridge.missing
  })
  v_restore_position.val = @bridge.value((v_parts : @bridge.V) => {
    if @bridge.truth(@bridge.get(@bridge.get(v_parts, "editor"), "disabled")) {
      return @bridge.missing
    }
    let v_context : @bridge.V = @bridge.invoke(v_semantic_context.val, [v_parts])
    let v_identity : @bridge.V = @bridge.value(
      "" +
      @bridge.text(@bridge.get(v_context, "workspaceId")) +
      "\u{0000}" +
      @bridge.text(@bridge.get(v_context, "path")) +
      "",
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.call(v_editor_identities.val, "get", [
              @bridge.get(v_parts, "editor"),
            ]),
            v_identity,
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.call(v_editor_identities.val, "set", [
      @bridge.get(v_parts, "editor"),
      v_identity,
    ])
    |> ignore
    if @bridge.truth(@bridge.get(v_navigation.val, "pending")) {
      return @bridge.missing
    }
    let v_position : @bridge.V = @bridge.call(v_position_memory.val, "read", [
      @bridge.get(v_context, "workspaceId"),
      @bridge.get(v_context, "path"),
      @bridge.get(@bridge.get(v_parts, "editor"), "value"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_position))) {
      return @bridge.missing
    }
    @bridge.call(@bridge.get(v_parts, "editor"), "setSelectionRange", [
      @bridge.get(v_position, "start"),
      @bridge.get(v_position, "end"),
      @bridge.get(v_position, "direction"),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_parts, "editor"),
      "scrollTop",
      @bridge.get(v_position, "scrollTop"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_parts, "editor"),
      "scrollLeft",
      @bridge.get(v_position, "scrollLeft"),
    )
    |> ignore
    @bridge.missing
  })
  v_is_type_script_buffer.val = @bridge.value((v_parts : @bridge.V) => {
    return @bridge.and_then(
      @bridge.call(
        @bridge.list([@bridge.value("JavaScript"), @bridge.value("TypeScript")]),
        "includes",
        [@bridge.get(v_parts, "language")],
      ),
      () => {
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\.[cm]?[jt]sx?$"),
            @bridge.value(""),
          ]),
          "test",
          [
            @bridge.get(
              @bridge.invoke(v_semantic_context.val, [v_parts]),
              "path",
            ),
          ],
        )
      },
    )
  })
  v_type_script_request.val = @bridge.value((
    v_parts : @bridge.V,
    v_action : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_context : @bridge.V = @bridge.checked_invoke(
        v_semantic_context.val,
        [v_parts],
      )
      @bridge.checked_invoke(v_set_semantic_busy.val, [
        v_parts,
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_invoke(v_set_semantic_message.val, [
        v_parts,
        @bridge.value("Loading JavaScript / TypeScript language tools…"),
      ])
      |> ignore
      {
        defer @bridge.checked_invoke(v_set_semantic_busy.val, [
            v_parts,
            @bridge.value(false),
          ])
          |> ignore
        match
          @bridge.attempt_async(() => {
            ({
              v_type_script_module.val = @bridge.alternative(
                v_type_script_module.val,
                () => {
                  @bridge.invoke(
                    @bridge.get(bindings, "load:./source-typescript-service.js"),
                    [],
                  )
                },
              )
              v_type_script_module.val
            })
            |> ignore
            let v_module : @bridge.V = @bridge.resolve(v_type_script_module.val)
            let mut v_service : @bridge.V = @bridge.checked_call(
              v_type_script_services.val,
              "get",
              [@bridge.get(v_context, "workspaceId")],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_service))) {
              ({
                v_service = @bridge.checked_call(
                  v_module,
                  "createOpenBufferTypeScriptService",
                  [],
                )
                v_service
              })
              |> ignore
              @bridge.checked_call(v_type_script_services.val, "set", [
                @bridge.get(v_context, "workspaceId"),
                v_service,
              ])
              |> ignore
            }
            for item_4550 in @bridge.entries(v_open_buffers.val) {
              let group_4561 : @bridge.V = item_4550
              let v_key : @bridge.V = @bridge.get(group_4561, "0")
              let v_text : @bridge.V = @bridge.get(group_4561, "1")
              let group_4597 : @bridge.V = @bridge.checked_call(
                @bridge.global("JSON"),
                "parse",
                [v_key],
              )
              let v_workspace : @bridge.V = @bridge.get(group_4597, "0")
              let v_path : @bridge.V = @bridge.get(group_4597, "1")
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      v_workspace,
                      @bridge.get(v_context, "workspaceId"),
                    ),
                  ),
                ) {
                @bridge.checked_call(v_service, "update", [v_path, v_text])
                |> ignore
              }
            }
            @bridge.checked_call(v_service, "update", [
              @bridge.get(v_context, "path"),
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.get(v_parts, "surface"),
                          "isConnected",
                        ),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.checked_invoke(v_semantic_context.val, [
                              v_parts,
                            ]),
                            "path",
                          ),
                          @bridge.get(v_context, "path"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.checked_invoke(v_semantic_context.val, [
                            v_parts,
                          ]),
                          "workspaceId",
                        ),
                        @bridge.get(v_context, "workspaceId"),
                      ),
                    )
                  },
                ),
              ) {
              return Some(@bridge.null_value)
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_action, @bridge.value("diagnostics")),
                ),
              ) {
              return Some(
                @bridge.object([
                  (
                    "diagnostics",
                    @bridge.checked_call(v_service, "diagnostics", [
                      @bridge.get(v_context, "path"),
                    ]),
                  ),
                  ("scope", @bridge.value("TypeScript syntax · current file")),
                  ("ok", @bridge.value(true)),
                ]),
              )
            }
            let v_locations : @bridge.V = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_action, @bridge.value("definition")),
                ),
              ) {
              @bridge.checked_call(v_service, "definitions", [
                @bridge.get(v_context, "path"),
                @bridge.get(@bridge.get(v_parts, "editor"), "selectionStart"),
              ])
            } else {
              @bridge.checked_call(v_service, "references", [
                @bridge.get(v_context, "path"),
                @bridge.get(@bridge.get(v_parts, "editor"), "selectionStart"),
              ])
            }
            return Some(
              @bridge.object([
                ("locations", v_locations),
                ("scope", @bridge.value("TypeScript · open files")),
                ("ok", @bridge.value(true)),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.checked_invoke(v_set_semantic_message.val, [
              v_parts,
              @bridge.value(
                "Language tools unavailable: " +
                @bridge.text(@bridge.get(v_error, "message")) +
                "",
              ),
              @bridge.value(true),
            ])
            |> ignore
            return @bridge.null_value
          }
        }
      }
      @bridge.missing
    })
  })
  v_editor_parts.val = @bridge.value((v_element : @bridge.V) => {
    let v_surface : @bridge.V = if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.global("Element"), "prototype"),
          "isPrototypeOf",
          [v_element],
        ),
      ) {
      @bridge.call(v_element, "closest", [@bridge.value(".source-editor")])
    } else {
      @bridge.null_value
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_surface],
            ),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    let v_editor : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value("[data-testid=\"source-editor-input\"]"),
    ])
    let v_highlight : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value("[data-testid=\"source-highlight\"] code"),
    ])
    let v_completions : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value("[data-testid=\"source-completions\"]"),
    ])
    let v_diagnostics : @bridge.V = @bridge.call(v_surface, "querySelector", [
      @bridge.value("[data-testid=\"source-local-diagnostics\"]"),
    ])
    let v_language : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.call(v_surface, "querySelector", [
          @bridge.value("[data-testid=\"source-language\"]"),
        ]),
        "textContent",
      ),
      () => @bridge.value("Plain text"),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
                "isPrototypeOf",
                [v_editor],
              ),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                  "isPrototypeOf",
                  [v_highlight],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    return @bridge.object([
      ("surface", v_surface),
      ("editor", v_editor),
      ("highlight", v_highlight),
      ("completions", v_completions),
      ("diagnostics", v_diagnostics),
      ("language", v_language),
    ])
  })
  v_escape_html.val = @bridge.value((v_value : @bridge.V) => {
    return @bridge.call(
      @bridge.call(
        @bridge.call(v_value, "replaceAll", [
          @bridge.value("&"),
          @bridge.value("&amp;"),
        ]),
        "replaceAll",
        [@bridge.value("<"), @bridge.value("&lt;")],
      ),
      "replaceAll",
      [@bridge.value(">"), @bridge.value("&gt;")],
    )
  })
  v_token_class.val = @bridge.value((
    v_kind : @bridge.V,
    v_value : @bridge.V,
    v_keywords : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("word"))),
          () => @bridge.call(v_keywords, "has", [v_value]),
        ),
      ) {
      return @bridge.value("keyword")
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("word"))),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^[A-Z]"),
                @bridge.value(""),
              ]),
              "test",
              [v_value],
            )
          },
        ),
      ) {
      return @bridge.value("type")
    }
    return v_kind
  })
  v_highlighted_html.val = @bridge.value((
    v_value : @bridge.V,
    v_language : @bridge.V,
  ) => {
    let v_keywords : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.alternative(
        @bridge.get(v__k_e_y_w_o_r_d_s.val, @bridge.text(v_language)),
        () => @bridge.list([]),
      ),
    ])
    let mut v_output : @bridge.V = @bridge.value("")
    let mut v_index : @bridge.V = @bridge.value(0)
    while @bridge.truth(
            @bridge.value(
              @bridge.compare(v_index, @bridge.get(v_value, "length"), "<"),
            ),
          ) {
      let v_rest : @bridge.V = @bridge.call(v_value, "slice", [v_index])
      let v_comment : @bridge.V = @bridge.call(v_rest, "match", [
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_language, @bridge.value("Python"))),
              () => {
                @bridge.value(@bridge.equal(v_language, @bridge.value("Shell")))
              },
            ),
          ) {
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^#[^\\n]*"),
            @bridge.value(""),
          ])
        } else {
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^(?:\\/\\/|#\\|)[^\\n]*"),
            @bridge.value(""),
          ])
        },
      ])
      let v_block_comment : @bridge.V = @bridge.call(v_rest, "match", [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^\\/\\*[\\s\\S]*?\\*\\/"),
          @bridge.value(""),
        ]),
      ])
      let v_string : @bridge.V = @bridge.call(v_rest, "match", [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "^(?:\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`)",
          ),
          @bridge.value(""),
        ]),
      ])
      let v_number : @bridge.V = @bridge.call(v_rest, "match", [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^\\b(?:0x[\\da-f]+|\\d+(?:\\.\\d+)?)\\b"),
          @bridge.value("i"),
        ]),
      ])
      let v_word : @bridge.V = @bridge.call(v_rest, "match", [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^[A-Za-z_$][\\w$]*"),
          @bridge.value(""),
        ]),
      ])
      let v_token : @bridge.V = @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(v_comment, () => v_block_comment),
            () => v_string,
          ),
          () => v_number,
        ),
        () => v_word,
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_token))) {
        ({
          v_output = @bridge.add(
            v_output,
            @bridge.invoke(v_escape_html.val, [
              @bridge.get(v_value, @bridge.text(v_index)),
            ]),
          )
          v_output
        })
        |> ignore
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
        continue
      }
      let v_kind : @bridge.V = if @bridge.truth(
          @bridge.alternative(v_comment, () => v_block_comment),
        ) {
        @bridge.value("comment")
      } else if @bridge.truth(v_string) {
        @bridge.value("string")
      } else if @bridge.truth(v_number) {
        @bridge.value("number")
      } else {
        @bridge.value("word")
      }
      let v_css : @bridge.V = @bridge.invoke(v_token_class.val, [
        v_kind,
        @bridge.get(v_token, @bridge.text(@bridge.value(0))),
        v_keywords,
      ])
      ({
        v_output = @bridge.add(
          v_output,
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_css, @bridge.value("word"))),
            ) {
            @bridge.invoke(v_escape_html.val, [
              @bridge.get(v_token, @bridge.text(@bridge.value(0))),
            ])
          } else {
            @bridge.value(
              "<span class=\"source-token-" +
              @bridge.text(v_css) +
              "\">" +
              @bridge.text(
                @bridge.invoke(v_escape_html.val, [
                  @bridge.get(v_token, @bridge.text(@bridge.value(0))),
                ]),
              ) +
              "</span>",
            )
          },
        )
        v_output
      })
      |> ignore
      ({
        v_index = @bridge.add(
          v_index,
          @bridge.get(
            @bridge.get(v_token, @bridge.text(@bridge.value(0))),
            "length",
          ),
        )
        v_index
      })
      |> ignore
    }
    return @bridge.add(
      v_output,
      if @bridge.truth(@bridge.call(v_value, "endsWith", [@bridge.value("\n")])) {
        @bridge.value(" ")
      } else {
        @bridge.value("")
      },
    )
  })
  v_structural_diagnostic.val = @bridge.value((
    v_value : @bridge.V,
    v_language : @bridge.V,
  ) => {
    let v_open : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_language, @bridge.value("JSON"))),
          () => @bridge.call(v_value, "trim", []),
        ),
      ) {
      match
        @bridge.attempt(() => {
          @bridge.call(@bridge.global("JSON"), "parse", [v_value]) |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          return @bridge.value(
            "JSON · " +
            @bridge.text(
              @bridge.invoke(@bridge.global("String"), [
                @bridge.alternative(@bridge.get(v_error, "message"), () =>
                  v_error),
              ]),
            ) +
            "",
          )
        }
      }
    }
    let v_pairs : @bridge.V = @bridge.object([
      (")", @bridge.value("(")),
      ("]", @bridge.value("[")),
      ("}", @bridge.value("{")),
    ])
    let v_stack : @bridge.V = @bridge.list([])
    let mut v_quote : @bridge.V = @bridge.value("")
    let mut v_escaped : @bridge.V = @bridge.value(false)
    let mut v_line : @bridge.V = @bridge.value(1)
    let mut v_column : @bridge.V = @bridge.value(0)
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_value, "length"), "<"),
              ),
            ) {
        let v_char : @bridge.V = @bridge.get(v_value, @bridge.text(v_index))
        ({
          v_column = @bridge.add(v_column, @bridge.value(1))
          v_column
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_char, @bridge.value("\n"))),
          ) {
          ({
            v_line = @bridge.add(v_line, @bridge.value(1))
            v_line
          })
          |> ignore
          ({
            v_column = @bridge.value(0)
            v_column
          })
          |> ignore
        }
        if @bridge.truth(v_quote) {
          if @bridge.truth(v_escaped) {
            ({
              v_escaped = @bridge.value(false)
              v_escaped
            })
            |> ignore
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_char, @bridge.value("\\"))),
            ) {
            ({
              v_escaped = @bridge.value(true)
              v_escaped
            })
            |> ignore
          } else if @bridge.truth(@bridge.value(@bridge.equal(v_char, v_quote))) {
            ({
              v_quote = @bridge.value("")
              v_quote
            })
            |> ignore
          }
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          continue
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_char, @bridge.value("\""))),
                () => @bridge.value(@bridge.equal(v_char, @bridge.value("'"))),
              ),
              () => @bridge.value(@bridge.equal(v_char, @bridge.value("`"))),
            ),
          ) {
          ({
            v_quote = v_char
            v_quote
          })
          |> ignore
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          continue
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_char, @bridge.value("/"))),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      v_value,
                      @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                    ),
                    @bridge.value("/"),
                  ),
                )
              },
            ),
          ) {
          let v_end : @bridge.V = @bridge.call(v_value, "indexOf", [
            @bridge.value("\n"),
            v_index,
          ])
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_end, @bridge.value(0), "<")),
            ) {
            break
          }
          ({
            v_index = @bridge.value(
              @bridge.number(v_end) - @bridge.number(@bridge.value(1)),
            )
            v_index
          })
          |> ignore
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          continue
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_char, @bridge.value("("))),
                () => @bridge.value(@bridge.equal(v_char, @bridge.value("["))),
              ),
              () => @bridge.value(@bridge.equal(v_char, @bridge.value("{"))),
            ),
          ) {
          @bridge.call(v_stack, "push", [
            @bridge.object([
              ("char", v_char),
              ("line", v_line),
              ("column", v_column),
            ]),
          ])
          |> ignore
        } else if @bridge.truth(@bridge.get(v_pairs, @bridge.text(v_char))) {
          let v_open : @bridge.V = @bridge.call(v_stack, "pop", [])
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_open)), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_open, "char"),
                    @bridge.get(v_pairs, @bridge.text(v_char)),
                  ),
                )
              }),
            ) {
            return @bridge.value(
              "Line " +
              @bridge.text(v_line) +
              ", col " +
              @bridge.text(v_column) +
              " · unmatched " +
              @bridge.text(v_char) +
              "",
            )
          }
        }
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
      }
    }
    if @bridge.truth(v_quote) {
      return @bridge.value(
        "Line " +
        @bridge.text(v_line) +
        ", col " +
        @bridge.text(v_column) +
        " · unterminated string",
      )
    }
    v_open.val = @bridge.call(v_stack, "pop", [])
    return if @bridge.truth(v_open.val) {
      @bridge.value(
        "Line " +
        @bridge.text(@bridge.get(v_open.val, "line")) +
        ", col " +
        @bridge.text(@bridge.get(v_open.val, "column")) +
        " · unmatched " +
        @bridge.text(@bridge.get(v_open.val, "char")) +
        "",
      )
    } else {
      @bridge.value("")
    }
  })
  v_sync_editor.val = @bridge.value((v_element : @bridge.V) => {
    let v_parts : @bridge.V = @bridge.invoke(v_editor_parts.val, [v_element])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
      return @bridge.missing
    }
    @bridge.invoke(v_restore_position.val, [v_parts]) |> ignore
    let v_preview : @bridge.V = @bridge.method_if(
      @bridge.get(v_parts, "surface"),
      "querySelector",
      [@bridge.value("[data-testid=\"moonstem-preview\"]")],
    )
    let v_identity : @bridge.V = @bridge.call(
      @bridge.global("JSON"),
      "stringify",
      [
        @bridge.list([
          @bridge.get(
            @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
            "workspaceId",
          ),
          @bridge.get(
            @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
            "sourcePath",
          ),
        ]),
      ],
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(v_preview, () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_preview, "dataset"), "restored"),
                v_identity,
              ),
            )
          },
        ),
      ) {
      @bridge.put(@bridge.get(v_preview, "dataset"), "restored", v_identity)
      |> ignore
      ({
        @bridge.call(
          @bridge.invoke(
            @bridge.get(bindings, "load:./moonstem-preview-runtime.js"),
            [],
          ),
          "then",
          [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.call(v_module, "restoreMoonStemPreview", [
                @bridge.get(v_parts, "surface"),
              ])
            }),
          ],
        )
        |> ignore
        @bridge.missing
      })
      |> ignore
    }
    if @bridge.truth(@bridge.invoke(v_is_type_script_buffer.val, [v_parts])) {
      @bridge.call(v_open_buffers.val, "set", [
        @bridge.call(@bridge.global("JSON"), "stringify", [
          @bridge.list([
            @bridge.get(
              @bridge.invoke(v_semantic_context.val, [v_parts]),
              "workspaceId",
            ),
            @bridge.get(
              @bridge.invoke(v_semantic_context.val, [v_parts]),
              "path",
            ),
          ]),
        ]),
        @bridge.get(@bridge.get(v_parts, "editor"), "value"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.method_if(
              @bridge.get(@bridge.get(v_parts, "surface"), "classList"),
              "contains",
              [@bridge.value("is-semantic-loading")],
            ),
          ),
        ),
      ) {
      @bridge.invoke(v_set_semantic_busy.val, [v_parts, @bridge.value(false)])
      |> ignore
    }
    let v_large : @bridge.V = @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.get(@bridge.get(v_parts, "editor"), "value"),
          "length",
        ),
        v__m_a_x__h_i_g_h_l_i_g_h_t__c_h_a_r_a_c_t_e_r_s.val,
        ">",
      ),
    )
    let v_signature : @bridge.V = if @bridge.truth(
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
      ) {
      @bridge.value("unavailable")
    } else if @bridge.truth(v_large) {
      @bridge.value(
        "" + @bridge.text(@bridge.get(v_parts, "language")) + "\u{0000}large",
      )
    } else {
      @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_parts, "language")) +
        "\u{0000}" +
        @bridge.text(@bridge.get(@bridge.get(v_parts, "editor"), "value")) +
        "",
      )
    }
    let v_changed : @bridge.V = @bridge.value(
      !@bridge.equal(
        @bridge.call(v_rendered_highlights.val, "get", [
          @bridge.get(v_parts, "highlight"),
        ]),
        v_signature,
      ),
    )
    if @bridge.truth(v_changed) {
      if @bridge.truth(v_large) {
        @bridge.call(@bridge.get(v_parts, "highlight"), "replaceChildren", [])
        |> ignore
      } else {
        @bridge.put(
          @bridge.get(v_parts, "highlight"),
          "innerHTML",
          @bridge.invoke(v_highlighted_html.val, [
            @bridge.get(@bridge.get(v_parts, "editor"), "value"),
            @bridge.get(v_parts, "language"),
          ]),
        )
        |> ignore
      }
      @bridge.call(v_rendered_highlights.val, "set", [
        @bridge.get(v_parts, "highlight"),
        v_signature,
      ])
      |> ignore
    }
    @bridge.put(
      @bridge.get(@bridge.get(v_parts, "highlight"), "parentElement"),
      "scrollTop",
      @bridge.get(@bridge.get(v_parts, "editor"), "scrollTop"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(@bridge.get(v_parts, "highlight"), "parentElement"),
      "scrollLeft",
      @bridge.get(@bridge.get(v_parts, "editor"), "scrollLeft"),
    )
    |> ignore
    @bridge.call(
      @bridge.get(@bridge.get(v_parts, "surface"), "classList"),
      "toggle",
      [
        @bridge.value("is-highlight-ready"),
        @bridge.value(!@bridge.truth(v_large)),
      ],
    )
    |> ignore
    if @bridge.truth(
        @bridge.and_then(v_changed, () => {
          @bridge.call(
            @bridge.get(@bridge.global("HTMLElement"), "prototype"),
            "isPrototypeOf",
            [@bridge.get(v_parts, "diagnostics")],
          )
        }),
      ) {
      let v_problem : @bridge.V = if @bridge.truth(v_large) {
        @bridge.value("")
      } else {
        @bridge.invoke(v_structural_diagnostic.val, [
          @bridge.get(@bridge.get(v_parts, "editor"), "value"),
          @bridge.get(v_parts, "language"),
        ])
      }
      let v_message : @bridge.V = if @bridge.truth(
          @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
        ) {
        @bridge.value("")
      } else if @bridge.truth(v_large) {
        @bridge.value(
          "Local highlighting and diagnostics paused for this large file",
        )
      } else if @bridge.truth(v_problem) {
        @bridge.value("Local diagnostics: " + @bridge.text(v_problem) + "")
      } else {
        @bridge.value("Local diagnostics: no structural issues")
      }
      @bridge.invoke(@bridge.get(bindings, "setUiText"), [
        @bridge.get(v_parts, "diagnostics"),
        v_message,
      ])
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_parts, "diagnostics"), "classList"),
        "toggle",
        [
          @bridge.value("has-problem"),
          @bridge.invoke(@bridge.global("Boolean"), [v_problem]),
        ],
      )
      |> ignore
    }
    @bridge.invoke(v_sync_navigation.val, [v_parts]) |> ignore
    @bridge.invoke(v_sync_code_outline.val, [v_parts]) |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncJsonExplorer"), [v_parts])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncJsonComparison"), [v_parts])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncMarkdownLinks"), [v_parts])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncTableDerive"), [v_parts])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncTableDeduplicate"), [v_parts])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "syncTableReshape"), [v_parts])
    |> ignore
    @bridge.invoke(v_apply_pending_reveal.val, [v_parts]) |> ignore
    @bridge.missing
  })
  sync_code_outline(
    bindings, v_sync_code_outline, v_semantic_context, v_outline_cache,
  )
  select_code_outline(
    v_select_code_outline, v_outline_cache, v_semantic_context, v_sync_code_outline,
    v_reveal_source_location,
  )
  v_word_range.val = @bridge.value((v_editor : @bridge.V) => {
    let v_before : @bridge.V = @bridge.call(
      @bridge.get(v_editor, "value"),
      "slice",
      [@bridge.value(0), @bridge.get(v_editor, "selectionStart")],
    )
    let v_after : @bridge.V = @bridge.call(
      @bridge.get(v_editor, "value"),
      "slice",
      [@bridge.get(v_editor, "selectionStart")],
    )
    let v_prefix : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.call(v_before, "match", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("[A-Za-z_$][\\w$]*$"),
            @bridge.value(""),
          ]),
        ]),
        @bridge.text(@bridge.value(0)),
      ),
      () => @bridge.value(""),
    )
    let v_suffix : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.call(v_after, "match", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^[\\w$]*"),
            @bridge.value(""),
          ]),
        ]),
        @bridge.text(@bridge.value(0)),
      ),
      () => @bridge.value(""),
    )
    return @bridge.object([
      (
        "start",
        @bridge.value(
          @bridge.number(@bridge.get(v_editor, "selectionStart")) -
          @bridge.number(@bridge.get(v_prefix, "length")),
        ),
      ),
      (
        "end",
        @bridge.add(
          @bridge.get(v_editor, "selectionStart"),
          @bridge.get(v_suffix, "length"),
        ),
      ),
      ("word", @bridge.add(v_prefix, v_suffix)),
      ("prefix", v_prefix),
    ])
  })
  v_completion_candidates.val = @bridge.value((v_parts : @bridge.V) => {
    let v_range : @bridge.V = @bridge.invoke(v_word_range.val, [
      @bridge.get(v_parts, "editor"),
    ])
    let v_identifiers : @bridge.V = @bridge.alternative(
      @bridge.call(
        @bridge.get(@bridge.get(v_parts, "editor"), "value"),
        "match",
        [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("[A-Za-z_$][\\w$]*"),
            @bridge.value("g"),
          ]),
        ],
      ),
      () => @bridge.list([]),
    )
    let v_words : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.construct(@bridge.global("Set"), [
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.alternative(
                          @bridge.get(
                            v__k_e_y_w_o_r_d_s.val,
                            @bridge.text(@bridge.get(v_parts, "language")),
                          ),
                          () => @bridge.list([]),
                        ),
                      ]),
                      @bridge.call(@bridge.global("Array"), "from", [
                        v_identifiers,
                      ]),
                    ]),
                  ),
                ]),
              ]),
            ]),
          ),
          "filter",
          [
            @bridge.value((v_word : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  !@bridge.equal(v_word, @bridge.get(v_range, "word")),
                ),
                () => {
                  @bridge.call(v_word, "startsWith", [
                    @bridge.get(v_range, "prefix"),
                  ])
                },
              )
            }),
          ],
        ),
        "sort",
        [
          @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
            @bridge.alternative(
              @bridge.value(
                @bridge.number(@bridge.get(v_left, "length")) -
                @bridge.number(@bridge.get(v_right, "length")),
              ),
              () => @bridge.call(v_left, "localeCompare", [v_right]),
            )
          }),
        ],
      ),
      "slice",
      [@bridge.value(0), @bridge.value(8)],
    )
    return @bridge.object([("range", v_range), ("words", v_words)])
  })
  v_close_completions.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
          "isPrototypeOf",
          [@bridge.get(@bridge.get(v_completion_state.val, "parts"), "editor")],
        ),
      ) {
      let v_editor : Ref[@bridge.V] = Ref(@bridge.missing)
      v_editor.val = @bridge.get(
        @bridge.get(v_completion_state.val, "parts"),
        "editor",
      )
      @bridge.call(v_editor.val, "removeAttribute", [
        @bridge.value("aria-controls"),
      ])
      |> ignore
      @bridge.call(v_editor.val, "removeAttribute", [
        @bridge.value("aria-activedescendant"),
      ])
      |> ignore
      @bridge.call(v_editor.val, "setAttribute", [
        @bridge.value("aria-expanded"),
        @bridge.value("false"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.global("HTMLElement"), "prototype"),
          "isPrototypeOf",
          [
            @bridge.get(
              @bridge.get(v_completion_state.val, "parts"),
              "completions",
            ),
          ],
        ),
      ) {
      @bridge.call(
        @bridge.get(@bridge.get(v_completion_state.val, "parts"), "completions"),
        "replaceChildren",
        [],
      )
      |> ignore
      @bridge.call(
        @bridge.get(
          @bridge.get(
            @bridge.get(v_completion_state.val, "parts"),
            "completions",
          ),
          "classList",
        ),
        "remove",
        [@bridge.value("is-open")],
      )
      |> ignore
    }
    ({
      v_completion_state.val = @bridge.null_value
      v_completion_state.val
    })
    |> ignore
    @bridge.missing
  })
  v_accept_completion.val = @bridge.value((v_index : @bridge.V) => {
    let v_state : @bridge.V = v_completion_state.val
    let v_word : @bridge.V = @bridge.get(
      @bridge.get(v_state, "words"),
      @bridge.text(v_index),
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_state)), () => {
          @bridge.value(!@bridge.truth(v_word))
        }),
      ) {
      return @bridge.missing
    }
    @bridge.call(
      @bridge.get(@bridge.get(v_state, "parts"), "editor"),
      "setRangeText",
      [
        v_word,
        @bridge.get(@bridge.get(v_state, "range"), "start"),
        @bridge.get(@bridge.get(v_state, "range"), "end"),
        @bridge.value("end"),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.get(@bridge.get(v_state, "parts"), "editor"),
      "dispatchEvent",
      [
        @bridge.construct(@bridge.global("Event"), [
          @bridge.value("input"),
          @bridge.object([("bubbles", @bridge.value(true))]),
        ]),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.get(@bridge.get(v_state, "parts"), "editor"),
      "focus",
      [],
    )
    |> ignore
    @bridge.invoke(v_close_completions.val, []) |> ignore
    @bridge.missing
  })
  v_show_completions.val = @bridge.value((v_element : @bridge.V) => {
    let v_parts : @bridge.V = @bridge.invoke(v_editor_parts.val, [v_element])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_parts)), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_parts, "completions")],
              ),
            ),
          )
        }),
      ) {
      return @bridge.missing
    }
    let group_16238 : @bridge.V = @bridge.invoke(v_completion_candidates.val, [
      v_parts,
    ])
    let v_range : @bridge.V = @bridge.get(group_16238, "range")
    let v_words : @bridge.V = @bridge.get(group_16238, "words")
    @bridge.invoke(v_close_completions.val, []) |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_words, "length"), @bridge.value(0)),
        ),
      ) {
      if @bridge.truth(
          @bridge.call(
            @bridge.get(@bridge.global("HTMLElement"), "prototype"),
            "isPrototypeOf",
            [@bridge.get(v_parts, "diagnostics")],
          ),
        ) {
        @bridge.put(
          @bridge.get(v_parts, "diagnostics"),
          "textContent",
          @bridge.value("Local completion: no matches"),
        )
        |> ignore
      }
      return @bridge.missing
    }
    ({
      v_completion_state.val = @bridge.object([
        ("parts", v_parts),
        ("range", v_range),
        ("words", v_words),
        ("selected", @bridge.value(0)),
      ])
      v_completion_state.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.get(@bridge.get(v_parts, "completions"), "id")),
        ),
      ) {
      @bridge.put(
        @bridge.get(v_parts, "completions"),
        "id",
        @bridge.value(
          "source-completions-" +
          @bridge.text(
            {
              v_completion_list_sequence.val = @bridge.add(
                v_completion_list_sequence.val,
                @bridge.value(1),
              )
              v_completion_list_sequence.val
            },
          ) +
          "",
        ),
      )
      |> ignore
    }
    @bridge.call(
      @bridge.get(v_parts, "completions"),
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_words, "map", [
            @bridge.value((v_word : @bridge.V, v_index : @bridge.V) => {
              let v_button : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "createElement",
                [@bridge.value("button")],
              )
              @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
              @bridge.put(v_button, "role", @bridge.value("option")) |> ignore
              @bridge.put(v_button, "textContent", v_word) |> ignore
              @bridge.put(
                @bridge.get(v_button, "dataset"),
                "completionIndex",
                @bridge.invoke(@bridge.global("String"), [v_index]),
              )
              |> ignore
              @bridge.put(
                v_button,
                "id",
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_parts, "completions"), "id"),
                  ) +
                  "-option-" +
                  @bridge.text(v_index) +
                  "",
                ),
              )
              |> ignore
              @bridge.put(
                v_button,
                "tabIndex",
                @bridge.value(-@bridge.number(@bridge.value(1))),
              )
              |> ignore
              @bridge.call(v_button, "setAttribute", [
                @bridge.value("aria-selected"),
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
                  ) {
                  @bridge.value("true")
                } else {
                  @bridge.value("false")
                },
              ])
              |> ignore
              @bridge.put(
                v_button,
                "className",
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
                  ) {
                  @bridge.value("is-selected")
                } else {
                  @bridge.value("")
                },
              )
              |> ignore
              return v_button
            }),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.call(
      @bridge.get(@bridge.get(v_parts, "completions"), "classList"),
      "add",
      [@bridge.value("is-open")],
    )
    |> ignore
    @bridge.call(@bridge.get(v_parts, "editor"), "setAttribute", [
      @bridge.value("aria-autocomplete"),
      @bridge.value("list"),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_parts, "editor"), "setAttribute", [
      @bridge.value("aria-controls"),
      @bridge.get(@bridge.get(v_parts, "completions"), "id"),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_parts, "editor"), "setAttribute", [
      @bridge.value("aria-expanded"),
      @bridge.value("true"),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_parts, "editor"), "setAttribute", [
      @bridge.value("aria-activedescendant"),
      @bridge.value(
        "" +
        @bridge.text(@bridge.get(@bridge.get(v_parts, "completions"), "id")) +
        "-option-0",
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_move_completion.val = @bridge.value((v_direction : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_completion_state.val))) {
      return @bridge.value(false)
    }
    @bridge.put(
      v_completion_state.val,
      "selected",
      @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.add(
              @bridge.get(v_completion_state.val, "selected"),
              v_direction,
            ),
            @bridge.get(@bridge.get(v_completion_state.val, "words"), "length"),
          ),
        ) %
        @bridge.number(
          @bridge.get(@bridge.get(v_completion_state.val, "words"), "length"),
        ),
      ),
    )
    |> ignore
    for
      item_17631 in @bridge.entries(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_completion_state.val, "parts"),
                    "completions",
                  ),
                  "children",
                ),
              ]),
            ]),
          ),
          "entries",
          [],
        ),
      ) {
      let group_17642 : @bridge.V = item_17631
      let v_index : @bridge.V = @bridge.get(group_17642, "0")
      let v_button : @bridge.V = @bridge.get(group_17642, "1")
      @bridge.call(@bridge.get(v_button, "classList"), "toggle", [
        @bridge.value("is-selected"),
        @bridge.value(
          @bridge.equal(
            v_index,
            @bridge.get(v_completion_state.val, "selected"),
          ),
        ),
      ])
      |> ignore
      @bridge.call(v_button, "setAttribute", [
        @bridge.value("aria-selected"),
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                v_index,
                @bridge.get(v_completion_state.val, "selected"),
              ),
            ),
          ) {
          @bridge.value("true")
        } else {
          @bridge.value("false")
        },
      ])
      |> ignore
    }
    @bridge.call(
      @bridge.get(@bridge.get(v_completion_state.val, "parts"), "editor"),
      "setAttribute",
      [
        @bridge.value("aria-activedescendant"),
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_completion_state.val, "parts"),
                "completions",
              ),
              "id",
            ),
          ) +
          "-option-" +
          @bridge.text(@bridge.get(v_completion_state.val, "selected")) +
          "",
        ),
      ],
    )
    |> ignore
    return @bridge.value(true)
  })
  v_reveal_local_definition.val = @bridge.value((v_element : @bridge.V) => {
    let v_parts : @bridge.V = @bridge.invoke(v_editor_parts.val, [v_element])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
      return @bridge.value(false)
    }
    let group_18192 : @bridge.V = @bridge.invoke(v_word_range.val, [
      @bridge.get(v_parts, "editor"),
    ])
    let v_word : @bridge.V = @bridge.get(group_18192, "word")
    if @bridge.truth(@bridge.value(!@bridge.truth(v_word))) {
      return @bridge.value(false)
    }
    let v_lines : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_parts, "editor"), "value"),
      "split",
      [@bridge.value("\n")],
    )
    let v_escaped : @bridge.V = @bridge.call(v_word, "replace", [
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("[.*+?^${}()|[\\]\\\\]"),
        @bridge.value("g"),
      ]),
      @bridge.value("\\$&"),
    ])
    let v_pattern : @bridge.V = @bridge.construct(@bridge.global("RegExp"), [
      @bridge.value(
        "\\b(?:" +
        @bridge.text(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  v__d_e_f_i_n_i_t_i_o_n__w_o_r_d_s.val,
                ]),
              ]),
            ),
            "join",
            [@bridge.value("|")],
          ),
        ) +
        ")\\s+" +
        @bridge.text(v_escaped) +
        "\\b",
      ),
    ])
    let mut v_offset : @bridge.V = @bridge.value(0)
    {
      let mut v_line_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_line_index,
                  @bridge.get(v_lines, "length"),
                  "<",
                ),
              ),
            ) {
        let v_line : @bridge.V = @bridge.get(
          v_lines,
          @bridge.text(v_line_index),
        )
        let v_match : @bridge.V = @bridge.call(v_pattern, "exec", [v_line])
        if @bridge.truth(v_match) {
          let v_start : @bridge.V = @bridge.add(
            @bridge.add(v_offset, @bridge.get(v_match, "index")),
            @bridge.call(
              @bridge.get(v_match, @bridge.text(@bridge.value(0))),
              "lastIndexOf",
              [v_word],
            ),
          )
          @bridge.invoke(v_reveal_source_location.val, [
            v_parts,
            @bridge.object([
              (
                "path",
                @bridge.get(
                  @bridge.invoke(v_semantic_context.val, [v_parts]),
                  "path",
                ),
              ),
              ("start", v_start),
              ("end", @bridge.add(v_start, @bridge.get(v_word, "length"))),
              ("line", @bridge.add(v_line_index, @bridge.value(1))),
              ("column", @bridge.value(1)),
            ]),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_parts, "diagnostics")],
              ),
            ) {
            @bridge.put(
              @bridge.get(v_parts, "diagnostics"),
              "textContent",
              @bridge.value("Local definition: " + @bridge.text(v_word) + ""),
            )
            |> ignore
          }
          return @bridge.value(true)
        }
        ({
          v_offset = @bridge.add(
            v_offset,
            @bridge.add(@bridge.get(v_line, "length"), @bridge.value(1)),
          )
          v_offset
        })
        |> ignore
        ({
          v_line_index = @bridge.add(v_line_index, @bridge.value(1))
          v_line_index
        })
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.global("HTMLElement"), "prototype"),
          "isPrototypeOf",
          [@bridge.get(v_parts, "diagnostics")],
        ),
      ) {
      @bridge.put(
        @bridge.get(v_parts, "diagnostics"),
        "textContent",
        @bridge.value(
          "Local definition not found for " + @bridge.text(v_word) + "",
        ),
      )
      |> ignore
    }
    return @bridge.value(false)
  })
  v_semantic_context.val = @bridge.value((v_parts : @bridge.V) => {
    let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
    v_workspace_id.val = @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
        "workspaceId",
      ),
      () => @bridge.value(""),
    )
    let v_path : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
        "sourcePath",
      ),
      () => @bridge.value(""),
    )
    let v_dirty : @bridge.V = @bridge.alternative(
      @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
            "sourceDirty",
          ),
          @bridge.value("true"),
        ),
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(@bridge.get(v_parts, "surface"), "dataset"),
              "sourceRuntimeDirty",
            ),
            @bridge.value("true"),
          ),
        )
      },
    )
    return @bridge.object([
      ("workspaceId", v_workspace_id.val),
      ("path", v_path),
      ("dirty", v_dirty),
      (
        "available",
        @bridge.and_then(
          @bridge.value(!@bridge.equal(v_workspace_id.val, @bridge.value(""))),
          () => {
            @bridge.alternative(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_parts, "language"),
                      @bridge.value("MoonBit"),
                    ),
                  ),
                  () => {
                    @bridge.call(v_path, "endsWith", [@bridge.value(".mbt")])
                  },
                ),
                () => @bridge.value(!@bridge.truth(v_dirty)),
              ),
              () => {
                @bridge.and_then(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("JavaScript"),
                      @bridge.value("TypeScript"),
                    ]),
                    "includes",
                    [@bridge.get(v_parts, "language")],
                  ),
                  () => {
                    @bridge.call(
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("\\.[cm]?[jt]sx?$"),
                        @bridge.value(""),
                      ]),
                      "test",
                      [v_path],
                    )
                  },
                )
              },
            )
          },
        ),
      ),
    ])
  })
  v_source_position.val = @bridge.value((v_editor : @bridge.V) => {
    let v_before : @bridge.V = @bridge.call(
      @bridge.get(v_editor, "value"),
      "slice",
      [@bridge.value(0), @bridge.get(v_editor, "selectionStart")],
    )
    let v_lines : @bridge.V = @bridge.call(v_before, "split", [
      @bridge.value("\n"),
    ])
    return @bridge.object([
      ("line", @bridge.get(v_lines, "length")),
      (
        "column",
        @bridge.add(
          @bridge.get(
            @bridge.get(
              v_lines,
              @bridge.text(
                @bridge.value(
                  @bridge.number(@bridge.get(v_lines, "length")) -
                  @bridge.number(@bridge.value(1)),
                ),
              ),
            ),
            "length",
          ),
          @bridge.value(1),
        ),
      ),
    ])
  })
  v_semantic_results.val = @bridge.value((v_parts : @bridge.V) => {
    return @bridge.call(@bridge.get(v_parts, "surface"), "querySelector", [
      @bridge.value("[data-testid=\"source-semantic-results\"]"),
    ])
  })
  v_set_semantic_message.val = @bridge.value((
    v_parts : @bridge.V,
    v_message : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_problem : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    let v_results : @bridge.V = @bridge.invoke(v_semantic_results.val, [v_parts])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_results],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.call(v_results, "replaceChildren", []) |> ignore
    let v_text : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    @bridge.put(
      v_text,
      "className",
      if @bridge.truth(v_problem) {
        @bridge.value("source-semantic-message has-problem")
      } else {
        @bridge.value("source-semantic-message")
      },
    )
    |> ignore
    @bridge.put(v_text, "textContent", v_message) |> ignore
    @bridge.call(v_results, "append", [v_text]) |> ignore
    @bridge.missing
  })
  v_set_semantic_busy.val = @bridge.value((
    v_parts : @bridge.V,
    v_busy : @bridge.V,
  ) => {
    let v_available : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.call(
      @bridge.get(@bridge.get(v_parts, "surface"), "classList"),
      "toggle",
      [@bridge.value("is-semantic-loading"), v_busy],
    )
    |> ignore
    v_available.val = @bridge.get(
      @bridge.invoke(v_semantic_context.val, [v_parts]),
      "available",
    )
    for
      item_20533 in @bridge.entries(
        @bridge.call(@bridge.get(v_parts, "surface"), "querySelectorAll", [
          @bridge.value(
            "[data-action=\"source-compiler-check\"], [data-action=\"source-go-definition\"], [data-action=\"source-find-references\"]",
          ),
        ]),
      ) {
      let v_button : @bridge.V = item_20533
      if @bridge.truth(
          @bridge.call(
            @bridge.get(@bridge.global("HTMLButtonElement"), "prototype"),
            "isPrototypeOf",
            [v_button],
          ),
        ) {
        @bridge.put(
          v_button,
          "disabled",
          @bridge.alternative(
            @bridge.alternative(v_busy, () => {
              @bridge.value(!@bridge.truth(v_available.val))
            }),
            () => @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_button, "dataset"), "action"),
                @bridge.value("source-compiler-check"),
              ),
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "setUiText"), [
            v_button,
            if @bridge.truth(
                @bridge.invoke(v_is_type_script_buffer.val, [v_parts]),
              ) {
              @bridge.value("Check file syntax")
            } else {
              @bridge.value("Check workspace")
            },
          ])
          |> ignore
        }
      }
    }
    @bridge.missing
  })
  v_semantic_request.val = @bridge.value((
    v_parts : @bridge.V,
    v_action : @bridge.V,
  ) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.checked_invoke(v_is_type_script_buffer.val, [v_parts]),
        ) {
        return @bridge.checked_invoke(v_type_script_request.val, [
          v_parts, v_action,
        ])
      }
      let v_context : @bridge.V = @bridge.checked_invoke(
        v_semantic_context.val,
        [v_parts],
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_context, "available"))),
        ) {
        @bridge.checked_invoke(v_set_semantic_message.val, [
          v_parts,
          @bridge.value(
            "Save the MoonBit file before running compiler semantics.",
          ),
          @bridge.value(true),
        ])
        |> ignore
        return @bridge.null_value
      }
      let v_range : @bridge.V = @bridge.checked_invoke(v_word_range.val, [
        @bridge.get(v_parts, "editor"),
      ])
      let v_position : @bridge.V = @bridge.checked_invoke(
        v_source_position.val,
        [@bridge.get(v_parts, "editor")],
      )
      let v_body : @bridge.V = @bridge.object([
        ("action", v_action),
        ("path", @bridge.get(v_context, "path")),
        ("line", @bridge.get(v_position, "line")),
        ("column", @bridge.get(v_position, "column")),
      ])
      if @bridge.truth(
          @bridge.value(!@bridge.equal(v_action, @bridge.value("diagnostics"))),
        ) {
        @bridge.put(v_body, "symbol", @bridge.get(v_range, "word")) |> ignore
      }
      @bridge.checked_invoke(v_set_semantic_busy.val, [
        v_parts,
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_invoke(v_set_semantic_message.val, [
        v_parts,
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_action, @bridge.value("diagnostics"))),
          ) {
          @bridge.value("Running moon check…")
        } else {
          @bridge.value(
            "Running moon ide for " +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_range, "word"), () => {
                @bridge.value("selection")
              }),
            ) +
            "…",
          )
        },
      ])
      |> ignore
      {
        defer @bridge.checked_invoke(v_set_semantic_busy.val, [
            v_parts,
            @bridge.value(false),
          ])
          |> ignore
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value(
                  "/api/workspaces/" +
                  @bridge.text(
                    @bridge.checked_invoke(
                      @bridge.global("encodeURIComponent"),
                      [@bridge.get(v_context, "workspaceId")],
                    ),
                  ) +
                  "/source/semantics",
                ),
                @bridge.object([
                  ("method", @bridge.value("POST")),
                  (
                    "headers",
                    @bridge.object([
                      ("content-type", @bridge.value("application/json")),
                    ]),
                  ),
                  (
                    "body",
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      v_body,
                    ]),
                  ),
                ]),
              ]),
            )
            let v_payload : @bridge.V = @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_response, "json", []),
                "catch",
                [@bridge.value(() => @bridge.object([]))],
              ),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(
                            @bridge.get(v_parts, "surface"),
                            "isConnected",
                          ),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.checked_invoke(v_semantic_context.val, [
                                v_parts,
                              ]),
                              "available",
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.checked_invoke(v_semantic_context.val, [
                              v_parts,
                            ]),
                            "workspaceId",
                          ),
                          @bridge.get(v_context, "workspaceId"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.checked_invoke(v_semantic_context.val, [
                            v_parts,
                          ]),
                          "path",
                        ),
                        @bridge.get(v_context, "path"),
                      ),
                    )
                  },
                ),
              ) {
              return Some(@bridge.null_value)
            }
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_payload)), () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(@bridge.kind(v_payload)),
                      @bridge.value("object"),
                    ),
                  )
                }),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("Compiler response is unreadable"),
                  ]),
                ),
              )
            }
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.get(v_payload, "error"),
                            "message",
                          ),
                          () => @bridge.get(v_payload, "error"),
                        ),
                        () => @bridge.get(v_payload, "message"),
                      ),
                      () => {
                        @bridge.value(
                          "Compiler request failed (" +
                          @bridge.text(@bridge.get(v_response, "status")) +
                          ")",
                        )
                      },
                    ),
                  ]),
                ),
              )
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_payload, "ok"),
                      @bridge.value(false),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(v_action, @bridge.value("diagnostics")),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.checked_call(
                      @bridge.checked_invoke(@bridge.global("String"), [
                        @bridge.alternative(@bridge.get(v_payload, "output"), () => {
                          @bridge.value(
                            "MoonBit navigation could not resolve this symbol",
                          )
                        }),
                      ]),
                      "slice",
                      [@bridge.value(0), @bridge.value(1000)],
                    ),
                  ]),
                ),
              )
            }
            return Some(v_payload)
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.get(@bridge.get(v_parts, "surface"), "isConnected"),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.checked_invoke(v_semantic_context.val, [
                              v_parts,
                            ]),
                            "workspaceId",
                          ),
                          @bridge.get(v_context, "workspaceId"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.checked_invoke(v_semantic_context.val, [
                            v_parts,
                          ]),
                          "path",
                        ),
                        @bridge.get(v_context, "path"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.checked_invoke(v_set_semantic_message.val, [
                v_parts,
                @bridge.checked_invoke(@bridge.global("String"), [
                  @bridge.alternative(@bridge.get(v_error, "message"), () =>
                    v_error),
                ]),
                @bridge.value(true),
              ])
              |> ignore
            }
            return @bridge.null_value
          }
        }
      }
      @bridge.missing
    })
  })
  v_diagnostic_location.val = @bridge.value((v_diagnostic : @bridge.V) => {
    let v_match : Ref[@bridge.V] = Ref(@bridge.missing)
    v_match.val = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(@bridge.get(v_diagnostic, "loc"), () => {
          @bridge.value("")
        }),
      ]),
      "match",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^(\\d+):(\\d+)"),
          @bridge.value(""),
        ]),
      ],
    )
    return @bridge.object([
      (
        "path",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_diagnostic, "relative_path"), () => {
              @bridge.get(v_diagnostic, "path")
            }),
            () => @bridge.value(""),
          ),
        ]),
      ),
      (
        "line",
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_diagnostic, "line"), () => {
              @bridge.get(v_match.val, @bridge.text(@bridge.value(1)))
            }),
            () => @bridge.value(1),
          ),
        ]),
      ),
      (
        "column",
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_diagnostic, "column"), () => {
              @bridge.get(v_match.val, @bridge.text(@bridge.value(2)))
            }),
            () => @bridge.value(1),
          ),
        ]),
      ),
    ])
  })
  v_location_button.val = @bridge.value((
    v_location : @bridge.V,
    v_label : @bridge.V,
  ) => {
    let v_button : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_button, "className", @bridge.value("source-semantic-result"))
    |> ignore
    @bridge.put(
      @bridge.get(v_button, "dataset"),
      "semanticPath",
      @bridge.get(v_location, "path"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_button, "dataset"),
      "semanticLine",
      @bridge.invoke(@bridge.global("String"), [@bridge.get(v_location, "line")]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_button, "dataset"),
      "semanticColumn",
      @bridge.invoke(@bridge.global("String"), [
        @bridge.get(v_location, "column"),
      ]),
    )
    |> ignore
    @bridge.put(v_button, "textContent", v_label) |> ignore
    return v_button
  })
  v_render_compiler_diagnostics.val = @bridge.value((
    v_parts : @bridge.V,
    v_payload : @bridge.V,
  ) => {
    let v_diagnostics : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_results : @bridge.V = @bridge.invoke(v_semantic_results.val, [v_parts])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_results],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    v_diagnostics.val = if @bridge.truth(
        @bridge.call(@bridge.global("Array"), "isArray", [
          @bridge.get(v_payload, "diagnostics"),
        ]),
      ) {
      @bridge.get(v_payload, "diagnostics")
    } else {
      @bridge.list([])
    }
    @bridge.call(v_results, "replaceChildren", []) |> ignore
    let v_summary : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("p")],
    )
    let v_errors : @bridge.V = @bridge.get(
      @bridge.call(v_diagnostics.val, "filter", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_item, "level"), @bridge.value("error")),
          )
        }),
      ]),
      "length",
    )
    let v_warnings : @bridge.V = @bridge.get(
      @bridge.call(v_diagnostics.val, "filter", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "level"),
              @bridge.value("warning"),
            ),
          )
        }),
      ]),
      "length",
    )
    @bridge.put(
      v_summary,
      "className",
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_errors, @bridge.value(0), ">")),
        ) {
        @bridge.value("source-semantic-message has-problem")
      } else {
        @bridge.value("source-semantic-message")
      },
    )
    |> ignore
    v_scope.val = @bridge.alternative(@bridge.get(v_payload, "scope"), () => {
      @bridge.value("MoonBit compiler")
    })
    @bridge.put(
      v_summary,
      "textContent",
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_diagnostics.val, "length"),
              @bridge.value(0),
            ),
          ),
        ) {
        @bridge.value("" + @bridge.text(v_scope.val) + ": no reported issues")
      } else {
        @bridge.value(
          "" +
          @bridge.text(v_scope.val) +
          ": " +
          @bridge.text(v_errors) +
          " errors · " +
          @bridge.text(v_warnings) +
          " warnings",
        )
      },
    )
    |> ignore
    @bridge.call(v_results, "append", [v_summary]) |> ignore
    for
      item_24441 in @bridge.entries(
        @bridge.call(v_diagnostics.val, "slice", [
          @bridge.value(0),
          @bridge.value(50),
        ]),
      ) {
      let v_diagnostic : @bridge.V = item_24441
      let v_location : @bridge.V = @bridge.invoke(v_diagnostic_location.val, [
        v_diagnostic,
      ])
      @bridge.call(v_results, "append", [
        @bridge.invoke(v_location_button.val, [
          v_location,
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_diagnostic, "level"), () => {
                @bridge.value("diagnostic")
              }),
            ) +
            " · " +
            @bridge.text(@bridge.get(v_location, "path")) +
            ":" +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_diagnostic, "loc"), () => {
                @bridge.get(v_location, "line")
              }),
            ) +
            " · " +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_diagnostic, "message"), () => {
                @bridge.value("")
              }),
            ) +
            "",
          ),
        ]),
      ])
      |> ignore
    }
    @bridge.invoke(v_install_result_navigation.val, [
      v_parts,
      @bridge.call(v_diagnostics.val, "map", [v_diagnostic_location.val]),
    ])
    |> ignore
    @bridge.missing
  })
  v_install_result_navigation.val = @bridge.value((
    v_parts : @bridge.V,
    v_locations : @bridge.V,
  ) => {
    let v_results : @bridge.V = @bridge.invoke(v_semantic_results.val, [v_parts])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_results)), () => {
          @bridge.value(!@bridge.truth(@bridge.get(v_locations, "length")))
        }),
      ) {
      return @bridge.missing
    }
    let v_nav : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(v_nav, "className", @bridge.value("source-editor-toolbar"))
    |> ignore
    let mut v_index : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.value(1)),
    )
    for
      item_25052 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
            @bridge.value("Previous result"),
          ]),
          @bridge.list([@bridge.value(1), @bridge.value("Next result")]),
        ]),
      ) {
      let group_25063 : @bridge.V = item_25052
      let v_delta : @bridge.V = @bridge.get(group_25063, "0")
      let v_label : @bridge.V = @bridge.get(group_25063, "1")
      let v_button : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_button, "className", @bridge.value("secondary-button"))
      |> ignore
      @bridge.put(v_button, "textContent", v_label) |> ignore
      @bridge.call(v_button, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          ({
            v_index = @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.add(v_index, v_delta),
                  @bridge.get(v_locations, "length"),
                ),
              ) %
              @bridge.number(@bridge.get(v_locations, "length")),
            )
            v_index
          })
          |> ignore
          @bridge.invoke(v_reveal_source_location.val, [
            v_parts,
            @bridge.get(v_locations, @bridge.text(v_index)),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_nav, "append", [v_button]) |> ignore
    }
    @bridge.call(v_results, "append", [v_nav]) |> ignore
    @bridge.missing
  })
  v_semantic_locations.val = @bridge.value((v_payload : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_payload, "locations"),
            ]),
          ),
        ),
      ) {
      return @bridge.list([])
    }
    let v_seen : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    return @bridge.call(@bridge.get(v_payload, "locations"), "filter", [
      @bridge.value((v_location : @bridge.V) => {
        let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_line : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_column : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_location)), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(v_location)),
                  @bridge.value("object"),
                ),
              )
            }),
          ) {
          return @bridge.value(false)
        }
        v_path.val = @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(@bridge.get(v_location, "path"), () => {
            @bridge.value("")
          }),
        ])
        v_line.val = @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(v_location, "line"),
        ])
        v_column.val = @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(v_location, "column"),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(!@bridge.truth(v_path.val)),
                          () => {
                            @bridge.call(v_path.val, "startsWith", [
                              @bridge.value("/"),
                            ])
                          },
                        ),
                        () => {
                          @bridge.call(v_path.val, "includes", [
                            @bridge.value("\u{0000}"),
                          ])
                        },
                      ),
                      () => {
                        @bridge.call(
                          @bridge.call(v_path.val, "split", [@bridge.value("/")]),
                          "includes",
                          [@bridge.value("..")],
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.global("Number"),
                            "isSafeInteger",
                            [v_line.val],
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_line.val, @bridge.value(1), "<"),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                        v_column.val,
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(v_column.val, @bridge.value(1), "<"),
                )
              },
            ),
          ) {
          return @bridge.value(false)
        }
        let v_key : @bridge.V = @bridge.value(
          "" +
          @bridge.text(v_path.val) +
          ":" +
          @bridge.text(v_line.val) +
          ":" +
          @bridge.text(v_column.val) +
          "",
        )
        if @bridge.truth(@bridge.call(v_seen, "has", [v_key])) {
          return @bridge.value(false)
        }
        @bridge.call(v_seen, "add", [v_key]) |> ignore
        return @bridge.value(true)
      }),
    ])
  })
  v_navigation_snapshot.val = @bridge.value((v_parts : @bridge.V) => {
    return @bridge.object([
      (
        "path",
        @bridge.get(@bridge.invoke(v_semantic_context.val, [v_parts]), "path"),
      ),
      ("start", @bridge.get(@bridge.get(v_parts, "editor"), "selectionStart")),
      ("end", @bridge.get(@bridge.get(v_parts, "editor"), "selectionEnd")),
      (
        "direction",
        @bridge.get(@bridge.get(v_parts, "editor"), "selectionDirection"),
      ),
      ("scrollTop", @bridge.get(@bridge.get(v_parts, "editor"), "scrollTop")),
      ("scrollLeft", @bridge.get(@bridge.get(v_parts, "editor"), "scrollLeft")),
      ("text", @bridge.get(@bridge.get(v_parts, "editor"), "value")),
    ])
  })
  navigation_message(v_navigation_message)
  sync_navigation(v_sync_navigation, v_navigation, v_semantic_context)
  navigate_action(
    bindings, v_navigate_action, v_navigation, v_navigation_message, v_sync_navigation,
    v_reveal_source_location, v_semantic_context,
  )
  reveal_source_location(
    v_reveal_source_location, v_semantic_context, v_navigation, v_navigation_snapshot,
    v_navigation_message, v_sync_navigation, v_apply_pending_reveal,
  )
  v_apply_pending_reveal.val = @bridge.value((v_parts : @bridge.V) => {
    let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_start : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_end : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_line_height : Ref[@bridge.V] = Ref(@bridge.missing)
    v_pending.val = @bridge.get(v_navigation.val, "pending")
    if @bridge.truth(@bridge.value(!@bridge.truth(v_pending.val))) {
      return @bridge.missing
    }
    let v_context : @bridge.V = @bridge.invoke(v_semantic_context.val, [v_parts])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_context, "path"),
              @bridge.get(@bridge.get(v_pending.val, "target"), "path"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_context, "path"),
                @bridge.get(@bridge.get(v_pending.val, "origin"), "path"),
              ),
            )
          },
        ),
      ) {
      @bridge.call(v_navigation.val, "cancel", []) |> ignore
      @bridge.invoke(v_sync_navigation.val, [v_parts]) |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_context, "path"),
              @bridge.get(@bridge.get(v_pending.val, "target"), "path"),
            ),
          ),
          () => @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
        ),
      ) {
      return @bridge.missing
    }
    let v_location : @bridge.V = @bridge.call(v_navigation.val, "arrive", [
      @bridge.get(v_context, "path"),
    ])
    let v_lines : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_parts, "editor"), "value"),
      "split",
      [@bridge.value("\n")],
    )
    let v_line_index : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(
          @bridge.number(@bridge.get(v_lines, "length")) -
          @bridge.number(@bridge.value(1)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.alternative(@bridge.get(v_location, "line"), () => {
              @bridge.value(1)
            }),
          ) -
          @bridge.number(@bridge.value(1)),
        ),
      ]),
    ])
    let v_base : @bridge.V = @bridge.call(
      @bridge.call(v_lines, "slice", [@bridge.value(0), v_line_index]),
      "reduce",
      [
        @bridge.value((v_sum : @bridge.V, v_line : @bridge.V) => {
          @bridge.add(
            @bridge.add(v_sum, @bridge.get(v_line, "length")),
            @bridge.value(1),
          )
        }),
        @bridge.value(0),
      ],
    )
    let v_clamp : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      let mut v_offset : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "max",
        [
          @bridge.value(0),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.get(
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
              "length",
            ),
            v_value,
          ]),
        ],
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("[\\uD800-\\uDBFF]"),
                @bridge.value(""),
              ]),
              "test",
              [
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(v_offset) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  ),
                  () => @bridge.value(""),
                ),
              ],
            ),
            () => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("[\\uDC00-\\uDFFF]"),
                  @bridge.value(""),
                ]),
                "test",
                [
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                      @bridge.text(v_offset),
                    ),
                    () => @bridge.value(""),
                  ),
                ],
              )
            },
          ),
        ) {
        ({
          v_offset = @bridge.value(
            @bridge.number(v_offset) - @bridge.number(@bridge.value(1)),
          )
          v_offset
        })
        |> ignore
      }
      return v_offset
    })
    v_start.val = @bridge.invoke(v_clamp, [
      @bridge.or_else(
        @bridge.or_else(@bridge.get(v_location, "start"), () => {
          @bridge.get(v_location, "offset")
        }),
        () => {
          @bridge.add(
            v_base,
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.get(
                @bridge.get(v_lines, @bridge.text(v_line_index)),
                "length",
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.alternative(@bridge.get(v_location, "column"), () => {
                    @bridge.value(1)
                  }),
                ) -
                @bridge.number(@bridge.value(1)),
              ),
            ]),
          )
        },
      ),
    ])
    v_end.val = @bridge.invoke(v_clamp, [
      @bridge.or_else(@bridge.get(v_location, "end"), () => v_start.val),
    ])
    @bridge.call(@bridge.get(v_parts, "editor"), "focus", []) |> ignore
    @bridge.call(@bridge.get(v_parts, "editor"), "setSelectionRange", [
      v_start.val,
      v_end.val,
      @bridge.alternative(@bridge.get(v_location, "direction"), () => {
        @bridge.value("none")
      }),
    ])
    |> ignore
    v_line_height.val = @bridge.alternative(
      @bridge.call(@bridge.global("Number"), "parseFloat", [
        @bridge.get(
          @bridge.invoke(@bridge.global("getComputedStyle"), [
            @bridge.get(v_parts, "editor"),
          ]),
          "lineHeight",
        ),
      ]),
      () => @bridge.value(20),
    )
    @bridge.put(
      @bridge.get(v_parts, "editor"),
      "scrollTop",
      @bridge.or_else(@bridge.get(v_location, "scrollTop"), () => {
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_line_index) * @bridge.number(v_line_height.val),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_line_height.val) *
                @bridge.number(@bridge.value(3)),
              ),
            ),
          ),
        ])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_parts, "editor"),
      "scrollLeft",
      @bridge.or_else(@bridge.get(v_location, "scrollLeft"), () => {
        @bridge.value(0)
      }),
    )
    |> ignore
    @bridge.invoke(v_remember_position.val, [v_parts]) |> ignore
    @bridge.invoke(v_navigation_message.val, [
      v_parts,
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_location, "text"), @bridge.missing),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_location, "text"),
                  @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                ),
              )
            },
          ),
        ) {
        @bridge.value(
          "Returned to location; text changed, selection is bounded to current content",
        )
      } else {
        @bridge.value(
          "Location: " + @bridge.text(@bridge.get(v_context, "path")) + "",
        )
      },
    ])
    |> ignore
    @bridge.invoke(v_sync_editor.val, [@bridge.get(v_parts, "editor")])
    |> ignore
    @bridge.missing
  })
  v_run_compiler_diagnostics.val = @bridge.value((v_element : @bridge.V) => {
    @bridge.promise(() => {
      let v_parts : @bridge.V = @bridge.checked_invoke(v_editor_parts.val, [
        v_element,
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
        return @bridge.missing
      }
      let v_payload : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_semantic_request.val, [
          v_parts,
          @bridge.value("diagnostics"),
        ]),
      )
      if @bridge.truth(v_payload) {
        @bridge.checked_invoke(v_render_compiler_diagnostics.val, [
          v_parts, v_payload,
        ])
        |> ignore
      }
      @bridge.missing
    })
  })
  v_run_definition_lookup.val = @bridge.value((v_element : @bridge.V) => {
    @bridge.promise(() => {
      let v_parts : @bridge.V = @bridge.checked_invoke(v_editor_parts.val, [
        v_element,
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
        return @bridge.missing
      }
      let v_payload : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_semantic_request.val, [
          v_parts,
          @bridge.value("definition"),
        ]),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_payload))) {
        return @bridge.missing
      }
      let v_location : @bridge.V = @bridge.get(
        @bridge.checked_invoke(v_semantic_locations.val, [v_payload]),
        @bridge.text(@bridge.value(0)),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_location))) {
        @bridge.checked_invoke(v_set_semantic_message.val, [
          v_parts,
          if @bridge.truth(@bridge.get(v_payload, "scope")) {
            @bridge.value(
              "No definition found in the open files. Open the imported source file to include it.",
            )
          } else {
            @bridge.value(
              "MoonBit definition is unavailable inside this MoonBook.",
            )
          },
          @bridge.value(true),
        ])
        |> ignore
        return @bridge.missing
      }
      @bridge.checked_invoke(v_set_semantic_message.val, [
        v_parts,
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.alternative(@bridge.get(v_payload, "scope"), () => {
              @bridge.value("MoonBit")
            }),
          ) +
          " definition: " +
          @bridge.text(@bridge.get(v_location, "path")) +
          ":" +
          @bridge.text(@bridge.get(v_location, "line")) +
          "",
        ),
      ])
      |> ignore
      @bridge.checked_invoke(v_reveal_source_location.val, [v_parts, v_location])
      |> ignore
      @bridge.missing
    })
  })
  v_run_references_lookup.val = @bridge.value((v_element : @bridge.V) => {
    @bridge.promise(() => {
      let v_parts : @bridge.V = @bridge.checked_invoke(v_editor_parts.val, [
        v_element,
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_parts))) {
        return @bridge.missing
      }
      let v_payload : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_semantic_request.val, [
          v_parts,
          @bridge.value("references"),
        ]),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_payload))) {
        return @bridge.missing
      }
      let v_results : @bridge.V = @bridge.checked_invoke(
        v_semantic_results.val,
        [v_parts],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                "isPrototypeOf",
                [v_results],
              ),
            ),
          ),
        ) {
        return @bridge.missing
      }
      let v_locations : @bridge.V = @bridge.checked_invoke(
        v_semantic_locations.val,
        [v_payload],
      )
      @bridge.checked_call(v_results, "replaceChildren", []) |> ignore
      let v_summary : @bridge.V = @bridge.checked_call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("p")],
      )
      @bridge.put(
        v_summary,
        "className",
        @bridge.value("source-semantic-message"),
      )
      |> ignore
      @bridge.put(
        v_summary,
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.alternative(@bridge.get(v_payload, "scope"), () => {
              @bridge.value("MoonBit")
            }),
          ) +
          " references: " +
          @bridge.text(@bridge.get(v_locations, "length")) +
          "",
        ),
      )
      |> ignore
      @bridge.checked_call(v_results, "append", [v_summary]) |> ignore
      for
        item_33308 in @bridge.entries(
          @bridge.checked_call(v_locations, "slice", [
            @bridge.value(0),
            @bridge.value(50),
          ]),
        ) {
        let v_location : @bridge.V = item_33308
        @bridge.checked_call(v_results, "append", [
          @bridge.checked_invoke(v_location_button.val, [
            v_location,
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_location, "path")) +
              ":" +
              @bridge.text(@bridge.get(v_location, "line")) +
              ":" +
              @bridge.text(@bridge.get(v_location, "column")) +
              "",
            ),
          ]),
        ])
        |> ignore
      }
      @bridge.checked_invoke(v_install_result_navigation.val, [
        v_parts, v_locations,
      ])
      |> ignore
      @bridge.missing
    })
  })
  install_source_editor_runtime(
    bindings, v_install_source_editor_runtime, v_installed, v_editor_parts, v_sync_code_outline,
    v_navigation, v_sync_editor, v_close_completions, v_remember_position, v_accept_completion,
    v_completion_state, v_reveal_source_location, v_select_code_outline, v_navigate_action,
    v_run_compiler_diagnostics, v_run_definition_lookup, v_run_references_lookup,
    v_show_completions, v_semantic_context, v_reveal_local_definition, v_move_completion,
  )
  v__k_e_y_w_o_r_d_s.val = @bridge.object([
    (
      "MoonBit",
      @bridge.list([
        @bridge.value("async"),
        @bridge.value("break"),
        @bridge.value("catch"),
        @bridge.value("const"),
        @bridge.value("continue"),
        @bridge.value("derive"),
        @bridge.value("else"),
        @bridge.value("enum"),
        @bridge.value("extern"),
        @bridge.value("fn"),
        @bridge.value("for"),
        @bridge.value("guard"),
        @bridge.value("if"),
        @bridge.value("impl"),
        @bridge.value("in"),
        @bridge.value("let"),
        @bridge.value("match"),
        @bridge.value("mut"),
        @bridge.value("noraise"),
        @bridge.value("priv"),
        @bridge.value("pub"),
        @bridge.value("raise"),
        @bridge.value("return"),
        @bridge.value("struct"),
        @bridge.value("suberror"),
        @bridge.value("test"),
        @bridge.value("trait"),
        @bridge.value("try"),
        @bridge.value("type"),
        @bridge.value("using"),
        @bridge.value("while"),
        @bridge.value("with"),
        @bridge.value("where"),
      ]),
    ),
    (
      "JavaScript",
      @bridge.list([
        @bridge.value("async"),
        @bridge.value("await"),
        @bridge.value("break"),
        @bridge.value("case"),
        @bridge.value("catch"),
        @bridge.value("class"),
        @bridge.value("const"),
        @bridge.value("continue"),
        @bridge.value("default"),
        @bridge.value("delete"),
        @bridge.value("do"),
        @bridge.value("else"),
        @bridge.value("export"),
        @bridge.value("extends"),
        @bridge.value("false"),
        @bridge.value("finally"),
        @bridge.value("for"),
        @bridge.value("from"),
        @bridge.value("function"),
        @bridge.value("if"),
        @bridge.value("import"),
        @bridge.value("in"),
        @bridge.value("instanceof"),
        @bridge.value("let"),
        @bridge.value("new"),
        @bridge.value("null"),
        @bridge.value("of"),
        @bridge.value("return"),
        @bridge.value("static"),
        @bridge.value("super"),
        @bridge.value("switch"),
        @bridge.value("this"),
        @bridge.value("throw"),
        @bridge.value("true"),
        @bridge.value("try"),
        @bridge.value("typeof"),
        @bridge.value("undefined"),
        @bridge.value("var"),
        @bridge.value("while"),
        @bridge.value("yield"),
      ]),
    ),
    (
      "TypeScript",
      @bridge.list([
        @bridge.value("abstract"),
        @bridge.value("any"),
        @bridge.value("as"),
        @bridge.value("async"),
        @bridge.value("await"),
        @bridge.value("boolean"),
        @bridge.value("class"),
        @bridge.value("const"),
        @bridge.value("declare"),
        @bridge.value("else"),
        @bridge.value("enum"),
        @bridge.value("export"),
        @bridge.value("extends"),
        @bridge.value("false"),
        @bridge.value("for"),
        @bridge.value("from"),
        @bridge.value("function"),
        @bridge.value("if"),
        @bridge.value("implements"),
        @bridge.value("import"),
        @bridge.value("in"),
        @bridge.value("interface"),
        @bridge.value("keyof"),
        @bridge.value("let"),
        @bridge.value("never"),
        @bridge.value("new"),
        @bridge.value("null"),
        @bridge.value("number"),
        @bridge.value("of"),
        @bridge.value("private"),
        @bridge.value("protected"),
        @bridge.value("public"),
        @bridge.value("readonly"),
        @bridge.value("return"),
        @bridge.value("static"),
        @bridge.value("string"),
        @bridge.value("super"),
        @bridge.value("this"),
        @bridge.value("true"),
        @bridge.value("type"),
        @bridge.value("typeof"),
        @bridge.value("undefined"),
        @bridge.value("unknown"),
        @bridge.value("var"),
        @bridge.value("void"),
        @bridge.value("while"),
      ]),
    ),
    (
      "JSON",
      @bridge.list([
        @bridge.value("false"),
        @bridge.value("null"),
        @bridge.value("true"),
      ]),
    ),
    (
      "Python",
      @bridge.list([
        @bridge.value("and"),
        @bridge.value("as"),
        @bridge.value("assert"),
        @bridge.value("async"),
        @bridge.value("await"),
        @bridge.value("break"),
        @bridge.value("class"),
        @bridge.value("continue"),
        @bridge.value("def"),
        @bridge.value("del"),
        @bridge.value("elif"),
        @bridge.value("else"),
        @bridge.value("except"),
        @bridge.value("False"),
        @bridge.value("finally"),
        @bridge.value("for"),
        @bridge.value("from"),
        @bridge.value("global"),
        @bridge.value("if"),
        @bridge.value("import"),
        @bridge.value("in"),
        @bridge.value("is"),
        @bridge.value("lambda"),
        @bridge.value("None"),
        @bridge.value("nonlocal"),
        @bridge.value("not"),
        @bridge.value("or"),
        @bridge.value("pass"),
        @bridge.value("raise"),
        @bridge.value("return"),
        @bridge.value("True"),
        @bridge.value("try"),
        @bridge.value("while"),
        @bridge.value("with"),
        @bridge.value("yield"),
      ]),
    ),
  ])
  v__d_e_f_i_n_i_t_i_o_n__w_o_r_d_s.val = @bridge.construct(
    @bridge.global("Set"),
    [
      @bridge.list([
        @bridge.value("class"),
        @bridge.value("const"),
        @bridge.value("def"),
        @bridge.value("enum"),
        @bridge.value("fn"),
        @bridge.value("function"),
        @bridge.value("interface"),
        @bridge.value("let"),
        @bridge.value("struct"),
        @bridge.value("suberror"),
        @bridge.value("trait"),
        @bridge.value("type"),
        @bridge.value("var"),
      ]),
    ],
  )
  v__m_a_x__h_i_g_h_l_i_g_h_t__c_h_a_r_a_c_t_e_r_s.val = @bridge.value(120000)
  v_installed.val = @bridge.value(false)
  v_completion_state.val = @bridge.null_value
  v_completion_list_sequence.val = @bridge.value(0)
  v_navigation.val = @bridge.construct(
    @bridge.get(bindings, "SourceNavigation"),
    [],
  )
  v_rendered_highlights.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_position_memory.val = @bridge.construct(
    @bridge.get(bindings, "SourcePositionMemory"),
    [],
  )
  v_editor_identities.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_open_buffers.val = @bridge.construct(@bridge.global("Map"), [])
  v_type_script_services.val = @bridge.construct(@bridge.global("Map"), [])
  v_type_script_module.val = @bridge.missing
  v_outline_cache.val = @bridge.construct(@bridge.global("WeakMap"), [])
  @bridge.object([
    ("semanticLocations", v_semantic_locations.val),
    ("installSourceEditorRuntime", v_install_source_editor_runtime.val),
  ])
}
