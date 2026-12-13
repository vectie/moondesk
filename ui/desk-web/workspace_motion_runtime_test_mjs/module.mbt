///|
/// ui/rabbita-desk/workspace-motion-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "embedded detection identifies standalone vs cross-origin iframe hosts safely",
    ),
    @bridge.value(() => {
      let v_standalone : @bridge.V = @bridge.object([])
      @bridge.put(v_standalone, "self", v_standalone) |> ignore
      @bridge.put(v_standalone, "top", v_standalone) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "isEmbeddedInHost"), [v_standalone]),
        @bridge.value(false),
      ])
      |> ignore
      let v_embedded : @bridge.V = @bridge.object([
        ("self", @bridge.object([])),
        ("top", @bridge.object([])),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "isEmbeddedInHost"), [v_embedded]),
        @bridge.value(true),
      ])
      |> ignore
      let v_cross_origin : @bridge.V = {
        let object_553 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          object_553,
          @bridge.value("self"),
          @bridge.object([
            ("get", @bridge.value(() => { return @bridge.object([]) })),
            ("configurable", @bridge.value(true)),
            ("enumerable", @bridge.value(true)),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          object_553,
          @bridge.value("top"),
          @bridge.object([
            (
              "get",
              @bridge.value(() => {
                return @bridge.throw_error(
                  @bridge.construct(@bridge.global("Error"), [
                    @bridge.value("SecurityError"),
                  ]),
                )
              }),
            ),
            ("configurable", @bridge.value(true)),
            ("enumerable", @bridge.value(true)),
          ]),
        ])
        |> ignore
        object_553
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "isEmbeddedInHost"), [
          v_cross_origin,
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("mode indicator aligns smoothly with the active mode button"),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value(
            "\n    <header class=\"title-bar\">\n      <div class=\"workspace-mode-toggle\">\n        <button class=\"mode-button\">Desk</button>\n        <button class=\"mode-button active\">Wiki</button>\n        <button class=\"mode-button\">Code</button>\n      </div>\n    </header>\n  ",
          ),
        ],
      )
      let v_toggle : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(v_dom, "window"), "document"),
        "querySelector",
        [@bridge.value(".workspace-mode-toggle")],
      )
      let v_active : @bridge.V = @bridge.call(v_toggle, "querySelector", [
        @bridge.value(".mode-button.active"),
      ])
      @bridge.put(
        v_toggle,
        "getBoundingClientRect",
        @bridge.value(() => {
          @bridge.object([
            ("left", @bridge.value(100)),
            ("width", @bridge.value(240)),
          ])
        }),
      )
      |> ignore
      @bridge.put(
        v_active,
        "getBoundingClientRect",
        @bridge.value(() => {
          @bridge.object([
            ("left", @bridge.value(176)),
            ("width", @bridge.value(64)),
          ])
        }),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "syncModeIndicator"), [
          @bridge.get(@bridge.get(v_dom, "window"), "document"),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      let v_indicator : @bridge.V = @bridge.call(v_toggle, "querySelector", [
        @bridge.value(".md-mode-indicator"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_indicator])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_indicator, "style"), "width"),
        @bridge.value("64px"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_indicator, "style"), "transform"),
        @bridge.value("translateX(76px)"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_toggle, "dataset"), "indicatorReady"),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "moondesk-motion.css enforces reduced-motion safety and avoids smooth scrolling on editors",
    ),
    @bridge.value(() => {
      let v_css : @bridge.V = @bridge.call(
        @bridge.get(bindings, "fs"),
        "readFileSync",
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("./styles/moondesk-motion.css"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("prefers-reduced-motion:\\s*reduce"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("html\\[data-embedded=\"moonproj\"\\]"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("scroll-behavior:\\s*smooth"),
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
      "moondesk-code-clean.css floats composer status without resizing and keeps solid layers",
    ),
    @bridge.value(() => {
      let v_css : @bridge.V = @bridge.call(
        @bridge.get(bindings, "fs"),
        "readFileSync",
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("./styles/moondesk-code-clean.css"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "\\.mooncode-composer \\.mooncode-composer-status[\\s\\S]*position:\\s*absolute",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\\.code-workbench-heading[\\s\\S]*z-index:\\s*20"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("prefers-reduced-motion:\\s*reduce"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("scroll-behavior:\\s*smooth"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
