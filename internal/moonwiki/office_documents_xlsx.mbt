///|
fn office_spreadsheet_cell(cell : @leafscene.Cell) -> XlsxCell {
  let (value_type, value, formula) = match cell.value {
    Empty => ("text", "", None)
    Text(text) => ("text", text, None)
    Number(number) => ("number", number, None)
    Boolean(flag) => ("boolean", if flag { "TRUE" } else { "FALSE" }, None)
    Error(error) => ("error", error, None)
    Formula(expression~, cached~) =>
      ("formula", cached.unwrap_or(""), Some(expression))
  }
  {
    row: cell.row,
    column: cell.column,
    reference: @leafxlsx.cell_reference(cell.row, cell.column),
    value_type,
    value,
    formula,
  }
}

///|
fn office_spreadsheet(
  archive : @leafopc.Package,
) -> Result[OfficeDocumentModel, String] {
  let resolved = @leafxlsx.read_sheets(archive) catch {
    _ => return Err("Could not read the workbook or resolve its worksheets.")
  }
  if resolved.is_empty() {
    return Err("XLSX workbook has no supported sheets")
  }
  let sheets : Array[XlsxSheet] = []
  for (part, sheet) in resolved {
    sheets.push({
      part,
      name: sheet.name,
      chart: @leafxlsx.chart_preview(archive, part, sheet),
      cells: sheet.cells.map(office_spreadsheet_cell),
    })
  }
  Ok({
    kind: Xlsx,
    entries: archive.parts.map(part => (part.name, part.content)),
    editable_parts: sheets.map(sheet => sheet.part),
    supported: Spreadsheet(sheets),
    warnings: [],
  })
}

///|
fn office_document_set_xlsx_cell(
  document : OfficeDocumentModel,
  sheet_part : String,
  reference : String,
  value : String,
  formula : String?,
  value_type~ : String = "",
) -> Result[OfficeDocumentModel, String] {
  guard document.supported is Spreadsheet(sheets) else {
    return Err("Not an XLSX document")
  }
  guard sheets.search_by(sheet => sheet.part == sheet_part) is Some(index) else {
    return Err("Worksheet is outside the supported document model")
  }
  let sheet = sheets[index]
  guard sheet.cells.search_by(cell => cell.reference == reference) is Some(i) else {
    return Err("Adding cells is outside the supported XLSX subset")
  }
  let cell = sheet.cells[i]
  // A formula's displayed value is a derived cache, never an edit input.
  let expression = formula.unwrap_or("")
  let kind = if value_type != "" {
    value_type
  } else if expression != "" {
    "formula"
  } else if cell.value_type == "number" {
    "number"
  } else {
    "text"
  }
  let archive = @leafxlsx.set_cell_value(
    office_document_opc_package(document),
    sheet.name,
    cell.row,
    cell.column,
    kind,
    if kind == "formula" {
      expression
    } else {
      value
    },
  ) catch {
    InvalidWorkbook("invalid numeric cell value") =>
      return Err("Enter a valid number.")
    InvalidWorkbook("circular formula reference") =>
      return Err("Remove the circular reference before saving.")
    InvalidWorkbook("value edit targets a non-anchor merged cell") =>
      return Err("Edit the top-left cell of the merged range.")
    InvalidWorkbook(
      "shared, array and data-table formula edits are unsupported",
    ) => return Err("Shared, array and data table formulas are read-only.")
    _ => return Err("Cannot recalculate this workbook. The file is unchanged.")
  }
  // Reproject every dependent value from the package that will be written.
  office_spreadsheet(archive)
}
