///|
async fn handle_moonclaw_progress(
  workspace_root : String,
  request_path : String,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  let requested_workspace = query_value(request_path, "workspace")
  let summary = moonclaw_progress_summary(workspace_root, requested_workspace)
  send_json(conn, method_, summary)
}

///|
async fn handle_moonclaw_runs(
  workspace_root : String,
  request_path : String,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  let requested_workspace = query_value(request_path, "workspace")
  let runs : Array[@desk.DeskRunProjection] = []
  let limit = if requested_workspace is None &&
    query_value(request_path, "history") == Some("all") {
    0
  } else {
    80
  }
  for run in suite_runs(workspace_root, requested_workspace, limit~) {
    runs.push(project_run(run))
  }
  send_json(conn, method_, ToJson::to_json(runs))
}
