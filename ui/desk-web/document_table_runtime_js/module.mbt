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
    let office = @bridge.get(v_state, "office")
    if @bridge.text(@bridge.get(office, "kind")) != "xlsx" {
      return @bridge.missing
    }
    let host = @bridge.call(@bridge.global("document"), "querySelector", [
      @bridge.value("[data-testid=\"office-xlsx-preview\"]"),
    ])
    if !@bridge.truth(host) {
      return @bridge.missing
    }
    // Display only saved values. Rebuilding from draft_items on each input
    // event both reset the scroll position and presented stale formula caches.
    let items = @bridge.get(office, "saved_items")
    let selected = @bridge.get(office, "selected")
    let item = @bridge.get(items, @bridge.text(selected))
    if !@bridge.truth(item) {
      return @bridge.missing
    }
    let section = @bridge.get(item, "section")
    let previous = @bridge.call(v_hosts.val, "get", [host])
    let path = @bridge.get(office, "path")
    let baseline = @bridge.get(office, "baseline")
    let same_sheet = @bridge.truth(previous) &&
      @bridge.equal(@bridge.get(previous, "path"), path) &&
      @bridge.equal(@bridge.get(previous, "section"), section)
    let signature = @bridge.value(
      "[data-document-anchor=\"" + @bridge.text(selected) + "\"]",
    )
    let prior_root = @bridge.call(host, "querySelector", [
      @bridge.value(".document-sheet-grid"),
    ])
    if same_sheet &&
      @bridge.truth(prior_root) &&
      @bridge.equal(@bridge.get(previous, "baseline"), baseline) {
      if !@bridge.equal(@bridge.get(previous, "selected"), selected) {
        let old = @bridge.call(prior_root, "querySelector", [
          @bridge.value("td [aria-pressed=true]"),
        ])
        @bridge.method_if(old, "setAttribute", [
          @bridge.value("aria-pressed"),
          @bridge.value("false"),
        ])
        |> ignore
        let current = @bridge.call(prior_root, "querySelector", [signature])
        @bridge.method_if(current, "setAttribute", [
          @bridge.value("aria-pressed"),
          @bridge.value("true"),
        ])
        |> ignore
        @bridge.method_if(current, "scrollIntoView", [
          @bridge.object([
            ("block", @bridge.value("nearest")),
            ("inline", @bridge.value("nearest")),
          ]),
        ])
        |> ignore
        @bridge.put(previous, "selected", selected) |> ignore
      }
      return @bridge.missing
    }
    let root = sheet_node("div", "document-sheet-grid")
    let old_scroll = @bridge.method_if(prior_root, "querySelector", [
      @bridge.value(".document-sheet-scroll"),
    ])
    @bridge.method_if(prior_root, "remove", []) |> ignore
    sheet_append(host, root)
    let snapshot = @bridge.object([
      ("path", path),
      ("baseline", baseline),
      ("section", section),
      ("selected", selected),
      (
        "formulas",
        @bridge.value(
          same_sheet && @bridge.truth(@bridge.get(previous, "formulas")),
        ),
      ),
    ])
    @bridge.call(v_hosts.val, "set", [host, snapshot]) |> ignore
    let projection = @bridge.invoke(v_sheet_projection.val, [items, section])
    let toolbar = sheet_node("div", "document-format-toolbar")
    sheet_append(root, toolbar)
    let mut last = ""
    for index, cell in @bridge.entries(items) {
      let part = @bridge.text(@bridge.get(cell, "section"))
      if part == last {
        continue
      }
      last = part
      let tab = sheet_button(@bridge.text(@bridge.get(cell, "sheet_name")))
      @bridge.put(tab, "title", @bridge.get(cell, "sheet_name")) |> ignore
      let active = part == @bridge.text(section)
      @bridge.call(tab, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.value(active.to_string()),
      ])
      |> ignore
      @bridge.call(tab, "setAttribute", [
        @bridge.value("translate"),
        @bridge.value("no"),
      ])
      |> ignore
      if !active {
        sheet_select_on_click(host, tab, @bridge.value(index))
      }
      sheet_append(toolbar, tab)
    }
    let toggle = sheet_button("")
    let download = sheet_button(sheet_message("Export CSV"))
    @bridge.put(download, "title", @bridge.value(sheet_message("Export CSV")))
    |> ignore
    sheet_append(toolbar, toggle)
    sheet_append(toolbar, download)
    @bridge.put(
      download,
      "onclick",
      @bridge.value(() => {
        let csv = @bridge.invoke(v_sheet_csv.val, [
          projection,
          @bridge.get(snapshot, "formulas"),
        ])
        sheet_download(@bridge.text(@bridge.get(item, "sheet_name")), csv)
        @bridge.missing
      }),
    )
    |> ignore
    let scroll = sheet_node("div", "document-sheet-scroll")
    sheet_append(root, scroll)
    let table = sheet_node("table", "")
    @bridge.call(table, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.get(item, "sheet_name"),
    ])
    |> ignore
    sheet_append(scroll, table)
    let buttons : Array[(@bridge.V, @bridge.V)] = []
    let lookup : Map[String, @bridge.V] = Map([])
    let headings : Map[String, String] = Map([])
    for cell in @bridge.entries(@bridge.get(projection, "cells")) {
      let coords = @bridge.get(cell, "coordinates")
      let col = @bridge.text(@bridge.get(coords, "column"))
      headings[col] = @bridge.text(@bridge.get(coords, "letters"))
      lookup[@bridge.text(@bridge.get(coords, "row")) + ":" + col] = cell
    }
    let columns = @bridge.entries(@bridge.get(projection, "columns"))
    let head = sheet_node("thead", "")
    let heading = sheet_node("tr", "")
    sheet_append(table, head)
    sheet_append(head, heading)
    sheet_append(heading, sheet_node("th", ""))
    for column in columns {
      let th = sheet_node("th", "")
      @bridge.put(th, "scope", @bridge.value("col")) |> ignore
      @bridge.put(
        th,
        "textContent",
        @bridge.value(headings[@bridge.text(column)]),
      )
      |> ignore
      sheet_append(heading, th)
    }
    let body = sheet_node("tbody", "")
    sheet_append(table, body)
    for row in @bridge.entries(@bridge.get(projection, "rows")) {
      let tr = sheet_node("tr", "")
      let th = sheet_node("th", "")
      @bridge.put(th, "scope", @bridge.value("row")) |> ignore
      @bridge.put(th, "textContent", row) |> ignore
      sheet_append(tr, th)
      sheet_append(body, tr)
      for column in columns {
        let td = sheet_node("td", "")
        sheet_append(tr, td)
        guard lookup.get(@bridge.text(row) + ":" + @bridge.text(column))
          is Some(cell) else {
          continue
        }
        let index = @bridge.get(cell, "index")
        let button = sheet_button("")
        @bridge.put(button, "className", @bridge.value("")) |> ignore
        @bridge.put(
          button,
          "title",
          @bridge.alternative(@bridge.get(cell, "formula"), () => {
            @bridge.get(cell, "reference")
          }),
        )
        |> ignore
        @bridge.call(button, "setAttribute", [
          @bridge.value("aria-pressed"),
          @bridge.value(@bridge.equal(index, selected).to_string()),
        ])
        |> ignore
        let attrs = @bridge.get(button, "dataset")
        @bridge.put(attrs, "documentAnchor", index) |> ignore
        @bridge.put(attrs, "anchorKind", @bridge.value("cell")) |> ignore
        @bridge.put(attrs, "anchorSection", section) |> ignore
        @bridge.put(attrs, "anchorReference", @bridge.get(cell, "reference"))
        |> ignore
        sheet_select_on_click(host, button, index)
        sheet_append(td, button)
        buttons.push((button, cell))
      }
    }
    let render_values = fn(formulas : Bool) {
      @bridge.put(
        toggle,
        "textContent",
        @bridge.value(
          sheet_message(if formulas { "Show values" } else { "Show formulas" }),
        ),
      )
      |> ignore
      @bridge.call(toggle, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.value(formulas.to_string()),
      ])
      |> ignore
      for (button, cell) in buttons {
        let formula = @bridge.get(cell, "formula")
        let value = if formulas && @bridge.truth(formula) {
          "=" + @bridge.text(formula)
        } else {
          @bridge.text(@bridge.get(cell, "text"))
        }
        @bridge.put(button, "textContent", @bridge.value(value)) |> ignore
        @bridge.call(button, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value(
            @bridge.text(@bridge.get(cell, "reference")) + " " + value,
          ),
        ])
        |> ignore
      }
    }
    @bridge.put(
      toggle,
      "onclick",
      @bridge.value(() => {
        let visible = !@bridge.truth(@bridge.get(snapshot, "formulas"))
        @bridge.put(snapshot, "formulas", @bridge.value(visible)) |> ignore
        render_values(visible)
        @bridge.missing
      }),
    )
    |> ignore
    render_values(@bridge.truth(@bridge.get(snapshot, "formulas")))
    if same_sheet && @bridge.truth(old_scroll) {
      for key in ["scrollTop", "scrollLeft"] {
        @bridge.put(scroll, key, @bridge.get(old_scroll, key)) |> ignore
      }
    }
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
