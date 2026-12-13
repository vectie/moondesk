///|
/// ui/rabbita-desk/workspace-columns-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "reusing the main DOM node across all destinations never leaks dividers, widths, or menus",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [
            @bridge.value("<div id=\"app\"><main></main></div>"),
            @bridge.object([("url", @bridge.value("http://localhost/"))]),
          ],
        )
        let group_383 : @bridge.V = v_dom
        let v_window : @bridge.V = @bridge.get(group_383, "window")
        let v_doc : @bridge.V = @bridge.get(v_window, "document")
        let v_main : @bridge.V = @bridge.checked_call(v_doc, "querySelector", [
          @bridge.value("main"),
        ])
        @bridge.put(
          v_window,
          "ResizeObserver",
          @bridge.factory(_ => {
            let instance_483 = @bridge.call(
              @bridge.global("Object"),
              "create",
              [@bridge.get(@bridge.global("Object"), "prototype")],
            )
            @bridge.put(
              instance_483,
              "observe",
              @bridge.value(() => @bridge.missing),
            )
            |> ignore
            @bridge.put(
              instance_483,
              "disconnect",
              @bridge.value(() => @bridge.missing),
            )
            |> ignore
            instance_483
          }),
        )
        |> ignore
        @bridge.put(
          v_window,
          "requestAnimationFrame",
          @bridge.value(() => @bridge.value(1)),
        )
        |> ignore
        @bridge.put(
          v_window,
          "cancelAnimationFrame",
          @bridge.value(() => @bridge.missing),
        )
        |> ignore
        @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
          v_window,
          @bridge.value("innerWidth"),
          @bridge.object([
            ("value", @bridge.value(1280)),
            ("writable", @bridge.value(true)),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
          v_main,
          @bridge.value("clientWidth"),
          @bridge.object([("value", @bridge.value(1280))]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
          v_main,
          @bridge.value("clientHeight"),
          @bridge.object([("value", @bridge.value(760))]),
        ])
        |> ignore
        let v_manager : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "installWorkspaceColumns"),
          [v_doc],
        )
        let v_change : @bridge.V = @bridge.value((
          v_class_name : @bridge.V,
          v_html : @bridge.V,
        ) => {
          @bridge.put(v_main, "className", v_class_name) |> ignore
          @bridge.put(v_main, "innerHTML", v_html) |> ignore
          for
            item_955 in @bridge.entries(
              @bridge.call(v_main, "querySelectorAll", [@bridge.value("*")]),
            ) {
            let v_el : @bridge.V = item_955
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              v_el,
              @bridge.value("clientWidth"),
              @bridge.object([
                ("value", @bridge.value(1040)),
                ("configurable", @bridge.value(true)),
              ]),
            ])
            |> ignore
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              v_el,
              @bridge.value("clientHeight"),
              @bridge.object([
                ("value", @bridge.value(760)),
                ("configurable", @bridge.value(true)),
              ]),
            ])
            |> ignore
            @bridge.put(
              v_el,
              "getBoundingClientRect",
              @bridge.value(() => {
                @bridge.object([
                  ("top", @bridge.value(44)),
                  ("left", @bridge.value(240)),
                  ("right", @bridge.value(600)),
                  ("bottom", @bridge.value(720)),
                  ("height", @bridge.value(676)),
                  ("width", @bridge.value(360)),
                ])
              }),
            )
            |> ignore
          }
          @bridge.call(v_manager, "refresh", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_main, "querySelectorAll", [
                @bridge.value("[role=\"separator\"]"),
              ]),
              "length",
            ),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_doc, "querySelectorAll", [
                @bridge.value(".workspace-column-resizer"),
              ]),
              "length",
            ),
            @bridge.get(
              @bridge.call(v_doc, "querySelectorAll", [
                @bridge.value(".code-column-resize-menu"),
              ]),
              "length",
            ),
          ])
          |> ignore
          @bridge.missing
        })
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(v_change, [
              @bridge.value("code-main"),
              @bridge.value(
                "<aside class=\"mooncode-rail\"></aside><section class=\"mooncode-center\"><div class=\"code-workbench\"><div class=\"mooncode-chat-surface\"><textarea class=\"mooncode-input\">Keep my draft</textarea></div><aside class=\"code-workbench-work\"></aside></div></section>",
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_doc, "querySelectorAll", [
                  @bridge.value(".workspace-column-resizer"),
                ]),
                "length",
              ),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_invoke(v_change, [
              @bridge.value("pack-home-main"),
              @bridge.value(
                "<section class=\"pack-home-hero\">Packs</section><section class=\"pack-home-empty\">No packs</section>",
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_doc, "querySelectorAll", [
                  @bridge.value(".workspace-column-resizer"),
                ]),
                "length",
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_main, "style"),
                "getPropertyValue",
                [@bridge.value("--code-navigation-width")],
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_main, "hasAttribute", [
                @bridge.value("data-resizable-columns"),
              ]),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_invoke(v_change, [
              @bridge.value("flow-main"),
              @bridge.value("<section class=\"flow-composer\">Canvas</section>"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_doc, "querySelectorAll", [
                  @bridge.value(".workspace-column-resizer"),
                ]),
                "length",
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_invoke(v_change, [
              @bridge.value("desk-main file-desk-main"),
              @bridge.value(
                "<aside class=\"desk-sidebar\"></aside><section class=\"desk-browser\"></section>",
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_doc, "querySelectorAll", [
                  @bridge.value(".workspace-column-resizer"),
                ]),
                "length",
              ),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_main, "style"),
                "getPropertyValue",
                [@bridge.value("--workspace-rail")],
              ),
              @bridge.value("240px"),
            ])
            |> ignore
            @bridge.put(v_window, "innerWidth", @bridge.value(375)) |> ignore
            @bridge.checked_call(v_manager, "refresh", []) |> ignore
            let v_row : @bridge.V = @bridge.checked_call(
              v_doc,
              "querySelector",
              [@bridge.value("[data-column-resize=\"desk\"]")],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_row, "getAttribute", [
                @bridge.value("aria-orientation"),
              ]),
              @bridge.value("horizontal"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_row, "getAttribute", [
                @bridge.value("aria-label"),
              ]),
              @bridge.value("Resize book list height"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_main, "style"),
                "getPropertyValue",
                [@bridge.value("--desk-sidebar-height")],
              ),
              @bridge.value("220px"),
            ])
            |> ignore
            @bridge.checked_call(v_row, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(v_window, "KeyboardEvent"),
                [
                  @bridge.value("keydown"),
                  @bridge.object([
                    ("key", @bridge.value("ArrowDown")),
                    ("cancelable", @bridge.value(true)),
                  ]),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_main, "style"),
                "getPropertyValue",
                [@bridge.value("--desk-sidebar-height")],
              ),
              @bridge.value("236px"),
            ])
            |> ignore
            @bridge.put(v_window, "innerWidth", @bridge.value(1280)) |> ignore
            @bridge.checked_call(v_manager, "refresh", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_row, "getAttribute", [
                @bridge.value("aria-orientation"),
              ]),
              @bridge.value("vertical"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_main, "style"),
                "getPropertyValue",
                [@bridge.value("--workspace-rail")],
              ),
              @bridge.value("240px"),
            ])
            |> ignore
            @bridge.checked_invoke(v_change, [
              @bridge.value("desk-main wiki-focus-main"),
              @bridge.value(
                "<section class=\"wiki-focus-workspace\"><aside class=\"wiki-chat\"></aside><section class=\"wiki-document-viewer\"></section></section>",
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.checked_call(v_doc, "querySelector", [
                  @bridge.value("[data-column-resize=\"book\"]"),
                ]),
                "getAttribute",
                [@bridge.value("aria-label")],
              ),
              @bridge.value("Resize document chat"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_main, "style"),
                "getPropertyValue",
                [@bridge.value("--workspace-rail")],
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_invoke(v_change, [
              @bridge.value("pack-home-main"),
              @bridge.value(
                "<aside class=\"pack-inspector\"><h2>Pack details</h2></aside>",
              ),
            ])
            |> ignore
            let v_handle : @bridge.V = @bridge.checked_call(
              v_doc,
              "querySelector",
              [@bridge.value("[data-column-resize=\"packs\"]")],
            )
            let v_inspector : @bridge.V = @bridge.checked_call(
              v_main,
              "querySelector",
              [@bridge.value("aside")],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_inspector, "style"),
                "getPropertyValue",
                [@bridge.value("--pack-inspector-width")],
              ),
              @bridge.value("380px"),
            ])
            |> ignore
            @bridge.checked_call(v_handle, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(v_window, "KeyboardEvent"),
                [
                  @bridge.value("keydown"),
                  @bridge.object([
                    ("key", @bridge.value("ArrowLeft")),
                    ("bubbles", @bridge.value(true)),
                    ("cancelable", @bridge.value(true)),
                  ]),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(v_inspector, "style"),
                "getPropertyValue",
                [@bridge.value("--pack-inspector-width")],
              ),
              @bridge.value("396px"),
            ])
            |> ignore
            @bridge.checked_invoke(v_change, [
              @bridge.value("flow-main"),
              @bridge.value(
                "<section class=\"flow-composer\">Canvas again</section>",
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_doc, "querySelectorAll", [
                  @bridge.value(
                    ".workspace-column-resizer, .code-column-resize-menu",
                  ),
                ]),
                "length",
              ),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_invoke(v_change, [
              @bridge.value("desk-main file-desk-main"),
              @bridge.value(
                "<aside class=\"desk-sidebar\"></aside><section class=\"desk-browser\"></section>",
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_doc, "querySelectorAll", [
                  @bridge.value(".workspace-column-resizer"),
                ]),
                "length",
              ),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.put(v_main, "className", @bridge.value("flow-main"))
            |> ignore
            @bridge.put(
              v_main,
              "innerHTML",
              @bridge.value("<section>Flow after a renderer update</section>"),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_doc, "querySelectorAll", [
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
          @bridge.checked_call(v_manager, "dispose", []) |> ignore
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
  @bridge.object([])
}
