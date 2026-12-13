///|
/// ui/rabbita-desk/wiki-research-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_field_labels : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_zh : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wording : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__s_t_o_r_a_g_e__k_e_y : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__s_t_a_g_e_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__e_m_p_t_y__c_a_n_v_a_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__e_x_a_m_p_l_e__c_a_n_v_a_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_write_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_el : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_esc : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clip : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stage_completeness : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_svg_stage1 : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_svg_stage2 : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_svg_stage3 : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_svg_stage4 : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_svg_stage5 : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_svg_stage6 : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__s_t_a_g_e__s_v_g_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_adversarial_critic_prompt : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_clean_markdown : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_stage_fields : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_research_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  v_read_canvas.val = @bridge.value((v_workspace_id : @bridge.V) => {
    match
      @bridge.attempt(() => {
        let v_all : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
          @bridge.alternative(
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "getItem",
              [v__s_t_o_r_a_g_e__k_e_y.val],
            ),
            () => @bridge.value("{}"),
          ),
        ])
        return Some(
          {
            let object_3342 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_3342,
              v__e_m_p_t_y__c_a_n_v_a_s.val,
            ])
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_3342,
              @bridge.alternative(
                @bridge.get(v_all, @bridge.text(v_workspace_id)),
                () => @bridge.object([]),
              ),
            ])
            |> ignore
            object_3342
          },
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) =>
        return {
          let object_3414 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3414,
            v__e_m_p_t_y__c_a_n_v_a_s.val,
          ])
          |> ignore
          object_3414
        }
    }
    @bridge.missing
  })
  v_write_canvas.val = @bridge.value((
    v_workspace_id : @bridge.V,
    v_patch : @bridge.V,
  ) => {
    match
      @bridge.attempt(() => {
        let v_all : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
          @bridge.alternative(
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "getItem",
              [v__s_t_o_r_a_g_e__k_e_y.val],
            ),
            () => @bridge.value("{}"),
          ),
        ])
        let v_next : @bridge.V = {
          let object_3591 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3591,
            v__e_m_p_t_y__c_a_n_v_a_s.val,
          ])
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3591,
            @bridge.alternative(
              @bridge.get(v_all, @bridge.text(v_workspace_id)),
              () => @bridge.object([]),
            ),
          ])
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3591, v_patch,
          ])
          |> ignore
          object_3591
        }
        @bridge.put(v_all, @bridge.text(v_workspace_id), v_next) |> ignore
        @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "localStorage"),
          "setItem",
          [
            v__s_t_o_r_a_g_e__k_e_y.val,
            @bridge.call(@bridge.global("JSON"), "stringify", [v_all]),
          ],
        )
        |> ignore
        return Some(v_next)
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) =>
        return {
          let object_3788 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3788,
            v__e_m_p_t_y__c_a_n_v_a_s.val,
          ])
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3788, v_patch,
          ])
          |> ignore
          object_3788
        }
    }
    @bridge.missing
  })
  v_el.val = @bridge.value((
    v_tag : @bridge.V,
    v_class_name : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_text : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_node : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(v_class_name) {
      @bridge.put(v_node, "className", v_class_name) |> ignore
    }
    if @bridge.truth(v_text) {
      @bridge.put(v_node, "textContent", v_text) |> ignore
    }
    return v_node
  })
  v_esc.val = @bridge.value((v_text : @bridge.V, arg_1 : @bridge.V) => {
    let v_fallback : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("（待填写）")
    })
    let v_s : @bridge.V = @bridge.alternative(
      @bridge.call(
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(v_text, () => @bridge.value("")),
        ]),
        "trim",
        [],
      ),
      () => v_fallback,
    )
    return @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.call(v_s, "replace", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("&"),
              @bridge.value("g"),
            ]),
            @bridge.value("&amp;"),
          ]),
          "replace",
          [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("<"),
              @bridge.value("g"),
            ]),
            @bridge.value("&lt;"),
          ],
        ),
        "replace",
        [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(">"),
            @bridge.value("g"),
          ]),
          @bridge.value("&gt;"),
        ],
      ),
      "replace",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\""),
          @bridge.value("g"),
        ]),
        @bridge.value("&quot;"),
      ],
    )
  })
  v_clip.val = @bridge.value((
    v_text : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_max : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(18))
    let v_fallback : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("待填写")
    })
    let v_s : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(v_text, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_s))) {
      return v_fallback
    }
    return if @bridge.truth(
        @bridge.value(@bridge.compare(@bridge.get(v_s, "length"), v_max, ">")),
      ) {
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.call(v_s, "slice", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_max) - @bridge.number(@bridge.value(1)),
            ),
          ]),
        ) +
        "…",
      )
    } else {
      v_s
    }
  })
  v_stage_completeness.val = @bridge.value((v_state : @bridge.V) => {
    let v_filled : @bridge.V = @bridge.value((v_v : @bridge.V) => {
      @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.call(
          @bridge.invoke(@bridge.global("String"), [
            @bridge.alternative(v_v, () => @bridge.value("")),
          ]),
          "trim",
          [],
        ),
      ])
    })
    let v_map : @bridge.V = @bridge.object([
      (
        "1",
        @bridge.object([
          (
            "done",
            @bridge.and_then(
              @bridge.invoke(v_filled, [@bridge.get(v_state, "expected")]),
              () => @bridge.invoke(v_filled, [@bridge.get(v_state, "reality")]),
            ),
          ),
          (
            "missing",
            @bridge.call(
              @bridge.list([
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [
                        @bridge.get(v_state, "expected"),
                      ]),
                    ),
                  ),
                  () => @bridge.value("常识预期"),
                ),
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [@bridge.get(v_state, "reality")]),
                    ),
                  ),
                  () => @bridge.value("反常现实"),
                ),
              ]),
              "filter",
              [@bridge.global("Boolean")],
            ),
          ),
        ]),
      ),
      (
        "2",
        @bridge.object([
          (
            "done",
            @bridge.and_then(
              @bridge.invoke(v_filled, [@bridge.get(v_state, "coreUnit")]),
              () => {
                @bridge.invoke(v_filled, [@bridge.get(v_state, "outOfScope")])
              },
            ),
          ),
          (
            "missing",
            @bridge.call(
              @bridge.list([
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [
                        @bridge.get(v_state, "coreUnit"),
                      ]),
                    ),
                  ),
                  () => @bridge.value("核心分析单位"),
                ),
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [
                        @bridge.get(v_state, "outOfScope"),
                      ]),
                    ),
                  ),
                  () => @bridge.value("显式排除项"),
                ),
              ]),
              "filter",
              [@bridge.global("Boolean")],
            ),
          ),
        ]),
      ),
      (
        "3",
        @bridge.object([
          (
            "done",
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.invoke(v_filled, [@bridge.get(v_state, "driverX")]),
                  () => {
                    @bridge.invoke(v_filled, [
                      @bridge.get(v_state, "mechanismM"),
                    ])
                  },
                ),
                () => {
                  @bridge.invoke(v_filled, [@bridge.get(v_state, "outcomeY")])
                },
              ),
              () => @bridge.invoke(v_filled, [@bridge.get(v_state, "rival1")]),
            ),
          ),
          (
            "missing",
            @bridge.call(
              @bridge.list([
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [@bridge.get(v_state, "driverX")]),
                    ),
                  ),
                  () => @bridge.value("驱动 X"),
                ),
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [
                        @bridge.get(v_state, "mechanismM"),
                      ]),
                    ),
                  ),
                  () => @bridge.value("机制 M"),
                ),
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [
                        @bridge.get(v_state, "outcomeY"),
                      ]),
                    ),
                  ),
                  () => @bridge.value("结果 Y"),
                ),
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [@bridge.get(v_state, "rival1")]),
                    ),
                  ),
                  () => @bridge.value("竞争性解释"),
                ),
              ]),
              "filter",
              [@bridge.global("Boolean")],
            ),
          ),
        ]),
      ),
      (
        "4",
        @bridge.object([
          (
            "done",
            @bridge.and_then(
              @bridge.and_then(
                @bridge.invoke(v_filled, [@bridge.get(v_state, "xSource")]),
                () => {
                  @bridge.invoke(v_filled, [@bridge.get(v_state, "separation")])
                },
              ),
              () => @bridge.invoke(v_filled, [@bridge.get(v_state, "ySource")]),
            ),
          ),
          (
            "missing",
            @bridge.call(
              @bridge.list([
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [@bridge.get(v_state, "xSource")]),
                    ),
                  ),
                  () => @bridge.value("X 数据源"),
                ),
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [
                        @bridge.get(v_state, "separation"),
                      ]),
                    ),
                  ),
                  () => @bridge.value("隔离屏障"),
                ),
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [@bridge.get(v_state, "ySource")]),
                    ),
                  ),
                  () => @bridge.value("Y 数据源"),
                ),
              ]),
              "filter",
              [@bridge.global("Boolean")],
            ),
          ),
        ]),
      ),
      (
        "5",
        @bridge.object([
          (
            "done",
            @bridge.and_then(
              @bridge.and_then(
                @bridge.invoke(v_filled, [@bridge.get(v_state, "claim")]),
                () => {
                  @bridge.invoke(v_filled, [@bridge.get(v_state, "falsifier")])
                },
              ),
              () => {
                @bridge.invoke(v_filled, [@bridge.get(v_state, "feasibility")])
              },
            ),
          ),
          (
            "missing",
            @bridge.call(
              @bridge.list([
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [@bridge.get(v_state, "claim")]),
                    ),
                  ),
                  () => @bridge.value("核心主张"),
                ),
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [
                        @bridge.get(v_state, "falsifier"),
                      ]),
                    ),
                  ),
                  () => @bridge.value("显式证伪条件"),
                ),
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [
                        @bridge.get(v_state, "feasibility"),
                      ]),
                    ),
                  ),
                  () => @bridge.value("数据可行性"),
                ),
              ]),
              "filter",
              [@bridge.global("Boolean")],
            ),
          ),
        ]),
      ),
      (
        "6",
        @bridge.object([
          (
            "done",
            @bridge.and_then(
              @bridge.invoke(v_filled, [@bridge.get(v_state, "holdsWhen")]),
              () => {
                @bridge.invoke(v_filled, [@bridge.get(v_state, "failsWhen")])
              },
            ),
          ),
          (
            "missing",
            @bridge.call(
              @bridge.list([
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [
                        @bridge.get(v_state, "holdsWhen"),
                      ]),
                    ),
                  ),
                  () => @bridge.value("有效区间"),
                ),
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_filled, [
                        @bridge.get(v_state, "failsWhen"),
                      ]),
                    ),
                  ),
                  () => @bridge.value("失效边界"),
                ),
              ]),
              "filter",
              [@bridge.global("Boolean")],
            ),
          ),
        ]),
      ),
    ])
    let v_done_count : @bridge.V = @bridge.get(
      @bridge.call(
        @bridge.call(@bridge.global("Object"), "values", [v_map]),
        "filter",
        [@bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "done"))],
      ),
      "length",
    )
    return @bridge.object([("map", v_map), ("doneCount", v_done_count)])
  })
  // --- Live SVG Renderers (100% driven by user's own text) ---
  v_svg_stage1.val = @bridge.value((v_state : @bridge.V) => {
    let v_exp : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "expected"),
        @bridge.value(22),
        @bridge.invoke(v_wording.val, [
          @bridge.value("未填：常识/基线预期"),
          @bridge.value("Baseline"),
        ]),
      ]),
    ])
    let v_real : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "reality"),
        @bridge.value(22),
        @bridge.invoke(v_wording.val, [
          @bridge.value("未填：反常现实"),
          @bridge.value("Observed"),
        ]),
      ]),
    ])
    let v_gap : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "gapLabel"),
        @bridge.value(14),
        @bridge.invoke(v_wording.val, [
          @bridge.value("核心张力 Δ"),
          @bridge.value("Gap Δ"),
        ]),
      ]),
    ])
    let v_has_both : @bridge.V = @bridge.invoke(@bridge.global("Boolean"), [
      @bridge.and_then(
        @bridge.call(@bridge.get(v_state, "expected"), "trim", []),
        () => @bridge.call(@bridge.get(v_state, "reality"), "trim", []),
      ),
    ])
    return @bridge.value(
      "\n    <svg viewBox=\"0 0 460 175\" style=\"width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;\">\n      <line x1=\"42\" y1=\"145\" x2=\"435\" y2=\"145\" stroke=\"#9E988E\" />\n      <line x1=\"42\" y1=\"20\" x2=\"42\" y2=\"145\" stroke=\"#9E988E\" />\n      <path d=\"M 48 135 L 405 34\" fill=\"none\" stroke=\"#8C9991\" stroke-width=\"2\" stroke-dasharray=\"5 4\" />\n      <path d=\"M 48 135 Q 195 48 270 84 T 405 132\" fill=\"none\" stroke=\"" +
      @bridge.text(
        if @bridge.truth(v_has_both) {
          @bridge.value("#365A50")
        } else {
          @bridge.value("#C9C2B6")
        },
      ) +
      "\" stroke-width=\"2.6\" />\n      <line x1=\"355\" y1=\"48\" x2=\"355\" y2=\"122\" stroke=\"#B84A39\" stroke-width=\"2\" />\n      <circle cx=\"355\" cy=\"48\" r=\"4\" fill=\"#8C9991\" />\n      <circle cx=\"355\" cy=\"122\" r=\"4.5\" fill=\"#365A50\" />\n      <text x=\"54\" y=\"34\" font-size=\"10.5\" fill=\"#5D5952\">-- " +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("预期："),
          @bridge.value("Expected · "),
        ]),
      ) +
      "" +
      @bridge.text(v_exp) +
      "</text>\n      <text x=\"54\" y=\"50\" font-size=\"10.5\" font-weight=\"600\" fill=\"" +
      @bridge.text(
        if @bridge.truth(v_has_both) {
          @bridge.value("#365A50")
        } else {
          @bridge.value("#8C867C")
        },
      ) +
      "\">― " +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("现实："),
          @bridge.value("Observed · "),
        ]),
      ) +
      "" +
      @bridge.text(v_real) +
      "</text>\n      <rect x=\"275\" y=\"74\" width=\"146\" height=\"22\" rx=\"4\" fill=\"#FDECE8\" stroke=\"#B84A39\" stroke-width=\"1\" />\n      <text x=\"348\" y=\"89\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#B84A39\">" +
      @bridge.text(v_gap) +
      "</text>\n      <text x=\"240\" y=\"164\" text-anchor=\"middle\" font-size=\"10\" fill=\"#7A766E\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("投入 / 规模 / 进程 →"),
          @bridge.value("Input / scale →"),
        ]),
      ) +
      "</text>\n    </svg>\n  ",
    )
  })
  v_svg_stage2.val = @bridge.value((v_state : @bridge.V) => {
    let v_core : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "coreUnit"),
        @bridge.value(18),
        @bridge.invoke(v_wording.val, [
          @bridge.value("核心分析单位？"),
          @bridge.value("Unit"),
        ]),
      ]),
    ])
    let v_ctx : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "contextBound"),
        @bridge.value(24),
        @bridge.invoke(v_wording.val, [
          @bridge.value("情境样本边界？"),
          @bridge.value("Context"),
        ]),
      ]),
    ])
    let v_out : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "outOfScope"),
        @bridge.value(26),
        @bridge.invoke(v_wording.val, [
          @bridge.value("明确不研究什么（排除项）？"),
          @bridge.value("Excluded cases"),
        ]),
      ]),
    ])
    let v_out_ok : @bridge.V = @bridge.invoke(@bridge.global("Boolean"), [
      @bridge.call(@bridge.get(v_state, "outOfScope"), "trim", []),
    ])
    return @bridge.value(
      "\n    <svg viewBox=\"0 0 460 180\" style=\"width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;\">\n      <ellipse cx=\"230\" cy=\"92\" rx=\"205\" ry=\"78\" fill=\"" +
      @bridge.text(
        if @bridge.truth(v_out_ok) {
          @bridge.value("#FDECE8")
        } else {
          @bridge.value("#F5F2EB")
        },
      ) +
      "\" stroke=\"" +
      @bridge.text(
        if @bridge.truth(v_out_ok) {
          @bridge.value("#B84A39")
        } else {
          @bridge.value("#C9C2B6")
        },
      ) +
      "\" stroke-width=\"1.6\" stroke-dasharray=\"5 4\" />\n      <text x=\"230\" y=\"31\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"" +
      @bridge.text(
        if @bridge.truth(v_out_ok) {
          @bridge.value("#B84A39")
        } else {
          @bridge.value("#8C867C")
        },
      ) +
      "\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("排除："),
          @bridge.value("Excluded · "),
        ]),
      ) +
      "" +
      @bridge.text(v_out) +
      "</text>\n      <ellipse cx=\"230\" cy=\"100\" rx=\"146\" ry=\"54\" fill=\"#F4F0E7\" stroke=\"#8C9991\" stroke-width=\"1.6\" />\n      <text x=\"230\" y=\"64\" text-anchor=\"middle\" font-size=\"10\" fill=\"#42544D\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("情境："),
          @bridge.value("Context · "),
        ]),
      ) +
      "" +
      @bridge.text(v_ctx) +
      "</text>\n      <ellipse cx=\"230\" cy=\"110\" rx=\"90\" ry=\"32\" fill=\"#E7F0EC\" stroke=\"#365A50\" stroke-width=\"2\" />\n      <text x=\"230\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#252925\">" +
      @bridge.text(v_core) +
      "</text>\n    </svg>\n  ",
    )
  })
  v_svg_stage3.val = @bridge.value((v_state : @bridge.V) => {
    let v_x : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "driverX"),
        @bridge.value(12),
        @bridge.invoke(v_wording.val, [
          @bridge.value("驱动 X？"),
          @bridge.value("Driver X"),
        ]),
      ]),
    ])
    let v_m : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "mechanismM"),
        @bridge.value(12),
        @bridge.invoke(v_wording.val, [
          @bridge.value("机制 M？"),
          @bridge.value("Mechanism M"),
        ]),
      ]),
    ])
    let v_y : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "outcomeY"),
        @bridge.value(12),
        @bridge.invoke(v_wording.val, [
          @bridge.value("结果 Y？"),
          @bridge.value("Outcome Y"),
        ]),
      ]),
    ])
    let v_r1 : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "rival1"),
        @bridge.value(18),
        @bridge.invoke(v_wording.val, [
          @bridge.value("未写竞争性解释！"),
          @bridge.value("Alternative?"),
        ]),
      ]),
    ])
    let v_r2 : @bridge.V = if @bridge.truth(
        @bridge.call(@bridge.get(v_state, "rival2"), "trim", []),
      ) {
      @bridge.invoke(v_esc.val, [
        @bridge.invoke(v_clip.val, [
          @bridge.get(v_state, "rival2"),
          @bridge.value(18),
        ]),
      ])
    } else {
      @bridge.value("")
    }
    let v_has_rival : @bridge.V = @bridge.invoke(@bridge.global("Boolean"), [
      @bridge.call(@bridge.get(v_state, "rival1"), "trim", []),
    ])
    return @bridge.value(
      "\n    <svg viewBox=\"0 0 460 180\" style=\"width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;\">\n      <defs>\n        <marker id=\"mc-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n          <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#365A50\" />\n        </marker>\n        <marker id=\"mc-arr-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n          <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#B84A39\" />\n        </marker>\n      </defs>\n      <line x1=\"126\" y1=\"54\" x2=\"174\" y2=\"54\" stroke=\"#365A50\" stroke-width=\"2\" marker-end=\"url(#mc-arr)\" />\n      <line x1=\"286\" y1=\"54\" x2=\"334\" y2=\"54\" stroke=\"#365A50\" stroke-width=\"2\" marker-end=\"url(#mc-arr)\" />\n      <line x1=\"230\" y1=\"122\" x2=\"352\" y2=\"80\" stroke=\"#B84A39\" stroke-width=\"1.8\" stroke-dasharray=\"4 3\" marker-end=\"url(#mc-arr-r)\" />\n\n      <rect x=\"16\" y=\"30\" width=\"110\" height=\"48\" rx=\"8\" fill=\"#EFECE4\" stroke=\"#365A50\" stroke-width=\"1.5\" />\n      <text x=\"71\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5D5952\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("驱动 X"),
          @bridge.value("Driver X"),
        ]),
      ) +
      "</text>\n      <text x=\"71\" y=\"66\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#252925\">" +
      @bridge.text(v_x) +
      "</text>\n\n      <rect x=\"176\" y=\"30\" width=\"110\" height=\"48\" rx=\"8\" fill=\"#E7F0EC\" stroke=\"#365A50\" stroke-width=\"1.8\" />\n      <text x=\"231\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#365A50\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("核心机制 M"),
          @bridge.value("Mechanism M"),
        ]),
      ) +
      "</text>\n      <text x=\"231\" y=\"66\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#252925\">" +
      @bridge.text(v_m) +
      "</text>\n\n      <rect x=\"336\" y=\"30\" width=\"110\" height=\"48\" rx=\"8\" fill=\"#EFECE4\" stroke=\"#365A50\" stroke-width=\"1.8\" />\n      <text x=\"391\" y=\"50\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5D5952\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("结果 Y"),
          @bridge.value("Outcome Y"),
        ]),
      ) +
      "</text>\n      <text x=\"391\" y=\"66\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#252925\">" +
      @bridge.text(v_y) +
      "</text>\n\n      <rect x=\"92\" y=\"116\" width=\"210\" height=\"" +
      @bridge.text(
        if @bridge.truth(v_r2) {
          @bridge.value("50")
        } else {
          @bridge.value("38")
        },
      ) +
      "\" rx=\"8\" fill=\"" +
      @bridge.text(
        if @bridge.truth(v_has_rival) {
          @bridge.value("#FDECE8")
        } else {
          @bridge.value("#FAF7F0")
        },
      ) +
      "\" stroke=\"#B84A39\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\" />\n      <text x=\"197\" y=\"135\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#B84A39\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("竞争性解释："),
          @bridge.value("Alternative · "),
        ]),
      ) +
      "" +
      @bridge.text(v_r1) +
      "</text>\n      " +
      @bridge.text(
        if @bridge.truth(v_r2) {
          @bridge.value(
            "<text x=\"197\" y=\"153\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#7F1D1D\">+ " +
            @bridge.text(v_r2) +
            "</text>",
          )
        } else {
          @bridge.value("")
        },
      ) +
      "\n    </svg>\n  ",
    )
  })
  v_svg_stage4.val = @bridge.value((v_state : @bridge.V) => {
    let v_xs : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "xSource"),
        @bridge.value(16),
        @bridge.invoke(v_wording.val, [
          @bridge.value("未填 X 来源"),
          @bridge.value("Source X"),
        ]),
      ]),
    ])
    let v_sep : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "separation"),
        @bridge.value(16),
        @bridge.invoke(v_wording.val, [
          @bridge.value("未填隔离方式！"),
          @bridge.value("Separation"),
        ]),
      ]),
    ])
    let v_ys : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "ySource"),
        @bridge.value(16),
        @bridge.invoke(v_wording.val, [
          @bridge.value("未填 Y 来源"),
          @bridge.value("Source Y"),
        ]),
      ]),
    ])
    let v_same_source_risk : @bridge.V = @bridge.and_then(
      @bridge.and_then(
        @bridge.call(@bridge.get(v_state, "xSource"), "trim", []),
        () => @bridge.call(@bridge.get(v_state, "ySource"), "trim", []),
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.call(
              @bridge.call(@bridge.get(v_state, "xSource"), "trim", []),
              "toLowerCase",
              [],
            ),
            @bridge.call(
              @bridge.call(@bridge.get(v_state, "ySource"), "trim", []),
              "toLowerCase",
              [],
            ),
          ),
        )
      },
    )
    let v_ok : @bridge.V = @bridge.and_then(
      @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.call(@bridge.get(v_state, "separation"), "trim", []),
      ]),
      () => @bridge.value(!@bridge.truth(v_same_source_risk)),
    )
    return @bridge.value(
      "\n    <svg viewBox=\"0 0 460 150\" style=\"width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;\">\n      <rect x=\"14\" y=\"24\" width=\"132\" height=\"100\" rx=\"8\" fill=\"#E7F0EC\" stroke=\"#365A50\" stroke-width=\"1.5\" />\n      <text x=\"80\" y=\"50\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#252925\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("X 测量来源 (t₀)"),
          @bridge.value("Source X (t₀)"),
        ]),
      ) +
      "</text>\n      <text x=\"80\" y=\"80\" text-anchor=\"middle\" font-size=\"10\" fill=\"#365A50\">" +
      @bridge.text(v_xs) +
      "</text>\n\n      <rect x=\"164\" y=\"30\" width=\"132\" height=\"88\" rx=\"8\" fill=\"" +
      @bridge.text(
        if @bridge.truth(v_ok) {
          @bridge.value("#FAF7F0")
        } else {
          @bridge.value("#FDECE8")
        },
      ) +
      "\" stroke=\"" +
      @bridge.text(
        if @bridge.truth(v_ok) {
          @bridge.value("#365A50")
        } else {
          @bridge.value("#B84A39")
        },
      ) +
      "\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\" />\n      <text x=\"230\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"" +
      @bridge.text(
        if @bridge.truth(v_ok) {
          @bridge.value("#365A50")
        } else {
          @bridge.value("#B84A39")
        },
      ) +
      "\">" +
      @bridge.text(
        if @bridge.truth(v_same_source_risk) {
          @bridge.invoke(v_wording.val, [
            @bridge.value("同源风险"),
            @bridge.value("Shared source"),
          ])
        } else {
          @bridge.invoke(v_wording.val, [
            @bridge.value("测量隔离"),
            @bridge.value("Separation"),
          ])
        },
      ) +
      "</text>\n      <text x=\"230\" y=\"84\" text-anchor=\"middle\" font-size=\"10\" fill=\"#5D5952\">" +
      @bridge.text(v_sep) +
      "</text>\n\n      <rect x=\"314\" y=\"24\" width=\"132\" height=\"100\" rx=\"8\" fill=\"#E7F0EC\" stroke=\"#365A50\" stroke-width=\"1.5\" />\n      <text x=\"380\" y=\"50\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#252925\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("Y 测量来源 (t₁)"),
          @bridge.value("Source Y (t₁)"),
        ]),
      ) +
      "</text>\n      <text x=\"380\" y=\"80\" text-anchor=\"middle\" font-size=\"10\" fill=\"#365A50\">" +
      @bridge.text(v_ys) +
      "</text>\n    </svg>\n  ",
    )
  })
  v_svg_stage5.val = @bridge.value((v_state : @bridge.V) => {
    let v_claim : Ref[@bridge.V] = Ref(@bridge.missing)
    v_claim.val = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "claim"),
        @bridge.value(28),
        @bridge.invoke(v_wording.val, [
          @bridge.value("核心可检验主张？"),
          @bridge.value("Claim"),
        ]),
      ]),
    ])
    let v_fals : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "falsifier"),
        @bridge.value(28),
        @bridge.invoke(v_wording.val, [
          @bridge.value("什么结果会直接推翻它？"),
          @bridge.value("Refutation"),
        ]),
      ]),
    ])
    let v_feas : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "feasibility"),
        @bridge.value(28),
        @bridge.invoke(v_wording.val, [
          @bridge.value("真实数据从哪来、周期多久？"),
          @bridge.value("Available data"),
        ]),
      ]),
    ])
    let v_has_fals : @bridge.V = @bridge.invoke(@bridge.global("Boolean"), [
      @bridge.call(@bridge.get(v_state, "falsifier"), "trim", []),
    ])
    return @bridge.value(
      "\n    <svg viewBox=\"0 0 460 156\" style=\"width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;\">\n      <rect x=\"16\" y=\"14\" width=\"428\" height=\"36\" rx=\"6\" fill=\"#EFECE4\" stroke=\"#C9C2B6\" />\n      <text x=\"28\" y=\"36\" font-size=\"10.5\" fill=\"#252925\"><tspan font-weight=\"600\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("主张："),
          @bridge.value("Claim · "),
        ]),
      ) +
      "</tspan>" +
      @bridge.text(v_claim.val) +
      "</text>\n\n      <rect x=\"16\" y=\"60\" width=\"428\" height=\"36\" rx=\"6\" fill=\"" +
      @bridge.text(
        if @bridge.truth(v_has_fals) {
          @bridge.value("#FDECE8")
        } else {
          @bridge.value("#FAF7F0")
        },
      ) +
      "\" stroke=\"#B84A39\" stroke-dasharray=\"" +
      @bridge.text(
        if @bridge.truth(v_has_fals) {
          @bridge.value("")
        } else {
          @bridge.value("4 3")
        },
      ) +
      "\" />\n      <text x=\"28\" y=\"82\" font-size=\"10.5\" fill=\"#B84A39\"><tspan font-weight=\"600\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("证伪条件："),
          @bridge.value("Refuted if · "),
        ]),
      ) +
      "</tspan>" +
      @bridge.text(v_fals) +
      "</text>\n\n      <rect x=\"16\" y=\"106\" width=\"428\" height=\"36\" rx=\"6\" fill=\"#E7F0EC\" stroke=\"#365A50\" />\n      <text x=\"28\" y=\"128\" font-size=\"10.5\" fill=\"#365A50\"><tspan font-weight=\"600\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("数据可行性："),
          @bridge.value("Data · "),
        ]),
      ) +
      "</tspan>" +
      @bridge.text(v_feas) +
      "</text>\n    </svg>\n  ",
    )
  })
  v_svg_stage6.val = @bridge.value((v_state : @bridge.V) => {
    let v_holds : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "holdsWhen"),
        @bridge.value(16),
        @bridge.invoke(v_wording.val, [
          @bridge.value("成立区（核心贡献）"),
          @bridge.value("Applies"),
        ]),
      ]),
    ])
    let v_fails : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "failsWhen"),
        @bridge.value(16),
        @bridge.invoke(v_wording.val, [
          @bridge.value("失效区（负向边界）"),
          @bridge.value("Fails"),
        ]),
      ]),
    ])
    let v_over : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "overEngWhen"),
        @bridge.value(16),
        @bridge.invoke(v_wording.val, [
          @bridge.value("边际递减区"),
          @bridge.value("Diminishing"),
        ]),
      ]),
    ])
    let v_base : @bridge.V = @bridge.invoke(v_esc.val, [
      @bridge.invoke(v_clip.val, [
        @bridge.get(v_state, "baselineWhen"),
        @bridge.value(16),
        @bridge.invoke(v_wording.val, [
          @bridge.value("平庸基线区"),
          @bridge.value("Baseline"),
        ]),
      ]),
    ])
    return @bridge.value(
      "\n    <svg viewBox=\"0 0 460 165\" style=\"width:100%;height:auto;background:#FCFBF8;border:1px solid #E2DDD3;border-radius:8px;display:block;\">\n      <rect x=\"24\" y=\"16\" width=\"200\" height=\"62\" rx=\"6\" fill=\"#EFECE4\" stroke=\"#C9C2B6\" />\n      <text x=\"124\" y=\"42\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5D5952\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("边际溢出 / 过度设计"),
          @bridge.value("Diminishing returns"),
        ]),
      ) +
      "</text>\n      <text x=\"124\" y=\"60\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#252925\">" +
      @bridge.text(v_over) +
      "</text>\n\n      <rect x=\"236\" y=\"16\" width=\"200\" height=\"62\" rx=\"6\" fill=\"#E7F0EC\" stroke=\"#365A50\" stroke-width=\"1.8\" />\n      <text x=\"336\" y=\"42\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#365A50\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("✓ 核心成立区"),
          @bridge.value("Applies"),
        ]),
      ) +
      "</text>\n      <text x=\"336\" y=\"60\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#252925\">" +
      @bridge.text(v_holds) +
      "</text>\n\n      <rect x=\"24\" y=\"88\" width=\"200\" height=\"62\" rx=\"6\" fill=\"#F5F2EB\" stroke=\"#C9C2B6\" />\n      <text x=\"124\" y=\"114\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#5D5952\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("平庸基线区"),
          @bridge.value("Baseline"),
        ]),
      ) +
      "</text>\n      <text x=\"124\" y=\"132\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#252925\">" +
      @bridge.text(v_base) +
      "</text>\n\n      <rect x=\"236\" y=\"88\" width=\"200\" height=\"62\" rx=\"6\" fill=\"#FDECE8\" stroke=\"#B84A39\" stroke-width=\"1.6\" />\n      <text x=\"336\" y=\"114\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#B84A39\">" +
      @bridge.text(
        @bridge.invoke(v_wording.val, [
          @bridge.value("✗ 明确失效区"),
          @bridge.value("Fails"),
        ]),
      ) +
      "</text>\n      <text x=\"336\" y=\"132\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"#B84A39\">" +
      @bridge.text(v_fails) +
      "</text>\n    </svg>\n  ",
    )
  })
  v_build_adversarial_critic_prompt.val = @bridge.value((
    v_state : @bridge.V,
    v_selected_doc : @bridge.V,
  ) => {
    let v_reference : @bridge.V = if @bridge.truth(v_selected_doc) {
      @bridge.add(
        @bridge.add(
          @bridge.invoke(v_wording.val, [
            @bridge.value(
              "先读取文档，再引用原文。无法读取时请明确说明。",
            ),
            @bridge.value(
              "Read the file before citing it. State if its contents are unavailable.",
            ),
          ]),
          @bridge.value(" "),
        ),
        v_selected_doc,
      )
    } else {
      @bridge.value("")
    }
    return @bridge.call(
      @bridge.call(
        @bridge.list([
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value(
              "Review the reasoning below. Identify testable objections, missing evidence and ways to verify each claim.",
            ),
          ]),
          v_reference,
          @bridge.invoke(v_build_clean_markdown.val, [v_state]),
        ]),
        "filter",
        [@bridge.global("Boolean")],
      ),
      "join",
      [@bridge.value("\n\n")],
    )
  })
  v_build_clean_markdown.val = @bridge.value((v_state : @bridge.V) => {
    let v_lines : @bridge.V = @bridge.list([
      @bridge.add(
        @bridge.value("# "),
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Research Structure"),
        ]),
      ),
    ])
    let v_starts : @bridge.V = @bridge.list([
      @bridge.value("expected"),
      @bridge.value("coreUnit"),
      @bridge.value("driverX"),
      @bridge.value("xSource"),
      @bridge.value("claim"),
      @bridge.value("holdsWhen"),
    ])
    for
      item_17367 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "entries", [v_field_labels.val]),
      ) {
      let group_17378 : @bridge.V = item_17367
      let v_key : @bridge.V = @bridge.get(group_17378, "0")
      let v_label : @bridge.V = @bridge.get(group_17378, "1")
      let v_stage : @bridge.V = @bridge.call(v_starts, "indexOf", [v_key])
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              v_stage,
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ),
          ),
        ) {
        @bridge.call(v_lines, "push", [
          @bridge.add(
            @bridge.value("## "),
            @bridge.get(
              @bridge.get(v__s_t_a_g_e_s.val, @bridge.text(v_stage)),
              "title",
            ),
          ),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.method_if(@bridge.get(v_state, @bridge.text(v_key)), "trim", []),
        ) {
        @bridge.call(v_lines, "push", [
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.value("**"),
                @bridge.invoke(@bridge.get(bindings, "uiText"), [v_label]),
              ),
              @bridge.value("**  "),
            ),
            @bridge.get(v_state, @bridge.text(v_key)),
          ),
        ])
        |> ignore
      }
    }
    return @bridge.add(
      @bridge.call(v_lines, "join", [@bridge.value("\n\n")]),
      @bridge.value("\n"),
    )
  })
  v_make_field.val = @bridge.value((
    v_label : @bridge.V,
    v_key : @bridge.V,
    v_value : @bridge.V,
    v_placeholder : @bridge.V,
    v_on_change : @bridge.V,
    arg_5 : @bridge.V,
  ) => {
    let v_multiline : @bridge.V = @bridge.defaulted(arg_5, () => {
      @bridge.value(false)
    })
    let v_row : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("label"),
      @bridge.value(""),
    ])
    @bridge.put(
      @bridge.get(v_row, "style"),
      "cssText",
      @bridge.value("display:block;margin-bottom:8px;"),
    )
    |> ignore
    let v_cap : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("div"),
      @bridge.value(""),
      @bridge.invoke(@bridge.get(bindings, "uiText"), [
        @bridge.alternative(
          @bridge.get(v_field_labels.val, @bridge.text(v_key)),
          () => v_label,
        ),
      ]),
    ])
    @bridge.put(
      @bridge.get(v_cap, "style"),
      "cssText",
      @bridge.value(
        "font-size:12px;font-weight:600;color:#3E423D;margin-bottom:3px;",
      ),
    )
    |> ignore
    let v_input : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [
        if @bridge.truth(v_multiline) {
          @bridge.value("textarea")
        } else {
          @bridge.value("input")
        },
      ],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_multiline))) {
      @bridge.put(v_input, "type", @bridge.value("text")) |> ignore
    } else {
      @bridge.put(v_input, "rows", @bridge.value(2)) |> ignore
    }
    @bridge.put(
      v_input,
      "name",
      @bridge.value("research_" + @bridge.text(v_key) + ""),
    )
    |> ignore
    @bridge.put(
      v_input,
      "value",
      @bridge.alternative(v_value, () => @bridge.value("")),
    )
    |> ignore
    @bridge.put(
      v_input,
      "placeholder",
      if @bridge.truth(@bridge.invoke(v_zh.val, [])) {
        v_placeholder
      } else {
        @bridge.value("")
      },
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_input, "style"),
      "cssText",
      @bridge.value(
        "width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #D6D0C4;border-radius:6px;background:#FFFDF9;color:#252925;font-size:12px;font-family:inherit;",
      ),
    )
    |> ignore
    @bridge.call(v_input, "addEventListener", [
      @bridge.value("input"),
      @bridge.value((v_e : @bridge.V) => {
        @bridge.invoke(v_on_change, [
          v_key,
          @bridge.get(@bridge.get(v_e, "target"), "value"),
        ])
      }),
    ])
    |> ignore
    @bridge.call(v_row, "append", [v_cap, v_input]) |> ignore
    return v_row
  })
  v_render_stage_fields.val = @bridge.value((
    v_stage_id : @bridge.V,
    v_state : @bridge.V,
    v_on_change : @bridge.V,
  ) => {
    let v_box : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("div"),
      @bridge.value(""),
    ])
    @bridge.put(
      @bridge.get(v_box, "style"),
      "cssText",
      @bridge.value("margin-top:10px;"),
    )
    |> ignore
    if @bridge.truth(@bridge.value(@bridge.equal(v_stage_id, @bridge.value(1)))) {
      @bridge.call(v_box, "append", [
        @bridge.invoke(v_make_field.val, [
          @bridge.value("常识/基线预期（大家以为会怎样？）"),
          @bridge.value("expected"),
          @bridge.get(v_state, "expected"),
          @bridge.value(
            "例如：投入越多工具，团队产出应线性上升",
          ),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value("反常现实（实际发生了什么冲突？）"),
          @bridge.value("reality"),
          @bridge.get(v_state, "reality"),
          @bridge.value(
            "例如：超过某规模后返工暴增，净产出反而下滑",
          ),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value("张力命名（一句话概括这个缺口）"),
          @bridge.value("gapLabel"),
          @bridge.get(v_state, "gapLabel"),
          @bridge.value("例如：非线性协调摩擦 Δ"),
          v_on_change,
        ]),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_stage_id, @bridge.value(2))),
      ) {
      @bridge.call(v_box, "append", [
        @bridge.invoke(v_make_field.val, [
          @bridge.value(
            "核心分析单位（你到底在研究谁/什么？）",
          ),
          @bridge.value("coreUnit"),
          @bridge.get(v_state, "coreUnit"),
          @bridge.value("例如：单人—任务闭环（按周观测）"),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value("情境边界（在什么行业/条件下？）"),
          @bridge.value("contextBound"),
          @bridge.get(v_state, "contextBound"),
          @bridge.value("例如：高耦合持续交付的知识工作"),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value(
            "显式排除项（明确砍掉、不研究什么？）",
          ),
          @bridge.value("outOfScope"),
          @bridge.get(v_state, "outOfScope"),
          @bridge.value(
            "例如：一次性Demo、多人科层政治、宏观融资",
          ),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value("核心研究问题（一句话 RQ）"),
          @bridge.value("coreRq"),
          @bridge.get(v_state, "coreRq"),
          @bridge.value(
            "例如：什么机制决定了高投入是提效还是坍塌？",
          ),
          v_on_change,
        ]),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_stage_id, @bridge.value(3))),
      ) {
      @bridge.call(v_box, "append", [
        @bridge.invoke(v_make_field.val, [
          @bridge.value("核心驱动 X（自变量）"),
          @bridge.value("driverX"),
          @bridge.get(v_state, "driverX"),
          @bridge.value("例如：并发投入密度"),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value("核心机制 M（为什么 X 会导致 Y？）"),
          @bridge.value("mechanismM"),
          @bridge.get(v_state, "mechanismM"),
          @bridge.value("例如：结构化规约与闭环验证能力"),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value("目标结果 Y（因变量）"),
          @bridge.value("outcomeY"),
          @bridge.get(v_state, "outcomeY"),
          @bridge.value("例如：长期净交付质量与留存"),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value(
            "竞争性解释 1（最可能打穿你的替代解释）",
          ),
          @bridge.value("rival1"),
          @bridge.get(v_state, "rival1"),
          @bridge.value(
            "例如：操盘者既有经验/能力差异（选择偏差）",
          ),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value("竞争性解释 2（可选）"),
          @bridge.value("rival2"),
          @bridge.get(v_state, "rival2"),
          @bridge.value("例如：底层工具代际升级"),
          v_on_change,
        ]),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_stage_id, @bridge.value(4))),
      ) {
      @bridge.call(v_box, "append", [
        @bridge.invoke(v_make_field.val, [
          @bridge.value(
            "X 的数据源（如何独立测量投入/能力？）",
          ),
          @bridge.value("xSource"),
          @bridge.get(v_state, "xSource"),
          @bridge.value(
            "例如：客观行为日志与事前协议编码 (t₀)",
          ),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value(
            "物理/时间隔离屏障（如何避免循环论证？）",
          ),
          @bridge.value("separation"),
          @bridge.get(v_state, "separation"),
          @bridge.value("例如：独立数据源 + 滞后 3 个月 + 盲审"),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value("Y 的数据源（如何独立测量结果？）"),
          @bridge.value("ySource"),
          @bridge.get(v_state, "ySource"),
          @bridge.value(
            "例如：外部商业交付记录、返工率、客户留存 (t₁)",
          ),
          v_on_change,
        ]),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_stage_id, @bridge.value(5))),
      ) {
      @bridge.call(v_box, "append", [
        @bridge.invoke(v_make_field.val, [
          @bridge.value("核心可检验主张（最硬的一句话）"),
          @bridge.value("claim"),
          @bridge.get(v_state, "claim"),
          @bridge.value(
            "例如：仅在高规约组中，高并发才提升净产出",
          ),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value(
            "显式证伪条件（观测到什么结果就承认自己错了？）",
          ),
          @bridge.value("falsifier"),
          @bridge.get(v_state, "falsifier"),
          @bridge.value(
            "例如：若低规约组提高并发后仍无拐点地单调提效，则证伪",
          ),
          v_on_change,
          @bridge.value(true),
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value(
            "数据获取可行性（真实样本从哪来、多久能拿到？）",
          ),
          @bridge.value("feasibility"),
          @bridge.get(v_state, "feasibility"),
          @bridge.value(
            "例如：已有 15 个真实项目日志，12 周内可完成独立验收",
          ),
          v_on_change,
          @bridge.value(true),
        ]),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_stage_id, @bridge.value(6))),
      ) {
      @bridge.call(v_box, "append", [
        @bridge.invoke(v_make_field.val, [
          @bridge.value(
            "核心成立区（在什么条件下结论最硬？）",
          ),
          @bridge.value("holdsWhen"),
          @bridge.get(v_state, "holdsWhen"),
          @bridge.value("例如：高耦合复杂任务 × 高规约能力"),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value(
            "明确失效区（在什么条件下结论一定失效/反转？）",
          ),
          @bridge.value("failsWhen"),
          @bridge.get(v_state, "failsWhen"),
          @bridge.value(
            "例如：高耦合复杂任务 × 低规约能力（失控坍塌）",
          ),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value("边际递减区（可选）"),
          @bridge.value("overEngWhen"),
          @bridge.get(v_state, "overEngWhen"),
          @bridge.value(
            "例如：简单任务 × 高规约（过度工程化）",
          ),
          v_on_change,
        ]),
        @bridge.invoke(v_make_field.val, [
          @bridge.value("平庸基线区（可选）"),
          @bridge.value("baselineWhen"),
          @bridge.get(v_state, "baselineWhen"),
          @bridge.value(
            "例如：简单任务 × 低规约（常规脚本即可）",
          ),
          v_on_change,
        ]),
      ])
      |> ignore
    }
    return v_box
  })
  v_render_research_tab.val = @bridge.value((
    v_server_state : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_actions : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_workspace_id : @bridge.V = @bridge.alternative(
      @bridge.get(v_server_state, "workspace_id"),
      () => @bridge.value("workspace"),
    )
    let v_container : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content"),
    ])
    @bridge.put(
      @bridge.get(v_container, "dataset"),
      "testid",
      @bridge.value("research-workbench"),
    )
    |> ignore
    v_draw.val = @bridge.value(() => {
      let v_head : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_title : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : @bridge.V = @bridge.invoke(v_read_canvas.val, [
        v_workspace_id,
      ])
      let group_21472 : @bridge.V = @bridge.invoke(v_stage_completeness.val, [
        v_state,
      ])
      let v_comp : @bridge.V = @bridge.get(group_21472, "map")
      let v_done_count : @bridge.V = @bridge.get(group_21472, "doneCount")
      let v_update : @bridge.V = @bridge.value((v_patch : @bridge.V) => {
        @bridge.invoke(v_write_canvas.val, [v_workspace_id, v_patch]) |> ignore
        @bridge.invoke(v_draw.val, []) |> ignore
        @bridge.missing
      })
      @bridge.call(v_container, "replaceChildren", []) |> ignore
      let v_top : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value(""),
      ])
      @bridge.put(
        @bridge.get(v_top, "style"),
        "cssText",
        @bridge.value(
          "margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid #E2DDD3;",
        ),
      )
      |> ignore
      let v_bar : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value(""),
      ])
      @bridge.put(
        @bridge.get(v_bar, "style"),
        "cssText",
        @bridge.value("display:flex;gap:6px;flex-wrap:wrap;align-items:center;"),
      )
      |> ignore
      let v_mode_btn : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("button"),
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_state, "viewMode"),
                @bridge.value("overview"),
              ),
            ),
          ) {
          @bridge.value("primary-button")
        } else {
          @bridge.value("secondary-button")
        },
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_state, "viewMode"),
                @bridge.value("overview"),
              ),
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Edit stage"),
          ])
        } else {
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Overview"),
          ])
        },
      ])
      @bridge.put(v_mode_btn, "type", @bridge.value("button")) |> ignore
      @bridge.put(
        @bridge.get(v_mode_btn, "dataset"),
        "testid",
        @bridge.value("research-toggle-overview"),
      )
      |> ignore
      @bridge.call(v_mode_btn, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.invoke(v_update, [
            @bridge.object([
              (
                "viewMode",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_state, "viewMode"),
                        @bridge.value("overview"),
                      ),
                    ),
                  ) {
                  @bridge.value("single")
                } else {
                  @bridge.value("overview")
                },
              ),
            ]),
          ])
        }),
      ])
      |> ignore
      let v_critic_btn : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("button"),
        @bridge.value("primary-button"),
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Request critique"),
        ]),
      ])
      @bridge.put(v_critic_btn, "type", @bridge.value("button")) |> ignore
      @bridge.put(
        @bridge.get(v_critic_btn, "dataset"),
        "testid",
        @bridge.value("research-send-critic"),
      )
      |> ignore
      let v_status_line : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("span"),
        @bridge.value("status-line"),
        @bridge.value(""),
      ])
      @bridge.call(v_critic_btn, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          let v_prompt : @bridge.V = @bridge.invoke(
            v_build_adversarial_critic_prompt.val,
            [
              @bridge.invoke(v_read_canvas.val, [v_workspace_id]),
              @bridge.alternative(
                @bridge.get(v_server_state, "selected_document"),
                () => @bridge.value(""),
              ),
            ],
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.kind(@bridge.get(v_actions, "sendToChat")),
                  ),
                  @bridge.value("function"),
                ),
              ),
            ) {
            @bridge.call(v_actions, "sendToChat", [v_prompt]) |> ignore
          } else {
            @bridge.method_if(
              @bridge.get(@bridge.global("navigator"), "clipboard"),
              "writeText",
              [v_prompt],
            )
            |> ignore
            @bridge.put(
              v_status_line,
              "textContent",
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value("Review prompt copied"),
              ]),
            )
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      let v_replace : @bridge.V = @bridge.value((v_values : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.call(
                @bridge.call(@bridge.global("Object"), "keys", [
                  v_field_labels.val,
                ]),
                "some",
                [
                  @bridge.value((v_key : @bridge.V) => {
                    @bridge.method_if(
                      @bridge.get(v_state, @bridge.text(v_key)),
                      "trim",
                      [],
                    )
                  }),
                ],
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("globalThis"), "confirm", [
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.value("Replace the current notes?"),
                      ]),
                    ]),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.invoke(v_update, [
          {
            let object_23106 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_23106, v_values,
            ])
            |> ignore
            @bridge.put(
              object_23106,
              "activeStage",
              @bridge.get(v_state, "activeStage"),
            )
            |> ignore
            @bridge.put(
              object_23106,
              "viewMode",
              @bridge.get(v_state, "viewMode"),
            )
            |> ignore
            object_23106
          },
        ])
        |> ignore
        @bridge.missing
      })
      let v_example_btn : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("button"),
        @bridge.value("secondary-button"),
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Load example"),
        ]),
      ])
      @bridge.put(v_example_btn, "type", @bridge.value("button")) |> ignore
      @bridge.put(
        @bridge.get(v_example_btn, "dataset"),
        "testid",
        @bridge.value("research-load-example"),
      )
      |> ignore
      @bridge.call(v_example_btn, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.invoke(v_replace, [
            if @bridge.truth(@bridge.invoke(v_zh.val, [])) {
              v__e_x_a_m_p_l_e__c_a_n_v_a_s.val
            } else {
              @bridge.call(@bridge.global("Object"), "fromEntries", [
                @bridge.call(
                  @bridge.call(@bridge.global("Object"), "keys", [
                    v_field_labels.val,
                  ]),
                  "map",
                  [
                    @bridge.value((v_key : @bridge.V, v_i : @bridge.V) => {
                      @bridge.list([
                        v_key,
                        @bridge.get(
                          @bridge.list([
                            @bridge.value("More automation improves delivery."),
                            @bridge.value(
                              "Rework increases as more tools are added.",
                            ),
                            @bridge.value("Coordination costs"),
                            @bridge.value("Team per week"),
                            @bridge.value("Ongoing product development"),
                            @bridge.value("One-off projects"),
                            @bridge.value("When does automation slow delivery?"),
                            @bridge.value("Number of tools"),
                            @bridge.value("Coordination time"),
                            @bridge.value("Changes accepted"),
                            @bridge.value("Task complexity"),
                            @bridge.value("Team size"),
                            @bridge.value("Tool inventory"),
                            @bridge.value("Different time windows"),
                            @bridge.value("Release logs"),
                            @bridge.value(
                              "Coordination time mediates the slowdown.",
                            ),
                            @bridge.value(
                              "Rework stays flat after tool adoption.",
                            ),
                            @bridge.value("Compare four weeks of logs."),
                            @bridge.value("Coupled tasks"),
                            @bridge.value("Independent tasks"),
                            @bridge.value("Tool duplication"),
                            @bridge.value("Manual reviews"),
                          ]),
                          @bridge.text(v_i),
                        ),
                      ])
                    }),
                  ],
                ),
              ])
            },
          ])
        }),
      ])
      |> ignore
      let v_clear_btn : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("button"),
        @bridge.value("secondary-button"),
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Clear canvas"),
        ]),
      ])
      @bridge.put(v_clear_btn, "type", @bridge.value("button")) |> ignore
      @bridge.call(v_clear_btn, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.invoke(v_replace, [v__e_m_p_t_y__c_a_n_v_a_s.val])
        }),
      ])
      |> ignore
      let v_export_btn : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("button"),
        @bridge.value("secondary-button"),
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Export Markdown"),
        ]),
      ])
      @bridge.put(v_export_btn, "type", @bridge.value("button")) |> ignore
      @bridge.call(v_export_btn, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          let v_md : @bridge.V = @bridge.invoke(v_build_clean_markdown.val, [
            @bridge.invoke(v_read_canvas.val, [v_workspace_id]),
          ])
          let v_blob : @bridge.V = @bridge.construct(@bridge.global("Blob"), [
            @bridge.list([v_md]),
            @bridge.object([
              ("type", @bridge.value("text/markdown;charset=utf-8")),
            ]),
          ])
          let v_url : @bridge.V = @bridge.call(
            @bridge.global("URL"),
            "createObjectURL",
            [v_blob],
          )
          let v_a : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("a")],
          )
          @bridge.put(v_a, "href", v_url) |> ignore
          @bridge.put(
            v_a,
            "download",
            @bridge.value(
              "" + @bridge.text(v_workspace_id) + "-research-mind.md",
            ),
          )
          |> ignore
          @bridge.call(
            @bridge.get(@bridge.global("document"), "body"),
            "appendChild",
            [v_a],
          )
          |> ignore
          @bridge.call(v_a, "click", []) |> ignore
          @bridge.call(v_a, "remove", []) |> ignore
          @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
          |> ignore
          @bridge.put(
            v_status_line,
            "textContent",
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Markdown exported"),
            ]),
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_bar, "append", [
        v_mode_btn, v_critic_btn, v_example_btn, v_clear_btn, v_export_btn,
      ])
      |> ignore
      @bridge.call(v_top, "append", [v_bar]) |> ignore
      @bridge.call(v_status_line, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      @bridge.call(v_top, "append", [v_status_line]) |> ignore
      @bridge.call(v_container, "append", [v_top]) |> ignore
      let v_strip : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value(""),
      ])
      @bridge.put(
        @bridge.get(v_strip, "style"),
        "cssText",
        @bridge.value(
          "display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-radius:6px;background:#EFECE4;margin-bottom:10px;font-size:12px;color:#3E423D;",
        ),
      )
      |> ignore
      let v_progress : @bridge.V = @bridge.value((v_count : @bridge.V) => {
        @bridge.put(
          v_strip,
          "textContent",
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value("Stages filled"),
              ]),
            ) +
            " " +
            @bridge.text(v_count) +
            " / 6 · " +
            @bridge.text(
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value("Document text has not been reviewed."),
              ]),
            ) +
            "",
          ),
        )
        |> ignore
        @bridge.missing
      })
      @bridge.invoke(v_progress, [v_done_count]) |> ignore
      @bridge.call(v_container, "append", [v_strip]) |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_state, "viewMode"),
              @bridge.value("overview"),
            ),
          ),
        ) {
        let v_grid : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value(""),
        ])
        @bridge.put(
          @bridge.get(v_grid, "dataset"),
          "testid",
          @bridge.value("research-overview-grid"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_grid, "style"),
          "cssText",
          @bridge.value("display:grid;grid-template-columns:1fr;gap:12px;"),
        )
        |> ignore
        for item_25756 in @bridge.entries(v__s_t_a_g_e_s.val) {
          let v_s : @bridge.V = item_25756
          let v_card : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("div"),
            @bridge.value(""),
          ])
          @bridge.put(
            @bridge.get(v_card, "style"),
            "cssText",
            @bridge.value(
              "border:1px solid #DFD9CE;border-radius:8px;padding:10px;background:#FFFDF9;",
            ),
          )
          |> ignore
          let v_head : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("div"),
            @bridge.value(""),
          ])
          @bridge.put(
            @bridge.get(v_head, "style"),
            "cssText",
            @bridge.value(
              "display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;",
            ),
          )
          |> ignore
          let v_t : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.get(v_s, "title"),
          ])
          @bridge.put(
            @bridge.get(v_t, "style"),
            "cssText",
            @bridge.value("font-size:13px;color:#252925;"),
          )
          |> ignore
          let v_edit_btn : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("button"),
            @bridge.value("secondary-button"),
            if @bridge.truth(
                @bridge.get(
                  @bridge.get(v_comp, @bridge.text(@bridge.get(v_s, "id"))),
                  "done",
                ),
              ) {
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value("Edit"),
              ])
            } else {
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value("Incomplete"),
              ])
            },
          ])
          @bridge.put(v_edit_btn, "type", @bridge.value("button")) |> ignore
          @bridge.put(
            @bridge.get(v_edit_btn, "style"),
            "cssText",
            @bridge.value("padding:2px 8px;font-size:11px;"),
          )
          |> ignore
          @bridge.call(v_edit_btn, "addEventListener", [
            @bridge.value("click"),
            @bridge.value(() => {
              @bridge.invoke(v_update, [
                @bridge.object([
                  ("viewMode", @bridge.value("single")),
                  ("activeStage", @bridge.get(v_s, "id")),
                ]),
              ])
            }),
          ])
          |> ignore
          @bridge.call(v_head, "append", [v_t, v_edit_btn]) |> ignore
          let v_viz : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("div"),
            @bridge.value(""),
          ])
          @bridge.put(
            v_viz,
            "innerHTML",
            @bridge.call(
              v__s_t_a_g_e__s_v_g_s.val,
              @bridge.text(@bridge.get(v_s, "id")),
              [v_state],
            ),
          )
          |> ignore
          @bridge.call(v_card, "append", [v_head, v_viz]) |> ignore
          @bridge.call(v_grid, "append", [v_card]) |> ignore
        }
        @bridge.call(v_container, "append", [v_grid]) |> ignore
        return @bridge.missing
      }
      let v_nav : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value(""),
      ])
      @bridge.put(
        @bridge.get(v_nav, "style"),
        "cssText",
        @bridge.value("display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;"),
      )
      |> ignore
      for item_26866 in @bridge.entries(v__s_t_a_g_e_s.val) {
        let v_s : @bridge.V = item_26866
        let v_mark : @bridge.V = if @bridge.truth(
            @bridge.get(
              @bridge.get(v_comp, @bridge.text(@bridge.get(v_s, "id"))),
              "done",
            ),
          ) {
          @bridge.value(" ●")
        } else {
          @bridge.value(" ○")
        }
        let v_btn : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("button"),
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state, "activeStage"),
                  @bridge.get(v_s, "id"),
                ),
              ),
            ) {
            @bridge.value("primary-button")
          } else {
            @bridge.value("secondary-button")
          },
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_s, "short")) +
            "" +
            @bridge.text(v_mark) +
            "",
          ),
        ])
        @bridge.put(v_btn, "type", @bridge.value("button")) |> ignore
        @bridge.put(
          @bridge.get(v_btn, "style"),
          "cssText",
          @bridge.value("padding:4px 8px;font-size:12px;"),
        )
        |> ignore
        @bridge.call(v_btn, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_update, [
              @bridge.object([("activeStage", @bridge.get(v_s, "id"))]),
            ])
          }),
        ])
        |> ignore
        @bridge.call(v_nav, "append", [v_btn]) |> ignore
      }
      @bridge.call(v_container, "append", [v_nav]) |> ignore
      let v_current : @bridge.V = @bridge.alternative(
        @bridge.call(v__s_t_a_g_e_s.val, "find", [
          @bridge.value((v_s : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_s, "id"),
                @bridge.get(v_state, "activeStage"),
              ),
            )
          }),
        ]),
        () => @bridge.get(v__s_t_a_g_e_s.val, @bridge.text(@bridge.value(0))),
      )
      v_head.val = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value(""),
      ])
      @bridge.put(
        @bridge.get(v_head.val, "style"),
        "cssText",
        @bridge.value("margin-bottom:8px;"),
      )
      |> ignore
      v_title.val = @bridge.invoke(v_el.val, [
        @bridge.value("h3"),
        @bridge.value(""),
        @bridge.get(v_current, "title"),
      ])
      @bridge.put(
        @bridge.get(v_title.val, "style"),
        "cssText",
        @bridge.value("margin:0 0 3px;font-size:14px;color:#252925;"),
      )
      |> ignore
      let v_hint : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("p"),
        @bridge.value(""),
        @bridge.get(v_current, "prompt"),
      ])
      @bridge.put(
        @bridge.get(v_hint, "style"),
        "cssText",
        @bridge.value("margin:0;font-size:12px;color:#5D5952;"),
      )
      |> ignore
      @bridge.call(v_head.val, "append", [v_title.val, v_hint]) |> ignore
      @bridge.call(v_container, "append", [v_head.val]) |> ignore
      let v_svg_host : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value(""),
      ])
      @bridge.put(
        @bridge.get(v_svg_host, "dataset"),
        "testid",
        @bridge.value(
          "research-stage-" +
          @bridge.text(@bridge.get(v_current, "id")) +
          "-svg",
        ),
      )
      |> ignore
      @bridge.put(
        v_svg_host,
        "innerHTML",
        @bridge.call(
          v__s_t_a_g_e__s_v_g_s.val,
          @bridge.text(@bridge.get(v_current, "id")),
          [v_state],
        ),
      )
      |> ignore
      @bridge.call(v_container, "append", [v_svg_host]) |> ignore
      let v_on_field_change : @bridge.V = @bridge.value((
        v_key : @bridge.V,
        v_val : @bridge.V,
      ) => {
        let v_next : @bridge.V = @bridge.invoke(v_write_canvas.val, [
          v_workspace_id,
          @bridge.object([(@bridge.text(v_key), v_val)]),
        ])
        @bridge.put(
          v_svg_host,
          "innerHTML",
          @bridge.call(
            v__s_t_a_g_e__s_v_g_s.val,
            @bridge.text(@bridge.get(v_current, "id")),
            [v_next],
          ),
        )
        |> ignore
        let v_next_comp : @bridge.V = @bridge.invoke(v_stage_completeness.val, [
          v_next,
        ])
        @bridge.invoke(v_progress, [@bridge.get(v_next_comp, "doneCount")])
        |> ignore
        @bridge.missing
      })
      @bridge.call(v_container, "append", [
        @bridge.invoke(v_render_stage_fields.val, [
          @bridge.get(v_current, "id"),
          v_state,
          v_on_field_change,
        ]),
      ])
      |> ignore
      @bridge.missing
    })
    @bridge.invoke(v_draw.val, []) |> ignore
    return v_container
  })
  v_field_labels.val = @bridge.object([
    ("expected", @bridge.value("Expected outcome")),
    ("reality", @bridge.value("Observed outcome")),
    ("gapLabel", @bridge.value("Gap")),
    ("coreUnit", @bridge.value("Unit of analysis")),
    ("contextBound", @bridge.value("Context")),
    ("outOfScope", @bridge.value("Exclusions")),
    ("coreRq", @bridge.value("Research question")),
    ("driverX", @bridge.value("Driver X")),
    ("mechanismM", @bridge.value("Mechanism M")),
    ("outcomeY", @bridge.value("Outcome Y")),
    ("rival1", @bridge.value("Alternative explanation")),
    ("rival2", @bridge.value("Second alternative")),
    ("xSource", @bridge.value("Source for X")),
    ("separation", @bridge.value("Separation of measures")),
    ("ySource", @bridge.value("Source for Y")),
    ("claim", @bridge.value("Testable claim")),
    ("falsifier", @bridge.value("What would refute it?")),
    ("feasibility", @bridge.value("Data availability")),
    ("holdsWhen", @bridge.value("When it holds")),
    ("failsWhen", @bridge.value("When it fails")),
    ("overEngWhen", @bridge.value("Diminishing returns")),
    ("baselineWhen", @bridge.value("Baseline")),
  ])
  v_zh.val = @bridge.value(() => {
    @bridge.or_else(
      @bridge.method_if(
        @bridge.invoke(@bridge.get(bindings, "uiLocale"), []),
        "startsWith",
        [@bridge.value("zh")],
      ),
      () => @bridge.value(false),
    )
  })
  v_wording.val = @bridge.value((v_cn : @bridge.V, v_en : @bridge.V) => {
    if @bridge.truth(@bridge.invoke(v_zh.val, [])) {
      v_cn
    } else {
      v_en
    }
  })
  v__s_t_o_r_a_g_e__k_e_y.val = @bridge.value(
    "moondesk.research_mind_canvas.v3",
  )
  v__s_t_a_g_e_s.val = @bridge.list([
    @bridge.object([
      ("id", @bridge.value(1)),
      (
        "short",
        @bridge.add(
          @bridge.value("1. "),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [@bridge.value("Gap")]),
        ),
      ),
      (
        "title",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Expectation and observation"),
        ]),
      ),
      (
        "prompt",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("What did you expect and what did you observe?"),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value(2)),
      (
        "short",
        @bridge.add(
          @bridge.value("2. "),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Scope"),
          ]),
        ),
      ),
      (
        "title",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Scope and exclusions"),
        ]),
      ),
      (
        "prompt",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("What are you studying and what is out of scope?"),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value(3)),
      (
        "short",
        @bridge.add(
          @bridge.value("3. "),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Mechanism"),
          ]),
        ),
      ),
      (
        "title",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Mechanism and alternatives"),
        ]),
      ),
      (
        "prompt",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("What else could explain the outcome?"),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value(4)),
      (
        "short",
        @bridge.add(
          @bridge.value("4. "),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Measures"),
          ]),
        ),
      ),
      (
        "title",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Independent measures"),
        ]),
      ),
      (
        "prompt",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("How independent are the measures?"),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value(5)),
      (
        "short",
        @bridge.add(
          @bridge.value("5. "),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Tests"),
          ]),
        ),
      ),
      (
        "title",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Falsifiability and feasibility"),
        ]),
      ),
      (
        "prompt",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("What observation would disprove the claim?"),
        ]),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value(6)),
      (
        "short",
        @bridge.add(
          @bridge.value("6. "),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Limits"),
          ]),
        ),
      ),
      (
        "title",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Conditions and limits"),
        ]),
      ),
      (
        "prompt",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Where does this conclusion stop applying?"),
        ]),
      ),
    ]),
  ])
  v__e_m_p_t_y__c_a_n_v_a_s.val = @bridge.object([
    ("viewMode", @bridge.value("single")),
    ("activeStage", @bridge.value(1)),
    ("expected", @bridge.value("")),
    ("reality", @bridge.value("")),
    ("gapLabel", @bridge.value("")),
    ("coreUnit", @bridge.value("")),
    ("contextBound", @bridge.value("")),
    ("outOfScope", @bridge.value("")),
    ("coreRq", @bridge.value("")),
    ("driverX", @bridge.value("")),
    ("mechanismM", @bridge.value("")),
    ("outcomeY", @bridge.value("")),
    ("rival1", @bridge.value("")),
    ("rival2", @bridge.value("")),
    ("xSource", @bridge.value("")),
    ("separation", @bridge.value("")),
    ("ySource", @bridge.value("")),
    ("claim", @bridge.value("")),
    ("falsifier", @bridge.value("")),
    ("feasibility", @bridge.value("")),
    ("holdsWhen", @bridge.value("")),
    ("failsWhen", @bridge.value("")),
    ("overEngWhen", @bridge.value("")),
    ("baselineWhen", @bridge.value("")),
  ])
  v__e_x_a_m_p_l_e__c_a_n_v_a_s.val = @bridge.object([
    (
      "expected",
      @bridge.value("增加自动化工具投入，团队产出应线性增长"),
    ),
    (
      "reality",
      @bridge.value(
        "超过临界规模后，返工与协调成本暴涨，净产出不升反降",
      ),
    ),
    ("gapLabel", @bridge.value("非线性协调摩擦")),
    (
      "coreUnit",
      @bridge.value("单人/小团队—任务闭环（按周追踪）"),
    ),
    (
      "contextBound",
      @bridge.value("高复杂度、需要持续交付的知识工作"),
    ),
    (
      "outOfScope",
      @bridge.value(
        "一次性玩具Demo、大企业科层政治、宏观融资",
      ),
    ),
    (
      "coreRq",
      @bridge.value(
        "在什么机制条件下，高密度工具投入会从“提效”逆转为“过载”？",
      ),
    ),
    ("driverX", @bridge.value("自动化/并发投入密度")),
    ("mechanismM", @bridge.value("结构化规约与闭环验证能力")),
    ("outcomeY", @bridge.value("长期净交付质量与留存")),
    (
      "rival1",
      @bridge.value("操盘者既有经验/能力差异（选择偏差）"),
    ),
    ("rival2", @bridge.value("底层工具代际升级（外部冲击）")),
    ("xSource", @bridge.value("客观过程日志与事前协议编码 (t₀)")),
    (
      "separation",
      @bridge.value("物理数据源隔离 + 滞后 3 个月盲审"),
    ),
    (
      "ySource",
      @bridge.value(
        "独立外部交付记录、返工率与真实留存 (t₁)",
      ),
    ),
    (
      "claim",
      @bridge.value(
        "只有在高规约能力下，提高并发密度才提升净产出；否则导致坍塌",
      ),
    ),
    (
      "falsifier",
      @bridge.value(
        "若低规约组提高并发后仍持续线性提效且无拐点，则核心命题被证伪",
      ),
    ),
    (
      "feasibility",
      @bridge.value(
        "已有 15 个真实项目周度日志，可在 12 周内补齐独立验收记录",
      ),
    ),
    (
      "holdsWhen",
      @bridge.value("高耦合复杂任务 × 高规约/验证能力"),
    ),
    (
      "failsWhen",
      @bridge.value(
        "高耦合复杂任务 × 低规约能力（失控坍塌）",
      ),
    ),
    (
      "overEngWhen",
      @bridge.value("低耦合简单任务 × 高规约（过度工程化）"),
    ),
    (
      "baselineWhen",
      @bridge.value(
        "低耦合简单任务 × 低规约（常规脚本即可）",
      ),
    ),
  ])
  v__s_t_a_g_e__s_v_g_s.val = @bridge.object([
    ("1", v_svg_stage1.val),
    ("2", v_svg_stage2.val),
    ("3", v_svg_stage3.val),
    ("4", v_svg_stage4.val),
    ("5", v_svg_stage5.val),
    ("6", v_svg_stage6.val),
  ])
  @bridge.object([("renderResearchTab", v_render_research_tab.val)])
}
