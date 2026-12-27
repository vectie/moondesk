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
  let initial = self.active is None
  let view = match self.active {
    Some(view) => view
    None => {
      let cm = @cm.Editor::create(canvas.cast(), config={
        "lineNumbers": true,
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
        observer: @bridge.missing,
        identity: "",
        path: "",
        text: "",
        indent: "",
        last_selection: (-1, -1),
        syncing: true,
        revision: "0",
      }
      view.connect(remember)
      self.active = Some(view)
      view
    }
  }
  let switching = view.identity != identity || view.syncing
  // Discard and reload clear the reducer's revision. Do not retain the
  // discarded text as an undo step, even if undo was available while typing.
  let revision = source_data(surface, "sourceRevision")
  let reset = revision == "0" && view.revision != "0"
  view.revision = revision
  if switching || reset {
    view.syncing = true
    clear_diagnostics(view.cm, surface, bindings)
    let value = source_text(input)
    let cached = self.documents.get(identity)
    self.documents.remove(identity)
    let (doc, restored) = match cached {
      Some(doc) if doc.get_value() == value => (doc, true)
      Some(old) => {
        old.dispose()
        (@doc.Doc::new(value), false)
      }
      None => (@doc.Doc::new(value), false)
    }
    let old = view.cm.swap_doc(doc)
    if initial || view.identity == identity {
      old.dispose()
    } else {
      self.documents[view.identity] = old
    }
    view.path = path
    view.identity = identity
    view.text = value
    view.last_selection = (-1, -1)
    @bridge.call(@bridge.get(host, "classList"), "add", [
      @bridge.value("has-code-mirror"),
    ])
    |> ignore
    @source_syntax.configure(view.cm, path)
    let label = source_query(surface, "[data-testid=\"source-language\"]")
    let language = @source_syntax.language_label(path)
    @bridge.invoke(@bridge.get(bindings, "setUiText"), [
      label,
      @bridge.value(language),
    ])
    |> ignore
    view.syncing = false
    view.cm.refresh()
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
  } else {
    view.apply_host_text()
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
fn focus_source_view(input : @bridge.V) -> Unit {
  if @bridge.present(@bridge.get(input, "moonFocus")) {
    @bridge.call(input, "moonFocus", []) |> ignore
  } else {
    @bridge.call(input, "focus", []) |> ignore
  }
}
