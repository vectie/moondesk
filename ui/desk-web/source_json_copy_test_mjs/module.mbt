///|
/// ui/rabbita-desk/source-json-copy.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_raw_at : @bridge.V = @bridge.value((
    v_text : @bridge.V,
    v_pointer : @bridge.V,
  ) => {
    let v_node : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resolveJsonPointer"),
      [
        @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [v_text]),
        v_pointer,
      ],
    )
    return @bridge.call(v_text, "slice", [
      @bridge.get(v_node, "start"),
      @bridge.get(v_node, "end"),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "copies complete exact subtrees without number, escape, duplicate-key or whitespace normalization",
    ),
    @bridge.value(() => {
      let v_raw : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.value(
            "{ \"id\":900719925474099312345,\"n\":-0,\"n\":1e+02,\"s\":\"\\u0061\",\"many\":[",
          ),
          @bridge.call(@bridge.value("1,"), "repeat", [@bridge.value(3000)]),
        ),
        @bridge.value("2] }"),
      )
      let v_text : @bridge.V = @bridge.add(
        @bridge.add(@bridge.value(" \r\n{\"source\":"), v_raw),
        @bridge.value(",\"dest\":[]}\t"),
      )
      let v_args : @bridge.V = @bridge.list([
        v_text,
        @bridge.value("/source"),
        @bridge.value("/dest"),
        @bridge.value(""),
        @bridge.value("0"),
      ])
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonCopy"),
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "output"),
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.add(@bridge.value(" \r\n{\"source\":"), v_raw),
              @bridge.value(",\"dest\":["),
            ),
            v_raw,
          ),
          @bridge.value("]}\t"),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [
          @bridge.get(v_plan, "output"),
          @bridge.value("/source"),
        ]),
        v_raw,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [
          @bridge.get(v_plan, "output"),
          @bridge.value("/dest/0"),
        ]),
        v_raw,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(
          @bridge.get(bindings, "applyJsonCopy"),
          @bridge.spread([
            @bridge.list([v_plan]),
            @bridge.call(@bridge.global("Array"), "from", [v_args]),
          ]),
        ),
        @bridge.get(v_plan, "output"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(@bridge.global("Object"), "isFrozen", [v_plan]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "same-array first, middle, last insertion uses original source before index shifts",
    ),
    @bridge.value(() => {
      for
        item_1115 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("0"), @bridge.value("[2.00,1, 2.00,3]")]),
            @bridge.list([@bridge.value("1"), @bridge.value("[1, 2.00,2.00,3]")]),
            @bridge.list([@bridge.value("3"), @bridge.value("[1, 2.00,3,2.00]")]),
          ]),
        ) {
        let group_1126 : @bridge.V = item_1115
        let v_position : @bridge.V = @bridge.get(group_1126, "0")
        let v_expected : @bridge.V = @bridge.get(group_1126, "1")
        let v_plan : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "prepareJsonCopy"),
          [
            @bridge.value("[1, 2.00,3]"),
            @bridge.value("/1"),
            @bridge.value(""),
            @bridge.value(""),
            v_position,
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_plan, "output"),
          v_expected,
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(v_raw_at, [
            @bridge.get(v_plan, "output"),
            @bridge.get(v_plan, "copiedPointer"),
          ]),
          @bridge.value("2.00"),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "object copies support escaped and empty keys and preserve existing members",
    ),
    @bridge.value(() => {
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonCopy"),
        [
          @bridge.value("{\"a/b~\":true,\"dst\":{}}"),
          @bridge.value("/a~1b~0"),
          @bridge.value("/dst"),
          @bridge.value(""),
          @bridge.value("0"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "output"),
        @bridge.value("{\"a/b~\":true,\"dst\":{\"\": true}}"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "copiedPointer"),
        @bridge.value("/dst/"),
      ])
      |> ignore
      let v_escaped : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonCopy"),
        [
          @bridge.value("[null,{}]"),
          @bridge.value("/0"),
          @bridge.value("/1"),
          @bridge.value("x/y~"),
          @bridge.value("0"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_escaped, "copiedPointer"),
        @bridge.value("/1/x~1y~0"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [
          @bridge.get(v_escaped, "output"),
          @bridge.get(v_escaped, "copiedPointer"),
        ]),
        @bridge.value("null"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "root and ancestor copies into descendants insert finite original snapshots",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonCopy"), [
            @bridge.value("{\"items\":[]}"),
            @bridge.value(""),
            @bridge.value("/items"),
            @bridge.value(""),
            @bridge.value("0"),
          ]),
          "output",
        ),
        @bridge.value("{\"items\":[{\"items\":[]}]}"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonCopy"), [
            @bridge.value("{\"a\":{\"children\":[]}}"),
            @bridge.value("/a"),
            @bridge.value("/a/children"),
            @bridge.value(""),
            @bridge.value("0"),
          ]),
          "output",
        ),
        @bridge.value("{\"a\":{\"children\":[{\"children\":[]}]}}"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "invalid destinations, ambiguous sources, duplicate keys and malformed input never produce a plan",
    ),
    @bridge.value(() => {
      for
        item_2341 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("{\"a\":1}"),
              @bridge.value("/a"),
              @bridge.value(""),
              @bridge.value("a"),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("{\"a\":1}"),
              @bridge.value("/a"),
              @bridge.value("/a"),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("[1]"),
              @bridge.value("/1"),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("[1]"),
              @bridge.value("/0"),
              @bridge.value("/bad"),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("[1]"),
              @bridge.value("/0"),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value("2"),
            ]),
            @bridge.list([
              @bridge.value("[1]"),
              @bridge.value("/0"),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value("01"),
            ]),
            @bridge.list([
              @bridge.value("{\"a\":1,\"\\u0061\":2}"),
              @bridge.value("/a"),
              @bridge.value(""),
              @bridge.value("b"),
              @bridge.value("0"),
            ]),
            @bridge.list([
              @bridge.value("[1,]"),
              @bridge.value("/0"),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value("0"),
            ]),
          ]),
        ) {
        let v_args : @bridge.V = item_2341
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(
              @bridge.get(bindings, "prepareJsonCopy"),
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_args]),
              ]),
            )
          }),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("every changed review input requires another preview"),
    @bridge.value(() => {
      let v_args : @bridge.V = @bridge.list([
        @bridge.value("[1,[]]"),
        @bridge.value("/0"),
        @bridge.value("/1"),
        @bridge.value(""),
        @bridge.value("0"),
      ])
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonCopy"),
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
                @bridge.get(bindings, "applyJsonCopy"),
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
            @bridge.get(bindings, "applyJsonCopy"),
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
