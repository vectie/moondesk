///|
fn SourceEditors::detach(self : SourceEditors) -> Unit {
  guard self.active is Some(view) else { return }
  view.syncing = true
  clear_diagnostics(view.cm, view.surface, view.bindings)
  @bridge.method_if(view.observer, "disconnect", []) |> ignore
  // Remove the editor back-reference before preserving its document. A
  // detached tab must not keep a removed DOM tree and all its handlers alive.
  self.documents[view.identity] = view.cm.swap_doc(@doc.Doc::new(""))
  self.active = None
}

///|
fn SourceEditors::forget_closed(
  self : SourceEditors,
  surface : @bridge.V,
  workspace : String,
) -> Unit {
  let open = Set([])
  for
    button in @bridge.entries(
      @bridge.call(surface, "querySelectorAll", [
        @bridge.value(".source-editor-tab-select"),
      ]),
    ) {
    open.insert(
      workspace + "\u{0000}" + @bridge.text(@bridge.get(button, "title")),
    )
  }
  for key in self.documents.keys().to_array() {
    if !open.contains(key) {
      self.documents[key].dispose()
      self.documents.remove(key)
    }
  }
}

///|
fn SourceEditors::sync(
  self : SourceEditors,
  parts : @bridge.V,
  bindings : @bridge.V,
  position : @bridge.V,
  remember : () -> Unit,
) -> Unit {
  let input = @bridge.get(parts, "editor")
  let surface = @bridge.get(parts, "surface")
  let canvas = source_query(surface, ".source-editor-canvas")
  guard @bridge.present(canvas) else { return }
  let ready = source_data(surface, "sourceReady") == "true"
  let workspace = source_data(surface, "workspaceId")
  let path = source_data(surface, "sourcePath")
  let identity = workspace + "\u{0000}" + path
  let host = @bridge.get(canvas, "parentElement")
  if self.active is Some(view) && !@bridge.equal(view.canvas, canvas) {
    self.detach()
  }
  if !ready {
    if self.active is Some(view) {
      view.syncing = true
      clear_diagnostics(view.cm, view.surface, bindings)
      @bridge.call(@bridge.get(host, "classList"), "remove", [
        @bridge.value("has-code-mirror"),
      ])
      |> ignore
    }
    self.forget_closed(surface, workspace)
    return
  }
  // Discard and reload clear the reducer's revision. Do not retain the
  // discarded text as an undo step, even if undo was available while typing.
  let revision = source_data(surface, "sourceRevision")
  let view = if self.active is Some(view) &&
    view.identity == identity &&
    !view.syncing &&
    !(revision == "0" && view.revision != "0") {
    view.revision = revision
    view.apply_host_text()
    view
  } else {
    let value = source_text(input)
    let (doc, restored) = self.take_document(identity, path, value)
    // Settle the host geometry before CodeMirror measures it. Creating an
    // empty document and swapping the real one in would paint twice.
    @bridge.call(@bridge.get(host, "classList"), "add", [
      @bridge.value("has-code-mirror"),
    ])
    |> ignore
    let view = match self.active {
      Some(view) => {
        view.syncing = true
        clear_diagnostics(view.cm, surface, bindings)
        let old = view.cm.swap_doc(doc)
        if view.identity == identity {
          old.dispose()
        } else {
          self.documents[view.identity] = old
        }
        view.path = path
        view.identity = identity
        view.text = value
        view.revision = revision
        view.last_selection = (-1, -1)
        view
      }
      None => {
        let x = doc.scroll_left()
        let y = doc.scroll_top()
        let cm = @cm.Editor::create(canvas.cast(), doc~, config={
          "lineNumbers": true,
          "gutters": ["CodeMirror-linenumbers", "CodeMirror-foldgutter"],
          "smartIndent": true,
          "indentUnit": 2,
          "tabSize": 2,
          "undoDepth": 100,
          "viewportMargin": 8,
          "screenReaderLabel": Json::string(
            @bridge.text(
              @bridge.call(input, "getAttribute", [@bridge.value("aria-label")]),
            ),
          ),
        })
        let view : SourceView = {
          cm,
          input,
          canvas,
          bindings,
          surface,
          identity,
          path,
          text: value,
          revision,
          observer: @bridge.missing,
          indent: "",
          last_selection: (-1, -1),
          syncing: true,
        }
        view.connect(remember)
        self.active = Some(view)
        if restored && (x != 0 || y != 0) {
          cm.scroll_to(x~, y~)
        }
        view
      }
    }
    @source_syntax.configure(view.cm, path)
    let label = source_query(surface, "[data-testid=\"source-language\"]")
    let language = @source_syntax.language_label(path)
    @bridge.invoke(@bridge.get(bindings, "setUiText"), [
      label,
      @bridge.value(language),
    ])
    |> ignore
    view.syncing = false
    // A programmatically populated textarea defaults to EOF. Only import a
    // previously recorded position. Explicit line jumps run after this swap.
    if !restored && @bridge.present(position) {
      view.receive_selection(focus=false)
      view.cm.scroll_to(
        x=@bridge.number(@bridge.get(position, "scrollLeft")),
        y=@bridge.number(@bridge.get(position, "scrollTop")),
      )
    }
    view.publish_cursor()
    view.diagnose()
    view
  }
  view.apply_selection()
  self.forget_closed(surface, workspace)
  let disabled = @bridge.truth(@bridge.get(input, "disabled"))
  if view.cm.get_option("readOnly") != Json::boolean(disabled) {
    view.cm.set_option("readOnly", Json::boolean(disabled))
  }
  let indent = source_data(surface, "sourceIndent")
  if indent != view.indent {
    view.indent = indent
    view.cm.set_option("indentWithTabs", Json::boolean(indent == "tab"))
    view.cm.set_option("indentUnit", if indent == "4" { 4 } else { 2 })
    view.cm.set_option("tabSize", if indent == "4" { 4 } else { 2 })
  }
  view.publish_history()
}

///|
fn SourceEditors::take_document(
  self : SourceEditors,
  identity : String,
  path : String,
  text : String,
) -> (@doc.Doc, Bool) {
  if self.documents.get(identity) is Some(doc) {
    self.documents.remove(identity)
    if doc.get_value() == text {
      return (doc, true)
    }
    doc.dispose()
  }
  (@source_syntax.new_document(text, path), false)
}

///|
fn focus_source_view(input : @bridge.V) -> Unit {
  if @bridge.present(@bridge.get(input, "moonFocus")) {
    @bridge.call(input, "moonFocus", []) |> ignore
  } else {
    @bridge.call(input, "focus", []) |> ignore
  }
}
