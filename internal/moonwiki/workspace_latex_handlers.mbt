///|
async fn handle_workspace_latex_build(
  workspace_root : String,
  workspace_id : String,
  request_path : String,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  guard find_workspace(workspace_root, workspace_id) is Some(workspace) else {
    send_api_error(conn, method_, 404, "Not Found", "Unknown workspace")
    return
  }
  let path = decode_query_value(query_value(request_path, "path").unwrap_or(""))
  guard !path.contains("\u0000") &&
    !path.split("/").any(part => part == "..") &&
    path.to_lower().has_suffix(".tex") &&
    resolve_workspace_existing_path(workspace.root_path, path)
    is Some((source, clean)) &&
    workspace_authority_root(workspace.root_path, clean) == workspace.root_path else {
    send_api_json_error(conn, method_, 400, "Bad Request", {
      "kind": "invalid_source",
    })
    return
  }
  match @trusted_host.build_latex_pdf(workspace.root_path, source) {
    Ok(pdf) => {
      conn.send_response(200, "OK", extra_headers={
        "content-type": "application/pdf",
        "content-disposition": "attachment",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
      })
      conn.write(pdf)
      conn.end_response()
    }
    Err(problem) => {
      let kind = json_string(problem, "kind", default="build_unavailable")
      let (status, reason) = match kind {
        "invalid_source" => (400, "Bad Request")
        "compile_failed" | "no_pdf" | "pdf_size" =>
          (422, "Unprocessable Content")
        "busy" => (429, "Too Many Requests")
        "timeout" => (504, "Gateway Timeout")
        _ => (503, "Service Unavailable")
      }
      send_api_json_error(conn, method_, status, reason, problem)
    }
  }
}
