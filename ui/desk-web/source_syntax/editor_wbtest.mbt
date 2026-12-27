///|
test "CodeMirror registry resolves all language names and their aliases" {
  assert_true(registry.languages().length() >= 168)
  assert_true(registry.names().length() >= 310)
  for lang in registry.languages() {
    assert_true(registry.tokenizer(lang.name) is Some(_))
    assert_eq(language("file." + lang.name), lang.name)
    for spelling in lang.aliases {
      assert_eq(language("file." + spelling), lang.name, msg=spelling)
    }
  }
}

///|
test "Typst files and Markdown fences embed the same Typst grammar" {
  let sample = "#let metric = 3"
  let direct = @headless.Session::new(sample, mode=mode_spec("index.typ"))
  defer direct.dispose()
  let embedded = @headless.Session::new(
    "```typst\n" + sample + "\n```",
    mode=mode_spec("index.md"),
  )
  defer embedded.dispose()
  ignore(direct.highlight_to(1))
  ignore(embedded.highlight_to(3))
  let spans = direct.line_spans(0).unwrap()
  assert_true(spans.any(s => s.style == Some("keyword")))
  assert_eq(
    embedded.line_spans(1).unwrap().map(s => s.style),
    spans.map(s => s.style),
  )
}

///|
test "edited fence activates embedded parser and changes propagate through its end" {
  let session = @headless.Session::new(
    "# Title\n```plain\nconst n = 10\n```\nplain",
    mode=mode_spec("readme.md"),
  )
  defer session.dispose()
  let has_keyword = line => {
    ignore(session.highlight_to(5))
    session.line_spans(line).unwrap().any(span => span.style == Some("keyword"))
  }
  assert_false(has_keyword(2))
  session
  .doc()
  .replace_range("ts", @selection.Pos::new(1, 3), to=@selection.Pos::new(1, 8))
  assert_true(has_keyword(2))
  assert_false(has_keyword(4))
}

///|
test "incremental mode reaches beyond the former highlight limit without restarting" {
  let lines = Array::make(
    5000, "let value = 1234567890 // abcdefghijklmnopqrstuvwxyz",
  )
  let session = @headless.Session::new(
    lines.join("\n"),
    mode=mode_spec("main.mbt"),
  )
  defer session.dispose()
  ignore(session.highlight_to(5000))
  assert_true(
    session.line_spans(4999).unwrap().any(s => s.style == Some("keyword")),
  )
  session.doc().replace_range("// ", @selection.Pos::new(4900, 0))
  assert_true(session.highlighted_to() > 4800)
  ignore(session.highlight_to(5000))
  assert_true(
    session.line_spans(4900).unwrap().any(s => s.style == Some("comment")),
  )
  assert_true(
    session.line_spans(4901).unwrap().any(s => s.style == Some("keyword")),
  )
}

///|
test "fold metadata keeps strings visible, folds code, headings and Python blocks" {
  for
    (path, sample) in [
      ("one.mbt", "fn foo() {\n  let a = \"}\"\n}"),
      ("main.ts", "function foo() {\n  const a = 1\n}"),
      ("readme.md", "# Heading\nText\n# Heading 2"),
      ("code.py", "if True:\n  print('Hello')\npass"),
    ] {
    let editor = @headless.Editor::new(sample, mode=mode_spec(path))
    defer editor.dispose()
    assert_true(editor.fold_mark(0) is CanFold, msg=path)
    editor.toggle_fold_line(0)
    assert_true(editor.fold_mark(0) is Folded, msg=path)
    editor.toggle_fold_line(0)
    assert_true(editor.fold_mark(0) is CanFold, msg=path)
    assert_eq(editor.doc().get_value(), sample)
  }
}

///|
test "enter uses the language's indentation rules in Code" {
  for
    (path, opener) in [
      ("main.mbt", "fn main {"),
      ("foo.ts", "function foo() {"),
      ("code.py", "if True:"),
    ] {
    let editor = @headless.Editor::new(
      opener,
      mode=mode_spec(path),
      config=@mode.ModeConfig::new(indent_unit=2),
    )
    defer editor.dispose()
    editor.doc().set_cursor(@selection.Pos::new(0, opener.length()))
    editor.exec_command("newlineAndIndent")
    assert_eq(editor.doc().get_value(), opener + "\n  ", msg=path)
  }
}

///|
test "deleting complete internal line tree branches preserves undo and redo" {
  let source = Array::makei(5000, i => "let value = \{i}").join("\n")
  let editor = @headless.Editor::new(source, mode=mode_spec("main.mbt"))
  defer editor.dispose()
  let doc = editor.doc()
  let replace = (first, last, text) => {
    editor.operation(() => {
      doc.replace_range(
        text,
        @selection.Pos::new(first, 0),
        to=@selection.Pos::new(last, 0),
      )
    })
  }
  replace(20, 4950, "let kept = 0\n")
  assert_eq(doc.line_count(), 71)
  assert_eq(doc.get_line(21), Some("let value = 4950"))
  doc.undo()
  assert_eq(doc.get_value(), source)
  replace(0, 4999, "")
  assert_eq(doc.get_value(), "let value = 4999")
  doc.undo()
  assert_eq(doc.get_value(), source)
  doc.redo()
  assert_eq(doc.get_value(), "let value = 4999")
  doc.undo()
  assert_eq(doc.get_value(), source)
}
