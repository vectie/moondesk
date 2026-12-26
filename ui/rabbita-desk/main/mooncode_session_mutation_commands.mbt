///|
fn create_mooncode_session_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Cmd {
  let prompt = if model.mooncode_images.is_empty() {
    trimmed_or(model.mooncode_prompt, mooncode_default_prompt(model))
  } else {
    model.mooncode_prompt.trim().to_owned()
  }
  let source = mooncode_draft_session_id(model)
  let client_turn_id = mooncode_client_turn_id(model, source, prompt)
  let submission : Json = {
    "action": "prompt",
    "workspace_id": model.selected_workspace_id,
    "title": mooncode_new_session_title(model),
    "message": prompt,
    "client_turn_id": client_turn_id,
    "model": mooncode_selected_runtime_model(model, None),
    "planner_reasoning_effort": model.mooncode_reasoning_effort,
    "web_search": model.mooncode_web_search,
    "context_path": mooncode_context_path(model),
  }
  let submission = mooncode_prompt_with_images(
    submission,
    prompt,
    model.mooncode_images,
  )
  let submission = mooncode_submission_with_task_intent(
    submission,
    model.mooncode_task_intent,
  )
  let encoded = match typed_mooncode_command_body(submission) {
    Ok(value) => value
    Err(error) => return dispatch(CreatedMoonCodeSession(source, Err(error)))
  }
  let body = mooncode_command_body_with_creation_fields(encoded, submission)
  @http.post(@desk.mooncode_sessions_url(""))
  .with_json(body)
  .expect_text(result => {
    let decoded = match result {
      Ok(text) => mooncode_decode_session_text(text)
      Err(error) => Err(error.to_string())
    }
    if decoded is Ok(session) {
      browser_code_context_submitted(
        model.selected_workspace_id,
        model.selected_mooncode_session_id,
        session.id,
        client_turn_id,
      )
    }
    dispatch(CreatedMoonCodeSession(source, decoded))
  })
}

///|
fn send_mooncode_composer_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  session : MoonCodeSession,
) -> @rabbita.Cmd {
  mooncode_session_command_cmd(
    dispatch,
    model,
    session,
    "prompt",
    message=model.mooncode_prompt.trim().to_owned(),
    images=model.mooncode_images,
  )
}

///|
fn send_mooncode_guidance_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  session : MoonCodeSession,
  message : String,
) -> @rabbita.Cmd {
  mooncode_session_command_cmd(
    dispatch,
    model,
    session,
    "steer",
    message~,
    guidance=true,
  )
}

///|
fn mooncode_session_command_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  session : MoonCodeSession,
  action : String,
  approval_id~ : String = "",
  context_path~ : String = "",
  message~ : String = "",
  force_preflight~ : Bool = false,
  target_command_id~ : String = "",
  tool_call_id~ : String = "",
  guidance~ : Bool = false,
  images~ : Array[Json] = [],
) -> @rabbita.Cmd {
  let target_path = if context_path == "" {
    mooncode_context_path(model)
  } else {
    context_path
  }
  let selected_model = mooncode_selected_runtime_model(model, Some(session))
  let client_turn_id = mooncode_client_turn_id(model, session.id, message)
  let submitted = if action == "prompt" { Some(client_turn_id) } else { None }
  let submission : Json = {
    "action": action,
    "message": message,
    "client_turn_id": client_turn_id,
    "model": selected_model,
    "planner_reasoning_effort": model.mooncode_reasoning_effort,
    "web_search": model.mooncode_web_search,
    "context_path": target_path,
    "force_preflight": force_preflight,
    "approval_id": approval_id,
    "target_command_id": target_command_id,
    "tool_call_id": tool_call_id,
  }
  let submission = if action == "prompt" {
    mooncode_prompt_with_images(submission, message, images)
  } else {
    submission
  }
  let submission = if action == "prompt" {
    mooncode_submission_with_task_intent(submission, model.mooncode_task_intent)
  } else {
    submission
  }
  let body = match typed_mooncode_command_body(submission) {
    Ok(value) => value
    Err(error) =>
      return dispatch(
        if guidance {
          CompletedMoonCodeGuidance(
            session.id,
            model.mooncode_prompt.trim().to_owned(),
            model.mooncode_draft_revision,
            Err(error),
          )
        } else {
          CompletedMoonCodeCommand(session.id, submitted, Err(error))
        },
      )
  }
  @http.post(@desk.mooncode_session_commands_url(session.id))
  .with_json(body)
  .expect_text(result => {
    let decoded = match result {
      Ok(text) => mooncode_decode_session_text(text)
      Err(error) => Err(error.to_string())
    }
    if decoded is Ok(_) && (action == "prompt" || guidance) {
      browser_code_context_submitted(
        model.selected_workspace_id,
        session.id,
        session.id,
        client_turn_id,
      )
    }
    dispatch(
      if guidance {
        CompletedMoonCodeGuidance(
          session.id,
          model.mooncode_prompt.trim().to_owned(),
          model.mooncode_draft_revision,
          decoded,
        )
      } else {
        CompletedMoonCodeCommand(session.id, submitted, decoded)
      },
    )
  })
}

///|
fn mooncode_prompt_with_images(
  submission : Json,
  message : String,
  images : Array[Json],
) -> Json {
  if images.is_empty() {
    return submission
  }
  let parts : Array[Json] = []
  if message != "" {
    parts.push({ "type": "text", "text": message })
  }
  for image in images {
    parts.push(image)
  }
  guard submission is Object(fields) else { return submission }
  let next = fields.copy()
  next["content_parts"] = Json::array(parts)
  Json::object(next)
}

///|
fn mooncode_session_approval_cmd(
  dispatch : Dispatch[Msg],
  session : MoonCodeSession,
  approval : @mooncode_core.MoonCodeApproval,
  decision : MoonCodeApprovalIntent,
) -> @rabbita.Cmd {
  guard approval
    is Pending(session_id~, approval_id~, target_command_id~, tool_call_id~, ..) &&
    session_id == session.id else {
    return dispatch(
      CompletedMoonCodeCommand(
        session.id,
        None,
        Err("Approval target is unavailable"),
      ),
    )
  }
  let action = (match decision {
    ApproveMoonCodeTool => @mooncode_core.MoonCodeCommandKind::ApproveTool
    RejectMoonCodeTool => RejectTool
  }).to_string()
  let body = match
    typed_mooncode_command_body({
      "action": action,
      "approval_id": approval_id,
      "target_command_id": target_command_id,
      "tool_call_id": tool_call_id,
    }) {
    Ok(value) => value
    Err(error) =>
      return dispatch(CompletedMoonCodeCommand(session.id, None, Err(error)))
  }
  @http.post(@desk.mooncode_session_commands_url(session.id))
  .with_json(body)
  .expect_text(result => {
    let decoded = match result {
      Ok(text) => mooncode_decode_session_text(text)
      Err(error) => Err(error.to_string())
    }
    dispatch(CompletedMoonCodeCommand(session.id, None, decoded))
  })
}

///|
fn typed_mooncode_command_body(submission : Json) -> Result[Json, String] {
  match @mooncode_core.decode_mooncode_command(submission) {
    Ok(command) => @mooncode_core.encode_mooncode_command(command)
    Err(error) => Err(error)
  }
}

///|
fn mooncode_command_body_with_creation_fields(
  encoded : Json,
  source : Json,
) -> Json {
  guard encoded is Object(encoded_fields) && source is Object(source_fields) else {
    return encoded
  }
  let fields = encoded_fields.copy()
  for key in ["workspace_id", "title"] {
    match source_fields.get(key) {
      Some(value) => fields[key] = value
      None => ()
    }
  }
  Json::object(fields)
}

///|
fn mooncode_client_turn_id(
  model : Model,
  session_id : String,
  content : String,
) -> String {
  mooncode_client_turn_id_with_page_nonce(
    browser_mooncode_page_nonce(),
    model,
    session_id,
    content,
  )
}

///|
fn mooncode_client_turn_id_with_page_nonce(
  page_nonce : String,
  model : Model,
  session_id : String,
  content : String,
) -> String {
  let seed = session_id +
    ":" +
    page_nonce +
    ":" +
    content.trim().to_owned() +
    ":" +
    model.mooncode_next_client_turn_index.to_string()
  @desk.stable_id("mooncode-client-turn", seed)
}

///|
#cfg(target="js")
fn browser_mooncode_page_nonce() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moondeskMoonCodePageNonce",
              ),
            ),
          ),
        ) {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moondeskMoonCodePageNonce",
          @bridge.alternative(
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "crypto"),
              "randomUUID",
              [],
            ),
            () => {
              @bridge.value(
                "page-" +
                @bridge.text(@bridge.call(@bridge.global("Date"), "now", [])) +
                "-" +
                @bridge.text(
                  @bridge.call(
                    @bridge.call(
                      @bridge.call(@bridge.global("Math"), "random", []),
                      "toString",
                      [@bridge.value(16)],
                    ),
                    "slice",
                    [@bridge.value(2)],
                  ),
                ) +
                "",
              )
            },
          ),
        )
        |> ignore
      }
      return @bridge.get(
        @bridge.global("globalThis"),
        "__moondeskMoonCodePageNonce",
      )
    }),
    [],
  ).cast()
}

///|
fn mooncode_selected_runtime_model(
  model : Model,
  session : MoonCodeSession?,
) -> String {
  let session_model = match session {
    Some(session) => session.model
    None => ""
  }
  let selected = trimmed_or(model.mooncode_model, session_model)
  if selected.has_prefix("moongate/") &&
    selected.length() > "moongate/".length() {
    selected
  } else {
    ""
  }
}

///|
fn mooncode_new_session_title(model : Model) -> String {
  let prompt = model.mooncode_prompt.trim().to_owned()
  if prompt != "" {
    return prompt
  }
  let draft_session_id = mooncode_draft_session_id(model)
  for row in model.mooncode_optimistic_rows {
    if row.session_id == draft_session_id && row.role == "user" {
      let content = row.content.trim().to_owned()
      if content != "" {
        return content
      }
    }
  }
  if model.selected_workspace_id == "" {
    "MoonCode - General"
  } else {
    "MoonCode - \{workspace_name(model)}"
  }
}

///|
fn mooncode_default_prompt(model : Model) -> String {
  if model.selected_workspace_id == "" {
    "Help me plan, write, test, or explain code."
  } else {
    "Create, inspect, test, or package executable code inside this MoonBook."
  }
}

///|
fn mooncode_context_path(model : Model) -> String {
  if model.selected_workspace_id == "" {
    ""
  } else {
    match find_entry(model, model.selected_path) {
      Some(entry) => if entry.kind is Directory { "" } else { entry.path }
      _ => ""
    }
  }
}

///|
fn schedule_mooncode_metadata_refresh(
  dispatch : Dispatch[Msg],
  generation : Int32,
) -> @rabbita.Cmd {
  @rabbita.delay(dispatch(RefreshMoonCodeMetadata(generation)), 5000)
}

///|
fn mooncode_submission_with_task_intent(
  submission : Json,
  intent : String,
) -> Json {
  guard submission is Object(fields) else { return submission }
  let next = fields.copy()
  if intent == "read_only" || intent == "workspace_change" {
    next["task_intent"] = ToJson::to_json(intent)
  } else {
    next.remove("task_intent")
  }
  Json::object(next)
}
