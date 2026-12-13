///|
/// ui/rabbita-desk/source-table-derive.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_args : @bridge.V = @bridge.list([
    @bridge.value("id,value\n001, x:: y ::z\n002,a\n003,::\n"),
    @bridge.value(","),
    @bridge.value("value"),
    @bridge.value("::"),
    @bridge.value("2"),
    @bridge.value("key"),
    @bridge.value(false),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "literal split preserves all original values and leading zeroes, missing parts blank",
    ),
    @bridge.value(() => {
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareDerivedColumn"),
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      let v_table : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseTaskCsv"),
        [@bridge.get(v_plan, "output")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_table, "headers"),
        @bridge.list([
          @bridge.value("id"),
          @bridge.value("value"),
          @bridge.value("key"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_table, "rows"), "map", [
          @bridge.value((v_r : @bridge.V) => {
            @bridge.call(@bridge.get(v_r, "cells"), "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ])
          }),
        ]),
        @bridge.list([
          @bridge.value(" y "),
          @bridge.value(""),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_table, "rows"), "map", [
          @bridge.value((v_r : @bridge.V) => {
            @bridge.call(@bridge.get(v_r, "cells"), "slice", [
              @bridge.value(0),
              @bridge.value(2),
            ])
          }),
        ]),
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
              @bridge.get(v_args, @bridge.text(@bridge.value(0))),
            ]),
            "rows",
          ),
          "map",
          [@bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "cells"))],
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(
          @bridge.get(bindings, "applyDerivedColumn"),
          @bridge.spread([
            @bridge.list([v_plan]),
            @bridge.call(@bridge.global("Array"), "from", [v_args]),
          ]),
        ),
        @bridge.get(v_plan, "output"),
      ])
      |> ignore
      let v_trim : @bridge.V = @bridge.list(
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      @bridge.put(v_trim, @bridge.text(@bridge.value(6)), @bridge.value(true))
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
                  @bridge.get(
                    @bridge.invoke(
                      @bridge.get(bindings, "prepareDerivedColumn"),
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_trim]),
                      ]),
                    ),
                    "output",
                  ),
                ]),
                "rows",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "cells",
          ),
          @bridge.text(@bridge.value(2)),
        ),
        @bridge.value("y"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "TSV, quoted newlines/quotes, Unicode, CRLF and formula-looking text round-trip",
    ),
    @bridge.value(() => {
      let v_source : @bridge.V = @bridge.value(
        "id\tvalue\r\n001\t\"東京|a\nb\"\r\n002\t\"=SUM(1)|\"\"x\"\"\"\r\n",
      )
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareDerivedColumn"),
        [
          v_source,
          @bridge.value("\t"),
          @bridge.value("value"),
          @bridge.value("|"),
          @bridge.value("2"),
          @bridge.value("part"),
          @bridge.value(false),
        ],
      )
      let v_table : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseTaskCsv"),
        [@bridge.get(v_plan, "output"), @bridge.value("\t")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_table, "rows"), "map", [
          @bridge.value((v_r : @bridge.V) => {
            @bridge.call(@bridge.get(v_r, "cells"), "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ])
          }),
        ]),
        @bridge.list([@bridge.value("a\nb"), @bridge.value("\"x\"")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_table, "rows"),
              @bridge.text(@bridge.value(1)),
            ),
            "cells",
          ),
          @bridge.text(@bridge.value(1)),
        ),
        @bridge.value("=SUM(1)|\"x\""),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "literal metacharacters and empty leading/trailing parts are not regex/coerced",
    ),
    @bridge.value(() => {
      let v_p : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareDerivedColumn"),
        [
          @bridge.value("x\n.*abc.*\n"),
          @bridge.value(","),
          @bridge.value("x"),
          @bridge.value(".*"),
          @bridge.value("1"),
          @bridge.value("part"),
          @bridge.value(false),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
                  @bridge.get(v_p, "output"),
                ]),
                "rows",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "cells",
          ),
          @bridge.text(@bridge.value(1)),
        ),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("invalid selections names widths and settings refuse"),
    @bridge.value(() => {
      for
        item_1563 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value(2), @bridge.value("missing")]),
            @bridge.list([@bridge.value(3), @bridge.value("")]),
            @bridge.list([@bridge.value(4), @bridge.value("0")]),
            @bridge.list([@bridge.value(4), @bridge.value("1.5")]),
            @bridge.list([@bridge.value(4), @bridge.value("-1")]),
            @bridge.list([@bridge.value(4), @bridge.value("1000000")]),
            @bridge.list([@bridge.value(5), @bridge.value("id")]),
            @bridge.list([@bridge.value(5), @bridge.value(" id ")]),
            @bridge.list([@bridge.value(5), @bridge.value("")]),
            @bridge.list([@bridge.value(6), @bridge.value("yes")]),
          ]),
        ) {
        let group_1573 : @bridge.V = item_1563
        let v_index : @bridge.V = @bridge.get(group_1573, "0")
        let v_value : @bridge.V = @bridge.get(group_1573, "1")
        let v_a : @bridge.V = @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_args]),
          ]),
        )
        @bridge.put(v_a, @bridge.text(v_index), v_value) |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(
              @bridge.get(bindings, "prepareDerivedColumn"),
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_a]),
              ]),
            )
          }),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareDerivedColumn"), [
            @bridge.value("a,b\nx\n"),
            @bridge.value(","),
            @bridge.value("a"),
            @bridge.value(":"),
            @bridge.value("1"),
            @bridge.value("c"),
            @bridge.value(false),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("width"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
            @bridge.value("a;b\nx;y"),
            @bridge.value(";"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("separator"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareDerivedColumn"), [
            @bridge.value("a,a\nx,y\n"),
            @bridge.value(","),
            @bridge.value("a"),
            @bridge.value(":"),
            @bridge.value("1"),
            @bridge.value("c"),
            @bridge.value(false),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("distinct"),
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
      "bounds and stale review are enforced using actual output reparse",
    ),
    @bridge.value(() => {
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareDerivedColumn"),
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      let v_changed : @bridge.V = @bridge.list(
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      @bridge.put(
        v_changed,
        @bridge.text(@bridge.value(6)),
        @bridge.value(true),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(
            @bridge.get(bindings, "applyDerivedColumn"),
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
      let v_headers : @bridge.V = @bridge.call(
        @bridge.global("Array"),
        "from",
        [
          @bridge.object([("length", @bridge.value(32))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            @bridge.add(@bridge.value("c"), v_i)
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareDerivedColumn"), [
            @bridge.add(
              @bridge.add(
                @bridge.call(v_headers, "join", [@bridge.value(",")]),
                @bridge.value("\n"),
              ),
              @bridge.call(v_headers, "join", [@bridge.value(",")]),
            ),
            @bridge.value(","),
            @bridge.value("c0"),
            @bridge.value(":"),
            @bridge.value("1"),
            @bridge.value("extra"),
            @bridge.value(false),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("31"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareDerivedColumn"), [
            @bridge.add(
              @bridge.value("a\n"),
              @bridge.call(@bridge.value("x\n"), "repeat", [@bridge.value(101)]),
            ),
            @bridge.value(","),
            @bridge.value("a"),
            @bridge.value(":"),
            @bridge.value("1"),
            @bridge.value("b"),
            @bridge.value(false),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("100"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareDerivedColumn"), [
            @bridge.add(
              @bridge.value("a\n"),
              @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(270000)]),
            ),
            @bridge.value(","),
            @bridge.value("a"),
            @bridge.value(":"),
            @bridge.value("1"),
            @bridge.value("b"),
            @bridge.value(false),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("512 KiB"),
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
