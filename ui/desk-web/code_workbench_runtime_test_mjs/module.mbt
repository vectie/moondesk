///|
/// ui/rabbita-desk/code-workbench-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "prompt grows, shrinks after clearing, and reflows only when its draft or width changes",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value(
            "<div class=\"mooncode-chat-surface\"><textarea></textarea></div>",
          ),
        ],
      )
      {
        let outcome = @bridge.attempt(() => {
          let v_input : @bridge.V = @bridge.call(
            @bridge.get(@bridge.get(v_dom, "window"), "document"),
            "querySelector",
            [@bridge.value("textarea")],
          )
          let mut v_reads : @bridge.V = @bridge.value(0)
          let mut v_width : @bridge.V = @bridge.value(720)
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            v_input,
            @bridge.value("clientWidth"),
            @bridge.object([("get", @bridge.value(() => { return v_width }))]),
          ])
          |> ignore
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            v_input,
            @bridge.value("scrollHeight"),
            @bridge.object([
              (
                "get",
                @bridge.value(() => {
                  ({
                    let prior = v_reads
                    ({
                      v_reads = @bridge.add(v_reads, @bridge.value(1))
                      v_reads
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  return if @bridge.truth(@bridge.get(v_input, "value")) {
                    @bridge.value(81)
                  } else {
                    @bridge.value(40)
                  }
                }),
              ),
            ]),
          ])
          |> ignore
          @bridge.put(
            v_input,
            "value",
            @bridge.value("First line\nSecond line\nThird line"),
          )
          |> ignore
          @bridge.call(v_input, "setSelectionRange", [
            @bridge.value(9),
            @bridge.value(12),
          ])
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "resizePrompt"), [v_input])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_input, "style"), "height"),
            @bridge.value("81px"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_input, "selectionStart"),
            @bridge.value(9),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_input, "selectionEnd"),
            @bridge.value(12),
          ])
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "resizePrompt"), [v_input])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_reads,
            @bridge.value(1),
          ])
          |> ignore
          ({
            v_width = @bridge.value(340)
            v_width
          })
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "resizePrompt"), [v_input])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_reads,
            @bridge.value(2),
          ])
          |> ignore
          @bridge.put(v_input, "value", @bridge.value("")) |> ignore
          @bridge.invoke(@bridge.get(bindings, "resizePrompt"), [v_input])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_input, "style"), "height"),
            @bridge.value("40px"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_reads,
            @bridge.value(3),
          ])
          |> ignore
          let surface = @bridge.get(
            @bridge.get(v_input, "parentElement"),
            "style",
          )
          @bridge.call(surface, "setProperty", [
            @bridge.value("--code-composer-height"),
            @bridge.value("117"),
          ])
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "resizePrompt"), [v_input])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_input, "style"), "height"),
            @bridge.value("117px"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_reads,
            @bridge.value(3),
          ])
          |> ignore
          @bridge.call(surface, "removeProperty", [
            @bridge.value("--code-composer-height"),
          ])
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "resizePrompt"), [v_input])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_input, "style"), "height"),
            @bridge.value("40px"),
          ])
          |> ignore
          None
        })
        @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
        match outcome {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.throw_error(failure)
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "new workspaces start with chat while explicitly opened tools are remembered",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "initialWorkbenchLayout"), []),
        @bridge.object([
          ("view", @bridge.value("source")),
          ("focus", @bridge.value("chat")),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "initialWorkbenchLayout"), [
          @bridge.object([
            ("view", @bridge.value("terminal")),
            ("focus", @bridge.value("split")),
          ]),
        ]),
        @bridge.object([
          ("view", @bridge.value("terminal")),
          ("focus", @bridge.value("split")),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "initialWorkbenchLayout"), [
          @bridge.object([
            ("view", @bridge.value("stale-pane")),
            ("focus", @bridge.value("invalid")),
          ]),
        ]),
        @bridge.object([
          ("view", @bridge.value("source")),
          ("focus", @bridge.value("chat")),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "cross-view context opens Code using its identity in a localized shell",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value(
            "<button data-testid=\"mode-code\" title=\"打开代码\">代码</button>",
          ),
          @bridge.object([
            ("runScripts", @bridge.value("outside-only")),
            ("pretendToBeVisual", @bridge.value(true)),
            ("url", @bridge.value("http://localhost/")),
          ]),
        ],
      )
      {
        let outcome = @bridge.attempt(() => {
          let mut v_opened : @bridge.V = @bridge.value(0)
          @bridge.put(
            @bridge.call(
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
              "querySelector",
              [@bridge.value("button")],
            ),
            "onclick",
            @bridge.value(() => {
              let prior = v_opened
              ({
                v_opened = @bridge.add(v_opened, @bridge.value(1))
                v_opened
              })
              |> ignore
              prior
            }),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_dom, "window"),
            "requestWorkspaceFrame",
            @bridge.get(bindings, "requestWorkspaceFrame"),
          )
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "instantiate"), [
            @bridge.value("./code-workbench-runtime.js"),
            @bridge.get(v_dom, "window"),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_dom, "window"), "dispatchEvent", [
            @bridge.construct(
              @bridge.get(@bridge.get(v_dom, "window"), "CustomEvent"),
              [
                @bridge.value("moondesk:add-context"),
                @bridge.object([
                  (
                    "detail",
                    @bridge.object([
                      ("kind", @bridge.value("code")),
                      ("label", @bridge.value("Skills")),
                      ("path", @bridge.value("Skills")),
                      ("text", @bridge.value("Keep this exact content")),
                    ]),
                  ),
                ]),
              ],
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_opened,
            @bridge.value(1),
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
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "context is attached once with an inspectable source and exact selected text",
    ),
    @bridge.value(() => {
      let v_input : @bridge.V = @bridge.object([
        ("kind", @bridge.value("code")),
        ("label", @bridge.value("main.mbt:8")),
        ("path", @bridge.value("main.mbt")),
        ("line", @bridge.value(8)),
        ("text", @bridge.value("fn main {\n  println(\"hello\")\n}")),
      ])
      let v_contexts : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "addContextToList"),
        [@bridge.list([]), v_input],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "addContextToList"), [
            v_contexts, v_input,
          ]),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "composeCodeContext"), [
          @bridge.value("Explain the error"),
          v_contexts,
        ]),
        @bridge.value(
          "Explain the error\n\nAttached context\n### main.mbt:8\nSource: main.mbt:8\nfn main {\n  println(\"hello\")\n}",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "composeCodeContext"), [
          @bridge.value("Plain prompt"),
          @bridge.list([]),
        ]),
        @bridge.value("Plain prompt"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "context identities do not mix books, chats or separator-containing names",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
        @bridge.invoke(@bridge.get(bindings, "contextKey"), [
          @bridge.value("book:a"),
          @bridge.value("b"),
        ]),
        @bridge.invoke(@bridge.get(bindings, "contextKey"), [
          @bridge.value("book"),
          @bridge.value("a:b"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
        @bridge.invoke(@bridge.get(bindings, "contextKey"), [
          @bridge.value("book"),
          @bridge.value("first"),
        ]),
        @bridge.invoke(@bridge.get(bindings, "contextKey"), [
          @bridge.value("book"),
          @bridge.value("second"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "normalizeCodeContext"), [
          @bridge.object([("text", @bridge.value("   "))]),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "normalizeCodeContext"), [
          @bridge.null_value,
        ]),
        @bridge.null_value,
      ])
      |> ignore
      let v_terminal : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "normalizeCodeContext"),
        [
          @bridge.object([
            ("kind", @bridge.value("terminal")),
            ("text", @bridge.value("\u{001b}[31merror\n")),
            ("label", @bridge.value("Build output")),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_terminal, "text"),
        @bridge.value("\u{001b}[31merror\n"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_terminal, "line"),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "keyboard tabs wrap, skip unavailable tabs, and keep browser/editor shortcuts",
    ),
    @bridge.value(() => {
      let v_focused : @bridge.V = @bridge.list([])
      let v_activated : @bridge.V = @bridge.list([])
      let v_tabs : @bridge.V = @bridge.call(
        @bridge.list([
          @bridge.value("files"),
          @bridge.value("changes"),
          @bridge.value("preview"),
          @bridge.value("terminal"),
        ]),
        "map",
        [
          @bridge.value((v_name : @bridge.V) => {
            @bridge.object([
              ("name", v_name),
              (
                "disabled",
                @bridge.value(@bridge.equal(v_name, @bridge.value("changes"))),
              ),
              (
                "focus",
                @bridge.value(() => @bridge.call(v_focused, "push", [v_name])),
              ),
              ("scrollIntoView", @bridge.value(() => @bridge.missing)),
            ])
          }),
        ],
      )
      let mut v_prevented : @bridge.V = @bridge.value(0)
      let v_press : @bridge.V = @bridge.value((
        v_key : @bridge.V,
        v_index : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_modifiers : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.object([])
        })
        @bridge.invoke(@bridge.get(bindings, "navigateTabList"), [
          {
            let object_4047 = @bridge.object([])
            @bridge.put(object_4047, "key", v_key) |> ignore
            @bridge.put(
              object_4047,
              "target",
              @bridge.get(v_tabs, @bridge.text(v_index)),
            )
            |> ignore
            @bridge.put(
              object_4047,
              "preventDefault",
              @bridge.value(() => {
                let prior = v_prevented
                ({
                  v_prevented = @bridge.add(v_prevented, @bridge.value(1))
                  v_prevented
                })
                |> ignore
                prior
              }),
            )
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4047, v_modifiers,
            ])
            |> ignore
            object_4047
          },
          v_tabs,
          @bridge.value((v_tab : @bridge.V) => {
            @bridge.call(v_activated, "push", [@bridge.get(v_tab, "name")])
          }),
        ])
      })
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_press, [@bridge.value("ArrowRight"), @bridge.value(0)]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_activated, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.value("preview"),
      ])
      |> ignore
      @bridge.invoke(v_press, [@bridge.value("ArrowRight"), @bridge.value(3)])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_activated, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.value("files"),
      ])
      |> ignore
      @bridge.invoke(v_press, [@bridge.value("ArrowLeft"), @bridge.value(0)])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_activated, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.value("terminal"),
      ])
      |> ignore
      @bridge.invoke(v_press, [@bridge.value("Home"), @bridge.value(3)])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_activated, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.value("files"),
      ])
      |> ignore
      @bridge.invoke(v_press, [@bridge.value("End"), @bridge.value(0)])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_activated, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.value("terminal"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_focused, v_activated,
      ])
      |> ignore
      for
        item_4562 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("Tab"), @bridge.object([])]),
            @bridge.list([@bridge.value("ArrowDown"), @bridge.object([])]),
            @bridge.list([
              @bridge.value("ArrowLeft"),
              @bridge.object([("altKey", @bridge.value(true))]),
            ]),
            @bridge.list([
              @bridge.value("Home"),
              @bridge.object([("ctrlKey", @bridge.value(true))]),
            ]),
            @bridge.list([
              @bridge.value("ArrowRight"),
              @bridge.object([("isComposing", @bridge.value(true))]),
            ]),
          ]),
        ) {
        let group_4573 : @bridge.V = item_4562
        let v_key : @bridge.V = @bridge.get(group_4573, "0")
        let v_modifiers : @bridge.V = @bridge.get(group_4573, "1")
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(v_press, [v_key, @bridge.value(0), v_modifiers]),
          @bridge.value(false),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_press, [@bridge.value("ArrowRight"), @bridge.value(1)]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_prevented,
        @bridge.value(5),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "file entry uses an empty chat column for the file, retaining conversations and manual splits",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "fileEntryLayout"), [
            @bridge.value("main.tex"),
          ]),
          "focus",
        ),
        @bridge.value("file"),
      ])
      |> ignore
      for
        item_5032 in @bridge.entries(
          @bridge.list([
            @bridge.object([("session", @bridge.value("a"))]),
            @bridge.object([("draft", @bridge.value("unsent"))]),
            @bridge.object([
              ("stored", @bridge.object([("focus", @bridge.value("split"))])),
            ]),
          ]),
        ) {
        let v_state : @bridge.V = item_5032
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "fileEntryLayout"), [
              @bridge.value("main.tex"),
              v_state,
            ]),
            "focus",
          ),
          @bridge.value("split"),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "fileEntryLayout"), [
            @bridge.value(""),
          ]),
          "focus",
        ),
        @bridge.value("chat"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
