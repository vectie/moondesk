///|
/// scripts/work_continuity_smoke.mjs
// The Playwright entry runs as a JS Promise with no MoonBit cancellation source.
// Always await teardown of the isolated browser and fixture server.
#warnings("-98")
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_book : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_original : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_screenshot : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_unused_port : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_wait_for_server : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_stop : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_town_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_test_report_from_desk : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_test_word_from_desk : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_test_pack_recovery : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_test_schedule : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_test_resumed_navigation : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_test_code : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_child : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_browser : Ref[@bridge.V] = Ref(@bridge.missing)
    v_unused_port.val = @bridge.value(() => {
      @bridge.promise(() => {
        let v_port : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_server : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "createServer"),
          [],
        )
        @bridge.checked_call(v_server, "listen", [
          @bridge.value(0),
          @bridge.value("127.0.0.1"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "once"), [
            v_server,
            @bridge.value("listening"),
          ]),
        )
        |> ignore
        v_port.val = @bridge.checked_invoke(@bridge.global("String"), [
          @bridge.get(@bridge.checked_call(v_server, "address", []), "port"),
        ])
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_done : @bridge.V) => {
              @bridge.call(v_server, "close", [v_done])
            }),
          ]),
        )
        |> ignore
        return v_port.val
      })
    })
    v_wait_for_server.val = @bridge.value((
      v_child : @bridge.V,
      v_url : @bridge.V,
    ) => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "once"), [
            v_child,
            @bridge.value("spawn"),
          ]),
        )
        |> ignore
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(@bridge.compare(v_i, @bridge.value(160), "<")),
                ) {
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_child, "exitCode"),
              @bridge.null_value,
              @bridge.value("fixture service exited"),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(
                      @bridge.checked_invoke(@bridge.global("fetch"), [
                        v_url,
                        @bridge.object([
                          (
                            "signal",
                            @bridge.checked_call(
                              @bridge.global("AbortSignal"),
                              "timeout",
                              [@bridge.value(3000)],
                            ),
                          ),
                        ]),
                      ]),
                      "then",
                      [
                        @bridge.value((v_r : @bridge.V) => {
                          @bridge.get(v_r, "ok")
                        }),
                      ],
                    ),
                    "catch",
                    [@bridge.value(() => @bridge.value(false))],
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "delay"), [
                @bridge.value(100),
              ]),
            )
            |> ignore
            ({
              let prior = v_i
              ({
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              })
              |> ignore
              prior
            })
            |> ignore
          }
        }
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.add(@bridge.value("Fixture did not start at "), v_url),
          ]),
        )
      })
    })
    v_stop.val = @bridge.value((v_child : @bridge.V) => {
      @bridge.promise(() => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_child, "pid"))),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_child, "exitCode"),
                      @bridge.null_value,
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_child, "signalCode"),
                    @bridge.null_value,
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_exited : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "once"),
          [v_child, @bridge.value("exit")],
        )
        @bridge.checked_call(v_child, "kill", [@bridge.value("SIGTERM")])
        |> ignore
        @bridge.resolve(v_exited) |> ignore
        @bridge.missing
      })
    })
    v_test_report_from_desk.val = @bridge.value((
      v_browser : @bridge.V,
      v_host : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_page : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_browser, "newPage", [
            @bridge.object([
              (
                "viewport",
                @bridge.object([
                  ("width", @bridge.value(1280)),
                  ("height", @bridge.value(780)),
                ]),
              ),
            ]),
          ]),
        )
        @bridge.checked_call(v_page, "setDefaultTimeout", [@bridge.value(45000)])
        |> ignore
        let v_report : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "join"),
          [v_book.val, @bridge.value("wiki/周报.md")],
        )
        let v_attendance : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "join"),
          [v_book.val, @bridge.value("raw/december/报名与到场.csv")],
        )
        let v_original : @bridge.V = @bridge.value(
          "# 开放日周报\n\n两场活动共报名 32 人，到场 27 人。\n\n材料费 450 元。\n",
        )
        let v_figures : @bridge.V = @bridge.value(
          "场次,报名,到场\n上午,16,13\n下午,16,15\n",
        )
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
            @bridge.checked_invoke(@bridge.get(bindings, "dirname"), [
              v_attendance,
            ]),
            @bridge.object([("recursive", @bridge.value(true))]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            v_report, v_original,
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            v_attendance, v_figures,
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            @bridge.checked_invoke(@bridge.get(bindings, "join"), [
              v_book.val,
              @bridge.value("raw/预算.tsv"),
            ]),
            @bridge.value("类别\t金额\n印刷\t315\n名牌\t100\n"),
          ]),
        )
        |> ignore
        let v_view : @bridge.V = @bridge.checked_call(v_page, "locator", [
          @bridge.value(".work-versions"),
        ])
        let v_row : @bridge.V = @bridge.value((v_text : @bridge.V) => {
          @bridge.call(
            @bridge.call(
              @bridge.call(v_page, "locator", [@bridge.value(".desk-file-row")]),
              "filter",
              [@bridge.object([("hasText", v_text)])],
            ),
            "first",
            [],
          )
        })
        let v_check : @bridge.V = @bridge.value((v_value : @bridge.V) => {
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.call(v_page, "locator", [
                  @bridge.value("button.work-number"),
                ]),
                "filter",
                [
                  @bridge.object([
                    (
                      "hasText",
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.add(
                          @bridge.add(@bridge.value("^"), v_value),
                          @bridge.value("$"),
                        ),
                      ]),
                    ),
                  ]),
                ],
              ),
              "first",
              [],
            ),
            "click",
            [],
          )
        })
        let v_choose : @bridge.V = @bridge.value((v_name : @bridge.V) => {
          @bridge.call(
            @bridge.call(
              @bridge.call(v_view, "locator", [@bridge.value(".version-file")]),
              "filter",
              [@bridge.object([("hasText", v_name)])],
            ),
            "click",
            [],
          )
        })
        let v_close : @bridge.V = @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_page, "keyboard"), "press", [
                @bridge.value("Escape"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_view, "waitFor", [
                @bridge.object([("state", @bridge.value("detached"))]),
              ]),
            )
            |> ignore
            @bridge.missing
          })
        })
        let v_save : @bridge.V = @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_view, "locator", [
                  @bridge.value(".version-changes .primary-button"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_view, "locator", [
                  @bridge.value("details.version-rule summary"),
                ]),
                "waitFor",
                [],
              ),
            )
            |> ignore
            @bridge.missing
          })
        })
        {
          defer @bridge.resolve(@bridge.checked_call(v_page, "close", []))
            |> ignore
          match
            @bridge.attempt_async(() => {
              @bridge.resolve(
                @bridge.checked_call(v_page, "goto", [
                  @bridge.add(
                    v_host,
                    @bridge.value(
                      "/?workspace=book-weekly&locale=zh-Hans&activity=desk",
                    ),
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_invoke(v_row, [@bridge.value("知识库")]),
                  "dblclick",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_invoke(v_row, [@bridge.value("周报.md")]),
                  "dblclick",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check, [@bridge.value("27")]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_choose, [@bridge.value("原始资料")]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_choose, [@bridge.value("december")]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_choose, [
                  @bridge.value("报名与到场.csv"),
                ]),
              )
              |> ignore
              let v_column : @bridge.V = @bridge.checked_call(
                v_view,
                "locator",
                [@bridge.value("select[aria-label=\"列\"]")],
              )
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(v_column, "inputValue", []),
                ),
                @bridge.value(""),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value(".version-changes .primary-button"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_column, "selectOption", [
                  @bridge.object([("label", @bridge.value("到场"))]),
                ]),
              )
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value(".version-changes textarea"),
                    ]),
                    "inputValue",
                    [],
                  ),
                ),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("报名 32 人，到场 28 人"),
                  @bridge.value(""),
                ]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_screenshot.val, [
                  v_page,
                  @bridge.value("attendance"),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_save, [])) |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_close, [])) |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check, [@bridge.value("450")]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_choose, [@bridge.value("原始资料")]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "setViewportSize", [
                  @bridge.object([
                    ("width", @bridge.value(390)),
                    ("height", @bridge.value(812)),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_screenshot.val, [
                  v_page,
                  @bridge.value("browse-tables"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_choose, [@bridge.value("预算.tsv")]),
              )
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value(".version-evidence"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value(".version-changes textarea"),
                    ]),
                    "inputValue",
                    [],
                  ),
                ),
                @bridge.value("材料费 415 元。"),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                @bridge.resolve(
                  @bridge.checked_call(v_view, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                  ]),
                ),
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_save, [])) |> ignore
              let v_expected : @bridge.V = @bridge.checked_call(
                @bridge.checked_call(v_original, "replace", [
                  @bridge.value("27"),
                  @bridge.value("28"),
                ]),
                "replace",
                [@bridge.value("450"), @bridge.value("415")],
              )
              let group_4729 : @bridge.V = @bridge.resolve(
                @bridge.checked_call(@bridge.global("Promise"), "all", [
                  @bridge.list([
                    @bridge.checked_call(v_page, "waitForEvent", [
                      @bridge.value("download"),
                    ]),
                    @bridge.checked_call(
                      @bridge.checked_call(v_view, "locator", [
                        @bridge.value(
                          "button[aria-label=\"导出所选版本\"]",
                        ),
                      ]),
                      "click",
                      [],
                    ),
                  ]),
                ]),
              )
              let v_file : @bridge.V = @bridge.get(group_4729, "0")
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.checked_call(v_file, "suggestedFilename", []),
                @bridge.value("周报.md"),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                    @bridge.resolve(@bridge.checked_call(v_file, "path", [])),
                    @bridge.value("utf8"),
                  ]),
                ),
                v_expected,
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                    v_report,
                    @bridge.value("utf8"),
                  ]),
                ),
                v_expected,
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "getByTestId", [
                      @bridge.value("document-toolbox"),
                    ]),
                    "getByRole",
                    [
                      @bridge.value("button"),
                      @bridge.object([
                        ("name", @bridge.value("关闭文档工具")),
                      ]),
                    ],
                  ),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_view, "waitFor", [
                  @bridge.object([("state", @bridge.value("detached"))]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "setViewportSize", [
                  @bridge.object([
                    ("width", @bridge.value(1280)),
                    ("height", @bridge.value(780)),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
                  v_attendance,
                  @bridge.checked_call(v_figures, "replace", [
                    @bridge.value("15"),
                    @bridge.value("14"),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_page, "reload", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_check, [@bridge.value("28")]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value(".version-evidence"),
                    ]),
                    "getByText",
                    [
                      @bridge.value("28 → 27"),
                      @bridge.object([("exact", @bridge.value(true))]),
                    ],
                  ),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(v_column, "inputValue", []),
                ),
                @bridge.value("2"),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_view, "locator", [
                    @bridge.value("select[aria-label=\"待核对的数字\"]"),
                  ]),
                  "selectOption",
                  [@bridge.object([("index", @bridge.value(0))])],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value(".version-file"),
                    ]),
                    "first",
                    [],
                  ),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value(".version-evidence"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_view, "locator", [
                      @bridge.value(".version-changes .primary-button"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value(
                  "Verified Desk → report → CSV and TSV revisions → export → reopen → changed source.",
                ),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.resolve(
                @bridge.checked_invoke(v_screenshot.val, [
                  v_page,
                  @bridge.value("failed-from-desk"),
                ]),
              )
              |> ignore
              return @bridge.invalid(v_error)
            }
          }
        }
        @bridge.missing
      })
    })
    v_test_word_from_desk.val = @bridge.value((
      v_browser : @bridge.V,
      v_host : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_file : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "join"),
          [v_book.val, @bridge.value("wiki/会议纪要.docx")],
        )
        let v_bytes : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../ui/rabbita-desk/fixtures/moonleaf/sample.docx"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
          ]),
        )
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            v_file, v_bytes,
          ]),
        )
        |> ignore
        let v_page : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_browser, "newPage", [
            @bridge.object([
              (
                "viewport",
                @bridge.object([
                  ("width", @bridge.value(1280)),
                  ("height", @bridge.value(780)),
                ]),
              ),
            ]),
          ]),
        )
        @bridge.checked_call(v_page, "setDefaultTimeout", [@bridge.value(45000)])
        |> ignore
        let v_errors : @bridge.V = @bridge.list([])
        @bridge.checked_call(v_page, "on", [
          @bridge.value("pageerror"),
          @bridge.value((v_e : @bridge.V) => {
            @bridge.call(v_errors, "push", [@bridge.get(v_e, "message")])
          }),
        ])
        |> ignore
        let v_row : @bridge.V = @bridge.value((v_text : @bridge.V) => {
          @bridge.call(
            @bridge.call(
              @bridge.call(v_page, "locator", [@bridge.value(".desk-file-row")]),
              "filter",
              [@bridge.object([("hasText", v_text)])],
            ),
            "first",
            [],
          )
        })
        let v_word : @bridge.V = @bridge.checked_call(v_page, "getByTestId", [
          @bridge.value("wiki-docx-document"),
        ])
        let v_heading : @bridge.V = @bridge.checked_call(v_word, "locator", [
          @bridge.value("[data-paragraph=\"0\"]"),
        ])
        let v_editable : @bridge.V = @bridge.checked_call(v_word, "locator", [
          @bridge.value(
            "[data-paragraph=\"0\"][contenteditable=\"plaintext-only\"]",
          ),
        ])
        let v_edit : @bridge.V = @bridge.checked_call(v_page, "getByTestId", [
          @bridge.value("wiki-edit-office"),
        ])
        let v_save : @bridge.V = @bridge.checked_call(v_page, "getByTestId", [
          @bridge.value("wiki-docx-save"),
        ])
        let v_prefix : @bridge.V = @bridge.value((v_text : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.resolve(@bridge.checked_call(v_edit, "click", [])) |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_editable, "press", [
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.global("process"), "platform"),
                        @bridge.value("darwin"),
                      ),
                    ),
                  ) {
                  @bridge.value("Meta+ArrowLeft")
                } else {
                  @bridge.value("Home")
                },
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_editable, "pressSequentially", [v_text]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("[data-testid=\"wiki-docx-save\"]:enabled"),
                ]),
                "waitFor",
                [],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_heading, "textContent", []),
              ),
              @bridge.add(v_text, @bridge.value("你好 MoonLeaf1")),
            ])
            |> ignore
            @bridge.missing
          })
        })
        let v_verify : @bridge.V = @bridge.value((v_title : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_word, "locator", [@bridge.value("mfrac")]),
                "waitFor",
                [],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_heading, "textContent", []),
              ),
              @bridge.add(v_title, @bridge.value("1")),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_heading, "locator", [
                    @bridge.value("sup"),
                  ]),
                  "textContent",
                  [],
                ),
              ),
              @bridge.value("1"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_word, "locator", [
                    @bridge.value("mfrac"),
                  ]),
                  "textContent",
                  [],
                ),
              ),
              @bridge.value("12"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_word, "locator", [
                    @bridge.value("ol li"),
                  ]),
                  "textContent",
                  [],
                ),
              ),
              @bridge.value("Note"),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_word, "getByAltText", [
                  @bridge.value("Cropped equation figure"),
                ]),
                "waitFor",
                [],
              ),
            )
            |> ignore
            @bridge.missing
          })
        })
        {
          defer @bridge.resolve(@bridge.checked_call(v_page, "close", []))
            |> ignore
          match
            @bridge.attempt_async(() => {
              @bridge.resolve(
                @bridge.checked_call(v_page, "goto", [
                  @bridge.add(
                    v_host,
                    @bridge.value(
                      "/?workspace=book-weekly&locale=zh-Hans&activity=desk",
                    ),
                  ),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_invoke(v_row, [@bridge.value("知识库")]),
                  "dblclick",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_invoke(v_row, [
                    @bridge.value("会议纪要.docx"),
                  ]),
                  "dblclick",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_verify, [
                  @bridge.value("你好 MoonLeaf"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_prefix, [@bridge.value("Draft ")]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "getByTestId", [
                    @bridge.value("wiki-docx-cancel"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_edit, "waitFor", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_verify, [
                  @bridge.value("你好 MoonLeaf"),
                ]),
              )
              |> ignore
              @bridge.checked_call(
                @bridge.get(bindings, "assert"),
                "deepEqual",
                [
                  @bridge.resolve(
                    @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                      v_file,
                    ]),
                  ),
                  v_bytes,
                ],
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_prefix, [@bridge.value("Q4 ")]),
              )
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_save, "click", []))
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_edit, "waitFor", []))
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_page, "reload", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_verify, [
                  @bridge.value("Q4 你好 MoonLeaf"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_screenshot.val, [
                  v_page,
                  @bridge.value("word"),
                ]),
              )
              |> ignore
              @bridge.checked_call(
                @bridge.get(bindings, "assert"),
                "deepEqual",
                [v_errors, @bridge.list([])],
              )
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value(
                  "Verified Desk → Word → cancel → save → reopen with footnote, equation and figure.",
                ),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.resolve(
                @bridge.checked_invoke(v_screenshot.val, [
                  v_page,
                  @bridge.value("word-failure"),
                ]),
              )
              |> ignore
              return @bridge.invalid(v_error)
            }
          }
        }
        @bridge.missing
      })
    })
    v_test_pack_recovery.val = @bridge.value((
      v_browser : @bridge.V,
      v_host : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_page : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_browser, "newPage", [
            @bridge.object([
              (
                "viewport",
                @bridge.object([
                  ("width", @bridge.value(900)),
                  ("height", @bridge.value(650)),
                ]),
              ),
            ]),
          ]),
        )
        @bridge.checked_call(v_page, "setDefaultTimeout", [@bridge.value(30000)])
        |> ignore
        let v_app : @bridge.V = @bridge.object([
          ("pack_id", @bridge.value("sample")),
          ("display_name", @bridge.value("Review")),
          ("version", @bridge.value("1.0")),
          ("description", @bridge.value("")),
          ("kind", @bridge.value("DomainPack")),
          ("area_id", @bridge.value("legal.review")),
          ("area_category", @bridge.value("legal")),
          ("area_label", @bridge.value("Legal")),
          ("status", @bridge.value("configuration_invalid")),
          (
            "configuration_message",
            @bridge.value(
              "The pack service identity does not match this workspace and active version.",
            ),
          ),
          ("launch_url", @bridge.value("")),
          ("entrypoint_count", @bridge.value(1)),
          ("workflow_count", @bridge.value(1)),
          ("tool_count", @bridge.value(0)),
        ])
        let mut v_state : @bridge.V = @bridge.value("offline")
        let mut v_requests : @bridge.V = @bridge.value(0)
        @bridge.resolve(
          @bridge.checked_call(v_page, "route", [
            @bridge.value("**/api/desktop/pack-apps"),
            @bridge.value((v_route : @bridge.V) => {
              ({
                let prior = v_requests
                ({
                  v_requests = @bridge.add(v_requests, @bridge.value(1))
                  v_requests
                })
                |> ignore
                prior
              })
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_state, @bridge.value("offline")),
                  ),
                ) {
                return @bridge.call(v_route, "fulfill", [
                  @bridge.object([
                    ("status", @bridge.value(503)),
                    ("json", @bridge.object([("error", @bridge.value("off"))])),
                  ]),
                ])
              }
              let v_ready : @bridge.V = @bridge.value(
                @bridge.equal(v_state, @bridge.value("ready")),
              )
              let v_apps : @bridge.V = if @bridge.truth(v_ready) {
                @bridge.list([
                  {
                    let object_9297 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_9297, v_app,
                    ])
                    |> ignore
                    @bridge.put(
                      object_9297,
                      "status",
                      @bridge.value("configured"),
                    )
                    |> ignore
                    @bridge.put(
                      object_9297,
                      "configuration_message",
                      @bridge.value("Ready to open"),
                    )
                    |> ignore
                    @bridge.put(
                      object_9297,
                      "launch_url",
                      @bridge.value("/pack-apps/sample/"),
                    )
                    |> ignore
                    object_9297
                  },
                ])
              } else {
                @bridge.list([v_app])
              }
              return @bridge.call(v_route, "fulfill", [
                @bridge.object([
                  (
                    "json",
                    @bridge.object([
                      ("app_count", @bridge.value(1)),
                      (
                        "configured_count",
                        if @bridge.truth(v_ready) {
                          @bridge.value(1)
                        } else {
                          @bridge.value(0)
                        },
                      ),
                      ("apps", v_apps),
                    ]),
                  ),
                ]),
              ])
            }),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "route", [
            @bridge.value("**/pack-apps/sample/"),
            @bridge.value((v_r : @bridge.V) => {
              @bridge.call(v_r, "fulfill", [
                @bridge.object([
                  ("contentType", @bridge.value("text/html")),
                  ("body", @bridge.value("<h1>Review</h1>")),
                ]),
              ])
            }),
          ]),
        )
        |> ignore
        {
          defer @bridge.resolve(@bridge.checked_call(v_page, "close", []))
            |> ignore
          match
            @bridge.attempt_async(() => {
              @bridge.resolve(
                @bridge.checked_call(v_page, "goto", [
                  @bridge.add(
                    v_host,
                    @bridge.value(
                      "/?workspace=book-weekly&locale=zh-Hans&activity=packs",
                    ),
                  ),
                ]),
              )
              |> ignore
              let v_packs : @bridge.V = @bridge.checked_call(
                v_page,
                "locator",
                [@bridge.value(".pack-home-main")],
              )
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_packs, "getByText", [
                    @bridge.value("应用包加载失败。"),
                    @bridge.object([("exact", @bridge.value(true))]),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(
                @bridge.get(bindings, "assert"),
                "doesNotMatch",
                [
                  @bridge.resolve(
                    @bridge.checked_call(v_packs, "innerText", []),
                  ),
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("尚未安装"),
                    @bridge.value(""),
                  ]),
                ],
              )
              |> ignore
              ({
                v_state = @bridge.value("blocked")
                v_state
              })
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_packs, "getByRole", [
                    @bridge.value("button"),
                    @bridge.object([
                      ("name", @bridge.value("重试")),
                      ("exact", @bridge.value(true)),
                    ]),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              let v_card : @bridge.V = @bridge.checked_call(
                v_packs,
                "locator",
                [@bridge.value(".pack-product-card")],
              )
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_card, "getByText", [
                    @bridge.value("法律"),
                    @bridge.object([("exact", @bridge.value(true))]),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_card, "locator", [
                      @bridge.value("h2"),
                    ]),
                    "textContent",
                    [],
                  ),
                ),
                @bridge.value("Review"),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_card, "locator", [
                      @bridge.value("a,button:disabled"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_card, "getByRole", [
                    @bridge.value("button"),
                    @bridge.object([
                      ("name", @bridge.value("Review 的详情：配置异常")),
                    ]),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              let v_inspector : @bridge.V = @bridge.checked_call(
                v_packs,
                "locator",
                [@bridge.value(".pack-inspector")],
              )
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_inspector, "locator", [
                      @bridge.value("summary"),
                    ]),
                    "filter",
                    [
                      @bridge.object([
                        ("hasText", @bridge.value("技术详情")),
                      ]),
                    ],
                  ),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(
                @bridge.get(bindings, "assert"),
                "doesNotMatch",
                [
                  @bridge.resolve(
                    @bridge.checked_call(v_inspector, "innerText", []),
                  ),
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("service identity|Configuration issue"),
                    @bridge.value(""),
                  ]),
                ],
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_screenshot.val, [
                  v_page,
                  @bridge.value("pack-recovery"),
                ]),
              )
              |> ignore
              ({
                v_state = @bridge.value("ready")
                v_state
              })
              |> ignore
              let v_before : @bridge.V = v_requests
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_inspector, "locator", [
                    @bridge.value("[data-testid=pack-recheck]"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_inspector, "getByRole", [
                    @bridge.value("link"),
                    @bridge.object([("name", @bridge.value("打开 Review"))]),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              let v_back : @bridge.V = @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value(".pack-app-workspace button"),
                ]),
                "first",
                [],
              )
              @bridge.resolve(@bridge.checked_call(v_back, "waitFor", []))
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(v_packs, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                  ]),
                ),
                @bridge.value(true),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(v_back, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
                  ]),
                ),
                @bridge.value(true),
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_call(v_back, "click", []))
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(v_packs, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                  ]),
                ),
                @bridge.value(false),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value(".pack-app-workspace"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_inspector, "getByRole", [
                      @bridge.value("link"),
                      @bridge.object([("name", @bridge.value("打开 Review"))]),
                    ]),
                    "evaluate",
                    [@bridge.get(@bridge.get(bindings, "probes"), "probe2")],
                  ),
                ),
                @bridge.value(true),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                v_requests,
                @bridge.add(v_before, @bridge.value(1)),
              ])
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value(
                  "Verified simulated Pack failure, local retry, identity error, ready, launch and return.",
                ),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.resolve(
                @bridge.checked_invoke(v_screenshot.val, [
                  v_page,
                  @bridge.value("failed-pack"),
                ]),
              )
              |> ignore
              return @bridge.invalid(v_error)
            }
          }
        }
        @bridge.missing
      })
    })
    v_test_schedule.val = @bridge.value((
      v_browser : @bridge.V,
      v_host : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_state_file : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "join"),
          [v_town_root.val, @bridge.value("code-schedules/state.json")],
        )
        let v_endpoint : @bridge.V = @bridge.add(
          v_host,
          @bridge.value("/api/mooncode/schedules"),
        )
        let v_post : @bridge.V = @bridge.value((v_body : @bridge.V) => {
          @bridge.promise(() => {
            let v_reply : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                v_endpoint,
                @bridge.object([
                  ("method", @bridge.value("POST")),
                  (
                    "headers",
                    @bridge.object([
                      ("origin", v_host),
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
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_reply, "status"),
              @bridge.value(200),
              @bridge.resolve(@bridge.checked_call(v_reply, "text", [])),
            ])
            |> ignore
            @bridge.missing
          })
        })
        let v_id : @bridge.V = @bridge.value("weekly-proof")
        let v_start : @bridge.V = @bridge.add(
          @bridge.checked_call(@bridge.global("Math"), "floor", [
            @bridge.value(
              @bridge.number(
                @bridge.checked_call(@bridge.global("Date"), "now", []),
              ) /
              @bridge.number(@bridge.value(1000)),
            ),
          ]),
          @bridge.value(2),
        )
        let v_observe : @bridge.V = @bridge.value((
          v_index : @bridge.V,
          v_status : @bridge.V,
        ) => {
          @bridge.promise(() => {
            let v_state : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                    v_state_file,
                    @bridge.value("utf8"),
                  ]),
                ),
              ],
            )
            let v_schedule : @bridge.V = @bridge.checked_call(
              @bridge.get(v_state, "schedules"),
              "find",
              [
                @bridge.value((v_s : @bridge.V) => {
                  @bridge.value(@bridge.equal(@bridge.get(v_s, "id"), v_id))
                }),
              ],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              v_schedule,
            ])
            |> ignore
            @bridge.checked_call(@bridge.global("Object"), "assign", [
              v_schedule,
              @bridge.object([
                ("last_status", v_status),
                (
                  "last_command_id",
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(@bridge.value("code-schedule-"), v_id),
                      @bridge.value("-"),
                    ),
                    @bridge.add(v_start, v_index),
                  ),
                ),
                (
                  "last_finished_at",
                  @bridge.checked_invoke(@bridge.global("String"), [
                    @bridge.add(v_start, v_index),
                  ]),
                ),
              ]),
            ])
            |> ignore
            ({
              let prior = @bridge.get(v_state, "revision")
              @bridge.put(
                v_state,
                "revision",
                @bridge.add(@bridge.get(v_state, "revision"), @bridge.value(1)),
              )
              |> ignore
              prior
            })
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
                v_state_file,
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_state,
                ]),
              ]),
            )
            |> ignore
            let v_payload : @bridge.V = @bridge.resolve(
              @bridge.checked_call(
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.global("fetch"), [v_endpoint]),
                ),
                "json",
                [],
              ),
            )
            let v_result : @bridge.V = @bridge.checked_call(
              @bridge.get(v_payload, "schedules"),
              "find",
              [
                @bridge.value((v_s : @bridge.V) => {
                  @bridge.value(@bridge.equal(@bridge.get(v_s, "id"), v_id))
                }),
              ],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_result, "task_receipts"), "length"),
              @bridge.add(v_index, @bridge.value(1)),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_result, "task_binding"),
                "conversationId",
              ),
              @bridge.value("report-demo"),
            ])
            |> ignore
            @bridge.missing
          })
        })
        let v_title : @bridge.V = @bridge.value("每周签到报告")
        @bridge.resolve(
          @bridge.checked_invoke(v_post, [
            @bridge.object([
              ("action", @bridge.value("create")),
              ("id", v_id),
              ("book_id", @bridge.value("book-weekly")),
              ("title", v_title),
              (
                "task_binding",
                @bridge.object([
                  ("workspaceId", @bridge.value("book-weekly")),
                  ("conversationId", @bridge.value("report-demo")),
                  ("title", v_title),
                  (
                    "outputPaths",
                    @bridge.list([@bridge.value("wiki/weekly.md")]),
                  ),
                  (
                    "sourcePaths",
                    @bridge.list([@bridge.value("raw/attendance.csv")]),
                  ),
                ]),
              ),
              ("prompt", @bridge.value("Update wiki/weekly.md")),
              ("model", @bridge.value("moongate/deepseek-v4.1-flash")),
              ("interval_seconds", @bridge.value(604800)),
              ("next_due_at", @bridge.add(v_start, @bridge.value(86400))),
              ("repeat", @bridge.value(true)),
              ("recurrence", @bridge.value("weekly")),
              ("timezone", @bridge.value("Asia/Shanghai")),
            ]),
          ]),
        )
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.resolve(
              @bridge.checked_invoke(v_observe, [
                @bridge.value(0),
                @bridge.value("done"),
              ]),
            )
            |> ignore
            {
              let mut v_i : @bridge.V = @bridge.value(1)
              while @bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_i, @bridge.value(8), "<="),
                      ),
                    ) {
                @bridge.resolve(
                  @bridge.checked_invoke(v_observe, [
                    v_i,
                    @bridge.value("failed"),
                  ]),
                )
                |> ignore
                ({
                  let prior = v_i
                  ({
                    v_i = @bridge.add(v_i, @bridge.value(1))
                    v_i
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
            }
            let v_page : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_browser, "newPage", [
                @bridge.object([
                  (
                    "viewport",
                    @bridge.object([
                      ("width", @bridge.value(1280)),
                      ("height", @bridge.value(780)),
                    ]),
                  ),
                ]),
              ]),
            )
            @bridge.checked_call(v_page, "setDefaultTimeout", [
              @bridge.value(45000),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "goto", [
                @bridge.add(
                  v_host,
                  @bridge.value(
                    "/?workspace=book-weekly&locale=zh-Hans&activity=desk",
                  ),
                ),
              ]),
            )
            |> ignore
            let v_pending : @bridge.V = @bridge.checked_call(
              v_page,
              "locator",
              [@bridge.value(".desk-current-work .needs-attention")],
            )
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_pending, "first", []),
                "waitFor",
                [],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(@bridge.checked_call(v_pending, "count", [])),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_call(v_pending, "click", []))
            |> ignore
            let v_detail : @bridge.V = @bridge.checked_call(v_page, "locator", [
              @bridge.value(".result-work-detail"),
            ])
            @bridge.resolve(@bridge.checked_call(v_detail, "waitFor", []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_detail, "locator", [
                    @bridge.value("details p"),
                  ]),
                  "count",
                  [],
                ),
              ),
              @bridge.value(9),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_screenshot.val, [
                v_page,
                @bridge.value("recovery"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_detail, "locator", [
                      @bridge.value("button"),
                    ]),
                    "filter",
                    [
                      @bridge.object([
                        ("hasText", @bridge.value("wiki/weekly.md")),
                      ]),
                    ],
                  ),
                  "first",
                  [],
                ),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value(".work-versions pre"),
                    ]),
                    "filter",
                    [@bridge.object([("hasText", @bridge.value("28"))])],
                  ),
                  "first",
                  [],
                ),
                "waitFor",
                [],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value(".work-versions select"),
                    ]),
                    "first",
                    [],
                  ),
                  "inputValue",
                  [],
                ),
              ),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_page, "keyboard"), "press", [
                @bridge.value("Escape"),
              ]),
            )
            |> ignore
            @bridge.resolve(@bridge.checked_call(v_detail, "waitFor", []))
            |> ignore
            let v_response : @bridge.V = @bridge.checked_call(
              v_page,
              "waitForResponse",
              [
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(@bridge.call(v_r, "url", []), v_endpoint),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.call(
                            @bridge.call(v_r, "request", []),
                            "method",
                            [],
                          ),
                          @bridge.value("POST"),
                        ),
                      )
                    },
                  )
                }),
              ],
            )
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_detail, "locator", [
                  @bridge.value("button.primary-button"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(@bridge.resolve(v_response), "ok", []),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(v_detail, "getByText", [
                    @bridge.value("排队中"),
                    @bridge.object([("exact", @bridge.value(true))]),
                  ]),
                  "first",
                  [],
                ),
                "waitFor",
                [],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_detail, "locator", [
                    @bridge.value("button.primary-button:not(:disabled)"),
                  ]),
                  "count",
                  [],
                ),
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_observe, [
                @bridge.value(9),
                @bridge.value("done"),
              ]),
            )
            |> ignore
            let v_read : @bridge.V = @bridge.checked_call(
              v_page,
              "waitForResponse",
              [
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.call(@bridge.call(v_r, "url", []), "startsWith", [
                      v_endpoint,
                    ]),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.call(
                            @bridge.call(v_r, "request", []),
                            "method",
                            [],
                          ),
                          @bridge.value("GET"),
                        ),
                      )
                    },
                  )
                }),
              ],
            )
            @bridge.resolve(@bridge.checked_call(v_page, "reload", []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(@bridge.resolve(v_read), "ok", []),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value(".desk-current-work"),
                    ]),
                    "getByText",
                    [v_title, @bridge.object([("exact", @bridge.value(false))])],
                  ),
                  "first",
                  [],
                ),
                "waitFor",
                [],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(@bridge.checked_call(v_pending, "count", [])),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.global("console"), "log", [
              @bridge.value(
                "Verified eight failures, one alert, previous report, real enqueue and simulated recovery.",
              ),
            ])
            |> ignore
            None
          })
          @bridge.resolve(
            @bridge.checked_invoke(v_post, [
              @bridge.object([("action", @bridge.value("delete")), ("id", v_id)]),
            ]),
          )
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    })
    v_test_resumed_navigation.val = @bridge.value((v_page : @bridge.V) => {
      @bridge.promise(() => {
        let v_desk : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(v_page, "getByTestId", [
            @bridge.value("mode-desk"),
          ]),
          "filter",
          [@bridge.object([("visible", @bridge.value(true))])],
        )
        let v_recent : @bridge.V = @bridge.checked_call(v_page, "locator", [
          @bridge.value(".desk-current-work button[title=\"main.tex\"]"),
        ])
        let v_preview : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value(".moonstem-preview canvas"),
          ]),
          "first",
          [],
        )
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<")),
                ) {
            @bridge.resolve(@bridge.checked_call(v_desk, "click", [])) |> ignore
            @bridge.resolve(@bridge.checked_call(v_recent, "waitFor", []))
            |> ignore
            let v_list : @bridge.V = @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "getByTestId", [
                  @bridge.value("desk-current-work"),
                ]),
                "elementHandle",
                [],
              ),
            )
            @bridge.resolve(@bridge.checked_call(v_recent, "click", []))
            |> ignore
            @bridge.resolve(@bridge.checked_call(v_preview, "waitFor", []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_list, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
                ]),
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_call(v_list, "dispose", []))
            |> ignore
            ({
              let prior = v_i
              ({
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              })
              |> ignore
              prior
            })
            |> ignore
          }
        }
        @bridge.resolve(
          @bridge.checked_call(v_page, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
          ]),
        )
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.resolve(
              @bridge.checked_call(v_page, "evaluate", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
              ]),
            )
            |> ignore
            let v_selected : @bridge.V = @bridge.value((
              v_mode : @bridge.V,
              v_activity : @bridge.V,
            ) => {
              @bridge.call(v_page, "waitForFunction", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
                @bridge.list([v_mode, v_activity]),
                @bridge.object([
                  ("polling", @bridge.value(40)),
                  ("timeout", @bridge.value(5000)),
                ]),
              ])
            })
            @bridge.resolve(
              @bridge.checked_invoke(v_selected, [
                @bridge.value("mode-packs"),
                @bridge.value("packs"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "evaluate", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_page, "keyboard"), "press", [
                @bridge.value("Meta+1"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_selected, [
                @bridge.value("mode-desk"),
                @bridge.value("home"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_recent, "evaluate", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "waitForFunction", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe9"),
                @bridge.missing,
                @bridge.object([
                  ("polling", @bridge.value(40)),
                  ("timeout", @bridge.value(8000)),
                ]),
              ]),
            )
            |> ignore
            None
          })
          @bridge.resolve(
            @bridge.checked_call(v_page, "evaluate", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe10"),
            ]),
          )
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.resolve(@bridge.checked_call(v_preview, "waitFor", []))
        |> ignore
        @bridge.missing
      })
    })
    v_test_code.val = @bridge.value((v_browser : @bridge.V, v_host : @bridge.V) => {
      @bridge.promise(() => {
        let v_url : @bridge.V = @bridge.add(
          v_host,
          @bridge.value("/api/workspaces/book-weekly/latex/build?path=main.tex"),
        )
        let v_reply : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            v_url,
            @bridge.object([
              ("method", @bridge.value("POST")),
              (
                "headers",
                @bridge.object([
                  ("origin", v_host),
                  ("content-type", @bridge.value("application/json")),
                ]),
              ),
            ]),
          ]),
        )
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_reply, "ok"))),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("TeX build failed "),
                    @bridge.get(v_reply, "status"),
                  ),
                  @bridge.value(" "),
                ),
                @bridge.checked_call(
                  @bridge.resolve(@bridge.checked_call(v_reply, "text", [])),
                  "slice",
                  [@bridge.value(0), @bridge.value(240)],
                ),
              ),
            ]),
          )
        }
        let v_compiled : @bridge.V = @bridge.checked_call(
          @bridge.global("Buffer"),
          "from",
          [@bridge.resolve(@bridge.checked_call(v_reply, "arrayBuffer", []))],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(v_compiled, "subarray", [
              @bridge.value(0),
              @bridge.value(5),
            ]),
            "toString",
            [],
          ),
          @bridge.value("%PDF-"),
        ])
        |> ignore
        let v_page : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_browser, "newPage", [
            @bridge.object([
              (
                "viewport",
                @bridge.object([
                  ("width", @bridge.value(1280)),
                  ("height", @bridge.value(780)),
                ]),
              ),
            ]),
          ]),
        )
        @bridge.checked_call(v_page, "setDefaultTimeout", [@bridge.value(45000)])
        |> ignore
        let v_errors : @bridge.V = @bridge.list([])
        @bridge.checked_call(v_page, "on", [
          @bridge.value("pageerror"),
          @bridge.value((v_e : @bridge.V) => {
            @bridge.call(v_errors, "push", [@bridge.get(v_e, "message")])
          }),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "goto", [
            @bridge.add(
              v_host,
              @bridge.value(
                "/?activity=code&workspace=book-weekly&locale=zh-Hans&path=main.tex",
              ),
            ),
          ]),
        )
        |> ignore
        let v_editor : @bridge.V = @bridge.checked_call(v_page, "locator", [
          @bridge.value("[data-testid=source-editor-input]"),
        ])
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value(".moonstem-preview canvas"),
              ]),
              "first",
              [],
            ),
            "waitFor",
            [],
          ),
        )
        |> ignore
        let v_source : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_editor, "boundingBox", []),
        )
        let v_pdf : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value(".moonstem-preview"),
              ]),
              "first",
              [],
            ),
            "boundingBox",
            [],
          ),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.and_then(
            @bridge.and_then(@bridge.and_then(v_source, () => v_pdf), () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.add(
                    @bridge.get(v_source, "x"),
                    @bridge.get(v_source, "width"),
                  ),
                  @bridge.get(v_pdf, "x"),
                  "<=",
                ),
              )
            }),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_source, "y")) -
                      @bridge.number(@bridge.get(v_pdf, "y")),
                    ),
                  ]),
                  @bridge.value(3),
                  "<=",
                ),
              )
            },
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.value("tex"),
          ]),
        )
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_editor, "focus", [])) |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_editor, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe11"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe12"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value(".title-bar"),
                ]),
                "getByText",
                [
                  @bridge.value("桌面"),
                  @bridge.object([("exact", @bridge.value(true))]),
                ],
              ),
              "first",
              [],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value(".desk-current-work button[title=\"main.tex\"]"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe13"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value(".moonstem-preview canvas"),
              ]),
              "first",
              [],
            ),
            "waitFor",
            [],
          ),
        )
        |> ignore
        let group_17886 : @bridge.V = @bridge.resolve(
          @bridge.checked_call(@bridge.global("Promise"), "all", [
            @bridge.list([
              @bridge.checked_call(v_page, "waitForEvent", [
                @bridge.value("download"),
              ]),
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value(".moonstem-preview a[download=\"main.pdf\"]"),
                ]),
                "click",
                [],
              ),
            ]),
          ]),
        )
        let v_download : @bridge.V = @bridge.get(group_17886, "0")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_download, "suggestedFilename", []),
          @bridge.value("main.pdf"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              @bridge.resolve(@bridge.checked_call(v_download, "path", [])),
            ]),
          ),
          v_compiled,
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_test_resumed_navigation.val, [v_page]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "getByTestId", [
                @bridge.value("mode-packs"),
              ]),
              "filter",
              [@bridge.object([("visible", @bridge.value(true))])],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForURL", [
            @bridge.value((v_url : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
                    @bridge.value("activity"),
                  ]),
                  @bridge.value("packs"),
                ),
              )
            }),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value(
                ".title-bar [data-testid=\"mode-packs\"][aria-current=\"page\"]:visible",
              ),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_errors,
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "Verified TeX, PDF download, repeated returns and keyboard navigation with frames paused through selection and preview recovery.",
          ),
        ])
        |> ignore
        @bridge.missing
      })
    })
    let group_654 : @bridge.V = @bridge.checked_call(
      @bridge.get(@bridge.global("process"), "argv"),
      "slice",
      [@bridge.value(2)],
    )
    let v_binary : @bridge.V = @bridge.get(group_654, "0")
    let v_ui : @bridge.V = @bridge.get(group_654, "1")
    let v_town_checkout : @bridge.V = @bridge.get(group_654, "2")
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.and_then(v_binary, () => v_ui),
      @bridge.value(
        "usage: node scripts/work_continuity_smoke.mjs SIDECAR DIST [MOONTOWN_CHECKOUT]",
      ),
    ])
    |> ignore
    let v_require : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "createRequire"),
      [@bridge.get(@bridge.get(bindings, "meta"), "url")],
    )
    let group_864 : @bridge.V = @bridge.checked_invoke(v_require, [
      @bridge.alternative(
        @bridge.get(
          @bridge.get(@bridge.global("process"), "env"),
          "PLAYWRIGHT_PATH",
        ),
        () => @bridge.value("playwright"),
      ),
    ])
    let v_chromium : @bridge.V = @bridge.get(group_864, "chromium")
    let v_root : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "mkdtemp"), [
        @bridge.checked_invoke(@bridge.get(bindings, "join"), [
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "realpath"), [
              @bridge.checked_invoke(@bridge.get(bindings, "tmpdir"), []),
            ]),
          ),
          @bridge.value("moondesk-work-"),
        ]),
      ]),
    )
    v_book.val = @bridge.checked_invoke(@bridge.get(bindings, "join"), [
      v_root,
      @bridge.value("books/weekly"),
    ])
    v_path.val = @bridge.checked_invoke(@bridge.get(bindings, "join"), [
      v_book.val,
      @bridge.value("wiki/weekly.md"),
    ])
    let v_csv : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "join"),
      [v_book.val, @bridge.value("raw/attendance.csv")],
    )
    v_original.val = @bridge.value("# Weekly\n\n本周到场 32 人。\n")
    v_source.val = @bridge.value("name,count\nA,13\nB,15\n")
    let v_shots : @bridge.V = @bridge.get(
      @bridge.get(@bridge.global("process"), "env"),
      "MOONDESK_SMOKE_SCREENSHOTS",
    )
    v_screenshot.val = @bridge.value((v_page : @bridge.V, v_name : @bridge.V) => {
      @bridge.promise(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_shots))) {
          return @bridge.missing
        }
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
            v_shots,
            @bridge.object([("recursive", @bridge.value(true))]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "screenshot", [
            @bridge.object([
              (
                "path",
                @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                  v_shots,
                  @bridge.add(v_name, @bridge.value(".png")),
                ]),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    })
    let v_isolated : @bridge.V = {
      let object_1448 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [
        object_1448,
        @bridge.get(@bridge.global("process"), "env"),
      ])
      |> ignore
      @bridge.put(object_1448, "HOME", v_root) |> ignore
      @bridge.put(object_1448, "MOONSUITE_ROOT", v_root) |> ignore
      @bridge.put(
        object_1448,
        "LEPUSA_APP_DATA_DIR",
        @bridge.checked_invoke(@bridge.get(bindings, "join"), [
          v_root,
          @bridge.value(".data"),
        ]),
      )
      |> ignore
      @bridge.put(
        object_1448,
        "MOONDESK_EXECUTION_SANDBOX_CONFIG",
        @bridge.value(""),
      )
      |> ignore
      object_1448
    }
    v_town_root.val = @bridge.checked_invoke(@bridge.get(bindings, "join"), [
      v_root,
      @bridge.value(".moonsuite/products/moontown"),
    ])
    v_child.val = @bridge.missing
    let mut v_town : @bridge.V = @bridge.missing
    v_browser.val = @bridge.missing
    {
      let outcome = @bridge.attempt_async(() => {
        for
          item_18634 in @bridge.entries(
            @bridge.list([@bridge.value("weekly"), @bridge.value("other")]),
          ) {
          let v_name : @bridge.V = item_18634
          let v_dir : @bridge.V = @bridge.checked_invoke(
            @bridge.get(bindings, "join"),
            [v_root, @bridge.value("books"), v_name],
          )
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_dir,
                @bridge.value("wiki"),
              ]),
              @bridge.object([("recursive", @bridge.value(true))]),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_dir,
                @bridge.value("book.json"),
              ]),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([("name", v_name)]),
              ]),
            ]),
          )
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
            @bridge.checked_invoke(@bridge.get(bindings, "join"), [
              v_book.val,
              @bridge.value("raw"),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            v_csv,
            v_source.val,
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            v_path.val,
            v_original.val,
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            @bridge.checked_invoke(@bridge.get(bindings, "join"), [
              v_book.val,
              @bridge.value("wiki/reading.md"),
            ]),
            @bridge.checked_call(
              @bridge.checked_call(@bridge.global("Array"), "from", [
                @bridge.object([("length", @bridge.value(100))]),
                @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                  @bridge.add(
                    @bridge.add(@bridge.value("## Section "), v_i),
                    @bridge.value("\n\nStudy paragraph."),
                  )
                }),
              ]),
              "join",
              [@bridge.value("\n\n")],
            ),
          ]),
        )
        |> ignore
        if @bridge.truth(v_town_checkout) {
          let v_dir : @bridge.V = @bridge.checked_invoke(
            @bridge.get(bindings, "resolve"),
            [v_town_checkout],
          )
          let v_bind : @bridge.V = @bridge.add(
            @bridge.value("127.0.0.1:"),
            @bridge.resolve(@bridge.checked_invoke(v_unused_port.val, [])),
          )
          let v_service : @bridge.V = @bridge.add(
            @bridge.value("http://"),
            v_bind,
          )
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
              v_town_root.val,
              @bridge.object([("recursive", @bridge.value(true))]),
            ]),
          )
          |> ignore
          let v_pack : @bridge.V = @bridge.checked_invoke(
            @bridge.get(bindings, "join"),
            [v_root, @bridge.value("townpack")],
          )
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [v_pack]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_pack,
                @bridge.value("pack.json"),
              ]),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("id", @bridge.value("moontown")),
                  ("version", @bridge.value("0.1.0")),
                  (
                    "app_entrypoints",
                    @bridge.list([
                      @bridge.object([("path", @bridge.value("/index.html"))]),
                    ]),
                  ),
                ]),
              ]),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_root,
                @bridge.value(".moonsuite/packs/active"),
              ]),
              @bridge.object([("recursive", @bridge.value(true))]),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_root,
                @bridge.value(".moonsuite/packs/active/moontown.json"),
              ]),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("pack_id", @bridge.value("moontown")),
                  ("installed_root", v_pack),
                  ("version", @bridge.value("0.1.0")),
                ]),
              ]),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_root,
                @bridge.value(".moonsuite/pack-apps"),
              ]),
              @bridge.object([("recursive", @bridge.value(true))]),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_root,
                @bridge.value(".moonsuite/pack-apps/moontown.json"),
              ]),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("contract", @bridge.value("moonsuite.pack-app-runtime.v1")),
                  ("pack_id", @bridge.value("moontown")),
                  (
                    "app_url",
                    @bridge.add(v_service, @bridge.value("/index.html")),
                  ),
                  ("service_url", v_service),
                ]),
              ]),
            ]),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_town_root.val,
                @bridge.value("moonbooks.json"),
              ]),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.list([
                  @bridge.object([
                    ("id", @bridge.value("weekly")),
                    ("name", @bridge.value("weekly")),
                    ("purpose", @bridge.value("Test")),
                    ("workspace_root", v_book.val),
                    ("memory_scope", @bridge.value("BookPrivate")),
                    ("tags", @bridge.list([])),
                    ("skills", @bridge.list([])),
                  ]),
                ]),
              ]),
            ]),
          )
          |> ignore
          ({
            v_town = @bridge.checked_invoke(@bridge.get(bindings, "spawn"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_dir,
                @bridge.value(
                  "_build/native/release/build/vectie/moontown/cmd/desktop_server/desktop_server.exe",
                ),
              ]),
              @bridge.list([]),
              @bridge.object([
                (
                  "env",
                  {
                    let object_20250 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_20250, v_isolated,
                    ])
                    |> ignore
                    @bridge.put(object_20250, "MOONTOWN_SUITE_ROOT", v_root)
                    |> ignore
                    @bridge.put(object_20250, "MOONTOWN_DESKTOP_BIND", v_bind)
                    |> ignore
                    @bridge.put(
                      object_20250,
                      "MOONTOWN_DESKTOP_SCHEDULES",
                      @bridge.value("0"),
                    )
                    |> ignore
                    @bridge.put(
                      object_20250,
                      "MOONTOWN_DESKTOP_STATIC_ROOT",
                      @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                        v_dir,
                        @bridge.value("src/ui/rabbita-town/dist"),
                      ]),
                    )
                    |> ignore
                    @bridge.put(
                      object_20250,
                      "MOONTOWN_OPERATOR_POLICY_PATH",
                      @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                        v_dir,
                        @bridge.value(
                          "assets/templates/operator-request-policy.json",
                        ),
                      ]),
                    )
                    |> ignore
                    object_20250
                  },
                ),
                (
                  "stdio",
                  @bridge.list([
                    @bridge.value("ignore"),
                    @bridge.value("ignore"),
                    @bridge.value("inherit"),
                  ]),
                ),
              ]),
            ])
            v_town
          })
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(v_wait_for_server.val, [
              v_town,
              @bridge.add(v_service, @bridge.value("/api/contract")),
            ]),
          )
          |> ignore
        }
        let v_macos : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "dirname"),
          [@bridge.checked_invoke(@bridge.get(bindings, "resolve"), [v_binary])],
        )
        let v_tex : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_invoke(@bridge.get(bindings, "access"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_macos,
                @bridge.value("moonstem"),
              ]),
            ]),
            "then",
            [
              @bridge.value(() => @bridge.value(true)),
              @bridge.value(() => @bridge.value(false)),
            ],
          ),
        )
        if @bridge.truth(v_tex) {
          @bridge.checked_call(@bridge.global("Object"), "assign", [
            v_isolated,
            @bridge.object([
              (
                "MOONSTEM_BIN",
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "realpath"), [
                    @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                      v_macos,
                      @bridge.value("moonstem"),
                    ]),
                  ]),
                ),
              ),
              (
                "MOONSTEM_TECTONIC",
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "realpath"), [
                    @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                      v_macos,
                      @bridge.value("tectonic"),
                    ]),
                  ]),
                ),
              ),
              (
                "MOONSTEM_TEXLIVE_ROOT",
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "realpath"), [
                    @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                      v_macos,
                      @bridge.value("../Resources/moonstem/texlive"),
                    ]),
                  ]),
                ),
              ),
            ]),
          ])
          |> ignore
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_book.val,
                @bridge.value("main.tex"),
              ]),
              @bridge.value(
                "\\documentclass{article}\n\\begin{document}\nMoonDesk test.\\end{document}\n",
              ),
            ]),
          )
          |> ignore
        }
        let v_port : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_unused_port.val, []),
        )
        let v_host : @bridge.V = @bridge.add(
          @bridge.value("http://127.0.0.1:"),
          v_port,
        )
        ({
          v_child.val = @bridge.checked_invoke(@bridge.get(bindings, "spawn"), [
            @bridge.checked_invoke(@bridge.get(bindings, "resolve"), [v_binary]),
            @bridge.list([
              @bridge.value("serve"),
              v_root,
              @bridge.value("--ui"),
              @bridge.checked_invoke(@bridge.get(bindings, "resolve"), [v_ui]),
              @bridge.value("--host"),
              @bridge.value("127.0.0.1"),
              @bridge.value("--port"),
              v_port,
            ]),
            @bridge.object([
              ("env", v_isolated),
              (
                "stdio",
                @bridge.list([
                  @bridge.value("ignore"),
                  @bridge.value("ignore"),
                  @bridge.value("inherit"),
                ]),
              ),
            ]),
          ])
          v_child.val
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_wait_for_server.val, [
            v_child.val,
            @bridge.add(v_host, @bridge.value("/api/workspaces")),
          ]),
        )
        |> ignore
        ({
          v_browser.val = @bridge.resolve(
            @bridge.checked_call(v_chromium, "launch", [
              @bridge.object([
                (
                  "executablePath",
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.get(@bridge.global("process"), "env"),
                      "CHROMIUM_PATH",
                    ),
                    () => @bridge.missing,
                  ),
                ),
              ]),
            ]),
          )
          v_browser.val
        })
        |> ignore
        let v_page : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_browser.val, "newPage", [
            @bridge.object([
              (
                "viewport",
                @bridge.object([
                  ("width", @bridge.value(1280)),
                  ("height", @bridge.value(780)),
                ]),
              ),
            ]),
          ]),
        )
        @bridge.checked_call(v_page, "setDefaultTimeout", [@bridge.value(45000)])
        |> ignore
        let v_errors : @bridge.V = @bridge.list([])
        @bridge.checked_call(v_page, "on", [
          @bridge.value("pageerror"),
          @bridge.value((v_e : @bridge.V) => {
            @bridge.call(v_errors, "push", [@bridge.get(v_e, "message")])
          }),
        ])
        |> ignore
        let v_conversations : @bridge.V = @bridge.add(
          v_host,
          @bridge.value("/api/document-conversations"),
        )
        let v_seed : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            v_conversations,
            @bridge.object([
              ("method", @bridge.value("POST")),
              (
                "headers",
                @bridge.object([
                  ("origin", v_host),
                  ("content-type", @bridge.value("application/json")),
                ]),
              ),
              (
                "body",
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("workspace_id", @bridge.value("book-weekly")),
                    ("conversation_id", @bridge.value("report-demo")),
                    ("document_path", @bridge.value("wiki/weekly.md")),
                    ("title", @bridge.value("每周签到报告")),
                    (
                      "entries",
                      @bridge.list([
                        @bridge.object([
                          ("role", @bridge.value("user")),
                          (
                            "content",
                            @bridge.value("核对这周的到场人数。"),
                          ),
                        ]),
                        @bridge.object([
                          ("role", @bridge.value("assistant")),
                          ("content", @bridge.value("本周到场 28 人。")),
                        ]),
                      ]),
                    ),
                  ]),
                ]),
              ),
            ]),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.get(v_seed, "ok"),
          @bridge.value("seed an existing conversation"),
        ])
        |> ignore
        let v_writes : @bridge.V = @bridge.list([])
        @bridge.checked_call(v_page, "on", [
          @bridge.value("request"),
          @bridge.value((v_r : @bridge.V) => {
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(@bridge.call(v_r, "url", []), v_conversations),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.call(v_r, "method", []),
                        @bridge.value("POST"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.call(v_writes, "push", [@bridge.call(v_r, "url", [])])
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        let v_open : @bridge.V = @bridge.value((v_file : @bridge.V) => {
          @bridge.call(v_page, "goto", [
            @bridge.add(
              @bridge.add(
                v_host,
                @bridge.value(
                  "/?workspace=book-weekly&activity=pages&locale=zh-Hans&path=wiki%2F",
                ),
              ),
              v_file,
            ),
          ])
        })
        let v_prefs : @bridge.V = @bridge.value((v_name : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.resolve(
                    @bridge.checked_invoke(@bridge.global("fetch"), [
                      @bridge.add(
                        @bridge.add(
                          v_host,
                          @bridge.value(
                            "/api/preferences/agent-memory?workspace_id=book-",
                          ),
                        ),
                        v_name,
                      ),
                    ]),
                  ),
                  "json",
                  [],
                ),
              ),
              "preferences",
            )
          })
        })
        @bridge.resolve(
          @bridge.checked_invoke(v_open, [@bridge.value("weekly.md")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value(".workspace-answer-actions"),
                  ]),
                  "getByText",
                  [
                    @bridge.value("用于文档"),
                    @bridge.object([("exact", @bridge.value(true))]),
                  ],
                ),
                "first",
                [],
              ),
              "waitFor",
              [],
            ),
            "catch",
            [
              @bridge.value((v_error : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.checked_call(@bridge.global("console"), "error", [
                    @bridge.value("Report view"),
                    @bridge.checked_call(
                      @bridge.resolve(
                        @bridge.checked_call(
                          @bridge.checked_call(v_page, "locator", [
                            @bridge.value("body"),
                          ]),
                          "innerText",
                          [],
                        ),
                      ),
                      "slice",
                      [@bridge.value(0), @bridge.value(340)],
                    ),
                    v_errors,
                  ])
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_invoke(v_screenshot.val, [
                      v_page,
                      @bridge.value("failed-report"),
                    ]),
                  )
                  |> ignore
                  return @bridge.invalid(v_error)
                })
              }),
            ],
          ),
        )
        |> ignore
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<")),
                ) {
            @bridge.resolve(@bridge.checked_call(v_page, "reload", []))
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value(
                      ".workspace-answer-actions button[aria-label=\"复制回答为 Markdown\"]",
                    ),
                  ]),
                  "first",
                  [],
                ),
                "waitFor",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "waitForTimeout", [
                @bridge.value(600),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_writes, "length"),
              @bridge.value(0),
              @bridge.value(
                "reopening the report must never save a transient empty turn",
              ),
            ])
            |> ignore
            ({
              let prior = v_i
              ({
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              })
              |> ignore
              prior
            })
            |> ignore
          }
        }
        let v_saved : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.add(
                  v_conversations,
                  @bridge.value("?workspace_id=book-weekly"),
                ),
              ]),
            ),
            "json",
            [],
          ),
        )
        let v_existing : @bridge.V = @bridge.checked_call(
          @bridge.get(v_saved, "conversations"),
          "find",
          [
            @bridge.value((v_t : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_t, "conversation_id"),
                  @bridge.value("report-demo"),
                ),
              )
            }),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_existing, "revision"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_existing, "entries"), "length"),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value(".wiki-chat-speaker"),
                ]),
                "first",
                [],
              ),
              "textContent",
              [],
            ),
          ),
          @bridge.value("你"),
        ])
        |> ignore
        let v_view : @bridge.V = @bridge.checked_call(v_page, "locator", [
          @bridge.value(".work-versions"),
        ])
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("button.work-number"),
                ]),
                "filter",
                [@bridge.object([("hasText", @bridge.value("32"))])],
              ),
              "first",
              [],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        let v_table : @bridge.V = @bridge.checked_call(v_view, "locator", [
          @bridge.value("input[aria-label=\"来源表格\"]"),
        ])
        @bridge.resolve(
          @bridge.checked_call(v_table, "fill", [
            @bridge.value("raw/attendance.csv"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_table, "press", [@bridge.value("Enter")]),
        )
        |> ignore
        let v_save : @bridge.V = @bridge.checked_call(v_view, "locator", [
          @bridge.value(".version-changes .primary-button"),
        ])
        @bridge.resolve(@bridge.checked_call(v_save, "waitFor", [])) |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.value("report"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "setViewportSize", [
            @bridge.object([
              ("width", @bridge.value(390)),
              ("height", @bridge.value(812)),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe14"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.resolve(
            @bridge.checked_call(v_view, "evaluate", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe15"),
            ]),
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_screenshot.val, [
            v_page,
            @bridge.value("report-narrow"),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_writes, "length"),
          @bridge.value(0),
          @bridge.value(
            "restoring a thread and opening evidence must not rewrite the conversation",
          ),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_save, "click", [])) |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value("details.version-rule summary"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              v_path.val,
              @bridge.value("utf8"),
            ]),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("28"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_form : @bridge.V = @bridge.checked_call(v_view, "locator", [
          @bridge.value("form.version-rule"),
        ])
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_form, "locator", [@bridge.value("input")]),
            "fill",
            [@bridge.value("签到人数")],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_form, "locator", [@bridge.value("textarea")]),
            "fill",
            [@bridge.value("周报中仅统计实际签到人数。")],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_prefs, [@bridge.value("weekly")]),
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_form, "locator", [
              @bridge.value("button[type=submit]"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value(".version-rule strong"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        let group_24671 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_prefs, [@bridge.value("weekly")]),
        )
        let v_item : @bridge.V = @bridge.get(group_24671, "0")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.get(@bridge.get(v_item, "source"), "version_id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_item, "source"), "path"),
          @bridge.value("wiki/weekly.md"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_prefs, [@bridge.value("other")]),
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value(".version-rule button"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "getByText", [
              @bridge.value("已撤回规则"),
            ]),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_prefs, [@bridge.value("weekly")]),
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_page, "keyboard"), "press", [
            @bridge.value("Escape"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_view, "waitFor", [
            @bridge.object([("state", @bridge.value("detached"))]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "setViewportSize", [
            @bridge.object([
              ("width", @bridge.value(1280)),
              ("height", @bridge.value(780)),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            v_csv,
            @bridge.checked_call(v_source.val, "replace", [
              @bridge.value("15"),
              @bridge.value("14"),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_open, [@bridge.value("weekly.md")]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("button.work-number"),
                ]),
                "filter",
                [@bridge.object([("hasText", @bridge.value("28"))])],
              ),
              "first",
              [],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(v_view, "locator", [
                @bridge.value(".version-evidence"),
              ]),
              "getByText",
              [
                @bridge.value("28 → 27"),
                @bridge.object([("exact", @bridge.value(true))]),
              ],
            ),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_view, "locator", [
              @bridge.value("select[aria-label=\"已保存版本\"]"),
            ]),
            "selectOption",
            [@bridge.object([("index", @bridge.value(2))])],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_view, "locator", [@bridge.value("pre")]),
                "filter",
                [@bridge.object([("hasText", @bridge.value("32"))])],
              ),
              "first",
              [],
            ),
            "waitFor",
            [],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_view, "locator", [@bridge.value("del")]),
                "first",
                [],
              ),
              "textContent",
              [],
            ),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("32"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_view, "locator", [@bridge.value("ins")]),
                "first",
                [],
              ),
              "textContent",
              [],
            ),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("28"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let group_25646 : @bridge.V = @bridge.resolve(
          @bridge.checked_call(@bridge.global("Promise"), "all", [
            @bridge.list([
              @bridge.checked_call(v_page, "waitForEvent", [
                @bridge.value("download"),
              ]),
              @bridge.checked_call(
                @bridge.checked_call(v_view, "locator", [
                  @bridge.value("button[aria-label=\"导出所选版本\"]"),
                ]),
                "click",
                [],
              ),
            ]),
          ]),
        )
        let v_download : @bridge.V = @bridge.get(group_25646, "0")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_download, "suggestedFilename", []),
          @bridge.value("weekly.md"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              @bridge.resolve(@bridge.checked_call(v_download, "path", [])),
              @bridge.value("utf8"),
            ]),
          ),
          v_original.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "Verified narrow layout, revision, scoped rule, undo, stale source and original export.",
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_open, [@bridge.value("reading.md")]),
        )
        |> ignore
        let v_preview : @bridge.V = @bridge.checked_call(v_page, "locator", [
          @bridge.value(".work-document-preview"),
        ])
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe16"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_preview, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe17"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_page, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe18"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value(".title-bar"),
                ]),
                "getByText",
                [
                  @bridge.value("桌面"),
                  @bridge.object([("exact", @bridge.value(true))]),
                ],
              ),
              "first",
              [],
            ),
            "click",
            [],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value(
                ".desk-current-work button[title=\"wiki/reading.md\"]",
              ),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
        let v_restored : @bridge.V = @bridge.value(() => {
          @bridge.call(v_page, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe19"),
          ])
        })
        @bridge.resolve(@bridge.checked_invoke(v_restored, [])) |> ignore
        @bridge.resolve(@bridge.checked_call(v_page, "reload", [])) |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_restored, [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value(".work-save-conflict"),
              ]),
              "count",
              [],
            ),
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_errors,
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "Verified return from Desk and reload at the same position.",
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_test_report_from_desk.val, [
            v_browser.val,
            v_host,
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_test_word_from_desk.val, [
            v_browser.val,
            v_host,
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_test_pack_recovery.val, [
            v_browser.val,
            v_host,
          ]),
        )
        |> ignore
        if @bridge.truth(v_town_checkout) {
          @bridge.resolve(
            @bridge.checked_invoke(v_test_schedule.val, [v_browser.val, v_host]),
          )
          |> ignore
        }
        if @bridge.truth(v_tex) {
          @bridge.resolve(
            @bridge.checked_invoke(v_test_code.val, [v_browser.val, v_host]),
          )
          |> ignore
        }
        None
      })
      @bridge.resolve(@bridge.checked_method_if(v_browser.val, "close", []))
      |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_stop.val, [v_child.val]))
      |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_stop.val, [v_town])) |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
          v_root,
          @bridge.object([
            ("recursive", @bridge.value(true)),
            ("force", @bridge.value(true)),
          ]),
        ]),
      )
      |> ignore
      match outcome {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => return @bridge.invalid(failure)
      }
    }
    @bridge.object([])
  })
}
