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
