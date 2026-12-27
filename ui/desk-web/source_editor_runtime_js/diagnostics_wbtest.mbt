///|
fn check_brackets(path : String, text : String) -> String {
  let scan = BracketScan::new(
    @source_syntax.diagnostic_tokenizer(path).unwrap(),
  )
  let doc = @doc.Doc::new(text)
  defer doc.dispose()
  let (_, problem) = scan.step(doc, () => false)
  problem.map(item => item.message()).unwrap_or("")
}

///|
test "unmatched brackets ignore strings, comments, regexps and multiline lexical state" {
  for
    (path, text) in [
      ("main.mbt", "fn main {\n  println(\"}\") // ]\n}"),
      ("unit.ts", "function fn() {\n /*\n )\n */ return /[(]/.test(\"]\");\n}"),
      ("unit.js", "const f = () => `} ${1 + 2} )`;"),
      ("code.py", "if True:\n  s = '''\n  ]\n  ''' # {"),
      ("main.rs", "fn main() {\n let n = [1,2]; // }\n}"),
    ] {
    assert_eq(check_brackets(path, text), "", msg=path)
  }
  assert_eq(
    check_brackets("main.ts", "const x = [\n  \"😀\", )"),
    "Line 2, col 9 · unmatched )",
  )
  assert_eq(
    check_brackets("main.mbt", "fn f() {\n // }"),
    "Line 1, col 8 · unmatched {",
  )
  assert_eq(
    check_brackets("main.py", "print(1]"),
    "Line 1, col 8 · unmatched ]",
  )
}

///|
test "strict JSON marks the offending UTF-16 unit without altering undo" {
  for text in [" ", "{ \"😀\": [0, \"}\"] }", "null"] {
    assert_true(invalid_json(text) is None)
  }
  let text = "{\n  \"😀\": 1,\n}"
  let problem = invalid_json(text).unwrap()
  assert_eq(problem.message(), "Line 3, col 1 · invalid JSON")
  assert_eq(
    invalid_json("[\"😀\", ]").unwrap().message(),
    "Line 1, col 8 · invalid JSON",
  )
  let doc = @doc.Doc::new(text)
  defer doc.dispose()
  let mark = mark_problem(doc, problem, "位置").unwrap()
  let (start, end) = mark.find_range().unwrap()
  assert_eq(doc.get_range(start, end), "}")
  assert_eq(mark.options().title, Some("位置"))
  mark.clear()
  assert_true(doc.get_all_marks().is_empty())
  assert_eq(doc.history_size(), (0, 0))
  assert_eq(
    invalid_json("{\n  \"test\":\n").unwrap().message(),
    "Line 2, col 10 · invalid JSON",
  )
}

///|
test "edits invalidate grammar and delimiter state while converged lines skip the suffix" {
  let scan = BracketScan::new(
    @source_syntax.diagnostic_tokenizer("x.ts").unwrap(),
  )
  let lines = Array::make(
    5000, "let x = 1234567890 // abcdefghijklmnopqrstuvwxyz",
  )
  lines[0] = "function fn() {"
  lines[4999] = "}"
  let editor = @headless.Editor::new(lines.join("\n"))
  let doc = editor.doc()
  defer editor.dispose()
  let listener = doc.on("change", args => {
    if args is [_, Change(change), ..] {
      scan.invalidate(change)
    }
  })
  defer doc.off("change", listener)
  let mut steps = 0
  let yield_now = () => {
    steps += 1
    false
  }
  let scan_all = fn() {
    let (done, problem) = scan.step(doc, yield_now)
    if !done {
      abort("unexpected pause")
    }
    problem.map(item => item.message()).unwrap_or("")
  }
  assert_eq(scan_all(), "")
  assert_eq(steps, 5000)
  steps = 0
  doc.replace_range("name", @pos.Pos::new(2, 4), to=@pos.Pos::new(2, 5))
  assert_eq(scan_all(), "")
  assert_true(steps < 4)
  doc.replace_range("/*", @pos.Pos::new(15, 0))
  assert_eq(scan_all(), "Line 1, col 15 · unmatched {")
  doc.replace_range("*/", @pos.Pos::new(4995, 0))
  assert_eq(scan_all(), "")
  doc.replace_range("\n)", @pos.Pos::new(9, 0))
  assert_eq(scan_all(), "Line 11, col 1 · unmatched )")
  doc.replace_range("", @pos.Pos::new(9, 0), to=@pos.Pos::new(10, 1))
  assert_eq(scan_all(), "")
}

///|
test "a new edit while propagation is paused cannot reuse a stale suffix" {
  let scan = BracketScan::new(
    @source_syntax.diagnostic_tokenizer("x.mbt").unwrap(),
  )
  let editor = @headless.Editor::new("fn main {\n  let n = 2\n  println(n)\n}")
  let doc = editor.doc()
  defer editor.dispose()
  let listener = doc.on("change", args => {
    if args is [_, Change(change), ..] {
      scan.invalidate(change)
    }
  })
  defer doc.off("change", listener)
  assert_true(scan.step(doc, () => false) is (true, None))
  doc.replace_range("{", @pos.Pos::new(0, 9))
  let mut progress = 0
  assert_true(
    scan.step(doc, () => {
      progress += 1
      progress == 2
    })
    is (false, None),
  )
  doc.replace_range("3", @pos.Pos::new(1, 10), to=@pos.Pos::new(1, 11))
  let (_, problem) = scan.step(doc, () => false)
  assert_eq(problem.unwrap().message(), "Line 1, col 9 · unmatched {")
  doc.replace_range("", @pos.Pos::new(0, 9), to=@pos.Pos::new(0, 10))
  assert_true(scan.step(doc, () => false) is (true, None))
}
