///|
fn render_office_spreadsheet(
  dispatch : Dispatch[Msg],
  state : OfficeEditorState,
  standalone~ : Bool = false,
) -> @rabbita.Html {
  let dirty = office_editor_selected_dirty(state)
  let busy = state.loading || state.saving
  let conflict = state.conflict_baseline is Some(_)
  section(
    class="office-spreadsheet",
    attrs=@html.Attrs::build().data_set("testid", "office-editor"),
    [
      if standalone {
        div(class="sheet-document-heading", [
          strong(@desk.display_name(state.path)),
          button(
            class="moon-icon-button",
            title=flow_system_text("Reload"),
            attrs=@html.Attrs::build()
              .aria_label(flow_system_text("Reload"))
              .data_set("testid", "office-refresh"),
            disabled=busy || dirty,
            on_click=dispatch(OfficeEditor(OfficeRefresh)),
            [ui_icon("refresh")],
          ),
          if dirty {
            @html.nothing
          } else {
            a(
              class="moon-icon-button",
              attrs=@html.Attrs::build()
                .aria_label(flow_system_text("Download"))
                .data_set("testid", "office-export")
                .download(@desk.display_name(state.path)),
              href=office_editor_endpoint_url(
                state.workspace_id,
                "office/export",
                state.path,
              ),
              [ui_icon("download")],
            )
          },
          button(
            class="moon-icon-button",
            title=flow_system_text("Close"),
            attrs=@html.Attrs::build()
              .aria_label(flow_system_text("Close"))
              .data_set("testid", "office-close"),
            disabled=busy || dirty,
            on_click=dispatch(OfficeEditor(OfficeClose)),
            [ui_icon("close")],
          ),
        ])
      } else {
        @html.nothing
      },
      if state.draft_items.is_empty() {
        p(
          class="status-line",
          flow_system_text("This workbook has no populated cells."),
        )
      } else {
        render_office_cell_bar(dispatch, state, dirty~, busy~, conflict~)
      },
      if conflict {
        div(class="wiki-docx-error", attrs=@html.Attrs::build().role("alert"), [
          p(
            flow_system_text(
              "The file changed elsewhere. Your edits are still here.",
            ),
          ),
          button(
            class="secondary-button",
            disabled=busy,
            on_click=dispatch(OfficeEditor(OfficeReloadConflict)),
            flow_system_text("Reload saved document"),
          ),
          button(
            class="secondary-button",
            disabled=busy,
            on_click=dispatch(OfficeEditor(OfficeReplaceConflict)),
            flow_system_text("Replace saved cell"),
          ),
        ])
      } else if busy {
        p(
          class="status-line",
          attrs=@html.Attrs::build().aria_live("polite"),
          flow_system_text(
            if state.saving {
              "Saving…"
            } else {
              "Opening document…"
            },
          ),
        )
      } else if state.status != "" &&
        state.status != "Opened supported Office subset" &&
        state.status != "Unsaved Office changes" &&
        state.status != "Saved Office bytes; close and reopen are available" &&
        state.status != "Discarded unsaved Office changes" {
        p(
          class="status-line",
          attrs=@html.Attrs::build().role("alert"),
          flow_system_text(state.status),
        )
      } else {
        @html.nothing
      },
      if state.draft_items.is_empty() {
        @html.nothing
      } else {
        div(
          class="office-supported-preview sheet-grid-host",
          attrs=@html.Attrs::build().data_set("testid", "office-xlsx-preview"),
          [
            // One event bridge, independent of the number of occupied cells.
            input(
              attrs=@html.Attrs::build()
                .hidden(true)
                .data_set("sheet-selection", "true"),
              on_input=text => {
                let index = @string.parse_int(text) catch {
                  _ => return @rabbita.none
                }
                dispatch(OfficeEditor(OfficeSelect(index)))
              },
            ),
          ],
        )
      },
      if state.document is Some(document) &&
        state.draft_items.get(state.selected) is Some(item) &&
        document.sheet_charts.get(item.section) is Some(src) {
        img(
          class="sheet-chart-preview",
          attrs=@html.Attrs::build().data_set("testid", "office-sheet-chart"),
          alt=item.sheet_name,
          src~,
        )
      } else {
        @html.nothing
      },
      if standalone {
        render_office_change_review(dispatch, state)
      } else {
        @html.nothing
      },
    ],
  )
}

///|
fn render_office_cell_bar(
  dispatch : Dispatch[Msg],
  state : OfficeEditorState,
  dirty~ : Bool,
  busy~ : Bool,
  conflict~ : Bool,
) -> @rabbita.Html {
  let item = state.draft_items[state.selected]
  let formula = item.value_type == "formula"
  let read_only = item.value_type == "boolean" || item.value_type == "error"
  let label = flow_system_text(if formula { "Formula" } else { "Cell value" })
  let save = flow_system_text("Save")
  let discard = flow_system_text("Discard changes")
  div(class="sheet-cell-bar", [
    strong(attrs=@html.Attrs::build().translate("no"), item.reference),
    div(
      class="sheet-cell-types",
      attrs=@html.Attrs::build()
        .role("group")
        .aria_label(flow_system_text("Cell type")),
      [("text", "Text"), ("number", "Number"), ("formula", "Formula")].map(option => {
        let (kind, name) = option
        button(
          class="secondary-button",
          attrs=@html.Attrs::build()
            .aria_pressed(
              if item.value_type == kind {
                "true"
              } else {
                "false"
              },
            )
            .data_set("cell-type", kind),
          on_click=dispatch(OfficeEditor(OfficeEditCellType(kind))),
          disabled=busy,
          flow_system_text(name),
        )
      }),
    ),
    input(
      class="sheet-cell-input",
      attrs=@html.Attrs::build()
        .data_set(
          "testid",
          if formula {
            "office-formula"
          } else {
            "office-text"
          },
        )
        .aria_label(label)
        .spellcheck(false)
        .disabled(busy)
        .on_keydown(keyboard => {
          if keyboard.is_composing() || !dirty || busy {
            return @rabbita.none
          }
          let action : OfficeEditorMsg = match keyboard.key() {
            "Enter" if !conflict => OfficeSave
            "Escape" => OfficeDiscard
            _ => return @rabbita.none
          }
          @dom.IsEvent::prevent_default(keyboard)
          @dom.IsEvent::stop_propagation(keyboard)
          dispatch(OfficeEditor(action))
        }),
      read_only~,
      value=if formula { item.formula } else { item.text },
      placeholder=if formula { "=SUM(A1:A3)" } else { label },
      on_input=value => {
        dispatch(
          OfficeEditor(
            if formula {
              OfficeEditFormula(value)
            } else {
              OfficeEditText(value)
            },
          ),
        )
      },
    ),
    button(
      class="moon-icon-button",
      title=save,
      attrs=@html.Attrs::build()
        .aria_label(save)
        .data_set("testid", "office-save"),
      disabled=!dirty || busy || conflict,
      on_click=dispatch(OfficeEditor(OfficeSave)),
      [ui_icon("save")],
    ),
    button(
      class="moon-icon-button",
      title=discard,
      attrs=@html.Attrs::build()
        .aria_label(discard)
        .data_set("testid", "office-discard"),
      disabled=!dirty || busy,
      on_click=dispatch(OfficeEditor(OfficeDiscard)),
      [ui_icon("close")],
    ),
  ])
}
