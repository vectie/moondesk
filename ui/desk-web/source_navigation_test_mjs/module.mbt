///|
/// ui/rabbita-desk/source-navigation.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "line/column parser supports LF, CRLF, EOF and Unicode without split surrogates",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseSourceLocation"), [
          @bridge.value(" 2:4 "),
          @bridge.value("one\r\n猫😀x"),
        ]),
        @bridge.object([
          ("line", @bridge.value(2)),
          ("column", @bridge.value(4)),
          ("offset", @bridge.value(8)),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "invalid, overlong, out-of-range and split locations do not become navigation",
    ),
    @bridge.value(() => {
      for
        item_442 in @bridge.entries(
          @bridge.list([
            @bridge.value("0"),
            @bridge.value("-1"),
            @bridge.value("1:0"),
            @bridge.value("1.5"),
            @bridge.value("2:3"),
            @bridge.value("3"),
            @bridge.value("2:6"),
            @bridge.value("9007199254740992"),
            @bridge.value("1:2:3"),
          ]),
        ) {
        let v_value : @bridge.V = item_442
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "parseSourceLocation"), [
              v_value,
              @bridge.value("one\r\n猫😀x"),
            ])
          }),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "parseSourceLocation"), [
            @bridge.value("2:5"),
            @bridge.value("one\r\n猫😀x"),
          ]),
          "offset",
        ),
        @bridge.value(9),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "parseSourceLocation"), [
            @bridge.value("2"),
            @bridge.value("x\n"),
          ]),
          "offset",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "history commits only completed navigation, branches, bounds, and isolates workspaces",
    ),
    @bridge.value(() => {
      let v_n : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "SourceNavigation"),
        [@bridge.value(2)],
      )
      @bridge.call(v_n, "context", [@bridge.value("book")]) |> ignore
      let v_a : @bridge.V = @bridge.object([
        ("path", @bridge.value("a")),
        ("start", @bridge.value(1)),
      ])
      let v_b : @bridge.V = @bridge.object([
        ("path", @bridge.value("b")),
        ("start", @bridge.value(2)),
      ])
      let v_c : @bridge.V = @bridge.object([
        ("path", @bridge.value("c")),
        ("start", @bridge.value(3)),
      ])
      @bridge.call(v_n, "begin", [v_a, v_b]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_n, "arrive", [@bridge.value("loading")]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_n, "back"), "length"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_n, "arrive", [@bridge.value("b")]),
        v_b,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_n, "back"),
        @bridge.list([v_a]),
      ])
      |> ignore
      @bridge.call(v_n, "begin", [v_b, v_a, @bridge.value("back")]) |> ignore
      @bridge.call(v_n, "arrive", [@bridge.value("a")]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_n, "forward"),
        @bridge.list([v_b]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_n, "back"),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(v_n, "begin", [v_a, v_b, @bridge.value("forward")]) |> ignore
      @bridge.call(v_n, "arrive", [@bridge.value("b")]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_n, "back"),
        @bridge.list([v_a]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_n, "forward"),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(v_n, "begin", [v_b, v_c]) |> ignore
      @bridge.call(v_n, "cancel", []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_n, "arrive", [@bridge.value("c")]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_n, "back"),
        @bridge.list([v_a]),
      ])
      |> ignore
      @bridge.call(v_n, "begin", [v_b, v_c]) |> ignore
      @bridge.call(v_n, "arrive", [@bridge.value("c")]) |> ignore
      @bridge.call(v_n, "begin", [v_c, v_a]) |> ignore
      @bridge.call(v_n, "arrive", [@bridge.value("a")]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_n, "back"),
        @bridge.list([v_b, v_c]),
      ])
      |> ignore
      @bridge.call(v_n, "context", [@bridge.value("other")]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_n, "back"),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_n, "forward"),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_n, "pending"),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
