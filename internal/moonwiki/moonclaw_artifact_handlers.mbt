///|
async fn handle_moonclaw_artifacts(
  workspace_root : String,
  run_id : String,
  request_path : String,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  let selected = query_value(request_path, "workspace")
  guard run_ref(
      run_books(workspace_root),
      moonclaw_jobs_root(workspace_root),
      run_id,
    )
    is Some(run) &&
    run.visible_in(selected) else {
    send_api_error(conn, method_, 404, "Not Found", "Unknown run")
    return
  }
  let artifacts = run_artifacts(run.run_id, run.run_root)
  if query_value(request_path, "path") is Some(encoded) {
    let path = decode_query_value(encoded)
    if artifacts.any(item => item.path == path) {
      let root = workspace_context(workspace_root).suite_root
      if resolve_workspace_existing_path(root, path) is Some((absolute, _)) {
        send_file(conn, method_, absolute, 200, "OK")
        return
      }
    }
    send_api_error(conn, method_, 404, "Not Found", "Unknown output")
    return
  }
  send_json(conn, method_, ToJson::to_json(artifacts))
}

///|
async fn run_artifacts(
  run_id : String,
  run_root : String,
) -> Array[@desk.DeskRunArtifact] {
  let artifacts : Array[@desk.DeskRunArtifact] = []
  let candidates = ["report.md"]
  for folder in ["outputs", "artifacts"] {
    let root = @pathx.join(run_root, folder)
    for name in read_directory_names(root, include_hidden=false) {
      candidates.push(@pathx.join(folder, name))
    }
  }
  candidates.push("result.json")
  for relative in candidates {
    if artifacts.length() >= 32 {
      break
    }
    let absolute = @pathx.join(run_root, relative)
    guard (@fs.kind(absolute, follow_symlink=false) catch { _ => continue })
      is Regular else {
      continue
    }
    let path = moonclaw_run_relative_path(run_id, relative)
    artifacts.push(@desk.run_artifact(id=@desk.stable_id(run_id, path), path~))
  }
  artifacts
}
