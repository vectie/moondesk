///|
/// A startup restore, daemon notification and model change can request the
/// same listing concurrently. Share only the in-flight read. A later request
/// must always observe the current set of sessions.
let listing_reads : Map[String, @async.Lazy[Result[Array[Json], String]]] = Map([],
)

///|
async fn share_session_listing(
  root : String,
  book : String,
  scope : String,
  read : async () -> Result[Array[Json], String],
) -> Result[Array[Json], String] {
  let key = ToJson::to_json([root, book, scope]).stringify()
  let job = match listing_reads.get(key) {
    Some(existing) => existing
    None => {
      let job = @async.Lazy(() => {
        defer listing_reads.remove(key)
        read()
      })
      listing_reads[key] = job
      job
    }
  }
  job.wait() catch {
    _ => Err("MoonClaw session listing is unavailable")
  }
}

///|
async fn handle_mooncode_sessions(
  workspace_root : String,
  request_path : String,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  let workspace_filter = decode_query_value(
    query_value(request_path, "workspace").unwrap_or(""),
  )
  let list_format = query_value(request_path, "format").unwrap_or("full")
  let scope = query_value(request_path, "scope").unwrap_or("active")
  if scope != "active" && scope != "archived" {
    send_api_error(
      conn, method_, 400, "Bad Request", "Unsupported MoonCode session scope",
    )
    return
  }
  if scope == "archived" && list_format != "listing" {
    send_api_error(
      conn, method_, 400, "Bad Request", "Archived MoonCode sessions are available as metadata listings only",
    )
    return
  }
  let listing_rows = match
    moonclaw_runtime_session_listing_result(
      workspace_root,
      archived=scope == "archived",
      workspace_id=workspace_filter,
    ) {
    Ok(rows) => rows
    Err(error) => {
      send_api_error(conn, method_, 503, "Service Unavailable", error)
      return
    }
  }
  let rows : Array[Json] = []
  for row in listing_rows {
    if workspace_filter == "" ||
      json_string(row, "workspace_id", default="") == workspace_filter {
      rows.push(row)
    }
  }
  if list_format == "listing" {
    send_json(conn, method_, Json::array(rows))
    return
  }
  let loaded : Array[Json?] = Array::make(rows.length(), None)
  @async.with_task_group(group => {
    for i, row in rows {
      let idx = i
      let item = row
      group.spawn_bg(() => {
        let session = moonclaw_runtime_full_session(workspace_root, item)
        if json_string(session, "id", default="") != "" {
          loaded[idx] = Some(session)
        }
      })
    }
  })
  let sessions : Array[Json] = []
  for item in loaded {
    if item is Some(session) {
      sessions.push(session)
    }
  }
  send_json_text(conn, method_, Json::array(sessions).stringify())
}

///|
async fn handle_mooncode_session(
  workspace_root : String,
  session_id : String,
  request_path : String,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  let response_format = query_value(request_path, "format").unwrap_or("full")
  let since_revision = query_value(request_path, "since_revision").unwrap_or(
    "0",
  )
  guard read_mooncode_session(workspace_root, session_id, method_, conn)
    is Some(session) else {
    return
  }
  if mooncode_session_uses_compact_response(response_format) {
    send_json_text(
      conn,
      method_,
      compact_mooncode_session_revision_response(
        workspace_root,
        session,
        Json::object({}),
        since_revision,
      ).stringify(),
    )
  } else {
    let selected_session = match @mooncode.selected_session_response(session) {
      Ok(value) => value
      Err(error) => {
        send_api_error(conn, method_, 502, "Bad Gateway", error)
        return
      }
    }
    send_json_text(conn, method_, selected_session.stringify())
  }
}

///|
fn mooncode_session_uses_compact_response(response_format : String) -> Bool {
  response_format == "chat" || response_format == "compact"
}

///|
async fn read_mooncode_session(
  workspace_root : String,
  session_id : String,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Json? {
  let book_root = match
    moonclaw_runtime_session_book_root(workspace_root, session_id) {
    Ok(value) => value
    Err(error) => {
      let (code, reason) = mooncode_session_scope_error_status(error)
      send_api_error(conn, method_, code, reason, error)
      return None
    }
  }
  let record = match
    moonclaw_runtime_session_record(workspace_root, session_id, book_root) {
    Ok(record) => record
    Err(error) => {
      send_api_error(conn, method_, 502, "Bad Gateway", error)
      return None
    }
  }
  if json_string(record, "session_id", default="") != session_id {
    send_api_error(
      conn, method_, 502, "Bad Gateway", "MoonCode session response does not match the selected session",
    )
    return None
  }
  Some(moonclaw_runtime_full_session_from_record(workspace_root, record))
}

///|
async fn moonclaw_runtime_session_book_root(
  workspace_root : String,
  session_id : String,
  archived~ : Bool = false,
) -> Result[String, String] {
  let rows = match
    moonclaw_runtime_session_listing_result(workspace_root, archived~) {
    Ok(value) => value
    Err(error) => return Err(error)
  }
  moonclaw_runtime_session_book_root_from_rows(
    workspace_root,
    session_id,
    rows,
    discover_workspaces(workspace_root),
  )
}

///|
fn moonclaw_runtime_session_book_root_from_rows(
  workspace_root : String,
  session_id : String,
  rows : Array[Json],
  workspaces : Array[@desk.DeskWorkspace],
) -> Result[String, String] {
  let mut selected = ""
  for row in rows {
    if json_string(row, "id", default="") == session_id {
      let root = json_string(row, "book_root", default="")
      let mut resolved = if root == workspace_root {
        workspace_root
      } else {
        ""
      }
      if resolved == "" {
        for workspace in workspaces {
          if @pathx.normalize(root) == @pathx.normalize(workspace.root_path) {
            resolved = workspace.root_path
            break
          }
        }
      }
      if resolved == "" {
        return Err("MoonCode session belongs to an unknown MoonBook")
      }
      if selected != "" && selected != resolved {
        return Err("MoonCode session identifier is ambiguous across MoonBooks")
      }
      selected = resolved
    }
  }
  if selected == "" {
    Err("Unknown MoonCode session")
  } else {
    Ok(selected)
  }
}

///|
fn mooncode_session_scope_error_status(error : String) -> (Int32, String) {
  if error == "Unknown MoonCode session" {
    (404, "Not Found")
  } else if error == "MoonCode session identifier is ambiguous across MoonBooks" ||
    error == "MoonCode session belongs to an unknown MoonBook" {
    (409, "Conflict")
  } else {
    (503, "Service Unavailable")
  }
}

///|
async fn moonclaw_runtime_full_session(
  workspace_root : String,
  row : Json,
) -> Json {
  let session_id = json_string(row, "id", default="")
  let book_root = json_string(row, "workspace_root", default=workspace_root)
  guard moonclaw_runtime_session_record(workspace_root, session_id, book_root)
    is Ok(record) else {
    return Json::object({})
  }
  if json_string(record, "session_id", default="") != session_id {
    return Json::object({})
  }
  moonclaw_runtime_full_session_from_record(workspace_root, record, row~)
}

///|
fn moonclaw_runtime_full_session_from_record(
  workspace_root : String,
  record : Json,
  row~ : Json = Json::object({}),
) -> Json {
  let listing = if json_string(row, "id", default="") == "" {
    moonclaw_runtime_listing_row_from_record(workspace_root, record)
  } else {
    row
  }
  let session = moonclaw_runtime_full_session_base(
    workspace_root, listing, record,
  )
  let conversation = json_object_field_or_empty(record, "mooncode_conversation")
  let mut diff_count = 0
  let mut test_count = 0
  for turn in json_array_items(conversation, "turns") {
    let work = json_object_field_or_empty(turn, "work")
    for step in json_array_items(work, "steps") {
      // A completed tool call can report a failing command. Count the
      // result the user can verify, never the presence of a lane alone.
      if step is { "evidence": Object(evidence), .. } {
        match evidence.get("kind") {
          Some(String("test")) if evidence.get("state")
            is Some(String("passed")) &&
            evidence.get("exit_code") is Some(Number(0.0, ..)) =>
            test_count += 1
          Some(String("edit")) if evidence.get("state")
            is Some(String("pending")) &&
            evidence.get("diff") is Some(String(diff)) &&
            diff != "" => diff_count += 1
          _ => ()
        }
      }
    }
  }
  let event_count = json_int(record, "event_log_count", default=0)
    .max(json_int(record, "event_count", default=0))
    .max(json_int(conversation, "source_event_count", default=0))
  mooncode_session_response_defaults(session)
  |> mooncode_session_with_field("mooncode_summary", {
    "event_count": event_count,
    "verified_test_count": test_count,
    "pending_diff_count": diff_count,
  })
  |> mooncode_session_with_field(
    "mooncode_journal_path",
    ToJson::to_json(
      json_string(
        json_object_field_or_empty(record, "storage"),
        "journal_jsonl",
        default="",
      ),
    ),
  )
  |> mooncode_session_with_field(
    "mooncode_journal_sequence",
    ToJson::to_json(json_int(record, "journal_sequence", default=0)),
  )
}

///|
fn moonclaw_runtime_listing_row_from_record(
  workspace_root : String,
  record : Json,
) -> Json {
  let session_id = json_string(record, "session_id", default="")
  let book_root = json_string(record, "book_root", default=workspace_root)
  let snapshot = json_object_field_or_empty(record, "snapshot")
  let conversation = moonclaw_runtime_record_conversation(record)
  let turns = json_array_items(conversation, "turns")
  let latest = turns.last().unwrap_or(Json::object({}))
  let user = json_object_field_or_empty(latest, "user")
  let first_prompt = json_string(snapshot, "first_user_prompt", default="")
  let custom_title = json_string(record, "custom_title", default="")
  {
    "id": session_id,
    "title": trimmed_text(
      if custom_title == "" {
        first_prompt
      } else {
        custom_title
      },
      fallback=session_id,
    ),
    "updated_at": json_string(
      latest,
      "updated_at",
      default=json_string(snapshot, "last_updated", default=""),
    ),
    "workspace_id": json_string(conversation, "workspace_id", default=""),
    "workspace_name": json_string(conversation, "workspace_name", default=""),
    "workspace_root": book_root,
    "book_root": book_root,
    "cwd": book_root,
    "status": json_string(latest, "status", default="durable"),
    "model": "",
    "queued_count": 0,
    "last_message": json_string(user, "content", default=first_prompt),
    "mooncode_runtime_session_id": session_id,
    "source": "moonclaw",
    "protocol": @mooncode.protocol_version(),
    "component": "mooncode",
  }
}

///|
async fn moonclaw_runtime_session_record(
  workspace_root : String,
  session_id : String,
  book_root : String,
) -> Result[Json, String] {
  let daemon = ensure_moonclaw_daemon_running(
    workspace_root,
    action="read-session",
  )
  if !json_bool(daemon, "running", default=false) {
    return Ok(
      moonclaw_offline_persisted_session_record(
        workspace_root, session_id, book_root,
      ),
    )
  }
  let endpoint = @mooncode.moonclaw_native_session_show_endpoint(
    session_id, book_root,
  )
  moonclaw_get_json(daemon, endpoint)
}

///|
fn moonclaw_runtime_full_session_base(
  workspace_root : String,
  row : Json,
  record : Json,
) -> Json {
  ignore(workspace_root)
  let session_id = json_string(record, "session_id", default="")
  let book_root = json_string(record, "book_root", default="")
  let conversation = moonclaw_runtime_record_conversation(record)
  let canonical = moonclaw_runtime_record_conversation_belongs_to_session(
    conversation, session_id,
  )
  let listing_status = json_string(row, "status", default="unknown")
  let execution_status = if canonical {
    match json_array_items(conversation, "turns").last() {
      Some(turn) => json_string(turn, "status", default=listing_status)
      None => listing_status
    }
  } else {
    listing_status
  }
  let workspace_id = if canonical {
    json_string(
      conversation,
      "workspace_id",
      default=json_string(row, "workspace_id", default=""),
    )
  } else {
    json_string(row, "workspace_id", default="")
  }
  let workspace_name = if canonical {
    json_string(
      conversation,
      "workspace_name",
      default=json_string(row, "workspace_name", default=""),
    )
  } else {
    json_string(row, "workspace_name", default="")
  }
  let base = @mooncode.native_runtime_session_projection(book_root, session_id)
  let base = match json_object_field(row, "runtime_binding_status") {
    Some(status) =>
      mooncode_session_with_field(base, "runtime_binding_status", status)
    None => base
  }
  let session = base
    |> mooncode_session_with_field(
      "title",
      ToJson::to_json(json_string(row, "title", default=session_id)),
    )
    |> mooncode_session_with_field(
      "workspace_id",
      ToJson::to_json(workspace_id),
    )
    |> mooncode_session_with_field(
      "workspace_name",
      ToJson::to_json(workspace_name),
    )
    |> mooncode_session_with_field("cwd", ToJson::to_json(book_root))
    |> mooncode_session_with_field("status", ToJson::to_json(execution_status))
    |> mooncode_session_with_field(
      "model",
      ToJson::to_json(json_string(row, "model", default="")),
    )
    |> mooncode_session_with_field(
      "queued_count",
      ToJson::to_json(json_int(row, "queued_count", default=0)),
    )
    |> mooncode_session_with_field(
      "updated_at",
      ToJson::to_json(json_string(row, "updated_at", default="")),
    )
    |> mooncode_session_with_field(
      "last_message",
      ToJson::to_json(json_string(row, "last_message", default="")),
    )
  if canonical {
    mooncode_session_with_field(session, "mooncode_conversation", conversation)
  } else {
    session
  }
}

///|
fn moonclaw_runtime_record_conversation(record : Json) -> Json {
  json_object_field_or_empty(record, "mooncode_conversation")
}

///|
fn moonclaw_runtime_record_conversation_belongs_to_session(
  conversation : Json,
  session_id : String,
) -> Bool {
  json_string(conversation, "kind", default="") == @mooncode.conversation_kind() &&
  session_id != "" &&
  json_string(conversation, "session_id", default="") == session_id
}

///|
async fn moonclaw_runtime_session_listing_rows(
  workspace_root : String,
) -> Array[Json] {
  match moonclaw_runtime_session_listing_result(workspace_root) {
    Ok(rows) => rows
    Err(_) => []
  }
}

///|
async fn moonclaw_runtime_session_listing_result(
  workspace_root : String,
  archived~ : Bool = false,
  workspace_id~ : String = "",
) -> Result[Array[Json], String] {
  // Session selection, watch and the sidebar all resolve ownership through
  // the same listing. Share overlapping reads only, never a completed result.
  let scope = if archived { "archived" } else { "active" }
  share_session_listing(workspace_root, workspace_id, scope, () => {
    read_moonclaw_session_listing(workspace_root, archived~, workspace_id~)
  })
}

///|
async fn read_moonclaw_session_listing(
  workspace_root : String,
  archived~ : Bool,
  workspace_id~ : String,
) -> Result[Array[Json], String] {
  let workspaces = discover_workspaces(workspace_root)
  let book_root = if workspace_id == "" {
    workspace_root
  } else {
    guard workspaces.filter(book => book.id == workspace_id).get(0)
      is Some(book) else {
      return Ok([])
    }
    book.root_path
  }
  let daemon = ensure_moonclaw_daemon_running(
    workspace_root,
    action="list-sessions",
  )
  if !json_bool(daemon, "running", default=false) {
    if !archived {
      let offline = moonclaw_offline_persisted_listing_rows(
        workspace_root, book_root, workspace_id, workspaces,
      )
      if !offline.is_empty() {
        return Ok(offline)
      }
    }
    return Err(
      json_string(
        daemon,
        "message",
        default="MoonClaw session listing is unavailable",
      ),
    )
  }
  let endpoint = if archived {
    @mooncode.moonclaw_native_archived_session_listing_endpoint(
      book_root,
      include_books=workspace_id == "",
    )
  } else {
    @mooncode.moonclaw_native_session_listing_endpoint(
      book_root,
      include_books=workspace_id == "",
    )
  }
  // A cold suite query can traverse hundreds of books. The short health
  // probe is separate from this read, which can legitimately take longer.
  let listing = @async.with_timeout(
    if workspace_id == "" {
      90000
    } else {
      30000
    },
    () => moonclaw_get_json(daemon, endpoint),
  ) catch {
    _ => return Err("MoonClaw session listing timed out")
  }
  let native_rows = match listing {
    Ok(payload) =>
      match @mooncode.runtime_session_listing_rows(payload) {
        Ok(rows) => rows
        Err(error) => return Err(error)
      }
    Err(error) => return Err(error)
  }
  Ok(
    native_rows.map(row => {
      moonclaw_runtime_listing_row_with_workspace(row, workspaces)
    }),
  )
}

///|
fn moonclaw_runtime_listing_row_with_workspace(
  row : Json,
  workspaces : Array[@desk.DeskWorkspace],
) -> Json {
  let row_root = @pathx.normalize(
    json_string(
      row,
      "workspace_root",
      default=json_string(row, "book_root", default=""),
    ),
  )
  for workspace in workspaces {
    if row_root == @pathx.normalize(workspace.root_path) {
      return row
        |> mooncode_session_with_field(
          "workspace_id",
          ToJson::to_json(workspace.id),
        )
        |> mooncode_session_with_field(
          "workspace_name",
          ToJson::to_json(workspace.name),
        )
    }
  }
  row
  |> mooncode_session_with_field("workspace_id", ToJson::to_json(""))
  |> mooncode_session_with_field("workspace_name", ToJson::to_json(""))
}

///|
fn moonclaw_offline_conversations_dir(workspace_root : String) -> String {
  @pathx.join(
    workspace_context(workspace_root).state_dir,
    "products/moonclaw/conversations",
  )
}

///|
async fn moonclaw_offline_persisted_listing_rows(
  workspace_root : String,
  book_root : String,
  workspace_id : String,
  workspaces : Array[@desk.DeskWorkspace],
) -> Array[Json] {
  let dir = moonclaw_offline_conversations_dir(workspace_root)
  if !is_directory(dir) {
    return []
  }
  let normalized_filter = @pathx.normalize(book_root)
  let rows : Array[Json] = []
  for name in read_directory_names(dir, include_hidden=false) {
    if !name.has_suffix(".json") {
      continue
    }
    let path = @pathx.join(dir, name)
    let raw = @fs.read_file(path).text() catch { _ => continue }
    let parsed = @json.parse(raw) catch { _ => continue }
    let source_kind = json_string(parsed, "source_kind", default="")
    if source_kind == "moondesk.general" {
      continue
    }
    let session_id = json_string(parsed, "id", default="")
    if session_id == "" {
      continue
    }
    let cwd = @pathx.normalize(json_string(parsed, "cwd", default=""))
    if workspace_id != "" && cwd != normalized_filter {
      continue
    }
    let title = json_string(parsed, "name", default=session_id)
    let updated_at = json_string(
      parsed,
      "updated_at",
      default=json_int(parsed, "updated_at", default=0).to_string(),
    )
    let row : Json = {
      "id": session_id,
      "title": title,
      "updated_at": updated_at,
      "workspace_root": cwd,
      "book_root": cwd,
      "cwd": cwd,
      "status": "durable",
      "model": "",
      "queued_count": 0,
      "last_message": title,
      "mooncode_runtime_session_id": session_id,
      "source": "moonclaw",
      "protocol": @mooncode.protocol_version(),
      "component": "mooncode",
    }
    rows.push(moonclaw_runtime_listing_row_with_workspace(row, workspaces))
  }
  rows
}

///|
async fn moonclaw_offline_persisted_session_record(
  workspace_root : String,
  session_id : String,
  book_root : String,
) -> Json {
  let path = @pathx.join(
    moonclaw_offline_conversations_dir(workspace_root),
    session_id + ".json",
  )
  if !@fs.exists(path) {
    return Json::object({})
  }
  let raw = @fs.read_file(path).text() catch { _ => return Json::object({}) }
  let parsed = @json.parse(raw) catch { _ => return Json::object({}) }
  if json_string(parsed, "id", default="") != session_id {
    return Json::object({})
  }
  let cwd = @pathx.normalize(json_string(parsed, "cwd", default=book_root))
  let title = json_string(parsed, "name", default=session_id)
  let updated_at = json_string(
    parsed,
    "updated_at",
    default=json_int(parsed, "updated_at", default=0).to_string(),
  )
  let events = json_array_items(parsed, "events")
  let turns : Array[Json] = []
  let mut pending_user = ""
  let mut pending_user_id = ""
  let mut first_prompt = ""
  let mut turn_index = 0
  let build_turn = fn(
    idx : Int32,
    user_id : String,
    user_text : String,
    assistant_id : String,
    assistant_text : String,
  ) -> Json {
    let tid = "turn-\{idx}"
    let user_json : Json = if user_text == "" {
      Json::null()
    } else {
      {
        "item_id": if user_id == "" {
          "user-\{idx}"
        } else {
          user_id
        },
        "role": "user",
        "content": user_text,
        "status": "durable",
        "command_id": tid,
        "client_turn_id": tid,
      }
    }
    let assistant_json : Json = if assistant_text == "" {
      Json::null()
    } else {
      {
        "item_id": if assistant_id == "" {
          "assistant-\{idx}"
        } else {
          assistant_id
        },
        "role": "assistant",
        "content": assistant_text,
        "status": "durable",
        "command_id": tid,
        "client_turn_id": tid,
      }
    }
    {
      "kind": @mooncode.conversation_turn_kind(),
      "turn_id": tid,
      "client_turn_id": tid,
      "command_id": tid,
      "ordinal": idx,
      "status": "durable",
      "started_at": updated_at,
      "updated_at": updated_at,
      "user": user_json,
      "work": { "steps": [] },
      "assistant": assistant_json,
    }
  }
  for event in events {
    let ev_id = json_string(event, "id", default="ev-\{turn_index}")
    let desc = json_object_field_or_empty(event, "desc")
    let msg = json_string(desc, "msg", default="")
    let content = json_string(desc, "content", default="")
    if msg == "UserMessage" {
      if pending_user != "" {
        turn_index += 1
        turns.push(
          build_turn(turn_index, pending_user_id, pending_user, "", ""),
        )
      }
      pending_user = content
      pending_user_id = ev_id
      if first_prompt == "" {
        first_prompt = content
      }
    } else if msg == "AssistantMessage" {
      turn_index += 1
      turns.push(
        build_turn(turn_index, pending_user_id, pending_user, ev_id, content),
      )
      pending_user = ""
      pending_user_id = ""
    }
  }
  if pending_user != "" {
    turn_index += 1
    turns.push(build_turn(turn_index, pending_user_id, pending_user, "", ""))
  }
  {
    "session_id": session_id,
    "book_root": cwd,
    "custom_title": title,
    "event_count": events.length(),
    "snapshot": {
      "first_user_prompt": first_prompt,
      "last_updated": updated_at,
    },
    "mooncode_conversation": {
      "kind": @mooncode.conversation_kind(),
      "protocol": @mooncode.protocol_version(),
      "contract_id": @mooncode.conversation_contract_id(),
      "session_id": session_id,
      "workspace_id": "",
      "workspace_name": "",
      "turn_count": turns.length(),
      "revision": "1",
      "last_sequence": events.length().to_string(),
      "source_event_count": events.length(),
      "turns": Json::array(turns),
    },
  }
}
