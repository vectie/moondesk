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
  let preview = work_data_path(workspace.root_path, clean, ".pdf")
  if method_ is Get || method_ is Head {
    let pdf = @fs.read_file(preview).binary() catch {
      _ => {
        conn.send_response(204, "No Content", extra_headers={
          "cache-control": "no-store",
        })
        conn.end_response()
        return
      }
    }
    conn.send_response(200, "OK", extra_headers={
      "content-type": "application/pdf",
      "cache-control": "no-store",
    })
    if method_ is Get {
      conn.write(pdf)
    }
    conn.end_response()
    return
  }
  match @trusted_host.build_latex_pdf(workspace.root_path, source) {
    Ok(pdf) => {
      let retained = retain_workspace_pdf(preview, pdf) catch { _ => false }
      conn.send_response(200, "OK", extra_headers={
        "content-type": "application/pdf",
        "content-disposition": "attachment",
        "x-moondesk-retained": if retained {
          "true"
        } else {
          "false"
        },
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

///|
fn work_data_path(root : String, path : String, extension : String) -> String {
  let dir = moonsuite_product_artifact_for_workspace_root(
    root, "moondesk", "work-versions",
  )
  @pathx.join(
    dir,
    mooncode_continuation_hash(root + "\u0000" + path) + extension,
  )
}

///|
async fn retain_workspace_pdf(path : String, pdf : Bytes) -> Bool {
  @fsx.make_directory(
    @pathx.dirname(path).to_owned(),
    recursive=true,
    exists_ok=true,
  )
  let temp = path + "." + @async.now().to_string() + ".tmp"
  @fs.write_file(temp, pdf, create_mode=CreateNew, permission=0o600)
  @fs.rename(temp, path, replace=true)
  true
}
