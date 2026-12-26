///|
fn update_mooncode_session_actions(
  dispatch : Dispatch[Msg],
  msg : Msg,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  match msg {
    SelectMoonCodeSession(session_id) => {
      if model.git_review_saving {
        return (@rabbita.none, model)
      }
      if model.git_review_note.trim() != "" &&
        session_id != model.selected_mooncode_session_id {
        return (
          @rabbita.none,
          {
            ..model,
            git_review_error: "Save or discard the current review note before changing Code sessions.",
          },
        )
      }
      let next = mooncode_select_session_model(model, session_id)
      let workspace_id = mooncode_workspace_id_for_selected_session(
        model, session_id,
      )
      (
        @rabbita.batch([
          fetch_mooncode_selected_session_cmd(dispatch, session_id),
          fetch_git_repository_projection_cmd(
            dispatch,
            workspace_id,
            model.git_projection_generation + 1,
          ),
          mooncode_selected_session_cmd(dispatch, next),
          sync_mooncode_context_cmd(workspace_id, session_id),
        ]),
        {
          ..next,
          selected_path: "",
          git_projection_workspace_id: workspace_id,
          git_projection_generation: model.git_projection_generation + 1,
          git_projection: None,
          git_review_progress: None,
          git_projection_loading: workspace_id != "",
          git_projection_error: "",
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
        },
      )
    }
    NewMoonCodeSession =>
      if model.git_review_saving {
        (@rabbita.none, model)
      } else if model.git_review_note.trim() != "" {
        (
          @rabbita.none,
          {
            ..model,
            git_review_error: "Save or discard the current review note before starting a new Code session.",
          },
        )
      } else {
        let model = {
          ..model,
          requested_workspace_id: "",
          selected_workspace_id: if requested_workspace_unavailable(model) {
            ""
          } else {
            model.selected_workspace_id
          },
        }
        (
          @rabbita.batch([
            sync_shell_cmd(MoonCode, model.activity),
            sync_mooncode_context_cmd(model.selected_workspace_id, ""),
            fetch_git_repository_projection_cmd(
              dispatch,
              model.selected_workspace_id,
              model.git_projection_generation + 1,
            ),
            clear_mooncode_composer_cmd(),
            stop_mooncode_watch_cmd(),
          ]),
          {
            ..model,
            workspace_mode: MoonCode,
            command_open: false,
            selected_mooncode_session_id: "",
            mooncode_selected_session_loading: false,
            mooncode_auto_select_session: false,
            git_projection_workspace_id: model.selected_workspace_id,
            git_projection_generation: model.git_projection_generation + 1,
            git_projection: None,
            git_review_progress: None,
            git_projection_loading: model.selected_workspace_id != "",
            git_projection_error: "",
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
            mooncode_new_chat_active: true,
            mooncode_prompt: "",
            mooncode_images: [],
            mooncode_image_submit_pending: false,
            mooncode_image_submit_prompt: "",
            mooncode_draft_revision: model.mooncode_draft_revision + 1,
            mooncode_watch_generation: model.mooncode_watch_generation + 1,
            mooncode_watch_cursor: @mooncode_core.mooncode_watch_origin_cursor(),
            mooncode_watch_status: "idle",
            mooncode_watch_failure_count: 0,
            mooncode_task_intent: "auto",
            mooncode_task_intent_submit_pending: false,
            mooncode_composer_status: "new session draft",
          },
        )
      }
    SetMoonCodePrompt(prompt) => {
      // Keep the user-facing composers on the same trigger grammar. The
      // MoonCode surface does not currently expose workspace-file chips, but
      // parsing here prevents its input behavior from drifting from Wiki chat
      // as the shared completion menu evolves.
      ignore(composer_trigger_query(prompt))
      (
        @rabbita.none,
        {
          ..model,
          mooncode_prompt: prompt,
          mooncode_draft_revision: model.mooncode_draft_revision + 1,
          mooncode_new_chat_active: if model.selected_mooncode_session_id == "" {
            true
          } else {
            model.mooncode_new_chat_active
          },
          mooncode_composer_status: "draft",
        },
      )
    }
    PickMoonCodeImages(source) =>
      (pick_mooncode_images_cmd(dispatch, source), model)
    MoonCodeImagesPicked(Ok(images)) => {
      if model.mooncode_image_submit_pending {
        return (@rabbita.none, model)
      }
      let combined = model.mooncode_images.copy()
      for image in images {
        combined.push(image)
      }
      let mut encoded_size = 0
      for image in combined {
        encoded_size += mooncode_transcript_part_string(image, "data_base64").length()
      }
      if combined.length() > 4 || encoded_size > 23 * 1024 * 1024 {
        (
          @rabbita.none,
          {
            ..model,
            mooncode_composer_status: "Attach at most four images totaling 16 MB",
          },
        )
      } else {
        (
          @rabbita.none,
          {
            ..model,
            mooncode_images: combined,
            mooncode_draft_revision: model.mooncode_draft_revision + 1,
            mooncode_composer_status: if images.is_empty() {
              model.mooncode_composer_status
            } else {
              "Image attached to Code draft"
            },
          },
        )
      }
    }
    MoonCodeImagesPicked(Err(error)) =>
      (@rabbita.none, { ..model, mooncode_composer_status: error, })
    RemoveMoonCodeImage(index) => {
      let remaining : Array[Json] = []
      for i, image in model.mooncode_images {
        if i != index {
          remaining.push(image)
        }
      }
      (
        @rabbita.none,
        {
          ..model,
          mooncode_images: remaining,
          mooncode_draft_revision: model.mooncode_draft_revision + 1,
          mooncode_composer_status: "Image removed from Code draft",
        },
      )
    }
    SetMoonCodeModel(value) =>
      if model.mooncode_models.contains(value) {
        (
          @rabbita.none,
          {
            ..model,
            mooncode_model: value,
            mooncode_composer_status: "Model set to \{value}",
          },
        )
      } else {
        (@rabbita.none, model)
      }
    SetMoonCodeTaskIntent(value) =>
      if ["auto", "read_only", "workspace_change"].contains(value) {
        (
          @rabbita.none,
          {
            ..model,
            mooncode_task_intent: value,
            mooncode_draft_revision: model.mooncode_draft_revision + 1,
            mooncode_composer_status: mooncode_task_intent_status(value),
          },
        )
      } else {
        (@rabbita.none, model)
      }
    SetMoonCodeReasoningEffort(value) =>
      if mooncode_reasoning_effort_is_supported(value) {
        (
          @rabbita.none,
          {
            ..model,
            mooncode_reasoning_effort: value,
            mooncode_composer_status: mooncode_reasoning_effort_status(value),
          },
        )
      } else {
        (@rabbita.none, model)
      }
    SendMoonCodeMessage(prompt) =>
      mooncode_send_composer(
        dispatch,
        mooncode_preserve_window_on_send({ ..model, mooncode_prompt: prompt, }),
      )
    SendMoonCodeGuidance(message) =>
      mooncode_send_guidance(
        dispatch,
        mooncode_preserve_window_on_send(model),
        message,
      )
    RetryMoonCodeTurn(session_id, prompt) =>
      mooncode_retry_turn(
        dispatch,
        mooncode_preserve_window_on_send(model),
        session_id,
        prompt,
      )
    CancelMoonCodeWork(session_id, target_command_id) =>
      mooncode_cancel_work(dispatch, model, session_id, target_command_id)
    DecideMoonCodeTool(approval, decision) =>
      mooncode_decide_tool(dispatch, model, approval, decision)
    ToggleMoonCodeSandboxFile(receipt, path) => {
      if model.mooncode_sandbox_promotion_pending &&
        model.mooncode_sandbox_review_key == receipt.review_key() {
        return (@rabbita.none, model)
      }
      let key = receipt.review_key()
      let allowed = receipt.promotion_ready() &&
        receipt.changes.any(change => {
          change.promotable && change.relative_path == path
        })
      if !allowed {
        (
          @rabbita.none,
          {
            ..model,
            mooncode_sandbox_promotion_status: "This file is not available for reviewed promotion",
          },
        )
      } else {
        let current = if model.mooncode_sandbox_review_key == key {
          model.mooncode_sandbox_selected_paths.copy()
        } else {
          []
        }
        let selected = if current.contains(path) { [] } else { [path] }
        (
          @rabbita.none,
          {
            ..model,
            mooncode_sandbox_review_key: key,
            mooncode_sandbox_selected_paths: selected,
            mooncode_sandbox_promotion_pending: false,
            mooncode_sandbox_request_generation: model.mooncode_sandbox_request_generation +
            1,
            mooncode_sandbox_promotion_status: "",
          },
        )
      }
    }
    PromoteMoonCodeSandboxReceipt(receipt) => {
      if model.mooncode_sandbox_promotion_pending {
        return (@rabbita.none, model)
      }
      let key = receipt.review_key()
      let selected = if model.mooncode_sandbox_review_key == key &&
        !model.mooncode_sandbox_locked_review_keys.contains(key) {
        model.mooncode_sandbox_selected_paths
      } else {
        []
      }
      match mooncode_sandbox_promotion_request(receipt, selected) {
        Err(error) =>
          (
            @rabbita.none,
            {
              ..model,
              mooncode_sandbox_review_key: key,
              mooncode_sandbox_promotion_pending: false,
              mooncode_sandbox_promotion_status: error,
            },
          )
        Ok(_) =>
          (
            mooncode_sandbox_promotion_cmd(
              dispatch,
              receipt,
              selected,
              generation=model.mooncode_sandbox_request_generation + 1,
            ),
            {
              ..model,
              mooncode_sandbox_review_key: key,
              mooncode_sandbox_promotion_pending: true,
              mooncode_sandbox_request_generation: model.mooncode_sandbox_request_generation +
              1,
              mooncode_sandbox_promotion_status: "Promoting one reviewed file…",
            },
          )
      }
    }
    RecoverMoonCodeSandboxReceipt(receipt) => {
      if model.mooncode_sandbox_promotion_pending {
        return (@rabbita.none, model)
      }
      let key = receipt.review_key()
      let selected = if model.mooncode_sandbox_review_key == key {
        model.mooncode_sandbox_selected_paths
      } else {
        []
      }
      match mooncode_sandbox_promotion_request(receipt, selected) {
        Err(error) =>
          (
            @rabbita.none,
            {
              ..model,
              mooncode_sandbox_review_key: key,
              mooncode_sandbox_promotion_status: error,
            },
          )
        Ok(_) =>
          (
            mooncode_sandbox_promotion_cmd(
              dispatch,
              receipt,
              selected,
              read_receipt=true,
              generation=model.mooncode_sandbox_request_generation + 1,
            ),
            {
              ..model,
              mooncode_sandbox_review_key: key,
              mooncode_sandbox_promotion_pending: true,
              mooncode_sandbox_request_generation: model.mooncode_sandbox_request_generation +
              1,
              mooncode_sandbox_promotion_status: "Reading the saved return receipt. No execution or promotion will be retried…",
            },
          )
      }
    }
    CompletedMoonCodeSandboxPromotion(key, generation, result) =>
      if key != model.mooncode_sandbox_review_key ||
        generation != model.mooncode_sandbox_request_generation {
        (@rabbita.none, model)
      } else {
        match result {
          Ok(receipt) => {
            let locked = receipt.locks_receipt()
            let locked_keys = model.mooncode_sandbox_locked_review_keys.copy()
            if locked && !locked_keys.contains(key) {
              locked_keys.push(key)
            }
            let status = match receipt.destination_outcome {
              "applied-durable" if receipt.completed =>
                "Return receipt confirms " +
                receipt.promoted_paths[0] +
                ". This retention is now consumed."
              "applied-durable" =>
                "The reviewed file was promoted, but retention cleanup could not be verified. Retry is disabled; operator attention is required."
              "not-applied" if receipt.recovery_required =>
                "The file was not applied, but retention recovery is required. Retry is disabled pending operator recovery."
              "not-applied" =>
                "This return attempt did not apply the file. If an earlier attempt was interrupted, inspect its destination before retrying. Otherwise verify that its canonical destination parent already exists, then review and retry."
              "recovery-required" =>
                "The destination outcome is uncertain for " +
                receipt.uncertain_paths[0] +
                ". Retry is disabled pending operator recovery."
              _ => "Promotion returned an invalid outcome"
            }
            (
              @rabbita.none,
              {
                ..model,
                mooncode_sandbox_selected_paths: model.mooncode_sandbox_selected_paths,
                mooncode_sandbox_promotion_pending: false,
                mooncode_sandbox_promotion_status: status,
                mooncode_sandbox_locked_review_keys: locked_keys,
              },
            )
          }
          Err(error) =>
            (
              @rabbita.none,
              {
                ..model,
                mooncode_sandbox_promotion_pending: false,
                mooncode_sandbox_promotion_status: error,
              },
            )
        }
      }
    SetMoonCodeSessionQuery(query) =>
      (@rabbita.none, { ..model, mooncode_session_query: query, })
    BeginMoonCodeSessionRename(session_id) =>
      match mooncode_session_for_management(model, session_id) {
        Some(session) =>
          (
            @rabbita.none,
            {
              ..model,
              mooncode_session_editing_id: session_id,
              mooncode_session_title_draft: session.title,
              mooncode_session_delete_id: "",
              mooncode_session_management_status: "",
            },
          )
        None => (@rabbita.none, model)
      }
    SetMoonCodeSessionTitleDraft(title) =>
      (@rabbita.none, { ..model, mooncode_session_title_draft: title, })
    CancelMoonCodeSessionRename =>
      (
        @rabbita.none,
        {
          ..model,
          mooncode_session_editing_id: "",
          mooncode_session_title_draft: "",
        },
      )
    SaveMoonCodeSessionRename(session_id) =>
      mooncode_save_session_rename(dispatch, model, session_id)
    ArchiveMoonCodeSession(session_id) =>
      mooncode_start_session_storage_action(
        dispatch,
        model,
        session_id,
        Archive,
      )
    RestoreMoonCodeSession(session_id) =>
      mooncode_start_session_storage_action(
        dispatch,
        model,
        session_id,
        Restore,
      )
    RequestDeleteMoonCodeSession(session_id) =>
      (
        @rabbita.none,
        {
          ..model,
          mooncode_session_delete_id: session_id,
          mooncode_session_editing_id: "",
          mooncode_session_title_draft: "",
          mooncode_session_management_status: "",
        },
      )
    CancelDeleteMoonCodeSession => mooncode_cancel_delete_session(model)
    ConfirmDeleteMoonCodeSession(session_id) =>
      mooncode_start_session_storage_action(dispatch, model, session_id, Delete)
    _ => (@rabbita.none, model)
  }
}

///|
fn mooncode_retry_turn(
  dispatch : Dispatch[Msg],
  model : Model,
  session_id : String,
  prompt : String,
) -> (@rabbita.Cmd, Model) {
  let prompt = prompt.trim().to_owned()
  if prompt == "" {
    return (
      @rabbita.none,
      { ..model, mooncode_composer_status: "Nothing to retry", },
    )
  }
  match mooncode_find_session(model.mooncode_sessions, session_id) {
    Some(_) => {
      let selected = if model.selected_mooncode_session_id == session_id {
        model
      } else {
        mooncode_select_session_model(model, session_id)
      }
      mooncode_send_composer(dispatch, {
        ..selected,
        mooncode_prompt: prompt,
        mooncode_composer_status: "retrying",
      })
    }
    None =>
      (
        @rabbita.none,
        {
          ..model,
          mooncode_composer_status: "This MoonCode session is no longer available",
        },
      )
  }
}

///|
fn mooncode_cancel_work(
  dispatch : Dispatch[Msg],
  model : Model,
  session_id : String,
  target_command_id : String,
) -> (@rabbita.Cmd, Model) {
  let session_id = if session_id.trim().to_owned() == "" {
    model.selected_mooncode_session_id
  } else {
    session_id
  }
  match mooncode_find_session(model.mooncode_sessions, session_id) {
    Some(session) if target_command_id != "" ||
      mooncode_conversation_has_unfinished_turn(session) ||
      session.status == "running" ||
      session.status == "queued" ||
      session.queued_count > 0 =>
      (
        mooncode_session_command_cmd(
          dispatch,
          model,
          session,
          "cancel",
          target_command_id~,
        ),
        { ..model, mooncode_composer_status: "Cancellation requested", },
      )
    Some(_) =>
      (
        @rabbita.none,
        { ..model, mooncode_composer_status: "MoonCode is not running", },
      )
    None =>
      (
        @rabbita.none,
        {
          ..model,
          mooncode_composer_status: "This MoonCode session is no longer available",
        },
      )
  }
}

///|
fn mooncode_decide_tool(
  dispatch : Dispatch[Msg],
  model : Model,
  approval : @mooncode_core.MoonCodeApproval,
  decision : MoonCodeApprovalIntent,
) -> (@rabbita.Cmd, Model) {
  let session_id = model.selected_mooncode_session_id
  match mooncode_find_session(model.mooncode_sessions, session_id) {
    Some(session) =>
      (
        mooncode_session_approval_cmd(dispatch, session, approval, decision),
        {
          ..model,
          mooncode_composer_status: match decision {
            ApproveMoonCodeTool => "Approval sent to MoonClaw"
            RejectMoonCodeTool => "Rejection sent to MoonClaw"
          },
        },
      )
    None =>
      (
        @rabbita.none,
        {
          ..model,
          mooncode_composer_status: "This MoonCode session is no longer available",
        },
      )
  }
}

///|
fn mooncode_select_session_model(model : Model, session_id : String) -> Model {
  let workspace_id = mooncode_workspace_id_for_selected_session(
    model, session_id,
  )
  let changed = session_id != model.selected_mooncode_session_id ||
    workspace_id != model.selected_workspace_id
  {
    ..model,
    requested_workspace_id: "",
    mooncode_selected_session_loading: session_id != "",
    mooncode_auto_select_session: false,
    selected_workspace_id: workspace_id,
    selected_mooncode_session_id: session_id,
    // The workbench restores the destination's own saved draft after mount.
    mooncode_prompt: if changed {
      ""
    } else {
      model.mooncode_prompt
    },
    mooncode_images: if changed {
      []
    } else {
      model.mooncode_images
    },
    mooncode_image_submit_pending: !changed &&
    model.mooncode_image_submit_pending,
    mooncode_image_submit_prompt: if changed {
      ""
    } else {
      model.mooncode_image_submit_prompt
    },
    mooncode_draft_revision: if changed {
      model.mooncode_draft_revision + 1
    } else {
      model.mooncode_draft_revision
    },
    mooncode_task_intent: if session_id == model.selected_mooncode_session_id {
      model.mooncode_task_intent
    } else {
      "auto"
    },
    mooncode_task_intent_submit_pending: if session_id ==
      model.selected_mooncode_session_id {
      model.mooncode_task_intent_submit_pending
    } else {
      false
    },
    mooncode_new_chat_active: session_id == "",
    mooncode_watch_generation: model.mooncode_watch_generation + 1,
    mooncode_watch_cursor: @mooncode_core.mooncode_watch_origin_cursor(),
    mooncode_watch_status: if session_id == "" {
      "idle"
    } else {
      "connecting"
    },
    mooncode_watch_failure_count: 0,
  }
}

///|
fn mooncode_workspace_id_for_selected_session(
  model : Model,
  session_id : String,
) -> String {
  if session_id == "" {
    return model.selected_workspace_id
  }
  match mooncode_find_session(model.mooncode_sessions, session_id) {
    Some(session) =>
      if mooncode_session_is_general(session) {
        ""
      } else {
        session.workspace_id
      }
    None => model.selected_workspace_id
  }
}

///|
fn mooncode_send_composer(
  dispatch : Dispatch[Msg],
  model : Model,
) -> (@rabbita.Cmd, Model) {
  if mooncode_selection_unavailable(model) {
    return (
      @rabbita.none,
      {
        ..model,
        mooncode_composer_status: "The selected chat or MoonBook is unavailable. Retry or choose another chat before sending.",
      },
    )
  }
  if model.mooncode_image_submit_pending {
    return (@rabbita.none, model)
  }
  if !model.mooncode_images.is_empty() &&
    !mooncode_selected_model_accepts_images(model) {
    return (
      @rabbita.none,
      {
        ..model,
        mooncode_composer_status: "Choose a model that declares image input before sending",
      },
    )
  }
  if model.mooncode_guidance_pending_session_id != "" {
    return (
      @rabbita.none,
      {
        ..model,
        mooncode_composer_status: "waiting for guidance acknowledgement",
      },
    )
  }
  match mooncode_capability_submission_blocker(model.mooncode_capability) {
    Some(problem) if model.mooncode_prompt.trim().to_owned() != "" ||
      !model.mooncode_images.is_empty() =>
      return (
        @rabbita.none,
        {
          ..model,
          workspace_mode: MoonCode,
          command_open: false,
          mooncode_composer_status: problem,
        },
      )
    _ => ()
  }
  if model.mooncode_prompt.trim().to_owned() == "" &&
    model.mooncode_images.is_empty() {
    (
      sync_shell_cmd(MoonCode, model.activity),
      {
        ..model,
        workspace_mode: MoonCode,
        command_open: false,
        mooncode_new_chat_active: model.selected_mooncode_session_id == "",
        mooncode_composer_status: "enter a message",
      },
    )
  } else {
    let draft_session_id = mooncode_draft_session_id(model)
    if model.selected_mooncode_session_id == "" &&
      mooncode_optimistic_rows_have_session(
        model.mooncode_optimistic_rows,
        draft_session_id,
      ) {
      return (
        fetch_mooncode_sessions_cmd(dispatch, ""),
        {
          ..model,
          workspace_mode: MoonCode,
          command_open: false,
          mooncode_new_chat_active: true,
          mooncode_composer_status: "waiting for previous MoonCode reply",
        },
      )
    }
    match selected_mooncode_session(model) {
      Some(session) => {
        let model = {
          ..model,
          mooncode_optimistic_rows: mooncode_drop_acknowledged_optimistic_rows(
            model.mooncode_optimistic_rows,
            session,
          ),
        }
        let prompt = model.mooncode_prompt.trim().to_owned()
        let visible_prompt = if prompt == "" {
          "[\{model.mooncode_images.length()} image attachment(s)]"
        } else {
          prompt
        }
        let client_turn_id = mooncode_client_turn_id(model, session.id, prompt)
        (
          mooncode_after_user_submit_cmd(
            dispatch,
            model,
            send_mooncode_composer_cmd(dispatch, model, session),
          ),
          {
            ..model,
            workspace_mode: MoonCode,
            command_open: false,
            mooncode_new_chat_active: false,
            mooncode_prompt: "",
            mooncode_task_intent_submit_pending: true,
            mooncode_image_submit_pending: !model.mooncode_images.is_empty(),
            mooncode_image_submit_revision: model.mooncode_draft_revision,
            mooncode_image_submit_prompt: prompt,
            mooncode_optimistic_rows: mooncode_append_optimistic_user_prompt(
              model.mooncode_optimistic_rows,
              session.id,
              visible_prompt,
              client_turn_id~,
            ),
            mooncode_next_client_turn_index: model.mooncode_next_client_turn_index +
            1,
            mooncode_composer_status: "message queued for MoonCode",
          },
        )
      }
      None => {
        let prompt = model.mooncode_prompt.trim().to_owned()
        let visible_prompt = if prompt == "" {
          "[\{model.mooncode_images.length()} image attachment(s)]"
        } else {
          prompt
        }
        let client_turn_id = mooncode_client_turn_id(
          model, draft_session_id, prompt,
        )
        (
          mooncode_after_user_submit_cmd(
            dispatch,
            model,
            create_mooncode_session_cmd(dispatch, model),
          ),
          {
            ..model,
            workspace_mode: MoonCode,
            command_open: false,
            mooncode_new_chat_active: true,
            mooncode_prompt: "",
            mooncode_task_intent_submit_pending: true,
            mooncode_image_submit_pending: !model.mooncode_images.is_empty(),
            mooncode_image_submit_revision: model.mooncode_draft_revision,
            mooncode_image_submit_prompt: prompt,
            mooncode_optimistic_rows: mooncode_append_optimistic_user_prompt(
              model.mooncode_optimistic_rows,
              draft_session_id,
              visible_prompt,
              client_turn_id~,
            ),
            mooncode_next_client_turn_index: model.mooncode_next_client_turn_index +
            1,
            mooncode_composer_status: "message queued for MoonCode",
          },
        )
      }
    }
  }
}

///|
fn mooncode_send_guidance(
  dispatch : Dispatch[Msg],
  model : Model,
  message : String,
) -> (@rabbita.Cmd, Model) {
  let message = message.trim().to_owned()
  if message == "" {
    return (@rabbita.none, model)
  }
  guard selected_mooncode_session(model) is Some(session) &&
    mooncode_can_guide_running_work(session) else {
    return (
      @rabbita.none,
      {
        ..model,
        mooncode_guidance_feedback_session_id: model.selected_mooncode_session_id,
        mooncode_guidance_feedback: "Current work ended. Your draft is still here; queue it as the next turn.",
      },
    )
  }
  if model.mooncode_guidance_pending_session_id != "" {
    return (@rabbita.none, model)
  }
  match mooncode_capability_submission_blocker(model.mooncode_capability) {
    Some(problem) =>
      return (@rabbita.none, { ..model, mooncode_composer_status: problem, })
    None => ()
  }
  (
    send_mooncode_guidance_cmd(dispatch, model, session, message),
    {
      ..model,
      mooncode_guidance_pending_session_id: session.id,
      mooncode_guidance_feedback_session_id: session.id,
      mooncode_guidance_feedback: "Sending guidance to current work…",
    },
  )
}
