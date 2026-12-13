///|
/// ui/rabbita-desk/mooncode-markdown-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "heading navigation offsets keep the original CRLF and complete large draft",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.value("# First\r\n"),
          @bridge.call(@bridge.value("unchanged "), "repeat", [
            @bridge.value(43000),
          ]),
        ),
        @bridge.value("\r\n## 证据\r\nend"),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "markdownLineOffset"), [
          v_text,
          @bridge.value(2),
        ]),
        @bridge.call(v_text, "indexOf", [@bridge.value("## 证据")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "markdownLineOffset"), [
          v_text,
          @bridge.value(0),
        ]),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "markdownLineOffset"), [
          v_text,
          @bridge.value(99),
        ]),
        @bridge.get(v_text, "length"),
      ])
      |> ignore
      let v_styles : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("./styles/type-hierarchy.css"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_styles,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "\\.wiki-document-viewer \\.markdown-editor \\{[^}]*height: 100%;[^}]*min-height: 0;",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_styles,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "\\.wiki-document-viewer \\.markdown-live-preview \\{[^}]*overflow: auto;",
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
      "Book references preserve workspace, directory and ordinary source formats",
    ),
    @bridge.value(() => {
      let v_context : @bridge.V = @bridge.object([
        ("workspace", @bridge.value("book-research")),
        ("path", @bridge.value("wiki/02-presentation/index.md")),
      ])
      for
        item_1093 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("speaker-notes.md"),
              @bridge.value("wiki/02-presentation/speaker-notes.md"),
              @bridge.value("wiki"),
            ]),
            @bridge.list([
              @bridge.value("../01-proposal/proposal.md"),
              @bridge.value("wiki/01-proposal/proposal.md"),
              @bridge.value("wiki"),
            ]),
            @bridge.list([
              @bridge.value("slides/pages/01.page"),
              @bridge.value("wiki/02-presentation/slides/pages/01.page"),
              @bridge.value("code"),
            ]),
          ]),
        ) {
        let group_1104 : @bridge.V = item_1093
        let v_source : @bridge.V = @bridge.get(group_1104, "0")
        let v_expected : @bridge.V = @bridge.get(group_1104, "1")
        let v_activity : @bridge.V = @bridge.get(group_1104, "2")
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.invoke(@bridge.get(bindings, "bookReference"), [
            v_source, v_context,
          ]),
          @bridge.value("http://localhost:4281"),
        ])
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
            @bridge.value("workspace"),
          ]),
          @bridge.value("book-research"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
            @bridge.value("path"),
          ]),
          v_expected,
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(@bridge.get(v_url, "searchParams"), "get", [
            @bridge.value("activity"),
          ]),
          v_activity,
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "bookReference"), [
          @bridge.value("../../../escape.md"),
          v_context,
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "bookReference"), [
          @bridge.value("%2e%2e/%2e%2e/%2e%2e/escape.md"),
          v_context,
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "bookReference"), [
          @bridge.value("javascript:alert(1)"),
          v_context,
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "bookReference"), [
          @bridge.value("//example.com/x"),
          v_context,
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "bookReference"), [
          @bridge.value("x.md"),
          @bridge.object([]),
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "installed renderer makes Book links clickable and coalesces live previews",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [
            @bridge.value(
              "<div id=\"app\"><div data-testid=\"mooncode-markdown-source\" data-book-workspace=\"book-research\" data-book-path=\"wiki/index.md\"></div></div>",
            ),
            @bridge.object([("url", @bridge.value("http://localhost:4281"))]),
          ],
        )
        let v_previous : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        for
          item_2297 in @bridge.entries(
            @bridge.list([
              @bridge.value("document"),
              @bridge.value("HTMLElement"),
              @bridge.value("Element"),
              @bridge.value("MutationObserver"),
            ]),
          ) {
          let v_name : @bridge.V = item_2297
          @bridge.checked_call(v_previous, "set", [
            v_name,
            @bridge.checked_call(
              @bridge.global("Object"),
              "getOwnPropertyDescriptor",
              [@bridge.global("globalThis"), v_name],
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            v_name,
            @bridge.object([
              ("configurable", @bridge.value(true)),
              (
                "value",
                @bridge.get(@bridge.get(v_dom, "window"), @bridge.text(v_name)),
              ),
            ]),
          ])
          |> ignore
        }
        {
          let outcome = @bridge.attempt_async(() => {
            let v_source : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid]")],
            )
            @bridge.put(
              v_source,
              "textContent",
              @bridge.value(
                "[阶段](02-presentation/index.md)\n\n![图](figures/theory.png)\n\n![外部](https://example.com/tracker.png)\n\n[危险](javascript:alert(1))",
              ),
            )
            |> ignore
            @bridge.checked_invoke(
              @bridge.get(bindings, "installMoonCodeMarkdownRuntime"),
              [],
            )
            |> ignore
            let v_link : @bridge.V = @bridge.checked_call(
              @bridge.get(v_source, "shadowRoot"),
              "querySelector",
              [@bridge.value("a")],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_link, "target"),
              @bridge.value("_self"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.get(v_link, "href"),
                  ]),
                  "searchParams",
                ),
                "get",
                [@bridge.value("path")],
              ),
              @bridge.value("wiki/02-presentation/index.md"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(v_source, "shadowRoot"),
                  "querySelectorAll",
                  [@bridge.value("img")],
                ),
                "length",
              ),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(v_source, "shadowRoot"),
                  "querySelector",
                  [@bridge.value("img")],
                ),
                "src",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value(
                  "\\/api\\/workspaces\\/book-research\\/raw\\?path=wiki%2Ffigures%2Ftheory.png",
                ),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(v_source, "shadowRoot"),
                  "querySelectorAll",
                  [@bridge.value("a")],
                ),
                "length",
              ),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.put(
              v_source,
              "className",
              @bridge.value("book-markdown-source"),
            )
            |> ignore
            @bridge.put(
              v_source,
              "textContent",
              @bridge.value(
                "# 论文\n\n[证据](#证据)\n\n## 证据\n\n```md\n## Not a section\n```\n\n## 证据\n\n> ## Quoted heading",
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(10),
                  ])
                }),
              ]),
            )
            |> ignore
            let v_root : @bridge.V = @bridge.get(v_source, "shadowRoot")
            let v_sections : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value("select[aria-label=\"Jump to section\"]")],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_sections, "options"), "length"),
              @bridge.value(3),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.get(v_sections, "options"),
                    ]),
                  ]),
                ),
                "map",
                [
                  @bridge.value((v_option : @bridge.V) => {
                    @bridge.get(v_option, "value")
                  }),
                ],
              ),
              @bridge.list([
                @bridge.value("论文"),
                @bridge.value("证据"),
                @bridge.value("证据-2"),
              ]),
            ])
            |> ignore
            let v_link_event : @bridge.V = @bridge.checked_construct(
              @bridge.get(@bridge.get(v_dom, "window"), "MouseEvent"),
              [
                @bridge.value("click"),
                @bridge.object([
                  ("bubbles", @bridge.value(true)),
                  ("cancelable", @bridge.value(true)),
                ]),
              ],
            )
            @bridge.checked_call(
              @bridge.checked_call(v_root, "querySelector", [@bridge.value("a")]),
              "dispatchEvent",
              [v_link_event],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_link_event, "defaultPrevented"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_root, "activeElement"), "id"),
              @bridge.value("证据"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_sections, "value"),
              @bridge.value("证据"),
            ])
            |> ignore
            @bridge.put(
              v_source,
              "textContent",
              @bridge.value(
                "[Edit Word](/?activity=code&workspace=book-research&path=wiki/proposal.docx)",
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(10),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(v_source, "shadowRoot"),
                  "querySelector",
                  [@bridge.value("a")],
                ),
                "target",
              ),
              @bridge.value("_self"),
            ])
            |> ignore
            let v_edit : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("section")],
            )
            @bridge.put(
              v_edit,
              "className",
              @bridge.value("markdown-edit-surface"),
            )
            |> ignore
            let v_editor : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("textarea")],
            )
            @bridge.put(v_editor, "className", @bridge.value("markdown-editor"))
            |> ignore
            let v_draft_text : @bridge.V = @bridge.add(
              @bridge.add(
                @bridge.value("# First\r\n"),
                @bridge.checked_call(
                  @bridge.value("Complete draft "),
                  "repeat",
                  [@bridge.value(31000)],
                ),
              ),
              @bridge.value("\r\n## Last\nTail"),
            )
            @bridge.put(v_editor, "value", v_draft_text) |> ignore
            @bridge.checked_call(v_edit, "append", [v_editor]) |> ignore
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.global("document"),
                "getElementById",
                [@bridge.value("app")],
              ),
              "append",
              [v_edit],
            )
            |> ignore
            let v_live : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("section")],
            )
            @bridge.put(
              v_live,
              "className",
              @bridge.value("markdown-live-preview"),
            )
            |> ignore
            let v_draft : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.put(
              @bridge.get(v_draft, "dataset"),
              "testid",
              @bridge.value("mooncode-markdown-source"),
            )
            |> ignore
            @bridge.checked_call(v_live, "append", [v_draft]) |> ignore
            @bridge.checked_call(v_edit, "append", [v_live]) |> ignore
            @bridge.put(
              v_draft,
              "className",
              @bridge.value("book-markdown-source"),
            )
            |> ignore
            {
              let mut v_i : @bridge.V = @bridge.value(0)
              while @bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_i, @bridge.value(20), "<"),
                      ),
                    ) {
                @bridge.put(
                  v_draft,
                  "textContent",
                  @bridge.value("# Draft " + @bridge.text(v_i) + ""),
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
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(30),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_draft, "shadowRoot"),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(180),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(v_draft, "shadowRoot"),
                  "querySelector",
                  [@bridge.value("h1")],
                ),
                "textContent",
              ),
              @bridge.value("Draft 19"),
            ])
            |> ignore
            @bridge.put(v_draft, "textContent", @bridge.get(v_editor, "value"))
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(180),
                  ])
                }),
              ]),
            )
            |> ignore
            let v_jump : @bridge.V = @bridge.checked_call(
              @bridge.get(v_draft, "shadowRoot"),
              "querySelector",
              [@bridge.value("select")],
            )
            let v_normalized : @bridge.V = @bridge.get(v_editor, "value")
            @bridge.put(v_jump, "value", @bridge.value("last")) |> ignore
            @bridge.checked_call(v_jump, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_dom, "window"), "Event"),
                [
                  @bridge.value("change"),
                  @bridge.object([("bubbles", @bridge.value(true))]),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_editor, "selectionStart"),
              @bridge.checked_call(v_normalized, "indexOf", [
                @bridge.value("## Last"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_editor, "value"),
              v_normalized,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_editor, "value"), "length"),
              @bridge.get(v_normalized, "length"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.global("document"), "activeElement"),
              v_editor,
            ])
            |> ignore
            @bridge.put(v_draft, "textContent", @bridge.value("# Only heading"))
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(180),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_draft, "shadowRoot"),
                "querySelector",
                [@bridge.value("nav")],
              ),
              @bridge.null_value,
            ])
            |> ignore
            None
          })
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
          |> ignore
          for item_5949 in @bridge.entries(v_previous) {
            let group_5960 : @bridge.V = item_5949
            let v_name : @bridge.V = @bridge.get(group_5960, "0")
            let v_descriptor : @bridge.V = @bridge.get(group_5960, "1")
            if @bridge.truth(v_descriptor) {
              @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
                @bridge.global("globalThis"),
                v_name,
                v_descriptor,
              ])
              |> ignore
            } else {
              @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
              |> ignore
            }
          }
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
      "reading position is scoped to the book and file and only restored on open",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value(
            "<div class=\"work-document-preview\"><div id=\"source\"></div></div>",
          ),
          @bridge.object([("url", @bridge.value("http://localhost"))]),
        ],
      )
      {
        let outcome = @bridge.attempt(() => {
          let group_6337 : @bridge.V = @bridge.get(v_dom, "window")
          let v_document : @bridge.V = @bridge.get(group_6337, "document")
          @bridge.put(
            @bridge.get(v_dom, "window"),
            "requestAnimationFrame",
            @bridge.value((v_callback : @bridge.V) => {
              @bridge.invoke(v_callback, [])
            }),
          )
          |> ignore
          let v_source : @bridge.V = @bridge.call(
            v_document,
            "getElementById",
            [@bridge.value("source")],
          )
          let v_view : @bridge.V = @bridge.get(v_source, "parentElement")
          let v_root : @bridge.V = @bridge.call(v_source, "attachShadow", [
            @bridge.object([("mode", @bridge.value("open"))]),
          ])
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            v_view,
            @bridge.value("clientHeight"),
            @bridge.object([("value", @bridge.value(420))]),
          ])
          |> ignore
          let v_open : @bridge.V = @bridge.value((
            v_workspace : @bridge.V,
            arg_1 : @bridge.V,
          ) => {
            let v_path : @bridge.V = @bridge.defaulted(arg_1, () => {
              @bridge.value("wiki/index.md")
            })
            @bridge.invoke(@bridge.get(bindings, "resumeReading"), [
              v_source,
              v_root,
              @bridge.object([("workspace", v_workspace), ("path", v_path)]),
            ])
          })
          @bridge.invoke(v_open, [@bridge.value("first")]) |> ignore
          @bridge.put(v_view, "scrollTop", @bridge.value(321)) |> ignore
          @bridge.call(v_view, "dispatchEvent", [
            @bridge.construct(
              @bridge.get(@bridge.get(v_dom, "window"), "Event"),
              [@bridge.value("scroll")],
            ),
          ])
          |> ignore
          @bridge.invoke(v_open, [@bridge.value("other")]) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_view, "scrollTop"),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.invoke(v_open, [
            @bridge.value("first"),
            @bridge.value("wiki/other.md"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_view, "scrollTop"),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.invoke(v_open, [@bridge.value("first")]) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_view, "scrollTop"),
            @bridge.value(321),
          ])
          |> ignore
          @bridge.put(v_view, "scrollTop", @bridge.value(72)) |> ignore
          @bridge.invoke(v_open, [@bridge.value("first")]) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_view, "scrollTop"),
            @bridge.value(72),
          ])
          |> ignore
          None
        })
        @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
