///|
fn office_output_label(path : String) -> String {
  let lower = path.to_lower()
  if lower.has_suffix(".docx") {
    interface_label("office.output_word", "Review & fill")
  } else if lower.has_suffix(".pdf") {
    interface_label("office.output_pages", "Organize pages")
  } else if lower.has_suffix(".pptx") {
    interface_label("office.output_pdf", "Export PDF")
  } else if [".csv", ".tsv", ".json", ".jsonl", ".ndjson", ".xlsx"].any(ext => {
      lower.has_suffix(ext)
    }) {
    interface_label("office.output_chart", "Create chart")
  } else {
    ""
  }
}

///|
fn office_output_trigger(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  let title = office_output_label(model.selected_path)
  if title == "" {
    return @html.nothing
  }
  let dirty = model.office_editor.path == model.selected_path &&
    (
      model.office_editor.saving ||
      office_editor_dirty(model.office_editor) ||
      model.office_editor.document_editing
    )
  button(
    class="secondary-button office-output-trigger",
    attrs=@html.Attrs::build().data_set("testid", "office-output-open"),
    title=if dirty {
      interface_label("office.output_save", "Finish editing before exporting")
    } else {
      title
    },
    disabled=dirty,
    on_click=dispatch(OutputAction(InspectOutput(""))),
    title,
  )
}

///|
fn output_choice(
  dispatch : Dispatch[Msg],
  state : OfficeOutput,
  key : String,
  value : String,
  title : String,
  active : Bool,
  action : OfficeOutputMsg,
) -> @rabbita.Html {
  button(
    class="office-output-choice",
    attrs=@html.Attrs::build()
      .aria_pressed(active.to_string())
      .data_set(
        "testid",
        "office-output-" + (if key == "format" { value } else { key }),
      ),
    title~,
    disabled=state.busy,
    on_click=dispatch(OutputAction(action)),
    title,
  )
}

///|
fn output_group(
  title : String,
  choices : Array[@rabbita.Html],
) -> @rabbita.Html {
  div(
    class="office-output-group",
    attrs=@html.Attrs::build().role("group").aria_label(title),
    [span(title), div(class="office-output-options", choices)],
  )
}

///|
fn output_text(
  dispatch : Dispatch[Msg],
  state : OfficeOutput,
  key : String,
  title : String,
) -> @rabbita.Html {
  let destination = key == "destination"
  @html.label(class="office-output-field", [
    span(title),
    input(
      value=if destination { state.destination } else { state.field(key) },
      attrs=@html.Attrs::build()
        .aria_label(title)
        .disabled(state.busy)
        .data_set("testid", "office-output-" + key)
        .data_set("i18n-scope", "content"),
      on_input=value => {
        dispatch(
          OutputAction(
            if destination {
              SetDestination(value)
            } else {
              SetValue(key, value)
            },
          ),
        )
      },
    ),
  ])
}

///|
fn chart_output_fields(
  dispatch : Dispatch[Msg],
  state : OfficeOutput,
) -> @rabbita.Html {
  let columns = json_field_string_array_items(state.info, "columns")
  let sheets = json_field_string_array_items(state.info, "sheets")
  let selected = json_field_string(state.info, "sheet", default="")
  let category = state.field("category")
  let format = state.field("format")
  let pivot = state.field("pivot") == "yes"
  let measures = columns.filter(column => column != category)
  fn choice(key : String, value : String, title : String) -> @rabbita.Html {
    output_choice(
      dispatch,
      state,
      key,
      value,
      title,
      state.field(key) == value,
      SetValue(key, value),
    )
  }
  let rows = json_field_json_array_items(state.info, "sample")
  div(class="office-output-content", [
    if sheets.length() > 1 {
      output_group(
        interface_label("office.output_sheet", "Sheet"),
        sheets.map(sheet => {
          output_choice(
            dispatch,
            state,
            "sheet",
            sheet,
            sheet,
            sheet == selected,
            InspectOutput(sheet),
          )
        }),
      )
    } else {
      @html.nothing
    },
    if columns.length() < 2 || rows.is_empty() {
      p(
        class="office-output-empty",
        interface_label(
          "office.output_empty", "Choose a table with headers, a category and at least one numeric column.",
        ),
      )
    } else {
      div(class="office-output-content", [
        output_group(interface_label("office.output_format", "Format"), [
          choice("format", "xlsx", "Excel"),
          choice("format", "pptx", "PowerPoint"),
        ]),
        output_group(interface_label("office.output_chart_type", "Chart"), [
          choice(
            "chart",
            "column",
            interface_label("office.output_column", "Column"),
          ),
          choice("chart", "bar", interface_label("office.output_bar", "Bar")),
          choice("chart", "line", interface_label("office.output_line", "Line")),
        ]),
        output_group(
          interface_label("office.output_category", "Category"),
          columns.map(column => choice("category", column, column)),
        ),
        output_group(
          interface_label("office.output_series", "Values"),
          measures.map(column => {
            output_choice(
              dispatch,
              state,
              "measure",
              column,
              column,
              state.measures.contains(column),
              ToggleMeasure(column),
            )
          }),
        ),
        if !state.measures.is_empty() {
          chart_output_sample(state, columns, rows)
        } else {
          @html.nothing
        },
        output_text(
          dispatch,
          state,
          "title",
          interface_label("office.output_title", "Chart title"),
        ),
        if format == "xlsx" {
          @html.label(class="office-output-pivot", [
            input(
              input_type=Checkbox,
              checked=pivot,
              attrs=@html.Attrs::build()
                .disabled(state.busy)
                .data_set("testid", "office-output-pivot"),
              on_change=_ => {
                dispatch(
                  OutputAction(
                    SetValue("pivot", if pivot { "no" } else { "yes" }),
                  ),
                )
              },
            ),
            span(
              interface_label(
                "office.output_pivot", "Include a PivotTable and slicer",
              ),
            ),
          ])
        } else {
          @html.nothing
        },
        button(
          class="primary-button",
          attrs=@html.Attrs::build().data_set(
            "testid", "office-output-generate",
          ),
          disabled=state.busy ||
            state.measures.is_empty() ||
            state.destination.trim().is_empty(),
          on_click=dispatch(OutputAction(Generate(Json::object({})))),
          interface_label("office.output_create", "Create file"),
        ),
      ])
    },
  ])
}

///|
fn chart_output_sample(
  state : OfficeOutput,
  columns : Array[String],
  rows : Array[Json],
) -> @rabbita.Html {
  let names = [state.field("category")] + state.measures
  let indices = names.map(name => columns.search(name).unwrap_or(-1))
  let cells = names.map(name => strong(name))
  for row in rows {
    for index in indices {
      let value = if row is Array(values) &&
        index >= 0 &&
        values.get(index) is Some(String(text)) {
        text
      } else {
        ""
      }
      cells.push(span(value))
    }
  }
  div(
    class="office-output-sample",
    attrs=@html.Attrs::build().data_set("i18n-scope", "content"),
    [
      div(
        class="office-output-sample-grid",
        style=[
          "grid-template-columns:repeat(\{names.length()},minmax(7em,1fr))",
        ],
        cells,
      ),
    ],
  )
}

///|
fn render_office_output(
  dispatch : Dispatch[Msg],
  model : Model,
  state : OfficeOutput,
) -> @rabbita.Html {
  section(
    class="office-output",
    attrs=@html.Attrs::build()
      .data_set("testid", "office-output")
      .aria_busy(state.busy.to_string()),
    [
      if state.error != "" {
        div(
          class="office-output-error",
          attrs=@html.Attrs::build().role("alert"),
          [
            span(state.error),
            if state.digest == "" {
              button(
                class="secondary-button",
                on_click=dispatch(OutputAction(InspectOutput(""))),
                interface_label("office.output_retry", "Retry"),
              )
            } else {
              @html.nothing
            },
          ],
        )
      } else {
        @html.nothing
      },
      if state.busy {
        span(
          attrs=@html.Attrs::build().role("status"),
          interface_label("office.output_busy", "Processing…"),
        )
      } else {
        @html.nothing
      },
      if state.result != "" {
        div(class="office-output-result", [
          strong(
            attrs=@html.Attrs::build().data_set("i18n-scope", "content"),
            state.result,
          ),
          button(
            class="primary-button",
            attrs=@html.Attrs::build().data_set(
              "testid", "office-output-result",
            ),
            on_click=dispatch(OpenWorkFile(state.result)),
            interface_label("office.output_open", "Open"),
          ),
          a(
            class="secondary-button link-button moon-icon-button",
            href=raw_url(model, state.result),
            attrs=@html.Attrs::build()
              .attribute("download", @desk.display_name(state.result))
              .aria_label(interface_label("office.output_download", "Download")),
            title=interface_label("office.output_download", "Download"),
            [ui_icon("download")],
          ),
        ])
      } else if state.digest != "" {
        div(class="office-output-content", [
          output_text(
            dispatch,
            state,
            "destination",
            interface_label("office.output_name", "File name"),
          ),
          if state.path.to_lower().has_suffix(".docx") {
            word_output_fields(dispatch, state)
          } else if state.field("format") == "pdf" {
            output_pdf_fields(dispatch, state)
          } else {
            chart_output_fields(dispatch, state)
          },
        ])
      } else {
        @html.nothing
      },
    ],
  )
}

///|
fn output_pdf_fields(
  dispatch : Dispatch[Msg],
  state : OfficeOutput,
) -> @rabbita.Html {
  let pages = state.path.to_lower().has_suffix(".pdf")
  div(class="office-output-content", [
    if pages {
      div(class="office-output-content", [
        output_text(
          dispatch,
          state,
          "pages",
          interface_label("office.output_range", "Pages in order"),
        ),
        @html.label(class="office-output-field", [
          span(interface_label("office.output_append", "Append PDFs")),
          textarea(
            attrs=@html.Attrs::build()
              .disabled(state.busy)
              .data_set("testid", "office-output-append"),
            placeholder=interface_label(
              "office.output_paths", "One book-relative path per line",
            ),
            value=state.field("append"),
            on_input=value => dispatch(OutputAction(SetValue("append", value))),
            "",
          ),
        ]),
      ])
    } else {
      @html.nothing
    },
    button(
      class="primary-button",
      disabled=state.busy ||
        state.destination.trim().is_empty() ||
        (pages && state.field("pages").trim().is_empty()),
      attrs=@html.Attrs::build().data_set("testid", "office-output-generate"),
      on_click=dispatch(OutputAction(Generate(Json::object({})))),
      interface_label("office.output_pdf", "Export PDF"),
    ),
  ])
}
