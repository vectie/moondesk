///|
/// ui/rabbita-desk/source-json-order.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_order : @bridge.V = @bridge.value((
    v_text : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
    arg_5 : @bridge.V,
  ) => {
    let v_direction : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("asc")
    })
    let v_missing : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("error")
    })
    let v_type : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value("number")
    })
    let v_field : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value("/n"))
    let v_pointer : @bridge.V = @bridge.defaulted(arg_5, () => @bridge.value(""))
    @bridge.invoke(@bridge.get(bindings, "preview"), [
      v_text, v_pointer, v_field, v_type, v_direction, v_missing,
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "orders creator record array without changing a single raw record, separator or surrounding byte",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        " {\"steps\":[ {\"n\":9007199254740993,\"id\":\"\\u0061\"},\n { \"n\":9007199254740992,\"x\":1e+02 },\t{\"n\":-0}],\"keep\":12.50}\r\n",
      )
      let v_args : @bridge.V = @bridge.list([
        v_text,
        @bridge.value("/steps"),
        @bridge.value("/n"),
        @bridge.value("number"),
        @bridge.value("asc"),
        @bridge.value("error"),
      ])
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "preview"),
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "output"),
        @bridge.value(
          " {\"steps\":[ {\"n\":-0},\n { \"n\":9007199254740992,\"x\":1e+02 },\t{\"n\":9007199254740993,\"id\":\"\\u0061\"}],\"keep\":12.50}\r\n",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_plan, "originalIndexes"),
        @bridge.list([@bridge.value(2), @bridge.value(1), @bridge.value(0)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(
          @bridge.get(bindings, "apply"),
          @bridge.spread([
            @bridge.list([v_plan]),
            @bridge.call(@bridge.global("Array"), "from", [v_args]),
          ]),
        ),
        @bridge.get(v_plan, "output"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(
          @bridge.get(bindings, "preview"),
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_args]),
          ]),
        ),
        v_plan,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "exact decimal ordering supports huge exponents, tiny negatives and stable equivalent spellings",
    ),
    @bridge.value(() => {
      let v_raw : @bridge.V = @bridge.value(
        "[{\"n\":1e99999},{\"n\":-1e99999},{\"n\":1.00},{\"n\":10e-1},{\"n\":-0},{\"n\":0e999},{\"n\":-0.0001},{\"n\":1e-99999},{\"n\":-1e-99999}]",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(@bridge.invoke(v_order, [v_raw]), "originalIndexes"),
        @bridge.list([
          @bridge.value(1),
          @bridge.value(6),
          @bridge.value(8),
          @bridge.value(4),
          @bridge.value(5),
          @bridge.value(7),
          @bridge.value(2),
          @bridge.value(3),
          @bridge.value(0),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(v_order, [v_raw, @bridge.value("desc")]),
          "originalIndexes",
        ),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(2),
          @bridge.value(3),
          @bridge.value(7),
          @bridge.value(4),
          @bridge.value(5),
          @bridge.value(8),
          @bridge.value(6),
          @bridge.value(1),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(v_order, [
            @bridge.value(
              "[{\"n\":-12},{\"n\":-1.20e1},{\"n\":-12.01},{\"n\":12.0001},{\"n\":12}]",
            ),
          ]),
          "originalIndexes",
        ),
        @bridge.list([
          @bridge.value(2),
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(4),
          @bridge.value(3),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.add(
              @bridge.add(
                @bridge.value("[{\"n\":1e"),
                @bridge.call(@bridge.value("9"), "repeat", [@bridge.value(257)]),
              ),
              @bridge.value("}]"),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("256 digits"),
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
      "missing placement stays explicit and independent of direction; null and scalar traversal refuse",
    ),
    @bridge.value(() => {
      let v_raw : @bridge.V = @bridge.value(
        "[{\"n\":1},{\"x\":1},{\"n\":2},{\"x\":2}]",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => @bridge.invoke(v_order, [v_raw])),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("missing"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(v_order, [
            v_raw,
            @bridge.value("desc"),
            @bridge.value("first"),
          ]),
          "originalIndexes",
        ),
        @bridge.list([
          @bridge.value(1),
          @bridge.value(3),
          @bridge.value(2),
          @bridge.value(0),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(v_order, [
            v_raw,
            @bridge.value("desc"),
            @bridge.value("last"),
          ]),
          "originalIndexes",
        ),
        @bridge.list([
          @bridge.value(2),
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(3),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.value("[{\"n\":null}]"),
            @bridge.value("asc"),
            @bridge.value("last"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("null"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.value("[{\"n\":1}]"),
            @bridge.value("asc"),
            @bridge.value("last"),
            @bridge.value("number"),
            @bridge.value("/n/x"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("scalar"),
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
      "decoded strings, booleans and slash/tilde pointers follow declared exact semantics",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(v_order, [
            @bridge.value(
              "[{\"n\":\"b\"},{\"n\":\"\\u0061\"},{\"n\":\"a\"},{\"n\":\"A\"}]",
            ),
            @bridge.value("asc"),
            @bridge.value("error"),
            @bridge.value("string"),
          ]),
          "originalIndexes",
        ),
        @bridge.list([
          @bridge.value(3),
          @bridge.value(1),
          @bridge.value(2),
          @bridge.value(0),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(v_order, [
            @bridge.value("[{\"n\":true},{\"n\":false},{\"n\":true}]"),
            @bridge.value("asc"),
            @bridge.value("error"),
            @bridge.value("boolean"),
          ]),
          "originalIndexes",
        ),
        @bridge.list([@bridge.value(1), @bridge.value(0), @bridge.value(2)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(v_order, [
            @bridge.value("[{\"a/b~\":[{\"\":2}]},{\"a/b~\":[{\"\":1}]}]"),
            @bridge.value("asc"),
            @bridge.value("error"),
            @bridge.value("number"),
            @bridge.value("/a~1b~0/0/"),
          ]),
          "originalIndexes",
        ),
        @bridge.list([@bridge.value(1), @bridge.value(0)]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "empty, singleton and sorted arrays preview without applying a spurious edit",
    ),
    @bridge.value(() => {
      for
        item_2636 in @bridge.entries(
          @bridge.list([
            @bridge.value("[]"),
            @bridge.value("[{\"n\":1}]"),
            @bridge.value("[{\"n\":1},{\"n\":2}]"),
          ]),
        ) {
        let v_raw : @bridge.V = item_2636
        let v_plan : @bridge.V = @bridge.invoke(v_order, [v_raw])
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_plan, "changed"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_plan, "output"),
          v_raw,
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "apply"), [
              v_plan,
              v_raw,
              @bridge.value(""),
              @bridge.value("/n"),
              @bridge.value("number"),
              @bridge.value("asc"),
              @bridge.value("error"),
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("already"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "invalid fields, arrays, mixed types, duplicate ambiguity, bounds and all stale bindings refuse",
    ),
    @bridge.value(() => {
      for
        item_3002 in @bridge.entries(
          @bridge.list([
            @bridge.value("[1,2]"),
            @bridge.value("[{\"n\":1},{\"n\":\"2\"}]"),
            @bridge.value("[{\"n\":1,\"n\":2}]"),
            @bridge.value("[{\"n\":1e}]"),
            @bridge.value("{\"n\":1}"),
            @bridge.value("[{\"n\":01}]"),
          ]),
        ) {
        let v_raw : @bridge.V = item_3002
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => @bridge.invoke(v_order, [v_raw])),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.value("[{\"n\":1}]"),
            @bridge.value("ascending"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("asc"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.value("[{\"n\":1}]"),
            @bridge.value("asc"),
            @bridge.value("ignore"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("policy"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.value("[{\"n\":1}]"),
            @bridge.value("asc"),
            @bridge.value("error"),
            @bridge.value("date"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("type"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.value("[{\"n\":1}]"),
            @bridge.value("asc"),
            @bridge.value("error"),
            @bridge.value("number"),
            @bridge.value(""),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("nonempty"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.value("[{\"n\":1}]"),
            @bridge.value("asc"),
            @bridge.value("error"),
            @bridge.value("number"),
            @bridge.value("/~x"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("~0"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.add(
              @bridge.call(@bridge.value(" "), "repeat", [@bridge.value(120001)]),
              @bridge.value("[]"),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("120,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("[{\"n\":"),
                    @bridge.call(@bridge.value("["), "repeat", [
                      @bridge.value(65),
                    ]),
                  ),
                  @bridge.value("0"),
                ),
                @bridge.call(@bridge.value("]"), "repeat", [@bridge.value(65)]),
              ),
              @bridge.value("}]"),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("64"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(v_order, [
            @bridge.add(
              @bridge.add(
                @bridge.value("["),
                @bridge.call(
                  @bridge.call(
                    @bridge.invoke(@bridge.global("Array"), [
                      @bridge.value(5001),
                    ]),
                    "fill",
                    [@bridge.value("{\"n\":1}")],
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
      let v_args : @bridge.V = @bridge.list([
        @bridge.value("[{\"n\":2},{\"n\":1}]"),
        @bridge.value(""),
        @bridge.value("/n"),
        @bridge.value("number"),
        @bridge.value("asc"),
        @bridge.value("error"),
      ])
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "preview"),
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_i, @bridge.get(v_args, "length"), "<"),
                ),
              ) {
          let v_changed : @bridge.V = @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_args]),
            ]),
          )
          @bridge.put(
            v_changed,
            @bridge.text(v_i),
            @bridge.add(
              @bridge.get(v_changed, @bridge.text(v_i)),
              @bridge.value(" "),
            ),
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "throws", [
            @bridge.value(() => {
              @bridge.invoke(
                @bridge.get(bindings, "apply"),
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
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(
            @bridge.get(bindings, "apply"),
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
