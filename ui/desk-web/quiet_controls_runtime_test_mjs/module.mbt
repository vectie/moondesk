///|
/// ui/rabbita-desk/quiet-controls-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "tooltips stay inside narrow viewports and flip above a bottom control",
    ),
    @bridge.value(() => {
      let v_viewport : @bridge.V = @bridge.object([
        ("width", @bridge.value(375)),
        ("height", @bridge.value(740)),
      ])
      let v_size : @bridge.V = @bridge.object([
        ("width", @bridge.value(240)),
        ("height", @bridge.value(40)),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "tooltipPosition"), [
          @bridge.object([
            ("left", @bridge.value(0)),
            ("top", @bridge.value(5)),
            ("bottom", @bridge.value(49)),
            ("width", @bridge.value(44)),
          ]),
          v_size,
          v_viewport,
        ]),
        @bridge.object([("left", @bridge.value(8)), ("top", @bridge.value(57))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "tooltipPosition"), [
          @bridge.object([
            ("left", @bridge.value(330)),
            ("top", @bridge.value(690)),
            ("bottom", @bridge.value(734)),
            ("width", @bridge.value(44)),
          ]),
          v_size,
          v_viewport,
        ]),
        @bridge.object([
          ("left", @bridge.value(127)),
          ("top", @bridge.value(642)),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Escape can return to a disclosure trigger while an outside dismissal leaves focus alone",
    ),
    @bridge.value(() => {
      let mut v_focused : @bridge.V = @bridge.value(0)
      let v_summary : @bridge.V = @bridge.object([
        (
          "focus",
          @bridge.value(() => {
            ({
              let prior = v_focused
              ({
                v_focused = @bridge.add(v_focused, @bridge.value(1))
                v_focused
              })
              |> ignore
              prior
            })
            |> ignore
            @bridge.missing
          }),
        ),
      ])
      let v_panel : @bridge.V = @bridge.object([
        ("tagName", @bridge.value("DETAILS")),
        ("open", @bridge.value(true)),
        ("dataset", @bridge.object([])),
        ("querySelector", @bridge.value(() => { return v_summary })),
      ])
      @bridge.invoke(@bridge.get(bindings, "dismissPopup"), [
        v_panel,
        @bridge.object([
          ("document", @bridge.object([])),
          ("restoreFocus", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_panel, "open"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_focused,
        @bridge.value(1),
      ])
      |> ignore
      @bridge.put(v_panel, "open", @bridge.value(true)) |> ignore
      @bridge.invoke(@bridge.get(bindings, "dismissPopup"), [
        v_panel,
        @bridge.object([("document", @bridge.object([]))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_panel, "open"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_focused,
        @bridge.value(1),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("typed drawers dismiss through their existing close action"),
    @bridge.value(() => {
      let mut v_closed : @bridge.V = @bridge.value(0)
      let mut v_focused : @bridge.V = @bridge.value(0)
      let v_trigger : @bridge.V = @bridge.object([
        (
          "focus",
          @bridge.value(() => {
            ({
              let prior = v_focused
              ({
                v_focused = @bridge.add(v_focused, @bridge.value(1))
                v_focused
              })
              |> ignore
              prior
            })
            |> ignore
            @bridge.missing
          }),
        ),
      ])
      let v_close : @bridge.V = {
        let object_1361 = @bridge.object([])
        @bridge.put(object_1361, "dataset", @bridge.object([])) |> ignore
        @bridge.put(
          object_1361,
          "click",
          @bridge.value(() => {
            ({
              let prior = v_closed
              ({
                v_closed = @bridge.add(v_closed, @bridge.value(1))
                v_closed
              })
              |> ignore
              prior
            })
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(object_1361, "dataset"),
                "popupRestoreFocus",
              ),
              @bridge.value("true"),
            ])
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        object_1361
      }
      let v_panel : @bridge.V = @bridge.object([
        ("tagName", @bridge.value("SECTION")),
        (
          "dataset",
          @bridge.object([("popupTrigger", @bridge.value(".trigger"))]),
        ),
        ("querySelector", @bridge.value(() => { return v_close })),
      ])
      @bridge.invoke(@bridge.get(bindings, "dismissPopup"), [
        v_panel,
        @bridge.object([
          (
            "document",
            @bridge.object([
              ("querySelector", @bridge.value(() => { return v_trigger })),
            ]),
          ),
          ("restoreFocus", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_closed,
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_focused,
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_close, "dataset"), "popupRestoreFocus"),
        @bridge.missing,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "outside dismissal tells typed close handlers to keep focus at the clicked destination",
    ),
    @bridge.value(() => {
      let mut v_toggles : @bridge.V = @bridge.value(0)
      let v_close : @bridge.V = {
        let object_1901 = @bridge.object([])
        @bridge.put(object_1901, "dataset", @bridge.object([])) |> ignore
        @bridge.put(
          object_1901,
          "click",
          @bridge.value(() => {
            ({
              let prior = v_toggles
              ({
                v_toggles = @bridge.add(v_toggles, @bridge.value(1))
                v_toggles
              })
              |> ignore
              prior
            })
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(object_1901, "dataset"),
                "popupRestoreFocus",
              ),
              @bridge.value("false"),
            ])
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        object_1901
      }
      let v_panel : @bridge.V = @bridge.object([
        ("tagName", @bridge.value("SECTION")),
        ("dataset", @bridge.object([])),
        ("querySelector", @bridge.value(() => { return v_close })),
      ])
      @bridge.invoke(@bridge.get(bindings, "dismissPopup"), [
        v_panel,
        @bridge.object([("document", @bridge.object([]))]),
      ])
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "dismissPopup"), [
        v_panel,
        @bridge.object([("document", @bridge.object([]))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_toggles,
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_close, "dataset"), "popupRestoreFocus"),
        @bridge.missing,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "switching controls for the same drawer does not dismiss it before activation",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [
            @bridge.value(
              "<button id=\"first\" aria-controls=\"inspector\">First</button><button id=\"second\" aria-controls=\"inspector\">Second</button><button id=\"outside\">Outside</button>\n    <aside id=\"inspector\" data-popup=\"inspector\" data-popup-focus-dismiss=\"false\" data-popup-trigger=\"#first\"><button data-popup-dismiss>Close</button><h2>First</h2></aside>",
            ),
            @bridge.object([
              ("runScripts", @bridge.value("outside-only")),
              ("pretendToBeVisual", @bridge.value(true)),
            ]),
          ],
        )
        {
          let outcome = @bridge.attempt_async(() => {
            let group_2778 : @bridge.V = v_dom
            let v_window : @bridge.V = @bridge.get(group_2778, "window")
            let v_doc : @bridge.V = @bridge.get(v_window, "document")
            @bridge.put(
              @bridge.get(@bridge.get(v_window, "HTMLElement"), "prototype"),
              "getClientRects",
              @bridge.value(() => {
                @bridge.list([
                  @bridge.object([
                    ("width", @bridge.value(100)),
                    ("height", @bridge.value(40)),
                  ]),
                ])
              }),
            )
            |> ignore
            let mut v_dismissed : @bridge.V = @bridge.value(0)
            @bridge.put(
              @bridge.checked_call(v_doc, "querySelector", [
                @bridge.value("[data-popup-dismiss]"),
              ]),
              "onclick",
              @bridge.value(() => {
                ({
                  let prior = v_dismissed
                  ({
                    v_dismissed = @bridge.add(v_dismissed, @bridge.value(1))
                    v_dismissed
                  })
                  |> ignore
                  prior
                })
                |> ignore
                @bridge.call(
                  @bridge.call(v_doc, "querySelector", [@bridge.value("aside")]),
                  "remove",
                  [],
                )
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.put(
              @bridge.checked_call(v_doc, "getElementById", [
                @bridge.value("second"),
              ]),
              "onclick",
              @bridge.value(() => {
                @bridge.put(
                  @bridge.call(v_doc, "querySelector", [@bridge.value("h2")]),
                  "textContent",
                  @bridge.value("Second"),
                )
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.checked_invoke(@bridge.get(bindings, "instantiate"), [
              @bridge.value("./quiet-controls-runtime.js"),
              v_window,
            ])
            |> ignore
            let v_second : @bridge.V = @bridge.checked_call(
              v_doc,
              "getElementById",
              [@bridge.value("second")],
            )
            @bridge.checked_call(v_second, "dispatchEvent", [
              @bridge.checked_construct(@bridge.get(v_window, "Event"), [
                @bridge.value("pointerdown"),
                @bridge.object([("bubbles", @bridge.value(true))]),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_second, "focus", []) |> ignore
            @bridge.checked_call(v_second, "click", []) |> ignore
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
              v_dismissed,
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_doc, "querySelector", [
                  @bridge.value("h2"),
                ]),
                "textContent",
              ),
              @bridge.value("Second"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_doc, "getElementById", [
                @bridge.value("outside"),
              ]),
              "focus",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_dismissed,
              @bridge.value(0),
            ])
            |> ignore
            let v_catalog : @bridge.V = @bridge.checked_call(
              v_doc,
              "createElement",
              [@bridge.value("main")],
            )
            @bridge.checked_call(@bridge.get(v_doc, "body"), "append", [
              v_catalog,
            ])
            |> ignore
            @bridge.checked_call(v_catalog, "append", [
              @bridge.checked_call(v_doc, "querySelector", [
                @bridge.value("aside"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_catalog, "setAttribute", [
              @bridge.value("inert"),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_doc, "getElementById", [
                @bridge.value("outside"),
              ]),
              "dispatchEvent",
              [
                @bridge.checked_construct(@bridge.get(v_window, "Event"), [
                  @bridge.value("pointerdown"),
                  @bridge.object([("bubbles", @bridge.value(true))]),
                ]),
              ],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_doc, "getElementById", [
                @bridge.value("outside"),
              ]),
              "dispatchEvent",
              [
                @bridge.checked_construct(
                  @bridge.get(v_window, "KeyboardEvent"),
                  [
                    @bridge.value("keydown"),
                    @bridge.object([
                      ("key", @bridge.value("Escape")),
                      ("bubbles", @bridge.value(true)),
                    ]),
                  ],
                ),
              ],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_dismissed,
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(v_catalog, "removeAttribute", [
              @bridge.value("inert"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_doc, "getElementById", [
                @bridge.value("outside"),
              ]),
              "dispatchEvent",
              [
                @bridge.checked_construct(@bridge.get(v_window, "Event"), [
                  @bridge.value("pointerdown"),
                  @bridge.object([("bubbles", @bridge.value(true))]),
                ]),
              ],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_dismissed,
              @bridge.value(1),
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
      "a portal resizer controlling a drawer child belongs to that popup",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value(
            "<div id=\"app\"><details data-popup open><summary>Details</summary><aside id=\"detail-pane\">Contents</aside></details></div><div tabindex=\"0\" role=\"separator\" aria-controls=\"detail-pane\"></div><button id=\"outside\">Outside</button>",
          ),
          @bridge.object([
            ("runScripts", @bridge.value("outside-only")),
            ("pretendToBeVisual", @bridge.value(true)),
          ]),
        ],
      )
      {
        let outcome = @bridge.attempt(() => {
          let group_4917 : @bridge.V = v_dom
          let v_window : @bridge.V = @bridge.get(group_4917, "window")
          let v_doc : @bridge.V = @bridge.get(v_window, "document")
          @bridge.put(
            @bridge.get(@bridge.get(v_window, "HTMLElement"), "prototype"),
            "getClientRects",
            @bridge.value(() => {
              @bridge.list([
                @bridge.object([
                  ("width", @bridge.value(100)),
                  ("height", @bridge.value(40)),
                ]),
              ])
            }),
          )
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "instantiate"), [
            @bridge.value("./quiet-controls-runtime.js"),
            v_window,
          ])
          |> ignore
          let v_divider : @bridge.V = @bridge.call(v_doc, "querySelector", [
            @bridge.value("[role=\"separator\"]"),
          ])
          let v_popup : @bridge.V = @bridge.call(v_doc, "querySelector", [
            @bridge.value("details"),
          ])
          @bridge.call(v_divider, "dispatchEvent", [
            @bridge.construct(@bridge.get(v_window, "Event"), [
              @bridge.value("pointerdown"),
              @bridge.object([("bubbles", @bridge.value(true))]),
            ]),
          ])
          |> ignore
          @bridge.call(v_divider, "focus", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_popup, "open"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(
            @bridge.call(v_doc, "getElementById", [@bridge.value("outside")]),
            "dispatchEvent",
            [
              @bridge.construct(@bridge.get(v_window, "Event"), [
                @bridge.value("pointerdown"),
                @bridge.object([("bubbles", @bridge.value(true))]),
              ]),
            ],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_popup, "open"),
            @bridge.value(false),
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
    @bridge.value("a disclosure tooltip does not cover its opened menu"),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value(
            "<details data-popup><summary tabindex=\"0\" class=\"moon-icon-button\" aria-label=\"Options\">Options</summary><input aria-label=\"Choice\"></details>",
          ),
          @bridge.object([
            ("runScripts", @bridge.value("outside-only")),
            ("pretendToBeVisual", @bridge.value(true)),
          ]),
        ],
      )
      {
        let outcome = @bridge.attempt(() => {
          let group_5815 : @bridge.V = v_dom
          let v_window : @bridge.V = @bridge.get(group_5815, "window")
          let v_doc : @bridge.V = @bridge.get(v_window, "document")
          @bridge.put(
            @bridge.get(@bridge.get(v_window, "HTMLElement"), "prototype"),
            "getClientRects",
            @bridge.value(() => {
              @bridge.list([
                @bridge.object([
                  ("width", @bridge.value(100)),
                  ("height", @bridge.value(40)),
                ]),
              ])
            }),
          )
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "instantiate"), [
            @bridge.value("./quiet-controls-runtime.js"),
            v_window,
          ])
          |> ignore
          let v_summary : @bridge.V = @bridge.call(v_doc, "querySelector", [
            @bridge.value("summary"),
          ])
          let v_tooltip : @bridge.V = @bridge.call(v_doc, "querySelector", [
            @bridge.value(".moon-control-tooltip"),
          ])
          @bridge.call(v_summary, "focus", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_tooltip, "hidden"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(v_summary, "click", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_doc, "querySelector", [@bridge.value("details")]),
              "open",
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_tooltip, "hidden"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(v_summary, "blur", []) |> ignore
          @bridge.call(v_summary, "focus", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_tooltip, "hidden"),
            @bridge.value(true),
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
