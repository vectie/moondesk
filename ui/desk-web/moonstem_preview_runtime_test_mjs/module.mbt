///|
/// ui/rabbita-desk/moonstem-preview-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "compiler diagnostics link only to project-relative source files",
    ),
    @bridge.value(() => {
      let v_log : @bridge.V = @bridge.call(
        @bridge.list([
          @bridge.value("error: ./main.tex:3: Undefined control sequence"),
          @bridge.value("error: parts/chapter.tex:12: Missing $ inserted"),
          @bridge.value("error: /tmp/private.tex:4: denied"),
          @bridge.value("error: ../outside.tex:1: denied"),
          @bridge.value("error: chapters/../outside.tex:2: denied"),
          @bridge.value("error: build cancelled"),
        ]),
        "join",
        [@bridge.value("\n")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "latexErrorLocations"), [
          v_log,
          @bridge.value("paper/main.tex"),
        ]),
        @bridge.list([
          @bridge.object([
            ("path", @bridge.value("paper/main.tex")),
            ("line", @bridge.value("3")),
            ("detail", @bridge.value("Undefined control sequence")),
          ]),
          @bridge.object([
            ("path", @bridge.value("paper/parts/chapter.tex")),
            ("line", @bridge.value("12")),
            ("detail", @bridge.value("Missing $ inserted")),
          ]),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
