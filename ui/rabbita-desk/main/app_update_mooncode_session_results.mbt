///|
fn moonclaw_model_readiness_allows_sessions(ready : Bool?) -> Bool {
  ready is Some(true)
}

///|
fn moonclaw_models_result_allows_sessions(
  result : MoonClawModelsResult,
) -> Bool {
  result.ok && !mooncode_available_model_names(result).is_empty()
}

///|
fn update_mooncode_session_results(
  dispatch : Dispatch[Msg],
  msg : Msg,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  match msg {
    LoadedMoonCodeCapability(capability) =>
      (@rabbita.none, { ..model, mooncode_capability: capability, })
    ManagedMoonClaw(Ok(status)) => {
      let failed = status.ok is Some(false) ||
        (
          status.ok is None &&
          model.moonclaw_operation != "" &&
          !status.running &&
          !(moonclaw_model_ready(Some(status)) is Some(false))
        )
      (
        fetch_moonclaw_daemon_cmd(dispatch),
        {
          ..model,
          moonclaw_daemon: Some(status),
          moonclaw_installing: false,
          moonclaw_operation: "",
          moonclaw_operation_status: status.status.unwrap_or(
            if failed {
              "operation_failed"
            } else {
              ""
            },
          ),
          moonclaw_operation_failed: failed,
          moonclaw_install_feedback: if model.moonclaw_operation != "" ||
            model.moonclaw_installing {
            status.message
          } else {
            model.moonclaw_install_feedback
          },
          mooncode_composer_status: status.message,
        },
      )
    }
    ManagedMoonClaw(Err(error)) =>
      (
        @rabbita.none,
        {
          ..model,
          moonclaw_installing: false,
          moonclaw_operation: "",
          moonclaw_operation_status: "request_failed",
          moonclaw_operation_failed: true,
          moonclaw_install_feedback: error,
          mooncode_composer_status: error,
        },
      )
    LoadedMoonClawDaemon(Ok(status)) => {
      let ready = moonclaw_model_ready(Some(status))
      let was_running = match model.moonclaw_daemon {
        Some(prev) => prev.running
        None => false
      }
      let commands : Array[@rabbita.Cmd] = []
      let mut next_probes = model.moonclaw_startup_probes
      if status.running {
        if !was_running || model.mooncode_models.is_empty() {
          commands.push(fetch_moonclaw_models_cmd(dispatch))
          commands.push(fetch_moonclaw_auth_cmd(dispatch))
          commands.push(fetch_mooncode_capability_cmd(dispatch))
          if (model.workspace_mode == MoonCode || model.workspace_mode == Desk) &&
            model.selected_workspace_id != "" &&
            model.mooncode_sessions.is_empty() {
            commands.push(
              fetch_mooncode_sessions_cmd(dispatch, model.selected_workspace_id),
            )
          }
        }
        if moonclaw_model_readiness_allows_sessions(ready) {
          next_probes = 0
        } else if ready is None && model.moonclaw_startup_probes < 6 {
          next_probes = model.moonclaw_startup_probes + 1
          commands.push(
            @rabbita.delay(dispatch(RetryMoonClawStartupProbe), 900),
          )
        }
      } else {
        if model.workspace_mode == MoonCode &&
          model.selected_workspace_id != "" &&
          model.mooncode_sessions.is_empty() &&
          model.moonclaw_startup_probes == 0 {
          commands.push(
            fetch_mooncode_sessions_cmd(dispatch, model.selected_workspace_id),
          )
        }
        if status.status != Some("daemon_info_missing") &&
          model.moonclaw_startup_probes < 6 &&
          model.moonclaw_operation == "" &&
          !model.moonclaw_installing {
          next_probes = model.moonclaw_startup_probes + 1
          commands.push(
            @rabbita.delay(dispatch(RetryMoonClawStartupProbe), 900),
          )
        }
      }
      (
        @rabbita.batch(commands),
        {
          ..model,
          moonclaw_daemon: Some(status),
          moonclaw_startup_probes: next_probes,
          mooncode_composer_status: if status.running {
            if mooncode_new_session_draft_active(model) {
              model.mooncode_composer_status
            } else {
              "MoonClaw daemon running on \{status.port}"
            }
          } else if mooncode_new_session_draft_active(model) {
            model.mooncode_composer_status
          } else {
            status.message
          },
        },
      )
    }
    LoadedMoonClawDaemon(Err(error)) => {
      let retry_cmd = if model.moonclaw_startup_probes < 6 {
        @rabbita.delay(dispatch(RetryMoonClawStartupProbe), 900)
      } else {
        @rabbita.none
      }
      let next_probes = if model.moonclaw_startup_probes < 6 {
        model.moonclaw_startup_probes + 1
      } else {
        model.moonclaw_startup_probes
      }
      (
        retry_cmd,
        {
          ..model,
          moonclaw_startup_probes: next_probes,
          mooncode_composer_status: mooncode_background_status_unless_draft(
            model, error,
          ),
        },
      )
    }
    LoadedMoonClawModels(Ok(result)) => {
      let ready = moonclaw_models_result_allows_sessions(result)
      let daemon = if ready {
        { ..result.daemon, model_ready: Some(true), }
      } else {
        result.daemon
      }
      (
        if ready &&
          model.workspace_mode == MoonCode &&
          model.mooncode_sessions.is_empty() {
          fetch_mooncode_sessions_cmd(dispatch, "")
        } else {
          @rabbita.none
        },
        {
          ..model,
          moonclaw_daemon: Some(daemon),
          mooncode_model: mooncode_reconcile_runtime_model(
            model.mooncode_model,
            result,
          ),
          mooncode_models: mooncode_available_model_names(result),
          mooncode_image_models: mooncode_available_image_model_names(result),
          mooncode_composer_status: if mooncode_new_session_draft_active(model) {
            model.mooncode_composer_status
          } else if result.ok {
            "\{result.models.length()} model(s) available"
          } else {
            result.daemon.message
          },
        },
      )
    }
    LoadedMoonClawModels(Err(error)) =>
      (
        @rabbita.none,
        {
          ..model,
          mooncode_composer_status: mooncode_background_status_unless_draft(
            model, error,
          ),
        },
      )
    LoadedMoonClawAuth(Ok(status)) => {
      let authentication_required = status.status
        is Some("authentication_required")
      let failed = status.ok is Some(false) && !authentication_required
      let checked = model.moonclaw_auth_pending == "check"
      let setup_ready = status.model_ready is Some(true) ||
        moonclaw_auth_has_connected_provider(Some(status))
      (
        @rabbita.none,
        {
          ..model,
          moonclaw_auth: Some(status),
          moonclaw_codex_auth_flow: if moonclaw_provider_is_connected(
              status.codex,
            ) {
            None
          } else {
            model.moonclaw_codex_auth_flow
          },
          moonclaw_copilot_auth_flow: if moonclaw_provider_is_connected(
              status.copilot,
            ) {
            None
          } else {
            model.moonclaw_copilot_auth_flow
          },
          moonclaw_auth_pending: "",
          moonclaw_auth_status: status.status.unwrap_or(""),
          moonclaw_auth_feedback: if failed {
            status.message.unwrap_or("Could not check Code assistance setup")
          } else if checked && setup_ready {
            "Setup found. Code assistance is checking available models."
          } else if checked {
            "Sign-in is not complete yet. Finish setup, then check again."
          } else if authentication_required && !model.moonclaw_setup_started {
            ""
          } else {
            status.message.unwrap_or("")
          },
          moonclaw_auth_failed: failed,
          moonclaw_setup_started: model.moonclaw_setup_started ||
          moonclaw_auth_has_connected_provider(Some(status)),
        },
      )
    }
    LoadedMoonClawAuth(Err(error)) =>
      (
        @rabbita.none,
        {
          ..model,
          moonclaw_auth_pending: "",
          moonclaw_auth_status: "auth_status_request_failed",
          moonclaw_auth_feedback: error,
          moonclaw_auth_failed: true,
        },
      )
    StartedMoonClawCodexAuth(Ok(flow)) => {
      let failed = flow.ok is Some(false)
      let started = flow.auth_url is Some(_)
      (
        @rabbita.none,
        {
          ..model,
          moonclaw_codex_auth_flow: if started {
            Some(flow)
          } else {
            model.moonclaw_codex_auth_flow
          },
          moonclaw_copilot_auth_flow: if started {
            None
          } else {
            model.moonclaw_copilot_auth_flow
          },
          moonclaw_auth_pending: "",
          moonclaw_auth_status: flow.status.unwrap_or(""),
          moonclaw_auth_feedback: if failed {
            flow.message.unwrap_or("Could not start Codex setup")
          } else {
            flow.message.unwrap_or(
              "Open the Codex sign-in page, then return here to check setup.",
            )
          },
          moonclaw_auth_failed: failed,
        },
      )
    }
    StartedMoonClawCodexAuth(Err(error)) =>
      (
        @rabbita.none,
        {
          ..model,
          moonclaw_auth_pending: "",
          moonclaw_auth_status: "request_failed",
          moonclaw_auth_feedback: error,
          moonclaw_auth_failed: true,
        },
      )
    StartedMoonClawCopilotAuth(Ok(flow)) => {
      let failed = flow.ok is Some(false)
      let started = flow.user_code is Some(_) &&
        flow.verification_uri is Some(_)
      (
        @rabbita.none,
        {
          ..model,
          moonclaw_copilot_auth_flow: if started {
            Some(flow)
          } else {
            model.moonclaw_copilot_auth_flow
          },
          moonclaw_codex_auth_flow: if started {
            None
          } else {
            model.moonclaw_codex_auth_flow
          },
          moonclaw_auth_pending: "",
          moonclaw_auth_status: flow.status.unwrap_or(""),
          moonclaw_auth_feedback: if failed {
            flow.message.unwrap_or("Could not start GitHub Copilot setup")
          } else {
            flow.message.unwrap_or(
              "Enter the device code on GitHub, then return here to check setup.",
            )
          },
          moonclaw_auth_failed: failed,
        },
      )
    }
    StartedMoonClawCopilotAuth(Err(error)) =>
      (
        @rabbita.none,
        {
          ..model,
          moonclaw_auth_pending: "",
          moonclaw_auth_status: "request_failed",
          moonclaw_auth_feedback: error,
          moonclaw_auth_failed: true,
        },
      )
    SavedMoonClawOpenRouterKey(Ok(result)) =>
      (
        if result.ok {
          @rabbita.batch([
            fetch_moonclaw_auth_cmd(dispatch),
            fetch_moonclaw_daemon_cmd(dispatch),
          ])
        } else {
          @rabbita.none
        },
        {
          ..model,
          moonclaw_openrouter_key: if result.ok {
            ""
          } else {
            model.moonclaw_openrouter_key
          },
          moonclaw_auth_pending: "",
          moonclaw_auth_status: result.status,
          moonclaw_auth_feedback: result.message,
          moonclaw_auth_failed: !result.ok,
          moonclaw_setup_started: model.moonclaw_setup_started || result.ok,
        },
      )
    SavedMoonClawOpenRouterKey(Err(error)) =>
      (
        @rabbita.none,
        {
          ..model,
          moonclaw_auth_pending: "",
          moonclaw_auth_status: "request_failed",
          moonclaw_auth_feedback: error,
          moonclaw_auth_failed: true,
        },
      )
    LoadedBookSessions(workspace, Ok(rows)) => {
      // Only supplement the sidebar. Keep hydrated chats and the selected task intact.
      if workspace != model.selected_workspace_id {
        return (@rabbita.none, model)
      }
      let known : Map[String, Bool] = Map([])
      for session in model.mooncode_sessions {
        known[session.id] = true
      }
      let fresh = rows.filter(row => {
        row.workspace_id == workspace && !known.contains(row.id)
      })
      if fresh.is_empty() {
        return (@rabbita.none, model)
      }
      (
        @rabbita.none,
        {
          ..model,
          mooncode_sessions: model.mooncode_sessions + fresh,
          mooncode_sessions_state: None,
          mooncode_sessions_error: "",
        },
      )
    }
    LoadedBookSessions(_, Err(_)) => (@rabbita.none, model)
    LoadedMoonCodeSessions(Ok(mooncode_sessions)) => {
      let mooncode_sessions = mooncode_preserve_selected_inflight_session(
        model, mooncode_sessions,
      )
      let optimistic_rows = mooncode_drop_acknowledged_optimistic_rows_for_sessions(
        model.mooncode_optimistic_rows,
        mooncode_sessions,
      )
      let session_model = {
        ..model,
        mooncode_sessions,
        mooncode_optimistic_rows: optimistic_rows,
        mooncode_sessions_state: if mooncode_sessions.length() == 0 {
          Some(LegitimateZero)
        } else {
          None
        },
        mooncode_sessions_error: "",
      }
      let draft_active = mooncode_new_session_draft_active(session_model)
      match
        mooncode_find_acknowledged_draft_session(
          session_model, mooncode_sessions,
        ) {
        Some(session) =>
          return mooncode_after_session_listing_result(
            dispatch,
            mooncode_session_mutation_succeeded(
              dispatch, session_model, session, "MoonCode session started",
            ),
          )
        None => ()
      }
      // A selected identity remains authoritative even before its first row
      // arrives. An absent listing row is not permission to open another chat.
      let selected = if model.selected_mooncode_session_id != "" {
        model.selected_mooncode_session_id
      } else if draft_active ||
        !model.mooncode_auto_select_session ||
        (
          model.mooncode_sessions.length() > 0 &&
          !requested_workspace_active(model)
        ) {
        ""
      } else {
        first_mooncode_session_id(
          mooncode_sessions,
          model.selected_workspace_id,
        )
      }
      let selected_workspace_id = if selected == "" ||
        requested_workspace_active(model) {
        model.selected_workspace_id
      } else {
        mooncode_workspace_id_for_selected_session(session_model, selected)
      }
      let selection_changed = selected != model.selected_mooncode_session_id
      let next = {
        ..model,
        mooncode_sessions,
        mooncode_optimistic_rows: optimistic_rows,
        mooncode_sessions_state: if mooncode_sessions.length() == 0 {
          Some(LegitimateZero)
        } else {
          None
        },
        mooncode_sessions_error: "",
        selected_workspace_id,
        selected_mooncode_session_id: selected,
        mooncode_auto_select_session: model.mooncode_auto_select_session &&
        selected == "",
        mooncode_new_chat_active: selected == "" && draft_active,
        mooncode_watch_generation: if selection_changed {
          model.mooncode_watch_generation + 1
        } else {
          model.mooncode_watch_generation
        },
        mooncode_watch_cursor: if selection_changed {
          @mooncode_core.mooncode_watch_origin_cursor()
        } else {
          model.mooncode_watch_cursor
        },
        mooncode_watch_status: if selection_changed {
          if selected == "" {
            "idle"
          } else {
            "connecting"
          }
        } else {
          model.mooncode_watch_status
        },
        mooncode_watch_failure_count: if selection_changed {
          0
        } else {
          model.mooncode_watch_failure_count
        },
        mooncode_composer_status: if draft_active {
          model.mooncode_composer_status
        } else {
          "\{mooncode_sessions.length()} MoonCode session(s)"
        },
      }
      mooncode_after_session_listing_result(
        dispatch,
        (mooncode_listing_watch_cmd(dispatch, model, next), next),
      )
    }
    LoadedMoonCodeSessions(Err(error)) =>
      mooncode_after_session_listing_result(
        dispatch,
        (
          @rabbita.none,
          {
            ..model,
            mooncode_sessions_state: if model.mooncode_sessions.length() == 0 {
              Some(RecoverableError)
            } else {
              Some(Stale)
            },
            mooncode_sessions_error: error,
            mooncode_composer_status: mooncode_background_status_unless_draft(
              model, error,
            ),
          },
        ),
      )
    LoadedMoonCodeSelectedSession(session_id, Ok(session)) =>
      if model.selected_mooncode_session_id != session_id ||
        session.id != session_id {
        (@rabbita.none, model)
      } else {
        let next = {
          ..model,
          mooncode_sessions: mooncode_upsert_session_if_revision_changed(
            model.mooncode_sessions,
            session,
          ),
          mooncode_selected_session_loading: false,
          mooncode_sessions_error: "",
        }
        let workspace_id = if requested_workspace_active(model) {
          model.selected_workspace_id
        } else {
          mooncode_workspace_id_for_selected_session(next, session_id)
        }
        let next = { ..next, selected_workspace_id: workspace_id, }
        (
          @rabbita.batch([
            mooncode_listing_watch_cmd(dispatch, model, next),
            if workspace_id != model.selected_workspace_id {
              fetch_git_repository_projection_cmd(
                dispatch,
                workspace_id,
                model.git_projection_generation + 1,
              )
            } else {
              @rabbita.none
            },
          ]),
          if workspace_id != model.selected_workspace_id {
            {
              ..next,
              git_projection_workspace_id: workspace_id,
              git_projection_generation: model.git_projection_generation + 1,
              git_projection: None,
              git_projection_loading: workspace_id != "",
            }
          } else {
            next
          },
        )
      }
    LoadedMoonCodeSelectedSession(session_id, Err(error)) =>
      if model.selected_mooncode_session_id != session_id {
        (@rabbita.none, model)
      } else {
        (
          @rabbita.none,
          {
            ..model,
            mooncode_selected_session_loading: false,
            mooncode_sessions_error: error,
            mooncode_composer_status: error,
          },
        )
      }
    LoadedMoonCodeArchivedSessions(Ok(sessions)) =>
      (@rabbita.none, { ..model, mooncode_archived_sessions: sessions, })
    LoadedMoonCodeArchivedSessions(Err(_)) =>
      // Archived history is optional; never surface its listing failure as
      // a blocking error in the session pane.
      (@rabbita.none, { ..model, mooncode_archived_sessions: [], })
    LoadedMoonCodeWatch(generation, session_id, result) =>
      if !mooncode_watch_is_current(model, generation, session_id) {
        (@rabbita.none, model)
      } else {
        mooncode_watch_succeeded(dispatch, model, result)
      }
    CreatedMoonCodeSession(source, Ok(session)) =>
      mooncode_session_mutation_succeeded(
        dispatch,
        model,
        session,
        "MoonCode session started",
        source~,
      )
    CreatedMoonCodeSession(source, Err(error)) => {
      let rows = mooncode_fail_pending_optimistic_rows_for_session(
        model.mooncode_optimistic_rows,
        source,
        "MoonCode could not start this chat: \{error}",
      )
      if source != mooncode_draft_session_id(model) ||
        model.selected_mooncode_session_id != "" {
        return (@rabbita.none, { ..model, mooncode_optimistic_rows: rows, })
      }
      (
        @rabbita.none,
        {
          ..model,
          mooncode_task_intent_submit_pending: false,
          mooncode_image_submit_pending: false,
          mooncode_prompt: if model.mooncode_image_submit_pending &&
            model.mooncode_image_submit_revision ==
            model.mooncode_draft_revision &&
            model.mooncode_prompt == "" {
            model.mooncode_image_submit_prompt
          } else {
            model.mooncode_prompt
          },
          mooncode_optimistic_rows: rows,
          mooncode_composer_status: error,
        },
      )
    }
    CompletedMoonCodeCommand(source, submitted, Ok(session)) => {
      guard source == session.id else { return (@rabbita.none, model) }
      // Even a successful cancel or approval has no claim on a draft.
      // A background receipt updates only the session it belongs to.
      if submitted is None ||
        model.selected_mooncode_session_id != source ||
        model.workspace_mode != MoonCode {
        let next = {
          ..model,
          mooncode_sessions: mooncode_upsert_session_if_revision_changed(
            model.mooncode_sessions,
            session,
          ),
          mooncode_optimistic_rows: mooncode_drop_acknowledged_optimistic_rows(
            model.mooncode_optimistic_rows,
            session,
          ),
          mooncode_composer_status: if model.selected_mooncode_session_id ==
            source &&
            submitted is None {
            ""
          } else {
            model.mooncode_composer_status
          },
        }
        if model.selected_mooncode_session_id == source && submitted is Some(_) {
          return (@rabbita.none, mooncode_finish_submission(next))
        }
        return (@rabbita.none, next)
      }
      mooncode_session_mutation_succeeded(
        dispatch,
        model,
        session,
        "MoonCode message sent",
        created=false,
      )
    }
    CompletedMoonCodeCommand(source, submitted, Err(error)) => {
      let selected = model.selected_mooncode_session_id == source
      guard submitted is Some(turn) else {
        return (
          @rabbita.none,
          if selected {
            { ..model, mooncode_composer_status: error, }
          } else {
            model
          },
        )
      }
      let rows = mooncode_fail_pending_optimistic_rows_for_session(
        model.mooncode_optimistic_rows,
        source,
        "MoonCode could not send this message: \{error}",
        turn~,
      )
      if !selected {
        return (@rabbita.none, { ..model, mooncode_optimistic_rows: rows, })
      }
      (
        @rabbita.none,
        {
          ..model,
          mooncode_task_intent_submit_pending: false,
          mooncode_image_submit_pending: false,
          mooncode_prompt: if model.mooncode_image_submit_pending &&
            model.mooncode_image_submit_revision ==
            model.mooncode_draft_revision &&
            model.mooncode_prompt == "" {
            model.mooncode_image_submit_prompt
          } else {
            model.mooncode_prompt
          },
          mooncode_optimistic_rows: rows,
          mooncode_composer_status: error,
        },
      )
    }
    CompletedMoonCodeGuidance(session_id, message, draft_revision, Ok(session)) => {
      guard model.mooncode_guidance_pending_session_id == session_id else {
        return (@rabbita.none, model)
      }
      let selected = model.selected_mooncode_session_id == session_id
      let clear_draft = selected &&
        model.mooncode_draft_revision == draft_revision &&
        model.mooncode_prompt.trim().to_owned() == message
      (
        @rabbita.batch([
          fetch_mooncode_sessions_cmd(dispatch, ""),
          if clear_draft {
            clear_mooncode_composer_cmd()
          } else {
            @rabbita.none
          },
        ]),
        {
          ..model,
          mooncode_sessions: mooncode_upsert_session_if_revision_changed(
            model.mooncode_sessions,
            session,
          ),
          mooncode_guidance_pending_session_id: "",
          mooncode_guidance_feedback_session_id: session_id,
          mooncode_guidance_feedback: "Guidance accepted. MoonClaw will apply it to the current or next turn.",
          mooncode_next_client_turn_index: model.mooncode_next_client_turn_index +
          1,
          mooncode_prompt: if clear_draft {
            ""
          } else {
            model.mooncode_prompt
          },
        },
      )
    }
    CompletedMoonCodeGuidance(session_id, _, _, Err(error)) => {
      guard model.mooncode_guidance_pending_session_id == session_id else {
        return (@rabbita.none, model)
      }
      (
        @rabbita.none,
        {
          ..model,
          mooncode_guidance_pending_session_id: "",
          mooncode_guidance_feedback_session_id: session_id,
          mooncode_guidance_feedback: "Guidance was not sent. Your draft is still here. \{error}",
        },
      )
    }
    ManagedMoonCodeSession(result) =>
      mooncode_session_management_result(dispatch, model, result)
    _ => (@rabbita.none, model)
  }
}

///|
fn mooncode_after_session_listing_result(
  dispatch : Dispatch[Msg],
  result : (@rabbita.Cmd, Model),
) -> (@rabbita.Cmd, Model) {
  let (cmd, model) = result
  let has_active_session = model.mooncode_sessions.any(s => {
    s.status == "running" || s.status == "queued" || s.queued_count > 0
  })
  let daemon_ready = match model.moonclaw_daemon {
    Some(status) => status.running && !model.mooncode_models.is_empty()
    None => false
  }
  if daemon_ready && !has_active_session {
    return (cmd, model)
  }
  let generation = model.mooncode_metadata_generation + 1
  (
    @rabbita.batch([
      cmd,
      schedule_mooncode_metadata_refresh(dispatch, generation),
    ]),
    { ..model, mooncode_metadata_generation: generation, },
  )
}

///|
fn mooncode_session_from_watch_snapshot(
  existing : MoonCodeSession,
  summary : @mooncode_core.MoonCodeSessionSummary,
  conversation : @mooncode_core.MoonCodeConversation,
) -> MoonCodeSession {
  // A watch snapshot carries the same extensions as a selected session.
  // A projection of only the required fields left edit and test counts
  // stuck at the values from the initial command receipt.
  let incoming = mooncode_local_session_from_summary(
    summary,
    Some(conversation),
  )
  {
    ..incoming,
    canonical_unchanged: Some(false),
    mooncode_runtime_detail: if summary.extensions.contains(
        "mooncode_runtime_detail",
      ) {
      incoming.mooncode_runtime_detail
    } else {
      existing.mooncode_runtime_detail
    },
    mooncode_summary: if summary.extensions.contains("mooncode_summary") {
      incoming.mooncode_summary
    } else {
      existing.mooncode_summary
    },
  }
}

///|
fn mooncode_edit_evidence_count(
  conversation : @mooncode_core.MoonCodeConversation,
) -> Int32 {
  let mut count = 0
  for turn in conversation.turns {
    for item in turn.work.evidence {
      if item.kind == "edit" {
        count += 1
      }
    }
  }
  count
}

///|
fn mooncode_watch_succeeded(
  dispatch : Dispatch[Msg],
  model : Model,
  result : @mooncode_core.MoonCodeWatchResult,
) -> (@rabbita.Cmd, Model) {
  let mut sessions = model.mooncode_sessions
  let mut optimistic_rows = model.mooncode_optimistic_rows
  let mut status = "watching"
  let mut retry_after_ms = 0
  let mut refresh_changes = false
  match result {
    Snapshot(cursor~, session=summary, conversation~, terminal~) => {
      let terminal_transition = terminal &&
        model.mooncode_watch_status != "watching-terminal"
      let mut new_edit_evidence = false
      match
        mooncode_find_session(model.mooncode_sessions, summary.id.to_string()) {
        Some(existing) =>
          match existing.mooncode_conversation {
            Some(previous) =>
              new_edit_evidence = mooncode_edit_evidence_count(conversation) >
                mooncode_edit_evidence_count(previous)
            None => ()
          }
        None => ()
      }
      refresh_changes = (terminal_transition || new_edit_evidence) &&
        model.git_diff_path == "" &&
        model.git_review_note.trim() == "" &&
        !model.git_projection_loading &&
        mooncode_git_workspace_id(model) != "" &&
        model.git_projection_workspace_id == mooncode_git_workspace_id(model)
      match
        mooncode_find_session(model.mooncode_sessions, summary.id.to_string()) {
        Some(existing) => {
          let snapshot = mooncode_session_from_watch_snapshot(
            existing, summary, conversation,
          )
          sessions = mooncode_upsert_session_if_revision_changed(
            sessions, snapshot,
          )
          optimistic_rows = mooncode_drop_acknowledged_optimistic_rows(
            optimistic_rows, snapshot,
          )
        }
        None => ()
      }
      status = if terminal { "watching-terminal" } else { "watching-active" }
      ignore(cursor)
    }
    Heartbeat(retry_after_ms=delay, terminal~, ..) => {
      retry_after_ms = delay
      status = if terminal { "watching-terminal" } else { "watching" }
    }
    Duplicate(..) => status = "watching"
    Rollback(received_revision~, ..) =>
      status = "watch rollback \{received_revision}"
    Disconnected(reason~, ..) | Malformed(reason~, ..) =>
      return mooncode_watch_failed(
        dispatch,
        model,
        model.mooncode_watch_generation,
        model.selected_mooncode_session_id,
        reason,
      )
  }
  let next = {
    ..model,
    mooncode_sessions: sessions,
    mooncode_optimistic_rows: optimistic_rows,
    mooncode_watch_cursor: result.cursor(),
    mooncode_watch_status: status,
    mooncode_watch_failure_count: 0,
  }
  let cmd = if retry_after_ms > 0 {
    schedule_mooncode_watch_resume(
      dispatch,
      next.mooncode_watch_generation,
      next.selected_mooncode_session_id,
      retry_after_ms,
    )
  } else {
    mooncode_watch_cmd(dispatch, next)
  }
  (
    if refresh_changes {
      @rabbita.batch([
        cmd,
        @rabbita.delay(
          dispatch(
            RefreshGitRepositoryProjection(mooncode_git_workspace_id(next)),
          ),
          0,
        ),
      ])
    } else {
      cmd
    },
    next,
  )
}

///|
fn mooncode_watch_failed(
  dispatch : Dispatch[Msg],
  model : Model,
  generation : Int32,
  session_id : String,
  error : String,
) -> (@rabbita.Cmd, Model) {
  if error == "MoonCode watch replaced" {
    return (@rabbita.none, model)
  }
  let failure_count = model.mooncode_watch_failure_count + 1
  (
    schedule_mooncode_watch_resume(
      dispatch,
      generation,
      session_id,
      mooncode_watch_retry_delay_ms(failure_count),
    ),
    {
      ..model,
      mooncode_watch_status: "reconnecting",
      mooncode_watch_failure_count: failure_count,
      mooncode_composer_status: "Reconnecting to MoonCode",
    },
  )
}

///|
fn mooncode_watch_retry_delay_ms(failure_count : Int32) -> Int32 {
  if failure_count <= 1 {
    500
  } else if failure_count == 2 {
    1000
  } else if failure_count == 3 {
    2000
  } else if failure_count == 4 {
    4000
  } else {
    8000
  }
}

///|
fn mooncode_listing_watch_cmd(
  dispatch : Dispatch[Msg],
  previous : Model,
  next : Model,
) -> @rabbita.Cmd {
  if next.selected_mooncode_session_id == "" ||
    selected_mooncode_session(next) is None {
    if previous.selected_mooncode_session_id != "" {
      stop_mooncode_watch_cmd(previous.mooncode_transcript_cache)
    } else {
      @rabbita.none
    }
  } else if next.selected_mooncode_session_id !=
    previous.selected_mooncode_session_id ||
    previous.mooncode_watch_status == "idle" {
    mooncode_watch_cmd(dispatch, next)
  } else {
    @rabbita.none
  }
}

///|
fn mooncode_reconcile_runtime_model(
  current : String,
  result : MoonClawModelsResult,
) -> String {
  let current = current.trim().to_owned()
  let names = mooncode_available_model_names(result)
  if current != "" && names.contains(current) {
    current
  } else if names.length() > 0 {
    names[0]
  } else {
    ""
  }
}

///|
fn mooncode_finish_submission(model : Model) -> Model {
  {
    ..model,
    mooncode_images: if model.mooncode_image_submit_pending &&
      model.mooncode_image_submit_revision == model.mooncode_draft_revision {
      []
    } else {
      model.mooncode_images
    },
    mooncode_task_intent: if model.mooncode_task_intent_submit_pending &&
      model.mooncode_image_submit_revision == model.mooncode_draft_revision {
      "auto"
    } else {
      model.mooncode_task_intent
    },
    mooncode_task_intent_submit_pending: false,
    mooncode_image_submit_pending: false,
    mooncode_image_submit_prompt: "",
  }
}

///|
fn mooncode_session_mutation_succeeded(
  dispatch : Dispatch[Msg],
  model : Model,
  session : MoonCodeSession,
  status : String,
  created~ : Bool = true,
  source~ : String = mooncode_draft_session_id(model),
) -> (@rabbita.Cmd, Model) {
  let rows = if created {
    mooncode_reassign_optimistic_session(
      model.mooncode_optimistic_rows,
      source,
      session.id,
    )
  } else {
    model.mooncode_optimistic_rows
  }
  let optimistic_rows = mooncode_drop_acknowledged_optimistic_rows(
    rows, session,
  )
  let selection_changed = model.selected_mooncode_session_id != session.id
  // Listing adoption and the POST receipt can arrive in either order.
  // A new session must never navigate away from a later user selection.
  let same_draft = source == mooncode_draft_session_id(model) &&
    model.selected_mooncode_session_id == ""
  if created && (!same_draft || model.workspace_mode != MoonCode) {
    let background = if same_draft {
      {
        ..mooncode_finish_submission(model),
        mooncode_new_chat_active: false,
        selected_mooncode_session_id: session.id,
        mooncode_watch_cursor: @mooncode_core.mooncode_watch_origin_cursor(),
        mooncode_watch_status: "idle",
        mooncode_composer_status: "",
      }
    } else {
      model
    }
    return (
      @rabbita.none,
      {
        ..background,
        mooncode_sessions: mooncode_upsert_session_if_revision_changed(
          model.mooncode_sessions,
          session,
        ),
        mooncode_optimistic_rows: optimistic_rows,
      },
    )
  }
  let start_watch = selection_changed ||
    model.workspace_mode != MoonCode ||
    model.mooncode_watch_status == "idle"
  let next = {
    ..mooncode_finish_submission(model),
    workspace_mode: MoonCode,
    mooncode_sessions: mooncode_upsert_session_at_top(
      model.mooncode_sessions,
      session,
    ),
    selected_mooncode_session_id: session.id,
    mooncode_new_chat_active: false,
    mooncode_prompt: if created &&
      selection_changed &&
      !model.mooncode_task_intent_submit_pending {
      ""
    } else {
      model.mooncode_prompt
    },
    mooncode_optimistic_rows: optimistic_rows,
    mooncode_watch_generation: if start_watch {
      model.mooncode_watch_generation + 1
    } else {
      model.mooncode_watch_generation
    },
    mooncode_watch_cursor: if selection_changed {
      @mooncode_core.mooncode_watch_origin_cursor()
    } else {
      model.mooncode_watch_cursor
    },
    mooncode_watch_status: if start_watch {
      "connecting"
    } else {
      model.mooncode_watch_status
    },
    mooncode_watch_failure_count: if start_watch {
      0
    } else {
      model.mooncode_watch_failure_count
    },
    mooncode_composer_status: status,
  }
  (
    mooncode_after_session_mutation_cmd(dispatch, next, session.id, start_watch),
    next,
  )
}

///|
fn mooncode_upsert_session(
  sessions : Array[MoonCodeSession],
  session : MoonCodeSession,
) -> Array[MoonCodeSession] {
  let next : Array[MoonCodeSession] = []
  let mut inserted = false
  for existing in sessions {
    if existing.id == session.id {
      next.push(mooncode_session_with_stable_identity(existing, session))
      inserted = true
    } else {
      next.push(existing)
    }
  }
  if !inserted {
    let with_session : Array[MoonCodeSession] = [session]
    for existing in next {
      with_session.push(existing)
    }
    with_session
  } else {
    next
  }
}

///|
fn mooncode_session_with_stable_identity(
  existing : MoonCodeSession,
  incoming : MoonCodeSession,
) -> MoonCodeSession {
  {
    ..incoming,
    workspace_id: if existing.workspace_id == "" {
      incoming.workspace_id
    } else {
      existing.workspace_id
    },
    workspace_name: if existing.workspace_name == "" {
      incoming.workspace_name
    } else {
      existing.workspace_name
    },
    cwd: if existing.cwd == "" {
      incoming.cwd
    } else {
      existing.cwd
    },
  }
}

///|
fn mooncode_upsert_session_if_revision_changed(
  sessions : Array[MoonCodeSession],
  session : MoonCodeSession,
) -> Array[MoonCodeSession] {
  for existing in sessions {
    if existing.id == session.id &&
      mooncode_session_response_cannot_replace(existing, session) {
      return sessions
    }
  }
  mooncode_upsert_session(sessions, session)
}

///|
fn mooncode_session_response_cannot_replace(
  existing : MoonCodeSession,
  incoming : MoonCodeSession,
) -> Bool {
  if mooncode_session_canonical_unchanged(incoming) {
    return true
  }
  let existing_revision = mooncode_session_conversation_revision(existing)
  existing_revision != "0" &&
  mooncode_decimal_compare(
    mooncode_session_conversation_revision(incoming),
    existing_revision,
  ) <=
  0
}

///|
fn mooncode_decimal_normalize(value : String) -> String {
  let mut index = 0
  while index + 1 < value.length() && value[index] == '0' {
    index += 1
  }
  value[index:].to_owned()
}

///|
fn mooncode_decimal_compare(left : String, right : String) -> Int32 {
  let left = mooncode_decimal_normalize(left)
  let right = mooncode_decimal_normalize(right)
  if left.length() < right.length() {
    -1
  } else if left.length() > right.length() {
    1
  } else {
    left.compare(right)
  }
}

///|
fn mooncode_session_canonical_unchanged(session : MoonCodeSession) -> Bool {
  match session.canonical_unchanged {
    Some(true) => true
    _ => false
  }
}

///|
fn mooncode_session_conversation_revision(session : MoonCodeSession) -> String {
  match session.mooncode_conversation {
    Some(conversation) => conversation.revision
    None => "0"
  }
}

///|
fn mooncode_upsert_session_at_top(
  sessions : Array[MoonCodeSession],
  session : MoonCodeSession,
) -> Array[MoonCodeSession] {
  let stable = match mooncode_find_session(sessions, session.id) {
    Some(existing) =>
      if mooncode_session_response_cannot_replace(existing, session) {
        existing
      } else {
        mooncode_session_with_stable_identity(existing, session)
      }
    None => session
  }
  let next : Array[MoonCodeSession] = [stable]
  for existing in sessions {
    if existing.id != session.id {
      next.push(existing)
    }
  }
  next
}
