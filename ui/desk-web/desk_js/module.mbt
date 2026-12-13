///|
/// docs/design/work-continuity/desk.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tasks : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rail_mode : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sheet_mode : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_rail : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_timer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_position : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_remembered : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_icons : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_notices : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_list : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_layout : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_versions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_toolbar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_table : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_weekly : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_content : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_jump : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_close_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  v_icons.val = @bridge.value(() => {
    for
      item_846 in @bridge.entries(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-icon]"),
        ]),
      ) {
      let v_node : @bridge.V = item_846
      if @bridge.truth(
          @bridge.call(v_node, "querySelector", [@bridge.value("img")]),
        ) {
        continue
      }
      let v_image : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("img")],
      )
      @bridge.put(v_image, "alt", @bridge.value("")) |> ignore
      @bridge.put(
        v_image,
        "src",
        @bridge.add(
          @bridge.add(
            @bridge.value("../../../ui/rabbita-desk/assets/ui-icons/"),
            @bridge.get(@bridge.get(v_node, "dataset"), "icon"),
          ),
          @bridge.value(".svg"),
        ),
      )
      |> ignore
      @bridge.call(v_node, "prepend", [v_image]) |> ignore
    }
    @bridge.missing
  })
  v_notices.val = @bridge.value((v_text : @bridge.V) => {
    @bridge.invoke(@bridge.global("clearTimeout"), [v_timer.val]) |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("live")]),
      "textContent",
      v_text,
    )
    |> ignore
    ({
      v_timer.val = @bridge.invoke(@bridge.global("setTimeout"), [
        @bridge.value(() => {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("live")]),
            "textContent",
            @bridge.value(""),
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.value(2400),
      ])
      v_timer.val
    })
    |> ignore
    @bridge.missing
  })
  v_status.val = @bridge.value((v_t : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_t, "id"), @bridge.value("weekly")),
        ),
      ) {
      return if @bridge.truth(@bridge.get(v_state.val, "decision")) {
        @bridge.value("已核对")
      } else {
        @bridge.value("待核对")
      }
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_t, "id"), @bridge.value("slides")),
        ),
      ) {
      return if @bridge.truth(@bridge.get(v_state.val, "fixed")) {
        @bridge.value("已导出")
      } else {
        @bridge.value("导出失败")
      }
    }
    return @bridge.get(
      @bridge.object([
        ("notes", @bridge.value("草稿")),
        ("lesson", @bridge.value("昨天")),
        ("feedback", @bridge.value("周一")),
      ]),
      @bridge.text(@bridge.get(v_t, "id")),
    )
  })
  v_list.val = @bridge.value(() => {
    let v_q : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("query")]),
          "value",
        ),
        "toLowerCase",
        [],
      ),
      "trim",
      [],
    )
    let v_shown : @bridge.V = @bridge.call(v_tasks.val, "filter", [
      @bridge.value((v_t : @bridge.V) => {
        @bridge.call(
          @bridge.call(
            @bridge.add(
              @bridge.add(
                @bridge.add(@bridge.get(v_t, "title"), @bridge.get(v_t, "file")),
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_t, "id"),
                        @bridge.value("slides"),
                      ),
                    ),
                  ) {
                  @bridge.value("slides.tex")
                } else if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_t, "id"),
                        @bridge.value("weekly"),
                      ),
                    ),
                  ) {
                  @bridge.value("attendance.csv")
                } else {
                  @bridge.value("")
                },
              ),
              @bridge.invoke(v_status.val, [v_t]),
            ),
            "toLowerCase",
            [],
          ),
          "includes",
          [v_q],
        )
      }),
    ])
    let v_row : @bridge.V = @bridge.value((v_t : @bridge.V) => {
      let v_is_pending : @bridge.V = @bridge.invoke(v_pending.val, [v_t])
      return @bridge.value(
        "<button data-task=\"" +
        @bridge.text(@bridge.get(v_t, "id")) +
        "\" " +
        @bridge.text(
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_t, "id"),
                  @bridge.get(v_state.val, "id"),
                ),
              ),
            ) {
            @bridge.value("aria-current=\"true\"")
          } else {
            @bridge.value("")
          },
        ) +
        " title=\"" +
        @bridge.text(@bridge.get(v_t, "file")) +
        "\">\n      <span data-icon=\"" +
        @bridge.text(
          if @bridge.truth(v_is_pending) {
            @bridge.get(v_t, "icon")
          } else if @bridge.truth(
              @bridge.call(
                @bridge.list([@bridge.value("weekly"), @bridge.value("slides")]),
                "includes",
                [@bridge.get(v_t, "id")],
              ),
            ) {
            @bridge.value("complete")
          } else {
            @bridge.get(v_t, "icon")
          },
        ) +
        "\"></span>\n      <span class=\"name\">" +
        @bridge.text(@bridge.get(v_t, "title")) +
        "</span><small class=\"" +
        @bridge.text(
          if @bridge.truth(v_is_pending) {
            @bridge.value("warn")
          } else {
            @bridge.value("")
          },
        ) +
        "\">" +
        @bridge.text(@bridge.invoke(v_status.val, [v_t])) +
        "</small></button>",
      )
    })
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("items")]),
      "innerHTML",
      @bridge.alternative(
        @bridge.call(
          @bridge.call(
            @bridge.list([@bridge.value(true), @bridge.value(false)]),
            "map",
            [
              @bridge.value((v_attention : @bridge.V) => {
                let v_group : @bridge.V = @bridge.call(v_shown, "filter", [
                  @bridge.value((v_t : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.invoke(v_pending.val, [v_t]),
                        v_attention,
                      ),
                    )
                  }),
                ])
                return if @bridge.truth(@bridge.get(v_group, "length")) {
                  @bridge.add(
                    @bridge.value(
                      "<h2>" +
                      @bridge.text(
                        if @bridge.truth(v_attention) {
                          @bridge.value("待处理")
                        } else {
                          @bridge.value("最近工作")
                        },
                      ) +
                      "</h2>",
                    ),
                    @bridge.call(
                      @bridge.call(v_group, "map", [v_row]),
                      "join",
                      [@bridge.value("")],
                    ),
                  )
                } else {
                  @bridge.value("")
                }
              }),
            ],
          ),
          "join",
          [@bridge.value("")],
        ),
        () => {
          @bridge.value(
            "<p class=\"empty\">没有匹配的任务或文件</p><button data-action=\"clear\">清除搜索</button>",
          )
        },
      ),
    )
    |> ignore
    @bridge.invoke(v_icons.val, []) |> ignore
    @bridge.missing
  })
  v_layout.val = @bridge.value(() => {
    let v_side : @bridge.V = @bridge.and_then(
      @bridge.get(v_state.val, "panel"),
      () => {
        @bridge.call(
          @bridge.list([@bridge.value("weekly"), @bridge.value("slides")]),
          "includes",
          [@bridge.get(v_state.val, "id")],
        )
      },
    )
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("layout")]),
      "className",
      @bridge.call(
        @bridge.list([
          if @bridge.truth(v_show_rail.val) {
            @bridge.value("")
          } else {
            @bridge.value("hide-rail")
          },
          if @bridge.truth(v_side) {
            @bridge.value("show-side")
          } else {
            @bridge.value("")
          },
        ]),
        "join",
        [@bridge.value(" ")],
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("rail")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_show_rail.val)),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("sidebar")]),
      "setAttribute",
      [
        @bridge.value("aria-expanded"),
        @bridge.invoke(@bridge.global("String"), [v_show_rail.val]),
      ],
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("inspector")]),
      "hidden",
      @bridge.value(!@bridge.truth(v_side)),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("inspector")]),
      "inert",
      @bridge.and_then(@bridge.get(v_rail_mode.val, "matches"), () => {
        v_show_rail.val
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("stage")]),
      "inert",
      @bridge.alternative(
        @bridge.and_then(@bridge.get(v_sheet_mode.val, "matches"), () => v_side),
        () => {
          @bridge.and_then(@bridge.get(v_rail_mode.val, "matches"), () => {
            v_show_rail.val
          })
        },
      ),
    )
    |> ignore
    @bridge.method_if(
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("tools")]),
        "querySelector",
        [@bridge.value("button[data-action=\"side\"]")],
      ),
      "setAttribute",
      [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.global("String"), [v_side]),
      ],
    )
    |> ignore
    @bridge.missing
  })
  v_toolbar.val = @bridge.value(() => {
    let v_version : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_t : @bridge.V = @bridge.invoke(v_task.val, [])
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("taskName")]),
      "textContent",
      @bridge.get(v_t, "title"),
    )
    |> ignore
    let v_entries : @bridge.V = if @bridge.truth(
        @bridge.get(v_state.val, "decision"),
      ) {
      @bridge.list([
        @bridge.value("saved"),
        @bridge.value("latest"),
        @bridge.value("early"),
      ])
    } else {
      @bridge.list([@bridge.value("latest"), @bridge.value("early")])
    }
    v_version.val = if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_t, "id"), @bridge.value("weekly")),
        ),
      ) {
      @bridge.value(
        "<select id=\"version\" aria-label=\"查看版本\">" +
        @bridge.text(
          @bridge.call(
            @bridge.call(v_entries, "map", [
              @bridge.value((v_id : @bridge.V) => {
                @bridge.value(
                  "<option value=\"" +
                  @bridge.text(v_id) +
                  "\" " +
                  @bridge.text(
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            v_id,
                            @bridge.get(v_state.val, "version"),
                          ),
                        ),
                      ) {
                      @bridge.value("selected")
                    } else {
                      @bridge.value("")
                    },
                  ) +
                  ">" +
                  @bridge.text(@bridge.get(v_versions.val, @bridge.text(v_id))) +
                  "</option>",
                )
              }),
            ]),
            "join",
            [@bridge.value("")],
          ),
        ) +
        "</select>",
      )
    } else {
      @bridge.value("")
    }
    let v_review : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_t, "id"), @bridge.value("weekly")),
        ),
      ) {
      @bridge.value("核对来源")
    } else {
      @bridge.value("导出详情")
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("tools")]),
      "innerHTML",
      @bridge.value(
        "<strong class=\"name\">" +
        @bridge.text(
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_t, "id"), @bridge.value("slides")),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_state.val, "fixed")),
                  )
                },
              ),
            ) {
            @bridge.value("slides.tex")
          } else {
            @bridge.get(v_t, "file")
          },
        ) +
        "</strong>" +
        @bridge.text(v_version.val) +
        "<span class=\"spacer\"></span>\n    " +
        @bridge.text(
          if @bridge.truth(
              @bridge.call(
                @bridge.list([@bridge.value("weekly"), @bridge.value("slides")]),
                "includes",
                [@bridge.get(v_t, "id")],
              ),
            ) {
            @bridge.value(
              "<button data-action=\"side\" data-icon=\"" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_t, "id"),
                        @bridge.value("weekly"),
                      ),
                    ),
                  ) {
                  @bridge.value("compare")
                } else {
                  @bridge.value("info")
                },
              ) +
              "\" title=\"" +
              @bridge.text(v_review) +
              "\" aria-label=\"" +
              @bridge.text(v_review) +
              "\" aria-controls=\"inspector\">" +
              @bridge.text(v_review) +
              "</button>",
            )
          } else {
            @bridge.value("")
          },
        ) +
        "\n    <button data-action=\"download\" data-icon=\"download\" title=\"下载当前示例文本\" aria-label=\"下载当前示例文本\"></button>",
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_table.val = @bridge.value((v_head : @bridge.V, v_rows : @bridge.V) => {
    return @bridge.add(
      @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.value("<table><thead><tr>"),
            @bridge.call(
              @bridge.call(v_head, "map", [
                @bridge.value((v_h : @bridge.V) => {
                  @bridge.value(
                    "<th scope=\"col\">" + @bridge.text(v_h) + "</th>",
                  )
                }),
              ]),
              "join",
              [@bridge.value("")],
            ),
          ),
          @bridge.value("</tr></thead><tbody>"),
        ),
        @bridge.call(
          @bridge.call(v_rows, "map", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.add(
                @bridge.add(
                  @bridge.value("<tr>"),
                  @bridge.call(
                    @bridge.call(v_row, "map", [
                      @bridge.value((v_s : @bridge.V) => {
                        @bridge.value("<td>" + @bridge.text(v_s) + "</td>")
                      }),
                    ]),
                    "join",
                    [@bridge.value("")],
                  ),
                ),
                @bridge.value("</tr>"),
              )
            }),
          ]),
          "join",
          [@bridge.value("")],
        ),
      ),
      @bridge.value("</tbody></table>"),
    )
  })
  v_weekly.val = @bridge.value(() => {
    let v_old : @bridge.V = @bridge.value(
      @bridge.equal(@bridge.get(v_state.val, "version"), @bridge.value("early")),
    )
    let v_revised : @bridge.V = @bridge.value(
      @bridge.equal(@bridge.get(v_state.val, "version"), @bridge.value("saved")),
    )
    let _v_total : @bridge.V = if @bridge.truth(v_old) {
      @bridge.value(24)
    } else if @bridge.truth(v_revised) {
      @bridge.get(v_state.val, "decision")
    } else {
      @bridge.value(32)
    }
    let v_value : @bridge.V = if @bridge.truth(v_old) {
      @bridge.value("24 人参加研讨会")
    } else if @bridge.truth(
        @bridge.and_then(v_revised, () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_state.val, "decision"),
              @bridge.value("32"),
            ),
          )
        }),
      ) {
      @bridge.value("32 人报名，28 人到场")
    } else if @bridge.truth(v_revised) {
      @bridge.value("28 人参加研讨会")
    } else {
      @bridge.value(
        "<button class=\"mention\" data-action=\"cite\" aria-label=\"核对 32 人对应的签到表\">32 人</button>参加研讨会",
      )
    }
    return @bridge.value(
      "<h1>一杯知识 · 第" +
      @bridge.text(
        if @bridge.truth(v_old) {
          @bridge.value("一")
        } else {
          @bridge.value("二")
        },
      ) +
      "周回顾</h1>\n    <div class=\"byline\">周六工作坊　" +
      @bridge.text(
        if @bridge.truth(v_old) {
          @bridge.value("上周定稿")
        } else if @bridge.truth(v_revised) {
          @bridge.value("修订稿")
        } else {
          @bridge.value("本周原稿")
        },
      ) +
      "</div>\n    <p>本周共有 " +
      @bridge.text(v_value) +
      "。" +
      @bridge.text(
        if @bridge.truth(v_old) {
          @bridge.value(
            "大家带来了各自的研究问题，分组整理了资料。",
          )
        } else {
          @bridge.value(
            "我们把现场记录交给没来过的同事，请他们仅凭这份材料复述讨论中的关键判断。",
          )
        },
      ) +
      "</p>\n    <h2>" +
      @bridge.text(
        if @bridge.truth(v_old) {
          @bridge.value("第一次讨论")
        } else {
          @bridge.value("哪些地方最难复述？")
        },
      ) +
      "</h2>\n    <p>" +
      @bridge.text(
        if @bridge.truth(v_old) {
          @bridge.value(
            "大家先列出已知结论，再互相追问证据。最常见的问题是找不到支持原句的材料。",
          )
        } else {
          @bridge.value(
            "读者能说清我们选择了什么方案，却很难解释为什么放弃另外两种。原来的讲稿只留下了最后一次投票，关键的反例还散落在白板照片里。",
          )
        },
      ) +
      "</p>\n    " +
      @bridge.text(
        @bridge.invoke(v_table.val, [
          @bridge.list([
            @bridge.value("环节"),
            if @bridge.truth(v_old) {
              @bridge.value("上周")
            } else {
              @bridge.value("本周")
            },
            @bridge.value("记录方式"),
          ]),
          @bridge.list([
            @bridge.list([
              @bridge.value("案例复盘"),
              if @bridge.truth(v_old) {
                @bridge.value("20 分钟")
              } else {
                @bridge.value("15 分钟")
              },
              @bridge.value("讲稿"),
            ]),
            @bridge.list([
              @bridge.value("分组讨论"),
              if @bridge.truth(v_old) {
                @bridge.value("25 分钟")
              } else {
                @bridge.value("35 分钟")
              },
              @bridge.value("白板照片"),
            ]),
            @bridge.list([
              @bridge.value("交叉核对"),
              if @bridge.truth(v_old) {
                @bridge.value("15 分钟")
              } else {
                @bridge.value("10 分钟")
              },
              @bridge.value("录音摘记"),
            ]),
          ]),
        ]),
      ) +
      "\n    <h2>下次怎么改</h2>\n    <p>" +
      @bridge.text(
        if @bridge.truth(v_old) {
          @bridge.value(
            "换一组同事试读，先找出需要原作者补充说明的句子。",
          )
        } else {
          @bridge.value(
            "每组交稿时附上一条被否决的方案和当时的理由。下一位读者可以从同一页直接找到原始材料。",
          )
        },
      ) +
      "</p>",
    )
  })
  v_content.val = @bridge.value(() => {
    let v_paper : @bridge.V = @bridge.invoke(v__dollar.val, [
      @bridge.value("paper"),
    ])
    let mut v_body : @bridge.V = @bridge.missing
    let checked_5183 = @bridge.get(v_state.val, "id")
    if @bridge.equal(checked_5183, @bridge.value("weekly")) {
      ({
        v_body = @bridge.invoke(v_weekly.val, [])
        v_body
      })
      |> ignore
    } else if @bridge.equal(checked_5183, @bridge.value("slides")) {
      ({
        v_body = if @bridge.truth(@bridge.get(v_state.val, "fixed")) {
          @bridge.value(
            "<h1>第二场研讨会</h1><div class=\"byline\">讲稿摘录 · 已模拟导出</div><h2>怎样写好一份能独立阅读的记录？</h2><p>从同事无法复述的一次讨论开始。请读者圈出结论，然后找回支持结论的原始材料。</p>",
          )
        } else {
          @bridge.value(
            "<h1>第二场研讨会</h1><div class=\"byline\">讲稿源文件 · 草稿已保留</div><pre>16  &#92;begin{frame}{交叉核对}\n17    &#92;centering\n<mark>18    &#92;includegraphics{board.png}</mark>\n19  &#92;end{frame}</pre>",
          )
        }
        v_body
      })
      |> ignore
    } else if @bridge.equal(checked_5183, @bridge.value("notes")) {
      ({
        v_body = @bridge.value(
          "<h1>现场笔记</h1><div class=\"byline\">工作坊 · 周六</div><h2>第一轮试读</h2><p>读者在第三页停下来，问为什么没有选择最早提出的方案。补充白板照片和现场讨论摘录。</p><h2>待补充</h2><p>请两位没有参会的同事试读，不给他们发幻灯片。</p>",
        )
        v_body
      })
      |> ignore
    } else if @bridge.equal(checked_5183, @bridge.value("lesson")) {
      ({
        v_body = @bridge.value(
          "<h1>从口头讨论到独立成稿</h1><h2>第一节 · 还原决策</h2><p>把现场录音中的论点、反例和被否决的方案放在一起。</p><h2>第二节 · 交叉核对</h2><p>将稿件交给没有参加过讨论的人，记录第一次需要口头补充的位置。</p>",
        )
        v_body
      })
      |> ignore
    } else if @bridge.equal(checked_5183, @bridge.value("feedback")) {
      ({
        v_body = @bridge.add(
          @bridge.value(
            "<h1>课后反馈</h1><div class=\"byline\">12 月 7 日 · 匿名反馈</div>",
          ),
          @bridge.invoke(v_table.val, [
            @bridge.list([
              @bridge.value("分组"),
              @bridge.value("有效反馈"),
              @bridge.value("建议增加案例"),
            ]),
            @bridge.list([
              @bridge.list([
                @bridge.value("第一组"),
                @bridge.value("8"),
                @bridge.value("5"),
              ]),
              @bridge.list([
                @bridge.value("第二组"),
                @bridge.value("7"),
                @bridge.value("6"),
              ]),
              @bridge.list([
                @bridge.value("第三组"),
                @bridge.value("6"),
                @bridge.value("4"),
              ]),
            ]),
          ]),
        )
        v_body
      })
      |> ignore
    }
    @bridge.put(
      v_paper,
      "innerHTML",
      @bridge.add(
        @bridge.add(@bridge.value("<article>"), v_body),
        @bridge.value("</article>"),
      ),
    )
    |> ignore
    @bridge.put(
      v_paper,
      "scrollTop",
      @bridge.alternative(
        @bridge.get(
          @bridge.get(v_state.val, "positions"),
          @bridge.text(@bridge.invoke(v_position.val, [])),
        ),
        () => @bridge.value(0),
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_panel.val = @bridge.value(() => {
    let v_issue : @bridge.V = @bridge.value(
      @bridge.equal(@bridge.get(v_state.val, "id"), @bridge.value("slides")),
    )
    let v_title : @bridge.V = if @bridge.truth(v_issue) {
      @bridge.value("导出详情")
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state.val, "version"),
            @bridge.value("early"),
          ),
        ),
      ) {
      @bridge.value("签到记录")
    } else {
      @bridge.value("参会人数")
    }
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("inspector")]),
      "setAttribute",
      [@bridge.value("aria-label"), v_title],
    )
    |> ignore
    let mut v_body : @bridge.V = @bridge.missing
    if @bridge.truth(v_issue) {
      ({
        v_body = if @bridge.truth(@bridge.get(v_state.val, "fixed")) {
          @bridge.value(
            "<h3 class=\"ok\">模拟导出完成</h3><p>沿用了原稿与已保存的图片。</p><button data-task=\"weekly\" data-icon=\"history\">回到周报</button>",
          )
        } else {
          @bridge.value(
            "<h3>缺少 board.png</h3><p>第 18 行引用了已移动的图片。原稿和上一次预览已保留。</p><div class=\"change\"><small>找到同名文件</small><strong>figures/board.png</strong></div><button class=\"primary\" data-action=\"fix\">改用此路径并重试</button>",
          )
        }
        v_body
      })
      |> ignore
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state.val, "version"),
            @bridge.value("early"),
          ),
        ),
      ) {
      ({
        v_body = @bridge.value(
          "<h3>上周签到 24 人</h3><p>与原稿一致。</p><button data-action=\"latest\" data-icon=\"history\">回到本周</button>",
        )
        v_body
      })
      |> ignore
    } else {
      let v_selected : @bridge.V = @bridge.get(v_state.val, "decision")
      ({
        v_body = @bridge.value(
          "<h3>" +
          @bridge.text(
            if @bridge.truth(v_selected) {
              @bridge.value("已核对参会人数")
            } else {
              @bridge.value("参会人数有出入")
            },
          ) +
          "</h3>\n      <p>" +
          @bridge.text(
            if @bridge.truth(v_selected) {
              @bridge.value("已另存草稿，原稿未更改。")
            } else {
              @bridge.value("原稿把报名人数写成了到场人数。")
            },
          ) +
          "</p>\n      <div class=\"change\"><div><span>本周原稿</span><span><del>32 人</del></span></div>\n        <div><span>" +
          @bridge.text(
            if @bridge.truth(v_selected) {
              @bridge.value("核对后草稿")
            } else {
              @bridge.value("按实际签到")
            },
          ) +
          "</span><ins>" +
          @bridge.text(
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_selected, @bridge.value("32"))),
              ) {
              @bridge.value("32 人报名，28 人到场")
            } else {
              @bridge.value("28 人")
            },
          ) +
          "</ins></div></div>\n      <details open><summary>attendance.csv</summary>\n        " +
          @bridge.text(
            @bridge.invoke(v_table.val, [
              @bridge.list([
                @bridge.value("场次"),
                @bridge.value("报名"),
                @bridge.value("签到"),
              ]),
              @bridge.list([
                @bridge.list([
                  @bridge.value("上午"),
                  @bridge.value("18"),
                  @bridge.value("16"),
                ]),
                @bridge.list([
                  @bridge.value("下午"),
                  @bridge.value("14"),
                  @bridge.value("12"),
                ]),
                @bridge.list([
                  @bridge.value("合计"),
                  @bridge.value("32"),
                  @bridge.value("28"),
                ]),
              ]),
            ]),
          ) +
          "\n        <small>12 月 12 日　签到记录</small>\n      </details>\n      " +
          @bridge.text(
            if @bridge.truth(v_selected) {
              @bridge.value(
                "<div class=\"actions\"><button data-action=\"switch\" data-icon=\"compare\">" +
                @bridge.text(
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_state.val, "version"),
                          @bridge.value("saved"),
                        ),
                      ),
                    ) {
                    @bridge.value("对照原稿")
                  } else {
                    @bridge.value("查看核对后草稿")
                  },
                ) +
                "</button><button data-action=\"undo\">撤销核对</button></div>",
              )
            } else {
              @bridge.value(
                "<div class=\"actions\"><button data-action=\"use\" class=\"primary\">改为 28 人</button><button data-action=\"keep\">同时写入报名数</button></div>",
              )
            },
          ) +
          "",
        )
        v_body
      })
      |> ignore
    }
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("inspector")]),
      "innerHTML",
      @bridge.value(
        "<div class=\"panel-title\"><h2>" +
        @bridge.text(v_title) +
        "</h2><button data-icon=\"close\" data-action=\"close\" aria-label=\"关闭详情\" title=\"关闭详情\"></button></div><div class=\"body\">" +
        @bridge.text(v_body) +
        "</div>",
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_render.val = @bridge.value(() => {
    @bridge.invoke(v_list.val, []) |> ignore
    @bridge.invoke(v_toolbar.val, []) |> ignore
    @bridge.invoke(v_content.val, []) |> ignore
    @bridge.invoke(v_panel.val, []) |> ignore
    @bridge.invoke(v_icons.val, []) |> ignore
    @bridge.invoke(v_layout.val, []) |> ignore
    @bridge.missing
  })
  v_jump.val = @bridge.value((
    v_id : @bridge.V,
    v_version : @bridge.V,
    v_side : @bridge.V,
  ) => {
    @bridge.invoke(@bridge.global("clearTimeout"), [v_timer.val]) |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("live")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "positions"),
      @bridge.text(@bridge.invoke(v_position.val, [])),
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("paper")]),
        "scrollTop",
      ),
    )
    |> ignore
    @bridge.call(v_remembered.val, "set", [
      @bridge.get(v_state.val, "id"),
      @bridge.get(v_state.val, "version"),
    ])
    |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      v_state.val,
      @bridge.object([("id", v_id), ("version", v_version), ("panel", v_side)]),
    ])
    |> ignore
    if @bridge.truth(@bridge.get(v_rail_mode.val, "matches")) {
      ({
        v_show_rail.val = @bridge.value(false)
        v_show_rail.val
      })
      |> ignore
    }
    @bridge.call(v_remembered.val, "set", [v_id, v_version]) |> ignore
    @bridge.invoke(v_render.val, []) |> ignore
    if @bridge.truth(
        @bridge.and_then(@bridge.get(v_sheet_mode.val, "matches"), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.invoke(v__dollar.val, [@bridge.value("inspector")]),
                "hidden",
              ),
            ),
          )
        }),
      ) {
      @bridge.call(
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("inspector")]),
          "querySelector",
          [@bridge.value("button")],
        ),
        "focus",
        [],
      )
      |> ignore
    } else {
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("paper")]),
        "focus",
        [@bridge.object([("preventScroll", @bridge.value(true))])],
      )
      |> ignore
    }
    @bridge.missing
  })
  v_close_panel.val = @bridge.value(() => {
    @bridge.put(v_state.val, "panel", @bridge.value(false)) |> ignore
    @bridge.invoke(v_layout.val, []) |> ignore
    @bridge.method_if(
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("tools")]),
        "querySelector",
        [@bridge.value("[data-action=\"side\"]")],
      ),
      "focus",
      [],
    )
    |> ignore
    @bridge.missing
  })
  v__dollar.val = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(@bridge.global("document"), "getElementById", [v_id])
  })
  v_tasks.val = @bridge.list([
    @bridge.object([
      ("id", @bridge.value("weekly")),
      ("title", @bridge.value("研讨会周报")),
      ("file", @bridge.value("weekly.md")),
      ("icon", @bridge.value("review")),
    ]),
    @bridge.object([
      ("id", @bridge.value("slides")),
      ("title", @bridge.value("讲稿导出")),
      ("file", @bridge.value("slides.pdf")),
      ("icon", @bridge.value("failed")),
    ]),
    @bridge.object([
      ("id", @bridge.value("notes")),
      ("title", @bridge.value("整理现场笔记")),
      ("file", @bridge.value("notes.md")),
      ("icon", @bridge.value("edit")),
    ]),
    @bridge.object([
      ("id", @bridge.value("lesson")),
      ("title", @bridge.value("课程提纲")),
      ("file", @bridge.value("outline.md")),
      ("icon", @bridge.value("book")),
    ]),
    @bridge.object([
      ("id", @bridge.value("feedback")),
      ("title", @bridge.value("课后反馈")),
      ("file", @bridge.value("feedback.csv")),
      ("icon", @bridge.value("files")),
    ]),
  ])
  let v_initial : @bridge.V = @bridge.value(() => {
    @bridge.object([
      ("id", @bridge.value("weekly")),
      ("version", @bridge.value("latest")),
      ("decision", @bridge.value("")),
      ("fixed", @bridge.value(false)),
      ("panel", @bridge.value(true)),
      ("positions", @bridge.object([])),
    ])
  })
  v_rail_mode.val = @bridge.invoke(@bridge.global("matchMedia"), [
    @bridge.value("(max-width:900px)"),
  ])
  v_sheet_mode.val = @bridge.invoke(@bridge.global("matchMedia"), [
    @bridge.value("(max-width:690px)"),
  ])
  v_state.val = @bridge.invoke(v_initial, [])
  v_show_rail.val = @bridge.value(
    !@bridge.truth(@bridge.get(v_rail_mode.val, "matches")),
  )
  v_timer.val = @bridge.missing
  v_task.val = @bridge.value(() => {
    @bridge.call(v_tasks.val, "find", [
      @bridge.value((v_t : @bridge.V) => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_t, "id"), @bridge.get(v_state.val, "id")),
        )
      }),
    ])
  })
  v_position.val = @bridge.value(() => {
    @bridge.add(
      @bridge.add(@bridge.get(v_state.val, "id"), @bridge.value("/")),
      @bridge.get(v_state.val, "version"),
    )
  })
  v_remembered.val = @bridge.construct(@bridge.global("Map"), [])
  v_pending.val = @bridge.value((v_t : @bridge.V) => {
    @bridge.call(
      @bridge.list([@bridge.value("待核对"), @bridge.value("导出失败")]),
      "includes",
      [@bridge.invoke(v_status.val, [v_t])],
    )
  })
  v_versions.val = @bridge.object([
    ("latest", @bridge.value("12 月 12 日")),
    ("early", @bridge.value("12 月 5 日")),
    ("saved", @bridge.value("核对后草稿")),
  ])
  @bridge.put(
    @bridge.invoke(v__dollar.val, [@bridge.value("sidebar")]),
    "onclick",
    @bridge.value(() => {
      ({
        v_show_rail.val = @bridge.value(!@bridge.truth(v_show_rail.val))
        v_show_rail.val
      })
      |> ignore
      @bridge.invoke(v_layout.val, []) |> ignore
      if @bridge.truth(v_show_rail.val) {
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("query")]),
          "focus",
          [],
        )
        |> ignore
      }
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(v__dollar.val, [@bridge.value("reset")]),
    "onclick",
    @bridge.value(() => {
      @bridge.call(v_remembered.val, "clear", []) |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("query")]),
        "value",
        @bridge.value(""),
      )
      |> ignore
      ({
        v_state.val = @bridge.invoke(v_initial, [])
        v_state.val
      })
      |> ignore
      ({
        v_show_rail.val = @bridge.value(
          !@bridge.truth(@bridge.get(v_rail_mode.val, "matches")),
        )
        v_show_rail.val
      })
      |> ignore
      @bridge.put(
        v_state.val,
        "panel",
        @bridge.value(!@bridge.truth(@bridge.get(v_sheet_mode.val, "matches"))),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      @bridge.invoke(v_notices.val, [@bridge.value("已还原示例")])
      |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(v__dollar.val, [@bridge.value("query")]),
    "oninput",
    v_list.val,
  )
  |> ignore
  @bridge.put(
    @bridge.invoke(v__dollar.val, [@bridge.value("tools")]),
    "onchange",
    @bridge.value((v_e : @bridge.V) => {
      @bridge.invoke(v_jump.val, [
        @bridge.value("weekly"),
        @bridge.get(@bridge.get(v_e, "target"), "value"),
        @bridge.get(v_state.val, "panel"),
      ])
    }),
  )
  |> ignore
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("click"),
    @bridge.value((v_e : @bridge.V) => {
      let v_b : @bridge.V = @bridge.call(
        @bridge.get(v_e, "target"),
        "closest",
        [@bridge.value("button")],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_b))) {
        return @bridge.missing
      }
      if @bridge.truth(@bridge.get(@bridge.get(v_b, "dataset"), "task")) {
        let v_id : @bridge.V = @bridge.get(@bridge.get(v_b, "dataset"), "task")
        @bridge.invoke(v_jump.val, [
          v_id,
          @bridge.alternative(@bridge.call(v_remembered.val, "get", [v_id]), () => {
            @bridge.value("latest")
          }),
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(@bridge.get(v_sheet_mode.val, "matches")),
            ),
            () => {
              @bridge.call(
                @bridge.list([@bridge.value("weekly"), @bridge.value("slides")]),
                "includes",
                [v_id],
              )
            },
          ),
        ])
        |> ignore
        return @bridge.missing
      }
      let checked_9216 = @bridge.get(@bridge.get(v_b, "dataset"), "action")
      if @bridge.equal(checked_9216, @bridge.value("close")) {
        @bridge.invoke(v_close_panel.val, []) |> ignore
      } else if @bridge.equal(checked_9216, @bridge.value("cite")) {
        @bridge.put(v_state.val, "panel", @bridge.value(true)) |> ignore
        @bridge.invoke(v_layout.val, []) |> ignore
        @bridge.put(
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("inspector")]),
            "querySelector",
            [@bridge.value("details")],
          ),
          "open",
          @bridge.value(true),
        )
        |> ignore
        @bridge.call(
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("inspector")]),
            "querySelector",
            [@bridge.value("summary")],
          ),
          "focus",
          [],
        )
        |> ignore
      } else if @bridge.equal(checked_9216, @bridge.value("side")) {
        if @bridge.truth(@bridge.get(v_state.val, "panel")) {
          @bridge.invoke(v_close_panel.val, []) |> ignore
        } else {
          @bridge.put(v_state.val, "panel", @bridge.value(true)) |> ignore
          @bridge.invoke(v_layout.val, []) |> ignore
          @bridge.call(
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("inspector")]),
              "querySelector",
              [@bridge.value("button")],
            ),
            "focus",
            [],
          )
          |> ignore
        }
      } else if @bridge.equal(checked_9216, @bridge.value("use")) ||
        @bridge.equal(checked_9216, @bridge.value("keep")) {
        @bridge.put(
          v_state.val,
          "decision",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_b, "dataset"), "action"),
                  @bridge.value("use"),
                ),
              ),
            ) {
            @bridge.value("28")
          } else {
            @bridge.value("32")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_state.val, "positions"),
          @bridge.text(@bridge.value("weekly/saved")),
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("paper")]),
            "scrollTop",
          ),
        )
        |> ignore
        @bridge.invoke(v_jump.val, [
          @bridge.value("weekly"),
          @bridge.value("saved"),
          @bridge.value(
            !@bridge.truth(@bridge.get(v_sheet_mode.val, "matches")),
          ),
        ])
        |> ignore
        @bridge.invoke(v_notices.val, [
          @bridge.value("已保存核对后的示例草稿"),
        ])
        |> ignore
      } else if @bridge.equal(checked_9216, @bridge.value("switch")) {
        @bridge.invoke(v_jump.val, [
          @bridge.value("weekly"),
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state.val, "version"),
                  @bridge.value("saved"),
                ),
              ),
            ) {
            @bridge.value("latest")
          } else {
            @bridge.value("saved")
          },
          @bridge.value(true),
        ])
        |> ignore
      } else if @bridge.equal(checked_9216, @bridge.value("latest")) {
        @bridge.invoke(v_jump.val, [
          @bridge.value("weekly"),
          if @bridge.truth(@bridge.get(v_state.val, "decision")) {
            @bridge.value("saved")
          } else {
            @bridge.value("latest")
          },
          @bridge.value(true),
        ])
        |> ignore
      } else if @bridge.equal(checked_9216, @bridge.value("undo")) {
        @bridge.put(v_state.val, "decision", @bridge.value("")) |> ignore
        @bridge.invoke(v_jump.val, [
          @bridge.value("weekly"),
          @bridge.value("latest"),
          @bridge.value(true),
        ])
        |> ignore
      } else if @bridge.equal(checked_9216, @bridge.value("fix")) {
        @bridge.put(v_state.val, "fixed", @bridge.value(true)) |> ignore
        @bridge.invoke(v_jump.val, [
          @bridge.value("slides"),
          @bridge.value("latest"),
          @bridge.value(
            !@bridge.truth(@bridge.get(v_sheet_mode.val, "matches")),
          ),
        ])
        |> ignore
        @bridge.invoke(v_notices.val, [
          @bridge.value("已用示例图片模拟导出"),
        ])
        |> ignore
      } else if @bridge.equal(checked_9216, @bridge.value("clear")) {
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("query")]),
          "value",
          @bridge.value(""),
        )
        |> ignore
        @bridge.invoke(v_list.val, []) |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("query")]),
          "focus",
          [],
        )
        |> ignore
      } else if @bridge.equal(checked_9216, @bridge.value("download")) {
        let v_a : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("a")],
        )
        let v_url : @bridge.V = @bridge.call(
          @bridge.global("URL"),
          "createObjectURL",
          [
            @bridge.construct(@bridge.global("Blob"), [
              @bridge.list([
                @bridge.get(
                  @bridge.invoke(v__dollar.val, [@bridge.value("paper")]),
                  "innerText",
                ),
              ]),
              @bridge.object([
                ("type", @bridge.value("text/plain;charset=UTF-8")),
              ]),
            ]),
          ],
        )
        @bridge.put(v_a, "href", v_url) |> ignore
        @bridge.put(
          v_a,
          "download",
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.get(@bridge.invoke(v_task.val, []), "title"),
                @bridge.value("-"),
              ),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_state.val, "id"),
                      @bridge.value("weekly"),
                    ),
                  ),
                ) {
                @bridge.get(
                  v_versions.val,
                  @bridge.text(@bridge.get(v_state.val, "version")),
                )
              } else {
                @bridge.value("示例")
              },
            ),
            @bridge.value(".txt"),
          ),
        )
        |> ignore
        @bridge.call(v_a, "click", []) |> ignore
        @bridge.invoke(@bridge.global("setTimeout"), [
          @bridge.value(() => {
            @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
          }),
          @bridge.value(2000),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("keydown"),
    @bridge.value((v_e : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_e, "key"), @bridge.value("Escape")),
          ),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_rail_mode.val, "matches"), () => {
            v_show_rail.val
          }),
        ) {
        ({
          v_show_rail.val = @bridge.value(false)
          v_show_rail.val
        })
        |> ignore
        @bridge.invoke(v_layout.val, []) |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("sidebar")]),
          "focus",
          [],
        )
        |> ignore
      } else if @bridge.truth(@bridge.get(v_state.val, "panel")) {
        @bridge.invoke(v_close_panel.val, []) |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.put(
    v_rail_mode.val,
    "onchange",
    @bridge.value(() => {
      ({
        v_show_rail.val = @bridge.value(
          !@bridge.truth(@bridge.get(v_rail_mode.val, "matches")),
        )
        v_show_rail.val
      })
      |> ignore
      @bridge.invoke(v_layout.val, []) |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.put(
    v_sheet_mode.val,
    "onchange",
    @bridge.value(() => {
      @bridge.put(
        v_state.val,
        "panel",
        @bridge.value(!@bridge.truth(@bridge.get(v_sheet_mode.val, "matches"))),
      )
      |> ignore
      @bridge.invoke(v_layout.val, []) |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.put(
    v_state.val,
    "panel",
    @bridge.value(!@bridge.truth(@bridge.get(v_sheet_mode.val, "matches"))),
  )
  |> ignore
  @bridge.invoke(v_render.val, []) |> ignore
  @bridge.object([])
}
