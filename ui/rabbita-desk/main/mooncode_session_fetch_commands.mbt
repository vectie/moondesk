///|
fn fetch_mooncode_sessions_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
) -> @rabbita.Cmd {
  if workspace_id != "" {
    return fetch_active_mooncode_sessions_cmd(dispatch, workspace_id)
  }
  @rabbita.batch([
    fetch_active_mooncode_sessions_cmd(dispatch, ""),
    fetch_archived_mooncode_sessions_cmd(dispatch),
  ])
}

///|
fn decode_mooncode_session_listing(
  payload : Json,
) -> Result[Array[MoonCodeSession], String] {
  match @mooncode_core.decode_mooncode_session_listing(payload) {
    Ok(summaries) =>
      Ok(
        summaries.map(summary => {
          mooncode_local_session_from_summary(summary, None)
        }),
      )
    Err(UnsupportedVersion(version)) =>
      Err("Unsupported MoonCode session listing contract version \{version}")
    Err(Malformed(error)) => Err(error)
    Err(_) => Err("Invalid MoonCode session listing")
  }
}

///|
fn mooncode_local_session_from_summary(
  summary : @mooncode_core.MoonCodeSessionSummary,
  conversation : @mooncode_core.MoonCodeConversation?,
) -> MoonCodeSession {
  let local_summary = match summary.extensions.get("mooncode_summary") {
    Some(value) =>
      @json.from_json(value) catch {
        _ => { event_count: 0, verified_test_count: 0, pending_diff_count: 0, }
      }
    None => { event_count: 0, verified_test_count: 0, pending_diff_count: 0, }
  }
  let runtime_detail = match summary.extensions.get("mooncode_runtime_detail") {
    Some(String(value)) => Some(value)
    _ => None
  }
  let canonical_unchanged = match
    summary.extensions.get("canonical_unchanged") {
    Some(True) => Some(true)
    Some(False) => Some(false)
    _ => None
  }
  {
    id: summary.id.to_string(),
    workspace_id: summary.workspace_id,
    workspace_name: summary.workspace_name,
    cwd: summary.cwd,
    source: summary.source,
    mooncode_runtime_session_id: summary.runtime_session_id,
    title: summary.title,
    updated_at: summary.updated_at,
    model: summary.model,
    status: summary.status.to_string(),
    queued_count: summary.queued_count,
    last_message: summary.last_message,
    mooncode_runtime_detail: runtime_detail,
    mooncode_conversation: conversation,
    mooncode_summary: local_summary,
    canonical_unchanged,
    archived: summary.archived,
  }
}

///|
fn decode_mooncode_selected_session(
  payload : Json,
) -> Result[MoonCodeSession, String] {
  match payload {
    Object(fields) =>
      match (fields.get("id"), fields.get("message")) {
        (None, Some(String(message))) => return Err(message)
        _ => ()
      }
    _ => ()
  }
  match @mooncode_core.decode_mooncode_selected_session(payload) {
    Ok(summary) => {
      let conversation_payload = match payload {
        Object(fields) =>
          fields.get("mooncode_conversation").unwrap_or(Json::null())
        _ => Json::null()
      }
      let conversation = match
        @mooncode_core.decode_mooncode_conversation(conversation_payload) {
        Err(Absent) => None
        Ok(value) => Some(value)
        Err(UnsupportedProtocol(protocol)) =>
          return Err("Unsupported MoonCode conversation protocol \{protocol}")
        Err(UnsupportedContract(contract)) =>
          return Err("Unsupported MoonCode conversation contract \{contract}")
        Err(Stale(revision~, current_revision~)) =>
          return Err(
            "Stale MoonCode conversation revision \{revision} < \{current_revision}",
          )
        Err(Malformed(error)) => return Err(error)
        Err(UnsupportedVersion(version)) =>
          return Err("Unsupported MoonCode version \{version}")
      }
      Ok(mooncode_local_session_from_summary(summary, conversation))
    }
    Err(UnsupportedVersion(version)) =>
      Err("Unsupported MoonCode selected session contract version \{version}")
    Err(Malformed(error)) => Err(error)
    Err(_) => Err("Invalid MoonCode selected session")
  }
}

///|
// Large snapshots mostly contain long escaped strings. Let the browser
// decode them once, then pass ordinary MoonBit JSON to the protocol codecs.
fn mooncode_parse_snapshot(text : String) -> Json raise {
  mooncode_convert_snapshot(@js.Value::from_json_string(text), [])
}

///|
fn mooncode_convert_snapshot(
  root : @js.Value,
  previous : Array[Json],
) -> Json raise {
  let array = @bridge.global("Array")
  let object = @bridge.global("Object")
  let turns = @bridge.get(
    @bridge.get(@bridge.get(root, "snapshot"), "mooncode_conversation"),
    "turns",
  )
  fn convert(value : @js.Value, depth : Int32) -> Json raise {
    if depth > 256 {
      fail("Conversation data is too deeply nested")
    }
    if value.is_string() {
      return Json::string(value.cast())
    }
    if value.is_null() {
      return Json::null()
    }
    if value.is_bool() {
      return Json::boolean(value.cast())
    }
    if value.is_number() {
      return Json::number(value.cast())
    }
    if @bridge.truth(@bridge.call(array, "isArray", [value])) {
      let n : Int32 = value.get_with_string("length")
      let items = Array(capacity=n)
      if physical_equal(value, turns) {
        for i in 0..<n {
          let turn : @js.Value = value.get_with_index(i)
          // Undefined is an out-of-band worker marker. JSON null must
          // always reach the decoder, even if this position used to be valid.
          if turn.is_undefined() {
            guard previous.get(i) is Some(old) else {
              fail("Missing watch turn")
            }
            items.push(old)
          } else {
            items.push(convert(turn, depth + 1))
          }
        }
        return Json::array(items)
      }
      for i in 0..<n {
        items.push(convert(value.get_with_index(i), depth + 1))
      }
      return Json::array(items)
    }
    let keys = @bridge.call(object, "keys", [value])
    let n : Int32 = keys.get_with_string("length")
    let fields : Map[String, Json] = Map([], capacity=n)
    for i in 0..<n {
      let key : String = keys.get_with_index(i)
      fields[key] = convert(value.get_with_string(key), depth + 1)
    }
    Json::object(fields)
  }
  convert(root, 0)
}

///|
fn mooncode_decode_session_text(
  text : String,
) -> Result[MoonCodeSession, String] {
  let payload = mooncode_parse_snapshot(text) catch {
    error => return Err("Invalid MoonCode response: \{error}")
  }
  decode_mooncode_selected_session(payload)
}

///|
fn fetch_mooncode_selected_session_cmd(
  dispatch : Dispatch[Msg],
  session_id : String,
) -> @rabbita.Cmd {
  @http.get(@desk.mooncode_session_url(session_id)).expect_text(result => {
    let decoded = match result {
      Ok(text) => mooncode_decode_session_text(text)
      Err(error) => Err(error.to_string())
    }
    dispatch(LoadedMoonCodeSelectedSession(session_id, decoded))
  })
}

///|
fn fetch_active_mooncode_sessions_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
) -> @rabbita.Cmd {
  @http.get(@desk.mooncode_session_listing_url(workspace_id)).expect_json(result => {
    let decoded = match result {
      Ok(payload) => decode_mooncode_session_listing(payload)
      Err(error) => Err(error.to_string())
    }
    if workspace_id == "" {
      dispatch(LoadedMoonCodeSessions(decoded))
    } else {
      dispatch(LoadedBookSessions(workspace_id, decoded))
    }
  })
}

///|
fn fetch_archived_mooncode_sessions_cmd(
  dispatch : Dispatch[Msg],
) -> @rabbita.Cmd {
  @http.get(@desk.mooncode_archived_session_listing_url()).expect_json(result => {
    let decoded = match result {
      Ok(payload) => decode_mooncode_session_listing(payload)
      Err(error) => Err(error.to_string())
    }
    dispatch(LoadedMoonCodeArchivedSessions(decoded))
  })
}
