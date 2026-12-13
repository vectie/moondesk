///|
/// ui/rabbita-desk/source-markdown-links.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_sample : @bridge.V = @bridge.value((v_name : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
      @bridge.construct(@bridge.global("URL"), [
        @bridge.value(
          "../../docs/samples/markdown-links/" + @bridge.text(v_name) + ".md",
        ),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
      @bridge.value("utf8"),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "sample retargets both real guide links while preserving labels, titles, code and reference syntax",
    ),
    @bridge.value(() => {
      let v_before : @bridge.V = @bridge.invoke(v_sample, [
        @bridge.value("guide-before"),
      ])
      let v_links : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "markdownLinks"),
        [v_before],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_links, "map", [
          @bridge.value((v_link : @bridge.V) => {
            @bridge.get(v_link, "destination")
          }),
        ]),
        @bridge.list([
          @bridge.value("docs/old-guide.md"),
          @bridge.value("docs/faq.md"),
          @bridge.value("docs/old-guide.md"),
          @bridge.value("images/diagram(v1).svg"),
        ]),
      ])
      |> ignore
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
        [
          v_before,
          @bridge.get(
            @bridge.get(v_links, @bridge.text(@bridge.value(0))),
            "destinationStart",
          ),
          @bridge.value("docs/new-guide.md"),
          @bridge.value("matching"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "output"),
        @bridge.invoke(v_sample, [@bridge.value("guide-after")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_plan, "matches"), "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "applyMarkdownLinkReplacement"), [
          v_plan,
          v_before,
          @bridge.get(
            @bridge.get(v_links, @bridge.text(@bridge.value(0))),
            "destinationStart",
          ),
          @bridge.value("docs/new-guide.md"),
          @bridge.value("matching"),
        ]),
        @bridge.get(v_plan, "output"),
      ])
      |> ignore
      for item_1034 in @bridge.entries(v_links) {
        let v_link : @bridge.V = item_1034
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(v_before, "slice", [
            @bridge.get(v_link, "destinationStart"),
            @bridge.get(v_link, "destinationEnd"),
          ]),
          @bridge.get(v_link, "destination"),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "destinations retain balanced and escaped parentheses, angle forms, titles, brackets and Unicode locations",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "😀 [v2 [guide]](docs/a(b(c)).md \"A title\")\r\n![図](docs/a\\(old\\).svg) [Space](<docs/user guide.md> 'Open')",
      )
      let v_links : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "markdownLinks"),
        [v_text],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_links, "map", [
          @bridge.value((v_link : @bridge.V) => {
            @bridge.get(v_link, "destination")
          }),
        ]),
        @bridge.list([
          @bridge.value("docs/a(b(c)).md"),
          @bridge.value("docs/a\\(old\\).svg"),
          @bridge.value("<docs/user guide.md>"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_links, @bridge.text(@bridge.value(0))),
          "label",
        ),
        @bridge.value("v2 [guide]"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_links, @bridge.text(@bridge.value(0))),
          "line",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_links, @bridge.text(@bridge.value(0))),
          "column",
        ),
        @bridge.value(17),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_links, @bridge.text(@bridge.value(1))),
          "kind",
        ),
        @bridge.value("image"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_links, @bridge.text(@bridge.value(1))),
          "line",
        ),
        @bridge.value(2),
      ])
      |> ignore
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
        [
          v_text,
          @bridge.get(
            @bridge.get(v_links, @bridge.text(@bridge.value(2))),
            "destinationStart",
          ),
          @bridge.value("<new guide.md>"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "output"),
        @bridge.call(v_text, "replace", [
          @bridge.value("<docs/user guide.md>"),
          @bridge.value("<new guide.md>"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(@bridge.get(v_plan, "output"), "includes", [
          @bridge.value("\r\n"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "one vs exact matching includes images but never equivalent escaped spellings",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "[a](docs/a(b).md) ![b](docs/a(b).md) [c](docs/a\\(b\\).md) [d](<docs/a(b).md>)",
      )
      let v_links : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "markdownLinks"),
        [v_text],
      )
      let v_one : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
        [
          v_text,
          @bridge.get(
            @bridge.get(v_links, @bridge.text(@bridge.value(1))),
            "destinationStart",
          ),
          @bridge.value("other"),
          @bridge.value("one"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_one, "output"),
        @bridge.value(
          "[a](docs/a(b).md) ![b](other) [c](docs/a\\(b\\).md) [d](<docs/a(b).md>)",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(
              @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
              [
                v_text,
                @bridge.get(
                  @bridge.get(v_links, @bridge.text(@bridge.value(1))),
                  "destinationStart",
                ),
                @bridge.value("other"),
                @bridge.value("matching"),
              ],
            ),
            "matches",
          ),
          "length",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "code blocks, spans, indented code, quotes, front matter and raw HTML are excluded conservatively",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.call(
        @bridge.list([
          @bridge.value("---"),
          @bridge.value("title: \"[front](a)\""),
          @bridge.value("---"),
          @bridge.value("[visible](yes)"),
          @bridge.value("`[code](no)`"),
          @bridge.value("``span ` [code](no)``"),
          @bridge.value("~~~md"),
          @bridge.value("[fenced](no)"),
          @bridge.value("~~~"),
          @bridge.value("- ```md"),
          @bridge.value("  [container fence](no)"),
          @bridge.value("  ```"),
          @bridge.value("    [indented](no)"),
          @bridge.value("> [quoted](no)"),
          @bridge.value("<div>"),
          @bridge.value("[html](no)"),
          @bridge.value("</div>"),
          @bridge.value(""),
          @bridge.value("[after](yes)"),
          @bridge.value("\\[escaped](no)"),
        ]),
        "join",
        [@bridge.value("\n")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [v_text]),
          "map",
          [@bridge.value((v_link : @bridge.V) => @bridge.get(v_link, "label"))],
        ),
        @bridge.list([@bridge.value("visible"), @bridge.value("after")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "multiline spans and unterminated exclusions do not expose code-looking links",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [
            @bridge.value("`code\n[x](no)\n`\n[y](yes)"),
          ]),
          "map",
          [@bridge.value((v_link : @bridge.V) => @bridge.get(v_link, "label"))],
        ),
        @bridge.list([@bridge.value("y")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [
            @bridge.value("[x](yes)\n```\n[y](no)"),
          ]),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [
            @bridge.value("`unterminated\n[x](no)"),
          ]),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "reference, multiline, malformed and unsupported inline syntax is omitted",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "[ref][id]\n[id]: dest\n\n<https://example.com>\n[a](not balanced( )\n[b](url\n\"title\")\n[c](url \"bad)\n[d](ok)",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [v_text]),
          "map",
          [@bridge.value((v_link : @bridge.V) => @bridge.get(v_link, "label"))],
        ),
        @bridge.list([@bridge.value("d")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [
            @bridge.value(
              "[ref][id]\n[id]: dest\n\n[a](not balanced( )\n[b](url\n\"title\")\n[c](url \"bad)\n[d](ok)",
            ),
          ]),
          "map",
          [@bridge.value((v_link : @bridge.V) => @bridge.get(v_link, "label"))],
        ),
        @bridge.list([@bridge.value("d")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "empty and angle destinations can be authored without changing labels or title text",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(
            @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
            [@bridge.value("[label](old)"), @bridge.value(8), @bridge.value("")],
          ),
          "output",
        ),
        @bridge.value("[label]()"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(
            @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
            [
              @bridge.value("[label](old \"title\")"),
              @bridge.value(8),
              @bridge.value(""),
            ],
          )
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("inspection structure"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      for
        item_4117 in @bridge.entries(
          @bridge.list([
            @bridge.value("<>"),
            @bridge.value("docs/a(b).md"),
            @bridge.value("docs/a\\(b\\).md"),
            @bridge.value("<new path>"),
            @bridge.value("#part"),
            @bridge.value("?q=a&b=2"),
          ]),
        ) {
        let v_destination : @bridge.V = item_4117
        let v_plan : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
          [
            @bridge.value("[label](old \"title\")"),
            @bridge.value(8),
            v_destination,
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_plan, "output"),
          @bridge.value(
            "[label](" + @bridge.text(v_destination) + " \"title\")",
          ),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("invalid replacement is rejected before any source edit"),
    @bridge.value(() => {
      for
        item_4458 in @bridge.entries(
          @bridge.list([
            @bridge.value("two words"),
            @bridge.value("(unclosed"),
            @bridge.value("bad)"),
            @bridge.value("<bad"),
            @bridge.value("<a>b"),
            @bridge.value("target \"title\""),
            @bridge.value("x\ny"),
            @bridge.value("x\u{0000}y"),
            @bridge.value("x\\"),
          ]),
        ) {
        let v_value : @bridge.V = item_4458
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(
              @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
              [@bridge.value("[x](old)"), @bridge.value(4), v_value],
            )
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("destination token"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(
            @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
            [
              @bridge.value("[x](old)\n[y](keep)"),
              @bridge.value(4),
              @bridge.value("`"),
            ],
          )
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("inspection structure"),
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
      "prepared edits are immutable and bound to source, selected occurrence, input and scope",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value("[x](old)")
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
        [v_text, @bridge.value(4), @bridge.value("new"), @bridge.value("one")],
      )
      for
        item_4986 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.add(v_text, @bridge.value(" ")),
              @bridge.value(4),
              @bridge.value("new"),
              @bridge.value("one"),
            ]),
            @bridge.list([
              v_text,
              @bridge.value(5),
              @bridge.value("new"),
              @bridge.value("one"),
            ]),
            @bridge.list([
              v_text,
              @bridge.value(4),
              @bridge.value("other"),
              @bridge.value("one"),
            ]),
            @bridge.list([
              v_text,
              @bridge.value(4),
              @bridge.value("new"),
              @bridge.value("matching"),
            ]),
          ]),
        ) {
        let v_args : @bridge.V = item_4986
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(
              @bridge.get(bindings, "applyMarkdownLinkReplacement"),
              @bridge.spread([
                @bridge.list([v_plan]),
                @bridge.call(@bridge.global("Array"), "from", [v_args]),
              ]),
            )
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("changed"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(
            @bridge.get(bindings, "applyMarkdownLinkReplacement"),
            [
              {
                let object_5243 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_5243, v_plan,
                ])
                |> ignore
                object_5243
              },
              v_text,
              @bridge.value(4),
              @bridge.value("new"),
              @bridge.value("one"),
            ],
          )
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("changed"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(@bridge.global("Object"), "isFrozen", [v_plan]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(@bridge.global("Object"), "isFrozen", [
          @bridge.get(v_plan, "matches"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(@bridge.global("Object"), "isFrozen", [
          @bridge.get(
            @bridge.get(v_plan, "matches"),
            @bridge.text(@bridge.value(0)),
          ),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(
            @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
            [v_text, @bridge.value(4), @bridge.value("old")],
          ),
          "changed",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "explicit size, result, occurrence and nesting limits fail instead of returning partial edits",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [
            @bridge.call(@bridge.value("x"), "repeat", [
              @bridge.add(
                @bridge.get(
                  @bridge.get(bindings, "MARKDOWN_LINK_LIMITS"),
                  "characters",
                ),
                @bridge.value(1),
              ),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("120,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [
            @bridge.call(@bridge.value("[a](x) "), "repeat", [
              @bridge.value(1001),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("1,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [
            @bridge.call(@bridge.value("[a](x) "), "repeat", [
              @bridge.value(1000),
            ]),
          ]),
          "length",
        ),
        @bridge.value(1000),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "markdownLinks"), [
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("[a]("),
                    @bridge.call(@bridge.value("("), "repeat", [
                      @bridge.value(33),
                    ]),
                  ),
                  @bridge.value("x"),
                ),
                @bridge.call(@bridge.value(")"), "repeat", [@bridge.value(33)]),
              ),
              @bridge.value(")"),
            ),
          ]),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(
            @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
            [
              @bridge.value("[a](x) [b](x)"),
              @bridge.value(4),
              @bridge.call(@bridge.value("y"), "repeat", [@bridge.value(60000)]),
              @bridge.value("matching"),
            ],
          )
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Result exceeds"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(
            @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
            [@bridge.value("[a](x)"), @bridge.value(99), @bridge.value("y")],
          )
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("no longer available"),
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
      "reference definition titles and their continuations stay outside a real-link migration",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "[ref]: docs/guide.md \"[example](old.md)\"\n\n[continued]:\n  docs/guide.md\n  \"[title example](old.md)\"\n\n[real](old.md)",
      )
      let v_links : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "markdownLinks"),
        [v_text],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_links, "map", [
          @bridge.value((v_link : @bridge.V) => @bridge.get(v_link, "label")),
        ]),
        @bridge.list([@bridge.value("real")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(
            @bridge.get(bindings, "prepareMarkdownLinkReplacement"),
            [
              v_text,
              @bridge.get(
                @bridge.get(v_links, @bridge.text(@bridge.value(0))),
                "destinationStart",
              ),
              @bridge.value("new.md"),
              @bridge.value("matching"),
            ],
          ),
          "output",
        ),
        @bridge.call(v_text, "replace", [
          @bridge.value("[real](old.md)"),
          @bridge.value("[real](new.md)"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
