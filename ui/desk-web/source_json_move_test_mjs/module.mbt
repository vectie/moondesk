///|
/// ui/rabbita-desk/source-json-move.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "reordering creator steps uses post-removal positions and keeps exact value lexemes",
    ),
    @bridge.value(() => {
      let v_raw : @bridge.V = @bridge.value(
        " {\"steps\":[{\"id\":9007199254740993123,\"n\":1e+02},{\"id\":-0},{\"id\":\"\\u0061\"}],\"keep\": 12.50} \r\n",
      )
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonMove"),
        [
          v_raw,
          @bridge.value("/steps/0"),
          @bridge.value("/steps"),
          @bridge.value(""),
          @bridge.value("2"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "output"),
        @bridge.value(
          " {\"steps\":[{\"id\":-0},{\"id\":\"\\u0061\"},{\"id\":9007199254740993123,\"n\":1e+02}],\"keep\": 12.50} \r\n",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "movedPointer"),
        @bridge.value("/steps/2"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "applyJsonMove"), [
          v_plan,
          v_raw,
          @bridge.value("/steps/0"),
          @bridge.value("/steps"),
          @bridge.value(""),
          @bridge.value("2"),
        ]),
        @bridge.get(v_plan, "output"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonMove"), [
            @bridge.get(v_plan, "output"),
            @bridge.value("/steps/2"),
            @bridge.value("/steps"),
            @bridge.value(""),
            @bridge.value("0"),
          ]),
          "output",
        ),
        v_raw,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "cross-container move remaps a later sibling destination without selecting another node",
    ),
    @bridge.value(() => {
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonMove"),
        [
          @bridge.value("[1e+02,{\"tasks\":[-0]}]"),
          @bridge.value("/0"),
          @bridge.value("/1/tasks"),
          @bridge.value(""),
          @bridge.value("1"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "output"),
        @bridge.value("[{\"tasks\":[-0,1e+02]}]"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "targetPointer"),
        @bridge.value("/0/tasks"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "movedPointer"),
        @bridge.value("/0/tasks/1"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "moves into ancestors, earlier containers, empty objects and escaped keys preserve values",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonMove"), [
            @bridge.value("{\"nest\":{\"a\":1},\"keep\":2}"),
            @bridge.value("/nest/a"),
            @bridge.value(""),
            @bridge.value("a/b~"),
            @bridge.value("1"),
          ]),
          "output",
        ),
        @bridge.value("{\"nest\":{},\"a/b~\": 1,\"keep\":2}"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonMove"), [
            @bridge.value("{\"target\":[],\"a/b~\":{\"\":true}}"),
            @bridge.value("/a~1b~0/"),
            @bridge.value("/target"),
            @bridge.value(""),
            @bridge.value("0"),
          ]),
          "output",
        ),
        @bridge.value("{\"target\":[true],\"a/b~\":{}}"),
      ])
      |> ignore
      let v_empty_key : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonMove"),
        [
          @bridge.value("{\"source\":[-0],\"target\":{}}"),
          @bridge.value("/source/0"),
          @bridge.value("/target"),
          @bridge.value(""),
          @bridge.value("0"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_empty_key, "output"),
        @bridge.value("{\"source\":[],\"target\":{\"\": -0}}"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_empty_key, "movedPointer"),
        @bridge.value("/target/"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonMove"), [
            @bridge.value("{\"one\":{\"__proto__\":1},\"two\":{}}"),
            @bridge.value("/one/__proto__"),
            @bridge.value("/two"),
            @bridge.value("__proto__"),
            @bridge.value("0"),
          ]),
          "output",
        ),
        @bridge.value("{\"one\":{},\"two\":{\"__proto__\": 1}}"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "invalid destinations, collisions, duplicate keys and out-of-range positions fail without edits",
    ),
    @bridge.value(() => {
      for
        item_1964 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("[0]"),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("[0]"),
              @bridge.value("/0"),
              @bridge.value("/0"),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("{\"a\":{\"b\":[]}}"),
              @bridge.value("/a"),
              @bridge.value("/a/b"),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("{\"a\":1,\"b\":2}"),
              @bridge.value("/a"),
              @bridge.value("/b"),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("{\"a\":1,\"b\":2}"),
              @bridge.value("/a"),
              @bridge.value(""),
              @bridge.value("b"),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("{\"a\":1,\"a\":2}"),
              @bridge.value("/a"),
              @bridge.value(""),
              @bridge.value("new"),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("[0,1]"),
              @bridge.value("/0"),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value("2"),
            ]),
            @bridge.list([
              @bridge.value("[0,1]"),
              @bridge.value("/0"),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value("01"),
            ]),
            @bridge.list([
              @bridge.value("[0]"),
              @bridge.value("/00"),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("[0]"),
              @bridge.value("/0"),
              @bridge.value("/missing"),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("[0,1]"),
              @bridge.value("/0"),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
          ]),
        ) {
        let v_args : @bridge.V = item_1964
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(
              @bridge.get(bindings, "prepareJsonMove"),
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_args]),
              ]),
            )
          }),
          @bridge.call(@bridge.global("JSON"), "stringify", [v_args]),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "every changed preview binding is checked again before applying",
    ),
    @bridge.value(() => {
      let v_args : @bridge.V = @bridge.list([
        @bridge.value("[0,1]"),
        @bridge.value("/0"),
        @bridge.value(""),
        @bridge.value(""),
        @bridge.value("1"),
      ])
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonMove"),
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_index, @bridge.get(v_args, "length"), "<"),
                ),
              ) {
          let v_changed : @bridge.V = @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_args]),
            ]),
          )
          @bridge.put(
            v_changed,
            @bridge.text(v_index),
            @bridge.add(
              @bridge.get(v_changed, @bridge.text(v_index)),
              @bridge.value(" "),
            ),
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "throws", [
            @bridge.value(() => {
              @bridge.invoke(
                @bridge.get(bindings, "applyJsonMove"),
                @bridge.spread([
                  @bridge.list([v_plan]),
                  @bridge.call(@bridge.global("Array"), "from", [v_changed]),
                ]),
              )
            }),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("changed"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          ({
            let prior = v_index
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
            prior
          })
          |> ignore
        }
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(
            @bridge.get(bindings, "applyJsonMove"),
            @bridge.spread([
              @bridge.list([@bridge.null_value]),
              @bridge.call(@bridge.global("Array"), "from", [v_args]),
            ]),
          )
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
