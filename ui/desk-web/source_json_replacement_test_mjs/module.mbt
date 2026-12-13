///|
/// ui/rabbita-desk/source-json-replacement.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_fixture : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "readFileSync"),
    [
      @bridge.construct(@bridge.global("URL"), [
        @bridge.value("../../docs/samples/json-values/orders.json"),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
      @bridge.value("utf8"),
    ],
  )
  let v_replace : @bridge.V = @bridge.value((
    v_text : @bridge.V,
    v_pointer : @bridge.V,
    v_value : @bridge.V,
  ) => {
    @bridge.invoke(@bridge.get(bindings, "applyJsonReplacement"), [
      @bridge.invoke(@bridge.get(bindings, "prepareJsonReplacement"), [
        v_text, v_pointer, v_value,
      ]),
      v_text,
      v_pointer,
      v_value,
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "correct one nested value while preserving all other source tokens and whitespace",
    ),
    @bridge.value(() => {
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonReplacement"),
        [
          v_fixture,
          @bridge.value("/orders/0/details/paid"),
          @bridge.value(" \n true\t "),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "before"),
        @bridge.value("false"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "replacement"),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "beforeType"),
        @bridge.value("boolean"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "afterType"),
        @bridge.value("boolean"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "output"),
        @bridge.call(v_fixture, "replace", [
          @bridge.value("\"paid\": false"),
          @bridge.value("\"paid\": true"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "output"),
        @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value(
              "../../docs/samples/json-values/orders-paid-draft.json",
            ),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "applyJsonReplacement"), [
          v_plan,
          v_fixture,
          @bridge.get(v_plan, "pointer"),
          @bridge.value(" \n true\t "),
        ]),
        @bridge.get(v_plan, "output"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(@bridge.get(v_plan, "output"), "includes", [
          @bridge.value("900719925474099312345"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(@bridge.get(v_plan, "output"), "includes", [
          @bridge.value("-0.00E+09"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(@bridge.get(v_plan, "output"), "includes", [
          @bridge.value("\"\\u4e2D\""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "replace a subtree with a different JSON type without number coercion",
    ),
    @bridge.value(() => {
      let v_replacement : @bridge.V = @bridge.value(
        "{ \"id\": 900719925474099399999, \"amount\": -0.00e+99, \"label\": \"\\u4e2D\", \"tag\": 1, \"tag\": 2 }",
      )
      let v_output : @bridge.V = @bridge.invoke(v_replace, [
        v_fixture,
        @bridge.value("/orders/1/amount"),
        v_replacement,
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_output,
        @bridge.call(v_fixture, "replace", [
          @bridge.value("12.50"),
          v_replacement,
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_replace, [
          @bridge.value("[null,false,0,\"old\",{},[]]"),
          @bridge.value("/3"),
          @bridge.value("[]"),
        ]),
        @bridge.value("[null,false,0,[],{},[]]"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "root replacement retains outer source whitespace including its final newline",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_replace, [
          @bridge.value(" \r\n {\"a\":1} \t\r\n"),
          @bridge.value(""),
          @bridge.value(" \t[1, 2]\n"),
        ]),
        @bridge.value(" \r\n [1, 2] \t\r\n"),
      ])
      |> ignore
      for
        item_1862 in @bridge.entries(
          @bridge.list([
            @bridge.value("null"),
            @bridge.value("false"),
            @bridge.value("\"\""),
            @bridge.value("{}"),
            @bridge.value("[]"),
            @bridge.value("-0"),
          ]),
        ) {
        let v_value : @bridge.V = item_1862
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(v_replace, [
            @bridge.value(" 0\n"),
            @bridge.value(""),
            v_value,
          ]),
          @bridge.value(" " + @bridge.text(v_value) + "\n"),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "exact escaped and empty keys, prototype-like names and Unicode remain addressable",
    ),
    @bridge.value(() => {
      let v_input : @bridge.V = @bridge.value(
        "{\"\":{\"a/b\":{\"~key\":false}},\"__proto__\":7,\"🚀\":\"old\"}",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_replace, [
          v_input,
          @bridge.value("//a~1b/~0key"),
          @bridge.value("true"),
        ]),
        @bridge.call(v_input, "replace", [
          @bridge.value("false"),
          @bridge.value("true"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_replace, [
          v_input,
          @bridge.value("/__proto__"),
          @bridge.value("900719925474099312345"),
        ]),
        @bridge.call(v_input, "replace", [
          @bridge.value(":7"),
          @bridge.value(":900719925474099312345"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_replace, [
          v_input,
          @bridge.value("/🚀"),
          @bridge.value("\"東京\""),
        ]),
        @bridge.call(v_input, "replace", [
          @bridge.value("\"old\""),
          @bridge.value("\"東京\""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "ambiguous/missing targets cannot be replaced; their unambiguous container can",
    ),
    @bridge.value(() => {
      let v_input : @bridge.V = @bridge.value(
        "{\"item\":{\"a\":1,\"\\u0061\":2},\"next\":1}",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_replace, [
            v_input,
            @bridge.value("/item/a"),
            @bridge.value("0"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("ambiguous"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_replace, [
            v_input,
            @bridge.value("/missing"),
            @bridge.value("0"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("does not exist"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_replace, [
            @bridge.value("[1,2]"),
            @bridge.value("/01"),
            @bridge.value("0"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("without leading zeroes"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_replace, [
          v_input,
          @bridge.value("/item"),
          @bridge.value("{\"a\":3}"),
        ]),
        @bridge.value("{\"item\":{\"a\":3},\"next\":1}"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "review binds the full draft, displayed pointer and exact replacement input",
    ),
    @bridge.value(() => {
      let v_input : @bridge.V = @bridge.value("{\"a\":1,\"b\":2}")
      let v_replacement : @bridge.V = @bridge.value("3")
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareJsonReplacement"),
        [v_input, @bridge.value("/a"), v_replacement],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "applyJsonReplacement"), [
            v_plan,
            @bridge.value("{\"a\":1,\"b\":9}"),
            @bridge.value("/a"),
            v_replacement,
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
          @bridge.invoke(@bridge.get(bindings, "applyJsonReplacement"), [
            v_plan,
            v_input,
            @bridge.value("/b"),
            v_replacement,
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
          @bridge.invoke(@bridge.get(bindings, "applyJsonReplacement"), [
            v_plan,
            v_input,
            @bridge.value("/a"),
            @bridge.value(" 3"),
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
          @bridge.invoke(@bridge.get(bindings, "applyJsonReplacement"), [
            @bridge.null_value,
            v_input,
            @bridge.value("/a"),
            v_replacement,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("changed"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "applyJsonReplacement"), [
          v_plan,
          v_input,
          @bridge.value("/a"),
          v_replacement,
        ]),
        @bridge.value("{\"a\":3,\"b\":2}"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareJsonReplacement"), [
            v_input,
            @bridge.value("/a"),
            @bridge.value(" 1\n"),
          ]),
          "changed",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "invalid replacements and invalid source documents fail before output",
    ),
    @bridge.value(() => {
      for
        item_3701 in @bridge.entries(
          @bridge.list([
            @bridge.value(""),
            @bridge.value(" "),
            @bridge.value("true false"),
            @bridge.value("{\"a\":}"),
            @bridge.value("[1,]"),
            @bridge.value("\"\\x00\""),
            @bridge.value("/* comment */ 1"),
            @bridge.value("﻿{}"),
          ]),
        ) {
        let v_value : @bridge.V = item_3701
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(v_replace, [
              @bridge.value("{\"a\":1}"),
              @bridge.value("/a"),
              v_value,
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Replacement must be one strict JSON value"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_replace, [
            @bridge.value("{\"a\":}"),
            @bridge.value("/a"),
            @bridge.value("1"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("offset"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_replace, [
            @bridge.value("{\"a\":1}"),
            @bridge.value("/a"),
            @bridge.add(
              @bridge.add(
                @bridge.value("\""),
                @bridge.call(@bridge.global("String"), "fromCharCode", [
                  @bridge.value(55296),
                ]),
              ),
              @bridge.value("\""),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Unpaired"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_replace, [
          @bridge.value("{\"a\":1}"),
          @bridge.value("/a"),
          @bridge.value("\"\\ud800\""),
        ]),
        @bridge.value("{\"a\":\"\\ud800\"}"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "combined result respects explorer size, nested-container and node limits",
    ),
    @bridge.value(() => {
      let v_large_source : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.value("{\"a\":1,\"b\":\""),
          @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(119980)]),
        ),
        @bridge.value("\"}"),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_replace, [
            v_large_source,
            @bridge.value("/a"),
            @bridge.add(
              @bridge.add(
                @bridge.value("\""),
                @bridge.call(@bridge.value("y"), "repeat", [@bridge.value(100)]),
              ),
              @bridge.value("\""),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Result cannot be explored.*120,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_nested : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.call(@bridge.value("["), "repeat", [@bridge.value(64)]),
          @bridge.value("0"),
        ),
        @bridge.call(@bridge.value("]"), "repeat", [@bridge.value(64)]),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_replace, [
            @bridge.value("[0]"),
            @bridge.value("/0"),
            v_nested,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Result cannot be explored.*64 nested"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_many : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.value("["),
          @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.global("Array"), [@bridge.value(9998)]),
              "fill",
              [@bridge.value("0")],
            ),
            "join",
            [@bridge.value(",")],
          ),
        ),
        @bridge.value("]"),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_replace, [
            v_many,
            @bridge.value("/0"),
            @bridge.value("[1,2]"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Result cannot be explored.*10,000"),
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
