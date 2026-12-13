///|
/// ui/rabbita-desk/moonsuite-i18n.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_translations : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_localized_d_o_m : Ref[@bridge.V] = Ref(@bridge.missing)
  v_runtime.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_search : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("?locale=zh-Hans")
    })
    let v_context : @bridge.V = @bridge.object([
      ("URLSearchParams", @bridge.global("URLSearchParams")),
      (
        "document",
        @bridge.object([
          ("cookie", @bridge.value("")),
          ("readyState", @bridge.value("loading")),
          ("addEventListener", @bridge.value(() => @bridge.missing)),
        ]),
      ),
      (
        "localStorage",
        @bridge.object([
          ("getItem", @bridge.value(() => { return @bridge.null_value })),
          ("setItem", @bridge.value(() => @bridge.missing)),
        ]),
      ),
      (
        "location",
        @bridge.object([
          ("search", v_search),
          ("reload", @bridge.value(() => @bridge.missing)),
        ]),
      ),
      (
        "navigator",
        @bridge.object([
          ("language", @bridge.value("en-US")),
          ("languages", @bridge.list([@bridge.value("en-US")])),
        ]),
      ),
      ("window", @bridge.object([("name", @bridge.value(""))])),
    ])
    let v_view : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "instantiate"),
      [@bridge.value("./interface-locale.js"), v_context, v_translations.val],
    )
    return @bridge.call(@bridge.global("Object"), "assign", [
      v_context,
      @bridge.object([
        ("messageForTest", @bridge.get(v_view, "message")),
        ("translateTextForTest", @bridge.get(v_view, "translateText")),
        ("translateAttributeForTest", @bridge.get(v_view, "translateAttribute")),
        ("storeLocale", @bridge.get(v_view, "storeLocale")),
        (
          "systemLanguageLabelForTest",
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_view, "selectedLocale", []),
                    @bridge.value("zh-Hans"),
                  ),
                ),
              ) {
              @bridge.value("系统语言")
            } else {
              @bridge.value("System language")
            }
          }),
        ),
      ]),
    ])
  })
  v_localized_d_o_m.val = @bridge.value((v_html : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_locale : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value("zh-Hans")
      })
      let v_close : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_dom : @bridge.V = @bridge.checked_construct(
        @bridge.get(bindings, "JSDOM"),
        [
          v_html,
          @bridge.object([
            (
              "url",
              @bridge.value(
                "http://localhost/?workspace=coding&locale=" +
                @bridge.text(v_locale) +
                "",
              ),
            ),
            ("runScripts", @bridge.value("outside-only")),
          ]),
        ],
      )
      let v_observers : @bridge.V = @bridge.list([])
      let v__native_observer : @bridge.V = @bridge.get(
        @bridge.get(v_dom, "window"),
        "MutationObserver",
      )
      @bridge.put(
        @bridge.get(v_dom, "window"),
        "MutationObserver",
        @bridge.factory(
          arguments => {
            let instance_4008 = @bridge.inherit_instance(
              v__native_observer,
              @bridge.invoke(
                @bridge.value((v_callback : @bridge.V) => {
                  @bridge.list([v_callback])
                }),
                arguments,
              ),
            )
            @bridge.invoke(
              @bridge.value((_v_callback : @bridge.V) => {
                @bridge.call(v_observers, "push", [instance_4008]) |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_4008
          },
          base=v__native_observer,
        ),
      )
      |> ignore
      v_close.val = @bridge.checked_call(
        @bridge.get(@bridge.get(v_dom, "window"), "close"),
        "bind",
        [@bridge.get(v_dom, "window")],
      )
      @bridge.put(
        @bridge.get(v_dom, "window"),
        "close",
        @bridge.value(() => {
          for item_4193 in @bridge.entries(v_observers) {
            let v_observer : @bridge.V = item_4193
            @bridge.call(v_observer, "disconnect", []) |> ignore
          }
          @bridge.invoke(v_close.val, []) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.checked_invoke(@bridge.get(bindings, "instantiate"), [
        @bridge.value("./interface-locale.js"),
        @bridge.get(v_dom, "window"),
        v_translations.val,
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_construct(@bridge.global("Promise"), [
          @bridge.value((v_resolve : @bridge.V) => {
            @bridge.invoke(@bridge.global("setTimeout"), [
              v_resolve,
              @bridge.value(0),
            ])
          }),
        ]),
      )
      |> ignore
      return v_dom
    })
  })
  let v_module_source : @bridge.V = @bridge.call(
    @bridge.get(bindings, "fs"),
    "readFileSync",
    [
      @bridge.construct(@bridge.global("URL"), [
        @bridge.value("./interface-locale.js"),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
      @bridge.value("utf8"),
    ],
  )
  let v_english_catalog : @bridge.V = @bridge.call(
    @bridge.global("JSON"),
    "parse",
    [
      @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
        @bridge.construct(@bridge.global("URL"), [
          @bridge.value("../../locales/en-US.json"),
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
        @bridge.value("utf8"),
      ]),
    ],
  )
  let v_chinese_catalog : @bridge.V = @bridge.call(
    @bridge.global("JSON"),
    "parse",
    [
      @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
        @bridge.construct(@bridge.global("URL"), [
          @bridge.value("../../locales/zh-Hans.json"),
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
        @bridge.value("utf8"),
      ]),
    ],
  )
  let v_source : @bridge.V = @bridge.add(
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.list([v_english_catalog, v_chinese_catalog]),
    ]),
    v_module_source,
  )
  v_translations.val = @bridge.object([
    ("english", v_english_catalog),
    ("chinese", v_chinese_catalog),
  ])
  let v_capability_sources : @bridge.V = @bridge.call(
    @bridge.call(
      @bridge.list([
        @bridge.value("main/capability_state.mbt"),
        @bridge.value("main/desk_mode_views.mbt"),
        @bridge.value("main/desk_code_assistance_views.mbt"),
        @bridge.value("main/mooncode_views.mbt"),
        @bridge.value("main/mooncode_editor_setup_views.mbt"),
      ]),
      "map",
      [
        @bridge.value((v_path : @bridge.V) => {
          @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
            @bridge.construct(@bridge.global("URL"), [
              v_path,
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ])
        }),
      ],
    ),
    "join",
    [@bridge.value("\n")],
  )
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("primary navigation uses explicit keys with catalog parity"),
    @bridge.value(() => {
      let v_keys : @bridge.V = @bridge.list([
        @bridge.value("nav.desk"),
        @bridge.value("nav.wiki"),
        @bridge.value("nav.code"),
        @bridge.value("nav.flow"),
        @bridge.value("nav.packs"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "keys", [v_english_catalog]),
          "sort",
          [],
        ),
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "keys", [v_chinese_catalog]),
          "sort",
          [],
        ),
      ])
      |> ignore
      for item_1963 in @bridge.entries(v_keys) {
        let v_key : @bridge.V = item_1963
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.get(v_english_catalog, @bridge.text(v_key)),
          @bridge.value(
            "missing English catalog key: " + @bridge.text(v_key) + "",
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.get(v_chinese_catalog, @bridge.text(v_key)),
          @bridge.value(
            "missing Simplified Chinese catalog key: " +
            @bridge.text(v_key) +
            "",
          ),
        ])
        |> ignore
      }
      let v_source_text : @bridge.V = @bridge.call(
        @bridge.get(bindings, "fs"),
        "readFileSync",
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("main/moonwiki_command_palette_views.mbt"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_source_text,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("class=\"primary-nav-label\""),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_source_text,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "span\\([\\s\\S]*?\\.data_set\\([\\s\\S]*?\"i18n\",\\s*primary_navigation_i18n_key\\(mode\\)",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_source_text,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "\\.data_set\\(\"testid\", test_id\\)[\\s\\S]*?\\.data_set\\(\"i18n\"",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      for item_2561 in @bridge.entries(v_keys) {
        let v_key : @bridge.V = item_2561
        @bridge.call(@bridge.get(bindings, "assert"), "match", [
          v_source_text,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "\"" +
              @bridge.text(
                @bridge.call(v_key, "replaceAll", [
                  @bridge.value("."),
                  @bridge.value("\\."),
                ]),
              ) +
              "\"",
            ),
          ]),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "every explicit interface key used by the views exists in both catalogs",
    ),
    @bridge.value(() => {
      let v_paths : @bridge.V = @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.get(bindings, "fs"), "readdirSync", [
                  @bridge.construct(@bridge.global("URL"), [
                    @bridge.value("./main/"),
                    @bridge.get(@bridge.get(bindings, "meta"), "url"),
                  ]),
                ]),
                "filter",
                [
                  @bridge.value((v_name : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.call(v_name, "endsWith", [@bridge.value(".mbt")]),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(v_name, "endsWith", [
                              @bridge.value("test.mbt"),
                            ]),
                          ),
                        )
                      },
                    )
                  }),
                ],
              ),
              "map",
              [
                @bridge.value((v_name : @bridge.V) => {
                  @bridge.value("main/" + @bridge.text(v_name) + "")
                }),
              ],
            ),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(
              @bridge.call(@bridge.get(bindings, "fs"), "readdirSync", [
                @bridge.construct(@bridge.global("URL"), [
                  @bridge.value("./"),
                  @bridge.get(@bridge.get(bindings, "meta"), "url"),
                ]),
              ]),
              "filter",
              [
                @bridge.value((v_name : @bridge.V) => {
                  @bridge.call(v_name, "endsWith", [@bridge.value(".js")])
                }),
              ],
            ),
          ]),
        ]),
      )
      let v_keys : @bridge.V = @bridge.construct(@bridge.global("Set"), [
        @bridge.call(v_paths, "flatMap", [
          @bridge.value((v_path : @bridge.V) => {
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(
                      @bridge.call(
                        @bridge.get(bindings, "fs"),
                        "readFileSync",
                        [
                          @bridge.construct(@bridge.global("URL"), [
                            v_path,
                            @bridge.get(@bridge.get(bindings, "meta"), "url"),
                          ]),
                          @bridge.value("utf8"),
                        ],
                      ),
                      "matchAll",
                      [
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value(
                            "[\"']((?:code|nav|common|pack|desk|flow|shell|task)\\.[a-z_]+)[\"']",
                          ),
                          @bridge.value("g"),
                        ]),
                      ],
                    ),
                  ]),
                ]),
              ),
              "map",
              [
                @bridge.value((v_match : @bridge.V) => {
                  @bridge.get(v_match, @bridge.text(@bridge.value(1)))
                }),
              ],
            )
          }),
        ]),
      ])
      for
        item_3248 in @bridge.entries(
          @bridge.list([
            @bridge.value("source"),
            @bridge.value("review"),
            @bridge.value("browser"),
            @bridge.value("terminal"),
            @bridge.value("compare"),
          ]),
        ) {
        let v_view : @bridge.V = item_3248
        @bridge.call(v_keys, "add", [
          @bridge.value("code.pane_" + @bridge.text(v_view) + ""),
        ])
        |> ignore
      }
      for
        item_3356 in @bridge.entries(
          @bridge.list([@bridge.value("staged"), @bridge.value("working")]),
        ) {
        let v_area : @bridge.V = item_3356
        for
          item_3398 in @bridge.entries(
            @bridge.list([
              @bridge.value("modified"),
              @bridge.value("added"),
              @bridge.value("deleted"),
              @bridge.value("renamed"),
              @bridge.value("copied"),
              @bridge.value("conflict"),
              @bridge.value("ignored"),
            ]),
          ) {
          let v_status : @bridge.V = item_3398
          @bridge.call(v_keys, "add", [
            @bridge.value(
              "code.git_" +
              @bridge.text(v_area) +
              "_" +
              @bridge.text(v_status) +
              "",
            ),
          ])
          |> ignore
        }
      }
      let v_missing : @bridge.V = @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_keys]),
          ]),
        ),
        "filter",
        [
          @bridge.value((v_key : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_key, "endsWith", [@bridge.value("_")]),
                ),
              ),
              () => {
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(v_english_catalog, @bridge.text(v_key)),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(v_chinese_catalog, @bridge.text(v_key)),
                      ),
                    )
                  },
                )
              },
            )
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_missing,
        @bridge.list([]),
        @bridge.value("missing UI translation keys"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Code headings distinguish default labels from user task titles",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<div class=\"mooncode-context-bar\"><div><strong data-i18n-scope=\"interface\">New chat</strong><span data-i18n-scope=\"content\">Review</span></div></div><div class=\"mooncode-empty\"><h1 data-i18n-scope=\"interface\">Request saved</h1><h1 data-i18n-scope=\"content\">New chat</h1></div>",
            ),
          ]),
        )
        let group_4805 : @bridge.V = @bridge.get(v_dom, "window")
        let v_document : @bridge.V = @bridge.get(group_4805, "document")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("strong"),
            ]),
            "textContent",
          ),
          @bridge.value("新建对话"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("span"),
            ]),
            "textContent",
          ),
          @bridge.value("Review"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_document, "querySelectorAll", [
                    @bridge.value("h1"),
                  ]),
                ]),
              ]),
            ),
            "map",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.get(v_node, "textContent")
              }),
            ],
          ),
          @bridge.list([
            @bridge.value("请求已保存"),
            @bridge.value("New chat"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Book default headings and attachment actions translate without renaming content",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<header class=\"wiki-chat-header\"><h2 data-i18n-scope=\"interface\" data-i18n=\"task.new\">New task</h2><h2 data-i18n-scope=\"content\">New task</h2></header>\n    <header class=\"wiki-viewer-header\"><h2 data-i18n-scope=\"interface\" data-i18n=\"task.document\">Document</h2><h2 data-i18n-scope=\"content\">Document</h2></header>\n    <div><span data-i18n-scope=\"content\">Skills</span><button aria-label=\"Remove attached file Skills\">×</button></div>",
            ),
          ]),
        )
        {
          let outcome = @bridge.attempt(() => {
            @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(
                        @bridge.get(@bridge.get(v_dom, "window"), "document"),
                        "querySelectorAll",
                        [@bridge.value("h2")],
                      ),
                    ]),
                  ]),
                ),
                "map",
                [
                  @bridge.value((v_node : @bridge.V) => {
                    @bridge.get(v_node, "textContent")
                  }),
                ],
              ),
              @bridge.list([
                @bridge.value("新任务"),
                @bridge.value("New task"),
                @bridge.value("文档"),
                @bridge.value("Document"),
              ]),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.call(
                  @bridge.get(@bridge.get(v_dom, "window"), "document"),
                  "querySelector",
                  [@bridge.value("span")],
                ),
                "textContent",
              ),
              @bridge.value("Skills"),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.call(
                @bridge.call(
                  @bridge.get(@bridge.get(v_dom, "window"), "document"),
                  "querySelector",
                  [@bridge.value("button")],
                ),
                "getAttribute",
                [@bridge.value("aria-label")],
              ),
              @bridge.value("移除附件 Skills"),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "secondary surface messages translate while book names and drafts stay authored",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<div class=\"work-book-switcher\"><summary><span data-i18n-scope=\"interface\">No workspace</span></summary></div>\n    <div class=\"work-book-switcher\"><summary><span data-i18n-scope=\"content\">Review</span></summary></div>\n    <aside class=\"work-detail-drawer\"><h3>Preferences & glossary</h3><select aria-label=\"Preference type\"><option value=\"name\">Name & spelling</option></select>\n    <textarea placeholder=\"What MoonDesk should use or remember\">Results</textarea><p role=\"status\">Loading preferences…</p></aside>\n    <p id=\"refresh\">Refreshing 8 items</p><p id=\"package\">Inspecting package contents…</p>",
            ),
          ]),
        )
        let group_6810 : @bridge.V = @bridge.get(v_dom, "window")
        let v_document : @bridge.V = @bridge.get(group_6810, "document")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("[data-i18n-scope=\"interface\"]"),
            ]),
            "textContent",
          ),
          @bridge.value("未选择知识库"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("[data-i18n-scope=\"content\"]"),
            ]),
            "textContent",
          ),
          @bridge.value("Review"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("h3"),
            ]),
            "textContent",
          ),
          @bridge.get(
            v_chinese_catalog,
            @bridge.text(@bridge.value("preferences.heading")),
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("select"),
            ]),
            "getAttribute",
            [@bridge.value("aria-label")],
          ),
          @bridge.value("偏好类型"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("select"),
            ]),
            "value",
          ),
          @bridge.value("name"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("textarea"),
            ]),
            "value",
          ),
          @bridge.value("Results"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("[role=\"status\"]"),
            ]),
            "textContent",
          ),
          @bridge.value("正在加载偏好设置…"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("#refresh"),
            ]),
            "textContent",
          ),
          @bridge.value("正在刷新 8 项"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("#package"),
            ]),
            "textContent",
          ),
          @bridge.value("正在检查文件包内容…"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "new and rerendered controls translate text, placeholders and icon tooltips together",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value("<main></main>"),
          ]),
        )
        let group_7770 : @bridge.V = @bridge.get(v_dom, "window")
        let v_document : @bridge.V = @bridge.get(group_7770, "document")
        let v_button : @bridge.V = @bridge.checked_call(
          v_document,
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_button, "textContent", @bridge.value("Start a task"))
        |> ignore
        for
          item_7889 in @bridge.entries(
            @bridge.list([
              @bridge.value("aria-label"),
              @bridge.value("title"),
              @bridge.value("data-tooltip"),
            ]),
          ) {
          let v_attr : @bridge.V = item_7889
          @bridge.checked_call(v_button, "setAttribute", [
            v_attr,
            @bridge.value("Start a task"),
          ])
          |> ignore
        }
        @bridge.checked_call(
          @bridge.checked_call(v_document, "querySelector", [
            @bridge.value("main"),
          ]),
          "append",
          [v_button],
        )
        |> ignore
        let v_input : @bridge.V = @bridge.checked_call(
          v_document,
          "createElement",
          [@bridge.value("textarea")],
        )
        @bridge.put(
          v_input,
          "placeholder",
          @bridge.value("Describe a result, a change, or a question…"),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_call(v_document, "querySelector", [
            @bridge.value("main"),
          ]),
          "append",
          [v_input],
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.invoke(@bridge.global("setTimeout"), [
                v_resolve,
                @bridge.value(0),
              ])
            }),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_button, "textContent"),
          @bridge.value("开始任务"),
        ])
        |> ignore
        for
          item_8310 in @bridge.entries(
            @bridge.list([
              @bridge.value("aria-label"),
              @bridge.value("title"),
              @bridge.value("data-tooltip"),
            ]),
          ) {
          let v_attr : @bridge.V = item_8310
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_button, "getAttribute", [v_attr]),
            @bridge.value("开始任务"),
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_input, "placeholder"),
          @bridge.value("描述想要的成果、修改或问题…"),
        ])
        |> ignore
        @bridge.checked_call(v_button, "setAttribute", [
          @bridge.value("data-tooltip"),
          @bridge.value("Recent tasks"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.invoke(@bridge.global("setTimeout"), [
                v_resolve,
                @bridge.value(0),
              ])
            }),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_button, "dataset"), "tooltip"),
          @bridge.value("最近任务"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_document, "body"), "style"),
            "fontFamily",
          ),
          @bridge.value(""),
          @bridge.value("locale must not override the shared font"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "translation leaves user content, technical values and nested attributes intact",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<main>\n    <section data-i18n-scope=\"content\"><span title=\"Results\" aria-label=\"Ready\">Review</span></section>\n    <pre><span title=\"Ready\">Results</span></pre><textarea>Review</textarea>\n    <div contenteditable=\"true\">Results</div><button class=\"work-book-option\" title=\"Review\"><span>Review</span></button>\n    <p>2 ready · 2 installed</p><button aria-label=\"Details for Review: Ready\"></button>\n  </main>",
            ),
          ]),
        )
        let group_9309 : @bridge.V = @bridge.get(v_dom, "window")
        let v_document : @bridge.V = @bridge.get(group_9309, "document")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("[data-i18n-scope] span"),
            ]),
            "outerHTML",
          ),
          @bridge.value(
            "<span title=\"Results\" aria-label=\"Ready\">Review</span>",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("pre"),
            ]),
            "textContent",
          ),
          @bridge.value("Results"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("pre span"),
            ]),
            "title",
          ),
          @bridge.value("Ready"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("textarea"),
            ]),
            "value",
          ),
          @bridge.value("Review"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("[contenteditable]"),
            ]),
            "textContent",
          ),
          @bridge.value("Results"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value(".work-book-option"),
            ]),
            "textContent",
          ),
          @bridge.value("Review"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("p"),
            ]),
            "textContent",
          ),
          @bridge.value("2 个可用 · 2 个已安装"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("button[aria-label]"),
            ]),
            "getAttribute",
            [@bridge.value("aria-label")],
          ),
          @bridge.value("Review 的详情：可用"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Desk section aliases translate without changing filenames, paths or rename fields",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_fixture : @bridge.V = @bridge.value(
          "<div data-testid=\"desk-file-row\" title=\"inbox\" data-i18n-preserve=\"title\" data-path=\"inbox\">\n    <span class=\"desk-file-name\" data-i18n-scope=\"interface\"><strong data-i18n=\"desk.section_inbox\">Inbox</strong></span></div>\n    <span class=\"folder-label\" data-i18n-scope=\"interface\" data-i18n=\"desk.section_review_queue\">Review Queue</span>\n    <div data-testid=\"desk-file-row\" title=\"Skills\" data-i18n-preserve=\"title\" data-path=\"Skills\">\n      <span class=\"desk-file-name\" data-i18n-scope=\"content\"><strong>Skills</strong></span></div>\n    <span class=\"folder-label\">Tools</span><h3 data-i18n-scope=\"content\">Inbox</h3>\n    <input data-i18n-scope=\"content\" value=\"Review Queue\" placeholder=\"Review Queue\">",
        )
        for
          item_10882 in @bridge.entries(
            @bridge.list([@bridge.value("zh-Hans"), @bridge.value("en-US")]),
          ) {
          let v_locale : @bridge.V = item_10882
          let v_dom : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_localized_d_o_m.val, [v_fixture, v_locale]),
          )
          let group_10990 : @bridge.V = @bridge.get(v_dom, "window")
          let v_document : @bridge.V = @bridge.get(group_10990, "document")
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(v_document, "querySelector", [
                @bridge.value("[data-i18n=\"desk.section_inbox\"]"),
              ]),
              "textContent",
            ),
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_locale, @bridge.value("zh-Hans"))),
              ) {
              @bridge.value("收件箱")
            } else {
              @bridge.value("Inbox")
            },
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(v_document, "querySelector", [
                @bridge.value("[data-i18n=\"desk.section_review_queue\"]"),
              ]),
              "textContent",
            ),
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_locale, @bridge.value("zh-Hans"))),
              ) {
              @bridge.value("审阅队列")
            } else {
              @bridge.value("Review Queue")
            },
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(v_document, "querySelector", [
                @bridge.value("[data-path=\"inbox\"]"),
              ]),
              "title",
            ),
            @bridge.value("inbox"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(v_document, "querySelector", [
                @bridge.value("[data-path=\"Skills\"]"),
              ]),
              "title",
            ),
            @bridge.value("Skills"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(v_document, "querySelector", [
                @bridge.value("[data-path=\"Skills\"] strong"),
              ]),
              "textContent",
            ),
            @bridge.value("Skills"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(v_document, "querySelector", [
                @bridge.value(".folder-label:not([data-i18n])"),
              ]),
              "textContent",
            ),
            @bridge.value("Tools"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(v_document, "querySelector", [
                @bridge.value("h3"),
              ]),
              "textContent",
            ),
            @bridge.value("Inbox"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(v_document, "querySelector", [
                @bridge.value("input"),
              ]),
              "value",
            ),
            @bridge.value("Review Queue"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.checked_call(v_document, "querySelector", [
                @bridge.value("input"),
              ]),
              "placeholder",
            ),
            @bridge.value("Review Queue"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "explicit attribute keys update without replacing button icons",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<button data-i18n-aria-label=\"shell.results\" data-i18n-data-tooltip=\"shell.results\"><svg></svg></button>",
            ),
          ]),
        )
        let v_button : @bridge.V = @bridge.checked_call(
          @bridge.get(@bridge.get(v_dom, "window"), "document"),
          "querySelector",
          [@bridge.value("button")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_button, "getAttribute", [
            @bridge.value("aria-label"),
          ]),
          @bridge.value("成果"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_button, "dataset"), "tooltip"),
          @bridge.value("成果"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_button, "querySelector", [@bridge.value("svg")]),
        ])
        |> ignore
        @bridge.checked_call(v_button, "setAttribute", [
          @bridge.value("data-i18n-aria-label"),
          @bridge.value("shell.recent_tasks"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.invoke(@bridge.global("setTimeout"), [
                v_resolve,
                @bridge.value(0),
              ])
            }),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_button, "getAttribute", [
            @bridge.value("aria-label"),
          ]),
          @bridge.value("最近任务"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "translated option labels preserve submitted values and selection",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<select><option>low</option><option selected>high</option></select>",
            ),
          ]),
        )
        let v_select : @bridge.V = @bridge.checked_call(
          @bridge.get(@bridge.get(v_dom, "window"), "document"),
          "querySelector",
          [@bridge.value("select")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_select, "value"),
          @bridge.value("high"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(v_select, "options"),
                ]),
              ]),
            ),
            "map",
            [
              @bridge.value((v_option : @bridge.V) => {
                @bridge.list([
                  @bridge.get(v_option, "value"),
                  @bridge.get(v_option, "textContent"),
                ])
              }),
            ],
          ),
          @bridge.list([
            @bridge.list([@bridge.value("low"), @bridge.value("低")]),
            @bridge.list([@bridge.value("high"), @bridge.value("高")]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "language preference stays in the workspace tools after a shell rerender",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<header><div class=\"work-tools-options\"></div></header>",
            ),
          ]),
        )
        let group_13180 : @bridge.V = @bridge.get(v_dom, "window")
        let v_document : @bridge.V = @bridge.get(group_13180, "document")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_document, "querySelector", [
            @bridge.value(".work-tools-options #moonsuite-language"),
          ]),
        ])
        |> ignore
        @bridge.put(
          @bridge.checked_call(v_document, "querySelector", [
            @bridge.value("header"),
          ]),
          "innerHTML",
          @bridge.value("<div class=\"work-tools-options\"></div>"),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.invoke(@bridge.global("setTimeout"), [
                v_resolve,
                @bridge.value(0),
              ])
            }),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelectorAll", [
              @bridge.value("#moonsuite-language"),
            ]),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value(".work-tools-options select"),
            ]),
            "value",
          ),
          @bridge.value("zh-Hans"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "empty legacy keys still translate, missing keys keep their authored fallback",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<p data-i18n=\"\">Execution controls are unavailable</p><button data-i18n-aria-label=\"missing.key\" aria-label=\"Action\">Action</button>",
            ),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
              "querySelector",
              [@bridge.value("p")],
            ),
            "textContent",
          ),
          @bridge.value("运行控制暂不可用"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
              "querySelector",
              [@bridge.value("button")],
            ),
            "getAttribute",
            [@bridge.value("aria-label")],
          ),
          @bridge.value("Action"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_dom, "window"), "MoonSuiteI18n"),
            "text",
            [@bridge.value("Open an unrecognized feature")],
          ),
          @bridge.value("Open an unrecognized feature"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "editor status observers settle when their labels are localized",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_observer : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<main><span id=\"cursor\"></span><button id=\"check\"></button></main>",
            ),
          ]),
        )
        @bridge.put(
          @bridge.get(v_dom, "window"),
          "setUiText",
          @bridge.get(
            @bridge.checked_invoke(@bridge.get(bindings, "instantiate"), [
              @bridge.value("./ui-locale.js"),
              @bridge.get(v_dom, "window"),
            ]),
            "setUiText",
          ),
        )
        |> ignore
        let v_cursor : @bridge.V = @bridge.checked_call(
          @bridge.get(@bridge.get(v_dom, "window"), "document"),
          "querySelector",
          [@bridge.value("#cursor")],
        )
        let v_check : @bridge.V = @bridge.checked_call(
          @bridge.get(@bridge.get(v_dom, "window"), "document"),
          "querySelector",
          [@bridge.value("#check")],
        )
        let mut v_passes : @bridge.V = @bridge.value(0)
        v_observer.val = @bridge.checked_construct(
          @bridge.get(@bridge.get(v_dom, "window"), "MutationObserver"),
          [
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      {
                        v_passes = @bridge.add(v_passes, @bridge.value(1))
                        v_passes
                      },
                      @bridge.value(20),
                      ">",
                    ),
                  ),
                ) {
                @bridge.call(v_observer.val, "disconnect", []) |> ignore
                return @bridge.missing
              }
              @bridge.call(@bridge.get(v_dom, "window"), "setUiText", [
                v_cursor,
                @bridge.value("Ln 1, Col 1"),
              ])
              |> ignore
              @bridge.call(@bridge.get(v_dom, "window"), "setUiText", [
                v_check,
                @bridge.value("Check workspace"),
              ])
              |> ignore
              @bridge.missing
            }),
          ],
        )
        @bridge.checked_call(v_observer.val, "observe", [
          @bridge.get(
            @bridge.get(@bridge.get(v_dom, "window"), "document"),
            "body",
          ),
          @bridge.object([
            ("childList", @bridge.value(true)),
            ("subtree", @bridge.value(true)),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "setUiText", [
          v_cursor,
          @bridge.value("Ln 1, Col 1"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.invoke(@bridge.global("setTimeout"), [
                v_resolve,
                @bridge.value(0),
              ])
            }),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_cursor, "textContent"),
          @bridge.value("第 1 行，第 1 列"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_check, "textContent"),
          @bridge.value("检查工作区"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(@bridge.compare(v_passes, @bridge.value(4), "<")),
          @bridge.value(
            "editor observers did not settle: " + @bridge.text(v_passes) + "",
          ),
        ])
        |> ignore
        @bridge.checked_call(v_observer.val, "disconnect", []) |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "English stays English and an explicit language change removes the URL override",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<button data-i18n=\"shell.start_task\">Start a task</button>",
            ),
            @bridge.value("en-US"),
          ]),
        )
        let group_15605 : @bridge.V = @bridge.get(v_dom, "window")
        let v_document : @bridge.V = @bridge.get(group_15605, "document")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("button"),
            ]),
            "textContent",
          ),
          @bridge.value("Start a task"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_document, "documentElement"), "lang"),
          @bridge.value("en-US"),
        ])
        |> ignore
        let v_context : @bridge.V = @bridge.checked_invoke(v_runtime.val, [])
        @bridge.put(v_context, "URL", @bridge.global("URL")) |> ignore
        @bridge.put(
          @bridge.get(v_context, "location"),
          "href",
          @bridge.value("http://localhost/?workspace=coding&locale=zh-Hans"),
        )
        |> ignore
        let mut v_replaced : @bridge.V = @bridge.missing
        let mut v_reloaded : @bridge.V = @bridge.value(false)
        @bridge.put(
          v_context,
          "history",
          @bridge.object([
            ("state", @bridge.null_value),
            (
              "replaceState",
              @bridge.value((
                _v__state : @bridge.V,
                _v__title : @bridge.V,
                v_url : @bridge.V,
              ) => {
                ({
                  v_replaced = @bridge.invoke(@bridge.global("String"), [v_url])
                  v_replaced
                })
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_context, "location"),
          "reload",
          @bridge.value(() => {
            ({
              v_reloaded = @bridge.value(true)
              v_reloaded
            })
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.checked_call(v_context, "storeLocale", [@bridge.value("en-US")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_replaced,
          @bridge.value("http://localhost/?workspace=coding"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_context, "window"), "name"),
          @bridge.value("moonsuite-locale:en-US"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [v_reloaded])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("text templates translate dynamic UI copy"),
    @bridge.value(() => {
      let v_context : @bridge.V = @bridge.invoke(v_runtime.val, [])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "translateTextForTest", [
          @bridge.value("3 sessions"),
        ]),
        @bridge.value("3 个会话"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "translateTextForTest", [
          @bridge.value(
            "A copied MoonClaw service configuration points to an unavailable managed runtime; reinstall MoonClaw to repair it",
          ),
        ]),
        @bridge.value(
          "复制的 MoonClaw 服务配置指向不可用的托管运行时；请重新安装 MoonClaw 以修复。",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "messageForTest", [
          @bridge.value("code.github_find_file"),
        ]),
        @bridge.value("查找 PR 文件"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "messageForTest", [
          @bridge.value("code.github_filter_count"),
          @bridge.object([
            ("visible", @bridge.value(1)),
            ("total", @bridge.value(260)),
          ]),
        ]),
        @bridge.value("显示 1 / 260 个 PR 文件"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "messageForTest", [
          @bridge.value("code.github_conversation_context"),
          @bridge.object([("head", @bridge.value("4abc2389"))]),
        ]),
        @bridge.value(
          "在提交 4abc2389 评论 PR 对话 · 评论将对有权访问此 PR 的读者公开",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "messageForTest", [
          @bridge.value("code.github_line_location_right"),
          @bridge.object([
            ("path", @bridge.value(".github/workflows/ci.yml")),
            ("line", @bridge.value(45)),
          ]),
        ]),
        @bridge.value("评论 .github/workflows/ci.yml · 新文件第 45 行"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "accessibility attributes use explicit keys without mixed-language templates",
    ),
    @bridge.value(() => {
      let v_context : @bridge.V = @bridge.invoke(v_runtime.val, [])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "translateAttributeForTest", [
          @bridge.value("Wiki"),
        ]),
        @bridge.value("知识库"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "messageForTest", [
          @bridge.value("code.search_sessions"),
        ]),
        @bridge.value("搜索 MoonCode 会话"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
        @bridge.call(v_context, "messageForTest", [
          @bridge.value("code.search_sessions"),
        ]),
        @bridge.value("Search MoonCode 个会话"),
      ])
      |> ignore
      let v_source_text : @bridge.V = @bridge.call(
        @bridge.get(bindings, "fs"),
        "readFileSync",
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("main/mooncode_views.mbt"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_source_text,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "data_set\\(\"i18n-aria-label\", \"code\\.search_sessions\"\\)",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Code runtime messages use complete translations instead of matching fragments",
    ),
    @bridge.value(() => {
      let v_context : @bridge.V = @bridge.invoke(v_runtime.val, [])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "translateTextForTest", [
          @bridge.value("MoonClaw is not installed"),
        ]),
        @bridge.value("尚未安装 MoonClaw"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "messageForTest", [
          @bridge.value("code.moonclaw_not_installed"),
        ]),
        @bridge.value("尚未安装 MoonClaw"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_context, "messageForTest", [
          @bridge.value("code.runtime_unavailable"),
        ]),
        @bridge.value("代码运行环境不可用"),
      ])
      |> ignore
      let v_source_text : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.list([
            @bridge.value("main/mooncode_views.mbt"),
            @bridge.value("main/mooncode_center_views.mbt"),
            @bridge.value("main/mooncode_editor_setup_views.mbt"),
          ]),
          "map",
          [
            @bridge.value((v_p : @bridge.V) => {
              @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
                @bridge.construct(@bridge.global("URL"), [
                  v_p,
                  @bridge.get(@bridge.get(bindings, "meta"), "url"),
                ]),
                @bridge.value("utf8"),
              ])
            }),
          ],
        ),
        "join",
        [@bridge.value("\n")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_source_text,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "\"MoonClaw is not installed\" => \"code\\.moonclaw_not_installed\"",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_source_text,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("mooncode_capability_title_i18n_key"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "system language choice uses one locale instead of a bilingual label",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.invoke(v_runtime.val, [@bridge.value("?locale=en-US")]),
          "systemLanguageLabelForTest",
          [],
        ),
        @bridge.value("System language"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.invoke(v_runtime.val, [@bridge.value("?locale=zh-Hans")]),
          "systemLanguageLabelForTest",
          [],
        ),
        @bridge.value("系统语言"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "ordinary Code assistance capability copy translates in Simplified Chinese",
    ),
    @bridge.value(() => {
      let v_context : @bridge.V = @bridge.invoke(v_runtime.val, [])
      let v_copy : @bridge.V = @bridge.list([
        @bridge.value("Optional capability"),
        @bridge.value("Code assistance"),
        @bridge.value("Code assistance is ready"),
        @bridge.value("You can start or continue Code conversations."),
        @bridge.value("Code assistance is stopped"),
        @bridge.value("Start Code assistance before beginning a conversation."),
        @bridge.value("Configure models in MoonGate"),
        @bridge.value(
          "Open MoonGate to add a model provider and connect it to MoonDesk, then check again.",
        ),
        @bridge.value("Code assistance is not installed"),
        @bridge.value("Install Code assistance to use Code conversations."),
        @bridge.value("Code assistance needs configuration"),
        @bridge.value("Review the configuration before using Code assistance."),
        @bridge.value("Code assistance is not supported here"),
        @bridge.value(
          "You can continue with Pages and files without local Code assistance.",
        ),
        @bridge.value("Code assistance status is unavailable"),
        @bridge.value(
          "Check again when status information is available. Pages and files remain available.",
        ),
        @bridge.value("running"),
        @bridge.value("installed, stopped"),
        @bridge.value("setup needed"),
        @bridge.value("not installed"),
        @bridge.value("needs configuration"),
        @bridge.value("not supported"),
        @bridge.value("checking"),
        @bridge.value("Start Code assistance"),
        @bridge.value("Install Code assistance"),
        @bridge.value("Open MoonGate"),
        @bridge.value("Review configuration"),
        @bridge.value("Check again"),
        @bridge.value("Installing Code assistance…"),
        @bridge.value("Preparing Code assistance. This can take a moment."),
      ])
      for item_20270 in @bridge.entries(v_copy) {
        let v_english : @bridge.V = item_20270
        let v_translated : @bridge.V = @bridge.call(
          v_context,
          "translateTextForTest",
          [v_english],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
          v_translated,
          v_english,
          @bridge.value(
            "expected Simplified Chinese for: " + @bridge.text(v_english) + "",
          ),
        ])
        |> ignore
      }
      for
        item_20457 in @bridge.entries(
          @bridge.list([
            @bridge.value("MoonClaw needs setup"),
            @bridge.value(
              "Enable the installed MoonClaw product from MoonGate; no path or service file editing is required here.",
            ),
            @bridge.value("Open MoonGate setup"),
          ]),
        ) {
        let v_legacy : @bridge.V = item_20457
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(v_source, "includes", [v_legacy]),
          @bridge.value(false),
          @bridge.value(
            "generated catalog retained legacy copy: " +
            @bridge.text(v_legacy) +
            "",
          ),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "ordinary Code assistance source keys have complete catalog parity",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "keys", [v_chinese_catalog]),
          "sort",
          [],
        ),
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "keys", [v_english_catalog]),
          "sort",
          [],
        ),
        @bridge.value("English and Simplified Chinese catalog keys differ"),
      ])
      |> ignore
      let v_rendered_keys : @bridge.V = @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.construct(@bridge.global("Set"), [
                @bridge.call(
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.call(v_capability_sources, "matchAll", [
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("\"(code\\.assistance_[^\"]+)\""),
                            @bridge.value("g"),
                          ]),
                        ]),
                      ]),
                    ]),
                  ),
                  "map",
                  [
                    @bridge.value((v_match : @bridge.V) => {
                      @bridge.get(v_match, @bridge.text(@bridge.value(1)))
                    }),
                  ],
                ),
              ]),
            ]),
          ]),
        ),
        "sort",
        [],
      )
      let v_catalog_keys : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "keys", [v_english_catalog]),
          "filter",
          [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.call(v_key, "startsWith", [
                @bridge.value("code.assistance_"),
              ])
            }),
          ],
        ),
        "sort",
        [],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_rendered_keys,
        v_catalog_keys,
        @bridge.value("ordinary Code-assistance source and catalog keys differ"),
      ])
      |> ignore
      let v_context : @bridge.V = @bridge.invoke(v_runtime.val, [])
      for item_21447 in @bridge.entries(v_rendered_keys) {
        let v_key : @bridge.V = item_21447
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(v_context, "messageForTest", [v_key]),
          @bridge.get(v_chinese_catalog, @bridge.text(v_key)),
          @bridge.value(
            "generated catalog does not resolve " + @bridge.text(v_key) + "",
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.get(v_chinese_catalog, @bridge.text(v_key)),
          @bridge.get(v_english_catalog, @bridge.text(v_key)),
          @bridge.value(
            "Simplified Chinese falls back to English for " +
            @bridge.text(v_key) +
            "",
          ),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Book conversations translate actions and preserve identical names in the report",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_localized_d_o_m.val, [
            @bridge.value(
              "<div class=\"wiki-chat-message\">\n    <span class=\"wiki-chat-speaker\">You</span><p>You</p>\n    <button aria-label=\"Pin answer to synthesis\" title=\"Copy answer as Markdown\"></button>\n    <button>Use in document</button><button>Teach this book</button></div>\n    <aside><strong>Background check completed</strong><p data-i18n-scope=\"content\">Open result</p>\n    <button>Open result</button></aside>",
            ),
          ]),
        )
        let group_22313 : @bridge.V = @bridge.get(v_dom, "window")
        let v_document : @bridge.V = @bridge.get(group_22313, "document")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("span"),
            ]),
            "textContent",
          ),
          @bridge.value("你"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("p"),
            ]),
            "textContent",
          ),
          @bridge.value("You"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("button"),
            ]),
            "title",
          ),
          @bridge.value("复制回答为 Markdown"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("button"),
            ]),
            "getAttribute",
            [@bridge.value("aria-label")],
          ),
          @bridge.value("固定到综合整理"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_document, "querySelectorAll", [
                    @bridge.value("button"),
                  ]),
                ]),
              ]),
            ),
            "map",
            [
              @bridge.value((v_n : @bridge.V) => @bridge.get(v_n, "textContent")),
            ],
          ),
          @bridge.list([
            @bridge.value(""),
            @bridge.value("用于文档"),
            @bridge.value("教给本书"),
            @bridge.value("打开成果"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("strong"),
            ]),
            "textContent",
          ),
          @bridge.value("后台任务已完成"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_document, "querySelector", [
              @bridge.value("aside p"),
            ]),
            "textContent",
          ),
          @bridge.value("Open result"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
