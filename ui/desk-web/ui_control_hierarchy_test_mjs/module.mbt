///|
/// ui/rabbita-desk/ui-control-hierarchy.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_read : @bridge.V = @bridge.value((v_file : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
      @bridge.construct(@bridge.global("URL"), [
        v_file,
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
      @bridge.value("utf8"),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "selects and menus share the hierarchy tokens instead of surface-specific chevrons and heights",
    ),
    @bridge.value(() => {
      let v_css : @bridge.V = @bridge.invoke(v_read, [
        @bridge.value("./styles/type-hierarchy.css"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("One native select style"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "select:not\\(\\[multiple\\]\\)\\s*\\{[^}]*height: var\\(--control-height\\)",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "select:not\\(\\[multiple\\]\\)\\s*\\{[^}]*chevron-down\\.svg",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "\\.source-file-action-menu,[^}]*\\.mooncode-composer-settings-body,[^}]*\\.code-column-resize-menu\\)\\s*\\{[^}]*border-radius: var\\(--radius-popover\\)",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\\.coding-setup select \\{ appearance:"),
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
      "responsive pane geometry has one owner and Flow uses its available height",
    ),
    @bridge.value(() => {
      let v_old : @bridge.V = @bridge.invoke(v_read, [
        @bridge.value("./styles/code-workbench.css"),
      ])
      let v_layout : @bridge.V = @bridge.invoke(v_read, [
        @bridge.value("./styles/workbench-layout.css"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_old,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("grid-template-columns: minmax\\((260|220)px"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_old,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("height: 50dvh"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_layout,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("data-column-layout=\"single\""),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_layout,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("workspace-column-resizer\\[hidden\\]"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_destinations : @bridge.V = @bridge.invoke(v_read, [
        @bridge.value("./styles/destination-layout.css"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_destinations,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\\.flow-main \\{[^}]*height: 100%"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_destinations,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "flow-composer-infinite \\{[^}]*flex: 1 0 320px; height: auto",
          ),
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
