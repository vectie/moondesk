///|
priv enum Delimiters {
  Empty
  Open(UInt16, Int32, Int32, Delimiters)
}

///|
priv struct SourceProblem {
  line : Int32
  column : Int32
  token : String
}

///|
fn SourceProblem::message(self : SourceProblem) -> String {
  let where_ = "Line \{self.line+1}, col \{self.column+1} · "
  if self.token == "" {
    where_ + "invalid JSON"
  } else {
    where_ + "unmatched " + self.token
  }
}

///|
fn bracket_problem(
  line : Int32,
  column : Int32,
  bracket : UInt16,
) -> SourceProblem {
  { line, column, token: bracket.to_char().unwrap().to_string(), }
}

///|
/// A shared immutable delimiter stack keeps checkpoints constant-space per
/// line. A balanced edit can rejoin the previous suffix at the next newline.
priv struct BracketScan {
  tokenizer : @syntax.Tokenizer
  checkpoints : Array[(@syntax.TokenizerState, Delimiters)]
  mut next : Int32
  mut through : Int32
}

///|
fn BracketScan::new(tokenizer : @syntax.Tokenizer) -> BracketScan {
  { tokenizer, checkpoints: [], next: 0, through: 0, }
}

///|
fn BracketScan::invalidate(self : BracketScan, change : @doc.ChangeObj) -> Unit {
  let from = change.from().line()
  let first = (from - self.tokenizer.lookahead).max(0)
  self.next = self.next.min(first)
  if change.text().length() != change.to().line() - from + 1 {
    // Line numbers embedded in cached openers no longer match the suffix.
    self.checkpoints.truncate(first)
  }
  self.through = self.through.max(change.to().line())
}

///|
/// Stop only between lines so the grammar's state includes every preceding
/// comment, string and embedded expression. Never tokenize the typing event.
fn BracketScan::step(
  self : BracketScan,
  doc : @doc.Doc,
  yield_now : () -> Bool,
) -> (Bool, SourceProblem?) {
  let mut line = self.next
  let initial = if line > 0 {
    self.checkpoints[line - 1]
  } else {
    (self.tokenizer.initial, Empty)
  }
  let mut state = initial.0
  let mut stack = initial.1
  let sink = @syntax.TokenSink::new(Repair, next_line=n => {
    doc.get_line(line + n).map(text => text[:])
  })
  while line < doc.line_count() {
    let text = doc.get_line(line).unwrap()
    sink.clear()
    state = self.tokenizer.tokenize_line(text[:], state, sink)
    for token in sink.tokens() {
      guard token.tag.token_type() is Punctuation else { continue }
      for col in token.start..<token.end {
        let c = text[col]
        match c {
          '(' | '[' | '{' => stack = Open(c, line, col, stack)
          ')' | ']' | '}' =>
            match stack {
              Open(open, _, _, tail) if (open, c)
                is (('(', ')') | ('[', ']') | ('{', '}')) => stack = tail
              _ => {
                self.checkpoints.truncate(line)
                self.next = line
                return (true, Some(bracket_problem(line, col, c)))
              }
            }
          _ => ()
        }
      }
    }
    if line < self.checkpoints.length() {
      let old = self.checkpoints[line]
      if line >= self.through && state == old.0 && physical_equal(stack, old.1) {
        line = self.checkpoints.length()
        state = self.checkpoints[line - 1].0
        stack = self.checkpoints[line - 1].1
        self.next = line
        continue
      }
      self.checkpoints[line] = (state, stack)
    } else {
      self.checkpoints.push((state, stack))
    }
    line += 1
    self.next = line
    if yield_now() {
      // An edit can interrupt this pass and rewind the scan. The cached
      // suffix cannot be trusted until the previously pending line is read.
      self.through = self.through.max(line)
      return (false, None)
    }
  }
  self.through = 0
  match stack {
    Empty => (true, None)
    Open(bracket, l, c, _) => (true, Some(bracket_problem(l, c, bracket)))
  }
}

///|
#warnings("-alert_visibility")
fn invalid_json(text : String) -> SourceProblem? {
  guard !text.trim().is_empty() else { return None }
  // The fast path avoids allocating a MoonBit AST for valid documents.
  // On failure use stable UTF-16 source coordinates instead of parsing the
  // browser-specific and sometimes unpositioned JSON error message.
  if @bridge.attempt(() => {
      @bridge.call(@bridge.global("JSON"), "parse", [@bridge.value(text)])
      |> ignore
      None
    })
    is Ok(_) {
    return None
  }
  let _ = @json.parse(text) catch {
    InvalidChar(p, _)
    | InvalidNumber(p, _)
    | InvalidIdentEscape(p)
    | DuplicateKey(p, _) =>
      return Some({ line: p.line - 1, column: p.column, token: "", })
    _ => {
      let end = text.trim_end()
      let line = end.split("\n").count() - 1
      let column = end.rev_after("\n").unwrap_or(end).length()
      return Some({ line, column, token: "", })
    }
  }
  None
}

///|
priv struct DiagnosticJob {
  doc : @doc.Doc
  scan : BracketScan?
  listener : @doc.DocHandler?
  mut marker : @doc.TextMarker?
  mut timer : @bridge.V
}

///|
let diagnostic_jobs : @bridge.V = @bridge.construct(@bridge.global("WeakMap"), [])

///|
fn show_problem(
  surface : @bridge.V,
  bindings : @bridge.V,
  problem : SourceProblem?,
) -> String {
  let label = source_query(
    surface, "[data-testid=\"source-local-diagnostics\"]",
  )
  guard @bridge.present(label) else { return "" }
  @bridge.invoke(@bridge.get(bindings, "setUiText"), [
    label,
    @bridge.value(problem.map(item => item.message()).unwrap_or("")),
  ])
  |> ignore
  @bridge.call(@bridge.get(label, "classList"), "toggle", [
    @bridge.value("has-problem"),
    @bridge.value(problem is Some(_)),
  ])
  |> ignore
  @bridge.text(@bridge.get(label, "textContent"))
}

///|
fn mark_problem(
  doc : @doc.Doc,
  problem : SourceProblem,
  title : String,
) -> @doc.TextMarker? {
  let text = doc.get_line(problem.line).unwrap_or("")
  guard text.length() > 0 else { return None }
  let mut col = problem.column.min(text.length() - 1)
  if col > 0 && text[col].is_trailing_surrogate() {
    col -= 1
  }
  let width = if text[col].is_leading_surrogate() { 2 } else { 1 }
  Some(
    doc.mark_text(
      @pos.Pos::new(problem.line, col),
      @pos.Pos::new(problem.line, col + width),
      options=@doc.MarkOptions::new(class_name="source-problem", title~),
    ),
  )
}

///|
fn DiagnosticJob::cancel(self : DiagnosticJob) -> Unit {
  if @bridge.present(self.timer) {
    @bridge.invoke(@bridge.global("clearTimeout"), [self.timer]) |> ignore
    self.timer = @bridge.missing
  }
  if self.marker is Some(mark) {
    mark.clear()
    self.marker = None
  }
}

///|
fn clear_diagnostics(
  editor : @cm.Editor,
  surface : @bridge.V,
  bindings : @bridge.V,
) -> Unit {
  let key = @bridge.value(editor)
  let value = @bridge.call(diagnostic_jobs, "get", [key])
  if @bridge.present(value) {
    let job : DiagnosticJob = value.cast()
    job.cancel()
    if job.listener is Some(listener) {
      job.doc.off("change", listener)
    }
    @bridge.call(diagnostic_jobs, "delete", [key]) |> ignore
  }
  show_problem(surface, bindings, None) |> ignore
}

///|
fn diagnostic_now() -> Double {
  @bridge.call(@bridge.global("performance"), "now", []).cast()
}

///|
fn DiagnosticJob::queue(
  self : DiagnosticJob,
  surface : @bridge.V,
  bindings : @bridge.V,
  delay : Int32,
) -> Unit {
  self.timer = @bridge.invoke(@bridge.global("setTimeout"), [
    @bridge.value(() => {
      self.timer = @bridge.missing
      guard @bridge.truth(@bridge.get(surface, "isConnected")) else { return }
      let problem = match self.scan {
        None => invalid_json(self.doc.get_value())
        Some(scan) => {
          let until = diagnostic_now() + 3.0
          let (done, problem) = scan.step(self.doc, () => {
            diagnostic_now() >= until
          })
          if !done {
            self.queue(surface, bindings, 0)
            return
          }
          problem
        }
      }
      let title = show_problem(surface, bindings, problem)
      self.marker = problem.bind(item => mark_problem(self.doc, item, title))
    }),
    @bridge.value(delay),
  ])
}

///|
fn schedule_diagnostics(
  editor : @cm.Editor,
  surface : @bridge.V,
  language : String,
  bindings : @bridge.V,
) -> Unit {
  let key = @bridge.value(editor)
  let value = @bridge.call(diagnostic_jobs, "get", [key])
  let job : DiagnosticJob = if @bridge.present(value) {
    value.cast()
  } else {
    let doc = editor.get_doc()
    let path = source_data(surface, "sourcePath")
    let scan = if language == "JSON" && path.to_lower().has_suffix(".json") {
      None
    } else {
      guard @source_syntax.diagnostic_tokenizer(path) is Some(tokenizer) else {
        return
      }
      // Only code grammars give punctuation the meaning of paired delimiters.
      guard tokenizer.name == "python" ||
        tokenizer.folding().any(rule => rule is Brackets(_)) else {
        return
      }
      Some(BracketScan::new(tokenizer))
    }
    let listener = scan.map(scan => {
      doc.on("change", args => {
        if args is [_, Change(change), ..] {
          scan.invalidate(change)
        }
      })
    })
    let next : DiagnosticJob = {
      doc,
      scan,
      listener,
      marker: None,
      timer: @bridge.missing,
    }
    @bridge.call(diagnostic_jobs, "set", [key, @bridge.value(next)]) |> ignore
    next
  }
  if job.marker is Some(_) {
    show_problem(surface, bindings, None) |> ignore
  }
  job.cancel()
  job.queue(surface, bindings, 180)
}
