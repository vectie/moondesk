///|
/// ui/rabbita-desk/source-table-reshape.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "wide to long keeps identifiers and uses row-major, source-column order",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "account,Jan,Feb\n001,10,20\n002,30,40\n",
      )
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareTableReshape"),
        [
          v_text,
          @bridge.value(","),
          @bridge.list([@bridge.value("Feb"), @bridge.value("Jan")]),
          @bridge.value("month"),
          @bridge.value("amount"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "text"),
        v_text,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(@bridge.get(v_plan, "preview"), "headers"),
        @bridge.list([
          @bridge.value("account"),
          @bridge.value("month"),
          @bridge.value("amount"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(@bridge.get(v_plan, "preview"), "rows"),
          "map",
          [@bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "cells"))],
        ),
        @bridge.list([
          @bridge.list([
            @bridge.value("001"),
            @bridge.value("Jan"),
            @bridge.value("10"),
          ]),
          @bridge.list([
            @bridge.value("001"),
            @bridge.value("Feb"),
            @bridge.value("20"),
          ]),
          @bridge.list([
            @bridge.value("002"),
            @bridge.value("Jan"),
            @bridge.value("30"),
          ]),
          @bridge.list([
            @bridge.value("002"),
            @bridge.value("Feb"),
            @bridge.value("40"),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(@bridge.get(v_plan, "preview"), "rows"),
          "map",
          [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.get(v_row, "sourceRecord")
            }),
          ],
        ),
        @bridge.list([
          @bridge.value(2),
          @bridge.value(2),
          @bridge.value(3),
          @bridge.value(3),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "applyTableReshape"), [
          v_plan,
          v_text,
          @bridge.value(","),
          @bridge.list([@bridge.value("Feb"), @bridge.value("Jan")]),
          @bridge.value("month"),
          @bridge.value("amount"),
        ]),
        @bridge.get(v_plan, "output"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "CSV round-trip preserves quoted multiline, quotes, commas, blanks, zeros and formula text",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "id,Jan,Feb\r\n\"00,1\",\"line1\r\nline2\",\"\"\r\n001,\"=1+1\",\"say \"\"hi\"\"\"\r\n001,,+42\r\n",
      )
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareTableReshape"),
        [
          v_text,
          @bridge.value(","),
          @bridge.list([@bridge.value("Jan"), @bridge.value("Feb")]),
          @bridge.value("measurement"),
          @bridge.value("literal"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
              @bridge.get(v_plan, "output"),
            ]),
            "rows",
          ),
          "map",
          [@bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "cells"))],
        ),
        @bridge.list([
          @bridge.list([
            @bridge.value("00,1"),
            @bridge.value("Jan"),
            @bridge.value("line1\r\nline2"),
          ]),
          @bridge.list([
            @bridge.value("00,1"),
            @bridge.value("Feb"),
            @bridge.value(""),
          ]),
          @bridge.list([
            @bridge.value("001"),
            @bridge.value("Jan"),
            @bridge.value("=1+1"),
          ]),
          @bridge.list([
            @bridge.value("001"),
            @bridge.value("Feb"),
            @bridge.value("say \"hi\""),
          ]),
          @bridge.list([
            @bridge.value("001"),
            @bridge.value("Jan"),
            @bridge.value(""),
          ]),
          @bridge.list([
            @bridge.value("001"),
            @bridge.value("Feb"),
            @bridge.value("+42"),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_plan, "bytes"),
        @bridge.get(
          @bridge.call(
            @bridge.construct(@bridge.global("TextEncoder"), []),
            "encode",
            [@bridge.get(v_plan, "output")],
          ),
          "length",
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "TSV preserves Unicode and quoted tabs and supports selecting every column",
    ),
    @bridge.value(() => {
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareTableReshape"),
        [
          @bridge.value("﻿猫\t月\n\"一\t二\"\t😀\n\t001\n"),
          @bridge.value("\t"),
          @bridge.list([@bridge.value("月"), @bridge.value("猫")]),
          @bridge.value("項目"),
          @bridge.value("値"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(@bridge.get(v_plan, "preview"), "headers"),
        @bridge.list([@bridge.value("項目"), @bridge.value("値")]),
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
          [@bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "cells"))],
        ),
        @bridge.list([
          @bridge.list([@bridge.value("猫"), @bridge.value("一\t二")]),
          @bridge.list([@bridge.value("月"), @bridge.value("😀")]),
          @bridge.list([@bridge.value("猫"), @bridge.value("")]),
          @bridge.list([@bridge.value("月"), @bridge.value("001")]),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "measure names match exactly and reject missing, repeated and empty selections",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value("id, Jan ,jan\na,1,2\n")
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
              v_text,
              @bridge.value(","),
              @bridge.list([@bridge.value(" Jan ")]),
              @bridge.value("month"),
              @bridge.value("amount"),
            ]),
            "preview",
          ),
          "headers",
        ),
        @bridge.list([
          @bridge.value("id"),
          @bridge.value("jan"),
          @bridge.value("month"),
          @bridge.value("amount"),
        ]),
      ])
      |> ignore
      for
        item_2115 in @bridge.entries(
          @bridge.list([
            @bridge.list([]),
            @bridge.list([@bridge.value("Jan")]),
            @bridge.list([@bridge.value("JAN")]),
            @bridge.list([@bridge.value(" Jan "), @bridge.value(" Jan ")]),
            @bridge.list([@bridge.value("missing")]),
            @bridge.null_value,
            @bridge.list([@bridge.value(0)]),
          ]),
        ) {
        let v_names : @bridge.V = item_2115
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
              v_text,
              @bridge.value(","),
              v_names,
              @bridge.value("month"),
              @bridge.value("amount"),
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("exact, distinct"),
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
      "output names are explicit, bounded and collision checked against retained headers",
    ),
    @bridge.value(() => {
      let v_prepare : @bridge.V = @bridge.value((
        v_variable : @bridge.V,
        v_value : @bridge.V,
      ) => {
        @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
          @bridge.value("id,Jan\na,1\n"),
          @bridge.value(","),
          @bridge.list([@bridge.value("Jan")]),
          v_variable,
          v_value,
        ])
      })
      for
        item_2510 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value(""), @bridge.value("value")]),
            @bridge.list([@bridge.value("x"), @bridge.value(" ")]),
            @bridge.list([@bridge.null_value, @bridge.value("x")]),
            @bridge.list([
              @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(201)]),
              @bridge.value("x"),
            ]),
            @bridge.list([@bridge.value("a\u{0000}"), @bridge.value("x")]),
          ]),
        ) {
        let v_names : @bridge.V = item_2510
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(
              v_prepare,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_names]),
              ]),
            )
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("nonblank"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      for
        item_2663 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("id"), @bridge.value("x")]),
            @bridge.list([@bridge.value(" id "), @bridge.value("x")]),
            @bridge.list([@bridge.value("x"), @bridge.value("x")]),
            @bridge.list([@bridge.value("x"), @bridge.value(" x ")]),
          ]),
        ) {
        let v_names : @bridge.V = item_2663
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(
              v_prepare,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_names]),
              ]),
            )
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("distinct"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_prepare, [
              @bridge.value("Jan"),
              @bridge.value("value"),
            ]),
            "preview",
          ),
          "headers",
        ),
        @bridge.list([
          @bridge.value("id"),
          @bridge.value("Jan"),
          @bridge.value("value"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "rejects malformed, ragged, duplicate, empty, excessive and NUL input without mutation",
    ),
    @bridge.value(() => {
      for
        item_2981 in @bridge.entries(
          @bridge.list([
            @bridge.value("id,Jan\n\"oops"),
            @bridge.value("id,Jan\na\n"),
            @bridge.value("id,Jan\na,1,2\n"),
            @bridge.value("id,id\na,1\n"),
            @bridge.value("id,Jan\n"),
            @bridge.value("id,Jan\na,\u{0000}\n"),
            @bridge.add(
              @bridge.value("id,Jan\n"),
              @bridge.call(@bridge.value("a,1\n"), "repeat", [
                @bridge.value(101),
              ]),
            ),
            @bridge.add(
              @bridge.value("id,Jan\na,"),
              @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(524288)]),
            ),
          ]),
        ) {
        let v_text : @bridge.V = item_2981
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
              v_text,
              @bridge.value(","),
              @bridge.list([@bridge.value("Jan")]),
              @bridge.value("m"),
              @bridge.value("v"),
            ])
          }),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
            @bridge.value("id,Jan\na,1\n"),
            @bridge.value(";"),
            @bridge.list([@bridge.value("Jan")]),
            @bridge.value("m"),
            @bridge.value("v"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("separator"),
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
      "preflights expansion at exact 100-record and 32-column boundaries",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
            @bridge.add(
              @bridge.value("id,a,b\n"),
              @bridge.call(@bridge.value("x,1,2\n"), "repeat", [
                @bridge.value(50),
              ]),
            ),
            @bridge.value(","),
            @bridge.list([@bridge.value("a"), @bridge.value("b")]),
            @bridge.value("m"),
            @bridge.value("v"),
          ]),
          "count",
        ),
        @bridge.value(100),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
            @bridge.add(
              @bridge.value("id,a,b\n"),
              @bridge.call(@bridge.value("x,1,2\n"), "repeat", [
                @bridge.value(51),
              ]),
            ),
            @bridge.value(","),
            @bridge.list([@bridge.value("a"), @bridge.value("b")]),
            @bridge.value("m"),
            @bridge.value("v"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("102 records"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_headers : @bridge.V = @bridge.call(
        @bridge.global("Array"),
        "from",
        [
          @bridge.object([("length", @bridge.value(32))]),
          @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
            @bridge.add(@bridge.value("c"), v_index)
          }),
        ],
      )
      let v_text : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.call(v_headers, "join", [@bridge.value(",")]),
            @bridge.value("\n"),
          ),
          @bridge.call(
            @bridge.call(v_headers, "map", [
              @bridge.value(() => @bridge.value("x")),
            ]),
            "join",
            [@bridge.value(",")],
          ),
        ),
        @bridge.value("\n"),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
            v_text,
            @bridge.value(","),
            @bridge.list([@bridge.value("c31")]),
            @bridge.value("m"),
            @bridge.value("v"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("32 output columns"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
                v_text,
                @bridge.value(","),
                @bridge.list([@bridge.value("c30"), @bridge.value("c31")]),
                @bridge.value("m"),
                @bridge.value("v"),
              ]),
              "preview",
            ),
            "headers",
          ),
          "length",
        ),
        @bridge.value(32),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "preflights UTF-8 expansion and quoting before building the expanded output",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.value("id,a,b\n"),
          @bridge.call(@bridge.value("界"), "repeat", [@bridge.value(90000)]),
        ),
        @bridge.value(",1,2\n"),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.call(
                @bridge.construct(@bridge.global("TextEncoder"), []),
                "encode",
                [v_text],
              ),
              "length",
            ),
            @bridge.value(524288),
            "<",
          ),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
            v_text,
            @bridge.value(","),
            @bridge.list([@bridge.value("a"), @bridge.value("b")]),
            @bridge.value("m"),
            @bridge.value("v"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("output would exceed 512 KiB"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_quote_heavy : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.value("id,a\n\""),
          @bridge.call(@bridge.value("\"\""), "repeat", [@bridge.value(262130)]),
        ),
        @bridge.value("\",1\n"),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.call(
                @bridge.construct(@bridge.global("TextEncoder"), []),
                "encode",
                [v_quote_heavy],
              ),
              "length",
            ),
            @bridge.value(524288),
            "<",
          ),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
            v_quote_heavy,
            @bridge.value(","),
            @bridge.list([@bridge.value("a")]),
            @bridge.value("measurement"),
            @bridge.value("value"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("output would exceed 512 KiB"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("accepts exact 512 KiB output and rejects the next byte"),
    @bridge.value(() => {
      let v_framing : @bridge.V = @bridge.value(
        "\"id\",\"m\",\"v\"\n\"\",\"a\",\"1\"\n",
      )
      let v_identifier : @bridge.V = @bridge.call(
        @bridge.value("x"),
        "repeat",
        [
          @bridge.value(
            @bridge.number(@bridge.value(524288)) -
            @bridge.number(
              @bridge.get(
                @bridge.call(
                  @bridge.construct(@bridge.global("TextEncoder"), []),
                  "encode",
                  [v_framing],
                ),
                "length",
              ),
            ),
          ),
        ],
      )
      let v_text : @bridge.V = @bridge.add(
        @bridge.add(@bridge.value("id,a\n"), v_identifier),
        @bridge.value(",1\n"),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
            v_text,
            @bridge.value(","),
            @bridge.list([@bridge.value("a")]),
            @bridge.value("m"),
            @bridge.value("v"),
          ]),
          "bytes",
        ),
        @bridge.value(524288),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "prepareTableReshape"), [
            @bridge.add(
              @bridge.add(@bridge.value("id,a\n"), v_identifier),
              @bridge.value("x,1\n"),
            ),
            @bridge.value(","),
            @bridge.list([@bridge.value("a")]),
            @bridge.value("m"),
            @bridge.value("v"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("output would exceed 512 KiB"),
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
      "Apply rejects stale input, names, selection, delimiter and tampered preview",
    ),
    @bridge.value(() => {
      let v_args : @bridge.V = @bridge.list([
        @bridge.value("id,a,b\nx,1,2\n"),
        @bridge.value(","),
        @bridge.list([@bridge.value("a"), @bridge.value("b")]),
        @bridge.value("m"),
        @bridge.value("v"),
      ])
      let v_plan : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "prepareTableReshape"),
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(
            @bridge.get(bindings, "applyTableReshape"),
            @bridge.spread([
              @bridge.list([@bridge.null_value]),
              @bridge.call(@bridge.global("Array"), "from", [v_args]),
            ]),
          )
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Preview"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      for
        item_5292 in @bridge.entries(
          @bridge.list([
            @bridge.list(
              @bridge.spread([
                @bridge.list([
                  @bridge.add(
                    @bridge.get(v_args, @bridge.text(@bridge.value(0))),
                    @bridge.value("y,3,4\n"),
                  ),
                ]),
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_args, "slice", [@bridge.value(1)]),
                ]),
              ]),
            ),
            @bridge.list([
              @bridge.get(v_args, @bridge.text(@bridge.value(0))),
              @bridge.value(","),
              @bridge.list([@bridge.value("a")]),
              @bridge.value("m"),
              @bridge.value("v"),
            ]),
            @bridge.list([
              @bridge.get(v_args, @bridge.text(@bridge.value(0))),
              @bridge.value(","),
              @bridge.list([@bridge.value("b"), @bridge.value("a")]),
              @bridge.value("m"),
              @bridge.value("v"),
            ]),
            @bridge.list([
              @bridge.get(v_args, @bridge.text(@bridge.value(0))),
              @bridge.value(","),
              @bridge.list([@bridge.value("a"), @bridge.value("b")]),
              @bridge.value("month"),
              @bridge.value("v"),
            ]),
            @bridge.list([
              @bridge.get(v_args, @bridge.text(@bridge.value(0))),
              @bridge.value("\t"),
              @bridge.list([@bridge.value("a"), @bridge.value("b")]),
              @bridge.value("m"),
              @bridge.value("v"),
            ]),
          ]),
        ) {
        let v_next : @bridge.V = item_5292
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(
              @bridge.get(bindings, "applyTableReshape"),
              @bridge.spread([
                @bridge.list([v_plan]),
                @bridge.call(@bridge.global("Array"), "from", [v_next]),
              ]),
            )
          }),
        ])
        |> ignore
      }
      let v_tampered : @bridge.V = @bridge.invoke(
        @bridge.global("structuredClone"),
        [v_plan],
      )
      @bridge.put(v_tampered, "output", @bridge.value("unreviewed")) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(
            @bridge.get(bindings, "applyTableReshape"),
            @bridge.spread([
              @bridge.list([v_tampered]),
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
