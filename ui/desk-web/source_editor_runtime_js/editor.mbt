///|
/// One mounted viewport. Each open file owns its document, undo history,
/// selections and scroll offsets, even while the Code panel is unmounted.
priv struct SourceView {
  cm : @cm.Editor
  surface : @bridge.V
  input : @bridge.V
  canvas : @bridge.V
  bindings : @bridge.V
  mut observer : @bridge.V
  mut identity : String
  mut path : String
  mut indent : String
  mut text : String
  mut revision : String
  mut syncing : Bool
  mut last_selection : (Int32, Int32)
}

///|
priv struct SourceEditors {
  documents : Map[String, @doc.Doc]
  mut active : SourceView?
}

///|
fn source_query(node : @bridge.V, selector : String) -> @bridge.V {
  @bridge.method_if(node, "querySelector", [@bridge.value(selector)])
}

///|
fn source_data(node : @bridge.V, key : String) -> String {
  @bridge.text(@bridge.get(@bridge.get(node, "dataset"), key))
}

///|
fn source_text(input : @bridge.V) -> String {
  @bridge.get(input, "value").cast()
}

///|
fn SourceView::current(self : SourceView) -> Bool {
  !self.syncing &&
  @bridge.truth(@bridge.get(self.canvas, "isConnected")) &&
  source_data(self.surface, "sourceReady") == "true" &&
  self.identity ==
  source_data(self.surface, "workspaceId") +
  "\u{0000}" +
  source_data(self.surface, "sourcePath")
}

///|
/// Consume each jump once. An explicit jump wins over the saved scroll position.
fn take_selection(
  input : @bridge.V,
  identity : String,
) -> (@pos.Pos, @pos.Pos)? {
  let request = @bridge.get(input, "moonSelection")
  guard @bridge.present(request) else { return None }
  @bridge.put(input, "moonSelection", @bridge.missing) |> ignore
  let target = @bridge.text(@bridge.get(request, "workspace")) +
    "\u{0000}" +
    @bridge.text(@bridge.get(request, "path"))
  guard identity == target else { return None }
  Some(
    (
      @pos.Pos::new(
        @bridge.get(request, "sl").cast(),
        @bridge.get(request, "sc").cast(),
      ),
      @pos.Pos::new(
        @bridge.get(request, "el").cast(),
        @bridge.get(request, "ec").cast(),
      ),
    ),
  )
}

///|
fn SourceView::apply_selection(self : SourceView) -> Unit {
  guard self.current() &&
    take_selection(self.input, self.identity) is Some((anchor, head)) else {
    return
  }
  self.apply_host_text()
  self.cm.set_selection(anchor, head~)
  self.cm.scroll_into_view(pos=head)
  self.cm.focus()
}

///|
/// WebKit reports a disabled attribute mutation even when the value is
/// unchanged. Writing it during every sync would schedule the next sync.
fn set_source_disabled(button : @bridge.V, disabled : Bool) -> Unit {
  if @bridge.present(button) &&
    !@bridge.equal(@bridge.get(button, "disabled"), @bridge.value(disabled)) {
    @bridge.put(button, "disabled", @bridge.value(disabled)) |> ignore
  }
}

///|
fn SourceView::publish_history(self : SourceView) -> Unit {
  let (undo, redo) = self.cm.get_doc().history_size()
  @bridge.put(self.input, "moonCanUndo", @bridge.value(undo > 0)) |> ignore
  @bridge.put(self.input, "moonCanRedo", @bridge.value(redo > 0)) |> ignore
  for item in [("undo", undo), ("redo", redo)] {
    let button = source_query(
      self.surface,
      "[data-testid=\"source-" + item.0 + "\"]",
    )
    set_source_disabled(
      button,
      item.1 == 0 || @bridge.truth(@bridge.get(self.input, "disabled")),
    )
  }
}

///|
fn SourceView::publish_cursor(self : SourceView) -> Unit {
  let head = self.cm.get_cursor()
  let anchor = self.cm.get_cursor(which="anchor")
  let end = self.cm.index_from_pos(head)
  let start = if head.line() == anchor.line() {
    end + anchor.ch() - head.ch()
  } else {
    self.cm.index_from_pos(anchor)
  }
  self.last_selection = (start, end)
  let from = Int32::min(start, end)
  let to = Int32::max(start, end)
  if @bridge.get(self.input, "selectionStart").cast() != from ||
    @bridge.get(self.input, "selectionEnd").cast() != to ||
    (@bridge.text(@bridge.get(self.input, "selectionDirection")) == "backward") !=
    (start > end) {
    @bridge.call(self.input, "setSelectionRange", [
      @bridge.value(from),
      @bridge.value(to),
      @bridge.value(if start > end { "backward" } else { "forward" }),
    ])
    |> ignore
  }
  let position = source_query(
    self.surface,
    "[data-testid=\"source-cursor-position\"]",
  )
  if @bridge.present(position) {
    let selected = if start == end {
      ""
    } else {
      " · \{(end-start).abs()} selected"
    }
    @bridge.invoke(@bridge.get(self.bindings, "setUiText"), [
      position,
      @bridge.value("Ln \{head.line()+1}, Col \{head.ch()+1}" + selected),
    ])
    |> ignore
  }
}

///|
fn SourceView::receive_selection(self : SourceView, focus~ : Bool) -> Unit {
  guard self.current() && self.text == source_text(self.input) else { return }
  let a : Int32 = @bridge.get(self.input, "selectionStart").cast()
  let b : Int32 = @bridge.get(self.input, "selectionEnd").cast()
  let (start, end) = if @bridge.text(
      @bridge.get(self.input, "selectionDirection"),
    ) ==
    "backward" {
    (b, a)
  } else {
    (a, b)
  }
  if (start, end) != self.last_selection {
    self.cm.set_selection(
      self.cm.pos_from_index(start),
      head=self.cm.pos_from_index(end),
    )
  }
  if focus {
    self.cm.focus()
  }
}

///|
/// Apply a host command as one transaction. A prefix/suffix cut avoids
/// invalidating the rest of the syntax tree for a local command. Never split
/// a supplementary character shared by e.g. two different emoji.
fn source_splice(old : String, next : String) -> (Int32, Int32, String) {
  let limit = Int32::min(old.length(), next.length())
  let mut start = 0
  while start < limit && old[start] == next[start] {
    start += 1
  }
  if start > 0 && old[start - 1].to_int() is (0xD800..<=0xDBFF) {
    start -= 1
  }
  let mut tail = 0
  while start + tail < limit &&
        old[old.length() - tail - 1] == next[next.length() - tail - 1] {
    tail += 1
  }
  if tail > 0 && old[old.length() - tail].to_int() is (0xDC00..<=0xDFFF) {
    tail -= 1
  }
  (start, old.length() - tail, next[start:next.length() - tail].to_owned())
}

///|
fn SourceView::apply_host_text(self : SourceView) -> Unit {
  let next = source_text(self.input)
  guard next != self.text else { return }
  let (start, end, insert) = source_splice(self.text, next)
  self.syncing = true
  self.cm.replace_range(
    insert,
    self.cm.pos_from_index(start),
    to=self.cm.pos_from_index(end),
    origin="moonedit",
  )
  self.text = next
  self.syncing = false
  self.publish_history()
  self.diagnose()
}

///|
fn SourceView::diagnose(self : SourceView) -> Unit {
  schedule_diagnostics(
    self.cm,
    self.surface,
    @source_syntax.language_label(self.path),
    self.bindings,
  )
}

///|
fn SourceView::connect(self : SourceView, remember : () -> Unit) -> Unit {
  let ed = self.cm
  let input = self.input
  ed.set_extra_keys(
    Some(
      @keys.KeyMap::new({
        "Tab": Fn(cm => {
          cm.run_command(
            if cm.something_selected() {
              "indentMore"
            } else if self.indent == "tab" {
              "insertTab"
            } else {
              "insertSoftTab"
            },
          )
        }),
        "Shift-Tab": Cmd("indentLess"),
      }),
    ),
  )
  ignore(
    ed.on("changes", _ => {
      guard self.current() else { return }
      let text = ed.get_value()
      guard text != self.text else { return }
      self.text = text
      @bridge.put(input, "value", @bridge.value(text)) |> ignore
      self.publish_history()
      self.publish_cursor()
      @bridge.call(input, "dispatchEvent", [
        @bridge.construct(@bridge.global("Event"), [
          @bridge.value("input"),
          @bridge.object([("bubbles", @bridge.value(true))]),
        ]),
      ])
      |> ignore
      self.diagnose()
    }),
  )
  ignore(
    ed.on("cursorActivity", _ => if self.current() { self.publish_cursor() }),
  )
  ignore(ed.on("scroll", _ => if self.current() { remember() }))
  @bridge.put(input, "moonSelect", @bridge.value(() => self.apply_selection()))
  |> ignore
  @bridge.put(input, "moonScroller", @bridge.value(ed.get_scroller_element()))
  |> ignore
  @bridge.put(
    input,
    "moonFocus",
    @bridge.value(() => {
      if self.current() {
        self.apply_host_text()
        self.receive_selection(focus=true)
      }
    }),
  )
  |> ignore
  @bridge.call(input, "addEventListener", [
    @bridge.value("select"),
    @bridge.value(() => self.receive_selection(focus=false)),
  ])
  |> ignore
  @bridge.call(self.surface, "addEventListener", [
    @bridge.value("click"),
    @bridge.value((event : @bridge.V) => {
      let target = @bridge.method_if(@bridge.get(event, "target"), "closest", [
        @bridge.value(
          "[data-testid=\"source-undo\"],[data-testid=\"source-redo\"]",
        ),
      ])
      guard self.current() && @bridge.present(target) else { return }
      @bridge.call(event, "stopImmediatePropagation", []) |> ignore
      if source_data(target, "testid") == "source-undo" {
        ed.undo()
      } else {
        ed.redo()
      }
      ed.focus()
    }),
    @bridge.value(true),
  ])
  |> ignore
  @bridge.call(self.canvas, "addEventListener", [
    @bridge.value("keydown"),
    @bridge.value(event => self.shortcut(event)),
    @bridge.value(true),
  ])
  |> ignore
  if @bridge.present(@bridge.global("ResizeObserver")) {
    // ResizeObserver reports the initial size even without a resize. The
    // constructor just measured this viewport and painted the visible lines.
    let size = () => {
      (
        @bridge.number(@bridge.get(self.canvas, "clientWidth")),
        @bridge.number(@bridge.get(self.canvas, "clientHeight")),
      )
    }
    let mut measured = size()
    self.observer = @bridge.construct(@bridge.global("ResizeObserver"), [
      @bridge.value(() => {
        let current = size()
        if self.current() && current != measured {
          measured = current
          self.cm.refresh()
        }
      }),
    ])
    @bridge.call(self.observer, "observe", [self.canvas]) |> ignore
  }
}

///|
fn SourceView::shortcut(self : SourceView, event : @bridge.V) -> Unit {
  if !self.current() || @bridge.truth(@bridge.get(event, "isComposing")) {
    return
  }
  let key = @bridge.text(@bridge.get(event, "key")).to_lower()
  let command = @bridge.truth(@bridge.get(event, "metaKey")) ||
    @bridge.truth(@bridge.get(event, "ctrlKey"))
  let alt = @bridge.truth(@bridge.get(event, "altKey"))
  let shift = @bridge.truth(@bridge.get(event, "shiftKey"))
  // macOS Option+[ produces a smart quote, even with Command held.
  if command &&
    alt &&
    (key == "[" || @bridge.text(@bridge.get(event, "code")) == "BracketLeft") {
    @source_syntax.toggle_fold(self.cm)
  } else if command && (key == "z" || key == "y") {
    if shift || key == "y" {
      self.cm.redo()
    } else {
      self.cm.undo()
    }
  } else if (command && key is ("s" | "f" | "g" | "[" | "]" | " ")) ||
    (alt && key is ("arrowleft" | "arrowright")) ||
    (shift && alt && key == "arrowdown") ||
    key == "f12" ||
    (
      key is ("enter" | "arrowdown" | "arrowup" | "escape") &&
      @bridge.present(source_query(self.surface, ".source-completions.is-open"))
    ) {
    // Route host shortcuts through the same handlers as the plain text input.
    let forwarded = @bridge.construct(@bridge.global("KeyboardEvent"), [
      @bridge.value("keydown"),
      event,
    ])
    if @bridge.truth(@bridge.call(self.input, "dispatchEvent", [forwarded])) {
      return
    }
  } else {
    return
  }
  @bridge.call(event, "preventDefault", []) |> ignore
  @bridge.call(event, "stopPropagation", []) |> ignore
}
