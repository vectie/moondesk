///|
#derive(Eq, Debug)
struct SourceLiteralSnapshot {
  text : String
  selection : @edit.Range?
}

///|
#derive(Eq, Debug)
struct SourceLiteralState {
  query : String
  replacement : String
  case_sensitive : Bool
  indentation : @edit.LineIndent
  selection : @edit.Range?
  undo : Array[SourceLiteralSnapshot]
  redo : Array[SourceLiteralSnapshot]
  editor_history : (Bool, Bool)?
  revision : Int32
}

///|
fn init_source_literal() -> SourceLiteralState {
  {
    query: "",
    replacement: "",
    case_sensitive: true,
    indentation: TwoSpaces,
    selection: None,
    undo: [],
    redo: [],
    editor_history: None,
    revision: 0,
  }
}

///|
fn source_literal_document(state : SourcePaneState) -> @edit.Document {
  let document = @edit.Document::new(state.draft)
  if state.search.selection is Some(range) &&
    document.contains_position(range.start) &&
    document.contains_position(range.end) {
    let _ = document.set_selections([
      @edit.Selection::new(range.start, range.end),
    ])
  }
  document
}

///|
fn source_literal_matches(state : SourcePaneState) -> Array[@edit.Range] {
  if state.search.query.is_empty() {
    return []
  }
  source_literal_document(state).literal_matches(
    state.search.query,
    case_sensitive=state.search.case_sensitive,
  )
}

///|
fn source_literal_summary(
  state : SourcePaneState,
  matches? : Array[@edit.Range],
) -> String {
  if state.search.query == "" {
    return "No search"
  }
  let matches = matches.unwrap_or_else(() => source_literal_matches(state))
  let active = for index, range in matches {
    if state.search.selection == Some(range) {
      break index + 1
    }
  } nobreak {
    0
  }
  "\{active}/\{matches.length()} matches"
}

///|
fn source_literal_record(
  state : SourcePaneState,
  draft : String,
  selection : @edit.Range?,
) -> SourcePaneState {
  if state.draft == draft {
    return { ..state, search: { ..state.search, selection, }, }
  }
  // Native editor commands enter the same CodeMirror transaction history as
  // typing. Headless callers and the plain input retain reducer-owned history.
  let revision = state.search.revision + 1
  if state.search.editor_history is Some(_) {
    return {
      ..state,
      draft,
      status: "Unsaved changes",
      search: {
        ..state.search,
        revision,
        selection,
        editor_history: Some((true, false)),
      },
    }
  }
  let undo = state.search.undo +
    [{ text: state.draft, selection: state.search.selection, }]
  // Bound ordinary editor history, retaining each replace-all as one entry.
  let undo = if undo.length() > 100 { undo[1:].to_owned() } else { undo }
  {
    ..state,
    draft,
    search: { ..state.search, revision, selection, undo, redo: [], },
    status: "Unsaved changes",
  }
}

///|
fn update_source_literal(
  state : SourcePaneState,
  msg : SourcePaneMsg,
) -> SourcePaneState {
  match msg {
    FindQuery(query) =>
      { ..state, search: { ..state.search, query, selection: None, }, }
    FindReplacement(replacement) =>
      { ..state, search: { ..state.search, replacement, }, }
    FindCaseSensitive(case_sensitive) =>
      { ..state, search: { ..state.search, case_sensitive, selection: None, }, }
    FindNext | FindPrevious => {
      guard source_pane_editable(state) else { return state }
      let document = source_literal_document(state)
      let selection = document.find_literal(
        state.search.query,
        backwards=msg is FindPrevious,
        case_sensitive=state.search.case_sensitive,
      )
      source_pane_commit_active({
        ..state,
        search: { ..state.search, selection, },
      })
    }
    ReplaceNext | ReplaceAll => {
      guard source_pane_editable(state) else { return state }
      let document = source_literal_document(state)
      let result = if msg is ReplaceAll {
        document.replace_literal_all_count(
          state.search.query,
          state.search.replacement,
          expected_revision=document.revision(),
          case_sensitive=state.search.case_sensitive,
        )
      } else {
        document.replace_literal_next(
          state.search.query,
          state.search.replacement,
          expected_revision=document.revision(),
          case_sensitive=state.search.case_sensitive,
        )
      }
      match result {
        Err(_) => { ..state, status: "Could not replace this selection", }
        Ok(count) => {
          let selected = document.selections()[0]
          let next = source_literal_record(
            state,
            document.text(),
            Some(@edit.Range::new(selected.anchor, selected.active)),
          )
          source_pane_commit_active({
            ..next,
            status: "Replaced \{count} matches",
          })
        }
      }
    }
    UndoEdit | RedoEdit => {
      guard source_pane_editable(state) else { return state }
      let history = if msg is UndoEdit {
        state.search.undo
      } else {
        state.search.redo
      }
      guard history.last() is Some(snapshot) else { return state }
      let remaining = history[:history.length() - 1].to_owned()
      let current = { text: state.draft, selection: state.search.selection, }
      let search = if msg is UndoEdit {
        {
          ..state.search,
          selection: snapshot.selection,
          undo: remaining,
          redo: state.search.redo + [current],
        }
      } else {
        {
          ..state.search,
          selection: snapshot.selection,
          redo: remaining,
          undo: state.search.undo + [current],
        }
      }
      source_pane_commit_active({
        ..state,
        draft: snapshot.text,
        search,
        status: if msg is UndoEdit {
          "Undo"
        } else {
          "Redo"
        },
      })
    }
    _ => state
  }
}

///|
fn browser_source_selection_coordinate(end : Bool, column : Bool) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_end : @bridge.V, v_column : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(@bridge.global("document"))),
              @bridge.value("undefined"),
            ),
          ),
        ) {
        return @bridge.value(-@bridge.number(@bridge.value(1)))
      }
      let v_editor : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "querySelector",
        [@bridge.value("[data-testid=\"source-editor-input\"]")],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_editor)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.value(
                  @bridge.kind(@bridge.get(v_editor, "selectionStart")),
                ),
                @bridge.value("number"),
              ),
            )
          }),
        ) {
        return @bridge.value(-@bridge.number(@bridge.value(1)))
      }
      let v_before : @bridge.V = @bridge.call(
        @bridge.get(v_editor, "value"),
        "slice",
        [
          @bridge.value(0),
          if @bridge.truth(v_end) {
            @bridge.get(v_editor, "selectionEnd")
          } else {
            @bridge.get(v_editor, "selectionStart")
          },
        ],
      )
      let v_lines : @bridge.V = @bridge.call(v_before, "split", [
        @bridge.value("\n"),
      ])
      return if @bridge.truth(v_column) {
        @bridge.get(
          @bridge.get(
            v_lines,
            @bridge.text(
              @bridge.value(
                @bridge.number(@bridge.get(v_lines, "length")) -
                @bridge.number(@bridge.value(1)),
              ),
            ),
          ),
          "length",
        )
      } else {
        @bridge.value(
          @bridge.number(@bridge.get(v_lines, "length")) -
          @bridge.number(@bridge.value(1)),
        )
      }
    }),
    [@bridge.value(end), @bridge.value(column)],
  ).cast()
}

///|
fn browser_source_selection_backwards() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.and_then(
        @bridge.value(
          !@bridge.equal(
            @bridge.value(@bridge.kind(@bridge.global("document"))),
            @bridge.value("undefined"),
          ),
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.call(@bridge.global("document"), "querySelector", [
                  @bridge.value("[data-testid=\"source-editor-input\"]"),
                ]),
                "selectionDirection",
              ),
              @bridge.value("backward"),
            ),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
fn source_literal_capture_selection(state : SourcePaneState) -> SourcePaneState {
  let start_line = browser_source_selection_coordinate(false, false)
  if start_line < 0 {
    return state
  }
  let range = @edit.Range::new(
    @edit.Position::new(
      start_line,
      browser_source_selection_coordinate(false, true),
    ),
    @edit.Position::new(
      browser_source_selection_coordinate(true, false),
      browser_source_selection_coordinate(true, true),
    ),
  )
  if source_literal_document(state).contains_range(range) {
    let selected = if browser_source_selection_backwards() {
      @edit.Range::new(range.end, range.start)
    } else {
      range
    }
    { ..state, search: { ..state.search, selection: Some(selected), }, }
  } else {
    state
  }
}

///|
fn source_literal_selection_cmd(state : SourcePaneState) -> @rabbita.Cmd {
  guard state.search.selection is Some(range) else { return @rabbita.none }
  let workspace = state.workspace_id
  let path = state.requested_path
  @cmd.custom_cmd(
    _ => {
      let input = @bridge.method_if(
        @bridge.global("document"),
        "querySelector",
        [@bridge.value("[data-testid=\"source-editor-input\"]")],
      )
      guard @bridge.present(input) else { return }
      // AfterRender can precede the viewport's first frame or a tab swap.
      // The mounted editor consumes this now or on the matching document swap.
      @bridge.put(
        input,
        "moonSelection",
        @bridge.object([
          ("workspace", @bridge.value(workspace)),
          ("path", @bridge.value(path)),
          ("sl", @bridge.value(range.start.line)),
          ("sc", @bridge.value(range.start.column)),
          ("el", @bridge.value(range.end.line)),
          ("ec", @bridge.value(range.end.column)),
        ]),
      )
      |> ignore
      @bridge.method_if(input, "moonSelect", []) |> ignore
    },
    kind=AfterRender,
  )
}

///|
fn render_source_literal_search(
  dispatch : Dispatch[Msg],
  source : SourcePaneState,
) -> @rabbita.Html {
  let enabled = source_pane_editable(source)
  // Saving locks document mutations only. Disabling the focused Find or
  // Replace input here would drop keyboard focus on every Cmd-S.
  let searchable = source.content is Ready(_)
  let matches = source_literal_matches(source)
  let has_matches = enabled && !matches.is_empty()
  let (can_undo, can_redo) = source.search.editor_history.unwrap_or(
    (!source.search.undo.is_empty(), !source.search.redo.is_empty()),
  )
  div(class="source-editor-find", [
    @html.label([
      span("Find"),
      input(
        attrs=@html.Attrs::build()
          .data_set("testid", "source-find")
          .aria_label("Find literal text in source file")
          .disabled(!searchable),
        value=source.search.query,
        placeholder="Find literal text",
        on_input=fn(value) { dispatch(SourcePane(FindQuery(value))) },
      ),
    ]),
    button(
      class="secondary-button",
      attrs=@html.Attrs::build().data_set("testid", "source-find-previous"),
      disabled=!has_matches,
      on_click=dispatch(SourcePane(FindPrevious)),
      "Previous",
    ),
    button(
      class="secondary-button",
      attrs=@html.Attrs::build().data_set("testid", "source-find-next"),
      disabled=!has_matches,
      on_click=dispatch(SourcePane(FindNext)),
      "Next",
    ),
    button(
      class="secondary-button",
      attrs=@html.Attrs::build()
        .data_set("testid", "source-match-case")
        .aria_pressed(
          if source.search.case_sensitive {
            "true"
          } else {
            "false"
          },
        )
        .title("Case-insensitive mode folds A-Z; other Unicode is exact"),
      disabled=!searchable,
      on_click=dispatch(
        SourcePane(FindCaseSensitive(!source.search.case_sensitive)),
      ),
      if source.search.case_sensitive {
        "Match case: on"
      } else {
        "Match case: off"
      },
    ),
    span(
      class="source-find-result",
      attrs=@html.Attrs::build()
        .data_set("testid", "source-find-result")
        .aria_live("polite"),
      source_literal_summary(source, matches~),
    ),
    @html.label([
      span("Replace"),
      input(
        attrs=@html.Attrs::build()
          .data_set("testid", "source-replacement")
          .aria_label("Literal replacement text")
          .disabled(!searchable),
        value=source.search.replacement,
        placeholder="Replacement text",
        on_input=fn(value) { dispatch(SourcePane(FindReplacement(value))) },
      ),
    ]),
    button(
      class="secondary-button",
      attrs=@html.Attrs::build().data_set("testid", "source-replace-next"),
      disabled=!has_matches,
      on_click=dispatch(SourcePane(ReplaceNext)),
      "Replace next",
    ),
    button(
      class="secondary-button",
      attrs=@html.Attrs::build().data_set("testid", "source-replace-all"),
      disabled=!has_matches,
      on_click=dispatch(SourcePane(ReplaceAll)),
      "Replace all",
    ),
    button(
      class="secondary-button",
      attrs=@html.Attrs::build().data_set("testid", "source-undo"),
      disabled=!enabled || !can_undo,
      on_click=dispatch(SourcePane(UndoEdit)),
      "Undo",
    ),
    button(
      class="secondary-button",
      attrs=@html.Attrs::build().data_set("testid", "source-redo"),
      disabled=!enabled || !can_redo,
      on_click=dispatch(SourcePane(RedoEdit)),
      "Redo",
    ),
  ])
}
