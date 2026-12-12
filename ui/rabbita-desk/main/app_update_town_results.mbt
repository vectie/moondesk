///|
fn update_town_results(
  dispatch : Dispatch[Msg],
  msg : Msg,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  match msg {
    LoadedTownMessages(Ok(town_messages)) =>
      (@rabbita.none, { ..model, town_messages, })
    LoadedTownMessages(Err(error)) =>
      (@rabbita.none, { ..model, host_status: error, })
    LoadedRequests(Ok(requests)) =>
      (
        @rabbita.none,
        {
          ..model,
          requests,
          requests_state: if requests.length() == 0 {
            Some(LegitimateZero)
          } else {
            None
          },
          requests_error: "",
        },
      )
    LoadedRequests(Err(error)) =>
      (
        @rabbita.none,
        {
          ..model,
          requests_state: if model.requests.length() == 0 {
            Some(RecoverableError)
          } else {
            Some(Stale)
          },
          requests_error: error,
        },
      )
    LoadedStandingGoals(Ok(standing_goals)) =>
      (@rabbita.none, { ..model, standing_goals, })
    LoadedStandingGoals(Err(error)) =>
      (@rabbita.none, { ..model, dispatch_status: error, })
    LoadedAnalytics(Ok(analytics)) =>
      (@rabbita.none, { ..model, analytics: Some(analytics), })
    LoadedAnalytics(Err(error)) =>
      (@rabbita.none, { ..model, dispatch_status: error, })
    LoadedTownProgress(Ok(progress)) =>
      (@rabbita.none, { ..model, town_progress: Some(progress), })
    LoadedTownProgress(Err(error)) =>
      (@rabbita.none, { ..model, dispatch_status: error, })
    LoadedMoonclawProgress(id, _) if id != model.selected_workspace_id =>
      (@rabbita.none, model)
    LoadedMoonclawProgress(_, Ok(progress)) =>
      (@rabbita.none, { ..model, moonclaw_progress: Some(progress), })
    LoadedMoonclawProgress(_, Err(error)) =>
      (@rabbita.none, { ..model, host_status: error, })
    LoadedEvents(id, _) if id != "" && id != model.selected_workspace_id =>
      (@rabbita.none, model)
    LoadedEvents(_, Ok(events)) => (@rabbita.none, { ..model, events, })
    LoadedEvents(_, Err(error)) =>
      (@rabbita.none, { ..model, dispatch_status: error, })
    LoadedReviewItems(Ok(review_items)) =>
      (
        @rabbita.none,
        {
          ..model,
          review_items,
          review_state: if review_items.length() == 0 {
            Some(LegitimateZero)
          } else {
            None
          },
          publish_state: if review_items.length() == 0 {
            Some(LegitimateZero)
          } else {
            None
          },
          publish_error: "",
        },
      )
    LoadedReviewItems(Err(error)) =>
      (
        @rabbita.none,
        {
          ..model,
          host_status: error,
          review_state: if model.review_items.length() == 0 {
            Some(RecoverableError)
          } else {
            Some(Stale)
          },
          publish_state: if model.review_items.length() == 0 {
            Some(RecoverableError)
          } else {
            Some(Stale)
          },
          publish_error: error,
        },
      )
    SubmittedRequest(Ok(record)) =>
      (
        sync_activity_batch(
          Town,
          @rabbita.batch([
            fetch_requests_cmd(dispatch),
            fetch_messages_cmd(dispatch),
            fetch_analytics_cmd(dispatch),
            fetch_town_progress_cmd(dispatch),
            fetch_town_events_cmd(dispatch),
          ]),
        ),
        {
          ..model,
          activity: Town,
          request_status: "accepted by MoonTown · \{record.id}",
          request_prompt: "",
          requests_state: Some(Loading),
          requests_error: "",
          request_material_paths: [],
          request_material_status: "",
          import_url: "",
          import_note: "",
          command_open: false,
        },
      )
    SubmittedRequest(Err(error)) =>
      (@rabbita.none, { ..model, request_status: error, })
    CreatedStandingGoal(Ok(goal)) =>
      (
        sync_activity_batch(
          Town,
          @rabbita.batch([
            fetch_standing_goals_cmd(dispatch),
            fetch_analytics_cmd(dispatch),
            fetch_town_progress_cmd(dispatch),
            fetch_town_events_cmd(dispatch),
          ]),
        ),
        {
          ..model,
          activity: Town,
          command_open: false,
          dispatch_status: "created \{goal.id}",
        },
      )
    CreatedStandingGoal(Err(error)) =>
      (@rabbita.none, { ..model, dispatch_status: error, })
    DecidedReviewItem(Ok(result)) =>
      (
        @rabbita.batch([
          fetch_review_items_cmd(dispatch, model.selected_workspace_id),
          fetch_search_cmd(dispatch, result.id),
        ]),
        {
          ..model,
          host_status: "\{result.decision} review decision recorded for \{result.workspace_id}",
          review_decision_note: "",
          review_decision_status: "\{result.status} \{result.source_path} -> \{result.receipt_path}",
          publish_state: Some(Loading),
          publish_error: "",
          inbox_status: if result.note == "" {
            model.inbox_status
          } else {
            "review note recorded"
          },
        },
      )
    DecidedReviewItem(Err(error)) =>
      (@rabbita.none, { ..model, review_decision_status: error, })
    _ => (@rabbita.none, model)
  }
}
