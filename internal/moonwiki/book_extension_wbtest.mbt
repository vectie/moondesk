///|
async test "Wiki and Code proposals share the selected book and preserve edits" {
  let root = @fs.tmpdir(prefix="desk-proposal")
  @fs.write_file(root + "/book.json", "{\"id\":\"book\"}")
  for mode in ["wiki", "code"] {
    let raw = (
      {
        "contract": "moondesk.book-extension.v1",
        "mode": mode,
        "book": "book",
        "product": "demo",
        "origin": "q1",
        "title": "Proposal",
        "draft": { "version": 1 },
        "markdown": "Source",
      } : Json).stringify()
    let saved = stage_book_extension(root, raw)
    assert_eq(stage_book_extension(root, raw), saved)
    guard saved is { "path": String(path), "adopted": false, .. } else {
      fail("receipt")
    }
    assert_true(
      if mode == "wiki" {
        path.has_prefix("wiki/reviews/")
      } else {
        path.has_prefix("inbox/")
      },
    )
    @fs.write_file(root + "/" + path, "Edited")
    let rejected = try {
      ignore(stage_book_extension(root, raw))
      false
    } catch {
      _ => true
    }
    assert_true(rejected)
    assert_eq(@fs.read_file(root + "/" + path).text(), "Edited")
  }
}
