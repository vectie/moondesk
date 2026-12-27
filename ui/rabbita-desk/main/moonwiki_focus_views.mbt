///|
fn render_wiki_focus_workspace(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  section(
    class="wiki-focus-workspace",
    attrs=@html.Attrs::build().data_set("testid", "wiki-focus-workspace"),
    [
      render_wiki_chat(dispatch, model),
      render_wiki_document_viewer(dispatch, model),
    ],
  )
}

///|
/// Match the two render targets without putting raw task identifiers in chat.
fn wiki_chat_projection_key(model : Model) -> String {
  let book = model.selected_workspace_id.hash()
  let task = model.wiki_agent_task_id.hash()
  let count = model.wiki_chat_entries.length()
  let cursor = model.wiki_chat_stream_cursor.hash()
  "\{book}:\{task}:\{count}:\{cursor}"
}

///|
fn render_wiki_chat(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Html {
  aside(
    class="wiki-chat",
    attrs=@html.Attrs::build().aria_label("Document chat"),
    [
      header(class="wiki-chat-header", [
        div(class="work-task-title", [
          h2(
            title=current_work_title(model),
            attrs=desk_name_attrs(
              if model.work_title == "" &&
                model.selected_path == "" &&
                !model.wiki_chat_entries.any(entry => {
                  entry.role == "user" && entry.content.trim() != ""
                }) {
                Some("task.new")
              } else {
                None
              },
            ),
            current_work_title(model),
          ),
        ]),
        div(class="wiki-chat-header-actions", [
          button(
            class="wiki-header-action moon-icon-button",
            attrs=@html.Attrs::build()
              .data_set("testid", "wiki-find")
              .aria_label("Find"),
            title="Search files, knowledge, code, and work",
            on_click=dispatch(
              workspace_feature_msg("open-search", first="open"),
            ),
            [ui_icon("search")],
          ),
          button(
            class="wiki-header-action moon-icon-button",
            attrs=@html.Attrs::build().aria_label("Synthesize"),
            title="Combine material into a new deliverable",
            on_click=if wiki_document_path_supported(model.selected_path) {
              dispatch(
                workspace_feature_msg(
                  "pin",
                  first=model.selected_workspace_id,
                  second=model.selected_path,
                  third=@desk.display_name(model.selected_path),
                  fourth=wiki_document_kind_label(model.selected_path).unwrap_or(
                    "Document",
                  ),
                ),
              )
            } else {
              dispatch(workspace_feature_msg("open-synthesis"))
            },
            [ui_icon("plus")],
          ),
          button(
            class="wiki-header-action moon-icon-button",
            attrs=@html.Attrs::build().aria_label("Review"),
            title="Open document review, history, sources, checks, and Inbox",
            on_click=dispatch(
              workspace_feature_msg("open-toolbox", first="review"),
            ),
            [ui_icon("review")],
          ),
          work_icon_action(
            dispatch,
            "Results",
            "files",
            workspace_feature_msg("open-toolbox", first="results"),
          ),
          work_icon_action(
            dispatch,
            interface_label("research.structure", "Research Structure"),
            "branch",
            workspace_feature_msg("open-toolbox", first="research"),
          ),
          if model.selected_path != "" ||
            model.wiki_chat_entries.any(entry => entry.content.trim() != "") ||
            !model.wiki_chat_context_items.is_empty() {
            work_icon_action(
              dispatch,
              "Export work",
              "download",
              workspace_feature_msg("export"),
            )
          } else {
            @html.nothing
          },
          if wiki_document_path_supported(model.selected_path) &&
            current_work_title(model) != @desk.display_name(model.selected_path) {
            span(
              class="wiki-document-chip",
              title=model.selected_path,
              @desk.display_name(model.selected_path),
            )
          } else {
            @html.nothing
          },
        ]),
      ]),
      render_wiki_warning_popup(model),
      render_quiet_work_center(dispatch, model),
      div(
        class="wiki-chat-thread",
        attrs=@html.Attrs::build()
          .data_set("testid", "wiki-chat-thread")
          .data_set("chat-projection", wiki_chat_projection_key(model))
          .tabindex(0)
          .aria_live("polite"),
        wiki_chat_messages(dispatch, model),
      ),
      div(
        class="wiki-chat-composer",
        attrs=@html.Attrs::build()
          .data_set("testid", "wiki-chat-dropzone")
          .role("group")
          .aria_label("Drop workspace files to attach. Nothing is imported.")
          .on_dragover(fn(event) { wiki_chat_drag_over_cmd(event) })
          .on_drop(fn(event) {
            dispatch(WikiChatDropPath(wiki_chat_drop_path(event)))
          }),
        [
          if model.wiki_chat_context_items.is_empty() {
            @html.nothing
          } else {
            div(
              class="wiki-chat-context-chips",
              [
                span(class="wiki-chat-file-hint", "Context"),
                ..model.wiki_chat_context_items.map(item => {
                  span(class="wiki-chat-context-chip " + item.kind, [
                    span(
                      attrs=@html.Attrs::build().data_set(
                        "i18n-scope", "content",
                      ),
                      item.label,
                    ),
                    button(
                      class="wiki-chat-file-remove",
                      attrs=@html.Attrs::build().aria_label(
                        "Remove context " + item.label,
                      ),
                      on_click=dispatch(
                        workspace_feature_msg("remove-context", first=item.id),
                      ),
                      "×",
                    ),
                  ])
                }),
              ],
            )
          },
          if model.wiki_chat_file_paths.is_empty() &&
            model.request_material_paths.is_empty() {
            @html.nothing
          } else {
            div(
              class="wiki-chat-file-chips",
              [
                ..model.request_material_paths.map(path => {
                  span(class="wiki-chat-file-chip captured", [
                    span(
                      attrs=@html.Attrs::build().data_set(
                        "i18n-scope", "content",
                      ),
                      path,
                    ),
                    button(
                      class="wiki-chat-file-remove",
                      attrs=@html.Attrs::build().aria_label(
                        "Remove captured file " + path,
                      ),
                      on_click=dispatch(RemoveRequestMaterial(path)),
                      "×",
                    ),
                  ])
                }),
                ..model.wiki_chat_file_paths.map(path => {
                  span(class="wiki-chat-file-chip", [
                    span(
                      attrs=@html.Attrs::build().data_set(
                        "i18n-scope", "content",
                      ),
                      path,
                    ),
                    button(
                      class="wiki-chat-file-remove",
                      attrs=@html.Attrs::build().aria_label(
                        "Remove attached file " + path,
                      ),
                      on_click=dispatch(RemoveWikiChatFile(path)),
                      "×",
                    ),
                  ])
                }),
              ],
            )
          },
          textarea(
            class="wiki-chat-input",
            attrs=@html.Attrs::build()
              .data_set("testid", "wiki-chat-input")
              .aria_label("Ask about this document"),
            rows=2,
            value=model.request_prompt,
            placeholder="Ask about this document, or type @ to attach a file…",
            on_input=fn(value) { dispatch(SetWikiChatPrompt(value)) },
            "",
          ),
          if model.wiki_chat_file_picker_open {
            render_wiki_chat_file_picker(dispatch, model)
          } else {
            @html.nothing
          },
          div(class="wiki-chat-actions", [
            button(
              class="secondary-button moon-icon-button",
              attrs=@html.Attrs::build()
                .data_set("testid", "wiki-chat-file-picker-toggle")
                .aria_label("Add context")
                .aria_expanded(
                  if model.wiki_chat_file_picker_open {
                    "true"
                  } else {
                    "false"
                  },
                ),
              title="Add a selection, screenshot, recording, file, conversation, artifact, Inbox item, or URL",
              on_click=dispatch(
                workspace_feature_msg("open-search", first="attach"),
              ),
              [ui_icon("attach")],
            ),
            button(
              class="primary-button moon-icon-button",
              attrs=@html.Attrs::build()
                .data_set("testid", "wiki-chat-send")
                .aria_label("Send"),
              disabled=wiki_task_start_disabled(model),
              on_click=dispatch(SubmitWikiChat),
              [ui_icon("send")],
            ),
          ]),
          match wiki_chat_status(model.request_status) {
            Some(status) =>
              p(
                class="wiki-chat-status",
                attrs=@html.Attrs::build().role("status").aria_live("polite"),
                status,
              )
            None => @html.nothing
          },
        ],
      ),
    ],
  )
}

///|
fn render_wiki_chat_file_picker(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  div(
    class="wiki-chat-file-picker",
    attrs=@html.Attrs::build()
      .data_set("testid", "wiki-chat-file-picker")
      .aria_label("Workspace file search"),
    [
      div(class="wiki-chat-file-picker-heading", [
        strong("Attach from this workspace"),
        small("Search by file name or content"),
      ]),
      input(
        class="wiki-chat-file-search",
        attrs=@html.Attrs::build()
          .data_set("testid", "wiki-chat-file-search")
          .aria_label("Search workspace files"),
        value=model.wiki_chat_file_query,
        placeholder="Search files…",
        on_input=fn(value) { dispatch(SetWikiChatFileQuery(value)) },
      ),
      p(
        class="wiki-chat-file-search-status",
        attrs=@html.Attrs::build().role("status").aria_live("polite"),
        model.wiki_chat_file_search_status,
      ),
      if model.wiki_chat_file_results.length() == 0 {
        @html.nothing
      } else {
        div(
          class="wiki-chat-file-results",
          [
            ..model.wiki_chat_file_results.map(hit => {
              button(
                class="wiki-chat-file-result",
                attrs=@html.Attrs::build()
                  .data_set("path", hit.path)
                  .draggable("true")
                  .on_dragstart(fn(event) {
                    wiki_chat_drag_start_cmd(hit.path, event)
                  }),
                on_click=dispatch(AttachWikiChatFile(hit.path)),
                [
                  strong(
                    if hit.title.trim() == "" {
                      @desk.display_name(hit.path)
                    } else {
                      hit.title
                    },
                  ),
                  small(hit.path),
                  if hit.snippet.trim() == "" {
                    @html.nothing
                  } else {
                    p(hit.snippet)
                  },
                ],
              )
            }),
          ],
        )
      },
    ],
  )
}

///|
fn wiki_chat_messages(
  _dispatch : Dispatch[Msg],
  model : Model,
) -> Array[@rabbita.Html] {
  let messages : Array[@rabbita.Html] = []
  for entry in model.wiki_chat_entries {
    if entry.content.trim() != "" {
      messages.push(wiki_chat_entry_view(entry))
    }
  }
  messages
}

///|
fn wiki_chat_entry_view(entry : WikiChatEntry) -> @rabbita.Html {
  if [
      "source_ref", "artifact_ref", "automation_suggestion", "preference_usage",
      "background_result",
    ].contains(entry.role) {
    return div(
      class="wiki-chat-fragment",
      attrs=@html.Attrs::build()
        .data_set("kind", entry.role)
        .data_set("payload", entry.content),
      ([] : Array[@rabbita.Html]),
    )
  }
  let is_user = entry.role == "user"
  let body = if is_user {
    p(entry.content)
  } else {
    div(class="wiki-chat-markdown mooncode-markdown", [
      div(
        class="mooncode-markdown-source",
        attrs=@html.Attrs::build()
          .data_set("testid", "mooncode-markdown-source")
          .aria_label("Rendering Markdown"),
        entry.content,
      ),
    ])
  }
  div(
    class="wiki-chat-message " + entry.role,
    attrs=@html.Attrs::build()
      .data_set("chat-role", entry.role)
      .data_set("markdown-raw", entry.content),
    [
      span(class="wiki-chat-speaker", if is_user { "You" } else { "MoonDesk" }),
      body,
    ],
  )
}

///|
fn wiki_chat_status(status : String) -> String? {
  let value = status.trim().to_lower()
  if value == "" ||
    value == "draft" ||
    value == "ready" ||
    value == "complete" ||
    value == "completed" ||
    value == "idle" ||
    value == "done" {
    None
  } else if value.contains("sending") ||
    value.contains("generating") ||
    value.contains("queued") ||
    value.contains("working") {
    Some("MoonDesk is working quietly…")
  } else {
    Some(status)
  }
}

///|
fn wiki_document_warnings(model : Model) -> Array[String] {
  let warnings : Array[String] = []
  match model.preview {
    Some(preview) if !office_editor_path_supported(model.selected_path) &&
      (
        model.preview_request_path == "" ||
        model.preview_request_path == model.selected_path
      ) =>
      for warning in preview.warnings {
        if wiki_warning_requires_attention(warning) &&
          !warnings.contains(warning) {
          warnings.push(warning)
        }
      }
    _ => ()
  }
  match model.office_editor.document {
    Some(document) if model.office_editor.path == model.selected_path =>
      for warning in document.warnings {
        if wiki_warning_requires_attention(warning) &&
          !warnings.contains(warning) {
          warnings.push(warning)
        }
      }
    _ => ()
  }
  warnings
}

///|
fn wiki_warning_requires_attention(warning : String) -> Bool {
  let value = warning.trim().to_lower()
  value != "" && !value.has_prefix("supported subset only")
}

///|
fn render_wiki_warning_popup(model : Model) -> @rabbita.Html {
  let warnings = wiki_document_warnings(model)
  if warnings.length() == 0 {
    @html.nothing
  } else {
    section(
      class="wiki-warning-popup",
      attrs=@html.Attrs::build()
        .data_set("testid", "wiki-warning-popup")
        .role("alert"),
      [strong("Needs attention"), ul(warnings.map(warning => li(warning)))],
    )
  }
}

///|
fn render_wiki_document_viewer(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  section(
    class="wiki-document-viewer",
    attrs=@html.Attrs::build().aria_label("Document viewer"),
    [
      header(class="wiki-viewer-header", [
        div(class="wiki-viewer-title", [
          h2(
            attrs=desk_name_attrs(
              if model.selected_path == "" {
                Some("task.document")
              } else {
                None
              },
            ),
            if model.selected_path != "" {
              @desk.display_name(model.selected_path)
            } else {
              "Document"
            },
          ),
          match wiki_document_kind_label(model.selected_path) {
            Some(kind) => span(class="wiki-file-kind", kind)
            None => @html.nothing
          },
        ]),
        if model.office_output is Some(output) {
          let close = interface_label("office.output_close", "Close")
          div(class="wiki-viewer-actions", [
            span(office_output_label(output.path)),
            button(
              class="secondary-button moon-icon-button",
              title=close,
              attrs=@html.Attrs::build()
                .aria_label(close)
                .data_set("testid", "office-output-close"),
              on_click=dispatch(OutputAction(CloseOutput)),
              [ui_icon("close")],
            ),
          ])
        } else {
          div(class="wiki-viewer-actions", [
            office_output_trigger(dispatch, model),
            if versioned_work_file(model.selected_path) &&
              !markdown_editor_active(model) {
              work_version_action(dispatch)
            } else {
              @html.nothing
            },
            if model.selected_path.to_lower().has_suffix(".docx") &&
              model.office_editor.document_editing &&
              model.office_editor.path == model.selected_path {
              div(class="wiki-document-edit-actions", [
                button(
                  class="primary-button",
                  attrs=@html.Attrs::build()
                    .data_set("testid", "wiki-docx-save")
                    .data_set(
                      "i18n",
                      if model.office_editor.saving {
                        "common.saving_ellipsis"
                      } else {
                        "document.save"
                      },
                    ),
                  disabled=model.office_editor.saving ||
                    !office_editor_dirty(model.office_editor),
                  flow_system_text(
                    if model.office_editor.saving {
                      "Saving…"
                    } else {
                      "Save document"
                    },
                  ),
                ),
                button(
                  class="secondary-button",
                  attrs=@html.Attrs::build()
                    .data_set("testid", "wiki-docx-cancel")
                    .data_set("i18n", "document.cancel_edit"),
                  disabled=model.office_editor.saving,
                  on_click=dispatch(OfficeEditor(OfficeCancelDocumentEdit)),
                  flow_system_text("Cancel editing"),
                ),
              ])
            } else if model.selected_path.to_lower().has_suffix(".docx") {
              button(
                class="secondary-button",
                attrs=@html.Attrs::build().data_set(
                  "testid", "wiki-edit-office",
                ),
                disabled=model.office_editor.loading ||
                  model.office_editor.saving ||
                  model.office_editor.document is None ||
                  model.office_editor.path != model.selected_path,
                on_click=dispatch(OfficeEditor(OfficeStartDocumentEdit)),
                flow_system_text("Edit document"),
              )
            } else if markdown_editor_active(model) {
              div(class="wiki-document-edit-actions", [
                button(
                  class="moon-icon-button",
                  title="Save document (⌘S)",
                  attrs=@html.Attrs::build()
                    .aria_label("Save document")
                    .data_set("markdown-action", "save"),
                  on_click=dispatch(SaveMarkdownEdit),
                  [ui_icon("save")],
                ),
                work_icon_action(
                  dispatch,
                  "Cancel editing",
                  "close",
                  CancelMarkdownEdit,
                ),
              ])
            } else if can_edit_markdown_selection(model) {
              work_icon_action(
                dispatch,
                "Edit document",
                "edit",
                StartMarkdownEdit,
              )
            } else if model.selected_path.to_lower().has_suffix(".xlsx") {
              // A selected cell is edited directly in the formula bar.
              @html.nothing
            } else if office_editor_path_supported(model.selected_path) {
              button(
                class="moon-icon-button",
                title="Edit supported Office text",
                attrs=@html.Attrs::build()
                  .aria_label("Edit document")
                  .data_set("testid", "wiki-edit-office"),
                disabled=model.office_editor.loading ||
                  model.office_editor.saving ||
                  (
                    office_editor_dirty(model.office_editor) &&
                    model.office_editor.path != model.selected_path
                  ),
                on_click=@rabbita.batch([
                  dispatch(OfficeEditor(OfficeOpenPath(model.selected_path))),
                  dispatch(SelectWorkspaceMode(MoonCode)),
                  dispatch(SourcePane(SetOpen(true))),
                ]),
                [ui_icon("edit")],
              )
            } else {
              @html.nothing
            },
            if model.selected_path != "" {
              button(
                class="secondary-button moon-icon-button",
                attrs=@html.Attrs::build().aria_label("Choose document"),
                title="Choose document",
                disabled=model.office_editor.document_editing ||
                  model.office_editor.saving,
                on_click=dispatch(
                  workspace_feature_msg("open-search", first="document"),
                ),
                [ui_icon("folder")],
              )
            } else {
              @html.nothing
            },
            if wiki_document_path_supported(model.selected_path) &&
              !wiki_living_artifact_path_supported(model.selected_path) {
              a(
                class="secondary-button link-button moon-icon-button",
                href=raw_url(model, model.selected_path),
                target=Blank,
                rel="noreferrer",
                attrs=@html.Attrs::build()
                  .aria_label("Open original")
                  .data_set("testid", "wiki-open-original"),
                [ui_icon("external-link")],
              )
            } else {
              @html.nothing
            },
          ])
        },
      ]),
      match model.office_output {
        Some(state) => render_office_output(dispatch, model, state)
        None => render_wiki_office_document(dispatch, model)
      },
    ],
  )
}

///|
fn render_wiki_office_document(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  if markdown_editor_active(model) {
    return render_markdown_editor(dispatch, model)
  }
  if !wiki_document_path_supported(model.selected_path) &&
    model.selected_path != "" {
    return div(
      class="work-document-preview",
      [
        match model.preview_state {
          Some(state) if state != FirstUseEmpty =>
            render_wiki_file_state(
              dispatch,
              state,
              model.preview_error,
              RequestPreview(model.selected_workspace_id, model.selected_path),
            )
          _ => @html.nothing
        },
        ..match model.preview {
          Some(preview) =>
            match preview.renderer {
              Markdown =>
                render_markdown_document(
                  preview,
                  workspace=model.selected_workspace_id,
                  path=model.selected_path,
                )
              Image =>
                [img(src=desk_preview_image_source(preview), alt=preview.title)]
              Html =>
                [
                  iframe(
                    src=html_preview_url(model, model.selected_path),
                    title=preview.title,
                    sandbox="allow-scripts",
                  ),
                ]
              _ => [pre(class="source-block", code(preview.body))]
            }
          None =>
            if model.preview_state
              is Some(
                RecoverableError
                | Disconnected
                | TerminalError
                | CapabilityLimited,
              ) {
              []
            } else if model.preview_state is Some(Loading) {
              []
            } else {
              [p("Opening file…")]
            }
        },
      ],
    )
  }
  if wiki_living_artifact_path_supported(model.selected_path) {
    return div(
      class="site-preview embedded-browser wiki-living-artifact-preview",
      [
        div(class="browser-frame-stage", [
          iframe(
            class="site-iframe",
            src=html_preview_url(model, model.selected_path),
            title=@desk.display_name(model.selected_path),
            sandbox="allow-scripts",
            attrs=@html.Attrs::build()
              .data_set("testid", "browser-preview-frame")
              .data_set("source-path", model.selected_path),
          ),
        ]),
      ],
    )
  }
  if model.selected_path.to_lower().has_suffix(".pdf") {
    return iframe(
      class="pdf-preview-frame wiki-pdf-preview-frame",
      src=@desk.workspace_raw_url(
        model.selected_workspace_id,
        model.selected_path,
      ),
      title=@desk.display_name(model.selected_path),
      attrs=@html.Attrs::build()
        .data_set("testid", "pdf-preview-frame")
        .data_set("source-path", model.selected_path),
    )
  }
  if !office_editor_path_supported(model.selected_path) {
    return div(class="wiki-viewer-empty", [
      button(
        class="secondary-button wiki-viewer-open",
        on_click=dispatch(
          workspace_feature_msg("open-search", first="document"),
        ),
        [ui_icon("folder"), span("Choose document")],
      ),
    ])
  }
  let state = model.office_editor
  match state.document {
    Some(document) if state.path == model.selected_path => {
      if document.kind == OfficeDocx {
        return render_wiki_docx(dispatch, state)
      }
      if document.kind == OfficeXlsx {
        return render_office_spreadsheet(dispatch, state)
      }
      let selected = if state.selected >= 0 &&
        state.selected < state.draft_items.length() {
        state.selected
      } else {
        0
      }
      let selected_item = if state.draft_items.length() == 0 {
        None
      } else {
        Some(state.draft_items[selected])
      }
      div(class="wiki-office-view", [
        if state.draft_items.length() > 1 {
          div(
            class="wiki-office-navigation",
            attrs=@html.Attrs::build()
              .role("navigation")
              .aria_label("Document sections"),
            state.draft_items.mapi((index, item) => {
              button(
                class=if index == selected {
                  "wiki-office-nav-item active"
                } else {
                  "wiki-office-nav-item"
                },
                on_click=dispatch(OfficeEditor(OfficeSelect(index))),
                item.reference,
              )
            }),
          )
        } else {
          @html.nothing
        },
        match selected_item {
          Some(item) =>
            render_office_supported_preview(
              document.kind,
              item,
              state.draft_items,
              selected,
            )
          None =>
            div(class="wiki-viewer-empty compact", [
              h3("This document has no viewable content"),
              p("The original file is unchanged."),
            ])
        },
      ])
    }
    _ if state.loading && state.path == model.selected_path =>
      div(class="wiki-viewer-loading", [
        span(class="wiki-loading-indicator", ""),
        p("Opening document…"),
      ])
    _ if state.path == model.selected_path &&
      state.request_generation > 0 &&
      state.status != "" =>
      div(class="wiki-viewer-empty", [
        render_wiki_file_state(
          dispatch,
          RecoverableError,
          state.status,
          OfficeEditor(OfficeOpenPath(model.selected_path)),
        ),
      ])
    _ =>
      div(class="wiki-viewer-empty", [
        h3("Ready to open"),
        p("Open this file in the document viewer."),
        button(
          class="primary-button",
          attrs=@html.Attrs::build().data_set("testid", "wiki-open-document"),
          on_click=dispatch(OfficeEditor(OfficeOpenPath(model.selected_path))),
          "Open document",
        ),
      ])
  }
}

///|
fn render_wiki_file_state(
  dispatch : Dispatch[Msg],
  state : SurfaceState,
  error : String,
  retry : Msg,
) -> @rabbita.Html {
  section(
    class="wiki-preview-status",
    attrs=@html.Attrs::build()
      .role("status")
      .aria_live("polite")
      .data_set("state", surface_state_key(state)),
    [
      strong(flow_system_text(preview_state_title(state))),
      match preview_state_action(state) {
        Some(label) =>
          button(class="secondary-button", on_click=dispatch(retry), label)
        None => @html.nothing
      },
      if preview_state_shows_technical_detail(state) && error != "" {
        details(class="technical-details", [
          summary("Technical details"),
          pre(class="source-block compact", code(error)),
        ])
      } else {
        @html.nothing
      },
    ],
  )
}

///|
fn wiki_office_kind_label(path : String) -> String? {
  let lower = path.to_lower()
  if lower.has_suffix(".docx") {
    Some("DOCX")
  } else if lower.has_suffix(".xlsx") {
    Some("XLSX")
  } else if lower.has_suffix(".pptx") {
    Some("PPTX")
  } else {
    None
  }
}
