///|
/// ui/rabbita-desk/code-workbench-resize.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  v_fixture.val = @bridge.value(() => {
    let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_dom : @bridge.V = @bridge.construct(@bridge.get(bindings, "JSDOM"), [
      @bridge.value(
        "<main class=\"code-main\" data-navigation=\"open\"><aside class=\"mooncode-rail\" id=\"code-chat-navigation\"></aside><section class=\"mooncode-center\" data-workbench-focus=\"split\"><div class=\"code-workbench\"><div class=\"mooncode-chat-surface\"><textarea>Keep this draft</textarea></div><aside class=\"code-workbench-work\" id=\"code-workbench-panel\"></aside></div></section></main>",
      ),
      @bridge.object([("url", @bridge.value("http://localhost/"))]),
    ])
    let group_650 : @bridge.V = v_dom
    let v_window : @bridge.V = @bridge.get(group_650, "window")
    let v_doc : @bridge.V = @bridge.get(v_window, "document")
    let mut v_width : @bridge.V = @bridge.value(1280)
    let mut v_frame : @bridge.V = @bridge.null_value
    let mut v_writes : @bridge.V = @bridge.value(0)
    let mut v_disconnected : @bridge.V = @bridge.value(false)
    let v_shell : @bridge.V = @bridge.call(v_doc, "querySelector", [
      @bridge.value("main"),
    ])
    let v_surface : @bridge.V = @bridge.call(v_doc, "querySelector", [
      @bridge.value("section"),
    ])
    @bridge.call(@bridge.global("Object"), "defineProperty", [
      v_window,
      @bridge.value("innerWidth"),
      @bridge.object([("value", @bridge.value(1280))]),
    ])
    |> ignore
    @bridge.call(@bridge.global("Object"), "defineProperty", [
      v_shell,
      @bridge.value("clientWidth"),
      @bridge.object([("get", @bridge.value(() => { return v_width }))]),
    ])
    |> ignore
    @bridge.call(@bridge.global("Object"), "defineProperty", [
      v_surface,
      @bridge.value("clientWidth"),
      @bridge.object([
        (
          "get",
          @bridge.value(() => {
            @bridge.value(
              @bridge.number(v_width) -
              @bridge.number(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_shell, "dataset"),
                          "navigation",
                        ),
                        @bridge.value("open"),
                      ),
                    ),
                  ) {
                  @bridge.alternative(
                    @bridge.invoke(@bridge.global("parseFloat"), [
                      @bridge.call(
                        @bridge.get(v_shell, "style"),
                        "getPropertyValue",
                        [@bridge.value("--code-navigation-width")],
                      ),
                    ]),
                    () => @bridge.value(240),
                  )
                } else {
                  @bridge.value(0)
                },
              ),
            )
          }),
        ),
      ]),
    ])
    |> ignore
    @bridge.put(
      @bridge.call(v_doc, "querySelector", [@bridge.value(".mooncode-rail")]),
      "getBoundingClientRect",
      @bridge.value(() => {
        @bridge.object([
          ("top", @bridge.value(44)),
          (
            "right",
            @bridge.alternative(
              @bridge.invoke(@bridge.global("parseFloat"), [
                @bridge.call(
                  @bridge.get(v_shell, "style"),
                  "getPropertyValue",
                  [@bridge.value("--code-navigation-width")],
                ),
              ]),
              () => @bridge.value(240),
            ),
          ),
          ("height", @bridge.value(676)),
        ])
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_doc, "querySelector", [
        @bridge.value(".mooncode-chat-surface"),
      ]),
      "getBoundingClientRect",
      @bridge.value(() => {
        @bridge.object([
          ("top", @bridge.value(85)),
          ("right", @bridge.value(750)),
          ("height", @bridge.value(635)),
        ])
      }),
    )
    |> ignore
    @bridge.put(
      v_window,
      "requestAnimationFrame",
      @bridge.value((v_callback : @bridge.V) => {
        ({
          v_frame = v_callback
          v_frame
        })
        |> ignore
        return @bridge.value(1)
      }),
    )
    |> ignore
    @bridge.put(
      v_window,
      "cancelAnimationFrame",
      @bridge.value(() => {
        ({
          v_frame = @bridge.null_value
          v_frame
        })
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      v_window,
      "ResizeObserver",
      @bridge.factory(_ => {
        let instance_1611 = @bridge.call(@bridge.global("Object"), "create", [
          @bridge.get(@bridge.global("Object"), "prototype"),
        ])
        @bridge.put(
          instance_1611,
          "observe",
          @bridge.value(() => @bridge.missing),
        )
        |> ignore
        @bridge.put(
          instance_1611,
          "disconnect",
          @bridge.value(() => {
            ({
              v_disconnected = @bridge.value(true)
              v_disconnected
            })
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        instance_1611
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.get(@bridge.get(v_window, "HTMLElement"), "prototype"),
      "setPointerCapture",
      @bridge.value(() => @bridge.missing),
    )
    |> ignore
    let v_controller : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "createWorkbenchResizing"),
      [
        v_surface,
        @bridge.value(() => {
          let prior = v_writes
          ({
            v_writes = @bridge.add(v_writes, @bridge.value(1))
            v_writes
          })
          |> ignore
          prior
        }),
      ],
    )
    let v_handle : @bridge.V = @bridge.value((v_kind : @bridge.V) => {
      @bridge.call(v_doc, "querySelector", [
        @bridge.value("[data-column-resize=\"" + @bridge.text(v_kind) + "\"]"),
      ])
    })
    let v_pointer : @bridge.V = @bridge.value((
      v_target : @bridge.V,
      v_type : @bridge.V,
      v_x : @bridge.V,
    ) => {
      let v_event : @bridge.V = @bridge.construct(
        @bridge.get(v_window, "Event"),
        [
          v_type,
          @bridge.object([
            ("bubbles", @bridge.value(true)),
            ("cancelable", @bridge.value(true)),
          ]),
        ],
      )
      @bridge.call(@bridge.global("Object"), "assign", [
        v_event,
        @bridge.object([
          ("pointerId", @bridge.value(1)),
          ("button", @bridge.value(0)),
          ("clientX", v_x),
        ]),
      ])
      |> ignore
      @bridge.call(v_target, "dispatchEvent", [v_event]) |> ignore
      @bridge.missing
    })
    v_key.val = @bridge.value((
      v_target : @bridge.V,
      v_value : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_shift_key : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(false)
      })
      @bridge.call(v_target, "dispatchEvent", [
        @bridge.construct(@bridge.get(v_window, "KeyboardEvent"), [
          @bridge.value("keydown"),
          @bridge.object([
            ("key", v_value),
            ("shiftKey", v_shift_key),
            ("bubbles", @bridge.value(true)),
            ("cancelable", @bridge.value(true)),
          ]),
        ]),
      ])
    })
    return {
      let object_2282 = @bridge.object([])
      @bridge.put(object_2282, "dom", v_dom) |> ignore
      @bridge.put(object_2282, "doc", v_doc) |> ignore
      @bridge.put(object_2282, "window", v_window) |> ignore
      @bridge.put(object_2282, "shell", v_shell) |> ignore
      @bridge.put(object_2282, "surface", v_surface) |> ignore
      @bridge.put(object_2282, "controller", v_controller) |> ignore
      @bridge.put(object_2282, "handle", v_handle) |> ignore
      @bridge.put(object_2282, "pointer", v_pointer) |> ignore
      @bridge.put(object_2282, "key", v_key.val) |> ignore
      @bridge.put(
        object_2282,
        "flush",
        @bridge.value(() => {
          let v_callback : @bridge.V = v_frame
          ({
            v_frame = @bridge.null_value
            v_frame
          })
          |> ignore
          @bridge.invoke_if(v_callback, []) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_2282,
        "resize",
        @bridge.value((v_value : @bridge.V) => {
          ({
            v_width = v_value
            v_width
          })
          |> ignore
          @bridge.call(v_controller, "refresh", []) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_2282,
        @bridge.value("writes"),
        @bridge.object([
          ("get", @bridge.value(() => { return v_writes })),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_2282,
        @bridge.value("disconnected"),
        @bridge.object([
          ("get", @bridge.value(() => { return v_disconnected })),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      object_2282
    }
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "column bounds leave both working panels readable and adapt to available space",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "columnSizes"), [
          @bridge.value(1280),
        ]),
        @bridge.object([
          ("navigation", @bridge.value(240)),
          ("navMax", @bridge.value(420)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "columnSizes"), [
            @bridge.value(1100),
            @bridge.value(999),
          ]),
          "navigation",
        ),
        @bridge.value(420),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "columnSizes"), [
            @bridge.value(700),
            @bridge.value(999),
          ]),
          "navigation",
        ),
        @bridge.value(180),
      ])
      |> ignore
      for
        item_2848 in @bridge.entries(
          @bridge.list([
            @bridge.value(800),
            @bridge.value(900),
            @bridge.value(1040),
            @bridge.value(1400),
          ]),
        ) {
        let v_width : @bridge.V = item_2848
        for
          item_2898 in @bridge.entries(
            @bridge.list([
              @bridge.value(0.01),
              @bridge.value(0.49),
              @bridge.value(0.99),
            ]),
          ) {
          let v_fraction : @bridge.V = item_2898
          let v_chat : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "chatColumn"),
            [v_width, v_fraction],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(@bridge.compare(v_chat, @bridge.value(360), ">=")),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(
                @bridge.value(@bridge.number(v_width) - @bridge.number(v_chat)),
                @bridge.value(360),
                ">=",
              ),
            ),
          ])
          |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "dragging coalesces frames, persists only on release, and preserves the draft",
    ),
    @bridge.value(() => {
      let v_h : @bridge.V = @bridge.invoke(v_fixture.val, [])
      {
        let outcome = @bridge.attempt(() => {
          let v_input : @bridge.V = @bridge.call(
            @bridge.get(v_h, "doc"),
            "querySelector",
            [@bridge.value("textarea")],
          )
          let v_navigation : @bridge.V = @bridge.call(v_h, "handle", [
            @bridge.value("navigation"),
          ])
          @bridge.call(v_input, "setSelectionRange", [
            @bridge.value(2),
            @bridge.value(6),
          ])
          |> ignore
          @bridge.call(v_h, "pointer", [
            v_navigation,
            @bridge.value("pointerdown"),
            @bridge.value(240),
          ])
          |> ignore
          @bridge.call(v_h, "pointer", [
            v_navigation,
            @bridge.value("pointermove"),
            @bridge.value(270),
          ])
          |> ignore
          @bridge.call(v_h, "pointer", [
            v_navigation,
            @bridge.value("pointermove"),
            @bridge.value(300),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(
              @bridge.get(@bridge.get(v_h, "shell"), "style"),
              "getPropertyValue",
              [@bridge.value("--code-navigation-width")],
            ),
            @bridge.value("240px"),
          ])
          |> ignore
          @bridge.call(v_h, "flush", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(
              @bridge.get(@bridge.get(v_h, "shell"), "style"),
              "getPropertyValue",
              [@bridge.value("--code-navigation-width")],
            ),
            @bridge.value("300px"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(
              @bridge.get(@bridge.get(v_h, "window"), "localStorage"),
              "getItem",
              [@bridge.value("moondesk.code-columns")],
            ),
            @bridge.null_value,
          ])
          |> ignore
          @bridge.call(v_h, "pointer", [
            v_navigation,
            @bridge.value("pointerup"),
            @bridge.value(300),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(@bridge.global("JSON"), "parse", [
                @bridge.call(
                  @bridge.get(@bridge.get(v_h, "window"), "localStorage"),
                  "getItem",
                  [@bridge.value("moondesk.code-columns")],
                ),
              ]),
              "navigation",
            ),
            @bridge.value(300),
          ])
          |> ignore
          @bridge.call(v_navigation, "click", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(@bridge.get(v_h, "doc"), "querySelector", [
                @bridge.value("details"),
              ]),
              "open",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_input, "value"),
            @bridge.value("Keep this draft"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_input, "selectionStart"),
            @bridge.value(2),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_input, "selectionEnd"),
            @bridge.value(6),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "doc"), "body"),
                "classList",
              ),
              "contains",
              [@bridge.value("is-resizing-workspace")],
            ),
            @bridge.value(false),
          ])
          |> ignore
          None
        })
        @bridge.call(@bridge.get(v_h, "controller"), "dispose", []) |> ignore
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
      "split resizing supports keyboard bounds, click-only alternatives, reset and reload",
    ),
    @bridge.value(() => {
      let v_h : @bridge.V = @bridge.invoke(v_fixture.val, [])
      {
        let outcome = @bridge.attempt(() => {
          let v_chat : @bridge.V = @bridge.call(v_h, "handle", [
            @bridge.value("chat"),
          ])
          let v_initial : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
            @bridge.call(v_chat, "getAttribute", [
              @bridge.value("aria-valuenow"),
            ]),
          ])
          @bridge.call(v_h, "key", [v_chat, @bridge.value("ArrowRight")])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.call(v_chat, "getAttribute", [
                @bridge.value("aria-valuenow"),
              ]),
            ]),
            @bridge.add(v_initial, @bridge.value(16)),
          ])
          |> ignore
          @bridge.call(v_h, "key", [v_chat, @bridge.value("Home")]) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_chat, "getAttribute", [
              @bridge.value("aria-valuenow"),
            ]),
            @bridge.value("360"),
          ])
          |> ignore
          @bridge.call(v_h, "key", [v_chat, @bridge.value("End")]) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_chat, "getAttribute", [
              @bridge.value("aria-valuenow"),
            ]),
            @bridge.value("680"),
          ])
          |> ignore
          @bridge.call(v_h, "pointer", [
            v_chat,
            @bridge.value("pointerdown"),
            @bridge.value(680),
          ])
          |> ignore
          @bridge.call(v_h, "pointer", [
            v_chat,
            @bridge.value("pointermove"),
            @bridge.value(600),
          ])
          |> ignore
          @bridge.call(v_h, "flush", []) |> ignore
          @bridge.call(v_h, "pointer", [
            v_chat,
            @bridge.value("pointerup"),
            @bridge.value(600),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_chat, "getAttribute", [
              @bridge.value("aria-valuenow"),
            ]),
            @bridge.value("600"),
          ])
          |> ignore
          let v_stored : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "parse",
            [
              @bridge.call(
                @bridge.get(@bridge.get(v_h, "window"), "localStorage"),
                "getItem",
                [@bridge.value("moondesk.code-columns")],
              ),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.invoke(@bridge.get(bindings, "chatColumn"), [
              @bridge.value(1040),
              @bridge.get(v_stored, "fraction"),
            ]),
            @bridge.value(600),
          ])
          |> ignore
          @bridge.call(v_chat, "click", []) |> ignore
          @bridge.call(v_chat, "click", []) |> ignore
          let v_menu : @bridge.V = @bridge.get(
            @bridge.call(@bridge.get(v_h, "doc"), "querySelectorAll", [
              @bridge.value("details"),
            ]),
            @bridge.text(@bridge.value(1)),
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_menu, "open"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(
            @bridge.call(v_menu, "querySelector", [@bridge.value("button")]),
            "click",
            [],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_chat, "getAttribute", [
              @bridge.value("aria-valuenow"),
            ]),
            @bridge.value("568"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_menu, "open"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(v_chat, "click", []) |> ignore
          @bridge.call(
            @bridge.get(
              @bridge.call(v_menu, "querySelectorAll", [@bridge.value("button")]),
              @bridge.text(@bridge.value(2)),
            ),
            "click",
            [],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_chat, "getAttribute", [
              @bridge.value("aria-valuenow"),
            ]),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.invoke(@bridge.get(bindings, "chatColumn"), [
                @bridge.value(1040),
              ]),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_h, "controller"), "dispose", []) |> ignore
          let v_reloaded : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "createWorkbenchResizing"),
            [@bridge.get(v_h, "surface")],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(
              @bridge.call(v_h, "handle", [@bridge.value("chat")]),
              "getAttribute",
              [@bridge.value("aria-valuenow")],
            ),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.invoke(@bridge.get(bindings, "chatColumn"), [
                @bridge.value(1040),
              ]),
            ]),
          ])
          |> ignore
          @bridge.call(v_reloaded, "dispose", []) |> ignore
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
      "narrow containers switch panes, reopening space restores split, and cancelled drags roll back",
    ),
    @bridge.value(() => {
      let v_h : @bridge.V = @bridge.invoke(v_fixture.val, [])
      {
        let outcome = @bridge.attempt(() => {
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "surface"), "dataset"),
              "columnLayout",
            ),
            @bridge.value("split"),
          ])
          |> ignore
          @bridge.call(v_h, "resize", [@bridge.value(1000)]) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "surface"), "dataset"),
              "columnLayout",
            ),
            @bridge.value("single"),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_h, "shell"), "dataset"),
            "navigation",
            @bridge.value("closed"),
          )
          |> ignore
          @bridge.call(@bridge.get(v_h, "controller"), "refresh", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "surface"), "dataset"),
              "columnLayout",
            ),
            @bridge.value("split"),
          ])
          |> ignore
          let v_chat : @bridge.V = @bridge.call(v_h, "handle", [
            @bridge.value("chat"),
          ])
          let v_initial : @bridge.V = @bridge.call(v_chat, "getAttribute", [
            @bridge.value("aria-valuenow"),
          ])
          @bridge.call(v_h, "pointer", [
            v_chat,
            @bridge.value("pointerdown"),
            @bridge.value(500),
          ])
          |> ignore
          @bridge.call(v_h, "pointer", [
            v_chat,
            @bridge.value("pointermove"),
            @bridge.value(400),
          ])
          |> ignore
          @bridge.call(v_h, "flush", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
            @bridge.call(v_chat, "getAttribute", [
              @bridge.value("aria-valuenow"),
            ]),
            v_initial,
          ])
          |> ignore
          @bridge.call(v_h, "key", [v_chat, @bridge.value("Escape")]) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_chat, "getAttribute", [
              @bridge.value("aria-valuenow"),
            ]),
            v_initial,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(
              @bridge.get(@bridge.get(v_h, "window"), "localStorage"),
              "getItem",
              [@bridge.value("moondesk.code-columns")],
            ),
            @bridge.null_value,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_chat, "parentNode"),
            @bridge.get(@bridge.get(v_h, "doc"), "body"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(@bridge.get(v_h, "shell"), "querySelectorAll", [
                @bridge.value("[role=\"separator\"]"),
              ]),
              "length",
            ),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_h, "controller"), "dispose", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_h, "disconnected"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(@bridge.get(v_h, "doc"), "querySelectorAll", [
                @bridge.value(
                  ".workspace-column-resizer, .code-column-resize-menu",
                ),
              ]),
              "length",
            ),
            @bridge.value(0),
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
  @bridge.object([])
}
