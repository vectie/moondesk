///|
/// ui/rabbita-desk/moonleaf-browser-smoke.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_asset : Ref[@bridge.V] = Ref(@bridge.missing)
  v_asset.val = @bridge.value((v_prefix : @bridge.V, arg_1 : @bridge.V) => {
    let v_ext : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value("js"))
    let v_found : @bridge.V = @bridge.call(v_files.val, "filter", [
      @bridge.value((v_name : @bridge.V) => {
        @bridge.and_then(
          @bridge.call(v_name, "startsWith", [
            @bridge.add(v_prefix, @bridge.value("-")),
          ]),
          () => {
            @bridge.call(v_name, "endsWith", [
              @bridge.add(@bridge.value("."), v_ext),
            ])
          },
        )
      }),
    ])
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_found, "length"),
      @bridge.value(1),
      @bridge.add(
        @bridge.add(@bridge.value("expected one "), v_prefix),
        @bridge.value(" chunk in dist"),
      ),
    ])
    |> ignore
    return @bridge.add(
      @bridge.value("/assets/"),
      @bridge.get(v_found, @bridge.text(@bridge.value(0))),
    )
  })
  let group_446 : @bridge.V = @bridge.invoke(
    @bridge.invoke(@bridge.get(bindings, "createRequire"), [
      @bridge.get(@bridge.get(bindings, "meta"), "url"),
    ]),
    [@bridge.value("playwright")],
  )
  let v_chromium : @bridge.V = @bridge.get(group_446, "chromium")
  let v_assets : @bridge.V = @bridge.construct(@bridge.global("URL"), [
    @bridge.value("./dist/assets/"),
    @bridge.get(@bridge.get(bindings, "meta"), "url"),
  ])
  v_files.val = @bridge.invoke(@bridge.get(bindings, "readdirSync"), [v_assets])
  let v_output : @bridge.V = @bridge.construct(@bridge.global("URL"), [
    @bridge.value("./_build/leaf-check/"),
    @bridge.get(@bridge.get(bindings, "meta"), "url"),
  ])
  @bridge.invoke(@bridge.get(bindings, "mkdirSync"), [
    v_output,
    @bridge.object([("recursive", @bridge.value(true))]),
  ])
  |> ignore
  let v_shot : @bridge.V = @bridge.value((v_name : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "fileURLToPath"), [
      @bridge.construct(@bridge.global("URL"), [
        @bridge.add(v_name, @bridge.value(".png")),
        v_output,
      ]),
    ])
  })
  let v_test_html : @bridge.V = @bridge.value(
    "<!doctype html><html lang=\"en\"><meta charset=\"UTF-8\">\n<link rel=\"stylesheet\" href=\"" +
    @bridge.text(
      @bridge.invoke(v_asset.val, [@bridge.value("index"), @bridge.value("css")]),
    ) +
    "\">\n<style>body{margin:0;background:white;overflow:auto}main{width:820px;background:white}</style>\n<main id=\"app\">\n  <div data-testid=\"wiki-docx-document\" data-editing=\"false\" data-source-url=\"/sample.docx\">\n    <pre data-docx-model hidden>[{\"index\":0,\"runs\":[{\"text\":\"你好 MoonLeaf\"}]},{\"index\":1,\"runs\":[{\"text\":\"&lt;img src=x&gt;\"}]}]</pre>\n    <input data-docx-input hidden>\n  </div>\n  <div id=\"editor\" data-workspace-id=\"offline\" data-source-path=\"sample.tex\">\n    <div class=\"moonstem-preview\" data-testid=\"moonstem-preview\" hidden></div>\n  </div>\n</main>\n<button id=\"truetype\">TrueType</button>\n<button id=\"graphics\">Graphics</button>\n<script type=\"module\" src=\"/page.js\"></script></html>",
  )
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "isolated production Word and PDF views work offline with actual Chrome Workers",
    ),
    @bridge.object([("timeout", @bridge.value(60000))]),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_browser : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_chromium, "launch", [
            @bridge.object([
              ("channel", @bridge.value("chrome")),
              ("headless", @bridge.value(true)),
            ]),
          ]),
        )
        @bridge.checked_call(v_t, "after", [
          @bridge.value(() => @bridge.call(v_browser, "close", [])),
        ])
        |> ignore
        @bridge.checked_call(v_t, "diagnostic", [
          @bridge.add(
            @bridge.value("Chrome "),
            @bridge.checked_call(v_browser, "version", []),
          ),
        ])
        |> ignore
        let v_context : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_browser, "newContext", [
            @bridge.object([
              ("offline", @bridge.value(true)),
              ("serviceWorkers", @bridge.value("block")),
              (
                "viewport",
                @bridge.object([
                  ("width", @bridge.value(860)),
                  ("height", @bridge.value(1360)),
                ]),
              ),
            ]),
          ]),
        )
        let v_printing : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_context, "newPage", []),
        )
        @bridge.resolve(
          @bridge.checked_call(v_printing, "setContent", [
            @bridge.value(
              "<meta charset=utf-8><h1 style=\"font: bold 32px Arial\">MoonLeaf — Café Ω</h1><p style=\"font: 24px Arial\">Édition 2026 · ê ñ ö ß</p>",
            ),
          ]),
        )
        |> ignore
        let v_truetype : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_printing, "pdf", [
            @bridge.object([
              ("width", @bridge.value("8in")),
              ("height", @bridge.value("4in")),
              ("printBackground", @bridge.value(true)),
            ]),
          ]),
        )
        @bridge.resolve(@bridge.checked_call(v_printing, "close", [])) |> ignore
        let v_unexpected : @bridge.V = @bridge.list([])
        let v_errors : @bridge.V = @bridge.list([])
        let v_workers : @bridge.V = @bridge.list([])
        let v_origin : @bridge.V = @bridge.value("https://moonleaf.invalid")
        let v_shell : @bridge.V = @bridge.checked_invoke(v_asset.val, [
          @bridge.value("index"),
        ])
        @bridge.resolve(
          @bridge.checked_call(v_context, "route", [
            @bridge.value("**/*"),
            @bridge.value((v_route : @bridge.V) => {
              let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
              v_url.val = @bridge.construct(@bridge.global("URL"), [
                @bridge.call(@bridge.call(v_route, "request", []), "url", []),
              ])
              let v_path : @bridge.V = @bridge.get(v_url.val, "pathname")
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_url.val, "origin"), v_origin),
                  ),
                ) {
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_path, @bridge.value("/"))),
                  ) {
                  return @bridge.call(v_route, "fulfill", [
                    @bridge.object([
                      ("body", v_test_html),
                      ("contentType", @bridge.value("text/html")),
                    ]),
                  ])
                }
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_path, @bridge.value("/page.js")),
                    ),
                  ) {
                  return @bridge.call(v_route, "fulfill", [
                    @bridge.object([
                      ("contentType", @bridge.value("application/javascript")),
                      (
                        "body",
                        @bridge.call(
                          @bridge.call(
                            @bridge.invoke(
                              @bridge.get(bindings, "readFileSync"),
                              [
                                @bridge.construct(@bridge.global("URL"), [
                                  @bridge.value("./fixtures/moonleaf/page.js"),
                                  @bridge.get(
                                    @bridge.get(bindings, "meta"),
                                    "url",
                                  ),
                                ]),
                                @bridge.value("utf8"),
                              ],
                            ),
                            "replaceAll",
                            [
                              @bridge.value("/__wiki-docx-runtime__"),
                              @bridge.invoke(v_asset.val, [
                                @bridge.value("wiki-docx-runtime"),
                              ]),
                            ],
                          ),
                          "replaceAll",
                          [
                            @bridge.value("/__moonstem-preview-runtime__"),
                            @bridge.invoke(v_asset.val, [
                              @bridge.value("moonstem-preview-runtime"),
                            ]),
                          ],
                        ),
                      ),
                    ]),
                  ])
                }
                if @bridge.truth(@bridge.value(@bridge.equal(v_path, v_shell))) {
                  return @bridge.call(v_route, "fulfill", [
                    @bridge.object([
                      (
                        "body",
                        @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
                          @bridge.construct(@bridge.global("URL"), [
                            @bridge.value("./fixtures/moonleaf/preload.js"),
                            @bridge.get(@bridge.get(bindings, "meta"), "url"),
                          ]),
                        ]),
                      ),
                      ("contentType", @bridge.value("application/javascript")),
                    ]),
                  ])
                }
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.equal(v_path, @bridge.value("/sample.pdf")),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(v_path, @bridge.value("/sample.docx")),
                        )
                      },
                    ),
                  ) {
                  return @bridge.call(v_route, "fulfill", [
                    @bridge.object([
                      (
                        "body",
                        @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
                          @bridge.construct(@bridge.global("URL"), [
                            @bridge.add(
                              @bridge.value("./fixtures/moonleaf"),
                              v_path,
                            ),
                            @bridge.get(@bridge.get(bindings, "meta"), "url"),
                          ]),
                        ]),
                      ),
                      (
                        "contentType",
                        if @bridge.truth(
                            @bridge.call(v_path, "endsWith", [
                              @bridge.value(".pdf"),
                            ]),
                          ) {
                          @bridge.value("application/pdf")
                        } else {
                          @bridge.value(
                            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                          )
                        },
                      ),
                    ]),
                  ])
                }
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_path, @bridge.value("/en-US.json")),
                    ),
                  ) {
                  return @bridge.call(v_route, "fulfill", [
                    @bridge.object([
                      (
                        "body",
                        @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
                          @bridge.construct(@bridge.global("URL"), [
                            @bridge.value("../../locales/en-US.json"),
                            @bridge.get(@bridge.get(bindings, "meta"), "url"),
                          ]),
                        ]),
                      ),
                      ("contentType", @bridge.value("application/json")),
                    ]),
                  ])
                }
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.equal(v_path, @bridge.value("/truetype.pdf")),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(v_path, @bridge.value("/graphics.pdf")),
                        )
                      },
                    ),
                  ) {
                  return @bridge.call(v_route, "fulfill", [
                    @bridge.object([
                      (
                        "body",
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                v_path,
                                @bridge.value("/truetype.pdf"),
                              ),
                            ),
                          ) {
                          v_truetype
                        } else {
                          @bridge.call(@bridge.global("Buffer"), "from", [
                            @bridge.invoke(
                              @bridge.get(bindings, "graphicsPDF"),
                              [],
                            ),
                          ])
                        },
                      ),
                      ("contentType", @bridge.value("application/pdf")),
                    ]),
                  ])
                }
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.call(v_path, "startsWith", [
                        @bridge.value("/assets/"),
                      ]),
                      () => {
                        @bridge.call(v_files.val, "includes", [
                          @bridge.call(v_path, "slice", [@bridge.value(8)]),
                        ])
                      },
                    ),
                  ) {
                  return @bridge.call(v_route, "fulfill", [
                    @bridge.object([
                      (
                        "path",
                        @bridge.invoke(@bridge.get(bindings, "fileURLToPath"), [
                          @bridge.construct(@bridge.global("URL"), [
                            @bridge.call(v_path, "slice", [@bridge.value(8)]),
                            v_assets,
                          ]),
                        ]),
                      ),
                    ]),
                  ])
                }
              }
              @bridge.call(v_unexpected, "push", [
                @bridge.get(v_url.val, "href"),
              ])
              |> ignore
              return @bridge.call(v_route, "abort", [])
            }),
          ]),
        )
        |> ignore
        let v_page : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_context, "newPage", []),
        )
        @bridge.checked_call(v_page, "setDefaultTimeout", [@bridge.value(10000)])
        |> ignore
        @bridge.checked_call(v_page, "on", [
          @bridge.value("worker"),
          @bridge.value((v_worker : @bridge.V) => {
            @bridge.call(v_workers, "push", [
              @bridge.get(
                @bridge.construct(@bridge.global("URL"), [
                  @bridge.call(v_worker, "url", []),
                ]),
                "pathname",
              ),
            ])
          }),
        ])
        |> ignore
        @bridge.checked_call(v_page, "on", [
          @bridge.value("pageerror"),
          @bridge.value((v_error : @bridge.V) => {
            @bridge.call(v_errors, "push", [@bridge.get(v_error, "message")])
          }),
        ])
        |> ignore
        @bridge.checked_call(v_page, "on", [
          @bridge.value("console"),
          @bridge.value((v_msg : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_msg, "type", []),
                    @bridge.value("error"),
                  ),
                ),
              ) {
              @bridge.call(v_errors, "push", [@bridge.call(v_msg, "text", [])])
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.resolve(@bridge.checked_call(v_page, "goto", [v_origin]))
            |> ignore
            let v_word : @bridge.V = @bridge.checked_call(
              v_page,
              "getByTestId",
              [@bridge.value("wiki-docx-document")],
            )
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
                @bridge.checked_call(
                  @bridge.checked_call(v_word, "locator", [
                    @bridge.value("[data-paragraph=\"0\"]"),
                  ]),
                  "textContent",
                  [],
                ),
              ),
              @bridge.value("你好 MoonLeaf1"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_word, "locator", [@bridge.value("td")]),
                  "textContent",
                  [],
                ),
              ),
              @bridge.value("<img src=x>"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_word, "locator", [
                    @bridge.value("td img"),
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
                  @bridge.checked_call(v_word, "locator", [@bridge.value("img")]),
                  "count",
                  [],
                ),
              ),
              @bridge.value(1),
            ])
            |> ignore
            let v_figure : @bridge.V = @bridge.checked_call(
              v_word,
              "getByAltText",
              [@bridge.value("Cropped equation figure")],
            )
            @bridge.resolve(@bridge.checked_call(v_figure, "waitFor", []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_figure, "getAttribute", [
                  @bridge.value("width"),
                ]),
              ),
              @bridge.value("172"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_word, "locator", [
                    @bridge.value("[data-marker=\"IV.a)\"]"),
                  ]),
                  "textContent",
                  [],
                ),
              ),
              @bridge.value("Equation detail"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_word, "getByText", [
                    @bridge.value("Hidden text"),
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
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_word, "locator", [@bridge.value("sup")]),
                  "getAttribute",
                  [@bridge.value("contenteditable")],
                ),
              ),
              @bridge.value("false"),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_word, "screenshot", [
                @bridge.object([
                  (
                    "path",
                    @bridge.checked_invoke(v_shot, [
                      @bridge.value("moonleaf-docx"),
                    ]),
                  ),
                ]),
              ]),
            )
            |> ignore
            let v_preview : @bridge.V = @bridge.checked_call(
              v_page,
              "getByTestId",
              [@bridge.value("moonstem-preview")],
            )
            let v_first : @bridge.V = @bridge.checked_call(
              v_preview,
              "locator",
              [@bridge.value("canvas[aria-label=\"Page 1 of 2\"][data-red]")],
            )
            @bridge.resolve(@bridge.checked_call(v_first, "waitFor", []))
            |> ignore
            let v_red : @bridge.V = @bridge.checked_invoke(
              @bridge.global("Number"),
              [
                @bridge.resolve(
                  @bridge.checked_call(v_first, "getAttribute", [
                    @bridge.value("data-red"),
                  ]),
                ),
              ],
            )
            let v_black : @bridge.V = @bridge.checked_invoke(
              @bridge.global("Number"),
              [
                @bridge.resolve(
                  @bridge.checked_call(v_first, "getAttribute", [
                    @bridge.value("data-black"),
                  ]),
                ),
              ],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_red, @bridge.value(20), ">")),
                () => {
                  @bridge.value(
                    @bridge.compare(v_black, @bridge.value(2000), ">"),
                  )
                },
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_first, "getAttribute", [
                  @bridge.value("data-system-fonts"),
                ]),
              ),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(v_t, "diagnostic", [
              @bridge.add(
                @bridge.add(
                  @bridge.add(@bridge.value("page 1 pixels, red "), v_red),
                  @bridge.value(", dark "),
                ),
                v_black,
              ),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_preview, "screenshot", [
                @bridge.object([
                  (
                    "path",
                    @bridge.checked_invoke(v_shot, [
                      @bridge.value("moonleaf-pdf"),
                    ]),
                  ),
                ]),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_preview, "getByRole", [
                  @bridge.value("button"),
                  @bridge.object([("name", @bridge.value("Actual size"))]),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_preview, "getByRole", [
                  @bridge.value("button"),
                  @bridge.object([("name", @bridge.value("Fit to width"))]),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            let v_next : @bridge.V = @bridge.checked_call(
              v_preview,
              "getByRole",
              [
                @bridge.value("button"),
                @bridge.object([("name", @bridge.value("Next page"))]),
              ],
            )
            @bridge.resolve(@bridge.checked_call(v_next, "click", [])) |> ignore
            let v_second : @bridge.V = @bridge.checked_call(
              v_preview,
              "locator",
              [@bridge.value("canvas[aria-label=\"Page 2 of 2\"][data-black]")],
            )
            @bridge.resolve(@bridge.checked_call(v_second, "waitFor", []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.resolve(@bridge.checked_call(v_next, "isDisabled", [])),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_invoke(@bridge.global("Number"), [
                    @bridge.resolve(
                      @bridge.checked_call(v_second, "getAttribute", [
                        @bridge.value("data-black"),
                      ]),
                    ),
                  ]),
                  @bridge.value(1000),
                  ">",
                ),
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_second, "getAttribute", [
                  @bridge.value("data-red"),
                ]),
              ),
              @bridge.value("0"),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_preview, "screenshot", [
                @bridge.object([
                  (
                    "path",
                    @bridge.checked_invoke(v_shot, [
                      @bridge.value("moonleaf-pdf-2"),
                    ]),
                  ),
                ]),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_preview, "getByRole", [
                  @bridge.value("button"),
                  @bridge.object([("name", @bridge.value("Previous page"))]),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(@bridge.checked_call(v_first, "waitFor", []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_invoke(@bridge.global("Number"), [
                @bridge.resolve(
                  @bridge.checked_call(v_first, "getAttribute", [
                    @bridge.value("data-red"),
                  ]),
                ),
              ]),
              v_red,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_call(v_workers, "sort", []),
              @bridge.checked_call(
                @bridge.list([
                  @bridge.checked_invoke(v_asset.val, [
                    @bridge.value("moonleaf-pdf-worker"),
                  ]),
                  @bridge.checked_invoke(v_asset.val, [
                    @bridge.value("moonleaf-word-worker"),
                  ]),
                ]),
                "sort",
                [],
              ),
            ])
            |> ignore
            for
              item_7151 in @bridge.entries(
                @bridge.list([
                  @bridge.value("truetype"),
                  @bridge.value("graphics"),
                ]),
              ) {
              let v_kind : @bridge.V = item_7151
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.add(@bridge.value("#"), v_kind),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.add(
                      @bridge.add(
                        @bridge.value("#editor[data-complete=\""),
                        v_kind,
                      ),
                      @bridge.value("\"]"),
                    ),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_preview, "locator", [
                      @bridge.value("[data-error]"),
                    ]),
                    "count",
                    [],
                  ),
                ),
                @bridge.value(0),
              ])
              |> ignore
              let v_canvas : @bridge.V = @bridge.checked_call(
                v_preview,
                "locator",
                [
                  @bridge.value(
                    "canvas[aria-label=\"Page 1 of 1\"][data-black]",
                  ),
                ],
              )
              @bridge.resolve(@bridge.checked_call(v_canvas, "waitFor", []))
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.resolve(
                  @bridge.checked_call(v_canvas, "getAttribute", [
                    @bridge.value("data-system-fonts"),
                  ]),
                ),
                @bridge.null_value,
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_kind, @bridge.value("truetype")),
                  ),
                ) {
                @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_invoke(@bridge.global("Number"), [
                        @bridge.resolve(
                          @bridge.checked_call(v_canvas, "getAttribute", [
                            @bridge.value("data-black"),
                          ]),
                        ),
                      ]),
                      @bridge.value(2000),
                      ">",
                    ),
                  ),
                ])
                |> ignore
              } else {
                let v_colors : @bridge.V = @bridge.checked_call(
                  @bridge.global("JSON"),
                  "parse",
                  [
                    @bridge.resolve(
                      @bridge.checked_call(v_canvas, "getAttribute", [
                        @bridge.value("data-colors"),
                      ]),
                    ),
                  ],
                )
                @bridge.checked_call(
                  @bridge.get(bindings, "assert"),
                  "deepEqual",
                  [
                    @bridge.checked_call(v_colors, "slice", [
                      @bridge.value(0),
                      @bridge.value(4),
                    ]),
                    @bridge.list([
                      @bridge.list([
                        @bridge.value(255),
                        @bridge.value(0),
                        @bridge.value(0),
                      ]),
                      @bridge.list([
                        @bridge.value(0),
                        @bridge.value(255),
                        @bridge.value(0),
                      ]),
                      @bridge.list([
                        @bridge.value(0),
                        @bridge.value(0),
                        @bridge.value(255),
                      ]),
                      @bridge.list([
                        @bridge.value(255),
                        @bridge.value(238),
                        @bridge.value(0),
                      ]),
                    ]),
                  ],
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.get(bindings, "assert"),
                  "deepEqual",
                  [
                    @bridge.checked_call(v_colors, "slice", [
                      @bridge.value(4),
                      @bridge.value(6),
                    ]),
                    @bridge.list([
                      @bridge.list([
                        @bridge.value(38),
                        @bridge.value(64),
                        @bridge.value(204),
                      ]),
                      @bridge.list([
                        @bridge.value(255),
                        @bridge.value(255),
                        @bridge.value(255),
                      ]),
                    ]),
                  ],
                )
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(v_colors, @bridge.text(@bridge.value(6))),
                          @bridge.text(@bridge.value(0)),
                        ),
                        @bridge.value(200),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(
                            @bridge.get(
                              v_colors,
                              @bridge.text(@bridge.value(6)),
                            ),
                            @bridge.text(@bridge.value(2)),
                          ),
                          @bridge.value(60),
                          "<",
                        ),
                      )
                    },
                  ),
                ])
                |> ignore
                @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(v_colors, @bridge.text(@bridge.value(7))),
                          @bridge.text(@bridge.value(0)),
                        ),
                        @bridge.value(240),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(
                            @bridge.get(
                              v_colors,
                              @bridge.text(@bridge.value(7)),
                            ),
                            @bridge.text(@bridge.value(2)),
                          ),
                          @bridge.value(15),
                          "<",
                        ),
                      )
                    },
                  ),
                ])
                |> ignore
              }
              @bridge.resolve(
                @bridge.checked_call(v_preview, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.checked_invoke(v_shot, [
                        @bridge.add(@bridge.value("moonleaf-"), v_kind),
                      ]),
                    ),
                  ]),
                ]),
              )
              |> ignore
            }
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_errors,
              @bridge.list([]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_unexpected,
              @bridge.list([]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_t, "diagnostic", [
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("workers", v_workers),
                ("unexpected", v_unexpected),
                ("errors", v_errors),
              ]),
            ]),
          ])
          |> ignore
          @bridge.resolve(@bridge.checked_call(v_context, "close", []))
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
  @bridge.object([])
}
