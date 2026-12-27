///|
test "inline comments and literals keep UTF-16 offsets in declaration lines" {
  let text = "/* 🌙 */ pub /* note */ fn Cat::jump() {}\r\n/* fn fake() {} */ let item = \"cat\""
  let matches = @bridge.entries(
    @bridge.get(code_outline(text, "MoonBit"), "entries"),
  )
  assert_eq(matches.length(), 2)
  for i, name in ["Cat::jump", "item"] {
    let entry = matches[i]
    let start : Int32 = @bridge.get(entry, "start").cast()
    let end : Int32 = @bridge.get(entry, "end").cast()
    assert_eq(@bridge.text(@bridge.get(entry, "name")), name)
    assert_eq(text[start:end].to_owned(), name)
    assert_eq(@bridge.number(@bridge.get(entry, "line")), (i + 1).to_double())
  }
}

///|
test "lexical state spans masked lines and resumes at a declaration" {
  for
    (language, text) in [
      (
        "Python", "x = '''docstring\nclass Hidden:\n'''\nasync def shown(): pass",
      ),
      ("JavaScript", "/*\nclass Hidden {}\n*/ export function shown() {}"),
      ("TypeScript", "/[\"'\\/]/i.test(x)\n/* ` */ export type shown = string"),
      ("MoonBit", "/*\nfn hidden() {}\n*/ pub(all) struct shown {}"),
    ] {
    let entries = @bridge.entries(
      @bridge.get(code_outline(text, language), "entries"),
    )
    assert_eq(entries.length(), 1, msg=language)
    assert_eq(
      @bridge.text(@bridge.get(entries[0], "name")),
      "shown",
      msg=language,
    )
  }
}
