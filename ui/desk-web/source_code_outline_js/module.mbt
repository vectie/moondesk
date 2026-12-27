///|
/// Lexical hints only. Keep UTF-16 indices aligned with the original draft
/// even when comments and quoted strings contain supplementary characters.
priv enum Mask {
  Code
  Comment
  Quote(UInt16, Bool)
}

///|
fn word(c : UInt16) -> Bool {
  c is ('a'..<='z' | 'A'..<='Z' | '0'..<='9' | '_' | '$')
}

///|
fn regex_end(line : StringView, start : Int32) -> Int32 {
  let mut in_class = false
  let mut i = start + 1
  while i < line.length() {
    match line[i] {
      '\\' => i += 1
      '[' => in_class = true
      ']' => in_class = false
      '/' if !in_class => return i + 1
      _ => ()
    }
    i += 1
  }
  line.length()
}

///|
/// Track only the lexical state needed across lines. Build a masked prefix
/// when code resumes after a comment or literal, leaving ordinary lines alone.
fn visible_code(
  line : StringView,
  state : Ref[Mask],
  python~ : Bool,
  js~ : Bool,
  expression~ : Ref[Bool],
) -> String {
  let mut i = 0
  let mut start = 0
  let len = line.length()
  let mut visible = ""
  while i < len {
    let c = line[i]
    let next : UInt16 = if i + 1 < len { line[i + 1] } else { 0 }
    match state.val {
      Comment =>
        if c == '*' && next == '/' {
          i += 2
          start = i
          state.val = Code
        } else {
          i += 1
        }
      Quote(delimiter, triple) =>
        if c == '\\' {
          i += 2
        } else if c == delimiter &&
          (!triple || (next == c && i + 2 < len && line[i + 2] == c)) {
          i += if triple { 3 } else { 1 }
          start = i
          state.val = Code
        } else {
          i += 1
        }
      Code => {
        if (python && c == '#') || (!python && c == '/' && next == '/') {
          break
        }
        let block = !python && c == '/' && next == '*'
        let literal = c is ('"' | '\'' | '\u{0060}')
        let regexp = js && c == '/' && expression.val
        if block || literal || regexp {
          visible += " ".repeat(start - visible.length()) +
            line[start:i].to_owned()
          if block {
            state.val = Comment
            i += 2
          } else if literal {
            let triple = python && next == c && i + 2 < len && line[i + 2] == c
            state.val = Quote(c, triple)
            expression.val = false
            i += if triple { 3 } else { 1 }
          } else {
            i = regex_end(line, i)
            start = i
            expression.val = false
          }
        } else if !js || c is (' ' | '\t' | '\r') {
          i += 1
        } else if word(c) {
          let from = i
          i += 1
          while i < len && word(line[i]) {
            i += 1
          }
          expression.val = line[from:i]
            is ("return"
            | "throw"
            | "case"
            | "delete"
            | "void"
            | "typeof"
            | "instanceof"
            | "in"
            | "of"
            | "yield"
            | "await")
        } else if (c == '+' || c == '-') && c == next {
          expression.val = false
          i += 2
        } else {
          expression.val = c
            is ('='
            | '('
            | '['
            | '{'
            | ','
            | ':'
            | ';'
            | '!'
            | '?'
            | '&'
            | '|'
            | '+'
            | '-'
            | '*'
            | '%'
            | '^'
            | '~'
            | '<'
            | '>')
          i += 1
        }
      }
    }
  }
  if state.val is Code && start < i {
    return visible +
      " ".repeat(start - visible.length()) +
      line[start:i].to_owned()
  }
  if js && i == len && state.val is Quote(delim, _) && delim != '\u{0060}' {
    // JS and TS recover from unfinished single-line literals at the newline.
    state.val = Code
    expression.val = true
  }
  visible
}

///|
fn code_outline(text : String, language : String) -> @bridge.V {
  let entries = @bridge.list([])
  let pattern = match language {
    "MoonBit" =>
      "^\\s*(?:(?:pub(?:\\([^)]*\\))?|priv|async)\\s+)*(fn|struct|enum|trait|type|suberror|let|const)\\s+([A-Za-z_$][\\w$]*(?:::[A-Za-z_$][\\w$]*)?)"
    "Python" => "^\\s*(?:async\\s+)?(def|class)\\s+([A-Za-z_$][\\w$]*)"
    "JavaScript" | "TypeScript" =>
      "^\\s*(?:(?:export|default|declare|abstract|async)\\s+)*(function|class|interface|enum|type|const|let|var)\\s+\\*?\\s*([A-Za-z_$][\\w$]*)"
    _ =>
      return @bridge.object([
        ("supported", @bridge.value(false)),
        ("entries", entries),
      ])
  }
  let outline = @bridge.object([
    ("supported", @bridge.value(true)),
    ("entries", entries),
  ])
  if text.length() > 120000 {
    @bridge.put(
      outline,
      "unavailable",
      @bridge.value("Code outline unavailable above 120,000 UTF-16 characters"),
    )
    |> ignore
    return outline
  }
  let declaration = @bridge.construct(@bridge.global("RegExp"), [
    @bridge.value(pattern),
  ])
  let python = language == "Python"
  let js = language == "JavaScript" || language == "TypeScript"
  let state = Ref(Code)
  let expression = Ref(true)
  let mut offset = 0
  for index, line in text.split("\n") {
    let source = visible_code(line, state, python~, js~, expression~)
    let result = @bridge.call(declaration, "exec", [@bridge.value(source)])
    if @bridge.present(result) {
      let name = @bridge.text(@bridge.get(result, "2"))
      // The declaration ends at the name, even if the name also occurs in
      // a modifier or the declaration keyword.
      let column = @bridge.text(@bridge.get(result, "0")).length() -
        name.length()
      let start = offset + column
      @bridge.call(entries, "push", [
        @bridge.object([
          ("name", @bridge.value(name)),
          ("kind", @bridge.get(result, "1")),
          ("line", @bridge.value(index + 1)),
          ("column", @bridge.value(column + 1)),
          ("start", @bridge.value(start)),
          ("end", @bridge.value(start + name.length())),
        ]),
      ])
      |> ignore
    }
    offset += line.length() + 1
  }
  outline
}

///|
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.object([("codeOutline", @bridge.value(code_outline))])
}
