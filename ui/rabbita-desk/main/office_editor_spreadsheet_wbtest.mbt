///|
fn office_test_workbook() -> OfficeEditorDocument {
  parse_office_editor_http(
    Ok({
      "path": "documents/report.xlsx",
      "kind": "xlsx",
      "baseline": "original",
      "model": {
        "sheets": [
          {
            "part": "xl/worksheets/zeta.xml",
            "name": "Monthly totals",
            "chart": "data:image/svg+xml;base64,PHN2Zy8+",
            "cells": [
              {
                "reference": "A1",
                "value_type": "formula",
                "formula": "1+1",
                "value": "2",
              },
            ],
          },
          {
            "part": "xl/worksheets/alpha.xml",
            "name": "原始数据",
            "cells": [
              { "reference": "A1", "value_type": "text", "value": "0012" },
            ],
          },
        ],
      },
    }),
  ).unwrap()
}

///|
test "office chart preview belongs to its worksheet, not its position" {
  let document = office_test_workbook()
  assert_eq(
    document.sheet_charts.get(document.items[0].section),
    Some("data:image/svg+xml;base64,PHN2Zy8+"),
  )
  assert_eq(document.sheet_charts.get(document.items[1].section), None)
}

///|
test "Book shows a single formula bar without a Code handoff or duplicated cell navigation" {
  let document = office_test_workbook()
  let base = wiki_focus_test_model([])
  let model = {
    ..base,
    selected_path: document.path,
    office_editor: {
      ..base.office_editor,
      document: Some(document),
      path: document.path,
      draft_items: document.items,
      selected: 0,
    },
  }
  let markup = render_test_dom(
    component_of_html(
      render_wiki_document_viewer(office_view_test_dispatch, model),
    ),
  )
  assert_true(markup.contains("data-testid=\"office-formula\""))
  assert_true(markup.contains("data-sheet-selection=\"true\""))
  assert_true(markup.contains("data-testid=\"office-save\""))
  assert_false(markup.contains("data-testid=\"wiki-edit-office\""))
  assert_false(markup.contains("data-testid=\"office-text\""))
  assert_false(markup.contains("wiki-office-navigation"))
  let changed = update_office_editor(
    model.office_editor,
    OfficeEditFormula("SUM(1,2,3)"),
  )
  assert_true(changed.document_editing)
  assert_eq(changed.draft_items[0].text, "")
  let (_, blocked) = update_navigation_actions(
    office_view_test_dispatch,
    SelectPath("other.xlsx"),
    { ..model, office_editor: changed, },
  )
  assert_eq(blocked.selected_path, document.path)
  assert_eq(update_office_editor(changed, OfficeSelect(1)).selected, 0)
  let reverted = update_office_editor(changed, OfficeEditFormula("1+1"))
  assert_false(office_editor_dirty(reverted))
  assert_eq(reverted.draft_items[0].text, "2")
  assert_false(reverted.document_editing)
}

///|
test "Sheet selection and explicit types preserve the target part and the original saved value" {
  let document = office_test_workbook()
  let state = {
    ..init_office_editor("book"),
    document: Some(document),
    draft_items: document.items,
    path: document.path,
    saved_baseline: document.baseline,
  }
  let numeric = update_office_editor(state, OfficeEditCellType("number"))
  let payload = office_editor_save_body(numeric)
  assert_true(
    payload is { "value_type": String("number"), "value": String("2"), .. },
  )
  assert_false(payload is { "formula": _, .. })
  let selected = update_office_editor(
    update_office_editor(numeric, OfficeDiscard),
    OfficeSelect(1),
  )
  let item = selected.draft_items[selected.selected]
  assert_eq(item.sheet_name, "原始数据")
  assert_eq(item.section_index, 1)
  assert_eq(item.text, "0012")
  let literal = update_office_editor(selected, OfficeEditText("=0007"))
  let payload = office_editor_save_body(literal)
  assert_true(
    payload
    is {
      "sheet_part": String("xl/worksheets/alpha.xml"),
      "reference": String("A1"),
      "value_type": String("text"),
      "value": String("=0007"),
      ..
    },
  )
  assert_false(payload is { "formula": _, .. })
  let failed = update_office_editor(
    literal,
    OfficeSaved(
      office_editor_identity(literal),
      Err("Cannot recalculate this workbook. The file is unchanged."),
    ),
  )
  assert_eq(failed.draft_items[1].text, "=0007")
  assert_true(office_editor_dirty(failed))
  let discarded = update_office_editor(failed, OfficeDiscard)
  assert_false(discarded.document_editing)
  assert_eq(discarded.draft_items[1].text, "0012")
}
