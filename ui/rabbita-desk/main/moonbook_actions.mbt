///|
fn open_moonbook_action(
  dispatch : Dispatch[Msg],
  workspace_id : String,
  action : MoonBookAction,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  let (select_cmd, selected) = if workspace_id == model.selected_workspace_id {
    (@rabbita.none, model)
  } else {
    select_workspace_action(dispatch, workspace_id, model)
  }
  // A deferred workspace change must not open an action in the previous book.
  guard selected.selected_workspace_id == workspace_id else {
    return (select_cmd, selected)
  }
  match action {
    Chat => {
      let (chat_cmd, in_chat) = select_workspace_mode_action(
        dispatch,
        MoonWiki,
        selected,
      )
      (@rabbita.batch([select_cmd, chat_cmd]), in_chat)
    }
    StartTask =>
      (
        @rabbita.batch([
          select_cmd,
          workspace_feature_signal_cmd("open-recipe", ""),
        ]),
        { ..selected, command_open: false, },
      )
  }
}

///|
fn matching_moonbooks(model : Model) -> Array[@desk.DeskWorkspace] {
  let query = model.moonbook_query.trim().to_owned().to_lower()
  model.workspaces.filter(workspace => {
    query == "" ||
    (workspace.name +
    " " +
    workspace.id +
    " " +
    workspace_display_book_location(model, workspace))
    .to_lower()
    .contains(query)
  })
}

///|
fn recent_book_selection(model : Model) -> Array[String] {
  if !model.recent_book_ids.is_empty() || model.workspace_library_path == "" {
    return model.recent_book_ids
  }
  let raw = work_continuation_draft_read(
    "moondesk.recent-books:" + specialist_library_scope(model),
  )
  let saved : Array[String] = @json.from_json(@json.parse(raw)) catch {
    _ => []
  }
  saved[:saved.length().min(5)].to_owned()
}

///|
fn remember_recent_book(model : Model) -> Array[String] {
  let ids = [model.selected_workspace_id] +
    recent_book_selection(model).filter(id => id != model.selected_workspace_id)
  let recent = ids[:ids.length().min(5)].to_owned()
  if model.workspace_library_path != "" {
    ignore(
      work_continuation_draft_write(
        "moondesk.recent-books:" + specialist_library_scope(model),
        ToJson::to_json(recent).stringify(),
      ),
    )
  }
  recent
}

///|
fn desk_visible_books(model : Model) -> Array[@desk.DeskWorkspace] {
  if model.moonbook_query != "" {
    return matching_moonbooks(model)
  }
  if model.workspaces.length() <= 5 {
    return model.workspaces
  }
  let visible : Array[@desk.DeskWorkspace] = []
  for id in [model.selected_workspace_id] + model.recent_book_ids {
    if id != "" && !visible.any(book => book.id == id) {
      for book in model.workspaces {
        if book.id == id {
          visible.push(book)
          break
        }
      }
    }
  }
  if model.show_all_books {
    let rest = model.workspaces.filter(book => {
      !visible.any(other => other.id == book.id)
    })
    return visible + rest
  }
  if visible.is_empty() {
    return model.workspaces[:5].to_owned()
  }
  visible[:visible.length().min(5)].to_owned()
}
