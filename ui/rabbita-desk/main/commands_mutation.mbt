///|
fn library_selection_http_result(
  result : Result[Json, Error],
) -> Result[WorkspaceMetadata, String] {
  match result {
    Err(_) => Err("Could not select the library")
    Ok(payload) => {
      let metadata : WorkspaceMetadata = @json.from_json(payload) catch {
        _ => {
          let message = json_field_string(payload, "message", default="")
          return if message == "" {
            Err("Could not select the library")
          } else {
            Err(message)
          }
        }
      }
      Ok(metadata)
    }
  }
}

///|
fn select_library_cmd(
  dispatch : Dispatch[Msg],
  root_path : String,
) -> @rabbita.Cmd {
  @http.post(@desk.desktop_api_url(["api", "desktop", "library"]))
  .with_json(({ "root_path": root_path } : Json))
  .expect_json(result => {
    dispatch(SelectedLibrary(library_selection_http_result(result)))
  })
}

///|
fn save_inbox_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  title : String,
  content : String,
) -> @rabbita.Cmd {
  let body : Json = if model.editing_inbox_path == "" {
    { "title": title, "content": content }
  } else {
    { "title": title, "content": content, "path": model.editing_inbox_path }
  }
  @http.post(@desk.workspace_endpoint_url(model.selected_workspace_id, "inbox"))
  .with_json(body)
  .expect_json(result => {
    dispatch(SavedInbox(http_result(result, "Could not save inbox note")))
  })
}

///|
fn save_markdown_cmd(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Cmd {
  let body : Json = {
    "path": model.markdown_editor_path,
    "content": model.markdown_editor_content,
    "expected_content": model.markdown_editor_original,
    "task_id": model.wiki_agent_task_id,
  }
  @http.post(
    @desk.workspace_endpoint_url(model.selected_workspace_id, "markdown"),
  )
  .with_json(body)
  .expect_json(result => {
    dispatch(
      SavedMarkdownEdit(http_result(result, "Could not save markdown document")),
    )
  })
}

///|
fn save_source_pane_cmd(
  dispatch : Dispatch[Msg],
  source : SourcePaneState,
) -> @rabbita.Cmd {
  guard source.pending_save is Some(request) else { return @rabbita.none }
  let body : Json = {
    "path": request.source.path,
    "content": request.content,
    "expected_content": request.baseline,
  }
  post_workspace_edit(
    @desk.workspace_endpoint_url(request.source.workspace_id, "source"),
    body,
    fn(result : Result[Json, Error]) {
      let outcome = match result {
        Ok(payload) =>
          // An empty external file is a real conflict. Only the host's explicit
          // save acknowledgement retires the draft.
          if payload
            is {
              "code": Number(409, ..),
              "current_content": String(current),
              ..
            } {
            SourceConflict(current)
          } else if payload is { "ok": True, "content": String(_), .. } {
            SourceSaved(payload)
          } else {
            SourceSaveFailed(
              json_field_string(
                payload,
                "error",
                default="Could not save source file; the draft is preserved",
              ),
            )
          }
        Err(_) =>
          SourceSaveFailed("Could not save source file; the draft is preserved")
      }
      dispatch(SourcePane(SaveResult(request, outcome)))
    },
  )
}

///|
fn desk_create_entry_directory(model : Model) -> String {
  if model.selected_path != "" && model.selected_path != model.current_directory {
    parent_path(model.selected_path)
  } else {
    model.current_directory
  }
}

///|
fn create_desk_entry_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  kind : String,
) -> @rabbita.Cmd {
  let body : Json = {
    "kind": kind,
    "directory": desk_create_entry_directory(model),
    "name": model.desk_new_item_name,
  }
  @http.post(
    @desk.workspace_endpoint_url(model.selected_workspace_id, "entries"),
  )
  .with_json(body)
  .expect_json(result => {
    dispatch(
      CreatedDeskEntry(http_result(result, "Could not create Desk item")),
    )
  })
}

///|
fn rename_desk_entry_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Cmd {
  let body : Json = {
    "path": model.selected_path,
    "name": model.desk_rename_name,
  }
  @http.post(
    @desk.workspace_endpoint_url(model.selected_workspace_id, "rename"),
  )
  .with_json(body)
  .expect_json(result => {
    dispatch(
      RenamedDeskEntry(http_result(result, "Could not rename Desk item")),
    )
  })
}

///|
fn move_desk_entry_cmd(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Cmd {
  let paths = if model.desk_selected_paths.length() == 0 {
    if model.selected_path == "" {
      []
    } else {
      [model.selected_path]
    }
  } else {
    model.desk_selected_paths
  }
  let body : Json = {
    "paths": string_array_json(paths),
    "directory": model.desk_move_target_directory,
  }
  @http.post(@desk.workspace_endpoint_url(model.selected_workspace_id, "move"))
  .with_json(body)
  .expect_json(result => {
    dispatch(MovedDeskEntry(http_result(result, "Could not move Desk item")))
  })
}

///|
fn copy_desk_entry_cmd(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Cmd {
  let paths = if model.desk_selected_paths.length() == 0 {
    if model.selected_path == "" {
      []
    } else {
      [model.selected_path]
    }
  } else {
    model.desk_selected_paths
  }
  let body : Json = { "paths": string_array_json(paths) }
  @http.post(@desk.workspace_endpoint_url(model.selected_workspace_id, "copy"))
  .with_json(body)
  .expect_json(result => {
    dispatch(
      CopiedDeskEntry(http_result(result, "Could not duplicate Desk item")),
    )
  })
}

///|
fn paste_desk_clipboard_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Cmd {
  let body : Json = {
    "paths": string_array_json(model.desk_clipboard_paths),
    "directory": model.current_directory,
  }
  @http.post(@desk.workspace_endpoint_url(model.selected_workspace_id, "copy"))
  .with_json(body)
  .expect_json(result => {
    dispatch(CopiedDeskEntry(http_result(result, "Could not paste Desk item")))
  })
}

///|
fn paste_desk_cut_cmd(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Cmd {
  let body : Json = {
    "paths": string_array_json(model.desk_clipboard_paths),
    "directory": model.current_directory,
  }
  @http.post(@desk.workspace_endpoint_url(model.selected_workspace_id, "move"))
  .with_json(body)
  .expect_json(result => {
    dispatch(
      MovedDeskEntry(http_result(result, "Could not move pasted Desk item")),
    )
  })
}

///|
fn trash_desk_entry_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Cmd {
  let paths = if model.desk_selected_paths.length() == 0 {
    if model.selected_path == "" {
      []
    } else {
      [model.selected_path]
    }
  } else {
    model.desk_selected_paths
  }
  let body : Json = { "paths": string_array_json(paths) }
  @http.post(@desk.workspace_endpoint_url(model.selected_workspace_id, "trash"))
  .with_json(body)
  .expect_json(result => {
    dispatch(
      TrashedDeskEntry(http_result(result, "Could not move Desk item to trash")),
    )
  })
}

///|
fn import_desk_local_files_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  files : Array[LocalImportFile],
) -> @rabbita.Cmd {
  let file_items : Array[Json] = []
  for file in files {
    let is_data_url = file.content.has_prefix("data:")
    file_items.push({
      "filename": file.name,
      "relative_path": match file.relative_path {
        Some(path) => path
        None => ""
      },
      "browser_import_id": file.id,
      "content_type": file.media_type,
      "source": file.source,
      "content": if is_data_url {
        ""
      } else {
        file.content
      },
      "data_url": if is_data_url {
        file.content
      } else {
        ""
      },
    })
  }
  let body : Json = {
    "directory": model.current_directory,
    "files": Json::array(file_items),
  }
  @http.post(
    @desk.workspace_endpoint_url(model.selected_workspace_id, "entries/import"),
  )
  .with_json(body)
  .expect_json(result => {
    dispatch(
      ImportedDeskFiles(http_result(result, "Could not import files into Desk")),
    )
  })
}

///|
fn string_array_json(items : Array[String]) -> Json {
  let values : Array[Json] = []
  for item in items {
    values.push(ToJson::to_json(item))
  }
  Json::array(values)
}

///|
fn restore_desk_entry_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Cmd {
  restore_desk_trash_path_cmd(dispatch, model, model.desk_last_trash_path)
}

///|
fn restore_desk_trash_path_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  trash_path : String,
) -> @rabbita.Cmd {
  let body : Json = { "trash_path": trash_path }
  @http.post(
    @desk.workspace_endpoint_url(model.selected_workspace_id, "restore"),
  )
  .with_json(body)
  .expect_json(result => {
    dispatch(
      RestoredDeskEntry(http_result(result, "Could not restore Desk item")),
    )
  })
}

///|
fn import_url_cmd(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Cmd {
  let url = model.import_url.trim().to_owned()
  let title = if url == "" { "Imported URL" } else { url }
  let body : Json = {
    "kind": "url",
    "title": title,
    "url": url,
    "note": model.import_note,
  }
  @http.post(
    @desk.workspace_endpoint_url(model.selected_workspace_id, "import"),
  )
  .with_json(body)
  .expect_json(result => {
    dispatch(ImportedInbox(http_result(result, "Could not import URL")))
  })
}

///|
fn import_local_file_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  file : LocalImportFile,
) -> @rabbita.Cmd {
  let is_data_url = file.content.has_prefix("data:")
  let body : Json = {
    "kind": if file.source == "paste" {
      "paste"
    } else {
      "file"
    },
    "title": file.name,
    "filename": file.name,
    "browser_import_id": file.id,
    "content_type": file.media_type,
    "note": model.import_note,
    "content": if is_data_url {
      ""
    } else {
      file.content
    },
    "data_url": if is_data_url {
      file.content
    } else {
      ""
    },
  }
  @http.post(
    @desk.workspace_endpoint_url(model.selected_workspace_id, "import"),
  )
  .with_json(body)
  .expect_json(result => {
    dispatch(ImportedInbox(http_result(result, "Could not import local file")))
  })
}

///|
fn save_view_cmd(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Cmd {
  let body : Json = {
    "title": trimmed_or(model.view_title, "Current view"),
    "query": model.pages_search.query,
    "workspace_id": model.selected_workspace_id,
    "path": model.selected_path,
  }
  @http.post(@desk.preferences_views_url())
  .with_json(body)
  .expect_json(result => {
    dispatch(SavedView(http_result(result, "Could not save view")))
  })
}

///|
fn create_blank_moonbook_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Cmd {
  let body : Json = {
    "name": model.new_book_name,
    "book_id": model.new_book_id,
  }
  @http.post(@desk.workspaces_url())
  .with_json(body)
  .expect_json(result => {
    dispatch(
      CreatedBlankMoonBook(http_result(result, "Could not create MoonBook")),
    )
  })
}

///|
fn import_moonbook_cmd(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Cmd {
  let body : Json = { "source_path": model.import_book_path }
  @http.post(@desk.workspace_import_url())
  .with_json(body)
  .expect_json(result => {
    dispatch(ImportedMoonBook(http_result(result, "Could not import MoonBook")))
  })
}

///|
fn import_moonbook_archive_cmd(
  dispatch : Dispatch[Msg],
  file : LocalImportFile,
) -> @rabbita.Cmd {
  let body : Json = {
    "filename": file.name,
    "browser_import_id": file.id,
    "content_type": file.media_type,
    "data_url": file.content,
  }
  @http.post(@desk.workspace_import_url())
  .with_json(body)
  .expect_json(result => {
    dispatch(
      ImportedMoonBook(http_result(result, "Could not import MoonBook archive")),
    )
  })
}

///|
fn import_moonbook_folder_cmd(
  dispatch : Dispatch[Msg],
  files : Array[LocalImportFile],
) -> @rabbita.Cmd {
  let file_items : Array[Json] = []
  for file in files {
    let is_data_url = file.content.has_prefix("data:")
    file_items.push({
      "filename": file.name,
      "relative_path": match file.relative_path {
        Some(path) => path
        None => ""
      },
      "browser_import_id": file.id,
      "content_type": file.media_type,
      "source": file.source,
      "content": if is_data_url {
        ""
      } else {
        file.content
      },
      "data_url": if is_data_url {
        file.content
      } else {
        ""
      },
    })
  }
  let body : Json = { "files": Json::array(file_items) }
  @http.post(@desk.workspace_import_url())
  .with_json(body)
  .expect_json(result => {
    dispatch(
      ImportedMoonBook(http_result(result, "Could not import MoonBook folder")),
    )
  })
}

///|
fn decide_review_item_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  item : ReviewItem,
  decision : String,
) -> @rabbita.Cmd {
  let body : Json = {
    "workspace_id": item.workspace_id,
    "path": item.path,
    "decision": decision,
    "note": model.review_decision_note,
  }
  @http.post(@desk.review_decision_url())
  .with_json(body)
  .expect_json(result => {
    dispatch(
      DecidedReviewItem(http_result(result, "Could not record review decision")),
    )
  })
}

///|
fn moonflow_control_recorded_at() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.call(
        @bridge.construct(@bridge.global("Date"), []),
        "toISOString",
        [],
      )
    }),
    [],
  ).cast()
}

///|
fn save_moonflow_composition_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
  selected_item_ids : Array[String],
  node_positions : Array[(String, Double, Double)],
) -> @rabbita.Cmd {
  let body : Json = {
    "action": "save",
    "workspace_id": workspace_id,
    "selected_item_ids": selected_item_ids,
    "node_positions": Json::array(
      node_positions.map(position => {
        let (work_item_id, x, y) = position
        ({ "work_item_id": work_item_id, "x": x, "y": y } : Json)
      }),
    ),
    "recorded_at": moonflow_control_recorded_at(),
  }
  @http.post(@desk.desktop_api_url(["api", "moonflow", "composition"]))
  .with_json(body)
  .expect_json(result => {
    dispatch(
      SavedMoonFlowComposition(
        http_result(result, "Could not save executable composition"),
      ),
    )
  })
}

///|
fn control_moonflow_cmd(
  dispatch : Dispatch[Msg],
  run_id : String,
  action : String,
  detail : String,
) -> @rabbita.Cmd {
  @http.post(
    @desk.desktop_api_url(["api", "moonflow", "runs", run_id, "control"]),
  )
  .with_json({
    "action": action,
    "detail": detail,
    "recorded_at": moonflow_control_recorded_at(),
  })
  .expect_json(result => {
    dispatch(
      ControlledMoonFlow(
        http_result(result, "Could not update MoonFlow control"),
      ),
    )
  })
}

///|
fn execute_moonflow_operator_action_cmd(
  dispatch : Dispatch[Msg],
  run_id : String,
  action_id : String,
) -> @rabbita.Cmd {
  let body : Json = Json::empty_object()
  @http.post(
    @desk.desktop_api_url([
      "api", "moonflow", "runs", run_id, "actions", action_id,
    ]),
  )
  .with_json(body)
  .expect_json(result => {
    dispatch(
      ExecutedMoonFlowOperatorAction(
        run_id,
        http_result(result, "MoonFlow operator action was not committed"),
      ),
    )
  })
}

///|
fn submit_request_cmd(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Cmd {
  @http.post(@desk.town_endpoint_url("requests"))
  .with_json(request_submission_body(model))
  .expect_json(result => {
    dispatch(SubmittedRequest(http_result(result, "Could not stage request")))
  })
}

///|
fn request_submission_body(model : Model) -> Json {
  let lines = text_lines(model.request_prompt)
  let title = if lines.length() == 0 {
    "Book task for \{workspace_name(model)}"
  } else {
    lines[0]
  }
  {
    "title": title,
    "prompt": model.request_prompt.trim().to_owned(),
    "target_book_id": model.selected_workspace_id,
    "context_entries": json_string_array(request_context_entries(model)),
    "cadence": "one-shot",
    "review_policy": "bookkeeper_review",
    "source_policy": "mixed",
  }
}

///|
fn create_standing_goal_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Cmd {
  let title = trimmed_or(model.goal_title, "Standing watch")
  let cadence = clamp_int(int_text(model.goal_cadence_ticks, 60), 1, 525600)
  let body : Json = {
    "title": title,
    "prompt": trimmed_or(
      model.request_prompt,
      "Watch the selected MoonBook context for useful updates.",
    ),
    "target_book_id": model.selected_workspace_id,
    "cadence_ticks": cadence,
    "source_policy": trimmed_or(model.goal_source_policy, "web-first"),
    "review_policy": trimmed_or(model.goal_review_policy, "bookkeeper_review"),
    "enabled": true,
  }
  @http.post(@desk.town_endpoint_url("standing-goals"))
  .with_json(body)
  .expect_json(result => {
    dispatch(
      CreatedStandingGoal(
        http_result(result, "Could not create standing watch"),
      ),
    )
  })
}
