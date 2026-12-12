///|
async test "same filename keeps the original, exact source and edited versions independently" {
  @moonlib/fsx.with_temporary_directory("work-versions-", root => {
    let book = work_continuation_fixture(root~).workspace
    let path = "wiki/week%20+1.md"
    let csv = "raw/attendance.csv"
    let data = "name,count\nA,28\n"
    assert_true(@fsx.write_confined_text(root, path, "32 人\n"))
    assert_true(@fsx.write_confined_text(root, csv, data))
    let request : Json = {
      "task_id": "thread",
      "proof": {
        "path": csv,
        "digest": work_digest(data),
        "row": 2,
        "column": 1,
      },
    }
    guard work_version_save(book, path, "32 人\n", "28 人\n", request)
      is Ok(saved) else {
      fail("save")
    }
    assert_true(
      work_version_save(book, path, "28 人\n", "28 人\n", request) is Ok(_),
    )
    assert_true(
      work_version_save(book, path, "32 人\n", "6 人\n", request) is Err(_),
    )
    let id = mooncode_output_text(mooncode_output_field(saved, "version"), "id")
    assert_true(@fsx.write_confined_text(root, csv, "name,count\nA,27\n"))
    assert_true(
      work_version_save(book, path, "28 人\n", "27 人\n", request) is Err(_),
    )
    assert_true(@fsx.write_confined_text(root, path, "new week"))
    guard work_version_read(root, path, "") is Some(history) else {
      fail("history")
    }
    let records = mooncode_output_items(history, "versions")
    assert_eq(records.length(), 2)
    assert_eq(mooncode_output_text(history, "content"), "new week")
    guard work_version_read(root, path, id) is Some(old) else {
      fail("old version")
    }
    assert_eq(mooncode_output_text(old, "content"), "28 人\n")
    assert_eq(mooncode_output_text(old, "source_content"), data)
    guard work_version_read(root, path, mooncode_output_text(records[1], "id"))
      is Some(original) else {
      fail("before")
    }
    assert_eq(mooncode_output_text(original, "content"), "32 人\n")
    assert_true(work_version_read(root, path, "missing") is None)
    assert_true(work_version_read(root, "../x.md", "") is None)
    assert_true(work_version_read(root, ".moonsuite/products/x.md", "") is None)
  })
}

///|
async test "only successful builds replace the last PDF of this exact source" {
  @moonlib/fsx.with_temporary_directory("work-preview-", root => {
    let path = work_data_path(root, "main.tex", ".pdf")
    assert_true(retain_workspace_pdf(path, b"pdf1"))
    assert_true(retain_workspace_pdf(path, b"pdf2"))
    assert_eq(@fs.read_file(path).binary(), b"pdf2")
    assert_false(@fs.exists(work_data_path(root, "other/main.tex", ".pdf")))
    assert_false(
      @fs.exists(work_data_path(root + "/other", "main.tex", ".pdf")),
    )
  })
}
