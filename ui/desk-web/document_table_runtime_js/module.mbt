///|
/// ui/rabbita-desk/document-table-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_hosts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cell_coordinates : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sheet_projection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sheet_csv : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance_spreadsheet_preview : Ref[@bridge.V] = Ref(@bridge.missing)
  v_cell_coordinates.val = @bridge.value((v_reference : @bridge.V) => {
    let v_match : Ref[@bridge.V] = Ref(@bridge.missing)
    v_match.val = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(v_reference, () => @bridge.value("")),
      ]),
      "match",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("(?:^|!)(\\$?[A-Z]+)\\$?(\\d+)$"),
          @bridge.value("i"),
        ]),
      ],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_match.val))) {
      return @bridge.null_value
    }
    let v_letters : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.get(v_match.val, @bridge.text(@bridge.value(1))),
        "replace",
        [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\$"),
            @bridge.value("g"),
          ]),
          @bridge.value(""),
        ],
      ),
      "toUpperCase",
      [],
    )
    let mut v_column : @bridge.V = @bridge.value(0)
    for item_250 in @bridge.entries(v_letters) {
      let v_letter : @bridge.V = item_250
      ({
        v_column = @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(v_column) * @bridge.number(@bridge.value(26)),
              ),
              @bridge.call(v_letter, "charCodeAt", [@bridge.value(0)]),
            ),
          ) -
          @bridge.number(@bridge.value(64)),
        )
        v_column
      })
      |> ignore
    }
    return @bridge.object([
      ("column", v_column),
      (
        "row",
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(v_match.val, @bridge.text(@bridge.value(2))),
        ]),
      ),
      ("letters", v_letters),
    ])
  })
  v_sheet_projection.val = @bridge.value((
    v_items : @bridge.V,
    v_section : @bridge.V,
  ) => {
    let v_cells : @bridge.V = @bridge.call(
      @bridge.call(v_items, "map", [
        @bridge.value((v_item : @bridge.V, v_index : @bridge.V) => {
          let object_471 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [object_471, v_item])
          |> ignore
          @bridge.put(object_471, "index", v_index) |> ignore
          @bridge.put(
            object_471,
            "coordinates",
            @bridge.invoke(v_cell_coordinates.val, [
              @bridge.get(v_item, "reference"),
            ]),
          )
          |> ignore
          object_471
        }),
      ]),
      "filter",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "section"), v_section),
            ),
            () => @bridge.get(v_item, "coordinates"),
          )
        }),
      ],
    )
    let v_rows : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.construct(@bridge.global("Set"), [
              @bridge.call(v_cells, "map", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.get(@bridge.get(v_item, "coordinates"), "row")
                }),
              ]),
            ]),
          ]),
        ]),
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(@bridge.number(v_a) - @bridge.number(v_b))
        }),
      ],
    )
    let v_columns : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.construct(@bridge.global("Set"), [
              @bridge.call(v_cells, "map", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.get(@bridge.get(v_item, "coordinates"), "column")
                }),
              ]),
            ]),
          ]),
        ]),
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(@bridge.number(v_a) - @bridge.number(v_b))
        }),
      ],
    )
    return @bridge.object([
      ("cells", v_cells),
      ("rows", v_rows),
      ("columns", v_columns),
    ])
  })
  v_sheet_csv.val = @bridge.value((v_projection : @bridge.V, arg_1 : @bridge.V) => {
    let v_formulas : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    let v_cells : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_escape : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      @bridge.value(
        "\"" +
        @bridge.text(
          @bridge.call(
            @bridge.invoke(@bridge.global("String"), [
              @bridge.alternative(v_value, () => @bridge.value("")),
            ]),
            "replace",
            [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\""),
                @bridge.value("g"),
              ]),
              @bridge.value("\"\""),
            ],
          ),
        ) +
        "\"",
      )
    })
    v_cells.val = @bridge.construct(@bridge.global("Map"), [
      @bridge.call(@bridge.get(v_projection, "cells"), "map", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.list([
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.get(@bridge.get(v_item, "coordinates"), "row"),
              ) +
              ":" +
              @bridge.text(
                @bridge.get(@bridge.get(v_item, "coordinates"), "column"),
              ) +
              "",
            ),
            v_item,
          ])
        }),
      ]),
    ])
    return @bridge.call(
      @bridge.call(@bridge.get(v_projection, "rows"), "map", [
        @bridge.value((v_row : @bridge.V) => {
          @bridge.call(
            @bridge.call(@bridge.get(v_projection, "columns"), "map", [
              @bridge.value((v_column : @bridge.V) => {
                let v_cell : @bridge.V = @bridge.call(v_cells.val, "get", [
                  @bridge.value(
                    "" + @bridge.text(v_row) + ":" + @bridge.text(v_column) + "",
                  ),
                ])
                return @bridge.invoke(v_escape, [
                  if @bridge.truth(
                      @bridge.and_then(v_formulas, () => {
                        @bridge.get(v_cell, "formula")
                      }),
                    ) {
                    @bridge.get(v_cell, "formula")
                  } else {
                    @bridge.get(v_cell, "text")
                  },
                ])
              }),
            ]),
            "join",
            [@bridge.value(",")],
          )
        }),
      ]),
      "join",
      [@bridge.value("\r\n")],
    )
  })
  v_enhance_spreadsheet_preview.val = @bridge.value((v_state : @bridge.V) => {
    let v_formulas : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.get(v_state, "office"), "kind"),
            @bridge.value("xlsx"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_host : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("[data-testid=\"office-xlsx-preview\"]")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_host))) {
      return @bridge.missing
    }
    let v_items : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_state, "office"), "draft_items"),
      () => @bridge.list([]),
    )
    let v_signature : @bridge.V = @bridge.call(
      @bridge.global("JSON"),
      "stringify",
      [
        @bridge.list([
          @bridge.get(@bridge.get(v_state, "office"), "path"),
          @bridge.get(@bridge.get(v_state, "office"), "selected"),
          v_items,
        ]),
      ],
    )
    let v_previous : @bridge.V = @bridge.call(v_hosts.val, "get", [v_host])
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(@bridge.get(v_previous, "signature"), v_signature),
          ),
          () => {
            @bridge.call(v_host, "querySelector", [
              @bridge.value(".document-sheet-grid"),
            ])
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_sections : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(v_items, "map", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.get(v_item, "section")
              }),
            ]),
          ]),
        ]),
      ]),
    )
    let mut v_selected_section : @bridge.V = @bridge.alternative(
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            v_items,
            @bridge.text(
              @bridge.get(@bridge.get(v_state, "office"), "selected"),
            ),
          ),
          "section",
        ),
        () => @bridge.get(v_sections, @bridge.text(@bridge.value(0))),
      ),
      () => @bridge.value(""),
    )
    v_formulas.val = @bridge.alternative(@bridge.get(v_previous, "formulas"), () => {
      @bridge.value(false)
    })
    @bridge.call(v_hosts.val, "set", [
      v_host,
      @bridge.object([("signature", v_signature), ("formulas", v_formulas.val)]),
    ])
    |> ignore
    let v_root : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(v_root, "className", @bridge.value("document-sheet-grid"))
    |> ignore
    @bridge.method_if(
      @bridge.call(v_host, "querySelector", [
        @bridge.value(".document-sheet-grid"),
      ]),
      "remove",
      [],
    )
    |> ignore
    @bridge.call(v_host, "append", [v_root]) |> ignore
    let v_cards : @bridge.V = @bridge.call(v_host, "querySelector", [
      @bridge.value(".office-preview-sheet-items"),
    ])
    if @bridge.truth(v_cards) {
      @bridge.put(v_cards, "hidden", @bridge.value(true)) |> ignore
    }
    v_draw.val = @bridge.value(() => {
      let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_cells : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.call(v_root, "replaceChildren", []) |> ignore
      let v_toolbar : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.put(
        v_toolbar,
        "className",
        @bridge.value("document-format-toolbar"),
      )
      |> ignore
      for item_2379 in @bridge.entries(v_sections) {
        let v_section : @bridge.V = item_2379
        let v_tab : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_tab, "type", @bridge.value("button")) |> ignore
        @bridge.put(v_tab, "className", @bridge.value("secondary-button"))
        |> ignore
        @bridge.put(
          v_tab,
          "textContent",
          @bridge.alternative(v_section, () => @bridge.value("Sheet")),
        )
        |> ignore
        @bridge.call(v_tab, "setAttribute", [
          @bridge.value("aria-pressed"),
          @bridge.invoke(@bridge.global("String"), [
            @bridge.value(@bridge.equal(v_section, v_selected_section)),
          ]),
        ])
        |> ignore
        @bridge.put(
          v_tab,
          "onclick",
          @bridge.value(() => {
            ({
              v_selected_section = v_section
              v_selected_section
            })
            |> ignore
            @bridge.invoke(v_draw.val, []) |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.call(v_toolbar, "append", [v_tab]) |> ignore
      }
      let v_formula : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_formula, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_formula, "className", @bridge.value("secondary-button"))
      |> ignore
      @bridge.put(
        v_formula,
        "textContent",
        if @bridge.truth(v_formulas.val) {
          @bridge.value("Show values")
        } else {
          @bridge.value("Show formulas")
        },
      )
      |> ignore
      @bridge.call(v_formula, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.global("String"), [v_formulas.val]),
      ])
      |> ignore
      @bridge.put(
        v_formula,
        "onclick",
        @bridge.value(() => {
          ({
            v_formulas.val = @bridge.value(!@bridge.truth(v_formulas.val))
            v_formulas.val
          })
          |> ignore
          @bridge.put(
            @bridge.call(v_hosts.val, "get", [v_host]),
            "formulas",
            v_formulas.val,
          )
          |> ignore
          @bridge.invoke(v_draw.val, []) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(v_toolbar, "append", [v_formula]) |> ignore
      let v_projection : @bridge.V = @bridge.invoke(v_sheet_projection.val, [
        v_items, v_selected_section,
      ])
      let v_download : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_download, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_download, "className", @bridge.value("secondary-button"))
      |> ignore
      @bridge.put(
        v_download,
        "textContent",
        @bridge.value("Export visible grid as CSV"),
      )
      |> ignore
      @bridge.put(
        v_download,
        "onclick",
        @bridge.value(() => {
          let v_url : @bridge.V = @bridge.call(
            @bridge.global("URL"),
            "createObjectURL",
            [
              @bridge.construct(@bridge.global("Blob"), [
                @bridge.list([
                  @bridge.invoke(v_sheet_csv.val, [v_projection, v_formulas.val]),
                ]),
                @bridge.object([
                  ("type", @bridge.value("text/csv;charset=utf-8")),
                ]),
              ]),
            ],
          )
          let v_link : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("a")],
          )
          @bridge.put(v_link, "href", v_url) |> ignore
          @bridge.put(
            v_link,
            "download",
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.alternative(v_selected_section, () => {
                  @bridge.value("sheet")
                }),
              ) +
              ".csv",
            ),
          )
          |> ignore
          @bridge.call(
            @bridge.get(@bridge.global("document"), "body"),
            "append",
            [v_link],
          )
          |> ignore
          @bridge.call(v_link, "click", []) |> ignore
          @bridge.invoke(@bridge.global("setTimeout"), [
            @bridge.value(() => {
              @bridge.call(v_link, "remove", []) |> ignore
              @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
              |> ignore
              @bridge.missing
            }),
            @bridge.value(1000),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(v_toolbar, "append", [v_download]) |> ignore
      @bridge.call(v_root, "append", [v_toolbar]) |> ignore
      let v_scroll : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.put(v_scroll, "className", @bridge.value("document-sheet-scroll"))
      |> ignore
      let v_table : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("table")],
      )
      @bridge.call(v_table, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("" + @bridge.text(v_selected_section) + " spreadsheet"),
      ])
      |> ignore
      let v_caption : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("caption")],
      )
      @bridge.put(
        v_caption,
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(@bridge.get(v_projection, "rows"), "length")) +
          " populated rows · " +
          @bridge.text(
            @bridge.get(@bridge.get(v_projection, "columns"), "length"),
          ) +
          " populated columns. Select a cell to edit it beside the preview.",
        ),
      )
      |> ignore
      @bridge.call(v_table, "append", [v_caption]) |> ignore
      let v_head : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("thead")],
      )
      let v_heading : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("tr")],
      )
      @bridge.call(v_heading, "append", [
        @bridge.call(@bridge.global("document"), "createElement", [
          @bridge.value("th"),
        ]),
      ])
      |> ignore
      for item_4346 in @bridge.entries(@bridge.get(v_projection, "columns")) {
        let v_column : @bridge.V = item_4346
        let v_th : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("th")],
        )
        @bridge.put(v_th, "scope", @bridge.value("col")) |> ignore
        @bridge.put(
          v_th,
          "textContent",
          @bridge.get(
            @bridge.get(
              @bridge.call(@bridge.get(v_projection, "cells"), "find", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_item, "coordinates"), "column"),
                      v_column,
                    ),
                  )
                }),
              ]),
              "coordinates",
            ),
            "letters",
          ),
        )
        |> ignore
        @bridge.call(v_heading, "append", [v_th]) |> ignore
      }
      @bridge.call(v_head, "append", [v_heading]) |> ignore
      @bridge.call(v_table, "append", [v_head]) |> ignore
      v_body.val = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("tbody"),
      ])
      v_cells.val = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(@bridge.get(v_projection, "cells"), "map", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.list([
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(@bridge.get(v_item, "coordinates"), "row"),
                ) +
                ":" +
                @bridge.text(
                  @bridge.get(@bridge.get(v_item, "coordinates"), "column"),
                ) +
                "",
              ),
              v_item,
            ])
          }),
        ]),
      ])
      for item_4786 in @bridge.entries(@bridge.get(v_projection, "rows")) {
        let v_row : @bridge.V = item_4786
        let v_tr : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("tr")],
        )
        let v_th : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("th")],
        )
        @bridge.put(v_th, "scope", @bridge.value("row")) |> ignore
        @bridge.put(
          v_th,
          "textContent",
          @bridge.invoke(@bridge.global("String"), [v_row]),
        )
        |> ignore
        @bridge.call(v_tr, "append", [v_th]) |> ignore
        for item_4979 in @bridge.entries(@bridge.get(v_projection, "columns")) {
          let v_column : @bridge.V = item_4979
          let v_td : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("td")],
          )
          let v_cell : @bridge.V = @bridge.call(v_cells.val, "get", [
            @bridge.value(
              "" + @bridge.text(v_row) + ":" + @bridge.text(v_column) + "",
            ),
          ])
          if @bridge.truth(v_cell) {
            let v_button : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("button")],
            )
            @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
            @bridge.put(
              v_button,
              "textContent",
              if @bridge.truth(
                  @bridge.and_then(v_formulas.val, () => {
                    @bridge.get(v_cell, "formula")
                  }),
                ) {
                @bridge.get(v_cell, "formula")
              } else {
                @bridge.alternative(@bridge.get(v_cell, "text"), () => {
                  @bridge.value(" ")
                })
              },
            )
            |> ignore
            @bridge.put(
              v_button,
              "title",
              @bridge.alternative(@bridge.get(v_cell, "formula"), () => {
                @bridge.get(v_cell, "reference")
              }),
            )
            |> ignore
            @bridge.call(v_button, "setAttribute", [
              @bridge.value("aria-label"),
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_cell, "reference")) +
                ": " +
                @bridge.text(@bridge.get(v_button, "textContent")) +
                "",
              ),
            ])
            |> ignore
            @bridge.call(v_button, "setAttribute", [
              @bridge.value("aria-pressed"),
              @bridge.invoke(@bridge.global("String"), [
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_cell, "index"),
                    @bridge.get(@bridge.get(v_state, "office"), "selected"),
                  ),
                ),
              ]),
            ])
            |> ignore
            @bridge.put(
              @bridge.get(v_button, "dataset"),
              "documentAnchor",
              @bridge.invoke(@bridge.global("String"), [
                @bridge.get(v_cell, "index"),
              ]),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_button, "dataset"),
              "anchorKind",
              @bridge.value("cell"),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_button, "dataset"),
              "anchorSection",
              @bridge.get(v_cell, "section"),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_button, "dataset"),
              "anchorReference",
              @bridge.get(v_cell, "reference"),
            )
            |> ignore
            @bridge.put(
              v_button,
              "onclick",
              @bridge.value(() => {
                let v_controls : @bridge.V = @bridge.call(
                  @bridge.global("document"),
                  "querySelectorAll",
                  [
                    @bridge.value(
                      ".wiki-office-navigation .wiki-office-nav-item",
                    ),
                  ],
                )
                let v_control : @bridge.V = @bridge.alternative(
                  @bridge.get(
                    v_controls,
                    @bridge.text(@bridge.get(v_cell, "index")),
                  ),
                  () => {
                    @bridge.call(@bridge.global("document"), "querySelector", [
                      @bridge.value(
                        "[data-testid=\"office-nav-" +
                        @bridge.text(@bridge.get(v_cell, "index")) +
                        "\"]",
                      ),
                    ])
                  },
                )
                @bridge.method_if(v_control, "click", []) |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.call(v_td, "append", [v_button]) |> ignore
          }
          @bridge.call(v_tr, "append", [v_td]) |> ignore
        }
        @bridge.call(v_body.val, "append", [v_tr]) |> ignore
      }
      @bridge.call(v_table, "append", [v_body.val]) |> ignore
      @bridge.call(v_scroll, "append", [v_table]) |> ignore
      @bridge.call(v_root, "append", [v_scroll]) |> ignore
      @bridge.missing
    })
    @bridge.invoke(v_draw.val, []) |> ignore
    @bridge.missing
  })
  v_hosts.val = @bridge.construct(@bridge.global("WeakMap"), [])
  @bridge.object([
    ("cellCoordinates", v_cell_coordinates.val),
    ("sheetProjection", v_sheet_projection.val),
    ("sheetCsv", v_sheet_csv.val),
    ("enhanceSpreadsheetPreview", v_enhance_spreadsheet_preview.val),
  ])
}
