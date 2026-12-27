///|
fn output_fixture(path : String) -> OfficeOutput {
  {
    path,
    workspace: "reports",
    digest: "",
    info: Json::object({}),
    values: {},
    measures: [],
    names: Json::object({}),
    destination: "",
    busy: true,
    error: "",
    result: "",
  }
}

///|
test "chart categories, explicit choices and extension stay in sync" {
  let chart = output_fixture("team.v2/Q4.sales.csv").inspected({
    "names": {
      "xlsx": "team.v2/Q4.sales-chart-2.xlsx",
      "pptx": "team.v2/Q4.sales-chart.pptx",
    },
    "digest": "rev",
    "info": {
      "columns": ["Month", "Net", "Gross", "ID"],
      "numeric": ["Net", "Gross"],
    },
  })
  assert_eq(chart.field("category"), "Month")
  assert_eq(chart.measures, ["Net", "Gross"])
  let next = chart.change("category", "Net").change("format", "pptx")
  assert_eq(next.measures, ["Gross"])
  assert_eq(next.destination, "team.v2/Q4.sales-chart.pptx")
  assert_eq(chart.field("format"), "xlsx")
  assert_eq(chart.measures, ["Net", "Gross"])
  assert_false(next.busy)
}

///|
test "Word merges exact identifiers into repeating rows, keeping other fields when a row is removed" {
  let state = output_fixture("reports/order.docx")
    .inspected({
      "names": {
        "docx": "reports/order-review.docx",
        "pdf": "reports/order.pdf",
      },
      "digest": "rev",
      "info": {
        "fields": ["company"],
        "rows": [
          { "path": "/docx/body/tbl[1]/tr[2]", "fields": ["company", "id"] },
        ],
      },
    })
    .change("field-company", "月光 & Co")
    .change("count-0", "2")
    .change("row-0-0-id", "001")
    .change("row-0-1-id", "002")
  let rows = word_template_rows(state, ["company"])
  assert_eq(rows.length(), 1)
  assert_true(
    word_template_payload(state, ["company"], rows)
    is Some(
      {
        "values": { "company": "月光 & Co", .. },
        "regions": {
          "row1": { "records": [{ "id": "001", .. }, { "id": "002", .. }], .. },
          ..
        },
        ..
      },
    ),
  )
  let values = word_remove_row(state, rows[0], 0)
  assert_eq(values["row-0-0-id"], "002")
  assert_false(values.contains("row-0-1-id"))
  let pdf = state.change("mode", "pdf")
  assert_eq(pdf.destination, "reports/order.pdf")
  assert_eq(
    pdf.change("mode", "template").destination,
    "reports/order-review.docx",
  )
  assert_eq(pdf.field("field-company"), "月光 & Co")
}

///|
test "source changes and closed panels invalidate late responses" {
  let base = init_model()
  let pending = output_fixture("data.csv")
  let model = {
    ..base,
    selected_workspace_id: "reports",
    selected_path: "data.csv",
    office_output: Some(pending),
    output_request: 2,
  }
  let (_, late) = office_output_action(
    _ => @rabbita.none,
    OutputResponse(1, { "output": "wrong.xlsx" }),
    model,
  )
  assert_true(late.office_output.unwrap().busy)
  assert_true(
    sync_workspace_editor_context({ ..model, selected_path: "other.csv", }).office_output
    is None,
  )
  let (_, closed) = office_output_action(_ => @rabbita.none, CloseOutput, model)
  let (_, response) = office_output_action(
    _ => @rabbita.none,
    OutputResponse(2, { "output": "wrong.xlsx" }),
    closed,
  )
  assert_true(response.office_output is None)
}
