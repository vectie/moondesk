///|
#derive(Debug, Eq)
pub(all) struct MoonCodeMessage {
  item_id : String
  role : String
  content : String
  status : String
  command_id : String
  client_turn_id : String
  extensions : Map[String, Json]
}

///|
#derive(Debug, Eq)
pub(all) struct MoonCodeTurn {
  kind : String
  turn_id : String
  client_turn_id : String
  command_id : String
  ordinal : Int32
  status : String
  started_at : String
  updated_at : String
  user : MoonCodeMessage?
  work : MoonCodeWork
  approvals : Array[MoonCodeApproval]
  assistant : MoonCodeMessage?
  extensions : Map[String, Json]
}

///|
#derive(Debug, Eq)
pub(all) struct MoonCodeConversation {
  kind : String
  protocol : String
  contract_id : String
  session_id : String
  workspace_id : String
  workspace_name : String
  turn_count : Int32
  revision : String
  last_sequence : String
  source_event_count : Int32
  turns : Array[MoonCodeTurn]
  extensions : Map[String, Json]
}

///|
fn conversation_string(fields : Map[String, Json], key : String) -> String? {
  match fields.get(key) {
    Some(String(value)) => Some(value)
    _ => None
  }
}

///|
fn conversation_optional_string(
  fields : Map[String, Json],
  key : String,
  default : String,
) -> String? {
  match fields.get(key) {
    None => Some(default)
    Some(String(value)) => Some(value)
    _ => None
  }
}

///|
fn canonical_decimal_is_valid(value : String) -> Bool {
  if value == "0" {
    return true
  }
  if value == "" || value[0] == '0' {
    return false
  }
  for code in value {
    if code < '0' || code > '9' {
      return false
    }
  }
  true
}

///|
fn canonical_decimal_compare(left : String, right : String) -> Int32 {
  if left.length() < right.length() {
    -1
  } else if left.length() > right.length() {
    1
  } else {
    left.compare(right)
  }
}

///|
fn conversation_optional_int(
  fields : Map[String, Json],
  key : String,
  default : Int32,
) -> Int32? {
  match fields.get(key) {
    None => Some(default)
    Some(Number(value, ..)) => Some(value.to_int())
    _ => None
  }
}

///|
fn conversation_extensions(
  fields : Map[String, Json],
  known : Array[String],
) -> Map[String, Json] {
  let extensions : Map[String, Json] = Map([])
  for key, value in fields {
    if !known.contains(key) {
      extensions[key] = value
    }
  }
  extensions
}

///|
fn decode_conversation_message(
  value : Json,
  expected_role : String,
) -> Result[MoonCodeMessage?, String] {
  if value is Null {
    return Ok(None)
  }
  guard value is Object(fields) else {
    return Err("conversation message must be an object or null")
  }
  // MoonClaw v2 uses {} for a not-yet-emitted assistant slot while a model
  // turn is running. Treat that exact empty placeholder as absent; a partial
  // non-empty message still fails validation below.
  if fields.is_empty() {
    return Ok(None)
  }
  guard conversation_string(fields, "item_id") is Some(item_id) else {
    return Err("conversation message item_id must be a string")
  }
  guard conversation_string(fields, "status") is Some(status) else {
    return Err("conversation message status must be a string")
  }
  guard conversation_optional_string(fields, "role", expected_role)
    is Some(role) else {
    return Err("conversation message role must be a string")
  }
  guard role == expected_role else {
    return Err("conversation message role is invalid")
  }
  guard conversation_optional_string(fields, "content", "") is Some(content) else {
    return Err("conversation message content must be a string")
  }
  let optional = ["command_id", "client_turn_id"]
  let values : Array[String] = []
  for key in optional {
    guard conversation_optional_string(fields, key, "") is Some(value) else {
      return Err("conversation message \{key} must be a string")
    }
    values.push(value)
  }
  Ok(
    Some({
      item_id,
      role,
      content,
      status,
      command_id: values[0],
      client_turn_id: values[1],
      extensions: conversation_extensions(fields, [
        "item_id", "role", "content", "status", "command_id", "client_turn_id",
      ]),
    }),
  )
}

///|
#warnings("-unused_value")
fn decode_conversation_approvals(
  work : Json,
  session_id : String,
  command_id : String,
) -> Result[Array[MoonCodeApproval], String] {
  let approvals : Array[MoonCodeApproval] = []
  guard work is Object(work_fields) else { return Ok(approvals) }
  guard work_fields.get("steps") is Some(Array(steps)) else {
    return Ok(approvals)
  }
  for step in steps {
    guard step is Object(step_fields) else { continue }
    guard step_fields.get("evidence") is Some(evidence) else { continue }
    guard evidence is Object(evidence_fields) else { continue }
    guard evidence_fields.get("kind") is Some(String("approval")) else {
      continue
    }
    match decode_mooncode_approval(evidence, session_id, command_id) {
      Ok(approval) => approvals.push(approval)
      Err(Malformed(message)) => return Err(message)
      Err(_) => return Err("approval evidence is invalid")
    }
  }
  Ok(approvals)
}

///|
fn decode_conversation_turn(
  value : Json,
  session_id : String,
) -> Result[MoonCodeTurn, String] {
  guard value is Object(fields) else {
    return Err("conversation turn must be an object")
  }
  let required = ["kind", "turn_id", "client_turn_id", "command_id", "status"]
  let values : Array[String] = []
  for key in required {
    guard conversation_string(fields, key) is Some(value) else {
      return Err("conversation turn \{key} must be a string")
    }
    values.push(value)
  }
  guard values[0] == conversation_turn_kind() else {
    return Err("conversation turn kind is invalid")
  }
  guard fields.get("ordinal") is Some(Number(raw_ordinal, ..)) else {
    return Err("conversation turn ordinal must be a number")
  }
  let ordinal = raw_ordinal.to_int()
  guard conversation_optional_string(fields, "started_at", "")
    is Some(started_at) else {
    return Err("conversation turn started_at must be a string")
  }
  guard conversation_optional_string(fields, "updated_at", "")
    is Some(updated_at) else {
    return Err("conversation turn updated_at must be a string")
  }
  guard fields.get("user") is Some(user_value) else {
    return Err("conversation turn user is required")
  }
  guard fields.get("work") is Some(work) else {
    return Err("conversation turn work is required")
  }
  guard fields.get("assistant") is Some(assistant_value) else {
    return Err("conversation turn assistant is required")
  }
  let user = match decode_conversation_message(user_value, "user") {
    Ok(message) => message
    Err(error) => return Err(error)
  }
  let assistant = match
    decode_conversation_message(assistant_value, "assistant") {
    Ok(message) => message
    Err(error) => return Err(error)
  }
  let work_codec = match decode_work_codec(work, session_id, values[3]) {
    Ok(value) => value
    Err(message) => return Err(message)
  }
  let approvals = work_codec.value.evidence.filter_map(item => item.approval)
  Ok({
    kind: values[0],
    turn_id: values[1],
    client_turn_id: values[2],
    command_id: values[3],
    ordinal,
    status: values[4],
    started_at,
    updated_at,
    user,
    work: work_codec.value,
    approvals,
    assistant,
    extensions: conversation_extensions(fields, [
      "kind", "turn_id", "client_turn_id", "command_id", "ordinal", "status", "started_at",
      "updated_at", "user", "work", "assistant",
    ]),
  })
}

///|
pub fn decode_mooncode_conversation(
  payload : Json,
  current_revision~ : String = "0",
) -> Result[MoonCodeConversation, MoonCodeFailure] {
  decode_conversation_snapshot(payload, current_revision, None)
}

///|
fn decode_conversation_snapshot(
  payload : Json,
  current_revision : String,
  previous : MoonCodeWatchDecoder?,
) -> Result[MoonCodeConversation, MoonCodeFailure] {
  if payload is Null {
    return Err(Absent)
  }
  guard payload is Object(fields) else {
    return Err(Malformed("conversation must be an object or null"))
  }
  guard conversation_string(fields, "protocol") is Some(protocol) else {
    return Err(Malformed("conversation protocol must be a string"))
  }
  if protocol != protocol_version() {
    return Err(UnsupportedProtocol(protocol))
  }
  guard conversation_string(fields, "contract_id") is Some(contract_id) else {
    return Err(Malformed("conversation contract_id must be a string"))
  }
  if contract_id != conversation_contract_id() {
    return Err(UnsupportedContract(contract_id))
  }
  guard conversation_string(fields, "kind") is Some(kind) else {
    return Err(Malformed("conversation kind must be a string"))
  }
  guard kind == conversation_kind() else {
    return Err(Malformed("conversation kind is invalid"))
  }
  guard conversation_string(fields, "session_id") is Some(session_id) else {
    return Err(Malformed("conversation session_id must be a string"))
  }
  guard fields.get("revision") is Some(String(revision)) &&
    canonical_decimal_is_valid(revision) else {
    return Err(
      Malformed("conversation revision must be a canonical decimal string"),
    )
  }
  if canonical_decimal_compare(revision, current_revision) < 0 {
    return Err(Stale(revision~, current_revision~))
  }
  let optional_strings = ["workspace_id", "workspace_name"]
  let string_values : Array[String] = []
  for key in optional_strings {
    guard conversation_optional_string(fields, key, "") is Some(value) else {
      return Err(Malformed("conversation \{key} must be a string"))
    }
    string_values.push(value)
  }
  let optional_ints = ["turn_count", "source_event_count"]
  let int_values : Array[Int32] = []
  for key in optional_ints {
    guard conversation_optional_int(fields, key, 0) is Some(value) else {
      return Err(Malformed("conversation \{key} must be a number"))
    }
    int_values.push(value)
  }
  guard fields.get("last_sequence") is Some(String(last_sequence)) &&
    canonical_decimal_is_valid(last_sequence) else {
    return Err(
      Malformed("conversation last_sequence must be a canonical decimal string"),
    )
  }
  guard fields.get("turns") is Some(Array(raw_turns)) else {
    return Err(Malformed("conversation turns must be an array"))
  }
  let turns : Array[MoonCodeTurn] = []
  for i, value in raw_turns {
    // The worker reuses a JSON object only after comparing every field.
    // An equal turn ID alone says nothing about edits to earlier evidence.
    if previous is Some(cache) &&
      cache.previous is Some((id, raw, decoded)) &&
      id == session_id &&
      i < raw.length() &&
      physical_equal(raw[i], value) {
      turns.push(decoded[i])
      continue
    }
    match decode_conversation_turn(value, session_id) {
      Ok(turn) => turns.push(turn)
      Err(error) => return Err(Malformed(error))
    }
  }
  Ok({
    kind,
    protocol,
    contract_id,
    session_id,
    workspace_id: string_values[0],
    workspace_name: string_values[1],
    turn_count: int_values[0],
    revision,
    last_sequence,
    source_event_count: int_values[1],
    turns,
    extensions: conversation_extensions(fields, [
      "kind", "protocol", "contract_id", "session_id", "workspace_id", "workspace_name",
      "turn_count", "revision", "last_sequence", "source_event_count", "turns",
    ]),
  })
}

///|
fn encode_mooncode_message(message : MoonCodeMessage?) -> Json {
  match message {
    None => Json::null()
    Some(message) => {
      let fields = message.extensions.copy()
      fields["item_id"] = ToJson::to_json(message.item_id)
      fields["role"] = ToJson::to_json(message.role)
      fields["content"] = ToJson::to_json(message.content)
      fields["status"] = ToJson::to_json(message.status)
      fields["command_id"] = ToJson::to_json(message.command_id)
      fields["client_turn_id"] = ToJson::to_json(message.client_turn_id)
      Json::object(fields)
    }
  }
}

///|
pub fn encode_mooncode_conversation(
  conversation : MoonCodeConversation,
) -> Json {
  let turns : Array[Json] = []
  for turn in conversation.turns {
    let fields = turn.extensions.copy()
    fields["kind"] = ToJson::to_json(turn.kind)
    fields["turn_id"] = ToJson::to_json(turn.turn_id)
    fields["client_turn_id"] = ToJson::to_json(turn.client_turn_id)
    fields["command_id"] = ToJson::to_json(turn.command_id)
    fields["ordinal"] = ToJson::to_json(turn.ordinal)
    fields["status"] = ToJson::to_json(turn.status)
    fields["started_at"] = ToJson::to_json(turn.started_at)
    fields["updated_at"] = ToJson::to_json(turn.updated_at)
    fields["user"] = encode_mooncode_message(turn.user)
    fields["work"] = encode_mooncode_work(turn.work)
    fields["assistant"] = encode_mooncode_message(turn.assistant)
    turns.push(Json::object(fields))
  }
  let fields = conversation.extensions.copy()
  fields["kind"] = ToJson::to_json(conversation.kind)
  fields["protocol"] = ToJson::to_json(conversation.protocol)
  fields["contract_id"] = ToJson::to_json(conversation.contract_id)
  fields["session_id"] = ToJson::to_json(conversation.session_id)
  fields["workspace_id"] = ToJson::to_json(conversation.workspace_id)
  fields["workspace_name"] = ToJson::to_json(conversation.workspace_name)
  fields["turn_count"] = ToJson::to_json(conversation.turn_count)
  fields["revision"] = ToJson::to_json(conversation.revision)
  fields["last_sequence"] = ToJson::to_json(conversation.last_sequence)
  fields["source_event_count"] = ToJson::to_json(
    conversation.source_event_count,
  )
  fields["turns"] = Json::array(turns)
  Json::object(fields)
}
