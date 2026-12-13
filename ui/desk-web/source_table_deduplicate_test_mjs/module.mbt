///|
/// ui/rabbita-desk/source-table-deduplicate.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "first/last preserve original order, exact keys and full conflicting records",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "id,name\n001,old\n1,one\n001,new\n 001,space\nA,upper\na,lower\n",
      )
      let v_first : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepare"),
        [
          v_text,
          @bridge.value(","),
          @bridge.list([@bridge.value("id")]),
          @bridge.value("first"),
        ],
      )
      let v_last : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepare"),
        [
          v_text,
          @bridge.value(","),
          @bridge.list([@bridge.value("id")]),
          @bridge.value("last"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(@bridge.get(v_first, "preview"), "removed"),
          "map",
          [@bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "number"))],
        ),
        @bridge.list([@bridge.value(4)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(@bridge.get(v_last, "preview"), "retained"),
          "map",
          [@bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "number"))],
        ),
        @bridge.list([
          @bridge.value(3),
          @bridge.value(4),
          @bridge.value(5),
          @bridge.value(6),
          @bridge.value(7),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(@bridge.get(v_last, "preview"), "duplicates"),
          @bridge.text(@bridge.value(0)),
        ),
        @bridge.object([
          ("key", @bridge.list([@bridge.value("001")])),
          (
            "records",
            @bridge.list([
              @bridge.object([
                ("number", @bridge.value(2)),
                (
                  "cells",
                  @bridge.list([@bridge.value("001"), @bridge.value("old")]),
                ),
              ]),
              @bridge.object([
                ("number", @bridge.value(4)),
                (
                  "cells",
                  @bridge.list([@bridge.value("001"), @bridge.value("new")]),
                ),
              ]),
            ]),
          ),
          ("keep", @bridge.value(4)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "apply"), [
          v_last,
          v_text,
          @bridge.value(","),
          @bridge.list([@bridge.value("id")]),
          @bridge.value("last"),
        ]),
        @bridge.get(v_last, "output"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
              @bridge.get(v_last, "output"),
            ]),
            "rows",
          ),
          "map",
          [
            @bridge.value((v_r : @bridge.V) => {
              @bridge.get(
                @bridge.get(v_r, "cells"),
                @bridge.text(@bridge.value(0)),
              )
            }),
          ],
        ),
        @bridge.list([
          @bridge.value("1"),
          @bridge.value("001"),
          @bridge.value(" 001"),
          @bridge.value("A"),
          @bridge.value("a"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(
              @bridge.get(
                @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
                  @bridge.get(v_last, "output"),
                ]),
                "rows",
              ),
              "map",
              [
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.get(
                    @bridge.get(v_r, "cells"),
                    @bridge.text(@bridge.value(0)),
                  )
                }),
              ],
            ),
          ]),
          "size",
        ),
        @bridge.value(5),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "composite tuple keys, quoted multiline CSV and TSV keep exact values",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "a\tb\tv\n\"a|b\"\tc\t\"old\nvalue\"\na\t\"b|c\"\tdistinct\n\"a|b\"\tc\t\"new \"\"quoted\"\"\"\n",
      )
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepare"),
        [
          v_text,
          @bridge.value("\t"),
          @bridge.list([@bridge.value("a"), @bridge.value("b")]),
          @bridge.value("last"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(@bridge.get(v_plan, "preview"), "removed"),
          @bridge.text(@bridge.value(0)),
        ),
        @bridge.object([
          ("number", @bridge.value(2)),
          (
            "cells",
            @bridge.list([
              @bridge.value("a|b"),
              @bridge.value("c"),
              @bridge.value("old\nvalue"),
            ]),
          ),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
              @bridge.get(v_plan, "output"),
              @bridge.value("\t"),
            ]),
            "rows",
          ),
          "map",
          [@bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "cells"))],
        ),
        @bridge.list([
          @bridge.list([
            @bridge.value("a"),
            @bridge.value("b|c"),
            @bridge.value("distinct"),
          ]),
          @bridge.list([
            @bridge.value("a|b"),
            @bridge.value("c"),
            @bridge.value("new \"quoted\""),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_plan, "output"), "includes", [
          @bridge.value("\r"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "blank tuple components are visible unresolved and always retained",
    ),
    @bridge.value(() => {
      let v_p : @bridge.V = @bridge.invoke(@bridge.get(bindings, "prepare"), [
        @bridge.value("id,v\n,x\n ,y\n,z\na,1\na,2\n"),
        @bridge.value(","),
        @bridge.list([@bridge.value("id")]),
        @bridge.value("first"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(@bridge.get(v_p, "preview"), "unresolvedBlankKeys"),
          "map",
          [@bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "number"))],
        ),
        @bridge.list([@bridge.value(2), @bridge.value(3), @bridge.value(4)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_p, "preview"), "retained"),
          "length",
        ),
        @bridge.value(4),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.get(v_p, "preview"), "removed"),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "invalid selection, malformed widths, limits and stale settings reject",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value("id,v\na,1\na,2\n")
      let v_p : @bridge.V = @bridge.invoke(@bridge.get(bindings, "prepare"), [
        v_text,
        @bridge.value(","),
        @bridge.list([@bridge.value("id")]),
        @bridge.value("first"),
      ])
      for
        item_1987 in @bridge.entries(
          @bridge.list([
            @bridge.list([]),
            @bridge.list([@bridge.value("missing")]),
            @bridge.list([@bridge.value("id"), @bridge.value("id")]),
          ]),
        ) {
        let v_keys : @bridge.V = item_1987
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "prepare"), [
              v_text,
              @bridge.value(","),
              v_keys,
              @bridge.value("first"),
            ])
          }),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepare"), [
            v_text,
            @bridge.value(","),
            @bridge.list([@bridge.value("id")]),
            @bridge.value("auto"),
          ])
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepare"), [
            @bridge.value("id,v\na\n"),
            @bridge.value(","),
            @bridge.list([@bridge.value("id")]),
            @bridge.value("first"),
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
          @bridge.invoke(@bridge.get(bindings, "prepare"), [
            @bridge.add(
              @bridge.value("id\n"),
              @bridge.call(@bridge.value("a\n"), "repeat", [@bridge.value(101)]),
            ),
            @bridge.value(","),
            @bridge.list([@bridge.value("id")]),
            @bridge.value("first"),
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
          @bridge.invoke(@bridge.get(bindings, "apply"), [
            v_p,
            v_text,
            @bridge.value(","),
            @bridge.list([@bridge.value("id")]),
            @bridge.value("last"),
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
          @bridge.invoke(@bridge.get(bindings, "apply"), [
            v_p,
            @bridge.add(v_text, @bridge.value("b,3\n")),
            @bridge.value(","),
            @bridge.list([@bridge.value("id")]),
            @bridge.value("first"),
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
