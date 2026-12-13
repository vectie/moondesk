///|
/// ui/rabbita-desk/specialist-task-jsonl.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_string_record : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_task_jsonl : Ref[@bridge.V] = Ref(@bridge.missing)
  // flattening must not silently erase distinctions in imported task inputs.
  v_string_record.val = @bridge.value((v_line : @bridge.V, v_number : @bridge.V) => {
    let mut v_offset : @bridge.V = @bridge.value(0)
    let v_fields : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_bad : @bridge.V = @bridge.value(() => {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "JSONL line " +
            @bridge.text(v_number) +
            " needs one nonempty object with distinct string keys and string values.",
          ),
        ]),
      )
    })
    let v_space : @bridge.V = @bridge.value(() => {
      while @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(v_offset, @bridge.get(v_line, "length"), "<"),
                ),
                () => {
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("[ \\t\\r]"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [@bridge.get(v_line, @bridge.text(v_offset))],
                  )
                },
              ),
            ) {
        ({
          let prior = v_offset
          ({
            v_offset = @bridge.add(v_offset, @bridge.value(1))
            v_offset
          })
          |> ignore
          prior
        })
        |> ignore
      }
      @bridge.missing
    })
    let v_take : @bridge.V = @bridge.value((v_char : @bridge.V) => {
      @bridge.invoke(v_space, []) |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(
                v_line,
                @bridge.text(
                  {
                    let prior = v_offset
                    ({
                      v_offset = @bridge.add(v_offset, @bridge.value(1))
                      v_offset
                    })
                    |> ignore
                    prior
                  },
                ),
              ),
              v_char,
            ),
          ),
        ) {
        @bridge.invoke(v_bad, []) |> ignore
      }
      @bridge.missing
    })
    let v_token : @bridge.V = @bridge.value(() => {
      @bridge.invoke(v_space, []) |> ignore
      let v_pattern : @bridge.V = @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value(
          "\"(?:[^\"\\\\\\u0000-\\u001f]|\\\\(?:[\"\\\\/bfnrt]|u[0-9a-fA-F]{4}))*\"",
        ),
        @bridge.value("y"),
      ])
      @bridge.put(v_pattern, "lastIndex", v_offset) |> ignore
      let v_match : @bridge.V = @bridge.call(v_pattern, "exec", [v_line])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_match))) {
        @bridge.invoke(v_bad, []) |> ignore
      }
      ({
        v_offset = @bridge.get(v_pattern, "lastIndex")
        v_offset
      })
      |> ignore
      return @bridge.call(@bridge.global("JSON"), "parse", [
        @bridge.get(v_match, @bridge.text(@bridge.value(0))),
      ])
    })
    @bridge.invoke(v_take, [@bridge.value("{")]) |> ignore
    while @bridge.truth(@bridge.value(true)) {
      let v_key : @bridge.V = @bridge.invoke(v_token, [])
      @bridge.invoke(v_take, [@bridge.value(":")]) |> ignore
      let v_value : @bridge.V = @bridge.invoke(v_token, [])
      if @bridge.truth(@bridge.call(v_fields, "has", [v_key])) {
        @bridge.invoke(v_bad, []) |> ignore
      }
      @bridge.call(v_fields, "set", [v_key, v_value]) |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_fields, "size"),
              @bridge.get(@bridge.get(bindings, "taskCsvLimits"), "columns"),
              ">",
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("JSONL supports at most 32 fields."),
          ]),
        )
      }
      @bridge.invoke(v_space, []) |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_line, @bridge.text(v_offset)),
              @bridge.value("}"),
            ),
          ),
        ) {
        ({
          let prior = v_offset
          ({
            v_offset = @bridge.add(v_offset, @bridge.value(1))
            v_offset
          })
          |> ignore
          prior
        })
        |> ignore
        break
      }
      @bridge.invoke(v_take, [@bridge.value(",")]) |> ignore
    }
    @bridge.invoke(v_space, []) |> ignore
    if @bridge.truth(
        @bridge.value(!@bridge.equal(v_offset, @bridge.get(v_line, "length"))),
      ) {
      @bridge.invoke(v_bad, []) |> ignore
    }
    return v_fields
  })
  v_parse_task_jsonl.val = @bridge.value((v_source : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_source)),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_source, "length"),
                  @bridge.get(@bridge.get(bindings, "taskCsvLimits"), "bytes"),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.call(
                    @bridge.construct(@bridge.global("TextEncoder"), []),
                    "encode",
                    [v_source],
                  ),
                  "length",
                ),
                @bridge.get(@bridge.get(bindings, "taskCsvLimits"), "bytes"),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose UTF-8 JSONL no larger than 512 KiB."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.call(v_source, "includes", [@bridge.value("\u{0000}")]),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("JSONL cannot contain NUL characters."),
        ]),
      )
    }
    let v_lines : @bridge.V = @bridge.call(
      @bridge.call(v_source, "replace", [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^\\uFEFF"),
          @bridge.value(""),
        ]),
        @bridge.value(""),
      ]),
      "split",
      [@bridge.value("\n")],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.call(v_lines, "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ]),
            @bridge.value(""),
          ),
        ),
      ) {
      @bridge.call(v_lines, "pop", []) |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_lines, "length"))),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_lines, "length"),
                @bridge.get(@bridge.get(bindings, "taskCsvLimits"), "rows"),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("JSONL needs 1 to 100 task records, one per line."),
        ]),
      )
    }
    let v_records : @bridge.V = @bridge.call(v_lines, "map", [
      @bridge.value((v_line : @bridge.V, v_index : @bridge.V) => {
        @bridge.invoke(v_string_record.val, [
          v_line,
          @bridge.add(v_index, @bridge.value(1)),
        ])
      }),
    ])
    let v_headers : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(
            @bridge.get(v_records, @bridge.text(@bridge.value(0))),
            "keys",
            [],
          ),
        ]),
      ]),
    )
    for item_1944 in @bridge.entries(@bridge.call(v_records, "entries", [])) {
      let group_1955 : @bridge.V = item_1944
      let v_index : @bridge.V = @bridge.get(group_1955, "0")
      let v_record : @bridge.V = @bridge.get(group_1955, "1")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_record, "size"),
                @bridge.get(v_headers, "length"),
              ),
            ),
            () => {
              @bridge.call(v_headers, "some", [
                @bridge.value((v_key : @bridge.V) => {
                  @bridge.value(
                    !@bridge.truth(@bridge.call(v_record, "has", [v_key])),
                  )
                }),
              ])
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "JSONL line " +
              @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
              " has different fields. Every record must name the same fields; use explicit empty strings for blank inputs.",
            ),
          ]),
        )
      }
    }
    let v_quote : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      @bridge.add(
        @bridge.add(
          @bridge.value("\""),
          @bridge.call(v_value, "replaceAll", [
            @bridge.value("\""),
            @bridge.value("\"\""),
          ]),
        ),
        @bridge.value("\""),
      )
    })
    let v_csv_source : @bridge.V = @bridge.add(
      @bridge.call(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.list([v_headers]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_records, "map", [
                  @bridge.value((v_record : @bridge.V) => {
                    @bridge.call(v_headers, "map", [
                      @bridge.value((v_key : @bridge.V) => {
                        @bridge.call(v_record, "get", [v_key])
                      }),
                    ])
                  }),
                ]),
              ]),
            ]),
          ),
          "map",
          [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.call(@bridge.call(v_row, "map", [v_quote]), "join", [
                @bridge.value(","),
              ])
            }),
          ],
        ),
        "join",
        [@bridge.value("\n")],
      ),
      @bridge.value("\n"),
    )
    let v_table : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "parseTaskCsv"),
      [v_csv_source],
    )
    return {
      let object_2646 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_2646, v_table])
      |> ignore
      @bridge.put(object_2646, "source", v_csv_source) |> ignore
      object_2646
    }
  })
  @bridge.object([("parseTaskJsonl", v_parse_task_jsonl.val)])
}
