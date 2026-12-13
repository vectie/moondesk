///|
/// ui/rabbita-desk/source-json-comparison.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_sample : @bridge.V = @bridge.value((v_name : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
      @bridge.construct(@bridge.global("URL"), [
        @bridge.value(
          "../../docs/samples/json-comparison/" + @bridge.text(v_name) + ".json",
        ),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
      @bridge.value("utf8"),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "sample comparison discovers exact nested differences independent of object order",
    ),
    @bridge.value(() => {
      let v_before : @bridge.V = @bridge.invoke(v_sample, [
        @bridge.value("reference"),
      ])
      let v_after : @bridge.V = @bridge.invoke(v_sample, [
        @bridge.value("current"),
      ])
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compareJsonDocuments"),
        [v_before, v_after],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_result, "counts"),
        @bridge.object([
          ("added", @bridge.value(2)),
          ("removed", @bridge.value(1)),
          ("changed", @bridge.value(3)),
          ("total", @bridge.value(6)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_result, "changes"), "map", [
          @bridge.value((v_change : @bridge.V) => {
            @bridge.list([
              @bridge.get(v_change, "kind"),
              @bridge.get(v_change, "pointer"),
            ])
          }),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value("changed"),
            @bridge.value("/account/plan"),
          ]),
          @bridge.list([
            @bridge.value("removed"),
            @bridge.value("/account/legacy"),
          ]),
          @bridge.list([
            @bridge.value("changed"),
            @bridge.value("/orders/1/amount"),
          ]),
          @bridge.list([@bridge.value("added"), @bridge.value("/orders/2")]),
          @bridge.list([@bridge.value("changed"), @bridge.value("/a~1b/~0flag")]),
          @bridge.list([@bridge.value("added"), @bridge.value("/enabled")]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "changes"),
              @bridge.text(@bridge.value(2)),
            ),
            "before",
          ),
          "json",
        ),
        @bridge.value("10"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "changes"),
              @bridge.text(@bridge.value(2)),
            ),
            "after",
          ),
          "json",
        ),
        @bridge.value("12.5"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_result, "changes"),
            @bridge.text(@bridge.value(1)),
          ),
          "after",
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_result, "changes"),
            @bridge.text(@bridge.value(5)),
          ),
          "before",
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "changes"),
              @bridge.text(@bridge.value(5)),
            ),
            "after",
          ),
          "type",
        ),
        @bridge.value("null"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "changes"),
              @bridge.text(@bridge.value(5)),
            ),
            "after",
          ),
          "json",
        ),
        @bridge.value("null"),
      ])
      |> ignore
      for item_1185 in @bridge.entries(@bridge.get(v_result, "changes")) {
        let v_change : @bridge.V = item_1185
        for
          item_1222 in @bridge.entries(
            @bridge.list([
              @bridge.list([@bridge.value("before"), v_before]),
              @bridge.list([@bridge.value("after"), v_after]),
            ]),
          ) {
          let group_1233 : @bridge.V = item_1222
          let v_side : @bridge.V = @bridge.get(group_1233, "0")
          let v_text : @bridge.V = @bridge.get(group_1233, "1")
          let v_value : @bridge.V = @bridge.get(v_change, @bridge.text(v_side))
          if @bridge.truth(v_value) {
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.call(v_text, "slice", [
                @bridge.get(v_value, "start"),
                @bridge.get(v_value, "end"),
              ]),
              @bridge.get(v_value, "json"),
            ])
            |> ignore
          }
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "formatting, object order and decoded string escape spelling do not create differences",
    ),
    @bridge.value(() => {
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compareJsonDocuments"),
        [
          @bridge.value("{\"a\": \"\\u4e2D\", \"nested\":{\"x\":1,\"y\":[]}}"),
          @bridge.value(
            " { \"nested\": {\"y\":[],\"x\":1}, \"\\u0061\":\"中\" } ",
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_result, "counts"), "total"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.value("\"\\ud83d\\ude80\""),
            @bridge.value("\"🚀\""),
          ]),
          "changes",
        ),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.value("\"\\ud800\""),
            @bridge.value("\"\\uD800\""),
          ]),
          "changes",
        ),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "large numbers and exponent spelling remain exact without numeric coercion",
    ),
    @bridge.value(() => {
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compareJsonDocuments"),
        [
          @bridge.value("[900719925474099312345,-0,1e0,1.00]"),
          @bridge.value("[900719925474099312346,0,1E0,1]"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_result, "counts"), "changed"),
        @bridge.value(4),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "changes"),
              @bridge.text(@bridge.value(0)),
            ),
            "before",
          ),
          "json",
        ),
        @bridge.value("900719925474099312345"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "changes"),
              @bridge.text(@bridge.value(0)),
            ),
            "after",
          ),
          "json",
        ),
        @bridge.value("900719925474099312346"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_result, "changes"), "map", [
          @bridge.value((v_x : @bridge.V) => @bridge.get(v_x, "pointer")),
        ]),
        @bridge.list([
          @bridge.value("/0"),
          @bridge.value("/1"),
          @bridge.value("/2"),
          @bridge.value("/3"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "type changes and added or removed containers are single complete subtree differences",
    ),
    @bridge.value(() => {
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compareJsonDocuments"),
        [
          @bridge.value("{\"x\":false,\"old\":{\"a\":[1,2]},\"same\":null}"),
          @bridge.value("{\"x\":{\"v\":true},\"new\":[3,4],\"same\":null}"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_result, "changes"), "map", [
          @bridge.value((v_x : @bridge.V) => {
            @bridge.list([@bridge.get(v_x, "kind"), @bridge.get(v_x, "pointer")])
          }),
        ]),
        @bridge.list([
          @bridge.list([@bridge.value("changed"), @bridge.value("/x")]),
          @bridge.list([@bridge.value("removed"), @bridge.value("/old")]),
          @bridge.list([@bridge.value("added"), @bridge.value("/new")]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "changes"),
              @bridge.text(@bridge.value(0)),
            ),
            "after",
          ),
          "json",
        ),
        @bridge.value("{\"v\":true}"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "changes"),
              @bridge.text(@bridge.value(1)),
            ),
            "before",
          ),
          "json",
        ),
        @bridge.value("{\"a\":[1,2]}"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
              @bridge.value("null"),
              @bridge.value("[]"),
            ]),
            "changes",
          ),
          "map",
          [@bridge.value((v_x : @bridge.V) => @bridge.get(v_x, "pointer"))],
        ),
        @bridge.list([@bridge.value("")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "arrays compare positions and never infer identity matching or moved records",
    ),
    @bridge.value(() => {
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compareJsonDocuments"),
        [
          @bridge.value("[{\"id\":\"a\"},{\"id\":\"b\"}]"),
          @bridge.value("[{\"id\":\"b\"}]"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_result, "changes"), "map", [
          @bridge.value((v_x : @bridge.V) => {
            @bridge.list([@bridge.get(v_x, "kind"), @bridge.get(v_x, "pointer")])
          }),
        ]),
        @bridge.list([
          @bridge.list([@bridge.value("changed"), @bridge.value("/0/id")]),
          @bridge.list([@bridge.value("removed"), @bridge.value("/1")]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "changes"),
              @bridge.text(@bridge.value(1)),
            ),
            "before",
          ),
          "json",
        ),
        @bridge.value("{\"id\":\"b\"}"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "exact member names, empty keys and prototype names remain ordinary pointer tokens",
    ),
    @bridge.value(() => {
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compareJsonDocuments"),
        [
          @bridge.value(
            "{\"\":1,\"a/b\":2,\"~x\":3,\"__proto__\":4,\"constructor\":5}",
          ),
          @bridge.value(
            "{\"\":2,\"a/b\":3,\"~x\":4,\"__proto__\":5,\"constructor\":6}",
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_result, "changes"), "map", [
          @bridge.value((v_x : @bridge.V) => @bridge.get(v_x, "pointer")),
        ]),
        @bridge.list([
          @bridge.value("/"),
          @bridge.value("/a~1b"),
          @bridge.value("/~0x"),
          @bridge.value("/__proto__"),
          @bridge.value("/constructor"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
              @bridge.value("{\"Case\":1}"),
              @bridge.value("{\"case\":1}"),
            ]),
            "changes",
          ),
          "map",
          [@bridge.value((v_x : @bridge.V) => @bridge.get(v_x, "kind"))],
        ),
        @bridge.list([@bridge.value("removed"), @bridge.value("added")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "duplicate decoded keys on either input stop comparison instead of choosing an occurrence",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.value("{\"x\":1,\"\\u0078\":1}"),
            @bridge.value("{}"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Reference JSON: duplicate object member.*\\/x"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.value("{}"),
            @bridge.value("{\"nested\":{\"a\":1,\"a\":2}}"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Current draft: duplicate object member.*\\/nested\\/a"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.value("{\"x\":1,\"x\":1}"),
            @bridge.value("{\"x\":1,\"x\":1}"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("duplicate"),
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
      "strict document bounds and failures identify the input without a partial result",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.value("{\"x\":}"),
            @bridge.value("{}"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Reference JSON:.*offset"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.value("{}"),
            @bridge.value("{\"x\":true,}"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Current draft:.*offset"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.value("null"),
            @bridge.call(@bridge.value(" "), "repeat", [@bridge.value(120001)]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Current draft:.*120,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.add(
              @bridge.add(
                @bridge.call(@bridge.value("["), "repeat", [@bridge.value(65)]),
                @bridge.value("0"),
              ),
              @bridge.call(@bridge.value("]"), "repeat", [@bridge.value(65)]),
            ),
            @bridge.value("null"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Reference JSON:.*64 nested"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.call(@bridge.global("String"), "fromCharCode", [
              @bridge.value(34),
              @bridge.value(55296),
              @bridge.value(34),
            ]),
            @bridge.value("null"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("surrogate"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.value("﻿{}"),
            @bridge.value("{}"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Reference JSON"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.value("{}\n{}"),
            @bridge.value("{}"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("content after"),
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
      "1,000 differences are complete and larger reports fail explicitly",
    ),
    @bridge.value(() => {
      let v_before : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [
          @bridge.call(
            @bridge.invoke(@bridge.global("Array"), [@bridge.value(1000)]),
            "fill",
            [@bridge.value(0)],
          ),
        ],
      )
      let v_after : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [
          @bridge.call(
            @bridge.invoke(@bridge.global("Array"), [@bridge.value(1000)]),
            "fill",
            [@bridge.value(1)],
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
              v_before, v_after,
            ]),
            "counts",
          ),
          "total",
        ),
        @bridge.value(1000),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.call(
                @bridge.invoke(@bridge.global("Array"), [@bridge.value(1001)]),
                "fill",
                [@bridge.value(0)],
              ),
            ]),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.call(
                @bridge.invoke(@bridge.global("Array"), [@bridge.value(1001)]),
                "fill",
                [@bridge.value(1)],
              ),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("no partial report"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_key : @bridge.V = @bridge.call(@bridge.value("long"), "repeat", [
        @bridge.value(500),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                (
                  @bridge.text(v_key),
                  @bridge.call(
                    @bridge.invoke(@bridge.global("Array"), [@bridge.value(600)]),
                    "fill",
                    [@bridge.value(0)],
                  ),
                ),
              ]),
            ]),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                (
                  @bridge.text(v_key),
                  @bridge.call(
                    @bridge.invoke(@bridge.global("Array"), [@bridge.value(600)]),
                    "fill",
                    [@bridge.value(1)],
                  ),
                ),
              ]),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("paths and changed values exceed 1,000,000"),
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
      "downloaded JSON report reopens with complete changed tokens and clear source scope",
    ),
    @bridge.value(() => {
      let v_before : @bridge.V = @bridge.value(
        "{\"unchangedSecret\":\"not-in-report\",\"large\":900719925474099312345,\"long\":\"old\"}",
      )
      let v_after : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.value(
            "{\"unchangedSecret\":\"not-in-report\",\"large\":900719925474099312346,\"long\":\"",
          ),
          @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(4500)]),
        ),
        @bridge.value("\"}"),
      )
      let v_report : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "jsonComparisonReport"),
        [
          @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
            v_before, v_after,
          ]),
          @bridge.object([
            ("workspaceId", @bridge.value("book")),
            ("sourcePath", @bridge.value("config.json")),
          ]),
        ],
      )
      let v_reopened : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "parse",
        [v_report],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_reopened, "schema"),
        @bridge.value("moondesk.json-comparison.v1"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_reopened, "changes"),
              @bridge.text(@bridge.value(0)),
            ),
            "after",
          ),
          "json",
        ),
        @bridge.value("900719925474099312346"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_reopened, "changes"),
                @bridge.text(@bridge.value(1)),
              ),
              "after",
            ),
            "json",
          ),
          "length",
        ),
        @bridge.value(4502),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_reopened, "source"), "path"),
        @bridge.value("config.json"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(@bridge.get(v_reopened, "source"), "before"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Pasted reference"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(@bridge.get(v_reopened, "source"), "scope"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("not a patch"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_report,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("not-in-report"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.call(@bridge.global("JSON"), "parse", [
              @bridge.invoke(@bridge.get(bindings, "jsonComparisonReport"), [
                @bridge.invoke(@bridge.get(bindings, "compareJsonDocuments"), [
                  @bridge.value("{}"),
                  @bridge.value("{}"),
                ]),
                @bridge.object([]),
              ]),
            ]),
            "counts",
          ),
          "total",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
