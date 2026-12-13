///|
/// ui/rabbita-desk/moonleaf-preview.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_fixture : @bridge.V = @bridge.value((v_filename : @bridge.V) => {
    @bridge.construct(@bridge.global("Uint8Array"), [
      @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
        @bridge.construct(@bridge.global("URL"), [
          @bridge.add(@bridge.value("./fixtures/moonleaf/"), v_filename),
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
      ]),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Word package is parsed by MoonLeaf and renders only typed content",
    ),
    @bridge.value(() => {
      let v_scene : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
        @bridge.invoke(@bridge.get(bindings, "read_word"), [
          @bridge.invoke(v_fixture, [@bridge.value("sample.docx")]),
        ]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_scene, "schema"),
        @bridge.value("moonleaf.docx.display.v1"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_scene, "blocks"),
                  @bridge.text(@bridge.value(0)),
                ),
                "children",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "children",
          ),
          @bridge.text(@bridge.value(0)),
        ),
        @bridge.value("你好 MoonLeaf"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "read_word"), [
          @bridge.construct(@bridge.global("Uint8Array"), [
            @bridge.list([@bridge.value(1), @bridge.value(2), @bridge.value(3)]),
          ]),
        ]),
        @bridge.value(""),
      ])
      |> ignore
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [@bridge.value("<div></div>")],
      )
      let v_previous : @bridge.V = @bridge.call(
        @bridge.global("Object"),
        "getOwnPropertyDescriptor",
        [@bridge.global("globalThis"), @bridge.value("document")],
      )
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        @bridge.global("globalThis"),
        @bridge.value("document"),
        @bridge.object([
          ("configurable", @bridge.value(true)),
          ("value", @bridge.get(@bridge.get(v_dom, "window"), "document")),
        ]),
      ])
      |> ignore
      {
        let outcome = @bridge.attempt(() => {
          let v_node : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "querySelector",
            [@bridge.value("div")],
          )
          let v_headings : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "renderWord"),
            [v_scene, v_node],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(v_headings, @bridge.text(@bridge.value(0))),
              "level",
            ),
            @bridge.value(2),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_headings, @bridge.text(@bridge.value(0))),
                    "element",
                  ),
                  "firstElementChild",
                ),
                "style",
              ),
              "fontWeight",
            ),
            @bridge.value("bold"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_headings, @bridge.text(@bridge.value(0))),
                    "element",
                  ),
                  "firstElementChild",
                ),
                "style",
              ),
              "fontSize",
            ),
            @bridge.value("16pt"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_node, "querySelector", [@bridge.value("td")]),
              "colSpan",
            ),
            @bridge.value(2),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.call(v_node, "querySelector", [@bridge.value("td")]),
                "style",
              ),
              "backgroundColor",
            ),
            @bridge.value("rgb(255, 0, 238)"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_node, "querySelector", [@bridge.value("td")]),
              "textContent",
            ),
            @bridge.value("<img src=x>"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_node, "querySelector", [@bridge.value("td img")]),
            @bridge.null_value,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_node, "querySelectorAll", [@bridge.value("img")]),
              "length",
            ),
            @bridge.value(1),
          ])
          |> ignore
          let v_figure : @bridge.V = @bridge.call(v_node, "querySelector", [
            @bridge.value("img"),
          ])
          @bridge.call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(v_figure, "src"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^data:image\\/png;base64,"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_figure, "alt"),
            @bridge.value("Cropped equation figure"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_figure, "style"), "width"),
            @bridge.value("500%"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_figure, "parentElement"), "style"),
              "overflow",
            ),
            @bridge.value("hidden"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(v_node, "querySelectorAll", [
                      @bridge.value("[data-marker]"),
                    ]),
                  ]),
                ]),
              ),
              "map",
              [
                @bridge.value((v_el : @bridge.V) => {
                  @bridge.get(@bridge.get(v_el, "dataset"), "marker")
                }),
              ],
            ),
            @bridge.list([@bridge.value("IV."), @bridge.value("IV.a)")]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_node, "textContent"), "includes", [
                  @bridge.value("Hidden text"),
                ]),
              ),
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_node, "querySelector", [@bridge.value("mfrac")]),
              "textContent",
            ),
            @bridge.value("12"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_node, "querySelector", [@bridge.value("ol")]),
              "textContent",
            ),
            @bridge.value("Note"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_node, "querySelector", [@bridge.value("sup")]),
              "contentEditable",
            ),
            @bridge.value("false"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.invoke(@bridge.get(bindings, "docxProseText"), [
              @bridge.get(
                @bridge.get(v_headings, @bridge.text(@bridge.value(0))),
                "element",
              ),
            ]),
            @bridge.value("你好 MoonLeaf"),
          ])
          |> ignore
          let v_indexed : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "matchDocxParagraphs"),
            [
              @bridge.call(v_node, "querySelectorAll", [
                @bridge.value("article p"),
              ]),
              @bridge.list([
                @bridge.object([
                  ("index", @bridge.value(0)),
                  (
                    "runs",
                    @bridge.list([
                      @bridge.object([
                        ("text", @bridge.value("你好 MoonLeaf")),
                      ]),
                    ]),
                  ),
                ]),
                @bridge.object([
                  ("index", @bridge.value(3)),
                  (
                    "runs",
                    @bridge.list([
                      @bridge.object([("text", @bridge.value("<img src=x>"))]),
                    ]),
                  ),
                ]),
              ]),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_indexed, "keys", []),
                ]),
              ]),
            ),
            @bridge.list([@bridge.value(0)]),
          ])
          |> ignore
          None
        })
        @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
        if @bridge.truth(v_previous) {
          @bridge.call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            @bridge.value("document"),
            v_previous,
          ])
          |> ignore
        } else {
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
        }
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
      "XeLaTeX document with math and a table paints on demand and rejects stale and invalid pages",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(@bridge.get(bindings, "open_pdf"), [
            @bridge.checked_invoke(v_fixture, [@bridge.value("sample.pdf")]),
          ]),
          @bridge.value(2),
        ])
        |> ignore
        let v_first : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.checked_invoke(@bridge.get(bindings, "render_pdf"), [
              @bridge.value(1),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_first, "schema"),
          @bridge.value("moonleaf.pdf.page.v1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_first, "number"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_first, "paths"), "length"),
              @bridge.value(12),
              ">",
            ),
          ),
          @bridge.value("embedded TeX glyph paths available"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(@bridge.get(v_first, "paths"), "some", [
            @bridge.value((v_path : @bridge.V) => {
              @bridge.call(v_path, "includes", [@bridge.value("C")])
            }),
          ]),
          @bridge.value("CFF cubic outlines"),
        ])
        |> ignore
        let v_placed : @bridge.V = @bridge.checked_call(
          @bridge.checked_call(@bridge.get(v_first, "ops"), "filter", [
            @bridge.value((v_op : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_op, @bridge.text(@bridge.value(0))),
                  @bridge.value("text"),
                ),
              )
            }),
          ]),
          "flatMap",
          [
            @bridge.value((v_op : @bridge.V) => {
              @bridge.call(v_op, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ])
            }),
          ],
        )
        let v_missing : @bridge.V = @bridge.checked_call(v_placed, "filter", [
          @bridge.value((v_g : @bridge.V) => {
            @bridge.and_then(
              @bridge.call(
                @bridge.get(v_g, @bridge.text(@bridge.value(6))),
                "trim",
                [],
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_g, @bridge.text(@bridge.value(10))),
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ),
                )
              },
            )
          }),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(v_missing, "map", [
            @bridge.value((v_g : @bridge.V) => {
              @bridge.get(v_g, @bridge.text(@bridge.value(6)))
            }),
          ]),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_first, "systemFonts"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_first, "width"),
                @bridge.value(400),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_first, "height"),
                  @bridge.value(600),
                  ">",
                ),
              )
            },
          ),
        ])
        |> ignore
        let v_glyphs : @bridge.V = @bridge.list([])
        let v_marks : @bridge.V = @bridge.list([])
        let v_ctx : @bridge.V = @bridge.object([
          ("save", @bridge.value(() => @bridge.missing)),
          ("restore", @bridge.value(() => @bridge.missing)),
          ("fillRect", @bridge.value(() => @bridge.missing)),
          ("scale", @bridge.value(() => @bridge.missing)),
          ("transform", @bridge.value(() => @bridge.missing)),
          ("translate", @bridge.value(() => @bridge.missing)),
          ("beginPath", @bridge.value(() => @bridge.missing)),
          ("moveTo", @bridge.value(() => @bridge.missing)),
          ("lineTo", @bridge.value(() => @bridge.missing)),
          ("closePath", @bridge.value(() => @bridge.missing)),
          ("rect", @bridge.value(() => @bridge.missing)),
          ("setLineDash", @bridge.value(() => @bridge.missing)),
          ("clip", @bridge.value(() => @bridge.missing)),
          (
            "measureText",
            @bridge.value(() => {
              return @bridge.object([("width", @bridge.value(50))])
            }),
          ),
          (
            "stroke",
            @bridge.value(() => {
              @bridge.call(v_marks, "push", [@bridge.value("stroke")]) |> ignore
              @bridge.missing
            }),
          ),
          (
            "fill",
            @bridge.value(() => {
              @bridge.call(v_marks, "push", [@bridge.value("fill")]) |> ignore
              @bridge.missing
            }),
          ),
          (
            "fillText",
            @bridge.value((v_value : @bridge.V) => {
              @bridge.call(v_glyphs, "push", [v_value]) |> ignore
              @bridge.missing
            }),
          ),
        ])
        let v_draw : @bridge.V = @bridge.value((v_page : @bridge.V) => {
          @bridge.invoke(@bridge.get(bindings, "paintPage"), [
            v_page,
            @bridge.object([
              ("getContext", @bridge.value(() => { return v_ctx })),
            ]),
            @bridge.value(1),
            @bridge.get(
              @bridge.construct(@bridge.global("AbortController"), []),
              "signal",
            ),
          ])
        })
        @bridge.resolve(@bridge.checked_invoke(v_draw, [v_first])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_call(v_glyphs, "join", [@bridge.value("")]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("MoonLeaf"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_marks, "length"),
              @bridge.value(0),
              ">",
            ),
          ),
        ])
        |> ignore
        @bridge.put(v_glyphs, "length", @bridge.value(0)) |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_draw, [
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.checked_invoke(@bridge.get(bindings, "render_pdf"), [
                @bridge.value(2),
              ]),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_call(v_glyphs, "join", [@bridge.value("")]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Second"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_previous : @bridge.V = @bridge.checked_call(
          @bridge.global("Object"),
          "getOwnPropertyDescriptor",
          [@bridge.global("globalThis"), @bridge.value("Path2D")],
        )
        {
          let outcome = @bridge.attempt_async(() => {
            let v_paths : @bridge.V = @bridge.list([])
            @bridge.put(
              @bridge.global("globalThis"),
              "Path2D",
              @bridge.factory(arguments => {
                let instance_4389 = @bridge.call(
                  @bridge.global("Object"),
                  "create",
                  [@bridge.get(@bridge.global("Object"), "prototype")],
                )
                @bridge.invoke(
                  @bridge.value((v_path : @bridge.V) => {
                    @bridge.call(v_paths, "push", [v_path]) |> ignore
                    @bridge.missing
                  }),
                  arguments,
                )
                |> ignore
                instance_4389
              }),
            )
            |> ignore
            @bridge.put(v_glyphs, "length", @bridge.value(0)) |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_draw, [v_first])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_glyphs,
              @bridge.list([]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_paths, "length"),
                  @bridge.value(12),
                  ">",
                ),
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_construct(@bridge.global("Set"), [v_paths]),
                "size",
              ),
              @bridge.get(v_paths, "length"),
            ])
            |> ignore
            None
          })
          if @bridge.truth(v_previous) {
            @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              @bridge.value("Path2D"),
              v_previous,
            ])
            |> ignore
          } else {
            @bridge.remove(@bridge.global("globalThis"), "Path2D") |> ignore
          }
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(@bridge.get(bindings, "render_pdf"), [
            @bridge.value(3),
          ]),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(@bridge.get(bindings, "open_pdf"), [
            @bridge.checked_construct(@bridge.global("Uint8Array"), [
              @bridge.list([
                @bridge.value(1),
                @bridge.value(2),
                @bridge.value(3),
              ]),
            ]),
          ]),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(@bridge.get(bindings, "render_pdf"), [
            @bridge.value(1),
          ]),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "PDF toolbar navigates and zooms, retaining the last good preview and both downloads on failure",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [
            @bridge.value(
              "<main data-workspace-id=\"one\" data-source-path=\"folder/document.tex\"><aside data-testid=\"moonstem-preview\" hidden></aside></main>",
            ),
          ],
        )
        let group_5118 : @bridge.V = v_dom
        let v_window : @bridge.V = @bridge.get(group_5118, "window")
        let v_previous : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        for
          item_5164 in @bridge.entries(
            @bridge.list([
              @bridge.value("document"),
              @bridge.value("window"),
              @bridge.value("MutationObserver"),
              @bridge.value("Worker"),
            ]),
          ) {
          let v_key : @bridge.V = item_5164
          @bridge.checked_call(v_previous, "set", [
            v_key,
            @bridge.checked_call(
              @bridge.global("Object"),
              "getOwnPropertyDescriptor",
              [@bridge.global("globalThis"), v_key],
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
            @bridge.global("globalThis"),
            v_key,
            @bridge.object([
              ("configurable", @bridge.value(true)),
              ("value", @bridge.get(v_window, @bridge.text(v_key))),
            ]),
          ])
          |> ignore
        }
        @bridge.put(
          v_window,
          "MoonSuiteI18n",
          @bridge.object([
            (
              "message",
              @bridge.value((v_key : @bridge.V, v_args : @bridge.V) => {
                if @bridge.truth(@bridge.get(v_args, "count")) {
                  @bridge.add(
                    @bridge.add(
                      @bridge.get(v_args, "count"),
                      @bridge.value("/"),
                    ),
                    @bridge.get(v_args, "total"),
                  )
                } else {
                  v_key
                }
              }),
            ),
          ]),
        )
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            let v__worker : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_surface : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("main")],
            )
            let v_bytes : @bridge.V = @bridge.checked_invoke(v_fixture, [
              @bridge.value("sample.pdf"),
            ])
            let v_preview : @bridge.V = @bridge.value((v_content : @bridge.V) => {
              @bridge.invoke(@bridge.get(bindings, "buildMoonStemPreview"), [
                v_surface,
                @bridge.construct(@bridge.global("Response"), [
                  v_content,
                  @bridge.object([
                    (
                      "headers",
                      @bridge.object([
                        ("Content-Type", @bridge.value("application/pdf")),
                      ]),
                    ),
                  ]),
                ]),
              ])
            })
            @bridge.resolve(@bridge.checked_invoke(v_preview, [v_bytes]))
            |> ignore
            let v_link : @bridge.V = @bridge.checked_call(
              v_surface,
              "querySelector",
              [@bridge.value("[role=status][data-error] a")],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_link, "download"),
              @bridge.value("document.pdf"),
            ])
            |> ignore
            let v_url : @bridge.V = @bridge.get(v_link, "href")
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_construct(@bridge.global("Uint8Array"), [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.resolve(
                      @bridge.checked_invoke(@bridge.global("fetch"), [v_url]),
                    ),
                    "arrayBuffer",
                    [],
                  ),
                ),
              ]),
              v_bytes,
            ])
            |> ignore
            v__worker.val = @bridge.factory(_ => {
              let instance_6017 = @bridge.call(
                @bridge.global("Object"),
                "create",
                [@bridge.get(@bridge.global("Object"), "prototype")],
              )
              @bridge.put(
                instance_6017,
                "postMessage",
                @bridge.value((v_data : @bridge.V, arg_1 : @bridge.V) => {
                  let group_6055 : @bridge.V = arg_1
                  let v_port : @bridge.V = @bridge.get(group_6055, "0")
                  @bridge.call(v_port, "postMessage", [
                    if @bridge.truth(
                        @bridge.call(
                          @bridge.get(@bridge.global("Uint8Array"), "prototype"),
                          "isPrototypeOf",
                          [v_data],
                        ),
                      ) {
                      @bridge.invoke(@bridge.get(bindings, "open_pdf"), [v_data])
                    } else {
                      @bridge.invoke(@bridge.get(bindings, "render_pdf"), [
                        v_data,
                      ])
                    },
                  ])
                  |> ignore
                  @bridge.call(v_port, "close", []) |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.put(
                instance_6017,
                "terminate",
                @bridge.value(() => @bridge.missing),
              )
              |> ignore
              instance_6017
            })
            @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              @bridge.value("Worker"),
              @bridge.object([
                ("configurable", @bridge.value(true)),
                ("value", v__worker.val),
              ]),
            ])
            |> ignore
            @bridge.put(
              @bridge.get(
                @bridge.get(v_window, "HTMLCanvasElement"),
                "prototype",
              ),
              "getContext",
              @bridge.value(() => {
                @bridge.object([
                  ("save", @bridge.value(() => @bridge.missing)),
                  ("restore", @bridge.value(() => @bridge.missing)),
                  ("fillRect", @bridge.value(() => @bridge.missing)),
                  ("scale", @bridge.value(() => @bridge.missing)),
                  ("transform", @bridge.value(() => @bridge.missing)),
                  ("translate", @bridge.value(() => @bridge.missing)),
                  ("beginPath", @bridge.value(() => @bridge.missing)),
                  ("moveTo", @bridge.value(() => @bridge.missing)),
                  ("lineTo", @bridge.value(() => @bridge.missing)),
                  ("closePath", @bridge.value(() => @bridge.missing)),
                  ("rect", @bridge.value(() => @bridge.missing)),
                  ("setLineDash", @bridge.value(() => @bridge.missing)),
                  ("clip", @bridge.value(() => @bridge.missing)),
                  (
                    "measureText",
                    @bridge.value(() => {
                      return @bridge.object([("width", @bridge.value(50))])
                    }),
                  ),
                  ("stroke", @bridge.value(() => @bridge.missing)),
                  ("fill", @bridge.value(() => @bridge.missing)),
                  ("fillText", @bridge.value(() => @bridge.missing)),
                ])
              }),
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_preview, [v_bytes]))
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
                @bridge.checked_invoke(@bridge.global("fetch"), [v_url]),
              ]),
            )
            |> ignore
            let v_page : @bridge.V = @bridge.checked_call(
              v_surface,
              "querySelector",
              [@bridge.value(".moonstem-preview-page")],
            )
            let group_6738 : @bridge.V = @bridge.checked_call(
              v_surface,
              "querySelectorAll",
              [@bridge.value(".moonstem-preview-toolbar button")],
            )
            let v_previous_page : @bridge.V = @bridge.get(group_6738, "0")
            let v_next_page : @bridge.V = @bridge.get(group_6738, "1")
            let v_zoom : @bridge.V = @bridge.get(group_6738, "2")
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_page, "firstChild"),
                "getAttribute",
                [@bridge.value("aria-label")],
              ),
              @bridge.value("1/2"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.get(v_previous_page, "disabled"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_next_page, "disabled"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(v_zoom, "click", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(v_page, "hasAttribute", [
                @bridge.value("data-actual-size"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_zoom, "click", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_page, "hasAttribute", [
                @bridge.value("data-actual-size"),
              ]),
              @bridge.value(false),
            ])
            |> ignore
            let v_changed : @bridge.V = @bridge.checked_construct(
              @bridge.global("Promise"),
              [
                @bridge.value((v_resolve : @bridge.V) => {
                  let v_observer : Ref[@bridge.V] = Ref(@bridge.missing)
                  v_observer.val = @bridge.construct(
                    @bridge.global("MutationObserver"),
                    [
                      @bridge.value(() => {
                        @bridge.call(v_observer.val, "disconnect", []) |> ignore
                        @bridge.invoke(v_resolve, []) |> ignore
                        @bridge.missing
                      }),
                    ],
                  )
                  @bridge.call(v_observer.val, "observe", [
                    v_page,
                    @bridge.object([("childList", @bridge.value(true))]),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
            @bridge.checked_call(v_next_page, "click", []) |> ignore
            @bridge.resolve(v_changed) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_page, "firstChild"),
                "getAttribute",
                [@bridge.value("aria-label")],
              ),
              @bridge.value("2/2"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.get(v_next_page, "disabled"),
            ])
            |> ignore
            let v_previous_u_r_l : @bridge.V = @bridge.get(
              @bridge.checked_call(v_surface, "querySelector", [
                @bridge.value(".moonstem-preview-toolbar a"),
              ]),
              "href",
            )
            let v_invalid : @bridge.V = @bridge.checked_construct(
              @bridge.global("Uint8Array"),
              [
                @bridge.list([
                  @bridge.value(1),
                  @bridge.value(2),
                  @bridge.value(3),
                ]),
              ],
            )
            @bridge.resolve(@bridge.checked_invoke(v_preview, [v_invalid]))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_page, "firstChild"),
                "getAttribute",
                [@bridge.value("aria-label")],
              ),
              @bridge.value("2/2"),
            ])
            |> ignore
            let v_failed : @bridge.V = @bridge.get(
              @bridge.checked_call(v_surface, "querySelector", [
                @bridge.value("[role=status][data-error] a"),
              ]),
              "href",
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_construct(@bridge.global("Uint8Array"), [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.resolve(
                      @bridge.checked_invoke(@bridge.global("fetch"), [v_failed]),
                    ),
                    "arrayBuffer",
                    [],
                  ),
                ),
              ]),
              v_invalid,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_construct(@bridge.global("Uint8Array"), [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.resolve(
                      @bridge.checked_invoke(@bridge.global("fetch"), [
                        v_previous_u_r_l,
                      ]),
                    ),
                    "arrayBuffer",
                    [],
                  ),
                ),
              ]),
              v_bytes,
            ])
            |> ignore
            @bridge.checked_call(v_surface, "remove", []) |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
                @bridge.checked_invoke(@bridge.global("fetch"), [
                  v_previous_u_r_l,
                ]),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
                @bridge.checked_invoke(@bridge.global("fetch"), [v_failed]),
              ]),
            )
            |> ignore
            None
          })
          @bridge.checked_call(v_window, "close", []) |> ignore
          for item_8090 in @bridge.entries(v_previous) {
            let group_8101 : @bridge.V = item_8090
            let v_key : @bridge.V = @bridge.get(group_8101, "0")
            let v_descriptor : @bridge.V = @bridge.get(group_8101, "1")
            if @bridge.truth(v_descriptor) {
              @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
                @bridge.global("globalThis"),
                v_key,
                v_descriptor,
              ])
              |> ignore
            } else {
              @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_key))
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
