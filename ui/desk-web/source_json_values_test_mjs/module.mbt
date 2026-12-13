///|
/// ui/rabbita-desk/source-json-values.test.mjs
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
      "nested value extraction keeps exact number, whitespace and escape spelling",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_fixture, @bridge.value("/orders/0/id")]),
        @bridge.value("900719925474099312345"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_fixture, @bridge.value("/orders/0/amount")]),
        @bridge.value("-0.00E+09"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [
          v_fixture,
          @bridge.value("/orders/0/details/note"),
        ]),
        @bridge.value("\"\\u4e2D\""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_fixture, @bridge.value("/orders/1/amount")]),
        @bridge.value("12.50"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_fixture, @bridge.value("/orders/0")]),
        @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value(
              "../../docs/samples/json-values/first-order-value.json",
            ),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_fixture, @bridge.value("/orders/0/details")]),
        @bridge.value("{ \"paid\": false, \"note\": \"\\u4e2D\" }"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_fixture, @bridge.value("")]),
        @bridge.call(v_fixture, "trim", []),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [
          @bridge.value(" 1e999 \r\n"),
          @bridge.value(""),
        ]),
        @bridge.value("1e999"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [
          @bridge.value("\"\\ud800\""),
          @bridge.value(""),
        ]),
        @bridge.value("\"\\ud800\""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [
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
          @bridge.value("Unpaired Unicode"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [
            @bridge.add(
              @bridge.add(
                @bridge.value("\""),
                @bridge.call(@bridge.global("String"), "fromCharCode", [
                  @bridge.value(56320),
                ]),
              ),
              @bridge.value("\""),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Unpaired Unicode"),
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
      "pointer navigation handles exact empty, escaped, Unicode and prototype-like keys",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_fixture, @bridge.value("/a~1b/~0label")]),
        @bridge.value("\"🚀\""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_fixture, @bridge.value("//0")]),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_fixture, @bridge.value("//1")]),
        @bridge.value("null"),
      ])
      |> ignore
      let v_text : @bridge.V = @bridge.value(
        "{\"__proto__\":{\"constructor\":7},\"~1\":\"exact\",\"%2F\":1,\"東京\":[],\"01\":false}",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [
          v_text,
          @bridge.value("/__proto__/constructor"),
        ]),
        @bridge.value("7"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_text, @bridge.value("/~01")]),
        @bridge.value("\"exact\""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_text, @bridge.value("/%2F")]),
        @bridge.value("1"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_text, @bridge.value("/東京")]),
        @bridge.value("[]"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_text, @bridge.value("/01")]),
        @bridge.value("false"),
      ])
      |> ignore
      let v_root : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseJsonDocument"),
        [v_fixture],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "jsonChildPointers"), [
            v_root,
            @bridge.value(""),
          ]),
          "map",
          [
            @bridge.value((v_child : @bridge.V) => {
              @bridge.get(v_child, "pointer")
            }),
          ],
        ),
        @bridge.list([
          @bridge.value("/batch"),
          @bridge.value("/orders"),
          @bridge.value("/a~1b"),
          @bridge.value("/"),
          @bridge.value("/review"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "duplicate keys remain exportable as a container but ambiguous descendants cannot be chosen",
    ),
    @bridge.value(() => {
      let v_root : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseJsonDocument"),
        [v_fixture],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_fixture, @bridge.value("/review")]),
        @bridge.value("{ \"tag\": \"first\", \"tag\": \"second\" }"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "resolveJsonPointer"), [
            v_root,
            @bridge.value("/review/tag"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("ambiguous"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "jsonChildPointers"), [
            @bridge.invoke(@bridge.get(bindings, "resolveJsonPointer"), [
              v_root,
              @bridge.value("/review"),
            ]),
            @bridge.value("/review"),
          ]),
          "every",
          [
            @bridge.value((v_child : @bridge.V) => {
              @bridge.get(v_child, "ambiguous")
            }),
          ],
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_raw_at, [
            @bridge.value("{\"a\":1,\"\\u0061\":2}"),
            @bridge.value("/a"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("ambiguous"),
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
      "missing values and malformed pointers explain a recoverable navigation failure",
    ),
    @bridge.value(() => {
      let v_root : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseJsonDocument"),
        [v_fixture],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "resolveJsonPointer"), [
            v_root,
            @bridge.value("/orders/2"),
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
          @bridge.invoke(@bridge.get(bindings, "resolveJsonPointer"), [
            v_root,
            @bridge.value("/orders/01"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("without leading zeroes"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "resolveJsonPointer"), [
            v_root,
            @bridge.value("/orders/-"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("not a value"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "resolveJsonPointer"), [
            v_root,
            @bridge.value("/batch/x"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("scalar"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "resolveJsonPointer"), [
            v_root,
            @bridge.value("#/orders"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("URI fragments"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "resolveJsonPointer"), [
            v_root,
            @bridge.value("/a~2b"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("~0"),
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
      "incomplete edit blocks exploration until the entire draft is valid strict JSON",
    ),
    @bridge.value(() => {
      let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
      for
        item_3380 in @bridge.entries(
          @bridge.list([
            @bridge.value("{\"orders\":[1,]}"),
            @bridge.value("{\"a\":1,}"),
            @bridge.value("{\"a\":}"),
            @bridge.value("[01]"),
            @bridge.value("[1.]"),
            @bridge.value("{a:1}"),
            @bridge.value("true false"),
            @bridge.value("\"\\x00\""),
            @bridge.value("\"a\nb\""),
            @bridge.value("﻿{}"),
            @bridge.value("// comment\n{}"),
            @bridge.value(""),
          ]),
        ) {
        let v_text : @bridge.V = item_3380
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [v_text])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("offset"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      v_text.val = @bridge.value("{\"orders\":[1,2]}")
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_text.val, @bridge.value("/orders/1")]),
        @bridge.value("2"),
      ])
      |> ignore
      for
        item_3683 in @bridge.entries(
          @bridge.list([
            @bridge.value("{}"),
            @bridge.value("[]"),
            @bridge.value("\"quote: \\\" slash: \\\\\""),
            @bridge.value("-0"),
            @bridge.value("true"),
            @bridge.value("false"),
            @bridge.value("null"),
          ]),
        ) {
        let v_text : @bridge.V = item_3683
        @bridge.call(@bridge.get(bindings, "assert"), "doesNotThrow", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [v_text])
          }),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "bounded explorer reports oversized documents and values rather than truncating output",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [
            @bridge.call(@bridge.value(" "), "repeat", [
              @bridge.add(
                @bridge.get(
                  @bridge.get(bindings, "JSON_VALUE_LIMITS"),
                  "characters",
                ),
                @bridge.value(1),
              ),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("120,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_deepest : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.call(@bridge.value("["), "repeat", [@bridge.value(64)]),
          @bridge.value("0"),
        ),
        @bridge.call(@bridge.value("]"), "repeat", [@bridge.value(64)]),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(v_raw_at, [v_deepest, @bridge.value("")]),
        v_deepest,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [
            @bridge.value("[" + @bridge.text(v_deepest) + "]"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("64 nested"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotThrow", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [
            @bridge.add(
              @bridge.add(
                @bridge.value("["),
                @bridge.call(
                  @bridge.call(
                    @bridge.invoke(@bridge.global("Array"), [
                      @bridge.value(9999),
                    ]),
                    "fill",
                    [@bridge.value("0")],
                  ),
                  "join",
                  [@bridge.value(",")],
                ),
              ),
              @bridge.value("]"),
            ),
          ])
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseJsonDocument"), [
            @bridge.add(
              @bridge.add(
                @bridge.value("["),
                @bridge.call(
                  @bridge.call(
                    @bridge.invoke(@bridge.global("Array"), [
                      @bridge.value(10000),
                    ]),
                    "fill",
                    [@bridge.value("0")],
                  ),
                  "join",
                  [@bridge.value(",")],
                ),
              ),
              @bridge.value("]"),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("10,000"),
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
