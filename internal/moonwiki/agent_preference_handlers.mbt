///|
const AgentPreferenceMaxRecords : Int32 = 256

///|
const AgentPreferenceMaxDetailChars : Int32 = 4000

///|
let agent_preference_write_mutex : @async.Mutex = Mutex()

///|
fn agent_preference_previous(records : Array[Json], id : String) -> Json? {
  if id == "" {
    return None
  }
  for record in records {
    if json_string(record, "id", default="") == id {
      return Some(record)
    }
  }
  None
}

///|
fn agent_preference_visible(record : Json, workspace_id : String) -> Bool {
  let scope = json_string(record, "scope", default="workspace")
  scope == "global" ||
  (
    scope == "workspace" &&
    json_string(record, "workspace_id", default="") == workspace_id
  )
}

///|
async fn agent_preferences_for_workspace(
  workspace_root : String,
  workspace_id : String,
) -> Array[Json] {
  read_json_array_file(agent_preferences_path(workspace_root)).filter(record => {
    agent_preference_visible(record, workspace_id)
  })
}

///|
async fn moonclaw_preferences_for_prompt(
  workspace_root : String,
  workspace_id : String,
) -> Json {
  let lines : Array[String] = []
  let ids : Array[Json] = []
  for record in agent_preferences_for_workspace(workspace_root, workspace_id) {
    if json_bool(record, "enabled", default=true) {
      let label = json_string(record, "label", default="Preference")
      let detail = json_string(record, "detail", default="")
      if detail != "" {
        lines.push("- " + label + ": " + detail)
        ids.push(ToJson::to_json(json_string(record, "id", default="")))
        if lines.length() >= 40 {
          break
        }
      }
    }
  }
  for learned in accepted_learning_for_prompt(workspace_root, workspace_id) {
    if lines.length() >= 40 {
      break
    }
    lines.push(learned)
  }
  {
    "context": lines.join("\n"),
    "count": lines.length(),
    "ids": Json::array(ids),
  }
}

///|
async fn handle_agent_preferences(
  workspace_root : String,
  request_path : String,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  let workspace_id = decode_query_value(
      query_value(request_path, "workspace_id").unwrap_or(""),
    )
    .trim()
    .to_owned()
  if workspace_id == "" {
    send_api_error(
      conn, method_, 400, "Bad Request", "workspace_id is required",
    )
    return
  }
  send_json(conn, method_, {
    "contract": "moondesk.agent_preferences.v1",
    "workspace_id": workspace_id,
    "preferences": Json::array(
      agent_preferences_for_workspace(workspace_root, workspace_id),
    ),
  })
}

///|
async fn handle_save_agent_preference(
  workspace_root : String,
  body : &@io.Reader,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  let payload = match read_json_body(body) {
    Some(value) => value
    None => {
      send_api_error(conn, method_, 400, "Bad Request", "Invalid JSON body")
      return
    }
  }
  let workspace_id = json_string(payload, "workspace_id", default="")
    .trim()
    .to_owned()
  let label = json_string(payload, "label", default="").trim().to_owned()
  let scope = json_string(payload, "scope", default="workspace")
  let kind = json_string(payload, "kind", default="preference")
  let explicit = json_string(payload, "id", default="").trim().to_owned()
  let id = if explicit == "" {
    agent_preference_id(workspace_id, scope, kind, label)
  } else {
    explicit
  }
  let action = json_string(payload, "action", default="upsert")
  let path = agent_preferences_path(workspace_root)
  agent_preference_write_mutex.acquire()
  defer agent_preference_write_mutex.release()
  let records = read_json_array_file(path)
  let previous = agent_preference_previous(records, id)
  if workspace_id == "" ||
    (previous is Some(value) && !agent_preference_visible(value, workspace_id)) {
    send_api_error(
      conn, method_, 404, "Not Found", "Preference unavailable for this MoonBook",
    )
    return
  }
  let previous_revision = match previous {
    Some(record) => json_int(record, "revision", default=0)
    None => 0
  }
  let expected_revision = json_int(
    payload,
    "expected_revision",
    default=previous_revision,
  )
  if expected_revision != previous_revision {
    send_api_json_error(conn, method_, 409, "Conflict", {
      "contract": "moondesk.agent_preference.v1",
      "error": "revision_conflict",
      "message": "The preference changed on another client",
      "preference": previous.unwrap_or(Json::null()),
    })
    return
  }
  if action == "forget" {
    let next = records.filter(record => {
      json_string(record, "id", default="") != id
    })
    write_preference_records(path, next)
    send_json(conn, method_, { "forgotten": true, "id": id })
    return
  }
  let detail = json_string(payload, "detail", default="").trim().to_owned()
  if workspace_id == "" ||
    label == "" ||
    detail == "" ||
    detail.length() > AgentPreferenceMaxDetailChars ||
    !["global", "workspace"].contains(scope) ||
    !["preference", "glossary", "name", "convention"].contains(kind) {
    send_api_error(
      conn, method_, 400, "Bad Request", "Preference fields are invalid",
    )
    return
  }
  let old_source = mooncode_output_field(
    previous.unwrap_or(Json::null()),
    "source",
  )
  let source = if old_source is Object(_) {
    old_source
  } else {
    mooncode_output_field(payload, "source")
  }
  if source is Object(_) {
    let version = mooncode_output_text(source, "version_id")
    let file = mooncode_output_text(source, "path")
    guard scope == "workspace" &&
      version != "" &&
      find_workspace(workspace_root, workspace_id) is Some(book) &&
      work_version_read(book.root_path, file, version) is Some(_) else {
      send_api_error(
        conn, method_, 400, "Bad Request", "Review the saved revision in this MoonBook",
      )
      return
    }
  }
  let record : Json = {
    "id": id,
    "source": source,
    "contract": "moondesk.agent_preference.v1",
    "workspace_id": workspace_id,
    "scope": scope,
    "kind": kind,
    "label": label,
    "detail": detail,
    "enabled": json_bool(payload, "enabled", default=true),
    "revision": previous_revision + 1,
    "updated_at": @async.now().to_string(),
  }
  if previous is None && records.length() >= AgentPreferenceMaxRecords {
    send_api_error(
      conn, method_, 400, "Bad Request", "Remove an unused preference before adding another",
    )
    return
  }
  let next = [
    record,
    ..records.filter(item => mooncode_output_text(item, "id") != id),
  ]
  write_preference_records(path, next)
  send_json(conn, method_, record)
}

///|
/// Use the full Unicode identity, including the book and convention.
fn agent_preference_id(
  book : String,
  scope : String,
  kind : String,
  label : String,
) -> String {
  "agent-preference-" +
  work_digest(ToJson::to_json([book, scope, kind, label]).stringify())
}
