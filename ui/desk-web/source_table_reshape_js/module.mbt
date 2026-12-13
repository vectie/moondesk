///|
/// ui/rabbita-desk/source-table-reshape.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_prepare_table_reshape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_table_reshape : Ref[@bridge.V] = Ref(@bridge.missing)
  // Current draft only. All cell values remain literal text; no type inference.
  v_prepare_table_reshape.val = @bridge.value((
    v_text : @bridge.V,
    v_separator : @bridge.V,
    v_measures : @bridge.V,
    v_variable_name : @bridge.V,
    v_value_name : @bridge.V,
  ) => {
    let v_headers : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_table : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "parseTaskCsv"),
      [v_text, v_separator],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [v_measures]),
                ),
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_measures, "length")))
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.construct(@bridge.global("Set"), [v_measures]),
                    "size",
                  ),
                  @bridge.get(v_measures, "length"),
                ),
              )
            },
          ),
          () => {
            @bridge.call(v_measures, "some", [
              @bridge.value((v_name : @bridge.V) => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_table, "headers"), "includes", [
                      v_name,
                    ]),
                  ),
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Select one or more exact, distinct measurement headers.",
          ),
        ]),
      )
    }
    let v_selected : @bridge.V = @bridge.call(
      @bridge.call(@bridge.get(v_table, "headers"), "map", [
        @bridge.value((v_name : @bridge.V, v_index : @bridge.V) => {
          @bridge.object([("name", v_name), ("index", v_index)])
        }),
      ]),
      "filter",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.call(v_measures, "includes", [@bridge.get(v_item, "name")])
        }),
      ],
    )
    let v_identifiers : @bridge.V = @bridge.call(
      @bridge.call(@bridge.get(v_table, "headers"), "map", [
        @bridge.value((v_name : @bridge.V, v_index : @bridge.V) => {
          @bridge.object([("name", v_name), ("index", v_index)])
        }),
      ]),
      "filter",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_measures, "includes", [@bridge.get(v_item, "name")]),
            ),
          )
        }),
      ],
    )
    for item_754 in @bridge.entries(@bridge.get(v_table, "rows")) {
      let v_row : @bridge.V = item_754
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_row, "cells"), "length"),
              @bridge.get(@bridge.get(v_table, "headers"), "length"),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Record " +
              @bridge.text(@bridge.get(v_row, "number")) +
              " has a different width from its header.",
            ),
          ]),
        )
      }
    }
    v_headers.val = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_identifiers, "map", [
            @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "name")),
          ]),
        ]),
        @bridge.list([v_variable_name]),
        @bridge.list([v_value_name]),
      ]),
    )
    if @bridge.truth(
        @bridge.call(@bridge.list([v_variable_name, v_value_name]), "some", [
          @bridge.value((v_name : @bridge.V) => {
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(@bridge.kind(v_name)),
                      @bridge.value("string"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.call(v_name, "trim", [])),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_name, "length"),
                      @bridge.value(200),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.call(v_name, "includes", [@bridge.value("\u{0000}")])
              },
            )
          }),
        ]),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Enter nonblank variable and value names of at most 200 characters without NUL.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(
              @bridge.construct(@bridge.global("Set"), [
                @bridge.call(v_headers.val, "map", [
                  @bridge.value((v_name : @bridge.V) => {
                    @bridge.call(v_name, "trim", [])
                  }),
                ]),
              ]),
              "size",
            ),
            @bridge.get(v_headers.val, "length"),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Variable and value names must be distinct from each other and retained identifier headers, including surrounding-space collisions.",
          ),
        ]),
      )
    }
    let v_count : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(@bridge.get(v_table, "rows"), "length")) *
      @bridge.number(@bridge.get(v_selected, "length")),
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_count,
            @bridge.get(@bridge.get(bindings, "taskCsvLimits"), "rows"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Reshape would produce " +
            @bridge.text(v_count) +
            " records; at most 100 output records are supported. Select fewer measurements.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_headers.val, "length"),
            @bridge.get(@bridge.get(bindings, "taskCsvLimits"), "columns"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Reshape supports at most 32 output columns, including variable and value.",
          ),
        ]),
      )
    }
    let v_encoder : @bridge.V = @bridge.construct(
      @bridge.global("TextEncoder"),
      [],
    )
    let v_cell_bytes : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      @bridge.add(
        @bridge.add(
          @bridge.get(@bridge.call(v_encoder, "encode", [v_value]), "length"),
          @bridge.value(2),
        ),
        @bridge.alternative(
          @bridge.get(
            @bridge.call(v_value, "match", [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\""),
                @bridge.value("g"),
              ]),
            ]),
            "length",
          ),
          () => @bridge.value(0),
        ),
      )
    })
    let v_framing_bytes : @bridge.V = @bridge.get(v_headers.val, "length")
    let mut v_bytes : @bridge.V = @bridge.call(v_headers.val, "reduce", [
      @bridge.value((v_total : @bridge.V, v_value : @bridge.V) => {
        @bridge.add(v_total, @bridge.invoke(v_cell_bytes, [v_value]))
      }),
      v_framing_bytes,
    ])
    for item_2192 in @bridge.entries(@bridge.get(v_table, "rows")) {
      let v_row : @bridge.V = item_2192
      let v_repeated_bytes : @bridge.V = @bridge.call(v_identifiers, "reduce", [
        @bridge.value((v_total : @bridge.V, v_item : @bridge.V) => {
          @bridge.add(
            v_total,
            @bridge.invoke(v_cell_bytes, [
              @bridge.get(
                @bridge.get(v_row, "cells"),
                @bridge.text(@bridge.get(v_item, "index")),
              ),
            ]),
          )
        }),
        v_framing_bytes,
      ])
      for item_2346 in @bridge.entries(v_selected) {
        let v_item : @bridge.V = item_2346
        ({
          v_bytes = @bridge.add(
            v_bytes,
            @bridge.add(
              @bridge.add(
                v_repeated_bytes,
                @bridge.invoke(v_cell_bytes, [@bridge.get(v_item, "name")]),
              ),
              @bridge.invoke(v_cell_bytes, [
                @bridge.get(
                  @bridge.get(v_row, "cells"),
                  @bridge.text(@bridge.get(v_item, "index")),
                ),
              ]),
            ),
          )
          v_bytes
        })
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_bytes,
            @bridge.get(@bridge.get(bindings, "taskCsvLimits"), "bytes"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Reshaped output would exceed 512 KiB. Use fewer measurements or a smaller draft.",
          ),
        ]),
      )
    }
    v_rows.val = @bridge.list([])
    for item_2615 in @bridge.entries(@bridge.get(v_table, "rows")) {
      let v_row : @bridge.V = item_2615
      for item_2651 in @bridge.entries(v_selected) {
        let v_item : @bridge.V = item_2651
        @bridge.call(v_rows.val, "push", [
          @bridge.object([
            ("sourceRecord", @bridge.get(v_row, "number")),
            ("measurement", @bridge.get(v_item, "name")),
            (
              "cells",
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(v_identifiers, "map", [
                      @bridge.value((v_identifier : @bridge.V) => {
                        @bridge.get(
                          @bridge.get(v_row, "cells"),
                          @bridge.text(@bridge.get(v_identifier, "index")),
                        )
                      }),
                    ]),
                  ]),
                  @bridge.list([@bridge.get(v_item, "name")]),
                  @bridge.list([
                    @bridge.get(
                      @bridge.get(v_row, "cells"),
                      @bridge.text(@bridge.get(v_item, "index")),
                    ),
                  ]),
                ]),
              ),
            ),
          ]),
        ])
        |> ignore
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
    let v_output : @bridge.V = @bridge.add(
      @bridge.call(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.list([v_headers.val]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_rows.val, "map", [
                  @bridge.value((v_row : @bridge.V) => {
                    @bridge.get(v_row, "cells")
                  }),
                ]),
              ]),
            ]),
          ),
          "map",
          [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.call(@bridge.call(v_row, "map", [v_quote]), "join", [
                v_separator,
              ])
            }),
          ],
        ),
        "join",
        [@bridge.value("\n")],
      ),
      @bridge.value("\n"),
    )
    let v_parsed : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "parseTaskCsv"),
      [v_output, v_separator],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.call(v_encoder, "encode", [v_output]),
                  "length",
                ),
                v_bytes,
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_parsed, "headers"),
                  ]),
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    v_headers.val,
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.call(@bridge.get(v_parsed, "rows"), "map", [
                    @bridge.value((v_row : @bridge.V) => {
                      @bridge.get(v_row, "cells")
                    }),
                  ]),
                ]),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.call(v_rows.val, "map", [
                    @bridge.value((v_row : @bridge.V) => {
                      @bridge.get(v_row, "cells")
                    }),
                  ]),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Prepared reshape did not round-trip through the table parser.",
          ),
        ]),
      )
    }
    return @bridge.object([
      ("text", v_text),
      ("separator", v_separator),
      (
        "measures",
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_measures]),
          ]),
        ),
      ),
      ("variableName", v_variable_name),
      ("valueName", v_value_name),
      ("output", v_output),
      ("count", v_count),
      ("bytes", v_bytes),
      (
        "preview",
        @bridge.object([("headers", v_headers.val), ("rows", v_rows.val)]),
      ),
    ])
  })
  v_apply_table_reshape.val = @bridge.variadic(
    @bridge.value((all_args : @bridge.V) => {
      let v_plan : @bridge.V = @bridge.get(all_args, "0")
      let v_args : @bridge.V = @bridge.call(all_args, "slice", [
        @bridge.value(1),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_plan))) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Preview the reshape first."),
          ]),
        )
      }
      let v_current : @bridge.V = @bridge.invoke(
        v_prepare_table_reshape.val,
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_plan]),
              @bridge.call(@bridge.global("JSON"), "stringify", [v_current]),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Draft or reshape settings changed. Preview again."),
          ]),
        )
      }
      return @bridge.get(v_current, "output")
    }),
  )
  @bridge.object([
    ("prepareTableReshape", v_prepare_table_reshape.val),
    ("applyTableReshape", v_apply_table_reshape.val),
  ])
}
