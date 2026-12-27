///|
test "only host editability changes reschedule the source runtime" {
  let record = fn(id : String, attribute : String) {
    @bridge.object([
      ("attributeName", @bridge.value(attribute)),
      (
        "target",
        @bridge.object([
          ("dataset", @bridge.object([("testid", @bridge.value(id))])),
        ]),
      ),
    ])
  }
  assert_false(
    ignored_source_mutation(record("source-editor-input", "disabled")),
  )
  assert_false(
    ignored_source_mutation(record("source-editor", "data-source-revision")),
  )
  assert_true(
    ignored_source_mutation(record("source-navigation-back", "disabled")),
  )
  assert_true(
    ignored_source_mutation(record("source-go-definition", "disabled")),
  )
  assert_true(ignored_source_mutation(record("other-panel", "disabled")))
}

///|
test "cached documents restore history, selection and scroll only for the same draft" {
  let editors : SourceEditors = { documents: Map([]), active: None, }
  let path = "main.mbt"
  let identity = "book\u{0000}" + path
  let (doc, first_restored) = editors.take_document(
    identity, path, "a\n月😀",
  )
  assert_false(first_restored)
  assert_eq(doc.history_size(), (0, 0))
  doc.replace_range("!", @pos.Pos::new(1, 3))
  doc.set_selection(@pos.Pos::new(1, 3), head=@pos.Pos::new(1, 1))
  doc.set_scroll_top(75)
  editors.documents[identity] = doc
  let (saved, restored) = editors.take_document(identity, path, "a\n月😀!")
  assert_true(restored)
  assert_true(editors.documents.is_empty())
  assert_eq(saved.scroll_top(), 75)
  assert_eq(saved.get_selection(), "😀")
  assert_eq(saved.get_cursor().ch(), 1)
  saved.undo()
  assert_eq(saved.get_value(), "a\n月😀")
  saved.redo()
  assert_eq(saved.get_value(), "a\n月😀!")
  editors.documents[identity] = saved
  let (external, reused) = editors.take_document(identity, path, "external")
  defer external.dispose()
  assert_false(reused)
  assert_eq(external.history_size(), (0, 0))
  assert_eq(external.scroll_top(), 0)
  external.undo()
  assert_eq(external.get_value(), "external")
}

///|
test "host commands replace one UTF-16 range without splitting emoji" {
  assert_eq(source_splice("before😀after", "before😃after"), (6, 8, "😃"))
  assert_eq(source_splice("hello", "hello\n猫"), (5, 5, "\n猫"))
  assert_eq(source_splice("a\nb\nc", "a\nc"), (2, 4, ""))
  assert_eq(source_splice("a", ""), (0, 1, ""))
  assert_eq(source_splice("", "🐱"), (0, 0, "🐱"))
  for old in ["", "a", "😀a", "😁a\nx", "x\u{10000}", "x\u{10400}"] {
    for
      next in ["", "猫", "\n", "😀a", "😁a\nx", "x\u{10000}", "x\u{10400}"] {
      let (start, end, text) = source_splice(old, next)
      assert_eq(old[:start].to_owned() + text + old[end:].to_owned(), next)
    }
  }
}

///|
test "composition after emoji and CRLF lines commits one undo step" {
  let initial = "a\r\n月😀id\r\nb"
  let editor = @headless.Editor::new(initial)
  defer editor.dispose()
  let doc = editor.doc()
  let after_emoji = doc.pos_from_index("a\n月😀".length())
  assert_eq((after_emoji.line(), after_emoji.ch()), (1, 3))
  doc.set_selection(after_emoji, head=@pos.Pos::new(1, 5))
  editor.compose_start()
  editor.compose_update("zh")
  editor.compose_update("zhong")
  editor.compose_commit("中文")
  assert_false(editor.is_composing())
  assert_eq(doc.get_value(line_sep="\r\n"), "a\r\n月😀中文\r\nb")
  assert_eq(doc.index_from_pos(doc.get_cursor()), "a\n月😀中文".length())
  assert_eq(doc.history_size(), (1, 0))
  doc.undo()
  assert_eq(doc.get_value(line_sep="\r\n"), initial)
  doc.redo()
  assert_eq(doc.get_value(), "a\n月😀中文\nb")
}

///|
test "host jumps are consumed once after the requested document swap only" {
  let input = @bridge.object([])
  let request = @bridge.object([
    ("workspace", @bridge.value("book")),
    ("path", @bridge.value("main.mbt")),
    ("sl", @bridge.value(18)),
    ("sc", @bridge.value(9)),
    ("el", @bridge.value(18)),
    ("ec", @bridge.value(2)),
  ])
  let identity = "book\u{0000}main.mbt"
  @bridge.put(input, "moonSelection", request) |> ignore
  assert_true(take_selection(input, "other\u{0000}main.mbt") is None)
  assert_true(take_selection(input, identity) is None)
  @bridge.put(input, "moonSelection", request) |> ignore
  let (anchor, head) = take_selection(input, identity).unwrap()
  assert_eq(
    (anchor.line(), anchor.ch(), head.line(), head.ch()),
    (18, 9, 18, 2),
  )
  assert_true(take_selection(input, identity) is None)
}
