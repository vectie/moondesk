///|
/// ui/rabbita-desk/source-table-deduplicate.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_prepare_duplicate_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_duplicate_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  // Exact text tuples: never trim, coerce, or join keys with an ambiguous separator.
  v_prepare_duplicate_keys.val = @bridge.value((
    v_text : @bridge.V,
    v_separator : @bridge.V,
    v_headers : @bridge.V,
    v_policy : @bridge.V,
  ) => {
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
                  @bridge.call(@bridge.global("Array"), "isArray", [v_headers]),
                ),
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_headers, "length")))
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.construct(@bridge.global("Set"), [v_headers]),
                    "size",
                  ),
                  @bridge.get(v_headers, "length"),
                ),
              )
            },
          ),
          () => {
            @bridge.call(v_headers, "some", [
              @bridge.value((v_h : @bridge.V) => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_table, "headers"), "includes", [
                      v_h,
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
          @bridge.value("Select one or more exact, distinct key headers."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([@bridge.value("first"), @bridge.value("last")]),
              "includes",
              [v_policy],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose keep first or keep last explicitly."),
        ]),
      )
    }
    let v_indices : @bridge.V = @bridge.call(v_headers, "map", [
      @bridge.value((v_h : @bridge.V) => {
        @bridge.call(@bridge.get(v_table, "headers"), "indexOf", [v_h])
      }),
    ])
    let v_groups : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_blank : @bridge.V = @bridge.list([])
    for item_670 in @bridge.entries(@bridge.get(v_table, "rows")) {
      let v_row : @bridge.V = item_670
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
      let v_key : @bridge.V = @bridge.call(v_indices, "map", [
        @bridge.value((v_i : @bridge.V) => {
          @bridge.get(@bridge.get(v_row, "cells"), @bridge.text(v_i))
        }),
      ])
      if @bridge.truth(
          @bridge.call(v_key, "some", [
            @bridge.value((v_value : @bridge.V) => {
              @bridge.value(!@bridge.truth(@bridge.call(v_value, "trim", [])))
            }),
          ]),
        ) {
        @bridge.call(v_blank, "push", [v_row]) |> ignore
        continue
      }
      let v_encoded : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [v_key],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_groups, "has", [v_encoded])),
          ),
        ) {
        @bridge.call(v_groups, "set", [
          v_encoded,
          @bridge.object([("key", v_key), ("records", @bridge.list([]))]),
        ])
        |> ignore
      }
      @bridge.call(
        @bridge.get(@bridge.call(v_groups, "get", [v_encoded]), "records"),
        "push",
        [v_row],
      )
      |> ignore
    }
    let v_duplicates : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_groups, "values", []),
          ]),
        ]),
      ),
      "filter",
      [
        @bridge.value((v_g : @bridge.V) => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_g, "records"), "length"),
              @bridge.value(1),
              ">",
            ),
          )
        }),
      ],
    )
    let v_removed : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    for item_1206 in @bridge.entries(v_duplicates) {
      let v_group : @bridge.V = item_1206
      @bridge.put(
        v_group,
        "keep",
        @bridge.get(
          @bridge.get(
            @bridge.get(v_group, "records"),
            @bridge.text(
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_policy, @bridge.value("first"))),
                ) {
                @bridge.value(0)
              } else {
                @bridge.value(
                  @bridge.number(
                    @bridge.get(@bridge.get(v_group, "records"), "length"),
                  ) -
                  @bridge.number(@bridge.value(1)),
                )
              },
            ),
          ),
          "number",
        ),
      )
      |> ignore
      for item_1333 in @bridge.entries(@bridge.get(v_group, "records")) {
        let v_row : @bridge.V = item_1333
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_row, "number"),
                @bridge.get(v_group, "keep"),
              ),
            ),
          ) {
          @bridge.call(v_removed, "add", [@bridge.get(v_row, "number")])
          |> ignore
        }
      }
    }
    let v_retained : @bridge.V = @bridge.call(
      @bridge.get(v_table, "rows"),
      "filter",
      [
        @bridge.value((v_row : @bridge.V) => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_removed, "has", [@bridge.get(v_row, "number")]),
            ),
          )
        }),
      ],
    )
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
              @bridge.list([@bridge.get(v_table, "headers")]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_retained, "map", [
                  @bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "cells")),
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
        @bridge.value(
          !@bridge.equal(
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.call(@bridge.get(v_parsed, "rows"), "map", [
                @bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "cells")),
              ]),
            ]),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.call(v_retained, "map", [
                @bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "cells")),
              ]),
            ]),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Prepared table failed round-trip."),
        ]),
      )
    }
    return @bridge.object([
      ("text", v_text),
      ("separator", v_separator),
      ("headers", v_headers),
      ("policy", v_policy),
      ("output", v_output),
      (
        "preview",
        @bridge.object([
          ("headers", @bridge.get(v_table, "headers")),
          ("duplicates", v_duplicates),
          ("unresolvedBlankKeys", v_blank),
          ("retained", v_retained),
          (
            "removed",
            @bridge.call(@bridge.get(v_table, "rows"), "filter", [
              @bridge.value((v_r : @bridge.V) => {
                @bridge.call(v_removed, "has", [@bridge.get(v_r, "number")])
              }),
            ]),
          ),
        ]),
      ),
    ])
  })
  v_apply_duplicate_keys.val = @bridge.variadic(
    @bridge.value((all_args : @bridge.V) => {
      let v_plan : @bridge.V = @bridge.get(all_args, "0")
      let v_args : @bridge.V = @bridge.call(all_args, "slice", [
        @bridge.value(1),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_plan))) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Preview duplicate keys first."),
          ]),
        )
      }
      let v_current : @bridge.V = @bridge.invoke(
        v_prepare_duplicate_keys.val,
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
            @bridge.value("Draft or key settings changed. Preview again."),
          ]),
        )
      }
      return @bridge.get(v_current, "output")
    }),
  )
  @bridge.object([
    ("prepareDuplicateKeys", v_prepare_duplicate_keys.val),
    ("applyDuplicateKeys", v_apply_duplicate_keys.val),
  ])
}
