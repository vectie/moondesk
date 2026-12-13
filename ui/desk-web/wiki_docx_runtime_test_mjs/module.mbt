///|
/// ui/rabbita-desk/wiki-docx-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Wiki reads and edits the document without run selectors, preserving focused DOM and save shortcut",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [
            @bridge.value(
              "<div id=\"app\"><section class=\"wiki-document-viewer\"><button data-testid=\"wiki-docx-save\">Save</button><div data-testid=\"wiki-docx-document\" data-editing=\"false\"><pre data-docx-model hidden></pre><input data-docx-input hidden></div></section></div>",
            ),
            @bridge.object([("url", @bridge.value("http://localhost:4201"))]),
          ],
        )
        let v_previous : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        for
          item_727 in @bridge.entries(
            @bridge.list([
              @bridge.value("window"),
              @bridge.value("document"),
              @bridge.value("HTMLElement"),
              @bridge.value("Element"),
              @bridge.value("MutationObserver"),
              @bridge.value("Event"),
              @bridge.value("DOMParser"),
              @bridge.value("XMLSerializer"),
            ]),
          ) {
          let v_name : @bridge.V = item_727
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
            let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_host : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"wiki-docx-document\"]")],
            )
            let v_data : @bridge.V = @bridge.checked_call(
              v_host,
              "querySelector",
              [@bridge.value("pre")],
            )
            let v_paragraphs : @bridge.V = @bridge.list([
              @bridge.object([
                ("index", @bridge.value(0)),
                (
                  "runs",
                  @bridge.list([
                    @bridge.object([
                      ("text", @bridge.value("第一章")),
                      ("bold", @bridge.value(true)),
                    ]),
                  ]),
                ),
              ]),
              @bridge.object([
                ("index", @bridge.value(1)),
                (
                  "runs",
                  @bridge.list([
                    @bridge.object([
                      ("text", @bridge.value("Hello ")),
                      ("bold", @bridge.value(true)),
                    ]),
                    @bridge.object([
                      ("text", @bridge.value("world😀")),
                      ("italic", @bridge.value(true)),
                    ]),
                  ]),
                ),
              ]),
              @bridge.object([
                ("index", @bridge.value(2)),
                (
                  "runs",
                  @bridge.list([
                    @bridge.object([
                      ("text", @bridge.value("第二章")),
                      ("bold", @bridge.value(true)),
                    ]),
                  ]),
                ),
              ]),
            ])
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_invoke(
                @bridge.get(bindings, "docxParagraphText"),
                [@bridge.get(v_paragraphs, @bridge.text(@bridge.value(1)))],
              ),
              @bridge.value("Hello world😀"),
            ])
            |> ignore
            @bridge.put(
              v_data,
              "textContent",
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_paragraphs,
              ]),
            )
            |> ignore
            @bridge.checked_invoke(
              @bridge.get(bindings, "installWikiDocxRuntime"),
              [],
            )
            |> ignore
            let v_root : @bridge.V = @bridge.get(v_host, "shadowRoot")
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("article"),
                ]),
                "textContent",
              ),
              @bridge.value("第一章Hello world😀第二章"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelectorAll", [
                  @bridge.value("[contenteditable]"),
                ]),
                "length",
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("select"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            let v_sample : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.put(
              v_sample,
              "innerHTML",
              @bridge.value(
                "<p>Unmatched header</p><p>第一章</p><p>Hello world😀</p><p>第二章</p>",
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.checked_call(
                      @bridge.checked_invoke(
                        @bridge.get(bindings, "matchDocxParagraphs"),
                        [
                          @bridge.list(
                            @bridge.spread([
                              @bridge.call(@bridge.global("Array"), "from", [
                                @bridge.get(v_sample, "children"),
                              ]),
                            ]),
                          ),
                          v_paragraphs,
                        ],
                      ),
                      "keys",
                      [],
                    ),
                  ]),
                ]),
              ),
              @bridge.list([
                @bridge.value(0),
                @bridge.value(1),
                @bridge.value(2),
              ]),
            ])
            |> ignore
            let v_render : @bridge.V = @bridge.value((v_input : @bridge.V) => {
              let v_node : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "createElement",
                [@bridge.get(v_input, "tagName")],
              )
              @bridge.call(
                v_node,
                "append",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.get(v_input, "children"),
                  ]),
                ]),
              )
              |> ignore
              return v_node
            })
            let v_field : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "docxRenderNode"),
              [
                @bridge.object([
                  ("tagName", @bridge.value("sup")),
                  ("children", @bridge.list([@bridge.value("12")])),
                ]),
                v_render,
              ],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_field, "getAttribute", [
                @bridge.value("contenteditable"),
              ]),
              @bridge.value("false"),
            ])
            |> ignore
            let v_authored : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "docxRenderNode"),
              [
                @bridge.object([
                  ("tagName", @bridge.value("sup")),
                  (
                    "children",
                    @bridge.list([
                      @bridge.checked_call(
                        @bridge.global("document"),
                        "createTextNode",
                        [@bridge.value("12")],
                      ),
                    ]),
                  ),
                ]),
                v_render,
              ],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_authored, "hasAttribute", [
                @bridge.value("data-word-field"),
              ]),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.put(
              v_sample,
              "innerHTML",
              @bridge.value(
                "<p>Source <sup><sup data-word-field contenteditable=\"false\">12</sup></sup> text<br>Second line</p>",
              ),
            )
            |> ignore
            let v_matched : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "matchDocxParagraphs"),
              [
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.get(v_sample, "children"),
                    ]),
                  ]),
                ),
                @bridge.list([
                  @bridge.object([
                    ("index", @bridge.value(5)),
                    (
                      "runs",
                      @bridge.list([
                        @bridge.object([
                          ("text", @bridge.value("Source  text\nSecond line")),
                        ]),
                      ]),
                    ),
                  ]),
                ]),
              ],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_matched, "size"),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.checked_call(v_sample, "querySelector", [
                  @bridge.value("sup > sup"),
                ]),
                "getAttribute",
                [@bridge.value("contenteditable")],
              ),
              @bridge.value("false"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_invoke(@bridge.get(bindings, "docxProseText"), [
                @bridge.get(v_sample, "firstChild"),
              ]),
              @bridge.value("Source  text\nSecond line"),
            ])
            |> ignore
            let v_ns : @bridge.V = @bridge.value(
              "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
            )
            let v_styles : @bridge.V = @bridge.value(
              "<w:styles xmlns:w=\"" +
              @bridge.text(v_ns) +
              "\"><w:style w:styleId=\"Heading1\"><w:pPr><w:outlineLvl w:val=\"0\"/></w:pPr></w:style></w:styles>",
            )
            let v_xml : @bridge.V = @bridge.value(
              "<w:document xmlns:w=\"" +
              @bridge.text(v_ns) +
              "\"><w:p><w:pPr><w:pStyle w:val=\"Heading1\"/></w:pPr><w:r><w:t>第一章</w:t></w:r></w:p><w:p><w:r><w:rPr><w:b/></w:rPr><w:t>Bold table cell is not a section</w:t></w:r></w:p></w:document>",
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_invoke(
                @bridge.get(bindings, "docxHeadingTitles"),
                [v_xml, v_styles],
              ),
              @bridge.list([
                @bridge.object([
                  ("text", @bridge.value("第一章")),
                  ("level", @bridge.value(1)),
                ]),
              ]),
            ])
            |> ignore
            let v_fields : @bridge.V = @bridge.value(
              "<w:document xmlns:w=\"" +
              @bridge.text(v_ns) +
              "\"><w:p><w:r><w:fldChar w:fldCharType=\"end\"/><w:t>12</w:t></w:r><w:r><w:instrText>NOTEREF abc</w:instrText></w:r></w:p></w:document>",
            )
            let v_display : @bridge.V = @bridge.checked_invoke(
              @bridge.get(bindings, "docxDisplayXML"),
              [v_fields],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(v_display, "includes", [
                @bridge.value("<w:t>12</w:t>"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_display, "includes", [
                    @bridge.value("fldChar"),
                  ]),
                ),
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_display, "includes", [
                    @bridge.value("NOTEREF"),
                  ]),
                ),
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(v_fields, "includes", [
                @bridge.value("NOTEREF"),
              ]),
            ])
            |> ignore
            @bridge.put(
              @bridge.get(v_host, "dataset"),
              "editing",
              @bridge.value("true"),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_r,
                    @bridge.value(0),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelectorAll", [
                  @bridge.value("[contenteditable=\"plaintext-only\"]"),
                ]),
                "length",
              ),
              @bridge.value(3),
            ])
            |> ignore
            let v_paragraph : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value("[data-paragraph=\"1\"]")],
            )
            @bridge.checked_call(v_paragraph, "focus", []) |> ignore
            @bridge.put(
              v_paragraph,
              "textContent",
              @bridge.value("Hello reader😀"),
            )
            |> ignore
            let mut v_payload : @bridge.V = @bridge.missing
            let v_notifications : @bridge.V = @bridge.list([])
            @bridge.checked_call(
              @bridge.checked_call(v_host, "querySelector", [
                @bridge.value("input"),
              ]),
              "addEventListener",
              [
                @bridge.value("input"),
                @bridge.value(() => {
                  ({
                    v_payload = @bridge.call(@bridge.global("JSON"), "parse", [
                      @bridge.get(
                        @bridge.call(v_host, "querySelector", [
                          @bridge.value("input"),
                        ]),
                        "value",
                      ),
                    ])
                    v_payload
                  })
                  |> ignore
                  @bridge.call(v_notifications, "push", [v_payload]) |> ignore
                  @bridge.missing
                }),
              ],
            )
            |> ignore
            @bridge.checked_call(v_paragraph, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_dom, "window"), "Event"),
                [
                  @bridge.value("input"),
                  @bridge.object([("bubbles", @bridge.value(true))]),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_payload,
              @bridge.object([
                ("action", @bridge.value("dirty")),
                ("dirty", @bridge.value(true)),
              ]),
            ])
            |> ignore
            {
              let mut v_i : @bridge.V = @bridge.value(0)
              while @bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_i, @bridge.value(30), "<"),
                      ),
                    ) {
                @bridge.put(
                  v_paragraph,
                  "textContent",
                  @bridge.add(
                    @bridge.value("Hello reader😀"),
                    @bridge.checked_call(@bridge.value("."), "repeat", [
                      @bridge.add(v_i, @bridge.value(1)),
                    ]),
                  ),
                )
                |> ignore
                @bridge.checked_call(v_paragraph, "dispatchEvent", [
                  @bridge.checked_construct(
                    @bridge.get(@bridge.get(v_dom, "window"), "Event"),
                    [
                      @bridge.value("input"),
                      @bridge.object([("bubbles", @bridge.value(true))]),
                    ],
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
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_notifications, "length"),
              @bridge.value(1),
              @bridge.value(
                "typing must not serialize the full dissertation through the model on every character",
              ),
            ])
            |> ignore
            @bridge.put(
              v_paragraph,
              "textContent",
              @bridge.value("Hello reader😀"),
            )
            |> ignore
            @bridge.checked_call(v_paragraph, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_dom, "window"), "Event"),
                [
                  @bridge.value("input"),
                  @bridge.object([("bubbles", @bridge.value(true))]),
                ],
              ),
            ])
            |> ignore
            v_node.val = @bridge.get(v_paragraph, "firstChild")
            @bridge.put(
              @bridge.get(v_paragraphs, @bridge.text(@bridge.value(1))),
              "runs",
              @bridge.list([
                @bridge.object([
                  ("text", @bridge.value("Hello reader😀")),
                  ("bold", @bridge.value(true)),
                ]),
              ]),
            )
            |> ignore
            @bridge.put(
              v_data,
              "textContent",
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_paragraphs,
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_r,
                    @bridge.value(0),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_paragraph, "firstChild"),
              v_node.val,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_root, "activeElement"),
              v_paragraph,
            ])
            |> ignore
            @bridge.checked_call(v_paragraph, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_dom, "window"), "KeyboardEvent"),
                [
                  @bridge.value("keydown"),
                  @bridge.object([
                    ("key", @bridge.value("s")),
                    ("metaKey", @bridge.value(true)),
                    ("bubbles", @bridge.value(true)),
                    ("cancelable", @bridge.value(true)),
                  ]),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_payload,
              @bridge.object([
                ("action", @bridge.value("save")),
                (
                  "paragraphs",
                  @bridge.list([
                    @bridge.object([
                      ("paragraph", @bridge.value(1)),
                      ("text", @bridge.value("Hello reader😀")),
                    ]),
                  ]),
                ),
              ]),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.global("document"),
                "querySelector",
                [@bridge.value("button")],
              ),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_payload, "action"),
              @bridge.value("save"),
            ])
            |> ignore
            @bridge.put(
              @bridge.get(v_host, "dataset"),
              "editing",
              @bridge.value("false"),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_r,
                    @bridge.value(0),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelectorAll", [
                  @bridge.value("[contenteditable]"),
                ]),
                "length",
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelectorAll", [
                  @bridge.value("button"),
                ]),
                "length",
              ),
              @bridge.value(0),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
          |> ignore
          for item_5565 in @bridge.entries(v_previous) {
            let group_5576 : @bridge.V = item_5565
            let v_name : @bridge.V = @bridge.get(group_5576, "0")
            let v_value : @bridge.V = @bridge.get(group_5576, "1")
            if @bridge.truth(v_value) {
              @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
                @bridge.global("globalThis"),
                v_name,
                v_value,
              ])
              |> ignore
            } else {
              @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
              |> ignore
            }
          }
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
