///|
/// Suggest the next sibling, without reserving or overwriting a file.
async fn office_output_suggestion(
  absolute : String,
  clean : String,
  format : String,
) -> String {
  let suffix = match format {
    "docx" => "-review"
    "pdf" => if clean.to_lower().has_suffix(".pdf") { "-pages" } else { "" }
    _ => "-chart"
  }
  let stem = clean.rev_split_once(".").unwrap().0.to_owned()
  let (base, first) = if suffix != "" && stem.has_suffix(suffix) {
    (stem, 2)
  } else if suffix != "" &&
    stem.rev_split_once("-") is Some((base, num)) &&
    base.has_suffix(suffix) &&
    num.length() < 9 &&
    !num.is_empty() &&
    num.iter().all(c => c >= '0' && c <= '9') {
    (base.to_owned(), (@string.parse_int(num) catch { _ => 1 }) + 1)
  } else {
    (stem + suffix, 1)
  }
  for n = first; ; n = n + 1 {
    let candidate = base + (if n == 1 { "" } else { "-\{n}" }) + "." + format
    if !@fs.exists(
        @pathx.join(
          parent_path_for_created_entry(absolute),
          @desk.display_name(candidate),
        ),
      ) {
      return candidate
    }
  }
}

///|
/// Output transactions never mutate the source or a previous export.
async fn workspace_office_output(
  workspace : @desk.DeskWorkspace,
  path : String,
  payload : Json,
) -> Result[Json, Json] {
  let chinese = json_bool(payload, "chinese", default=false)
  fn fail(en : String, zh : String) -> Result[Json, Json] {
    Err({
      "code": 422,
      "reason": "Unprocessable Content",
      "error": if chinese {
        zh
      } else {
        en
      },
    })
  }
  guard resolve_workspace_existing_path(workspace.root_path, path)
    is Some((absolute, clean)) &&
    !is_directory(absolute) else {
    return fail(
      "Reopen a saved file in this book.", "请重新打开此知识库中已保存的文件。",
    )
  }
  let bytes = @fs.read_file(absolute).binary() catch {
    _ => return fail("Cannot read the source file.", "无法读取源文件。")
  }
  let digest = @crypto.bytes_to_hex_string(@crypto.sha256(bytes))
  let inspect = payload is { "operation": "output-inspect", .. }
  if !inspect && json_string(payload, "digest", default="") != digest {
    return fail(
      "The source changed. Reopen this panel to refresh.", "源文件已变更，请重新打开面板。",
    )
  }
  let lower = clean.to_lower()
  let word = lower.has_suffix(".docx")
  let pdf = lower.has_suffix(".pdf")
  let export_pdf = lower.has_suffix(".pptx") ||
    (word && payload is { "format": "pdf", .. })
  guard word || pdf || export_pdf || json_table_path(clean) else {
    return fail(
      "Choose a saved table, Word file, presentation or PDF.", "请选择已保存的表格、Word 文档、演示文稿或 PDF。",
    )
  }
  let slides = !word && payload is { "format": "pptx", .. }
  let names : Map[String, Json] = Map([])
  if inspect {
    let formats = if word {
      ["docx", "pdf"]
    } else if pdf || export_pdf {
      ["pdf"]
    } else {
      ["xlsx", "pptx"]
    }
    for format in formats {
      names[format] = Json::string(
        office_output_suggestion(absolute, clean, format),
      )
    }
  }
  fn preview(info : Json) -> Result[Json, Json] {
    Ok({ "digest": digest, "info": info, "names": names })
  }
  let data = if pdf {
    let source = bytes.to_fixedarray()
    if inspect {
      let count = @pdfpages.count(source, chinese~) catch {
        @pdfpages.InvalidPages(reason) => return fail(reason, reason)
      }
      return preview({ "pages": count })
    }
    let files = [source]
    let selections = [json_string(payload, "pages", default="all")]
    for entry in json_array_items(payload, "append") {
      let other = json_string(entry, "path", default="")
      guard other.to_lower().has_suffix(".pdf") &&
        resolve_workspace_existing_path(workspace.root_path, other)
        is Some((file, _)) &&
        !is_directory(file) else {
        return fail(
          "Choose an existing PDF in this book.", "请选择知识库中已有的 PDF。",
        )
      }
      let content = @fs.read_file(file).binary() catch {
        _ =>
          return fail(
            "Cannot read the added PDF.", "无法读取添加的 PDF。",
          )
      }
      files.push(content.to_fixedarray())
      selections.push(json_string(entry, "pages", default="all"))
    }
    @pdfpages.assemble(files, selections, chinese~) catch {
      @pdfpages.InvalidPages(reason) => return fail(reason, reason)
    }
  } else if export_pdf {
    if inspect {
      return preview({ "format": "pdf" })
    }
    @layout_export.render(
      bytes.to_fixedarray(),
      kind=if word { "docx" } else { "pptx" },
      chinese~,
    ) catch {
      @layout_export.ExportFailed(reason) => return fail(reason, reason)
    }
  } else if word {
    if inspect {
      let info = @wordreport.inspect_docx(bytes.to_fixedarray()) catch {
        _ =>
          return fail(
            "Cannot read revisions or fields in this document.", "无法读取此文档的修订或字段。",
          )
      }
      return preview(info)
    }
    guard payload is { "action": action, .. } else {
      return fail("Choose a document edit.", "请选择文档操作。")
    }
    @wordreport.edit_docx(bytes.to_fixedarray(), action) catch {
      @wordreport.InvalidReport(reason) =>
        return fail(
          reason, "无法应用此更改，请检查所选修订或填写的字段。",
        )
      _ => return fail("Cannot edit this document.", "无法编辑此文档。")
    }
  } else {
    let sheet = match payload {
      { "sheet": String(name), .. } if name != "" => Some(name)
      _ => None
    }
    let source = match parse_workspace_table(clean, bytes, sheet?) {
      Err(message) =>
        return fail(
          message, "无法读取此表格，请检查格式和工作表。",
        )
      Ok(table) => table
    }
    let table = source.table
    if inspect {
      let count = table.rows.length()
      let sample : @jsontable.Table = {
        ..table,
        rows: table.rows[:count.min(5)].to_owned(),
      }
      return preview({
        "columns": table.columns,
        "numeric": @chartbook.numeric_columns(table),
        "sample": sample.text_rows(),
        "count": count,
        "sheet": source.selected_sheet.unwrap_or(""),
        "sheets": source.sheet_names,
      })
    }
    let measures = json_array_items(payload, "measures").filter_map(item => {
      match item {
        String(name) => Some(name)
        _ => None
      }
    })
    let category = json_string(payload, "category", default="")
    let chart = json_string(payload, "chart", default="column")
    let title = json_string(payload, "title", default="")
    let pivot = json_bool(payload, "pivot", default=false)
    try {
      if slides {
        @chartbook.create_slides(
          table,
          category~,
          measures~,
          chart~,
          title~,
          chinese~,
        )
      } else {
        @chartbook.create(
          table,
          category~,
          measures~,
          chart~,
          title~,
          pivot~,
          chinese~,
        )
      }
    } catch {
      @chartbook.InvalidReport(reason) => return fail(reason, reason)
    }
  }
  let suffix = if pdf || export_pdf {
    ".pdf"
  } else if word {
    ".docx"
  } else if slides {
    ".pptx"
  } else {
    ".xlsx"
  }
  let destination = json_string(payload, "destination", default="")
  guard destination.to_lower().has_suffix(suffix) &&
    resolve_workspace_write_path(workspace.root_path, destination)
    is Some((target, output)) else {
    return fail(
      "Choose a \{suffix} path inside the book.",
      "请选择知识库中的 \{suffix} 文件路径。",
    )
  }
  @fs.write_file(
    target,
    Bytes::from_array(data.exact_view()),
    create_mode=CreateNew,
  ) catch {
    _ =>
      if @fs.exists(target) {
        return fail(
          "File already exists. Choose a new name.", "文件已存在，请更改文件名。",
        )
      } else {
        return fail(
          "Cannot save here. Choose an existing folder.", "无法保存，请选择已有的文件夹。",
        )
      }
  }
  Ok({ "output": output })
}
