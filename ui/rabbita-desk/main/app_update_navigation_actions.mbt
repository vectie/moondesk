///|
fn update_navigation_actions(
  dispatch : Dispatch[Msg],
  msg : Msg,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  if model.git_review_saving {
    return (@rabbita.none, model)
  }
  if model.office_editor.document_editing &&
    office_editor_dirty(model.office_editor) {
    let leaves_document = match msg {
      SelectWorkspaceMode(mode) => mode != model.workspace_mode
      SelectPath(path) | OpenWorkFile(path) | OpenQuickPath(path) =>
        path != model.selected_path
      SelectWorkspace(id) => id != model.selected_workspace_id
      SelectActivity(activity) => activity != model.activity
      SelectSearchHit(id, path) =>
        id != model.selected_workspace_id || path != model.selected_path
      OpenDirectory(_)
      | OpenMoonBook(_, _)
      | ReturnToWork
      | NavigateDeskBack
      | NavigateDeskForward
      | OpenDeskLocation => true
      _ => false
    }
    if leaves_document {
      return (
        @rabbita.none,
        {
          ..model,
          office_editor: {
            ..model.office_editor,
            status: flow_system_text(
              "Save or cancel your document edits before leaving.",
            ),
          },
        },
      )
    }
  }
  match msg {
    SelectWorkspaceMode(mode) =>
      if markdown_navigation_needs_confirmation(
          model,
          mode != model.workspace_mode,
        ) {
        queue_markdown_navigation(model, PendingWorkspaceMode(mode))
      } else {
        select_workspace_mode_action(dispatch, mode, model)
      }
    SelectActivity(activity) =>
      if markdown_editor_active(model) && activity == model.activity {
        (@rabbita.none, model)
      } else if markdown_navigation_needs_confirmation(
          model,
          activity != model.activity,
        ) {
        queue_markdown_navigation(model, PendingActivity(activity))
      } else {
        select_activity_action(dispatch, activity, model)
      }
    SelectWorkspace(workspace_id) =>
      if markdown_editor_active(model) &&
        workspace_id == model.selected_workspace_id {
        (@rabbita.none, model)
      } else if markdown_navigation_needs_confirmation(
          model,
          workspace_id != model.selected_workspace_id,
        ) {
        queue_markdown_navigation(model, PendingWorkspace(workspace_id))
      } else {
        select_workspace_action(dispatch, workspace_id, model)
      }
    OpenMoonBook(workspace_id, action) =>
      if markdown_navigation_needs_confirmation(model, true) {
        queue_markdown_navigation(
          model,
          PendingMoonBookAction(workspace_id, action),
        )
      } else {
        open_moonbook_action(dispatch, workspace_id, action, model)
      }
    SelectPath(path) =>
      if markdown_navigation_needs_confirmation(
          model,
          path != model.markdown_editor_path,
        ) {
        queue_markdown_navigation(model, PendingPath(path))
      } else {
        select_path_action(dispatch, model, path)
      }
    OpenWorkFile(path) =>
      if markdown_navigation_needs_confirmation(
          model,
          path != model.markdown_editor_path,
        ) {
        queue_markdown_navigation(model, PendingWorkFile(path))
      } else {
        open_work_file_action(dispatch, model, path)
      }
    ReturnToWork =>
      if markdown_navigation_needs_confirmation(model, true) {
        queue_markdown_navigation(model, PendingWorkReturn)
      } else {
        return_to_work_action(dispatch, model)
      }
    OpenDirectory(path) =>
      if markdown_navigation_needs_confirmation(model, true) {
        queue_markdown_navigation(model, PendingDirectory(path))
      } else {
        open_directory_action(dispatch, model, path)
      }
    NavigateDeskBack => navigate_desk_back_action(dispatch, model)
    NavigateDeskForward => navigate_desk_forward_action(dispatch, model)
    SetDeskLocationInput(path) =>
      (@rabbita.none, { ..model, desk_location_input: path, })
    OpenDeskLocation =>
      open_directory_action(
        dispatch,
        model,
        desk_location_path_from_input(model.desk_location_input),
      )
    OpenQuickPath(path) =>
      if markdown_navigation_needs_confirmation(
          model,
          path != model.markdown_editor_path,
        ) {
        queue_markdown_navigation(model, PendingQuickPath(path))
      } else {
        open_quick_path_action(dispatch, path, model)
      }
    SelectSearchHit(workspace_id, path) =>
      if markdown_editor_active(model) &&
        workspace_id == model.selected_workspace_id &&
        path == model.markdown_editor_path {
        (@rabbita.none, model)
      } else if markdown_navigation_needs_confirmation(
          model,
          workspace_id != model.selected_workspace_id ||
          path != model.markdown_editor_path,
        ) {
        queue_markdown_navigation(model, PendingSearchHit(workspace_id, path))
      } else {
        select_search_hit_action(dispatch, workspace_id, path, model)
      }
    ConfirmDiscardMarkdownNavigation =>
      confirm_markdown_navigation_action(dispatch, model)
    CancelDiscardMarkdownNavigation =>
      (
        @rabbita.none,
        { ..model, pending_markdown_navigation: NoPendingMarkdownNavigation, },
      )
    ToggleCommand =>
      (
        @rabbita.none,
        { ..model, command_open: !model.command_open, command_query: "", },
      )
    SetCommandQuery(query) =>
      (@rabbita.none, { ..model, command_query: query, })
    _ => (@rabbita.none, model)
  }
}

///|
fn markdown_navigation_needs_confirmation(
  model : Model,
  leaves_editor : Bool,
) -> Bool {
  markdown_editor_dirty(model) && leaves_editor
}

///|
fn queue_markdown_navigation(
  model : Model,
  navigation : PendingMarkdownNavigation,
) -> (@rabbita.Cmd, Model) {
  (@rabbita.none, { ..model, pending_markdown_navigation: navigation, })
}

///|
fn confirm_markdown_navigation_action(
  dispatch : Dispatch[Msg],
  model : Model,
) -> (@rabbita.Cmd, Model) {
  let navigation = model.pending_markdown_navigation
  if navigation is PendingDeskQuickPath(scope, _) &&
    scope != desk_quick_access_scope(model) {
    return (
      @rabbita.none,
      { ..model, pending_markdown_navigation: NoPendingMarkdownNavigation, },
    )
  }
  let cleared = clear_markdown_editor({
    ..model,
    pending_markdown_navigation: NoPendingMarkdownNavigation,
  })
  match navigation {
    NoPendingMarkdownNavigation => (@rabbita.none, model)
    PendingWorkspaceMode(mode) =>
      select_workspace_mode_action(dispatch, mode, cleared)
    PendingActivity(activity) =>
      select_activity_action(dispatch, activity, cleared)
    PendingWorkspace(workspace_id) =>
      select_workspace_action(dispatch, workspace_id, cleared)
    PendingMoonBookAction(workspace_id, action) =>
      open_moonbook_action(dispatch, workspace_id, action, cleared)
    PendingWorkFile(path) => open_work_file_action(dispatch, cleared, path)
    PendingWorkSearch(workspace_id, path) =>
      choose_universal_search_result(
        dispatch, cleared, workspace_id, path, "open",
      )
    PendingWorkReturn => return_to_work_action(dispatch, cleared)
    PendingWorkThread(task, path, entries, position) =>
      restore_wiki_chat_thread(
        dispatch,
        cleared,
        task,
        path,
        entries,
        position_text=position,
      )
    PendingPath(path) => select_path_action(dispatch, cleared, path)
    PendingDirectory(path) => open_directory_action(dispatch, cleared, path)
    PendingQuickPath(path) => open_quick_path_action(dispatch, path, cleared)
    PendingDeskQuickPath(scope, path) =>
      open_desk_quick_path_action(dispatch, cleared, scope, path)
    PendingSearchHit(workspace_id, path) =>
      select_search_hit_action(dispatch, workspace_id, path, cleared)
  }
}

///|
fn select_activity_action(
  dispatch : Dispatch[Msg],
  activity : Activity,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  let model = if workspace_mode_for_activity(activity) != model.workspace_mode {
    leave_unresolved_session(model)
  } else {
    model
  }
  (
    sync_activity_batch(
      activity,
      activity_refresh_cmds(dispatch, activity, model),
    ),
    clear_markdown_editor({
      ..model,
      workspace_mode: workspace_mode_for_activity(activity),
      activity,
      command_open: false,
      command_query: "",
      entries: if activity == Files && model.selected_workspace_id != "" {
        desk_entries_rows_while_loading(
          model,
          model.selected_workspace_id,
          model.current_directory,
        )
      } else {
        model.entries
      },
      desk_entries_state: if activity == Files {
        if model.selected_workspace_id == "" {
          Some(FirstUseEmpty)
        } else {
          Some(Loading)
        }
      } else {
        model.desk_entries_state
      },
      desk_entries_error: if activity == Files {
        ""
      } else {
        model.desk_entries_error
      },
      review_state: if activity == Runs && model.selected_workspace_id != "" {
        Some(Loading)
      } else {
        model.review_state
      },
      requests_state: if activity == Town && model.selected_workspace_id != "" {
        Some(Loading)
      } else {
        model.requests_state
      },
      requests_error: if activity == Town {
        ""
      } else {
        model.requests_error
      },
      saved_views_state: if activity == Settings {
        Some(Loading)
      } else {
        model.saved_views_state
      },
      saved_views_error: if activity == Settings {
        ""
      } else {
        model.saved_views_error
      },
    }),
  )
}

///|
fn select_workspace_action(
  dispatch : Dispatch[Msg],
  workspace_id : String,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  if workspace_id == model.selected_workspace_id {
    return (@rabbita.none, model)
  }
  let (cmd, next) = select_workspace_fresh_action(dispatch, workspace_id, {
    ..model,
    book_positions: remember_book_work(model),
  })
  if next.selected_workspace_id != workspace_id {
    return (cmd, next)
  }
  let restored = restore_book_work({
    ..next,
    moonbook_query: "",
    show_all_books: false,
    recent_book_ids: remember_recent_book(next),
  })
  let (viewer_cmd, office_editor) = if restored.workspace_mode == MoonWiki {
    open_office_path_transition(
      dispatch,
      restored.office_editor,
      restored.selected_path,
    )
  } else {
    (@rabbita.none, restored.office_editor)
  }
  (
    @rabbita.batch([
      cmd,
      viewer_cmd,
      if restored.workspace_mode == MoonCode &&
        restored.selected_mooncode_session_id != "" {
        @rabbita.batch([
          fetch_mooncode_selected_session_cmd(
            dispatch,
            restored.selected_mooncode_session_id,
          ),
          mooncode_watch_cmd(dispatch, restored),
        ])
      } else {
        @rabbita.none
      },
      if restored.wiki_chat_stream_task_id != "" {
        start_wiki_chat_stream_cmd(
          dispatch,
          restored.wiki_chat_stream_task_id,
          restored.wiki_chat_stream_cursor,
        )
      } else {
        @rabbita.none
      },
      sync_workspace_context_cmd(workspace_id, restored.selected_path),
      sync_mooncode_context_cmd(
        workspace_id,
        restored.selected_mooncode_session_id,
      ),
    ]),
    { ..restored, office_editor, work_return: Some(work_location(model)), },
  )
}

///|
fn select_workspace_fresh_action(
  dispatch : Dispatch[Msg],
  workspace_id : String,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  if workspace_id != model.selected_workspace_id &&
    model.git_review_note.trim() != "" {
    return (
      @rabbita.none,
      {
        ..model,
        git_review_error: "Save or discard the current review note before changing MoonBooks.",
      },
    )
  }
  (
    @rabbita.batch([
      reload_workspace_cmds(
        dispatch,
        workspace_id,
        remembered_work_location(model, workspace_id).path,
        directory=remembered_work_location(model, workspace_id).directory,
      ),
      sync_workspace_context_cmd(workspace_id, ""),
      sync_mooncode_context_cmd(workspace_id, ""),
      stop_mooncode_watch_cmd(model.mooncode_transcript_cache),
      stop_wiki_chat_stream_cmd(),
      if model.workspace_mode == MoonCode {
        fetch_git_repository_projection_cmd(
          dispatch,
          workspace_id,
          model.git_projection_generation + 1,
        )
      } else {
        @rabbita.none
      },
    ]),
    clear_markdown_editor({
      ..model,
      selected_workspace_id: workspace_id,
      work_title: "",
      requested_workspace_id: workspace_id,
      mooncode_selected_session_loading: false,
      mooncode_auto_select_session: false,
      git_projection_workspace_id: workspace_id,
      git_projection_generation: model.git_projection_generation + 1,
      git_projection: None,
      git_review_progress: None,
      git_projection_loading: workspace_id != "" &&
      model.workspace_mode == MoonCode,
      git_projection_error: "",
      git_change_query: "",
      git_change_filter: "all",
      git_diff_workspace_id: "",
      git_diff_path: "",
      git_diff: None,
      git_diff_loading: false,
      git_diff_error: "",
      git_review: None,
      git_review_note: "",
      git_review_loading: false,
      git_review_saving: false,
      git_review_error: "",
      github_context: None,
      github_context_loading: false,
      github_context_error: "",
      selected_mooncode_session_id: "",
      mooncode_watch_generation: model.mooncode_watch_generation + 1,
      mooncode_watch_cursor: @mooncode_core.mooncode_watch_origin_cursor(),
      mooncode_watch_status: "idle",
      mooncode_watch_failure_count: 0,
      mooncode_new_chat_active: false,
      mooncode_prompt: "",
      request_prompt: "",
      request_status: "draft",
      request_material_paths: [],
      request_material_status: "",
      wiki_agent_task_id: "",
      wiki_chat_entries: [],
      wiki_chat_file_paths: [],
      wiki_chat_context_items: [],
      wiki_chat_stream_task_id: "",
      wiki_chat_stream_cursor: "start",
      selected_path: "",
      desk_selected_paths: [],
      desk_selection_anchor: "",
      desk_new_item_name: "Untitled",
      desk_new_item_status: "ready to create item",
      desk_rename_editing_path: "",
      desk_rename_name: "",
      desk_rename_status: "ready to rename selection",
      desk_move_target_directory: "",
      desk_move_status: "ready to move selection",
      desk_clipboard_paths: [],
      desk_clipboard_workspace_id: "",
      desk_clipboard_operation: "",
      desk_clipboard_status: "clipboard empty",
      desk_path_status: "ready to copy path",
      desk_copy_status: "ready to duplicate selection",
      desk_trash_status: "ready to trash selection",
      desk_back_stack: [],
      desk_forward_stack: [],
      desk_trash_entries: [],
      desk_last_trash_path: "",
      primary_preview_path: "wiki/index.md",
      current_directory: "",
      desk_location_input: "",
      desk_filter_query: "",
      preview: None,
      preview_state: if workspace_id == "" {
        Some(FirstUseEmpty)
      } else {
        Some(Loading)
      },
      preview_error: "",
      preview_request_workspace_id: "",
      preview_request_path: "",
      preview_status: "loading workspace",
      entries: [],
      desk_entries_state: if workspace_id == "" {
        Some(FirstUseEmpty)
      } else {
        Some(Loading)
      },
      desk_entries_error: "",
      moonclaw_progress: None,
      events: [],
      runs_generation: model.runs_generation + 1,
      runs: [],
      runs_state: if workspace_id == "" {
        Some(FirstUseEmpty)
      } else {
        Some(Loading)
      },
      runs_error: "",
      review_items: [],
      review_state: if workspace_id == "" {
        Some(FirstUseEmpty)
      } else {
        Some(Loading)
      },
      publish_state: if workspace_id == "" {
        Some(FirstUseEmpty)
      } else {
        Some(Loading)
      },
      publish_error: "",
    }),
  )
}

///|
fn open_quick_path_action(
  dispatch : Dispatch[Msg],
  path : String,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  let (office_cmd, office_editor) = if model.workspace_mode == MoonWiki {
    open_office_path_transition(dispatch, model.office_editor, path)
  } else {
    (@rabbita.none, model.office_editor)
  }
  (
    @rabbita.batch([
      fetch_entries_cmd(
        dispatch,
        model.selected_workspace_id,
        parent_path(path),
      ),
      fetch_preview_cmd(dispatch, model.selected_workspace_id, path),
      sync_workspace_context_cmd(model.selected_workspace_id, path),
      office_cmd,
    ]),
    {
      ..clear_if_path_leaves_markdown_editor(model, path),
      office_editor,
      selected_path: path,
      current_directory: parent_path(path),
      desk_location_input: parent_path(path),
      desk_back_stack: if parent_path(path) == model.current_directory {
        model.desk_back_stack
      } else {
        desk_history_push(model.desk_back_stack, model.current_directory)
      },
      desk_forward_stack: if parent_path(path) == model.current_directory {
        model.desk_forward_stack
      } else {
        []
      },
      desk_filter_query: "",
      desk_selected_paths: if path == "" {
        []
      } else {
        [path]
      },
      desk_selection_anchor: path,
      desk_rename_editing_path: "",
      desk_rename_name: if path == "" {
        ""
      } else {
        @desk.display_name(path)
      },
      desk_move_target_directory: if path == "" {
        ""
      } else {
        parent_path(path)
      },
      primary_preview_path: remember_primary_preview_path(model, path),
      entries: desk_entries_rows_while_loading(
        model,
        model.selected_workspace_id,
        parent_path(path),
      ),
      desk_entries_state: if model.selected_workspace_id == "" {
        Some(FirstUseEmpty)
      } else {
        Some(Loading)
      },
      desk_entries_error: "",
      preview: None,
      preview_status: "loading preview",
    },
  )
}

///|
fn select_search_hit_action(
  dispatch : Dispatch[Msg],
  workspace_id : String,
  path : String,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  let model = leave_unresolved_session(model)
  let directory = parent_path(path)
  let target_mode = if model.workspace_mode == MoonWiki {
    MoonWiki
  } else {
    Desk
  }
  let rebound_editor = update_office_editor(
    model.office_editor,
    OfficeRebind(workspace_id),
  )
  let (office_cmd, office_editor) = if target_mode == MoonWiki {
    open_office_path_transition(dispatch, rebound_editor, path)
  } else {
    (@rabbita.none, rebound_editor)
  }
  (
    sync_shell_batch(
      target_mode,
      Files,
      @rabbita.batch([
        fetch_entries_cmd(dispatch, workspace_id, directory),
        fetch_preview_cmd(dispatch, workspace_id, path),
        fetch_runs_cmd(dispatch, workspace_id),
        sync_workspace_context_cmd(workspace_id, path),
        office_cmd,
      ]),
    ),
    clear_markdown_editor({
      ..model,
      workspace_mode: target_mode,
      activity: Files,
      command_open: false,
      command_query: "",
      selected_workspace_id: workspace_id,
      requested_workspace_id: workspace_id,
      selected_mooncode_session_id: if workspace_id !=
        model.selected_workspace_id {
        ""
      } else {
        model.selected_mooncode_session_id
      },
      mooncode_selected_session_loading: false,
      mooncode_auto_select_session: false,
      office_editor,
      selected_path: path,
      desk_selected_paths: if path == "" {
        []
      } else {
        [path]
      },
      desk_selection_anchor: path,
      desk_rename_editing_path: "",
      desk_rename_name: if path == "" {
        ""
      } else {
        @desk.display_name(path)
      },
      desk_move_target_directory: if path == "" {
        ""
      } else {
        parent_path(path)
      },
      primary_preview_path: if is_generated_site_path(path) {
        "wiki/index.md"
      } else {
        path
      },
      current_directory: directory,
      desk_location_input: directory,
      desk_filter_query: "",
      entries: desk_entries_rows_while_loading(model, workspace_id, directory),
      desk_entries_state: if workspace_id == "" {
        Some(FirstUseEmpty)
      } else {
        Some(Loading)
      },
      desk_entries_error: "",
      preview: None,
      preview_status: "loading search result",
    }),
  )
}

///|
fn open_directory_action(
  dispatch : Dispatch[Msg],
  model : Model,
  path : String,
) -> (@rabbita.Cmd, Model) {
  let back_stack = if path == model.current_directory {
    model.desk_back_stack
  } else {
    desk_history_push(model.desk_back_stack, model.current_directory)
  }
  open_directory_with_history(
    dispatch,
    model,
    path,
    back_stack,
    [],
    "loading directory",
  )
}

///|
fn navigate_desk_back_action(
  dispatch : Dispatch[Msg],
  model : Model,
) -> (@rabbita.Cmd, Model) {
  match desk_history_pop(model.desk_back_stack) {
    Some((target, remaining_back)) =>
      open_directory_with_history(
        dispatch,
        model,
        target,
        remaining_back,
        desk_history_push(model.desk_forward_stack, model.current_directory),
        "loading previous directory",
      )
    None =>
      (@rabbita.none, { ..model, preview_status: "no previous directory", })
  }
}

///|
fn navigate_desk_forward_action(
  dispatch : Dispatch[Msg],
  model : Model,
) -> (@rabbita.Cmd, Model) {
  match desk_history_pop(model.desk_forward_stack) {
    Some((target, remaining_forward)) =>
      open_directory_with_history(
        dispatch,
        model,
        target,
        desk_history_push(model.desk_back_stack, model.current_directory),
        remaining_forward,
        "loading next directory",
      )
    None => (@rabbita.none, { ..model, preview_status: "no next directory", })
  }
}

///|
fn open_directory_with_history(
  dispatch : Dispatch[Msg],
  model : Model,
  path : String,
  back_stack : Array[String],
  forward_stack : Array[String],
  status : String,
) -> (@rabbita.Cmd, Model) {
  (
    @rabbita.batch([
      fetch_entries_cmd(dispatch, model.selected_workspace_id, path),
      fetch_preview_cmd(dispatch, model.selected_workspace_id, path),
      sync_workspace_context_cmd(model.selected_workspace_id, path),
    ]),
    clear_markdown_editor({
      ..model,
      current_directory: path,
      desk_location_input: path,
      desk_filter_query: "",
      selected_path: path,
      desk_selected_paths: if path == "" {
        []
      } else {
        [path]
      },
      desk_selection_anchor: path,
      desk_rename_editing_path: "",
      desk_rename_name: if path == "" {
        ""
      } else {
        @desk.display_name(path)
      },
      desk_move_target_directory: if path == "" {
        ""
      } else {
        parent_path(path)
      },
      desk_back_stack: back_stack,
      desk_forward_stack: forward_stack,
      primary_preview_path: remember_primary_preview_path(model, path),
      entries: desk_entries_rows_while_loading(
        model,
        model.selected_workspace_id,
        path,
      ),
      desk_entries_state: if model.selected_workspace_id == "" {
        Some(FirstUseEmpty)
      } else {
        Some(Loading)
      },
      desk_entries_error: "",
      preview: None,
      preview_status: status,
    }),
  )
}

///|
fn desk_location_path_from_input(input : String) -> String {
  let raw = input.trim().to_owned()
  let lower = raw.to_lower()
  if raw == "" ||
    raw == "/" ||
    raw == "\\" ||
    lower == "root" ||
    lower == "(root)" {
    ""
  } else {
    normalize_desk_location_path(raw)
  }
}

///|
fn normalize_desk_location_path(raw : String) -> String {
  let normalized = normalize_desk_location_separators(raw)
    .trim(chars=['/', '\\'])
    .to_owned()
  let mut segments : Array[String] = []
  for part in normalized.split("/") {
    let segment = part.trim().to_owned()
    if segment == "" || segment == "." {
      continue
    } else if segment == ".." {
      if segments.length() == 0 {
        return ""
      }
      segments = desk_location_without_last_segment(segments)
    } else {
      segments.push(segment)
    }
  }
  segments.join("/")
}

///|
fn normalize_desk_location_separators(raw : String) -> String {
  let pieces : Array[String] = []
  for ch in raw {
    if ch == '\\' {
      pieces.push("/")
    } else {
      pieces.push(String::from_array([ch]))
    }
  }
  pieces.join("")
}

///|
fn desk_location_without_last_segment(
  segments : Array[String],
) -> Array[String] {
  let next : Array[String] = []
  if segments.length() == 0 {
    return next
  }
  for index in 0..<(segments.length() - 1) {
    next.push(segments[index])
  }
  next
}

///|
fn desk_history_push(stack : Array[String], path : String) -> Array[String] {
  if stack.length() > 0 && stack[stack.length() - 1] == path {
    stack
  } else {
    let next : Array[String] = []
    for item in stack {
      next.push(item)
    }
    next.push(path)
    if next.length() > 50 {
      let trimmed : Array[String] = []
      for index in 1..<next.length() {
        trimmed.push(next[index])
      }
      trimmed
    } else {
      next
    }
  }
}

///|
fn desk_history_pop(stack : Array[String]) -> (String, Array[String])? {
  if stack.length() == 0 {
    None
  } else {
    let next : Array[String] = []
    for index in 0..<(stack.length() - 1) {
      next.push(stack[index])
    }
    Some((stack[stack.length() - 1], next))
  }
}

///|
fn activity_refresh_cmds(
  dispatch : Dispatch[Msg],
  activity : Activity,
  model : Model,
) -> @rabbita.Cmd {
  match activity {
    Files =>
      if model.selected_workspace_id == "" {
        @rabbita.none
      } else {
        @rabbita.batch([
          fetch_entries_cmd(
            dispatch,
            model.selected_workspace_id,
            model.current_directory,
          ),
          fetch_preview_cmd(
            dispatch,
            model.selected_workspace_id,
            model.selected_path,
          ),
          fetch_desk_trash_cmd(dispatch, model.selected_workspace_id),
        ])
      }
    Town =>
      @rabbita.batch([
        fetch_requests_cmd(dispatch),
        fetch_messages_cmd(dispatch),
        fetch_standing_goals_cmd(dispatch),
        fetch_analytics_cmd(dispatch),
        fetch_town_progress_cmd(dispatch),
        fetch_town_events_cmd(dispatch),
        fetch_daemon_lifecycle_cmd(dispatch),
        fetch_launch_agent_cmd(dispatch),
      ])
    Runs =>
      if model.selected_workspace_id == "" {
        @rabbita.none
      } else {
        @rabbita.batch([
          fetch_review_items_cmd(dispatch, model.selected_workspace_id),
          fetch_runs_cmd(dispatch, model.selected_workspace_id),
          fetch_moonclaw_progress_cmd(dispatch, model.selected_workspace_id),
          fetch_events_cmd(dispatch, model.selected_workspace_id),
        ])
      }
    Settings =>
      @rabbita.batch([
        fetch_standing_goals_cmd(dispatch),
        fetch_analytics_cmd(dispatch),
        fetch_town_progress_cmd(dispatch),
        fetch_saved_views_cmd(dispatch),
        fetch_daemon_lifecycle_cmd(dispatch),
        fetch_launch_agent_cmd(dispatch),
        if model.selected_workspace_id == "" {
          @rabbita.none
        } else {
          fetch_review_items_cmd(dispatch, model.selected_workspace_id)
        },
      ])
    Search | Inbox => @rabbita.none
  }
}

///|
fn select_workspace_mode_action(
  dispatch : Dispatch[Msg],
  mode : WorkspaceMode,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  let model = if mode != model.workspace_mode && mode != MoonCode {
    leave_unresolved_session(model)
  } else {
    model
  }
  let activity = match mode {
    PackHome => Files
    Desk => Files
    MoonCode => Files
    RequestsWorkspace => Town
    RunsWorkspace => Files
    ReviewWorkspace => Runs
    PublishWorkspace => Files
    MoonFlow => Files
    MoonWiki => model.activity
  }
  let desk_directory = if model.selected_path == "" {
    model.current_directory
  } else {
    desk_context_directory(model)
  }
  let mooncode_listing_issued = mode == MoonCode &&
    (match model.moonclaw_daemon {
      Some(daemon) => daemon.running
      None => false
    })
  let base_cmd = if mode == PackHome {
    sync_shell_batch(
      mode,
      activity,
      @rabbita.batch([fetch_pack_apps_cmd(dispatch)]),
    )
  } else if mode == Desk && model.selected_workspace_id != "" {
    sync_shell_batch(
      mode,
      activity,
      @rabbita.batch([
        fetch_entries_cmd(dispatch, model.selected_workspace_id, desk_directory),
        fetch_preview_cmd(
          dispatch,
          model.selected_workspace_id,
          model.selected_path,
        ),
        fetch_desk_trash_cmd(dispatch, model.selected_workspace_id),
      ]),
    )
  } else if mode == MoonCode {
    sync_shell_batch(
      mode,
      activity,
      @rabbita.batch([
        match model.moonclaw_daemon {
          Some(daemon) if daemon.running =>
            fetch_mooncode_sessions_cmd(dispatch, "")
          _ => @rabbita.none
        },
        fetch_git_repository_projection_cmd(
          dispatch,
          mooncode_git_workspace_id(model),
          model.git_projection_generation + 1,
        ),
      ]),
    )
  } else if mode == RequestsWorkspace {
    sync_shell_batch(
      mode,
      activity,
      activity_refresh_cmds(dispatch, Town, model),
    )
  } else if mode == RunsWorkspace {
    sync_shell_batch(
      mode,
      activity,
      if model.selected_workspace_id == "" {
        @rabbita.none
      } else {
        @rabbita.batch([
          fetch_runs_cmd(dispatch, model.selected_workspace_id),
          fetch_moonclaw_progress_cmd(dispatch, model.selected_workspace_id),
          fetch_events_cmd(dispatch, model.selected_workspace_id),
        ])
      },
    )
  } else if mode == ReviewWorkspace || mode == PublishWorkspace {
    sync_shell_batch(
      mode,
      activity,
      if model.selected_workspace_id == "" {
        @rabbita.none
      } else {
        fetch_review_items_cmd(dispatch, model.selected_workspace_id)
      },
    )
  } else if mode == MoonFlow {
    sync_shell_batch(
      mode,
      activity,
      @rabbita.batch([
        fetch_moonflow_capability_cmd(dispatch),
        fetch_moonflow_runs_cmd(dispatch),
        if model.selected_workspace_id == "" {
          @rabbita.none
        } else {
          fetch_moonflow_composition_cmd(dispatch, model.selected_workspace_id)
        },
      ]),
    )
  } else {
    sync_shell_cmd(mode, activity)
  }
  let mode_changed = mode != model.workspace_mode
  let next = {
    ..clear_if_switching_out_of_markdown_editor(model, mode),
    workspace_mode: mode,
    work_return: if mode_changed {
      Some(work_location(model))
    } else {
      model.work_return
    },
    git_projection_workspace_id: if mode == MoonCode {
      mooncode_git_workspace_id(model)
    } else {
      model.git_projection_workspace_id
    },
    git_projection_generation: if mode == MoonCode {
      model.git_projection_generation + 1
    } else {
      model.git_projection_generation
    },
    git_projection_loading: if mode == MoonCode &&
      mooncode_git_workspace_id(model) != "" {
      true
    } else {
      model.git_projection_loading
    },
    activity,
    command_open: false,
    command_query: "",
    current_directory: if mode == Desk {
      desk_directory
    } else {
      model.current_directory
    },
    desk_location_input: if mode == Desk {
      desk_directory
    } else {
      model.desk_location_input
    },
    desk_filter_query: model.desk_filter_query,
    entries: if mode == Desk {
      desk_entries_rows_while_loading(
        model,
        model.selected_workspace_id,
        desk_directory,
      )
    } else {
      model.entries
    },
    desk_entries_state: if mode == Desk {
      if model.selected_workspace_id == "" {
        Some(FirstUseEmpty)
      } else {
        Some(Loading)
      }
    } else {
      model.desk_entries_state
    },
    desk_entries_error: if mode == Desk {
      ""
    } else {
      model.desk_entries_error
    },
    preview: if mode == Desk {
      None
    } else {
      model.preview
    },
    preview_status: if mode == Desk && model.selected_workspace_id != "" {
      "loading desk context"
    } else {
      model.preview_status
    },
    mooncode_sessions_state: if mooncode_listing_issued {
      Some(Loading)
    } else {
      model.mooncode_sessions_state
    },
    mooncode_sessions_error: if mooncode_listing_issued {
      ""
    } else {
      model.mooncode_sessions_error
    },
    mooncode_prompt: model.mooncode_prompt,
    mooncode_new_chat_active: if mode == MoonCode {
      false
    } else {
      model.mooncode_new_chat_active
    },
    mooncode_watch_generation: if mode_changed {
      model.mooncode_watch_generation + 1
    } else {
      model.mooncode_watch_generation
    },
    mooncode_watch_cursor: if mode_changed {
      @mooncode_core.mooncode_watch_origin_cursor()
    } else {
      model.mooncode_watch_cursor
    },
    mooncode_watch_status: if mode == MoonCode &&
      model.selected_mooncode_session_id != "" {
      "connecting"
    } else if mode == MoonCode {
      "idle"
    } else {
      "paused"
    },
    mooncode_watch_failure_count: if mode_changed {
      0
    } else {
      model.mooncode_watch_failure_count
    },
    mooncode_composer_status: if mode == MoonCode &&
      moonclaw_capability_state(model.moonclaw_daemon) is DetectedRunning &&
      mooncode_capability_available(model.mooncode_capability) &&
      !model.mooncode_models.is_empty() {
      "MoonCode workspace ready"
    } else if mode == MoonCode {
      ""
    } else {
      model.mooncode_composer_status
    },
    requests_state: if mode == RequestsWorkspace &&
      model.selected_workspace_id != "" {
      Some(Loading)
    } else {
      model.requests_state
    },
    requests_error: if mode == RequestsWorkspace {
      ""
    } else {
      model.requests_error
    },
    runs_state: if mode == RunsWorkspace && model.selected_workspace_id != "" {
      Some(Loading)
    } else {
      model.runs_state
    },
    runs_error: if mode == RunsWorkspace {
      ""
    } else {
      model.runs_error
    },
    moonflow_runs_state: if mode == MoonFlow {
      if model.selected_workspace_id == "" {
        Some(FirstUseEmpty)
      } else {
        Some(Loading)
      }
    } else {
      model.moonflow_runs_state
    },
    moonflow_runs_error: if mode == MoonFlow {
      None
    } else {
      model.moonflow_runs_error
    },
    moonflow_composition_status: if mode == MoonFlow &&
      model.selected_workspace_id != "" {
      "Loading composition…"
    } else {
      model.moonflow_composition_status
    },
    moonflow_composition_load_failed: if mode == MoonFlow &&
      model.selected_workspace_id != "" {
      false
    } else {
      model.moonflow_composition_load_failed
    },
    moonflow_operator_action_status: if mode == MoonFlow &&
      model.selected_workspace_id != "" {
      "Loading operator actions…"
    } else {
      model.moonflow_operator_action_status
    },
    review_state: if mode == ReviewWorkspace &&
      model.selected_workspace_id != "" {
      Some(Loading)
    } else {
      model.review_state
    },
    publish_state: if mode == PublishWorkspace &&
      model.selected_workspace_id != "" {
      Some(Loading)
    } else {
      model.publish_state
    },
    publish_error: if mode == PublishWorkspace {
      ""
    } else {
      model.publish_error
    },
  }
  let transport_cmd = if !mode_changed {
    @rabbita.none
  } else if mode == MoonCode && next.selected_mooncode_session_id != "" {
    mooncode_watch_cmd(dispatch, next)
  } else if model.workspace_mode == MoonCode {
    stop_mooncode_watch_cmd(model.mooncode_transcript_cache)
  } else {
    @rabbita.none
  }
  let (wiki_viewer_cmd, office_editor) = if mode == MoonWiki {
    open_office_path_transition(
      dispatch,
      next.office_editor,
      next.selected_path,
    )
  } else {
    (@rabbita.none, next.office_editor)
  }
  (
    @rabbita.batch([base_cmd, transport_cmd, wiki_viewer_cmd]),
    { ..next, office_editor, },
  )
}

///|
fn desk_context_directory(model : Model) -> String {
  if model.selected_path == "" {
    ""
  } else {
    match find_entry(model, model.selected_path) {
      Some(entry) if entry.kind is Directory => model.selected_path
      _ => parent_path(model.selected_path)
    }
  }
}

///|
fn select_path_action(
  dispatch : Dispatch[Msg],
  model : Model,
  path : String,
) -> (@rabbita.Cmd, Model) {
  let is_directory = match find_entry(model, path) {
    Some(entry) => entry.kind is Directory
    None => false
  }
  let base_cmd = if is_directory {
    @rabbita.batch([
      fetch_entries_cmd(dispatch, model.selected_workspace_id, path),
      fetch_preview_cmd(dispatch, model.selected_workspace_id, path),
    ])
  } else {
    fetch_preview_cmd(dispatch, model.selected_workspace_id, path)
  }
  (
    sync_workspace_context_batch(model.selected_workspace_id, path, base_cmd),
    {
      ..clear_if_path_leaves_markdown_editor(model, path),
      selected_path: path,
      desk_selected_paths: if path == "" {
        []
      } else {
        [path]
      },
      desk_selection_anchor: path,
      desk_rename_editing_path: "",
      desk_rename_name: if path == "" {
        ""
      } else {
        @desk.display_name(path)
      },
      desk_move_target_directory: if path == "" {
        ""
      } else {
        parent_path(path)
      },
      primary_preview_path: remember_primary_preview_path(model, path),
      current_directory: if is_directory {
        path
      } else {
        model.current_directory
      },
      entries: if is_directory {
        desk_entries_rows_while_loading(
          model,
          model.selected_workspace_id,
          path,
        )
      } else {
        model.entries
      },
      desk_entries_state: if is_directory {
        if model.selected_workspace_id == "" {
          Some(FirstUseEmpty)
        } else {
          Some(Loading)
        }
      } else {
        model.desk_entries_state
      },
      desk_entries_error: if is_directory {
        ""
      } else {
        model.desk_entries_error
      },
      desk_location_input: if is_directory {
        path
      } else {
        model.desk_location_input
      },
      preview: None,
      preview_status: "loading preview",
      editing_inbox_path: if is_inbox_path(path) {
        path
      } else {
        model.editing_inbox_path
      },
    },
  )
}

///|
fn clear_if_path_leaves_markdown_editor(model : Model, path : String) -> Model {
  if model.markdown_editor_path == "" || model.markdown_editor_path == path {
    model
  } else {
    clear_markdown_editor(model)
  }
}

///|
fn clear_if_switching_out_of_markdown_editor(
  model : Model,
  mode : WorkspaceMode,
) -> Model {
  if mode is MoonWiki {
    model
  } else {
    clear_markdown_editor(model)
  }
}
