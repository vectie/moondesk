///|
/// ui/rabbita-desk/office-editor-layout.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "long Office item lists scroll without pushing editing controls below the document",
    ),
    @bridge.value(() => {
      let v_css : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("./styles/mooncode.css"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "\\.office-editor-nav \\{[^}]*max-height: min\\(28vh, 240px\\);[^}]*overflow: auto;",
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
