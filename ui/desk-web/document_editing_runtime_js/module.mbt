///|
/// ui/rabbita-desk/document-editing-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_editors : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_format_glyphs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_format_markdown_selection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance_document_editors : Ref[@bridge.V] = Ref(@bridge.missing)
  v_format_markdown_selection.val = @bridge.value((
    v_text : @bridge.V,
    v_start : @bridge.V,
    v_end : @bridge.V,
    v_command : @bridge.V,
  ) => {
    let v_selected : @bridge.V = @bridge.call(v_text, "slice", [v_start, v_end])
    let v_wrappers : @bridge.V = @bridge.object([
      (
        "bold",
        @bridge.list([
          @bridge.value("**"),
          @bridge.value("**"),
          @bridge.value("bold text"),
        ]),
      ),
      (
        "italic",
        @bridge.list([
          @bridge.value("_"),
          @bridge.value("_"),
          @bridge.value("italic text"),
        ]),
      ),
      (
        "code",
        @bridge.list([
          @bridge.value("`"),
          @bridge.value("`"),
          @bridge.value("code"),
        ]),
      ),
      (
        "link",
        @bridge.list([
          @bridge.value("["),
          @bridge.value("](https://example.com)"),
          @bridge.value("link text"),
        ]),
      ),
    ])
    if @bridge.truth(@bridge.get(v_wrappers, @bridge.text(v_command))) {
      let group_975 : @bridge.V = @bridge.get(
        v_wrappers,
        @bridge.text(v_command),
      )
      let v_before : @bridge.V = @bridge.get(group_975, "0")
      let v_after : @bridge.V = @bridge.get(group_975, "1")
      let v_fallback : @bridge.V = @bridge.get(group_975, "2")
      let v_value : @bridge.V = @bridge.alternative(v_selected, () => v_fallback)
      return @bridge.object([
        (
          "text",
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.call(v_text, "slice", [@bridge.value(0), v_start]),
                  v_before,
                ),
                v_value,
              ),
              v_after,
            ),
            @bridge.call(v_text, "slice", [v_end]),
          ),
        ),
        ("start", @bridge.add(v_start, @bridge.get(v_before, "length"))),
        (
          "end",
          @bridge.add(
            @bridge.add(v_start, @bridge.get(v_before, "length")),
            @bridge.get(v_value, "length"),
          ),
        ),
      ])
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_command, @bridge.value("table"))),
      ) {
      let v_value : @bridge.V = @bridge.value(
        "\n| Column | Value |\n| --- | --- |\n| Item | Detail |\n",
      )
      return @bridge.object([
        (
          "text",
          @bridge.add(
            @bridge.add(
              @bridge.call(v_text, "slice", [@bridge.value(0), v_start]),
              v_value,
            ),
            @bridge.call(v_text, "slice", [v_end]),
          ),
        ),
        ("start", @bridge.add(v_start, @bridge.value(3))),
        ("end", @bridge.add(v_start, @bridge.value(9))),
      ])
    }
    let v_line_start : @bridge.V = @bridge.add(
      @bridge.call(v_text, "lastIndexOf", [
        @bridge.value("\n"),
        @bridge.value(
          @bridge.number(v_start) - @bridge.number(@bridge.value(1)),
        ),
      ]),
      @bridge.value(1),
    )
    let v_ending : @bridge.V = @bridge.call(v_text, "indexOf", [
      @bridge.value("\n"),
      v_end,
    ])
    let v_line_end : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_ending, @bridge.value(0), "<")),
      ) {
      @bridge.get(v_text, "length")
    } else {
      v_ending
    }
    let v_prefix : @bridge.V = @bridge.get(
      @bridge.object([
        ("heading", @bridge.value("## ")),
        ("list", @bridge.value("- ")),
        ("ordered", @bridge.value("1. ")),
        ("quote", @bridge.value("> ")),
        ("checklist", @bridge.value("- [ ] ")),
      ]),
      @bridge.text(v_command),
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_prefix))) {
      return @bridge.object([
        ("text", v_text),
        ("start", v_start),
        ("end", v_end),
      ])
    }
    let v_block : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.call(v_text, "slice", [v_line_start, v_line_end]),
          "split",
          [@bridge.value("\n")],
        ),
        "map",
        [
          @bridge.value((v_line : @bridge.V) => {
            @bridge.value(
              "" + @bridge.text(v_prefix) + "" + @bridge.text(v_line) + "",
            )
          }),
        ],
      ),
      "join",
      [@bridge.value("\n")],
    )
    return @bridge.object([
      (
        "text",
        @bridge.add(
          @bridge.add(
            @bridge.call(v_text, "slice", [@bridge.value(0), v_line_start]),
            v_block,
          ),
          @bridge.call(v_text, "slice", [v_line_end]),
        ),
      ),
      ("start", v_line_start),
      ("end", @bridge.add(v_line_start, @bridge.get(v_block, "length"))),
    ])
  })
  v_enhance_document_editors.val = @bridge.value(() => {
    for
      item_2003 in @bridge.entries(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("textarea.markdown-editor"),
        ]),
      ) {
      let v_textarea : @bridge.V = item_2003
      if @bridge.truth(@bridge.call(v_editors.val, "has", [v_textarea])) {
        continue
      }
      @bridge.call(v_editors.val, "add", [v_textarea]) |> ignore
      let v_surface : @bridge.V = @bridge.call(v_textarea, "closest", [
        @bridge.value(".markdown-edit-surface"),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_surface))) {
        continue
      }
      let v_toolbar : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.put(
        v_toolbar,
        "className",
        @bridge.value("document-format-toolbar"),
      )
      |> ignore
      @bridge.call(v_toolbar, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("toolbar"),
      ])
      |> ignore
      @bridge.call(v_toolbar, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Format note"),
      ])
      |> ignore
      let v_apply : @bridge.V = @bridge.value((v_command : @bridge.V) => {
        let v_change : @bridge.V = @bridge.invoke(
          v_format_markdown_selection.val,
          [
            @bridge.get(v_textarea, "value"),
            @bridge.get(v_textarea, "selectionStart"),
            @bridge.get(v_textarea, "selectionEnd"),
            v_command,
          ],
        )
        @bridge.put(v_textarea, "value", @bridge.get(v_change, "text"))
        |> ignore
        @bridge.call(v_textarea, "dispatchEvent", [
          @bridge.construct(@bridge.global("Event"), [
            @bridge.value("input"),
            @bridge.object([("bubbles", @bridge.value(true))]),
          ]),
        ])
        |> ignore
        @bridge.call(v_textarea, "focus", []) |> ignore
        @bridge.call(v_textarea, "setSelectionRange", [
          @bridge.get(v_change, "start"),
          @bridge.get(v_change, "end"),
        ])
        |> ignore
        @bridge.missing
      })
      for
        item_2781 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("heading"), @bridge.value("Heading")]),
            @bridge.list([@bridge.value("bold"), @bridge.value("Bold")]),
            @bridge.list([@bridge.value("italic"), @bridge.value("Italic")]),
            @bridge.list([@bridge.value("link"), @bridge.value("Link")]),
            @bridge.list([@bridge.value("list"), @bridge.value("List")]),
            @bridge.list([@bridge.value("ordered"), @bridge.value("Numbered")]),
            @bridge.list([
              @bridge.value("checklist"),
              @bridge.value("Checklist"),
            ]),
            @bridge.list([@bridge.value("quote"), @bridge.value("Quote")]),
            @bridge.list([@bridge.value("code"), @bridge.value("Code")]),
            @bridge.list([@bridge.value("table"), @bridge.value("Table")]),
          ]),
        ) {
        let group_2792 : @bridge.V = item_2781
        let v_id : @bridge.V = @bridge.get(group_2792, "0")
        let v_label : @bridge.V = @bridge.get(group_2792, "1")
        let v_button : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
        @bridge.put(v_button, "className", @bridge.value("secondary-button"))
        |> ignore
        @bridge.put(@bridge.get(v_button, "dataset"), "format", v_id) |> ignore
        @bridge.put(v_button, "title", v_label) |> ignore
        @bridge.call(v_button, "setAttribute", [
          @bridge.value("aria-label"),
          v_label,
        ])
        |> ignore
        let v_glyph : @bridge.V = @bridge.get(
          v_format_glyphs.val,
          @bridge.text(v_id),
        )
        @bridge.put(
          v_button,
          "innerHTML",
          if @bridge.truth(
              @bridge.call(v_glyph, "startsWith", [@bridge.value("<")]),
            ) {
            @bridge.value(
              "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">" +
              @bridge.text(v_glyph) +
              "</svg>",
            )
          } else {
            @bridge.value(
              "<span aria-hidden=\"true\">" + @bridge.text(v_glyph) + "</span>",
            )
          },
        )
        |> ignore
        @bridge.call(v_button, "addEventListener", [
          @bridge.value("pointerdown"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.call(v_event, "preventDefault", [])
          }),
        ])
        |> ignore
        @bridge.call(v_button, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => @bridge.invoke(v_apply, [v_id])),
        ])
        |> ignore
        @bridge.call(v_toolbar, "append", [v_button]) |> ignore
      }
      let v_ai : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("select")],
      )
      @bridge.call(v_ai, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Rewrite selected text with AI"),
      ])
      |> ignore
      for
        item_3816 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value(""),
              @bridge.value("Rewrite selection…"),
            ]),
            @bridge.list([
              @bridge.value("clearer"),
              @bridge.value("Make clearer"),
            ]),
            @bridge.list([
              @bridge.value("shorter"),
              @bridge.value("Make shorter"),
            ]),
            @bridge.list([
              @bridge.value("formal"),
              @bridge.value("Make more formal"),
            ]),
            @bridge.list([
              @bridge.value("explain"),
              @bridge.value("Explain selection"),
            ]),
          ]),
        ) {
        let group_3827 : @bridge.V = item_3816
        let v_value : @bridge.V = @bridge.get(group_3827, "0")
        let v_label : @bridge.V = @bridge.get(group_3827, "1")
        let v_option : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("option")],
        )
        @bridge.put(v_option, "value", v_value) |> ignore
        @bridge.put(v_option, "textContent", v_label) |> ignore
        @bridge.call(v_ai, "append", [v_option]) |> ignore
      }
      let v_selection : @bridge.V = @bridge.object([
        ("start", @bridge.value(0)),
        ("end", @bridge.value(0)),
      ])
      @bridge.call(v_textarea, "addEventListener", [
        @bridge.value("select"),
        @bridge.value(() => {
          @bridge.put(
            v_selection,
            "start",
            @bridge.get(v_textarea, "selectionStart"),
          )
          |> ignore
          @bridge.put(
            v_selection,
            "end",
            @bridge.get(v_textarea, "selectionEnd"),
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_ai, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_ai, "value"))),
            ) {
            return @bridge.missing
          }
          let v_selected : @bridge.V = @bridge.call(
            @bridge.get(v_textarea, "value"),
            "slice",
            [@bridge.get(v_selection, "start"), @bridge.get(v_selection, "end")],
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.call(v_selected, "trim", [])),
              ),
            ) {
            @bridge.call(v_textarea, "focus", []) |> ignore
            @bridge.put(v_ai, "value", @bridge.value("")) |> ignore
            return @bridge.missing
          }
          let v_path : @bridge.V = @bridge.alternative(
            @bridge.get(
              @bridge.call(v_surface, "querySelector", [
                @bridge.value(".quiet-path"),
              ]),
              "textContent",
            ),
            () => @bridge.value("current document"),
          )
          let v_instruction : @bridge.V = if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_ai, "value"),
                  @bridge.value("explain"),
                ),
              ),
            ) {
            @bridge.value("Explain this selection.")
          } else {
            @bridge.value(
              "Rewrite only this selected passage to make it " +
              @bridge.text(@bridge.get(v_ai, "value")) +
              ". Preserve factual meaning and surrounding content. Show the proposed replacement before applying it.",
            )
          }
          @bridge.method_if(
            @bridge.global("globalThis"),
            "__moondeskWorkspaceFeaturesDispatch",
            [
              @bridge.value("ask-selection"),
              @bridge.value(
                "" +
                @bridge.text(v_instruction) +
                "\n\nDocument: " +
                @bridge.text(v_path) +
                "\nSelected passage:\n" +
                @bridge.text(v_selected) +
                "",
              ),
              @bridge.value("draft"),
              @bridge.value(""),
              @bridge.value(""),
            ],
          )
          |> ignore
          @bridge.put(v_ai, "value", @bridge.value("")) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_toolbar, "append", [v_ai]) |> ignore
      @bridge.method_if(
        @bridge.call(v_surface, "querySelector", [
          @bridge.value(".site-toolbar"),
        ]),
        "after",
        [v_toolbar],
      )
      |> ignore
      @bridge.call(v_textarea, "addEventListener", [
        @bridge.value("keydown"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.alternative(@bridge.get(v_event, "metaKey"), () => {
                      @bridge.get(v_event, "ctrlKey")
                    }),
                  ),
                ),
                () => @bridge.get(v_event, "altKey"),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.call(@bridge.get(v_event, "key"), "toLowerCase", []),
                  @bridge.value("s"),
                ),
              ),
            ) {
            let v_save : @bridge.V = @bridge.method_if(
              @bridge.call(v_textarea, "closest", [
                @bridge.value(".wiki-document-viewer"),
              ]),
              "querySelector",
              [@bridge.value("[data-markdown-action=\"save\"]")],
            )
            if @bridge.truth(v_save) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
              @bridge.call(v_save, "click", []) |> ignore
            }
            return @bridge.missing
          }
          let v_command : @bridge.V = @bridge.get(
            @bridge.object([
              ("b", @bridge.value("bold")),
              ("i", @bridge.value("italic")),
              ("k", @bridge.value("link")),
            ]),
            @bridge.text(
              @bridge.call(@bridge.get(v_event, "key"), "toLowerCase", []),
            ),
          )
          if @bridge.truth(v_command) {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.invoke(v_apply, [v_command]) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_editors.val = @bridge.construct(@bridge.global("WeakSet"), [])
  v_format_glyphs.val = @bridge.object([
    ("heading", @bridge.value("H")),
    ("bold", @bridge.value("B")),
    ("italic", @bridge.value("I")),
    (
      "link",
      @bridge.value(
        "<path d=\"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2\"/>",
      ),
    ),
    (
      "list",
      @bridge.value(
        "<path d=\"M9 6h12M9 12h12M9 18h12\"/><circle cx=\"4\" cy=\"6\" r=\"1\"/><circle cx=\"4\" cy=\"12\" r=\"1\"/><circle cx=\"4\" cy=\"18\" r=\"1\"/>",
      ),
    ),
    ("ordered", @bridge.value("1.")),
    (
      "checklist",
      @bridge.value(
        "<path d=\"m3 6 2 2 3-4M11 6h10M3 12h4v4H3zM11 14h10M11 20h10\"/>",
      ),
    ),
    (
      "quote",
      @bridge.value(
        "<path d=\"M4 5h6v7H4zM4 12c0 4 2 6 6 6M14 5h6v7h-6zM14 12c0 4 2 6 6 6\"/>",
      ),
    ),
    ("code", @bridge.value("<path d=\"m8 5-7 7 7 7M16 5l7 7-7 7\"/>")),
    (
      "table",
      @bridge.value(
        "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18M3 15h18M10 3v18\"/>",
      ),
    ),
  ])
  if @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.global("document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.global("MutationObserver"),
      [
        @bridge.value((v_records : @bridge.V) => {
          if @bridge.truth(
              @bridge.call(v_records, "some", [
                @bridge.value((v_record : @bridge.V) => {
                  @bridge.call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.get(v_record, "addedNodes"),
                        ]),
                      ]),
                    ),
                    "some",
                    [
                      @bridge.value((v_node : @bridge.V) => {
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_node, "nodeType"),
                              @bridge.value(1),
                            ),
                          ),
                          () => {
                            @bridge.alternative(
                              @bridge.method_if(v_node, "matches", [
                                @bridge.value("textarea.markdown-editor"),
                              ]),
                              () => {
                                @bridge.method_if(v_node, "querySelector", [
                                  @bridge.value("textarea.markdown-editor"),
                                ])
                              },
                            )
                          },
                        )
                      }),
                    ],
                  )
                }),
              ]),
            ) {
            @bridge.invoke(v_enhance_document_editors.val, []) |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    @bridge.call(v_observer, "observe", [
      @bridge.get(@bridge.global("document"), "documentElement"),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_enhance_document_editors.val, []) |> ignore
  }
  @bridge.object([
    ("formatMarkdownSelection", v_format_markdown_selection.val),
    ("enhanceDocumentEditors", v_enhance_document_editors.val),
  ])
}
