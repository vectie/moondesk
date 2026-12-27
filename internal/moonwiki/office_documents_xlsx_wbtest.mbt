///|
fn office_xlsx_fixture(cells : String) -> FixedArray[Byte] raise {
  let archive = @leafopc.open(valid_xlsx_bytes())
  @leafopc.save(
    archive.replace_text(
      "xl/worksheets/sheet1.xml",
      "<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetData><row r=\"7\">" +
      cells +
      "</row></sheetData></worksheet>",
    ),
  )
}

///|
test "spreadsheet editing keeps identifiers literal and updates transitive results after reopening" {
  let bytes = office_xlsx_fixture(
    (
      #|<c r="A7" t="inlineStr"><is><t>0012</t></is></c><c r="AA7"><v>3</v></c><c r="AB7"><f>AA7+2</f><v>5</v></c><c r="AC7"><f>AB7*3</f><v>15</v></c>
    ),
  )
  let part = "xl/worksheets/sheet1.xml"
  let opened = office_document_open_bytes("sample.xlsx", bytes).unwrap()
  guard opened.supported is Spreadsheet([sheet]) else {
    fail("expected worksheet")
  }
  assert_eq(sheet.cells[0].value, "0012")
  assert_eq(sheet.cells[1].value_type, "number")
  let numbers = office_document_set_xlsx_cell(
    opened,
    part,
    "AA7",
    "5",
    None,
    value_type="number",
  ).unwrap()
  let formula = office_document_set_xlsx_cell(
    numbers,
    part,
    "AA7",
    "5",
    Some("=SUM(4,5)"),
    value_type="formula",
  ).unwrap()
  let text = office_document_set_xlsx_cell(
    formula,
    part,
    "A7",
    "=0007",
    None,
    value_type="text",
  ).unwrap()
  let saved = office_document_save_bytes(text)
  let reopened = office_document_open_bytes("sample.xlsx", saved).unwrap()
  guard reopened.supported is Spreadsheet([updated]) else {
    fail("expected saved worksheet")
  }
  assert_eq(updated.cells.map(cell => cell.value), ["=0007", "9", "11", "33"])
  assert_eq(updated.cells[0].formula, None)
  assert_eq(updated.cells[1].formula, Some("SUM(4,5)"))
  let archive = @leafopc.open(saved)
  assert_true(
    archive.parts.any(p => {
      p.name == "custom/preserved.bin" && p.content == [0x00, 0xff, 0x42]
    }),
  )
  let converted = office_document_set_xlsx_cell(
    reopened,
    part,
    "AA7",
    "10",
    None,
    value_type="number",
  ).unwrap()
  guard converted.supported is Spreadsheet([last]) else {
    fail("expected numeric edit")
  }
  assert_eq(last.cells[1].formula, None)
  assert_eq(last.cells[3].value, "36")
  assert_true(
    office_document_set_xlsx_cell(
      reopened,
      part,
      "AA7",
      "ZZ",
      None,
      value_type="number",
    )
    is Err("Enter a valid number."),
  )
  assert_true(
    office_document_set_xlsx_cell(reopened, part, "AA7", "", Some("AC7"))
    is Err("Remove the circular reference before saving."),
  )
}

///|
async test "workspace XLSX save returns calculated values and rejects unsupported formulas without rewriting" {
  let project = @env.current_dir().unwrap_or(".")
  let root = @pathx.join(project, "_build/office-sheet-route")
  if !@fs.exists(root) {
    @fs.mkdir(root, permission=0o755)
  }
  let workspace = @desk.workspace(
    id="sheets",
    name="Sheets",
    root_path=root,
    kind=MoonBook,
  )
  let path = @pathx.join(root, "sample.xlsx")
  let initial = Bytes::from_array(valid_xlsx_bytes().exact_view())
  @fs.write_file(path, initial, create_mode=CreateOrTruncate)
  let receipt = save_workspace_office(
    workspace,
    "sample.xlsx",
    @base64.encode(initial.exact_view()),
    {
      "operation": "xlsx-cell",
      "sheet_part": "xl/worksheets/sheet1.xml",
      "reference": "A1",
      "value_type": "formula",
      "formula": "XLOOKUP(3,B1:B2,C1:C2,SUM(1,2,3))",
    },
  ).unwrap()
  let baseline = json_string(receipt, "baseline", default="")
  let saved = @fs.read_file(path).binary()
  assert_eq(@base64.decode(baseline), saved)
  let sheet = @leafxlsx.read_sheets(@leafopc.open(saved.to_fixedarray()))[0].1
  assert_eq(
    sheet.cells[0].value,
    Formula(expression="XLOOKUP(3,B1:B2,C1:C2,SUM(1,2,3))", cached=Some("6")),
  )
  let attempted = save_workspace_office(workspace, "sample.xlsx", baseline, {
    "operation": "xlsx-cell",
    "sheet_part": "xl/worksheets/sheet1.xml",
    "reference": "A1",
    "value_type": "formula",
    "formula": "UNSUPPORTED_FUNCTION(B1,C1:C2,D1:D2)",
  })
  guard attempted is Err(error) else {
    fail("unsupported formula should not save")
  }
  assert_eq(json_int(error, "code", default=0), 422)
  assert_eq(@fs.read_file(path).binary(), saved)
}
