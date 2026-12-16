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

///|
async test "MoonBit source is editable beside its proposal and never overwritten" {
  let root = @fs.tmpdir(prefix="desk-score")
  defer @fs.rmdir(root, recursive=true)
  @fs.write_file(root + "/book.json", "{\"id\":\"book\"}")
  let src = "pub fn score(_b : Array[Array[Double]]) -> Double? { None }"
  let raw = (
    {
      "contract": "moondesk.book-extension.v1",
      "mode": "code",
      "book": "book",
      "product": "moonfish",
      "origin": "author",
      "title": "Score",
      "draft": { "moonbit": src },
    } : Json).stringify()
  let result = stage_book_extension(root, raw)
  guard result
    is {
      "path": String(file),
      "source": String(path),
      "digest": String(hash),
      ..
    } else {
    fail("missing draft")
  }
  assert_eq(path, "inbox/" + hash + "/score.mbt")
  assert_eq(@fs.read_file(root + "/" + path).text(), src)
  assert_true(@fs.exists(root + "/" + file))
  assert_eq(stage_book_extension(root, raw), result)
  @fs.write_file(root + "/" + path, "local edit")
  let refused = try {
    ignore(stage_book_extension(root, raw))
    false
  } catch {
    _ => true
  }
  assert_true(refused)
  assert_eq(@fs.read_file(root + "/" + path).text(), "local edit")
}

///|
async test "a registered tool library adds one pointer and no growing inbox" {
  let root = @fs.tmpdir(prefix="desk-registry")
  defer @fs.rmdir(root, recursive=true)
  @fs.write_file(root + "/book.json", "{\"id\":\"finance\"}")
  for i in 0..<3 {
    let src = "// measured input\n".repeat(10000) + "candidate " + i.to_string()
    let input : Json = {
      "contract": "moondesk.book-extension.v1",
      "book": "finance",
      "title": "q",
      "mode": "code",
      "origin": i.to_string(),
      "product": "moonfish",
      "delivery": "registry",
      "draft": { "operation": "diagnostic", "moonbit": src },
    }
    assert_true(
      stage_book_extension(root, input.stringify())
      is {
        "delivery": "registry",
        "adopted": false,
        "draft": { "moonbit": String(body), .. },
        ..
      } &&
      body == src,
    )
  }
  assert_eq(@fs.readdir(root + "/inbox"), ["moonfish-tools.json"])
  assert_false(
    @fs.read_file(root + "/inbox/moonfish-tools.json")
    .text()
    .contains("candidate"),
  )
}
