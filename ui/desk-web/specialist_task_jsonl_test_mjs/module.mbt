///|
/// ui/rabbita-desk/specialist-task-jsonl.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "JSON Lines imports literal fields, reordered keys and escaped multiline strings into an editable table",
    ),
    @bridge.value(() => {
      let v_table : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseTaskJsonl"),
        [
          @bridge.value(
            "﻿{\"topic\":\"001.20 海😀\\nquote \\\"\",\"audience\":\"=1+2\"}\r\n{\"audience\":\"  reader  \",\"topic\":\"$& {{other}}\"}\r\n",
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_table, "headers"),
        @bridge.list([@bridge.value("topic"), @bridge.value("audience")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_table, "rows"), "map", [
          @bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "cells")),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value("001.20 海😀\nquote \""),
            @bridge.value("=1+2"),
          ]),
          @bridge.list([
            @bridge.value("$& {{other}}"),
            @bridge.value("  reader  "),
          ]),
        ]),
      ])
      |> ignore
      let v_form : @bridge.V = @bridge.object([
        ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
        ("template", @bridge.value("{{topic}} for {{audience}}")),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
            v_form,
            v_table,
            @bridge.object([]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Map"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
              v_form,
              v_table,
              @bridge.object([
                ("topic", @bridge.value(0)),
                ("audience", @bridge.value(1)),
              ]),
            ]),
            @bridge.text(@bridge.value(1)),
          ),
          "task",
        ),
        @bridge.value("$& {{other}} for   reader  "),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "JSONL refuses type coercion, duplicate decoded keys, malformed records and schema differences",
    ),
    @bridge.value(() => {
      for
        item_1025 in @bridge.entries(
          @bridge.list([
            @bridge.value(""),
            @bridge.value("{}"),
            @bridge.value("[]"),
            @bridge.value("{\"x\":1}"),
            @bridge.value("{\"x\":true}"),
            @bridge.value("{\"x\":null}"),
            @bridge.value("{\"x\":[]}"),
            @bridge.value("{\"x\":{}}"),
            @bridge.value("{\"x\":\"a\",\"x\":\"b\"}"),
            @bridge.value("{\"x\":\"a\",\"\\u0078\":\"b\"}"),
            @bridge.value("{\"x\":\"a\",}"),
            @bridge.value("{\"x\":\"a\"} garbage"),
            @bridge.value("{\"x\":\"a\"}\n\n"),
            @bridge.value("{\"x\":\"a\"}\n{\"y\":\"b\"}"),
            @bridge.value("{\"x\":\"a\"}\n{\"x\":\"b\",\"y\":\"c\"}"),
            @bridge.value("{\" \":\"a\"}"),
            @bridge.value("{\"x\":\"\\u0000\"}"),
          ]),
        ) {
        let v_value : @bridge.V = item_1025
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "parseTaskJsonl"), [v_value])
          }),
          v_value,
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "JSONL enforces bounded records, fields, byte size and decoded header uniqueness",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "parseTaskJsonl"), [
              @bridge.call(
                @bridge.call(
                  @bridge.invoke(@bridge.global("Array"), [@bridge.value(100)]),
                  "fill",
                  [@bridge.value("{\"x\":\"a\"}")],
                ),
                "join",
                [@bridge.value("\n")],
              ),
            ]),
            "rows",
          ),
          "length",
        ),
        @bridge.value(100),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseTaskJsonl"), [
            @bridge.call(
              @bridge.call(
                @bridge.invoke(@bridge.global("Array"), [@bridge.value(101)]),
                "fill",
                [@bridge.value("{\"x\":\"a\"}")],
              ),
              "join",
              [@bridge.value("\n")],
            ),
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
          @bridge.invoke(@bridge.get(bindings, "parseTaskJsonl"), [
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.call(@bridge.global("Object"), "fromEntries", [
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.object([("length", @bridge.value(33))]),
                  @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                    @bridge.list([
                      @bridge.add(@bridge.value("k"), v_i),
                      @bridge.value("v"),
                    ])
                  }),
                ]),
              ]),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("32"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseTaskJsonl"), [
            @bridge.add(
              @bridge.add(
                @bridge.value("{\"x\":\""),
                @bridge.call(@bridge.value("é"), "repeat", [
                  @bridge.value(262144),
                ]),
              ),
              @bridge.value("\"}"),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("512"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseTaskJsonl"), [
            @bridge.value("{\"x\":\"a\",\" x \":\"b\"}"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("distinct"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_table : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseTaskJsonl"),
        [
          @bridge.value(
            "{\"__proto__\":\"literal\",\"constructor\":\"also literal\"}",
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_table, "rows"),
            @bridge.text(@bridge.value(0)),
          ),
          "cells",
        ),
        @bridge.list([@bridge.value("literal"), @bridge.value("also literal")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
