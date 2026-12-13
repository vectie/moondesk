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
  source_literal_document(state).literal_matches(
    state.search.query,
    case_sensitive=state.search.case_sensitive,
  )
}

///|
fn source_literal_summary(state : SourcePaneState) -> String {
  if state.search.query == "" {
    return "No search"
  }
  let matches = source_literal_matches(state)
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
  let undo = state.search.undo +
    [{ text: state.draft, selection: state.search.selection, }]
  // Bound ordinary editor history, retaining each replace-all as one entry.
  let undo = if undo.length() > 100 { undo[1:].to_owned() } else { undo }
  {
    ..state,
    draft,
    search: { ..state.search, selection, undo, redo: [], },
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
fn browser_source_select_literal(
  sl : Int32,
  sc : Int32,
  el : Int32,
  ec : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_sl : @bridge.V,
        v_sc : @bridge.V,
        v_el : @bridge.V,
        v_ec : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(@bridge.global("document"))),
                @bridge.value("undefined"),
              ),
            ),
          ) {
          return @bridge.missing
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
                    @bridge.kind(@bridge.get(v_editor, "setSelectionRange")),
                  ),
                  @bridge.value("function"),
                ),
              )
            }),
          ) {
          return @bridge.missing
        }
        let v_lines : @bridge.V = @bridge.call(
          @bridge.get(v_editor, "value"),
          "split",
          [@bridge.value("\n")],
        )
        let v_offset : @bridge.V = @bridge.value((
          v_line : @bridge.V,
          v_column : @bridge.V,
        ) => {
          @bridge.add(
            @bridge.call(
              @bridge.call(v_lines, "slice", [@bridge.value(0), v_line]),
              "reduce",
              [
                @bridge.value((v_n : @bridge.V, v_s : @bridge.V) => {
                  @bridge.add(
                    @bridge.add(v_n, @bridge.get(v_s, "length")),
                    @bridge.value(1),
                  )
                }),
                @bridge.value(0),
              ],
            ),
            v_column,
          )
        })
        @bridge.call(v_editor, "focus", []) |> ignore
        let v_start : @bridge.V = @bridge.invoke(v_offset, [v_sl, v_sc])
        let v_end : @bridge.V = @bridge.invoke(v_offset, [v_el, v_ec])
        @bridge.call(v_editor, "setSelectionRange", [
          @bridge.call(@bridge.global("Math"), "min", [v_start, v_end]),
          @bridge.call(@bridge.global("Math"), "max", [v_start, v_end]),
          if @bridge.truth(@bridge.value(@bridge.compare(v_start, v_end, ">"))) {
            @bridge.value("backward")
          } else {
            @bridge.value("forward")
          },
        ])
        |> ignore
        @bridge.put(
          v_editor,
          "scrollTop",
          @bridge.value(
            @bridge.number(v_sl) *
            @bridge.number(
              @bridge.alternative(
                @bridge.invoke(@bridge.global("parseFloat"), [
                  @bridge.get(
                    @bridge.method_if(
                      @bridge.global("globalThis"),
                      "getComputedStyle",
                      [v_editor],
                    ),
                    "lineHeight",
                  ),
                ]),
                () => @bridge.value(20),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(sl),
        @bridge.value(sc),
        @bridge.value(el),
        @bridge.value(ec),
      ],
    ),
  )
}

///|
fn source_literal_selection_cmd(state : SourcePaneState) -> @rabbita.Cmd {
  match state.search.selection {
    Some(range) =>
      @cmd.custom_cmd(
        _ => {
          browser_source_select_literal(
            range.start.line,
            range.start.column,
            range.end.line,
            range.end.column,
          )
        },
        kind=AfterRender,
      )
    None => @rabbita.none
  }
}

///|
fn render_source_literal_search(
  dispatch : Dispatch[Msg],
  source : SourcePaneState,
) -> @rabbita.Html {
  let enabled = source_pane_editable(source)
  let has_matches = enabled && !source_literal_matches(source).is_empty()
  div(class="source-editor-find", [
    @html.label([
      span("Find"),
      input(
        attrs=@html.Attrs::build()
          .data_set("testid", "source-find")
          .aria_label("Find literal text in source file")
          .disabled(!enabled),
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
      disabled=!enabled,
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
      source_literal_summary(source),
    ),
    @html.label([
      span("Replace"),
      input(
        attrs=@html.Attrs::build()
          .data_set("testid", "source-replacement")
          .aria_label("Literal replacement text")
          .disabled(!enabled),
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
      disabled=!enabled || source.search.undo.is_empty(),
      on_click=dispatch(SourcePane(UndoEdit)),
      "Undo",
    ),
    button(
      class="secondary-button",
      attrs=@html.Attrs::build().data_set("testid", "source-redo"),
      disabled=!enabled || source.search.redo.is_empty(),
      on_click=dispatch(SourcePane(RedoEdit)),
      "Redo",
    ),
  ])
}
