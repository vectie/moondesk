///|
async test "Book creates editable charts and slides from the inspected revision without overwriting" {
  @moonlib/fsx.with_temporary_directory("desk-chart-", root => {
    let workspace = @desk.workspace(
      id="report",
      name="Reports",
      root_path=root,
      kind=MoonBook,
    )
    let input = "Month,Sales,Code\n一月,12,001\n二月,17,002"
    @fs.write_file(root + "/README", input, create_mode=CreateNew)
    assert_true(
      save_workspace_office(workspace, "README", "", {
        "operation": "output-inspect",
      })
      is Err({ "code": 422, .. }),
    )
    @fs.write_file(root + "/data.csv", input, create_mode=CreateNew)
    let preview = save_workspace_office(workspace, "data.csv", "", {
      "operation": "output-inspect",
    }).unwrap()
    guard preview
      is {
        "digest": String(digest),
        "info": { "numeric": [String("Sales")], .. },
        ..
      } else {
      fail(preview.stringify())
    }
    for format in ["xlsx", "pptx"] {
      let output = "sales." + format
      let body : Json = {
        "operation": "output-create",
        "format": format,
        "destination": output,
        "category": "Month",
        "measures": ["Sales"],
        "chart": "line",
        "digest": digest,
        "pivot": true,
      }
      let receipt = save_workspace_office(workspace, "data.csv", "", body).unwrap()
      assert_eq(json_string(receipt, "output", default=""), output)
      let data = @fs.read_file(root + "/" + output).binary()
      let archive = @leafopc.open(data.to_fixedarray())
      if format == "xlsx" {
        assert_true(archive.text("xl/charts/chart1.xml").contains("lineChart"))
      } else {
        assert_true(archive.text("ppt/charts/chart1.xml").contains("lineChart"))
      }
      assert_true(
        save_workspace_office(workspace, "data.csv", "", body) is Err(_),
      )
      assert_eq(@fs.read_file(root + "/" + output).binary(), data)
    }
    assert_eq(@fs.read_file(root + "/data.csv").text(), input)
    let first = root + "/data-review.docx"
    @fs.write_file(first, "source", create_mode=CreateNew)
    assert_eq(
      office_output_suggestion(first, "data-review.docx", "docx"),
      "data-review-2.docx",
    )
    @fs.write_file(root + "/data-review-2.docx", "taken", create_mode=CreateNew)
    assert_eq(
      office_output_suggestion(first, "data-review.docx", "docx"),
      "data-review-3.docx",
    )
    assert_eq(
      office_output_suggestion(
        root + "/data-review-2.docx",
        "data-review-2.docx",
        "docx",
      ),
      "data-review-3.docx",
    )
    @fs.write_file(
      root + "/data.csv",
      "Month,Sales\nMar,55",
      create_mode=CreateOrTruncate,
    )
    let stale = save_workspace_office(workspace, "data.csv", "", {
      "operation": "output-create",
      "format": "xlsx",
      "destination": "stale.xlsx",
      "category": "Month",
      "measures": ["Sales"],
      "digest": digest,
    })
    assert_true(stale is Err({ "code": 422, .. }))
    assert_false(@fs.exists(root + "/stale.xlsx"))
  })
}

///|
async test "Book exports DOCX to PDF then assembles pages in a new file" {
  @moonlib/fsx.with_temporary_directory("desk-pages-", root => {
    let workspace = @desk.workspace(
      id="reports",
      name="Reports",
      root_path=root,
      kind=MoonBook,
    )
    let original = Bytes::from_array(valid_docx_bytes().exact_view())
    @fs.write_file(root + "/letter.docx", original, create_mode=CreateNew)
    let preview = save_workspace_office(workspace, "letter.docx", "", {
      "operation": "output-inspect",
    }).unwrap()
    let digest = json_string(preview, "digest", default="")
    let exported = save_workspace_office(workspace, "letter.docx", "", {
      "operation": "output-create",
      "digest": digest,
      "destination": "letter.pdf",
      "format": "pdf",
    })
    if exported is Err(error) {
      fail(error.stringify())
    }
    let pages = save_workspace_office(workspace, "letter.pdf", "", {
      "operation": "output-inspect",
    }).unwrap()
    guard pages is { "digest": String(source), "info": { "pages": 1, .. }, .. } else {
      fail(pages.stringify())
    }
    let assembled = save_workspace_office(workspace, "letter.pdf", "", {
      "operation": "output-create",
      "digest": source,
      "destination": "book.pdf",
      "pages": "1-1",
      "append": [{ "path": "letter.pdf", "pages": "all" }],
    })
    if assembled is Err(error) {
      fail(error.stringify())
    }
    let count = @pdfpages.count(
      @fs.read_file(root + "/book.pdf").binary().to_fixedarray(),
    )
    assert_eq(count, 2)
    assert_eq(@fs.read_file(root + "/letter.docx").binary(), original)
  })
}
