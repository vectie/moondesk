///|
// A watch snapshot can change the selected title and code_tasks projection.
// A token or tool update alone should not rebind the whole overlay. Compare
// the ordered listing because a new timestamp can move a task in that list.
fn same_watched_workspace_tasks(before : Model, after : Model) -> Bool {
  if before.workspace_mode != MoonCode ||
    after.workspace_mode != MoonCode ||
    before.selected_workspace_id != after.selected_workspace_id ||
    before.selected_mooncode_session_id != after.selected_mooncode_session_id ||
    before.mooncode_sessions.length() != after.mooncode_sessions.length() {
    return false
  }
  for index, old in before.mooncode_sessions {
    let next = after.mooncode_sessions[index]
    if !physical_equal(old, next) &&
      (
        old.id != next.id ||
        old.title != next.title ||
        old.workspace_id != next.workspace_id ||
        old.updated_at != next.updated_at
      ) {
      return false
    }
  }
  true
}

///|
fn workspace_features_state_payload(model : Model) -> Json {
  let hits : Array[Json] = model.pages_search.hits.map(hit => {
    "workspace_id": hit.workspace_id,
    "workspace_name": hit.workspace_name,
    "path": hit.path,
    "title": hit.title,
    "kind": wiki_search_type_label(hit),
    "layer": match hit.source_layer {
      Wiki => "wiki"
      RawEvidence => "raw-evidence"
      Inbox => "inbox"
      Review => "review"
      _ => "workspace"
    },
    "snippet": hit.snippet,
  })
  let work : Array[Json] = []
  for request in model.requests {
    work.push({
      "type": "request",
      "title": "Request · " + request.id,
      "detail": request.status,
      "destination": "requests",
    })
  }
  for run in model.runs {
    work.push({
      "type": "run",
      "title": run.summary,
      "detail": run.phase,
      "workspace_id": run.book_id,
      "created_at": run.updated_at.unwrap_or(run.started_at.unwrap_or("")),
      "goal_id": run.goal_id.unwrap_or(""),
      "run_id": run.run_id,
      "status": run.status,
      "phase": run.phase,
      "destination": "runs",
    })
    for artifact in run.artifacts {
      work.push({
        "type": "artifact",
        "title": artifact.title,
        "detail": artifact.path + " · " + run.run_id,
        "workspace_id": run.book_id,
        "path": artifact.path,
        "run_id": run.run_id,
      })
    }
  }
  for item in model.review_items {
    work.push({
      "type": "review",
      "title": "Review · " + item.title,
      "detail": item.status + " · " + item.path,
      "status": item.status,
      "path": item.path,
      "destination": "review",
    })
  }
  for event in model.events {
    work.push({
      "type": "event",
      "title": event.severity + " · " + event.title,
      "detail": event.detail,
      "severity": event.severity,
      "workspace_id": model.selected_workspace_id,
      "path": event.path,
      "destination": "runs",
    })
  }
  {
    "query": model.pages_search.query,
    "search_status": model.pages_search.status,
    "searching": model.pages_search.surface is Some(Loading),
    "search_state": model.pages_search.surface
    .map(surface_state_key)
    .unwrap_or("idle"),
    "hits": Json::array(hits),
    "work": Json::array(work),
    "recent_directories": model.desk_quick_access_directories,
    "saved_work": if model.work_resume.scope == work_resume_scope(model) {
      model.work_resume.entries.filter(item => {
        work_resume_entry_valid(item, model.work_resume.scope)
      })
    } else {
      []
    },
    "recent_paths": Json::array(
      model.recent_paths.map(path => Json::string(path)),
    ),
    "workspace": workspace_name(model),
    "workspace_id": model.selected_workspace_id,
    "workspace_mode": workspace_mode_label(model.workspace_mode),
    "work_title": current_work_title(model),
    "navigation_pending": !(model.pending_markdown_navigation
    is NoPendingMarkdownNavigation),
    "library_scope": specialist_library_scope(model),
    "captured_work": work_learning_binding(model),
    "workspace_path": workspace_root(model),
    "selected_document": model.selected_path,
    "task_id": model.wiki_agent_task_id,
    "request_status": model.request_status,
    "request_prompt": model.request_prompt,
    "task_files": model.wiki_chat_file_paths,
    "task_context": model.wiki_chat_context_items.map(item => item.to_json()),
    "task_materials": model.request_material_paths,
    "current_directory": model.current_directory,
    "directory_filter": model.desk_filter_query,
    "schedule_model": model.mooncode_model,
    "schedule_models": model.mooncode_models,
    "code_session_id": model.selected_mooncode_session_id,
    "opened_source": if model.source_pane.open &&
      model.source_pane.content is Ready(_) {
      model.source_pane.requested_path
    } else {
      ""
    },
    "editing_document": markdown_editor_active(model),
    "opened_document": if model.preview is Some(_) {
      model.selected_path
    } else {
      ""
    },
    "code_listed": mooncode_sessions_listing_succeeded(
      model.mooncode_sessions_state,
    ),
    "code_tasks": model.mooncode_sessions
    .filter(session => session.workspace_id == model.selected_workspace_id)
    .map(session => {
      "id": session.id,
      "title": session.title,
      "updated_at": session.updated_at.unwrap_or(""),
    }),
    "chat_draft_has_context": !model.wiki_chat_file_paths.is_empty() ||
    !model.request_material_paths.is_empty() ||
    !model.wiki_chat_context_items.is_empty(),
    "office": workspace_office_state_payload(model.office_editor),
    // The transcript is already present in the visible chat DOM. Keep only a
    // tiny change projection here so a long streamed answer is not copied into
    // a second JSON attribute on every token batch.
    "chat_projection_key": wiki_chat_projection_key(model),
    "chat_count": model.wiki_chat_entries.length(),
    "chat_revision": model.wiki_chat_stream_cursor,
    "chat_tail_role": model.wiki_chat_entries
    .last()
    .map(entry => entry.role)
    .unwrap_or(""),
    "chat_tail_bytes": model.wiki_chat_entries
    .last()
    .map(entry => entry.content.length())
    .unwrap_or(0),
  }
}

///|
fn workspace_office_item_payload(item : OfficeEditorItem) -> Json {
  {
    "section": item.section,
    "sheet_name": item.sheet_name,
    "value_type": item.value_type,
    "reference": item.reference,
    "section_index": item.section_index,
    "item_index": item.item_index,
    "text": item.text,
    "formula": item.formula,
    "bold": item.bold,
    "italic": item.italic,
    "underline": item.underline,
    "x": item.x,
    "y": item.y,
    "width": item.width,
    "height": item.height,
  }
}

///|
fn workspace_office_state_payload(state : OfficeEditorState) -> Json {
  match state.document {
    None => { "open": false }
    Some(document) =>
      {
        "open": true,
        "path": document.path,
        "kind": match document.kind {
          OfficeDocx => "docx"
          OfficeXlsx => "xlsx"
          OfficePptx => "pptx"
        },
        "baseline": document.baseline,
        "selected": state.selected,
        "saving": state.saving,
        "status": state.status,
        "warnings": Json::array(
          document.warnings.map(warning => Json::string(warning)),
        ),
        "saved_items": Json::array(
          document.items.map(workspace_office_item_payload),
        ),
        "draft_items": Json::array(
          state.draft_items.map(workspace_office_item_payload),
        ),
      }
  }
}

///|
fn render_workspace_feature_overlays(
  _dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  div(
    class="workspace-feature-overlays",
    attrs=@html.Attrs::build()
      .data_set("testid", "workspace-feature-overlays")
      .data_set("state", workspace_features_state_payload(model).stringify()),
    ([] : Array[@rabbita.Html]),
  )
}

///|
#cfg(target="js")
fn workspace_features_bind_dispatch(
  handler : (String, String, String, String, String) -> Unit,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_handler : @bridge.V) => {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moondeskWorkspaceFeaturesDispatch",
          @bridge.variadic(
            @bridge.value((v_args : @bridge.V) => {
              @bridge.call(@bridge.global("globalThis"), "queueMicrotask", [
                @bridge.value(() => {
                  match
                    @bridge.attempt(() => {
                      @bridge.invoke(
                        v_handler,
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [v_args]),
                        ]),
                      )
                      |> ignore
                      None
                    }) {
                    Ok(Some(result)) => return result
                    Ok(None) => ()
                    Err(failure) => {
                      let v_error : @bridge.V = failure
                      @bridge.call(@bridge.global("globalThis"), "setTimeout", [
                        @bridge.value(() => {
                          return @bridge.throw_error(v_error)
                        }),
                        @bridge.value(0),
                      ])
                      |> ignore
                    }
                  }
                  @bridge.missing
                }),
              ])
              |> ignore
              @bridge.missing
            }),
          ),
        )
        |> ignore
        @bridge.call(@bridge.global("globalThis"), "dispatchEvent", [
          @bridge.construct(@bridge.global("CustomEvent"), [
            @bridge.value("moondesk-workspace-features-ready"),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(handler)],
    ),
  )
}

///|
fn workspace_features_action(
  dispatch : Dispatch[Msg],
  action : String,
  first : String,
  second : String,
  third : String,
  fourth : String,
) -> @rabbita.Cmd {
  let message = match action {
    "office-discard" => OfficeEditor(OfficeDiscard)
    "office-save" => OfficeEditor(OfficeSave)
    _ => workspace_feature_msg(action, first~, second~, third~, fourth~)
  }
  dispatch(message)
}

///|
fn workspace_features_bridge_cmd(
  dispatch : Dispatch[Msg],
  pending : Ref[Bool],
) -> @rabbita.Cmd {
  // Several effects can finish before one DOM commit. Each listener reads
  // that commit's overlay payload, so signal it once per mounted app.
  @cmd.custom_cmd(scheduler => {
    if pending.val {
      return
    }
    pending.val = true
    scheduler.add(
      @cmd.custom_cmd(
        scheduler => {
          pending.val = false
          workspace_features_bind_dispatch((
            action,
            first,
            second,
            third,
            fourth,
          ) => {
            scheduler.add(
              workspace_features_action(
                dispatch, action, first, second, third, fourth,
              ),
            )
          })
        },
        kind=AfterRender,
      ),
    )
  })
}

///|
fn work_center_summary(model : Model) -> String {
  let active = model.runs
    .filter(run => {
      let status = run.status.to_lower()
      status.contains("run") ||
      status.contains("work") ||
      status.contains("queue")
    })
    .length()
  let artifacts = model.runs.fold(init=0, (count, run) => {
    count + run.artifacts.length()
  })
  let warnings = model.review_items
    .filter(item => {
      item.status.to_lower().contains("pending") ||
      item.status.to_lower().contains("review")
    })
    .length()
  if active > 0 {
    "Working on \{active} task" + (if active == 1 { "" } else { "s" })
  } else if model.runs.length() > 0 {
    "\{model.runs.length()} completed · \{artifacts} result files · \{warnings} for review"
  } else if model.requests.length() > 0 {
    "\{model.requests.length()} request" +
    (if model.requests.length() == 1 { "" } else { "s" }) +
    " waiting"
  } else {
    "No background work"
  }
}

///|
fn render_quiet_work_center(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  details(
    class="quiet-work-center",
    attrs=@html.Attrs::build()
      .data_set("testid", "quiet-work-center")
      .data_set(
        "empty",
        (work_center_summary(model) == "No background work").to_string(),
      ),
    [
      summary(class="quiet-work-summary", [
        strong("Background work"),
        span(work_center_summary(model)),
      ]),
      div(class="quiet-work-details", [
        p(
          "MoonDesk keeps checks and agent work out of the way. Only warnings interrupt you.",
        ),
        div(class="quiet-work-actions", [
          button(
            class="secondary-button",
            on_click=dispatch(
              workspace_feature_msg("open-search", first="open"),
            ),
            "Find work",
          ),
          button(
            class="secondary-button",
            on_click=dispatch(
              workspace_feature_msg("open-toolbox", first="schedules"),
            ),
            "Schedules",
          ),
          button(
            class="secondary-button",
            on_click=dispatch(workspace_feature_msg("export")),
            "Export Work Package",
          ),
        ]),
      ]),
    ],
  )
}

///|
extend WikiChatContextItem with ToJson::{to_json}
