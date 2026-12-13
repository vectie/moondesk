///|
/// ui/rabbita-desk/source-table-derive.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_prepare_derived_column : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_derived_column : Ref[@bridge.V] = Ref(@bridge.missing)
  v_prepare_derived_column.val = @bridge.value((
    v_text : @bridge.V,
    v_separator : @bridge.V,
    v_source_header : @bridge.V,
    v_delimiter : @bridge.V,
    v_part : @bridge.V,
    v_name : @bridge.V,
    v_trim : @bridge.V,
  ) => {
    let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_table : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "parseTaskCsv"),
      [v_text, v_separator],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.get(v_table, "headers"), "includes", [
              v_source_header,
            ]),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose an exact existing source column name."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_delimiter)),
                @bridge.value("string"),
              ),
            ),
            () => @bridge.value(!@bridge.truth(v_delimiter)),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_delimiter, "length"),
                @bridge.value(200),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Use a nonempty literal delimiter up to 200 characters.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^[1-9]\\d{0,5}$"),
                @bridge.value(""),
              ]),
              "test",
              [@bridge.invoke(@bridge.global("String"), [v_part])],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Part must be a positive one-based integer up to 999999.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.value(@bridge.kind(v_trim)),
            @bridge.value("boolean"),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Trim must be an explicit checkbox choice."),
        ]),
      )
    }
    if @bridge.truth(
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
                @bridge.value(!@bridge.truth(@bridge.call(v_name, "trim", [])))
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
            @bridge.call(@bridge.get(v_table, "headers"), "some", [
              @bridge.value((v_h : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_h, "trim", []),
                    @bridge.call(v_name, "trim", []),
                  ),
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Use a new nonblank column name up to 200 characters."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(@bridge.get(v_table, "headers"), "length"),
            @bridge.value(32),
            ">=",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "At most 31 input columns can receive a derived column (32 total).",
          ),
        ]),
      )
    }
    let v_index : @bridge.V = @bridge.call(
      @bridge.get(v_table, "headers"),
      "indexOf",
      [v_source_header],
    )
    let v_cells : @bridge.V = @bridge.list([])
    for item_1054 in @bridge.entries(@bridge.get(v_table, "rows")) {
      let v_row : @bridge.V = item_1054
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
      let v_selected : @bridge.V = @bridge.or_else(
        @bridge.get(
          @bridge.call(
            @bridge.get(@bridge.get(v_row, "cells"), @bridge.text(v_index)),
            "split",
            [v_delimiter],
          ),
          @bridge.text(
            @bridge.value(
              @bridge.number(@bridge.invoke(@bridge.global("Number"), [v_part])) -
              @bridge.number(@bridge.value(1)),
            ),
          ),
        ),
        () => @bridge.value(""),
      )
      @bridge.call(v_cells, "push", [
        if @bridge.truth(v_trim) {
          @bridge.call(v_selected, "trim", [])
        } else {
          v_selected
        },
      ])
      |> ignore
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
    v_rows.val = @bridge.list(
      @bridge.spread([
        @bridge.list([
          @bridge.call(@bridge.get(v_table, "headers"), "concat", [v_name]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(@bridge.get(v_table, "rows"), "map", [
            @bridge.value((v_row : @bridge.V, v_i : @bridge.V) => {
              @bridge.call(@bridge.get(v_row, "cells"), "concat", [
                @bridge.get(v_cells, @bridge.text(v_i)),
              ])
            }),
          ]),
        ]),
      ]),
    )
    let v_output : @bridge.V = @bridge.add(
      @bridge.call(
        @bridge.call(v_rows.val, "map", [
          @bridge.value((v_row : @bridge.V) => {
            @bridge.call(@bridge.call(v_row, "map", [v_quote]), "join", [
              v_separator,
            ])
          }),
        ]),
        "join",
        [@bridge.value("\n")],
      ),
      @bridge.value("\n"),
    )
    let v_reparsed : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "parseTaskCsv"),
      [v_output, v_separator],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_reparsed, "headers"),
              ]),
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_rows.val, @bridge.text(@bridge.value(0))),
              ]),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.call(@bridge.get(v_reparsed, "rows"), "map", [
                    @bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "cells")),
                  ]),
                ]),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.call(v_rows.val, "slice", [@bridge.value(1)]),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Prepared output did not round-trip through the table parser.",
          ),
        ]),
      )
    }
    return @bridge.object([
      ("text", v_text),
      ("output", v_output),
      ("separator", v_separator),
      ("sourceHeader", v_source_header),
      ("delimiter", v_delimiter),
      ("part", @bridge.invoke(@bridge.global("String"), [v_part])),
      ("name", v_name),
      ("trim", v_trim),
      ("count", @bridge.get(v_cells, "length")),
      (
        "preview",
        @bridge.call(
          @bridge.call(@bridge.get(v_table, "rows"), "slice", [
            @bridge.value(0),
            @bridge.value(10),
          ]),
          "map",
          [
            @bridge.value((v_row : @bridge.V, v_i : @bridge.V) => {
              @bridge.object([
                ("record", @bridge.add(v_i, @bridge.value(1))),
                (
                  "original",
                  @bridge.get(
                    @bridge.get(v_row, "cells"),
                    @bridge.text(v_index),
                  ),
                ),
                ("derived", @bridge.get(v_cells, @bridge.text(v_i))),
              ])
            }),
          ],
        ),
      ),
    ])
  })
  v_apply_derived_column.val = @bridge.variadic(
    @bridge.value((all_args : @bridge.V) => {
      let v_plan : @bridge.V = @bridge.get(all_args, "0")
      let v_args : @bridge.V = @bridge.call(all_args, "slice", [
        @bridge.value(1),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_plan))) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Preview the derived column first."),
          ]),
        )
      }
      let v_current : @bridge.V = @bridge.invoke(
        v_prepare_derived_column.val,
        @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_args])]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_current]),
              @bridge.call(@bridge.global("JSON"), "stringify", [v_plan]),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Draft or column settings changed. Preview again."),
          ]),
        )
      }
      return @bridge.get(v_current, "output")
    }),
  )
  @bridge.object([
    ("prepareDerivedColumn", v_prepare_derived_column.val),
    ("applyDerivedColumn", v_apply_derived_column.val),
  ])
}
