///|
/// ui/rabbita-desk/source-editor-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "MoonBit navigation accepts only distinct, confined typed locations",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "semanticLocations"), [
          @bridge.object([
            (
              "locations",
              @bridge.list([
                @bridge.object([
                  ("path", @bridge.value("pkg/main.mbt")),
                  ("line", @bridge.value(3)),
                  ("column", @bridge.value(5)),
                ]),
                @bridge.null_value,
                @bridge.object([
                  ("path", @bridge.value("pkg/main.mbt")),
                  ("line", @bridge.value(3)),
                  ("column", @bridge.value(5)),
                ]),
                @bridge.object([
                  ("path", @bridge.value("../outside.mbt")),
                  ("line", @bridge.value(1)),
                  ("column", @bridge.value(1)),
                ]),
                @bridge.object([
                  ("path", @bridge.value("/outside.mbt")),
                  ("line", @bridge.value(1)),
                  ("column", @bridge.value(1)),
                ]),
                @bridge.object([
                  ("path", @bridge.value("pkg/main.mbt")),
                  ("line", @bridge.value(0)),
                  ("column", @bridge.value(1)),
                ]),
              ]),
            ),
          ]),
        ]),
        @bridge.list([
          @bridge.object([
            ("path", @bridge.value("pkg/main.mbt")),
            ("line", @bridge.value(3)),
            ("column", @bridge.value(5)),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "semanticLocations"), [
          @bridge.object([("locations", @bridge.null_value)]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "semanticLocations"), [
          @bridge.null_value,
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
