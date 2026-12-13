///|
/// ui/rabbita-desk/mooncode-developer-tools-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__h_t_t_p__p_r_o_t_o_c_o_l_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__o_p_e_n__t_o_o_l__s_t_a_t_e_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__r_e_a_s_o_n_i_n_g__o_p_t_i_o_n_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__t_a_s_k__i_n_t_e_n_t__o_p_t_i_o_n_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_developer_tools_open : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selected_developer_tool : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__d_e_v_e_l_o_p_e_r__t_o_o_l_s__o_p_e_n__k_e_y : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_normalize_developer_browser_url : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_moon_code_command_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_moon_code_tool_state_opens : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wrap_tool_section : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance_evidence_card : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance_approval_card : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance_tool_transcript : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dispatch_control_value : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_composer_settings_summary : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_update_composer_settings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_composer_control : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_composer_controls : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ensure_developer_tools_shell : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_tabs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_terminal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_compare : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_compare_from_actions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_browser : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_root : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_moon_code_developer_tools : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  v_normalize_developer_browser_url.val = @bridge.value((
    v_value : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_base : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(@bridge.environment(bindings, "globalThis"), "location"),
          "href",
        ),
        () => @bridge.value("http://127.0.0.1/"),
      )
    })
    let v_raw : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(v_value, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_raw)), () => {
          @bridge.value(@bridge.equal(v_raw, @bridge.value("about:blank")))
        }),
      ) {
      return @bridge.value("about:blank")
    }
    let mut v_candidate : @bridge.V = v_raw
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.environment(bindings, "RegExp"), [
            @bridge.value("^(localhost|127(?:\\.\\d{1,3}){3})(:\\d+)?(?:\\/|$)"),
            @bridge.value("i"),
          ]),
          "test",
          [v_raw],
        ),
      ) {
      ({
        v_candidate = @bridge.value("http://" + @bridge.text(v_raw) + "")
        v_candidate
      })
      |> ignore
    }
    let mut v_url : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_url = @bridge.construct(@bridge.environment(bindings, "URL"), [
            v_candidate, v_base,
          ])
          v_url
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    return if @bridge.truth(
        @bridge.call(v__h_t_t_p__p_r_o_t_o_c_o_l_s.val, "has", [
          @bridge.get(v_url, "protocol"),
        ]),
      ) {
      @bridge.call(v_url, "toString", [])
    } else {
      @bridge.null_value
    }
  })
  v_moon_code_command_request.val = @bridge.value((v_command : @bridge.V) => {
    let v_value : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(v_command, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    return if @bridge.truth(v_value) {
      @bridge.value(
        "Run this command and report the complete command evidence:\n\n" +
        @bridge.text(v_value) +
        "",
      )
    } else {
      @bridge.value("")
    }
  })
  v_moon_code_tool_state_opens.val = @bridge.value((v_state : @bridge.V) => {
    return @bridge.call(v__o_p_e_n__t_o_o_l__s_t_a_t_e_s.val, "has", [v_state])
  })
  v_wrap_tool_section.val = @bridge.value((
    v_node : @bridge.V,
    v_label : @bridge.V,
    v_kind : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(
                  @bridge.environment(bindings, "HTMLElement"),
                  "prototype",
                ),
                "isPrototypeOf",
                [v_node],
              ),
            ),
          ),
          () => {
            @bridge.call(v_node, "closest", [
              @bridge.value(".mooncode-tool-section"),
            ])
          },
        ),
      ) {
      return @bridge.null_value
    }
    let v_section : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("section")],
    )
    @bridge.put(
      v_section,
      "className",
      @bridge.value("mooncode-tool-section " + @bridge.text(v_kind) + ""),
    )
    |> ignore
    @bridge.call(v_section, "setAttribute", [
      @bridge.value("aria-label"),
      v_label,
    ])
    |> ignore
    let v_title : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("h3")],
    )
    @bridge.put(
      v_title,
      "className",
      @bridge.value("mooncode-tool-section-title"),
    )
    |> ignore
    @bridge.put(v_title, "textContent", v_label) |> ignore
    let v_body : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(
      v_body,
      "className",
      @bridge.value("mooncode-tool-section-body"),
    )
    |> ignore
    @bridge.call(v_node, "before", [v_section]) |> ignore
    @bridge.call(v_body, "append", [v_node]) |> ignore
    @bridge.call(v_section, "append", [v_title, v_body]) |> ignore
    return v_section
  })
  v_enhance_evidence_card.val = @bridge.value((v_card : @bridge.V) => {
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(
                  @bridge.environment(bindings, "HTMLDetailsElement"),
                  "prototype",
                ),
                "isPrototypeOf",
                [v_card],
              ),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(v_card, "dataset"),
                  "toolDetailsInstalled",
                ),
                @bridge.value("true"),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.get(v_card, "dataset"),
      "toolDetailsInstalled",
      @bridge.value("true"),
    )
    |> ignore
    @bridge.call(@bridge.get(v_card, "classList"), "add", [
      @bridge.value("mooncode-tool-card"),
    ])
    |> ignore
    v_state.val = @bridge.alternative(
      @bridge.get(@bridge.get(v_card, "dataset"), "state"),
      () => @bridge.value("recorded"),
    )
    @bridge.put(@bridge.get(v_card, "dataset"), "state", v_state.val) |> ignore
    @bridge.put(
      v_card,
      "open",
      @bridge.and_then(
        @bridge.invoke(v_moon_code_tool_state_opens.val, [v_state.val]),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_card, "classList"), "contains", [
                @bridge.value("summary-only"),
              ]),
            ),
          )
        },
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_card, "dataset"),
      "defaultOpen",
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.get(v_card, "open"),
      ]),
    )
    |> ignore
    let v_summary : @bridge.V = @bridge.call(v_card, "querySelector", [
      @bridge.value(":scope > .mooncode-evidence-summary"),
    ])
    if @bridge.truth(v_summary) {
      let v_kind : @bridge.V = @bridge.alternative(
        @bridge.method_if(
          @bridge.get(
            @bridge.call(v_summary, "querySelector", [
              @bridge.value(".mooncode-evidence-kind"),
            ]),
            "textContent",
          ),
          "trim",
          [],
        ),
        () => @bridge.value("Tool"),
      )
      let v_title : @bridge.V = @bridge.alternative(
        @bridge.method_if(
          @bridge.get(
            @bridge.call(v_summary, "querySelector", [
              @bridge.value(".mooncode-evidence-title"),
            ]),
            "textContent",
          ),
          "trim",
          [],
        ),
        () => @bridge.value("Details"),
      )
      @bridge.call(v_summary, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value(
          "" +
          @bridge.text(v_kind) +
          ": " +
          @bridge.text(v_title) +
          ". Status " +
          @bridge.text(v_state.val) +
          "",
        ),
      ])
      |> ignore
    }
    let v_sections : @bridge.V = @bridge.list([])
    let v_detail : @bridge.V = @bridge.call(v_card, "querySelector", [
      @bridge.value(":scope > .mooncode-evidence-detail"),
    ])
    if @bridge.truth(v_detail) {
      @bridge.call(v_sections, "push", [
        @bridge.invoke(v_wrap_tool_section.val, [
          v_detail,
          @bridge.value("Arguments / context"),
          @bridge.value("arguments"),
        ]),
      ])
      |> ignore
    }
    for
      item_3235 in @bridge.entries(
        @bridge.call(v_card, "querySelectorAll", [
          @bridge.value(":scope > .mooncode-evidence-text"),
        ]),
      ) {
      let v_block : @bridge.V = item_3235
      let v_label : @bridge.V = @bridge.alternative(
        @bridge.method_if(
          @bridge.get(
            @bridge.call(v_block, "querySelector", [
              @bridge.value(".mooncode-evidence-toolbar span"),
            ]),
            "textContent",
          ),
          "trim",
          [],
        ),
        () => @bridge.value(""),
      )
      let v_kind : @bridge.V = if @bridge.truth(
          @bridge.call(v_label, "startsWith", [@bridge.value("Command")]),
        ) {
        @bridge.value("command")
      } else {
        @bridge.value("output")
      }
      @bridge.call(v_sections, "push", [
        @bridge.invoke(v_wrap_tool_section.val, [
          v_block,
          @bridge.alternative(v_label, () => {
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_kind, @bridge.value("command"))),
              ) {
              @bridge.value("Command")
            } else {
              @bridge.value("Output")
            }
          }),
          v_kind,
        ]),
      ])
      |> ignore
    }
    let v_diff : @bridge.V = @bridge.call(v_card, "querySelector", [
      @bridge.value(":scope > .mooncode-diff-shell"),
    ])
    if @bridge.truth(v_diff) {
      @bridge.call(v_sections, "push", [
        @bridge.invoke(v_wrap_tool_section.val, [
          v_diff,
          @bridge.value("Diff"),
          @bridge.value("diff"),
        ]),
      ])
      |> ignore
    }
    let v_receipt : @bridge.V = @bridge.call(v_card, "querySelector", [
      @bridge.value(":scope > .mooncode-sandbox-receipt"),
    ])
    if @bridge.truth(v_receipt) {
      @bridge.call(v_sections, "push", [
        @bridge.invoke(v_wrap_tool_section.val, [
          v_receipt,
          @bridge.value("Approval / receipt"),
          @bridge.value("receipt"),
        ]),
      ])
      |> ignore
    }
    let v_order : @bridge.V = @bridge.object([
      ("arguments", @bridge.value(0)),
      ("command", @bridge.value(1)),
      ("output", @bridge.value(2)),
      ("diff", @bridge.value(3)),
      ("receipt", @bridge.value(4)),
    ])
    @bridge.call(
      @bridge.call(
        @bridge.call(v_sections, "filter", [
          @bridge.environment(bindings, "Boolean"),
        ]),
        "sort",
        [
          @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
            @bridge.value(
              @bridge.number(
                @bridge.get(
                  v_order,
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(v_a, "classList"),
                      @bridge.text(@bridge.value(1)),
                    ),
                  ),
                ),
              ) -
              @bridge.number(
                @bridge.get(
                  v_order,
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(v_b, "classList"),
                      @bridge.text(@bridge.value(1)),
                    ),
                  ),
                ),
              ),
            )
          }),
        ],
      ),
      "forEach",
      [
        @bridge.value((v_section : @bridge.V) => {
          @bridge.call(v_card, "append", [v_section])
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
  v_enhance_approval_card.val = @bridge.value((v_card : @bridge.V) => {
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(
                  @bridge.environment(bindings, "HTMLElement"),
                  "prototype",
                ),
                "isPrototypeOf",
                [v_card],
              ),
            ),
          ),
          () => {
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLDetailsElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_card],
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    v_state.val = @bridge.alternative(
      @bridge.get(@bridge.get(v_card, "dataset"), "state"),
      () => @bridge.value("recorded"),
    )
    let v_details : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("details")],
    )
    for item_4323 in @bridge.entries(@bridge.get(v_card, "attributes")) {
      let v_attribute : @bridge.V = item_4323
      @bridge.call(v_details, "setAttribute", [
        @bridge.get(v_attribute, "name"),
        @bridge.get(v_attribute, "value"),
      ])
      |> ignore
    }
    @bridge.call(@bridge.get(v_details, "classList"), "add", [
      @bridge.value("mooncode-tool-card"),
    ])
    |> ignore
    @bridge.put(
      v_details,
      "open",
      @bridge.invoke(v_moon_code_tool_state_opens.val, [v_state.val]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_details, "dataset"),
      "defaultOpen",
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.get(v_details, "open"),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_details, "dataset"),
      "toolDetailsInstalled",
      @bridge.value("true"),
    )
    |> ignore
    let v_title_text : @bridge.V = @bridge.alternative(
      @bridge.method_if(
        @bridge.get(
          @bridge.call(v_card, "querySelector", [
            @bridge.value(".mooncode-approval-copy > strong"),
          ]),
          "textContent",
        ),
        "trim",
        [],
      ),
      () => @bridge.value("Approval"),
    )
    let v_summary : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("summary")],
    )
    @bridge.put(
      v_summary,
      "className",
      @bridge.value("mooncode-evidence-summary mooncode-approval-summary"),
    )
    |> ignore
    @bridge.call(v_summary, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value(
        "Approval: " +
        @bridge.text(v_title_text) +
        ". Status " +
        @bridge.text(v_state.val) +
        "",
      ),
    ])
    |> ignore
    for
      item_4932 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("mooncode-evidence-kind approval"),
            @bridge.value("Approval"),
          ]),
          @bridge.list([@bridge.value("mooncode-evidence-title"), v_title_text]),
          @bridge.list([
            @bridge.value(
              "mooncode-evidence-state " + @bridge.text(v_state.val) + "",
            ),
            v_state.val,
          ]),
        ]),
      ) {
      let group_4943 : @bridge.V = item_4932
      let v_class_name : @bridge.V = @bridge.get(group_4943, "0")
      let v_text : @bridge.V = @bridge.get(group_4943, "1")
      let v_span : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "document"),
        "createElement",
        [@bridge.value("span")],
      )
      @bridge.put(v_span, "className", v_class_name) |> ignore
      @bridge.put(v_span, "textContent", v_text) |> ignore
      @bridge.call(v_summary, "append", [v_span]) |> ignore
    }
    @bridge.call(
      v_details,
      "append",
      @bridge.spread([
        @bridge.list([v_summary]),
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.get(v_card, "childNodes"),
        ]),
      ]),
    )
    |> ignore
    @bridge.call(v_card, "replaceWith", [v_details]) |> ignore
    let v_technical : @bridge.V = @bridge.call(v_details, "querySelector", [
      @bridge.value(".mooncode-approval-detail"),
    ])
    if @bridge.truth(v_technical) {
      @bridge.call(@bridge.get(v_technical, "classList"), "add", [
        @bridge.value("mooncode-tool-section"),
        @bridge.value("receipt"),
      ])
      |> ignore
      @bridge.call(v_technical, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Approval / receipt · Technical details"),
      ])
      |> ignore
      let v_technical_summary : @bridge.V = @bridge.call(
        v_technical,
        "querySelector",
        [@bridge.value("summary")],
      )
      if @bridge.truth(v_technical_summary) {
        @bridge.put(
          v_technical_summary,
          "textContent",
          @bridge.value("Approval / receipt"),
        )
        |> ignore
      }
      let v_arguments_block : @bridge.V = @bridge.call(
        v_technical,
        "querySelector",
        [@bridge.value("pre")],
      )
      if @bridge.truth(v_arguments_block) {
        @bridge.invoke(v_wrap_tool_section.val, [
          v_arguments_block,
          @bridge.value("Arguments"),
          @bridge.value("arguments"),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_enhance_tool_transcript.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_scope : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.environment(bindings, "document")
    })
    for
      item_5908 in @bridge.entries(
        @bridge.call(v_scope, "querySelectorAll", [
          @bridge.value("[data-testid=\"mooncode-evidence\"]"),
        ]),
      ) {
      let v_card : @bridge.V = item_5908
      @bridge.invoke(v_enhance_evidence_card.val, [v_card]) |> ignore
    }
    for
      item_6016 in @bridge.entries(
        @bridge.call(v_scope, "querySelectorAll", [
          @bridge.value("[data-testid=\"mooncode-approval\"]"),
        ]),
      ) {
      let v_card : @bridge.V = item_6016
      @bridge.invoke(v_enhance_approval_card.val, [v_card]) |> ignore
    }
    @bridge.missing
  })
  v_dispatch_control_value.val = @bridge.value((
    v_root : @bridge.V,
    v_kind : @bridge.V,
    v_value : @bridge.V,
  ) => {
    let v_sync : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value(
        "[data-mooncode-control-sync=\"" + @bridge.text(v_kind) + "\"]",
      ),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLInputElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_sync],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(v_sync, "value", v_value) |> ignore
    @bridge.call(v_sync, "dispatchEvent", [
      @bridge.construct(@bridge.environment(bindings, "InputEvent"), [
        @bridge.value("input"),
        @bridge.object([
          ("bubbles", @bridge.value(true)),
          ("composed", @bridge.value(true)),
          ("inputType", @bridge.value("insertText")),
          ("data", v_value),
        ]),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  v_composer_settings_summary.val = @bridge.value((
    arg_0 : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_reasoning : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("none")
    })
    let v_task_intent : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("auto")
    })
    let v_i18n : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.get(
        @bridge.get(@bridge.environment(bindings, "globalThis"), "window"),
        "MoonSuiteI18n",
      )
    })
    let v_reasoning_option : @bridge.V = @bridge.alternative(
      @bridge.call(v__r_e_a_s_o_n_i_n_g__o_p_t_i_o_n_s.val, "find", [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_6638 : @bridge.V = arg_0
          let v_value : @bridge.V = @bridge.get(group_6638, "0")
          @bridge.value(@bridge.equal(v_value, v_reasoning))
        }),
      ]),
      () => {
        @bridge.get(
          v__r_e_a_s_o_n_i_n_g__o_p_t_i_o_n_s.val,
          @bridge.text(@bridge.value(0)),
        )
      },
    )
    let v_task_option : @bridge.V = @bridge.alternative(
      @bridge.call(v__t_a_s_k__i_n_t_e_n_t__o_p_t_i_o_n_s.val, "find", [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_6742 : @bridge.V = arg_0
          let v_value : @bridge.V = @bridge.get(group_6742, "0")
          @bridge.value(@bridge.equal(v_value, v_task_intent))
        }),
      ]),
      () => {
        @bridge.get(
          v__t_a_s_k__i_n_t_e_n_t__o_p_t_i_o_n_s.val,
          @bridge.text(@bridge.value(0)),
        )
      },
    )
    let v_reasoning_label : @bridge.V = @bridge.alternative(
      @bridge.method_if(v_i18n, "message", [
        @bridge.get(v_reasoning_option, @bridge.text(@bridge.value(2))),
      ]),
      () => @bridge.get(v_reasoning_option, @bridge.text(@bridge.value(1))),
    )
    let v_task_label : @bridge.V = @bridge.alternative(
      @bridge.method_if(v_i18n, "message", [
        @bridge.get(v_task_option, @bridge.text(@bridge.value(2))),
      ]),
      () => @bridge.get(v_task_option, @bridge.text(@bridge.value(1))),
    )
    let v_params : @bridge.V = @bridge.object([
      ("reasoning", v_reasoning_label),
      ("task", v_task_label),
    ])
    return @bridge.object([
      (
        "label",
        @bridge.alternative(
          @bridge.method_if(v_i18n, "message", [
            @bridge.value("code.response_settings_summary"),
            v_params,
          ]),
          () => {
            @bridge.value(
              "Response settings. Reasoning: " +
              @bridge.text(v_reasoning_label) +
              ". Task purpose: " +
              @bridge.text(v_task_label) +
              "",
            )
          },
        ),
      ),
      ("params", v_params),
      (
        "custom",
        @bridge.alternative(
          @bridge.value(!@bridge.equal(v_reasoning, @bridge.value("none"))),
          () => {
            @bridge.value(!@bridge.equal(v_task_intent, @bridge.value("auto")))
          },
        ),
      ),
    ])
  })
  v_update_composer_settings.val = @bridge.value((v_root : @bridge.V) => {
    let v_summary : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value(".mooncode-composer-settings > summary"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_summary))) {
      return @bridge.missing
    }
    let v_settings : @bridge.V = @bridge.invoke(
      v_composer_settings_summary.val,
      [
        @bridge.alternative(
          @bridge.get(@bridge.get(v_root, "dataset"), "reasoning"),
          () => @bridge.value("none"),
        ),
        @bridge.alternative(
          @bridge.get(@bridge.get(v_root, "dataset"), "taskIntent"),
          () => @bridge.value("auto"),
        ),
      ],
    )
    @bridge.call(v_summary, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.get(v_settings, "label"),
    ])
    |> ignore
    @bridge.put(v_summary, "title", @bridge.get(v_settings, "label")) |> ignore
    @bridge.put(
      @bridge.get(v_summary, "dataset"),
      "i18nAriaLabel",
      @bridge.value("code.response_settings_summary"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_summary, "dataset"),
      "i18nTitle",
      @bridge.value("code.response_settings_summary"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_summary, "dataset"),
      "i18nParams",
      @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
        @bridge.get(v_settings, "params"),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_summary, "dataset"),
      "custom",
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.get(v_settings, "custom"),
      ]),
    )
    |> ignore
    @bridge.missing
  })
  v_composer_control.val = @bridge.value((
    v_title : @bridge.V,
    v_kind : @bridge.V,
    v_options : @bridge.V,
    v_selected : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_disabled : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value(false)
    })
    let v_label : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("label")],
    )
    @bridge.put(
      v_label,
      "className",
      @bridge.value(
        "mooncode-composer-control mooncode-" +
        @bridge.text(v_kind) +
        "-control",
      ),
    )
    |> ignore
    let v_caption : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(
      v_caption,
      "className",
      @bridge.value("mooncode-composer-control-label"),
    )
    |> ignore
    @bridge.put(v_caption, "textContent", v_title) |> ignore
    @bridge.put(
      @bridge.get(v_caption, "dataset"),
      "i18n",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("model"))),
        ) {
        @bridge.value("code.model")
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("task-intent"))),
        ) {
        @bridge.value("code.task")
      } else {
        @bridge.value("code.reasoning")
      },
    )
    |> ignore
    let v_select : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("select")],
    )
    @bridge.put(
      v_select,
      "className",
      @bridge.value("mooncode-composer-select"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_select, "dataset"),
      "testid",
      @bridge.value("mooncode-" + @bridge.text(v_kind) + "-select"),
    )
    |> ignore
    @bridge.call(v_select, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value(
        "MoonCode " +
        @bridge.text(
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("model"))),
            ) {
            @bridge.value("model")
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("task-intent"))),
            ) {
            @bridge.value("task purpose")
          } else {
            @bridge.value("reasoning effort")
          },
        ) +
        "",
      ),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_select, "dataset"),
      "i18nAriaLabel",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("model"))),
        ) {
        @bridge.value("code.model_aria")
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("task-intent"))),
        ) {
        @bridge.value("code.task_aria")
      } else {
        @bridge.value("code.reasoning_aria")
      },
    )
    |> ignore
    @bridge.put(
      v_select,
      "title",
      @bridge.call(v_select, "getAttribute", [@bridge.value("aria-label")]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_select, "dataset"),
      "i18nTitle",
      @bridge.get(@bridge.get(v_select, "dataset"), "i18nAriaLabel"),
    )
    |> ignore
    @bridge.put(v_select, "disabled", v_disabled) |> ignore
    for item_8854 in @bridge.entries(v_options) {
      let group_8865 : @bridge.V = item_8854
      let v_value : @bridge.V = @bridge.get(group_8865, "0")
      let v_text : @bridge.V = @bridge.get(group_8865, "1")
      let v_key : @bridge.V = @bridge.get(group_8865, "2")
      let v_option : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "document"),
        "createElement",
        [@bridge.value("option")],
      )
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.put(v_option, "textContent", v_text) |> ignore
      if @bridge.truth(v_key) {
        @bridge.put(@bridge.get(v_option, "dataset"), "i18n", v_key) |> ignore
      }
      @bridge.put(
        v_option,
        "selected",
        @bridge.value(@bridge.equal(v_value, v_selected)),
      )
      |> ignore
      @bridge.call(v_select, "append", [v_option]) |> ignore
    }
    @bridge.call(v_select, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        let v_root : @bridge.V = @bridge.call(v_label, "closest", [
          @bridge.value("[data-runtime=\"mooncode-composer-controls-v1\"]"),
        ])
        if @bridge.truth(v_root) {
          @bridge.invoke(v_dispatch_control_value.val, [
            v_root,
            v_kind,
            @bridge.get(v_select, "value"),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_label, "append", [v_caption, v_select]) |> ignore
    return v_label
  })
  v_install_composer_controls.val = @bridge.value((v_root : @bridge.V) => {
    let v_models : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_root],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    v_models.val = @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(
            @bridge.get(@bridge.get(v_root, "dataset"), "models"),
            () => @bridge.value(""),
          ),
        ]),
        "split",
        [@bridge.value("\n")],
      ),
      "filter",
      [@bridge.environment(bindings, "Boolean")],
    )
    let v_model_options : @bridge.V = if @bridge.truth(
        @bridge.get(v_models.val, "length"),
      ) {
      @bridge.call(v_models.val, "map", [
        @bridge.value((v_value : @bridge.V) => {
          @bridge.list([
            v_value,
            @bridge.call(v_value, "replace", [
              @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                @bridge.value("^moongate\\/"),
                @bridge.value(""),
              ]),
              @bridge.value(""),
            ]),
            @bridge.value(""),
          ])
        }),
      ])
    } else {
      @bridge.list([
        @bridge.list([
          @bridge.value(""),
          @bridge.value("No models available"),
          @bridge.value("code.no_models"),
        ]),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_root, "dataset"), "controlsInstalled"),
            @bridge.value("true"),
          ),
        ),
      ) {
      let v_model_select : @bridge.V = @bridge.call(v_root, "querySelector", [
        @bridge.value("[data-testid=\"mooncode-model-select\"]"),
      ])
      if @bridge.truth(
          @bridge.call(
            @bridge.get(
              @bridge.environment(bindings, "HTMLSelectElement"),
              "prototype",
            ),
            "isPrototypeOf",
            [v_model_select],
          ),
        ) {
        let v_option_values : @bridge.V = @bridge.call(
          @bridge.environment(bindings, "Array"),
          "from",
          [
            @bridge.get(v_model_select, "options"),
            @bridge.value((v_option : @bridge.V) => {
              @bridge.get(v_option, "value")
            }),
          ],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.call(v_option_values, "join", [@bridge.value("\n")]),
                @bridge.call(
                  @bridge.call(v_model_options, "map", [
                    @bridge.value((arg_0 : @bridge.V) => {
                      let group_10018 : @bridge.V = arg_0
                      let v_value : @bridge.V = @bridge.get(group_10018, "0")
                      return v_value
                    }),
                  ]),
                  "join",
                  [@bridge.value("\n")],
                ),
              ),
            ),
          ) {
          @bridge.call(
            v_model_select,
            "replaceChildren",
            @bridge.spread([
              @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                @bridge.call(v_model_options, "map", [
                  @bridge.value((arg_0 : @bridge.V) => {
                    let group_10108 : @bridge.V = arg_0
                    let v_value : @bridge.V = @bridge.get(group_10108, "0")
                    let v_text : @bridge.V = @bridge.get(group_10108, "1")
                    let v_key : @bridge.V = @bridge.get(group_10108, "2")
                    let v_option : @bridge.V = @bridge.call(
                      @bridge.environment(bindings, "document"),
                      "createElement",
                      [@bridge.value("option")],
                    )
                    @bridge.put(v_option, "value", v_value) |> ignore
                    @bridge.put(v_option, "textContent", v_text) |> ignore
                    if @bridge.truth(v_key) {
                      @bridge.put(
                        @bridge.get(v_option, "dataset"),
                        "i18n",
                        v_key,
                      )
                      |> ignore
                    }
                    return v_option
                  }),
                ]),
              ]),
            ]),
          )
          |> ignore
        }
        @bridge.put(
          v_model_select,
          "disabled",
          @bridge.value(
            @bridge.equal(@bridge.get(v_models.val, "length"), @bridge.value(0)),
          ),
        )
        |> ignore
        @bridge.put(
          v_model_select,
          "value",
          @bridge.alternative(
            @bridge.get(@bridge.get(v_root, "dataset"), "selectedModel"),
            () => {
              @bridge.get(
                @bridge.get(v_model_options, @bridge.text(@bridge.value(0))),
                @bridge.text(@bridge.value(0)),
              )
            },
          ),
        )
        |> ignore
      }
      let v_task_select : @bridge.V = @bridge.call(v_root, "querySelector", [
        @bridge.value("[data-testid=\"mooncode-task-intent-select\"]"),
      ])
      if @bridge.truth(
          @bridge.call(
            @bridge.get(
              @bridge.environment(bindings, "HTMLSelectElement"),
              "prototype",
            ),
            "isPrototypeOf",
            [v_task_select],
          ),
        ) {
        @bridge.put(
          v_task_select,
          "value",
          @bridge.alternative(
            @bridge.get(@bridge.get(v_root, "dataset"), "taskIntent"),
            () => @bridge.value("auto"),
          ),
        )
        |> ignore
      }
      let v_reasoning_select : @bridge.V = @bridge.call(
        v_root,
        "querySelector",
        [@bridge.value("[data-testid=\"mooncode-reasoning-select\"]")],
      )
      if @bridge.truth(
          @bridge.call(
            @bridge.get(
              @bridge.environment(bindings, "HTMLSelectElement"),
              "prototype",
            ),
            "isPrototypeOf",
            [v_reasoning_select],
          ),
        ) {
        @bridge.put(
          v_reasoning_select,
          "value",
          @bridge.alternative(
            @bridge.get(@bridge.get(v_root, "dataset"), "reasoning"),
            () => @bridge.value("none"),
          ),
        )
        |> ignore
      }
      @bridge.invoke(v_update_composer_settings.val, [v_root]) |> ignore
      return @bridge.missing
    }
    @bridge.put(
      @bridge.get(v_root, "dataset"),
      "controlsInstalled",
      @bridge.value("true"),
    )
    |> ignore
    let v_settings : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("details")],
    )
    @bridge.put(
      v_settings,
      "className",
      @bridge.value("mooncode-composer-settings"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_settings, "dataset"),
      "popup",
      @bridge.value("composer-settings"),
    )
    |> ignore
    let v_summary : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("summary")],
    )
    @bridge.put(
      v_summary,
      "className",
      @bridge.value("mooncode-composer-settings-toggle moon-icon-button"),
    )
    |> ignore
    @bridge.put(
      v_summary,
      "innerHTML",
      @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
        @bridge.value("settings"),
      ]),
    )
    |> ignore
    let v_body : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(
      v_body,
      "className",
      @bridge.value("mooncode-composer-settings-body"),
    )
    |> ignore
    @bridge.call(v_body, "append", [
      @bridge.invoke(v_composer_control.val, [
        @bridge.value("Reasoning"),
        @bridge.value("reasoning"),
        v__r_e_a_s_o_n_i_n_g__o_p_t_i_o_n_s.val,
        @bridge.alternative(
          @bridge.get(@bridge.get(v_root, "dataset"), "reasoning"),
          () => @bridge.value("none"),
        ),
      ]),
      @bridge.invoke(v_composer_control.val, [
        @bridge.value("Task purpose"),
        @bridge.value("task-intent"),
        v__t_a_s_k__i_n_t_e_n_t__o_p_t_i_o_n_s.val,
        @bridge.alternative(
          @bridge.get(@bridge.get(v_root, "dataset"), "taskIntent"),
          () => @bridge.value("auto"),
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_settings, "append", [v_summary, v_body]) |> ignore
    @bridge.call(v_root, "prepend", [
      @bridge.invoke(v_composer_control.val, [
        @bridge.value("Model"),
        @bridge.value("model"),
        v_model_options,
        @bridge.alternative(
          @bridge.get(@bridge.get(v_root, "dataset"), "selectedModel"),
          () => @bridge.value(""),
        ),
        @bridge.value(
          @bridge.equal(@bridge.get(v_models.val, "length"), @bridge.value(0)),
        ),
      ]),
      v_settings,
    ])
    |> ignore
    @bridge.invoke(v_update_composer_settings.val, [v_root]) |> ignore
    @bridge.missing
  })
  v_ensure_developer_tools_shell.val = @bridge.value((v_root : @bridge.V) => {
    return @bridge.call(
      @bridge.get(@bridge.environment(bindings, "HTMLElement"), "prototype"),
      "isPrototypeOf",
      [
        @bridge.call(v_root, "querySelector", [
          @bridge.value(".mooncode-developer-tools-body"),
        ]),
      ],
    )
  })
  v_set_status.val = @bridge.value((v_root : @bridge.V, v_message : @bridge.V) => {
    let v_status : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-browser-status\"]"),
    ])
    if @bridge.truth(v_status) {
      @bridge.put(v_status, "textContent", v_message) |> ignore
    }
    @bridge.missing
  })
  v_install_tabs.val = @bridge.value((v_root : @bridge.V) => {
    let v_select : @bridge.V = @bridge.value((v_selected : @bridge.V) => {
      ({
        v_selected_developer_tool.val = v_selected
        v_selected_developer_tool.val
      })
      |> ignore
      for
        item_12222 in @bridge.entries(
          @bridge.call(v_root, "querySelectorAll", [
            @bridge.value("[data-developer-tool-tab]"),
          ]),
        ) {
        let v_candidate : @bridge.V = item_12222
        let v_active : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_candidate, "dataset"), "developerToolTab"),
            v_selected,
          ),
        )
        @bridge.call(@bridge.get(v_candidate, "classList"), "toggle", [
          @bridge.value("active"),
          v_active,
        ])
        |> ignore
        @bridge.call(v_candidate, "setAttribute", [
          @bridge.value("aria-selected"),
          @bridge.invoke(@bridge.environment(bindings, "String"), [v_active]),
        ])
        |> ignore
      }
      for
        item_12492 in @bridge.entries(
          @bridge.call(v_root, "querySelectorAll", [
            @bridge.value("[data-developer-tool-panel]"),
          ]),
        ) {
        let v_panel : @bridge.V = item_12492
        @bridge.call(@bridge.get(v_panel, "classList"), "toggle", [
          @bridge.value("active"),
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_panel, "dataset"), "developerToolPanel"),
              v_selected,
            ),
          ),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_selected, @bridge.value("compare"))),
        ) {
        @bridge.invoke(v_load_compare.val, [v_root]) |> ignore
      }
      @bridge.missing
    })
    @bridge.invoke(v_select, [v_selected_developer_tool.val]) |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(v_root, "dataset"),
              "developerTabsInstalled",
            ),
            @bridge.value("true"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.get(v_root, "dataset"),
      "developerTabsInstalled",
      @bridge.value("true"),
    )
    |> ignore
    @bridge.call(v_root, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        let v_tab : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.environment(bindings, "Element"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_event, "target")],
            ),
          ) {
          @bridge.call(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("[data-developer-tool-tab]"),
          ])
        } else {
          @bridge.null_value
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "HTMLButtonElement"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [v_tab],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.invoke(v_select, [
          @bridge.get(@bridge.get(v_tab, "dataset"), "developerToolTab"),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_install_terminal.val = @bridge.value((v_root : @bridge.V) => {
    let v_form : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-developer-terminal-form]"),
    ])
    let v_input : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-terminal-input\"]"),
    ])
    let v_status : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-terminal-status\"]"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(
                  @bridge.environment(bindings, "HTMLFormElement"),
                  "prototype",
                ),
                "isPrototypeOf",
                [v_form],
              ),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "HTMLInputElement"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [v_input],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        let v_prompt : @bridge.V = @bridge.invoke(
          v_moon_code_command_request.val,
          [@bridge.get(v_input, "value")],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_prompt))) {
          return @bridge.missing
        }
        let v_composer : @bridge.V = @bridge.call(
          @bridge.environment(bindings, "document"),
          "querySelector",
          [@bridge.value("[data-testid=\"mooncode-input\"]")],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "HTMLTextAreaElement"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [v_composer],
                ),
              ),
            ),
          ) {
          if @bridge.truth(v_status) {
            @bridge.put(
              v_status,
              "textContent",
              @bridge.value("MoonCode composer is unavailable"),
            )
            |> ignore
          }
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.call(@bridge.get(v_composer, "value"), "trim", []),
          ) {
          if @bridge.truth(v_status) {
            @bridge.put(
              v_status,
              "textContent",
              @bridge.value(
                "MoonCode already has a draft; finish or clear it before sending this command",
              ),
            )
            |> ignore
          }
          @bridge.call(v_composer, "focus", []) |> ignore
          return @bridge.missing
        }
        @bridge.put(v_composer, "value", v_prompt) |> ignore
        @bridge.call(v_composer, "dispatchEvent", [
          @bridge.construct(@bridge.environment(bindings, "InputEvent"), [
            @bridge.value("input"),
            @bridge.object([
              ("bubbles", @bridge.value(true)),
              ("composed", @bridge.value(true)),
              ("inputType", @bridge.value("insertText")),
              ("data", v_prompt),
            ]),
          ]),
        ])
        |> ignore
        @bridge.put(v_input, "value", @bridge.value("")) |> ignore
        if @bridge.truth(v_status) {
          @bridge.put(
            v_status,
            "textContent",
            @bridge.value("Command request prepared for MoonCode"),
          )
          |> ignore
        }
        @bridge.invoke(@bridge.environment(bindings, "requestAnimationFrame"), [
          @bridge.value(() => {
            let v_send : @bridge.V = @bridge.call(
              @bridge.environment(bindings, "document"),
              "querySelector",
              [@bridge.value("[data-testid=\"mooncode-send\"]")],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.get(
                          @bridge.environment(bindings, "HTMLButtonElement"),
                          "prototype",
                        ),
                        "isPrototypeOf",
                        [v_send],
                      ),
                    ),
                  ),
                  () => @bridge.get(v_send, "disabled"),
                ),
              ) {
              if @bridge.truth(v_status) {
                @bridge.put(
                  v_status,
                  "textContent",
                  @bridge.value(
                    "Command request is in the MoonCode composer; review and send it there",
                  ),
                )
                |> ignore
              }
              @bridge.call(v_composer, "focus", []) |> ignore
              return @bridge.missing
            }
            @bridge.call(v_send, "click", []) |> ignore
            if @bridge.truth(v_status) {
              @bridge.put(
                v_status,
                "textContent",
                @bridge.value("Command request sent through MoonCode"),
              )
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_load_compare.val = @bridge.value((v_root : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_root, "dataset"), "compareInstalled"),
                @bridge.value("true"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_root, "dataset"), "compareLoading"),
                  @bridge.value("true"),
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      @bridge.put(
        @bridge.get(v_root, "dataset"),
        "compareLoading",
        @bridge.value("true"),
      )
      |> ignore
      {
        let outcome = @bridge.attempt_async(() => {
          let group_14982 : @bridge.V = @bridge.resolve(
            @bridge.invoke(
              @bridge.get(bindings, "load:./mooncode-compare-runtime.js"),
              [],
            ),
          )
          let v_install_moon_code_compare : @bridge.V = @bridge.get(
            group_14982, "installMoonCodeCompare",
          )
          @bridge.checked_invoke(v_install_moon_code_compare, [v_root])
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "compareInstalled",
            @bridge.value("true"),
          )
          |> ignore
          None
        })
        @bridge.remove(@bridge.get(v_root, "dataset"), "compareLoading")
        |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_install_compare_from_actions.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_scope : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.environment(bindings, "document")
    })
    for
      item_15250 in @bridge.entries(
        @bridge.call(v_scope, "querySelectorAll", [
          @bridge.value("[data-mooncode-compare-from]"),
        ]),
      ) {
      let v_action : @bridge.V = item_15250
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "HTMLButtonElement"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [v_action],
                ),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(v_action, "dataset"),
                    "compareActionInstalled",
                  ),
                  @bridge.value("true"),
                ),
              )
            },
          ),
        ) {
        continue
      }
      @bridge.put(
        @bridge.get(v_action, "dataset"),
        "compareActionInstalled",
        @bridge.value("true"),
      )
      |> ignore
      @bridge.call(v_action, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.promise(() => {
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.environment(bindings, "document"),
              "querySelector",
              [@bridge.value("[data-runtime=\"mooncode-developer-tools-v1\"]")],
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(
                        @bridge.environment(bindings, "HTMLDetailsElement"),
                        "prototype",
                      ),
                      "isPrototypeOf",
                      [v_root],
                    ),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            ({
              v_developer_tools_open.val = @bridge.value(true)
              v_developer_tools_open.val
            })
            |> ignore
            @bridge.checked_method_if(
              @bridge.get(
                @bridge.environment(bindings, "globalThis"),
                "sessionStorage",
              ),
              "setItem",
              [
                v__d_e_v_e_l_o_p_e_r__t_o_o_l_s__o_p_e_n__k_e_y.val,
                @bridge.value("true"),
              ],
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_load_compare.val, [v_root]),
            )
            |> ignore
            let group_15835 : @bridge.V = @bridge.resolve(
              @bridge.invoke(
                @bridge.get(bindings, "load:./mooncode-compare-runtime.js"),
                [],
              ),
            )
            let v_open_moon_code_compare_from : @bridge.V = @bridge.get(
              group_15835, "openMoonCodeCompareFrom",
            )
            @bridge.checked_invoke(v_open_moon_code_compare_from, [
              v_root, v_action,
            ])
            |> ignore
            @bridge.missing
          })
        }),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_install_browser.val = @bridge.value((v_root : @bridge.V) => {
    let v_panel : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-developer-tool-panel=\"browser\"]"),
    ])
    let v_frame : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-browser-frame\"]"),
    ])
    let v_address : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-browser-address\"]"),
    ])
    let v_form : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-developer-browser-address-form]"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(
                      @bridge.environment(bindings, "HTMLElement"),
                      "prototype",
                    ),
                    "isPrototypeOf",
                    [v_panel],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(
                        @bridge.environment(bindings, "HTMLIFrameElement"),
                        "prototype",
                      ),
                      "isPrototypeOf",
                      [v_frame],
                    ),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(
                      @bridge.environment(bindings, "HTMLInputElement"),
                      "prototype",
                    ),
                    "isPrototypeOf",
                    [v_address],
                  ),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "HTMLFormElement"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [v_form],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_initial : @bridge.V = @bridge.alternative(
      @bridge.invoke(v_normalize_developer_browser_url.val, [
        @bridge.get(@bridge.get(v_root, "dataset"), "initialUrl"),
      ]),
      () => @bridge.value("about:blank"),
    )
    let v_history : @bridge.V = @bridge.list([v_initial])
    let mut v_cursor : @bridge.V = @bridge.value(0)
    let v_update_buttons : @bridge.V = @bridge.value(() => {
      let v_back : @bridge.V = @bridge.call(v_root, "querySelector", [
        @bridge.value("[data-developer-browser-action=\"back\"]"),
      ])
      let v_forward : @bridge.V = @bridge.call(v_root, "querySelector", [
        @bridge.value("[data-developer-browser-action=\"forward\"]"),
      ])
      if @bridge.truth(
          @bridge.call(
            @bridge.get(
              @bridge.environment(bindings, "HTMLButtonElement"),
              "prototype",
            ),
            "isPrototypeOf",
            [v_back],
          ),
        ) {
        @bridge.put(
          v_back,
          "disabled",
          @bridge.value(@bridge.equal(v_cursor, @bridge.value(0))),
        )
        |> ignore
      }
      if @bridge.truth(
          @bridge.call(
            @bridge.get(
              @bridge.environment(bindings, "HTMLButtonElement"),
              "prototype",
            ),
            "isPrototypeOf",
            [v_forward],
          ),
        ) {
        @bridge.put(
          v_forward,
          "disabled",
          @bridge.value(
            @bridge.compare(
              v_cursor,
              @bridge.value(
                @bridge.number(@bridge.get(v_history, "length")) -
                @bridge.number(@bridge.value(1)),
              ),
              ">=",
            ),
          ),
        )
        |> ignore
      }
      let v_target : @bridge.V = @bridge.get(v_history, @bridge.text(v_cursor))
      let v_has_page : @bridge.V = @bridge.invoke(
        @bridge.environment(bindings, "Boolean"),
        [
          @bridge.and_then(v_target, () => {
            @bridge.value(
              !@bridge.equal(v_target, @bridge.value("about:blank")),
            )
          }),
        ],
      )
      for
        item_17114 in @bridge.entries(
          @bridge.list([@bridge.value("reload"), @bridge.value("open-external")]),
        ) {
        let v_name : @bridge.V = item_17114
        let v_control : @bridge.V = @bridge.call(v_root, "querySelector", [
          @bridge.value(
            "[data-developer-browser-action=\"" + @bridge.text(v_name) + "\"]",
          ),
        ])
        if @bridge.truth(v_control) {
          @bridge.put(
            v_control,
            "disabled",
            @bridge.value(!@bridge.truth(v_has_page)),
          )
          |> ignore
        }
      }
      let v_go : @bridge.V = @bridge.call(v_form, "querySelector", [
        @bridge.value("button"),
      ])
      if @bridge.truth(v_go) {
        @bridge.put(
          v_go,
          "disabled",
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_address, "value"), "trim", []),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_normalize_developer_browser_url.val, [
                    @bridge.get(v_address, "value"),
                  ]),
                ),
              )
            },
          ),
        )
        |> ignore
      }
      @bridge.put(
        @bridge.get(v_panel, "dataset"),
        "hasPage",
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_has_page]),
      )
      |> ignore
      let v_picker : @bridge.V = @bridge.call(v_panel, "querySelector", [
        @bridge.value("[data-pick-code-element]"),
      ])
      if @bridge.truth(v_picker) {
        @bridge.put(
          v_picker,
          "disabled",
          @bridge.alternative(@bridge.value(!@bridge.truth(v_has_page)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.environment(bindings, "URL"), [
                    v_target,
                    @bridge.get(
                      @bridge.environment(bindings, "location"),
                      "href",
                    ),
                  ]),
                  "origin",
                ),
                @bridge.get(@bridge.environment(bindings, "location"), "origin"),
              ),
            )
          }),
        )
        |> ignore
      }
      @bridge.missing
    })
    @bridge.call(v_address, "addEventListener", [
      @bridge.value("input"),
      v_update_buttons,
    ])
    |> ignore
    let v_load : @bridge.V = @bridge.value((
      v_target : @bridge.V,
      arg_1 : @bridge.V,
    ) => {
      let group_17738 : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.object([])
      })
      let v_record : @bridge.V = @bridge.defaulted(
        @bridge.get(group_17738, "record"),
        () => @bridge.value(true),
      )
      let v_normalized : @bridge.V = @bridge.invoke(
        v_normalize_developer_browser_url.val,
        [v_target],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_normalized))) {
        @bridge.invoke(v_set_status.val, [
          v_root,
          @bridge.value("Only HTTP and HTTPS preview addresses are supported"),
        ])
        |> ignore
        @bridge.call(v_address, "setAttribute", [
          @bridge.value("aria-invalid"),
          @bridge.value("true"),
        ])
        |> ignore
        return @bridge.value(false)
      }
      @bridge.call(v_address, "removeAttribute", [@bridge.value("aria-invalid")])
      |> ignore
      if @bridge.truth(
          @bridge.and_then(v_record, () => {
            @bridge.value(
              !@bridge.equal(
                v_normalized,
                @bridge.get(v_history, @bridge.text(v_cursor)),
              ),
            )
          }),
        ) {
        @bridge.call(v_history, "splice", [
          @bridge.add(v_cursor, @bridge.value(1)),
        ])
        |> ignore
        @bridge.call(v_history, "push", [v_normalized]) |> ignore
        ({
          v_cursor = @bridge.value(
            @bridge.number(@bridge.get(v_history, "length")) -
            @bridge.number(@bridge.value(1)),
          )
          v_cursor
        })
        |> ignore
      }
      @bridge.put(v_address, "value", v_normalized) |> ignore
      @bridge.put(v_frame, "src", v_normalized) |> ignore
      @bridge.invoke(v_set_status.val, [
        v_root,
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_normalized, @bridge.value("about:blank")),
            ),
          ) {
          @bridge.value("Enter a preview address")
        } else {
          @bridge.value("Loading isolated preview")
        },
      ])
      |> ignore
      @bridge.invoke(v_update_buttons, []) |> ignore
      return @bridge.value(true)
    })
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.invoke(v_load, [@bridge.get(v_address, "value")]) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_root, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        let v_action : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.environment(bindings, "Element"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_event, "target")],
            ),
          ) {
          @bridge.call(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("[data-developer-browser-action]"),
          ])
        } else {
          @bridge.null_value
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "HTMLButtonElement"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [v_action],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let checked_18746 = @bridge.get(
          @bridge.get(v_action, "dataset"),
          "developerBrowserAction",
        )
        if @bridge.equal(checked_18746, @bridge.value("back")) {
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_cursor, @bridge.value(0), ">")),
            ) {
            ({
              v_cursor = @bridge.value(
                @bridge.number(v_cursor) - @bridge.number(@bridge.value(1)),
              )
              v_cursor
            })
            |> ignore
            @bridge.invoke(v_load, [
              @bridge.get(v_history, @bridge.text(v_cursor)),
              @bridge.object([("record", @bridge.value(false))]),
            ])
            |> ignore
          }
        } else if @bridge.equal(checked_18746, @bridge.value("forward")) {
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_cursor,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_history, "length")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  "<",
                ),
              ),
            ) {
            ({
              v_cursor = @bridge.add(v_cursor, @bridge.value(1))
              v_cursor
            })
            |> ignore
            @bridge.invoke(v_load, [
              @bridge.get(v_history, @bridge.text(v_cursor)),
              @bridge.object([("record", @bridge.value(false))]),
            ])
            |> ignore
          }
        } else if @bridge.equal(checked_18746, @bridge.value("reload")) {
          @bridge.put(
            v_frame,
            "src",
            @bridge.get(v_history, @bridge.text(v_cursor)),
          )
          |> ignore
          @bridge.invoke(v_set_status.val, [
            v_root,
            @bridge.value("Reloading isolated preview"),
          ])
          |> ignore
        } else if @bridge.equal(checked_18746, @bridge.value("open-external")) {
          let v_target : @bridge.V = @bridge.get(
            v_history,
            @bridge.text(v_cursor),
          )
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_target)), () => {
                @bridge.value(
                  @bridge.equal(v_target, @bridge.value("about:blank")),
                )
              }),
            ) {
            @bridge.invoke(v_set_status.val, [
              v_root,
              @bridge.value("Enter a valid HTTP or HTTPS address first"),
            ])
            |> ignore
          }
          @bridge.method_if(
            @bridge.environment(bindings, "globalThis"),
            "open",
            [
              v_target,
              @bridge.value("_blank"),
              @bridge.value("noopener,noreferrer"),
            ],
          )
          |> ignore
          @bridge.invoke(v_set_status.val, [
            v_root,
            @bridge.value("Opened current address externally"),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_frame, "addEventListener", [
      @bridge.value("load"),
      @bridge.value(() => {
        @bridge.invoke(v_set_status.val, [
          v_root,
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_frame, "src"),
                  @bridge.value("about:blank"),
                ),
              ),
            ) {
            @bridge.value("Enter a preview address")
          } else {
            @bridge.value("Ready · isolated preview")
          },
        ])
        |> ignore
        @bridge.invoke(v_update_buttons, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_frame, "addEventListener", [
      @bridge.value("error"),
      @bridge.value(() => {
        @bridge.invoke(v_set_status.val, [
          v_root,
          @bridge.value(
            "Preview could not be loaded. Check the address and retry.",
          ),
        ])
      }),
    ])
    |> ignore
    @bridge.put(
      v_address,
      "value",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_initial, @bridge.value("about:blank"))),
        ) {
        @bridge.value("")
      } else {
        v_initial
      },
    )
    |> ignore
    @bridge.invoke(v_update_buttons, []) |> ignore
    @bridge.missing
  })
  v_install_root.val = @bridge.value((v_root : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_root],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.list([
            @bridge.value("terminal"),
            @bridge.value("browser"),
            @bridge.value("compare"),
          ]),
          "includes",
          [@bridge.get(@bridge.get(v_root, "dataset"), "preferredTool")],
        ),
      ) {
      ({
        v_selected_developer_tool.val = @bridge.get(
          @bridge.get(v_root, "dataset"),
          "preferredTool",
        )
        v_selected_developer_tool.val
      })
      |> ignore
    }
    let v_shell_ready : @bridge.V = @bridge.invoke(
      v_ensure_developer_tools_shell.val,
      [v_root],
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_shell_ready)), () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(v_root, "dataset"),
                "developerToolsInstalled",
              ),
              @bridge.value("true"),
            ),
          )
        }),
      ) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.get(v_root, "dataset"),
      "developerToolsInstalled",
      @bridge.value("true"),
    )
    |> ignore
    @bridge.remove(@bridge.get(v_root, "dataset"), "compareInstalled") |> ignore
    @bridge.remove(@bridge.get(v_root, "dataset"), "compareLoading") |> ignore
    @bridge.call(
      @bridge.invoke(
        @bridge.get(bindings, "load:./mooncode-terminal-evidence-runtime.js"),
        [],
      ),
      "then",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_20499 : @bridge.V = arg_0
          let v_project_command_evidence : @bridge.V = @bridge.get(
            group_20499, "projectCommandEvidence",
          )
          @bridge.invoke(v_project_command_evidence, [v_root]) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.invoke(v_install_tabs.val, [v_root]) |> ignore
    @bridge.invoke(v_install_terminal.val, [v_root]) |> ignore
    @bridge.call(
      @bridge.invoke(
        @bridge.get(bindings, "load:./mooncode-terminal-runtime.js"),
        [],
      ),
      "then",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_20663 : @bridge.V = arg_0
          let v_install_moon_code_terminal : @bridge.V = @bridge.get(
            group_20663, "installMoonCodeTerminal",
          )
          @bridge.invoke(v_install_moon_code_terminal, [v_root]) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.invoke(v_install_browser.val, [v_root]) |> ignore
    @bridge.call(
      @bridge.invoke(
        @bridge.get(bindings, "load:./mooncode-browser-evidence-runtime.js"),
        [],
      ),
      "then",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_20816 : @bridge.V = arg_0
          let v_install_moon_code_browser_evidence : @bridge.V = @bridge.get(
            group_20816, "installMoonCodeBrowserEvidence",
          )
          @bridge.invoke(v_install_moon_code_browser_evidence, [v_root])
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    ({
      v_developer_tools_open.val = @bridge.alternative(
        @bridge.alternative(v_developer_tools_open.val, () => {
          @bridge.get(v_root, "open")
        }),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.method_if(
                @bridge.get(
                  @bridge.environment(bindings, "globalThis"),
                  "sessionStorage",
                ),
                "getItem",
                [v__d_e_v_e_l_o_p_e_r__t_o_o_l_s__o_p_e_n__k_e_y.val],
              ),
              @bridge.value("true"),
            ),
          )
        },
      )
      v_developer_tools_open.val
    })
    |> ignore
    @bridge.put(v_root, "open", v_developer_tools_open.val) |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(
              @bridge.get(v_root, "dataset"),
              "developerToggleInstalled",
            ),
            @bridge.value("true"),
          ),
        ),
      ) {
      @bridge.put(
        @bridge.get(v_root, "dataset"),
        "developerToggleInstalled",
        @bridge.value("true"),
      )
      |> ignore
      @bridge.call(v_root, "addEventListener", [
        @bridge.value("toggle"),
        @bridge.value(() => {
          ({
            v_developer_tools_open.val = @bridge.get(v_root, "open")
            v_developer_tools_open.val
          })
          |> ignore
          @bridge.method_if(
            @bridge.get(
              @bridge.environment(bindings, "globalThis"),
              "sessionStorage",
            ),
            "setItem",
            [
              v__d_e_v_e_l_o_p_e_r__t_o_o_l_s__o_p_e_n__k_e_y.val,
              @bridge.invoke(@bridge.environment(bindings, "String"), [
                @bridge.get(v_root, "open"),
              ]),
            ],
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_install_moon_code_developer_tools.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_scope : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.environment(bindings, "document")
    })
    @bridge.invoke(v_enhance_tool_transcript.val, [v_scope]) |> ignore
    @bridge.invoke(v_install_compare_from_actions.val, [v_scope]) |> ignore
    for
      item_21490 in @bridge.entries(
        @bridge.call(v_scope, "querySelectorAll", [
          @bridge.value("[data-runtime=\"mooncode-composer-controls-v1\"]"),
        ]),
      ) {
      let v_root : @bridge.V = item_21490
      @bridge.invoke(v_install_composer_controls.val, [v_root]) |> ignore
    }
    for
      item_21625 in @bridge.entries(
        @bridge.call(v_scope, "querySelectorAll", [
          @bridge.value("[data-runtime=\"mooncode-developer-tools-v1\"]"),
        ]),
      ) {
      let v_root : @bridge.V = item_21625
      @bridge.invoke(v_install_root.val, [v_root]) |> ignore
    }
    @bridge.missing
  })
  v__h_t_t_p__p_r_o_t_o_c_o_l_s.val = @bridge.construct(
    @bridge.environment(bindings, "Set"),
    [@bridge.list([@bridge.value("http:"), @bridge.value("https:")])],
  )
  v__o_p_e_n__t_o_o_l__s_t_a_t_e_s.val = @bridge.construct(
    @bridge.environment(bindings, "Set"),
    [
      @bridge.list([
        @bridge.value("running"),
        @bridge.value("queued"),
        @bridge.value("pending"),
        @bridge.value("failed"),
        @bridge.value("cancelled"),
        @bridge.value("rejected"),
        @bridge.value("reverted"),
        @bridge.value("stale"),
      ]),
    ],
  )
  v__r_e_a_s_o_n_i_n_g__o_p_t_i_o_n_s.val = @bridge.list([
    @bridge.list([
      @bridge.value("none"),
      @bridge.value("Auto"),
      @bridge.value("code.reasoning_auto"),
    ]),
    @bridge.list([
      @bridge.value("minimal"),
      @bridge.value("Minimal"),
      @bridge.value("code.reasoning_minimal"),
    ]),
    @bridge.list([
      @bridge.value("low"),
      @bridge.value("Low"),
      @bridge.value("code.reasoning_low"),
    ]),
    @bridge.list([
      @bridge.value("medium"),
      @bridge.value("Medium"),
      @bridge.value("code.reasoning_medium"),
    ]),
    @bridge.list([
      @bridge.value("high"),
      @bridge.value("High"),
      @bridge.value("code.reasoning_high"),
    ]),
    @bridge.list([
      @bridge.value("xhigh"),
      @bridge.value("Extra high"),
      @bridge.value("code.reasoning_xhigh"),
    ]),
  ])
  v__t_a_s_k__i_n_t_e_n_t__o_p_t_i_o_n_s.val = @bridge.list([
    @bridge.list([
      @bridge.value("auto"),
      @bridge.value("Auto"),
      @bridge.value("code.task_auto"),
    ]),
    @bridge.list([
      @bridge.value("read_only"),
      @bridge.value("Review only"),
      @bridge.value("code.task_read_only"),
    ]),
    @bridge.list([
      @bridge.value("workspace_change"),
      @bridge.value("Make changes"),
      @bridge.value("code.task_workspace_change"),
    ]),
  ])
  v_developer_tools_open.val = @bridge.value(false)
  v_selected_developer_tool.val = @bridge.value("terminal")
  v__d_e_v_e_l_o_p_e_r__t_o_o_l_s__o_p_e_n__k_e_y.val = @bridge.value(
    "moondesk.mooncode.developerToolsOpen",
  )
  if !@bridge.truth(@bridge.get(bindings, "defer_start")) &&
    @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.environment(bindings, "document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    @bridge.invoke(v_install_moon_code_developer_tools.val, []) |> ignore
    @bridge.call(
      @bridge.construct(@bridge.environment(bindings, "MutationObserver"), [
        @bridge.value(() => {
          @bridge.invoke(v_install_moon_code_developer_tools.val, [])
        }),
      ]),
      "observe",
      [
        @bridge.get(
          @bridge.environment(bindings, "document"),
          "documentElement",
        ),
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("subtree", @bridge.value(true)),
          ("attributes", @bridge.value(true)),
          (
            "attributeFilter",
            @bridge.list([
              @bridge.value("data-models"),
              @bridge.value("data-selected-model"),
              @bridge.value("data-task-intent"),
              @bridge.value("data-reasoning"),
            ]),
          ),
        ]),
      ],
    )
    |> ignore
  }
  // Return instance-local diagnostics only to an explicitly supplied observer.
  let observer = @bridge.get(bindings, "observe")
  if @bridge.present(observer) {
    @bridge.invoke(observer, [
      @bridge.object([("installBrowser", v_install_browser.val)]),
    ])
    |> ignore
  }

  @bridge.object([
    ("normalizeDeveloperBrowserUrl", v_normalize_developer_browser_url.val),
    ("moonCodeCommandRequest", v_moon_code_command_request.val),
    ("moonCodeToolStateOpens", v_moon_code_tool_state_opens.val),
    ("composerSettingsSummary", v_composer_settings_summary.val),
    ("installComposerControls", v_install_composer_controls.val),
    ("installMoonCodeDeveloperTools", v_install_moon_code_developer_tools.val),
  ])
}
