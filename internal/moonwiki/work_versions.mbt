///|
/// File history is opt-in by path or created on a real edit. Bytes are kept
/// once per digest under the book, never reconstructed from a later file.
let work_version_mutex : @async.Mutex = Mutex()

///|
fn work_version_path(path : String) -> Bool {
  let lower = path.to_lower()
  clean_relative_path(path) == Some(path) &&
  !path.contains("\u0000") &&
  !@desk.moonsuite_internal_relative_path(path) &&
  (
    is_markdown_file_path(lower) ||
    lower.has_suffix(".tex") ||
    lower.has_suffix(".csv") ||
    lower.has_suffix(".tsv")
  )
}

///|
async fn work_text(root : String, path : String) -> String? {
  guard work_version_path(path) &&
    resolve_workspace_existing_path(root, path) is Some((absolute, _)) &&
    (@fs.kind(absolute) catch { _ => Directory }) is Regular else {
    return None
  }
  let file = @fs.open(absolute, mode=ReadOnly) catch { _ => return None }
  defer file.close()
  if file.size() > 524288L {
    return None
  }
  @fsx.read_confined_text(root, path) catch {
    _ => None
  }
}

///|
fn work_digest(text : String) -> String {
  mooncode_continuation_hash(text)
}

///|
async fn work_text_snapshot(
  root : String,
  path : String,
  text : String,
) -> String {
  let id = work_digest(text)
  let target = work_data_path(root, path, "." + id + ".txt")
  if !@fs.exists(target) {
    @fsx.make_directory(
      @pathx.dirname(target).to_owned(),
      recursive=true,
      exists_ok=true,
    )
    let temp = target + "." + @async.now().to_string() + ".tmp"
    @fs.write_file(
      temp,
      @encoding/utf8.encode(text),
      create_mode=CreateNew,
      permission=0o600,
    )
    @fs.rename(temp, target, replace=false)
  }
  id
}

///|
async fn work_record(
  root : String,
  path : String,
  content : String,
  request : Json,
) -> Json {
  let digest = work_text_snapshot(root, path, content)
  let ledger = work_data_path(root, path, ".json")
  let previous = read_json_array_file(ledger)
  let first = previous.get(0).unwrap_or(Json::null())
  let proof = mooncode_output_field(request, "proof")
  let task = mooncode_output_text(request, "task_id")
  let run = mooncode_output_text(request, "run_id")
  if mooncode_output_text(first, "digest") == digest &&
    (proof is Null || proof == mooncode_output_field(first, "proof")) &&
    (run == "" || run == mooncode_output_text(first, "run_id")) &&
    (task == "" || task == mooncode_output_text(first, "task_id")) {
    return first
  }
  let now = @async.now().to_string()
  let record : Json = {
    "digest": digest,
    "path": path,
    "created_at": now,
    "id": work_digest(digest + now + previous.length().to_string()),
    "task_id": task,
    "run_id": run,
    "proof": proof,
  }
  write_private_records(ledger, [record, ..previous])
  record
}

///|
async fn work_version_save(
  workspace : @desk.DeskWorkspace,
  path : String,
  expected : String,
  content : String,
  request : Json,
) -> Result[Json, Json] {
  let root = workspace.root_path
  let conflict : Json = {
    "code": 409,
    "reason": "Conflict",
    "error": "The document or its source has changed. Reload before saving.",
  }
  if !work_version_path(path) ||
    @encoding/utf8.encode(content).length() > 524288 {
    return Err({
      "code": 400,
      "error": "Unsupported file or larger than 512 KiB",
    })
  }
  work_version_mutex.acquire()
  defer work_version_mutex.release()
  let current = work_text(root, path)
  if current != Some(expected) {
    return Err({
      "code": 409,
      "reason": "Conflict",
      "current_content": current.unwrap_or(""),
      "error": "File changed after this draft was opened",
    })
  }
  let proof = mooncode_output_field(request, "proof")
  if !(proof is Null) {
    let source = mooncode_output_text(proof, "path")
    guard source != path &&
      work_text(root, source) is Some(data) &&
      work_digest(data) == mooncode_output_text(proof, "digest") else {
      return Err(conflict)
    }
    ignore(work_text_snapshot(root, source, data))
  }
  if expected != content {
    ignore(work_record(root, path, expected, Json::null()))
    match save_workspace_source(workspace, path, content, expected) {
      Ok(_) => ()
      Err(problem) => return Err(problem)
    }
  }
  let receipt = work_record(root, path, content, request) catch {
    _ =>
      return Ok({
        "ok": true,
        "path": path,
        "content": content,
        "retained": false,
      })
  }
  Ok({
    "ok": true,
    "workspace_id": workspace.id,
    "path": path,
    "content": content,
    "retained": true,
    "version": receipt,
  })
}

///|
async fn work_version_read(
  root : String,
  path : String,
  version : String,
) -> Json? {
  if !work_version_path(path) {
    return None
  }
  let records = read_json_array_file(work_data_path(root, path, ".json"))
  if version == "" {
    let live = work_text(root, path)
    if live is None && records.is_empty() {
      return None
    }
    return Some({
      "path": path,
      "content": live.map(t => Json::string(t)).unwrap_or(Json::null()),
      "digest": live
      .map(t => Json::string(work_digest(t)))
      .unwrap_or(Json::null()),
      "versions": records,
    })
  }
  for item in records {
    if mooncode_output_text(item, "id") != version {
      continue
    }
    let digest = mooncode_output_text(item, "digest")
    let text = @fsx.read_file(work_data_path(root, path, "." + digest + ".txt")) catch {
      _ => return None
    }
    if work_digest(text) != digest {
      return None
    }
    let proof = mooncode_output_field(item, "proof")
    let source = mooncode_output_text(proof, "path")
    let hash = mooncode_output_text(proof, "digest")
    let source_text = if work_version_path(source) {
      let bytes = @fsx.read_file(
        work_data_path(root, source, "." + hash + ".txt"),
      ) catch {
        _ => ""
      }
      if work_digest(bytes) == hash {
        Some(bytes)
      } else {
        None
      }
    } else {
      None
    }
    return Some({
      "path": path,
      "version": item,
      "content": text,
      "source_content": source_text
      .map(t => Json::string(t))
      .unwrap_or(Json::null()),
    })
  }
  None
}

///|
async fn handle_work_versions(
  root : String,
  id : String,
  request_path : String,
  body : &@io.Reader,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  guard find_workspace(root, id) is Some(book) else {
    send_api_error(conn, method_, 404, "Not Found", "Unknown workspace")
    return
  }
  let path = decode_query_value(query_value(request_path, "path").unwrap_or(""))
  if method_ is Post {
    guard read_json_body(body) is Some(request) &&
      request
      is {
        "expected_content": String(expected),
        "content": String(content),
        ..
      } &&
      (expected == content || is_editable_markdown_path(path)) else {
      send_api_error(
        conn, method_, 400, "Bad Request", "An editable document and baseline are required",
      )
      return
    }
    match work_version_save(book, path, expected, content, request) {
      Ok(saved) => send_json(conn, method_, saved)
      Err(error) =>
        send_api_json_error(
          conn,
          method_,
          json_int(error, "code", default=400),
          json_string(error, "reason", default="Bad Request"),
          error,
        )
    }
    return
  }
  let version = query_value(request_path, "version").unwrap_or("")
  match work_version_read(book.root_path, path, version) {
    Some(result) => send_json(conn, method_, result)
    None =>
      send_api_error(
        conn, method_, 404, "Not Found", "The selected text or version is unavailable",
      )
  }
}
