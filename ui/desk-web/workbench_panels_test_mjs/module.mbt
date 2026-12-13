///|
/// ui/rabbita-desk/workbench-panels.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  v_runtime.val = @bridge.value((
    v_file : @bridge.V,
    _v_exports : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_markup : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("<main></main>")
    })
    let v_setup : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(() => @bridge.missing)
    })
    let v_dom : @bridge.V = @bridge.construct(@bridge.get(bindings, "JSDOM"), [
      v_markup,
      @bridge.object([
        ("url", @bridge.value("http://localhost/")),
        ("runScripts", @bridge.value("outside-only")),
      ]),
    ])
    let group_622 : @bridge.V = v_dom
    let v_window : @bridge.V = @bridge.get(group_622, "window")
    @bridge.call(@bridge.global("Object"), "assign", [
      v_window,
      @bridge.object([
        ("iconMarkup", @bridge.get(bindings, "iconMarkup")),
        ("setIconButton", @bridge.get(bindings, "setIconButton")),
        ("requestAnimationFrame", @bridge.value(() => @bridge.missing)),
        (
          "ResizeObserver",
          @bridge.factory(_ => {
            let instance_741 = @bridge.call(
              @bridge.global("Object"),
              "create",
              [@bridge.get(@bridge.global("Object"), "prototype")],
            )
            @bridge.put(
              instance_741,
              "observe",
              @bridge.value(() => @bridge.missing),
            )
            |> ignore
            instance_741
          }),
        ),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_setup, [v_window]) |> ignore
    @bridge.put(
      v_window,
      "api",
      @bridge.invoke(@bridge.get(bindings, "instantiate"), [v_file, v_window]),
    )
    |> ignore
    return @bridge.object([
      ("dom", v_dom),
      ("window", v_window),
      ("api", @bridge.get(v_window, "api")),
    ])
  })
  let _v_read : @bridge.V = @bridge.value((v_file : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
      @bridge.construct(@bridge.global("URL"), [
        v_file,
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
      @bridge.value("utf8"),
    ])
  })
  let v_tick : @bridge.V = @bridge.value(() => {
    @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_resolve : @bridge.V) => {
        @bridge.invoke(@bridge.global("setTimeout"), [
          v_resolve,
          @bridge.value(0),
        ])
      }),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "preview actions follow the opened page rather than an unsubmitted address",
    ),
    @bridge.value(() => {
      let v_markup : @bridge.V = @bridge.value(
        "<main data-initial-url=\"about:blank\"><section data-developer-tool-panel=\"browser\">\n    <button data-developer-browser-action=\"back\"></button><button data-developer-browser-action=\"forward\"></button><button data-developer-browser-action=\"reload\"></button>\n    <form data-developer-browser-address-form><input data-testid=\"mooncode-developer-browser-address\"><button type=\"submit\">Go</button></form>\n    <button data-developer-browser-action=\"open-external\"></button><button data-pick-code-element></button>\n    <iframe data-testid=\"mooncode-developer-browser-frame\" src=\"about:blank\"></iframe><p data-testid=\"mooncode-developer-browser-status\"></p></section></main>",
      )
      let v_h : @bridge.V = @bridge.invoke(v_runtime.val, [
        @bridge.value("./mooncode-developer-tools-runtime.js"),
        @bridge.value("installBrowser"),
        v_markup,
      ])
      {
        let outcome = @bridge.attempt(() => {
          let v_root : @bridge.V = @bridge.call(
            @bridge.get(@bridge.get(v_h, "window"), "document"),
            "querySelector",
            [@bridge.value("main")],
          )
          let v_control : @bridge.V = @bridge.value((v_name : @bridge.V) => {
            @bridge.call(v_root, "querySelector", [
              @bridge.value(
                "[data-developer-browser-action=\"" +
                @bridge.text(v_name) +
                "\"]",
              ),
            ])
          })
          @bridge.call(@bridge.get(v_h, "api"), "installBrowser", [v_root])
          |> ignore
          let v_address : @bridge.V = @bridge.call(v_root, "querySelector", [
            @bridge.value("input"),
          ])
          let v_go : @bridge.V = @bridge.call(v_root, "querySelector", [
            @bridge.value("form button"),
          ])
          let v_picker : @bridge.V = @bridge.call(v_root, "querySelector", [
            @bridge.value("[data-pick-code-element]"),
          ])
          for
            item_2055 in @bridge.entries(
              @bridge.list([
                v_go,
                v_picker,
                @bridge.invoke(v_control, [@bridge.value("reload")]),
                @bridge.invoke(v_control, [@bridge.value("open-external")]),
              ]),
            ) {
            let v_button : @bridge.V = item_2055
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_button, "disabled"),
              @bridge.value(true),
            ])
            |> ignore
          }
          @bridge.put(v_address, "value", @bridge.value("/preview/report.html"))
          |> ignore
          @bridge.call(v_address, "dispatchEvent", [
            @bridge.construct(
              @bridge.get(@bridge.get(v_h, "window"), "Event"),
              [@bridge.value("input")],
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_go, "disabled"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.invoke(v_control, [@bridge.value("open-external")]),
              "disabled",
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(
            @bridge.call(v_root, "querySelector", [@bridge.value("form")]),
            "dispatchEvent",
            [
              @bridge.construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [
                  @bridge.value("submit"),
                  @bridge.object([
                    ("bubbles", @bridge.value(true)),
                    ("cancelable", @bridge.value(true)),
                  ]),
                ],
              ),
            ],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.invoke(v_control, [@bridge.value("reload")]),
              "disabled",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_picker, "disabled"),
            @bridge.value(false),
          ])
          |> ignore
          let mut v_opened : @bridge.V = @bridge.missing
          @bridge.put(
            @bridge.get(v_h, "window"),
            "open",
            @bridge.value((v_url : @bridge.V) => {
              ({
                v_opened = v_url
                v_opened
              })
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            v_address,
            "value",
            @bridge.value("https://example.com/unsubmitted"),
          )
          |> ignore
          @bridge.call(v_address, "dispatchEvent", [
            @bridge.construct(
              @bridge.get(@bridge.get(v_h, "window"), "Event"),
              [@bridge.value("input")],
            ),
          ])
          |> ignore
          @bridge.call(
            @bridge.invoke(v_control, [@bridge.value("open-external")]),
            "click",
            [],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_opened,
            @bridge.value("http://localhost/preview/report.html"),
          ])
          |> ignore
          @bridge.call(
            @bridge.call(v_root, "querySelector", [@bridge.value("form")]),
            "dispatchEvent",
            [
              @bridge.construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [
                  @bridge.value("submit"),
                  @bridge.object([
                    ("bubbles", @bridge.value(true)),
                    ("cancelable", @bridge.value(true)),
                  ]),
                ],
              ),
            ],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_picker, "disabled"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(
            @bridge.invoke(v_control, [@bridge.value("back")]),
            "click",
            [],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_picker, "disabled"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(
            @bridge.invoke(v_control, [@bridge.value("back")]),
            "click",
            [],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.invoke(v_control, [@bridge.value("reload")]),
              "disabled",
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.call(v_root, "querySelector", [@bridge.value("section")]),
                "dataset",
              ),
              "hasPage",
            ),
            @bridge.value("false"),
          ])
          |> ignore
          None
        })
        @bridge.call(@bridge.get(@bridge.get(v_h, "dom"), "window"), "close", [])
        |> ignore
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
      "workbench tabs activate directly and never expose selection actions without a selection",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value(
            "<main data-workbench-view=\"compare\" data-workbench-focus=\"split\"><div class=\"code-workbench-tabs\"><button data-workbench-view=\"source\">Files</button><button data-workbench-view=\"terminal\">Terminal</button></div><button data-workbench-action=\"selection\"></button><div class=\"code-workbench-work\"></div></main>",
          ),
          @bridge.object([
            ("url", @bridge.value("http://localhost/")),
            ("runScripts", @bridge.value("outside-only")),
            ("pretendToBeVisual", @bridge.value(true)),
          ]),
        ],
      )
      {
        let outcome = @bridge.attempt(() => {
          @bridge.put(
            @bridge.get(v_dom, "window"),
            "requestWorkspaceFrame",
            @bridge.get(bindings, "requestWorkspaceFrame"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_dom, "window"),
            "syncTabs",
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "instantiate"), [
                @bridge.value("./code-workbench-runtime.js"),
                @bridge.get(v_dom, "window"),
              ]),
              "syncPanelTabs",
            ),
          )
          |> ignore
          let v_surface : @bridge.V = @bridge.call(
            @bridge.get(@bridge.get(v_dom, "window"), "document"),
            "querySelector",
            [@bridge.value("main")],
          )
          @bridge.put(
            @bridge.call(v_surface, "querySelector", [@bridge.value("button")]),
            "disabled",
            @bridge.value(true),
          )
          |> ignore
          @bridge.call(@bridge.get(v_dom, "window"), "syncTabs", [v_surface])
          |> ignore
          let v_source : @bridge.V = @bridge.call(v_surface, "querySelector", [
            @bridge.value("[data-workbench-view=\"source\"]"),
          ])
          @bridge.call(v_source, "click", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_surface, "dataset"), "workbenchView"),
            @bridge.value("source"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_source, "getAttribute", [
              @bridge.value("aria-pressed"),
            ]),
            @bridge.value("true"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_source, "getAttribute", [@bridge.value("role")]),
            @bridge.value("button"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_source, "disabled"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_surface, "querySelector", [
                @bridge.value("[data-workbench-action=\"selection\"]"),
              ]),
              "disabled",
            ),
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
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "terminal loading, failure and recovery stay distinct, and selection/search require actual inputs",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_requests : @bridge.V = @bridge.list([])
        let v_h : @bridge.V = @bridge.checked_invoke(v_runtime.val, [
          @bridge.value("./mooncode-terminal-runtime.js"),
          @bridge.value("createBook, addSession, select, syncControls"),
          @bridge.value("<main></main>"),
          @bridge.value((v_window : @bridge.V) => {
            let v__fake_terminal : Ref[@bridge.V] = Ref(@bridge.missing)
            v__fake_terminal.val = @bridge.factory(arguments => {
              let instance_4780 = @bridge.call(
                @bridge.global("Object"),
                "create",
                [@bridge.get(@bridge.global("Object"), "prototype")],
              )
              @bridge.put(
                instance_4780,
                "loadAddon",
                @bridge.value(() => @bridge.missing),
              )
              |> ignore
              @bridge.put(
                instance_4780,
                "open",
                @bridge.value((v_host : @bridge.V) => {
                  @bridge.call(v_host, "append", [
                    @bridge.call(
                      @bridge.get(v_window, "document"),
                      "createElement",
                      [@bridge.value("textarea")],
                    ),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.put(
                instance_4780,
                "onData",
                @bridge.value(() => @bridge.missing),
              )
              |> ignore
              @bridge.put(
                instance_4780,
                "onSelectionChange",
                @bridge.value((v_callback : @bridge.V) => {
                  @bridge.put(instance_4780, "selected", v_callback) |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.put(
                instance_4780,
                "attachCustomKeyEventHandler",
                @bridge.value(() => @bridge.missing),
              )
              |> ignore
              @bridge.put(
                instance_4780,
                "getSelection",
                @bridge.value(() => {
                  return @bridge.get(instance_4780, "selection")
                }),
              )
              |> ignore
              @bridge.put(
                instance_4780,
                "write",
                @bridge.value((_v__data : @bridge.V, v_done : @bridge.V) => {
                  @bridge.invoke_if(v_done, []) |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.put(
                instance_4780,
                "focus",
                @bridge.value(() => @bridge.missing),
              )
              |> ignore
              @bridge.invoke(
                @bridge.value(() => {
                  @bridge.put(instance_4780, "selection", @bridge.value(""))
                  |> ignore
                  @bridge.put(instance_4780, "cols", @bridge.value(80))
                  |> ignore
                  @bridge.put(instance_4780, "rows", @bridge.value(24))
                  |> ignore
                  @bridge.missing
                }),
                arguments,
              )
              |> ignore
              instance_4780
            })
            @bridge.call(@bridge.global("Object"), "assign", [
              v_window,
              @bridge.object([
                ("Terminal", v__fake_terminal.val),
                (
                  "FitAddon",
                  @bridge.factory(_ => {
                    let instance_5264 = @bridge.call(
                      @bridge.global("Object"),
                      "create",
                      [@bridge.get(@bridge.global("Object"), "prototype")],
                    )
                    instance_5264
                  }),
                ),
                (
                  "SearchAddon",
                  @bridge.factory(_ => {
                    let instance_5287 = @bridge.call(
                      @bridge.global("Object"),
                      "create",
                      [@bridge.get(@bridge.global("Object"), "prototype")],
                    )
                    instance_5287
                  }),
                ),
                ("setInterval", @bridge.value(() => @bridge.value(1))),
              ]),
            ])
            |> ignore
            @bridge.put(
              v_window,
              "fetch",
              @bridge.value(() => {
                @bridge.construct(@bridge.global("Promise"), [
                  @bridge.value((v_resolve : @bridge.V) => {
                    @bridge.call(v_requests, "push", [v_resolve])
                  }),
                ])
              }),
            )
            |> ignore
            @bridge.missing
          }),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            let v_book : @bridge.V = @bridge.checked_call(
              @bridge.get(v_h, "api"),
              "createBook",
              [@bridge.value("test-book")],
            )
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "querySelector",
                [@bridge.value("main")],
              ),
              "append",
              [@bridge.get(v_book, "shell")],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "empty"), "hidden"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "refresh"), "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(v_requests, @bridge.text(@bridge.value(0)), [
              @bridge.object([
                ("ok", @bridge.value(false)),
                ("status", @bridge.value(503)),
                (
                  "json",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      @bridge.object([("error", @bridge.value("Disconnected"))])
                    })
                  }),
                ),
              ]),
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "empty"), "hidden"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "status"), "textContent"),
              @bridge.value("Disconnected"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(v_book, "refresh"), "click", [])
            |> ignore
            @bridge.checked_call(v_requests, @bridge.text(@bridge.value(1)), [
              @bridge.object([
                ("ok", @bridge.value(true)),
                (
                  "json",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      @bridge.object([("sessions", @bridge.list([]))])
                    })
                  }),
                ),
              ]),
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "empty"), "hidden"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "status"), "textContent"),
              @bridge.value(""),
            ])
            |> ignore
            let v_session : @bridge.V = @bridge.checked_call(
              @bridge.get(v_h, "api"),
              "addSession",
              [
                v_book,
                @bridge.object([
                  ("id", @bridge.value("one")),
                  ("title", @bridge.value("My run")),
                  ("directory", @bridge.value("")),
                  ("status", @bridge.value(-@bridge.number(@bridge.value(1)))),
                ]),
              ],
            )
            @bridge.checked_call(@bridge.get(v_h, "api"), "select", [
              v_book,
              @bridge.value("one"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "send"), "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "previous"), "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.put(
              @bridge.get(v_session, "term"),
              "selection",
              @bridge.value("read-only output"),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(v_session, "term"), "selected", [])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "send"), "disabled"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.put(
              @bridge.get(v_book, "search"),
              "value",
              @bridge.value("output"),
            )
            |> ignore
            @bridge.checked_call(
              @bridge.get(v_book, "search"),
              "dispatchEvent",
              [
                @bridge.checked_construct(
                  @bridge.get(@bridge.get(v_h, "window"), "Event"),
                  [@bridge.value("input")],
                ),
              ],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "previous"), "disabled"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.put(v_session, "status", @bridge.value(0)) |> ignore
            @bridge.checked_call(@bridge.get(v_h, "api"), "syncControls", [
              v_book,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_book, "interrupt"), "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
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
