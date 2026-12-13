///|
/// ui/rabbita-desk/source-json-insertion.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "insertion first, middle and last preserves every existing byte and exact new tokens",
    ),
    @bridge.value(() => {
      for
        item_258 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value(" [1e+02, 9007199254740993123] \n"),
              @bridge.value(""),
              @bridge.list([
                @bridge.value(" [-0,1e+02, 9007199254740993123] \n"),
                @bridge.value(" [1e+02, -0,9007199254740993123] \n"),
                @bridge.value(" [1e+02, 9007199254740993123,-0] \n"),
              ]),
            ]),
            @bridge.list([
              @bridge.value("{\"a\":1e+02, \"b\":9007199254740993123}"),
              @bridge.value("c"),
              @bridge.list([
                @bridge.value(
                  "{\"c\": -0,\"a\":1e+02, \"b\":9007199254740993123}",
                ),
                @bridge.value(
                  "{\"a\":1e+02, \"c\": -0,\"b\":9007199254740993123}",
                ),
                @bridge.value(
                  "{\"a\":1e+02, \"b\":9007199254740993123,\"c\": -0}",
                ),
              ]),
            ]),
          ]),
        ) {
        let group_269 : @bridge.V = item_258
        let v_text : @bridge.V = @bridge.get(group_269, "0")
        let v_key : @bridge.V = @bridge.get(group_269, "1")
        let v_expected : @bridge.V = @bridge.get(group_269, "2")
        let mut v_i : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<")),
              ) {
          let v_plan : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "prepareJsonInsertion"),
            [
              v_text,
              @bridge.value(""),
              v_key,
              @bridge.invoke(@bridge.global("String"), [v_i]),
              @bridge.value(" -0 "),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_plan, "output"),
            @bridge.get(v_expected, @bridge.text(v_i)),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.add(
              @bridge.call(@bridge.get(v_plan, "output"), "slice", [
                @bridge.value(0),
                @bridge.get(v_plan, "start"),
              ]),
              @bridge.call(@bridge.get(v_plan, "output"), "slice", [
                @bridge.add(
                  @bridge.get(v_plan, "start"),
                  @bridge.get(@bridge.get(v_plan, "insertion"), "length"),
                ),
              ]),
            ),
            v_text,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.invoke(@bridge.get(bindings, "applyJsonInsertion"), [
              v_plan,
              v_text,
              @bridge.value(""),
              v_key,
              @bridge.invoke(@bridge.global("String"), [v_i]),
              @bridge.value(" -0 "),
            ]),
            @bridge.get(v_expected, @bridge.text(v_i)),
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
    @bridge.value(
      "empty containers, escaped keys and duplicate keys have explicit behavior",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonInsertion"), [
            @bridge.value("{ \"a/b~\": [ ] }"),
            @bridge.value("/a~1b~0"),
            @bridge.value(""),
            @bridge.value("0"),
            @bridge.value("1.00"),
          ]),
          "output",
        ),
        @bridge.value("{ \"a/b~\": [1.00 ] }"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonInsertion"), [
            @bridge.value("{}"),
            @bridge.value(""),
            @bridge.value("\"/\\~"),
            @bridge.value("0"),
            @bridge.value("true"),
          ]),
          "output",
        ),
        @bridge.value("{\"\\\"/\\\\~\": true}"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonInsertion"), [
            @bridge.value("{ }"),
            @bridge.value(""),
            @bridge.value(""),
            @bridge.value("0"),
            @bridge.value("null"),
          ]),
          "output",
        ),
        @bridge.value("{\"\": null }"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareJsonInsertion"), [
            @bridge.value("{\"\\u0061\":1}"),
            @bridge.value(""),
            @bridge.value("a"),
            @bridge.value("1"),
            @bridge.value("2"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("decoded key"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareJsonInsertion"), [
            @bridge.value("{\"a\":{},\"a\":{}}"),
            @bridge.value("/a"),
            @bridge.value("b"),
            @bridge.value("0"),
            @bridge.value("2"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("ambiguous"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonInsertion"), [
            @bridge.value("{\"a\":1,\"a\":2}"),
            @bridge.value(""),
            @bridge.value("b"),
            @bridge.value("2"),
            @bridge.value("3"),
          ]),
          "output",
        ),
        @bridge.value("{\"a\":1,\"a\":2,\"b\": 3}"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("invalid inputs and stale plans cannot mutate the draft"),
    @bridge.value(() => {
      for
        item_1802 in @bridge.entries(
          @bridge.list([
            @bridge.value("-1"),
            @bridge.value("01"),
            @bridge.value("2"),
            @bridge.value("1.5"),
            @bridge.value(""),
            @bridge.value("Infinity"),
          ]),
        ) {
        let v_position : @bridge.V = item_1802
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "prepareJsonInsertion"), [
              @bridge.value("[1]"),
              @bridge.value(""),
              @bridge.value(""),
              v_position,
              @bridge.value("2"),
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Position"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareJsonInsertion"), [
            @bridge.value("0"),
            @bridge.value(""),
            @bridge.value(""),
            @bridge.value("0"),
            @bridge.value("2"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("object or array"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareJsonInsertion"), [
            @bridge.value("[]"),
            @bridge.value(""),
            @bridge.value(""),
            @bridge.value("0"),
            @bridge.value("2,"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("strict JSON"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonInsertion"),
        [
          @bridge.value("[]"),
          @bridge.value(""),
          @bridge.value(""),
          @bridge.value("0"),
          @bridge.value("2"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "applyJsonInsertion"), [
            v_plan,
            @bridge.value("[1]"),
            @bridge.value(""),
            @bridge.value(""),
            @bridge.value("0"),
            @bridge.value("2"),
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
          @bridge.invoke(@bridge.get(bindings, "applyJsonInsertion"), [
            v_plan,
            @bridge.value("[]"),
            @bridge.value(""),
            @bridge.value(""),
            @bridge.value("0"),
            @bridge.value("3"),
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
          @bridge.invoke(@bridge.get(bindings, "applyJsonInsertion"), [
            v_plan,
            @bridge.value("[]"),
            @bridge.value(""),
            @bridge.value("x"),
            @bridge.value("0"),
            @bridge.value("2"),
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
          @bridge.invoke(@bridge.get(bindings, "prepareJsonInsertion"), [
            @bridge.value("[]"),
            @bridge.value(""),
            @bridge.value(""),
            @bridge.value("0"),
            @bridge.add(
              @bridge.add(
                @bridge.value("\""),
                @bridge.call(@bridge.value("x"), "repeat", [
                  @bridge.value(119998),
                ]),
              ),
              @bridge.value("\""),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Result cannot"),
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
