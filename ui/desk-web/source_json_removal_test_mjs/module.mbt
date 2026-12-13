///|
/// ui/rabbita-desk/source-json-removal.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "first middle last and only children keep surviving tokens exact",
    ),
    @bridge.value(() => {
      for
        item_231 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value(" [1e+02, -0, 9007199254740993123] \n"),
              @bridge.list([
                @bridge.value("/0"),
                @bridge.value("/1"),
                @bridge.value("/2"),
              ]),
              @bridge.list([
                @bridge.value(" [-0, 9007199254740993123] \n"),
                @bridge.value(" [1e+02, 9007199254740993123] \n"),
                @bridge.value(" [1e+02, -0] \n"),
              ]),
            ]),
            @bridge.list([
              @bridge.value("{ \"a\": 1, \"b\": 2, \"c\": 3 }"),
              @bridge.list([
                @bridge.value("/a"),
                @bridge.value("/b"),
                @bridge.value("/c"),
              ]),
              @bridge.list([
                @bridge.value("{ \"b\": 2, \"c\": 3 }"),
                @bridge.value("{ \"a\": 1, \"c\": 3 }"),
                @bridge.value("{ \"a\": 1, \"b\": 2 }"),
              ]),
            ]),
            @bridge.list([
              @bridge.value("{ \"a/b~\": [ 1 ] }"),
              @bridge.list([
                @bridge.value("/a~1b~0/0"),
                @bridge.value("/a~1b~0"),
              ]),
              @bridge.list([
                @bridge.value("{ \"a/b~\": [  ] }"),
                @bridge.value("{  }"),
              ]),
            ]),
            @bridge.list([
              @bridge.value("{\"\":true}"),
              @bridge.list([@bridge.value("/")]),
              @bridge.list([@bridge.value("{}")]),
            ]),
          ]),
        ) {
        let group_242 : @bridge.V = item_231
        let v_text : @bridge.V = @bridge.get(group_242, "0")
        let v_pointers : @bridge.V = @bridge.get(group_242, "1")
        let v_expected : @bridge.V = @bridge.get(group_242, "2")
        let mut v_i : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_i, @bridge.get(v_pointers, "length"), "<"),
                ),
              ) {
          let v_plan : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "prepareJsonRemoval"),
            [v_text, @bridge.get(v_pointers, @bridge.text(v_i))],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_plan, "output"),
            @bridge.get(v_expected, @bridge.text(v_i)),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.invoke(@bridge.get(bindings, "applyJsonRemoval"), [
              v_plan,
              v_text,
              @bridge.get(v_pointers, @bridge.text(v_i)),
            ]),
            @bridge.get(v_expected, @bridge.text(v_i)),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_plan, "output"),
            @bridge.add(
              @bridge.call(v_text, "slice", [
                @bridge.value(0),
                @bridge.get(v_plan, "start"),
              ]),
              @bridge.call(v_text, "slice", [@bridge.get(v_plan, "end")]),
            ),
          ])
          |> ignore
          ({
            let prior = v_i
            ({
              v_i = @bridge.add(v_i, @bridge.value(1))
              v_i
            })
            |> ignore
            prior
          })
          |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("root, missing, ambiguous and stale targets cannot apply"),
    @bridge.value(() => {
      for
        item_1021 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("[]"), @bridge.value("")]),
            @bridge.list([@bridge.value("[0]"), @bridge.value("/2")]),
            @bridge.list([
              @bridge.value("{\"a\":1,\"a\":2}"),
              @bridge.value("/a"),
            ]),
            @bridge.list([@bridge.value("[0]"), @bridge.value("/00")]),
          ]),
        ) {
        let group_1032 : @bridge.V = item_1021
        let v_text : @bridge.V = @bridge.get(group_1032, "0")
        let v_pointer : @bridge.V = @bridge.get(group_1032, "1")
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "prepareJsonRemoval"), [
              v_text, v_pointer,
            ])
          }),
        ])
        |> ignore
      }
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonRemoval"),
        [@bridge.value("[1,2]"), @bridge.value("/0")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "applyJsonRemoval"), [
            v_plan,
            @bridge.value("[2,1]"),
            @bridge.value("/0"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("changed"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "applyJsonRemoval"), [
            v_plan,
            @bridge.value("[1,2]"),
            @bridge.value("/1"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("changed"),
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
