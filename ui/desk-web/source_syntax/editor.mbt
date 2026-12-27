///|
/// One mode factory, one tokenizer per attached document. CodeMirror asks for
/// a line at a time and owns the checkpoints, invalidation and lookahead.
fn init {
  @mode.define_mode("moondesk", (config, spec) => {
    guard spec.get_string("language") is Some(name) else {
      return @mode.null_mode()
    }
    // The portable Python grammar has no indentation rules yet. Use the
    // CodeMirror Python adapter for electric colons and bracket indentation.
    if name == "python" {
      return @python.python_mode(config, spec)
    }
    guard registry.tokenizer(name) is Some(tokenizer) else {
      return @mode.null_mode()
    }
    let mode = @native_mode.mode(
      tokenizer,
      indent_unit=config.indent_unit,
      tab_size=config.tab_size,
    )
    // Translate grammar metadata to viewport-based finders. Running the
    // portable whole-document folding pass on each edit defeats lazy rendering.
    let finders : Array[Json] = []
    if name is ("xml" | "htmlmixed" | "vue" | "jsx" | "tsx") {
      finders.push("xml")
    }
    for rule in tokenizer.folding() {
      match rule {
        Brackets(pairs) =>
          finders.push(
            if pairs.contains("(") {
              "brace-paren"
            } else {
              "brace"
            },
          )
        Headings => finders.push("markdown")
        Indentation => finders.push("indent")
        BlockComments(start, end, ..) => {
          mode.block_comment_start = Some(start)
          mode.block_comment_end = Some(end)
        }
        LineComments(prefix, ..) => mode.line_comment = Some(prefix)
        _ => ()
      }
    }
    if name is ("jsx" | "tsx" | "htmlmixed" | "vue") {
      finders.push("brace")
    }
    if !finders.is_empty() {
      mode.props["fold"] = Json::array(finders)
    }
    mode
  })
}

///|
fn mode_spec(path : String) -> @mode.ModeSpec {
  match language(path) {
    "" => @mode.ModeSpec::new("null")
    name =>
      @mode.ModeSpec::new("moondesk", options={
        "language": Json::string(
          if name == "html" {
            "htmlmixed"
          } else {
            name
          },
        ),
      })
  }
}

///|
/// Attach the correct grammar on the first paint, including on document swaps.
pub fn new_document(text : String, path : String) -> @model.Doc {
  @model.Doc::new(text, mode=mode_spec(path))
}

///|
/// Configure after creating the editor or switching its document, e.g.
/// `@source_syntax.configure(editor, "main.mbt")`. Repeated calls for the
/// same mode keep its incremental state and never replace text or history.
pub fn configure(editor : @core.Editor, path : String) -> Unit {
  // The port's fold add-on installs both its finders and marker wrappers here.
  ignore(@jsapi.install_global())
  let mode = mode_spec(path).to_json()
  let mut foldable = false
  editor.operation(() => {
    // The default highlighting time slice can monopolize WebKit for 100 ms.
    editor.set_option("workTime", 6)
    editor.set_option("workDelay", 16)
    if editor.get_option("mode") != mode {
      editor.set_option("mode", mode)
    }
    foldable = editor.get_mode().props.contains("fold")
    editor.set_option(
      "gutters",
      if foldable {
        ["CodeMirror-linenumbers", "CodeMirror-foldgutter"]
      } else {
        ["CodeMirror-linenumbers"]
      },
    )
    editor.set_option("foldOptions", { "minFoldSize": 1, "widget": "…" })
  })
  // Setting a mode temporarily clears the viewport. Wait until that operation
  // has redrawn it before the fold add-on reads the visible line range.
  editor.set_option("foldGutter", Json::boolean(foldable))
}

///|
/// Toggle the current fold, e.g. `@source_syntax.toggle_fold(editor)`.
pub fn toggle_fold(editor : @core.Editor) -> Unit {
  @fold.fold_code(editor, editor.get_cursor())
}
