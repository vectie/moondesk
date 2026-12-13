/// Shared composer behavior for MoonDesk's user-facing chat surfaces.
///
/// The parser deliberately understands only a trailing, whitespace-delimited
/// `@` token. Callers keep their own result rows and reducer state, while this
/// helper provides the same trigger grammar and stale-result boundary for Wiki
/// chat and MoonCode.

///|
struct ComposerTrigger {
  query : String
  draft_without_token : String
}

///|
fn ComposerTrigger::parse(text : String) -> ComposerTrigger? {
  let length = text.length()
  if length == 0 {
    return None
  }
  let mut start = length - 1
  while start >= 0 && !composer_whitespace(text[start]) {
    start = start - 1
  }
  let token_start = start + 1
  if token_start >= length || text[token_start] != '@' {
    return None
  }
  if token_start > 0 && !composer_whitespace(text[token_start - 1]) {
    return None
  }
  Some({
    query: text[token_start + 1:].to_owned(),
    draft_without_token: text[:token_start].to_owned(),
  })
}

///|
fn composer_whitespace(value : UInt16) -> Bool {
  value == ' ' || value == '\n' || value == '\r' || value == '\t'
}

///|
fn composer_trigger_query(text : String) -> String? {
  match ComposerTrigger::parse(text) {
    Some(trigger) => Some(trigger.query)
    None => None
  }
}

///|
const WikiChatFileSearchDebounceMs : Int32 = 180

///|
const WikiChatFileSearchLimit : Int32 = 24

///|
fn wiki_chat_file_search_status_for_count(count : Int32) -> String {
  if count == 0 {
    "No matching files"
  } else if count == 1 {
    "1 matching file"
  } else {
    "{count} matching files"
  }
}

///|
#cfg(target="js")
fn wiki_chat_set_drag_data(event : @dom.DragEvent, path : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_event : @bridge.V, v_path : @bridge.V) => {
        let v_transfer : @bridge.V = @bridge.get(v_event, "dataTransfer")
        if @bridge.truth(@bridge.value(!@bridge.truth(v_transfer))) {
          return @bridge.missing
        }
        @bridge.call(v_transfer, "setData", [
          @bridge.value("application/x-moondesk-workspace-path"),
          v_path,
        ])
        |> ignore
        @bridge.call(v_transfer, "setData", [
          @bridge.value("text/plain"),
          v_path,
        ])
        |> ignore
        @bridge.put(v_transfer, "effectAllowed", @bridge.value("copy"))
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(event), @bridge.value(path)],
    ),
  )
}

///|
#cfg(target="js")
fn wiki_chat_allow_drop(event : @dom.DragEvent) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(@bridge.get(v_event, "dataTransfer")) {
          @bridge.put(
            @bridge.get(v_event, "dataTransfer"),
            "dropEffect",
            @bridge.value("copy"),
          )
          |> ignore
        }
        @bridge.method_if(v_event, "preventDefault", []) |> ignore
        @bridge.missing
      }),
      [@bridge.value(event)],
    ),
  )
}

///|
#cfg(target="js")
fn wiki_chat_read_drag_data(event : @dom.DragEvent) -> String {
  @bridge.invoke(
    @bridge.value((v_event : @bridge.V) => {
      let v_transfer : @bridge.V = @bridge.get(v_event, "dataTransfer")
      if @bridge.truth(@bridge.value(!@bridge.truth(v_transfer))) {
        return @bridge.value("")
      }
      return @bridge.alternative(
        @bridge.alternative(
          @bridge.call(v_transfer, "getData", [
            @bridge.value("application/x-moondesk-workspace-path"),
          ]),
          () => {
            @bridge.call(v_transfer, "getData", [@bridge.value("text/plain")])
          },
        ),
        () => @bridge.value(""),
      )
    }),
    [@bridge.value(event)],
  ).cast()
}

///|
#cfg(target="js")
fn wiki_chat_drag_start_cmd(
  path : String,
  event : @dom.DragEvent,
) -> @rabbita.Cmd {
  wiki_chat_set_drag_data(event, path)
  @rabbita.none
}

///|
#cfg(target="js")
fn wiki_chat_drag_over_cmd(event : @dom.DragEvent) -> @rabbita.Cmd {
  wiki_chat_allow_drop(event)
  @rabbita.none
}

///|
#cfg(target="js")
fn wiki_chat_drop_path(event : @dom.DragEvent) -> String {
  wiki_chat_allow_drop(event)
  wiki_chat_read_drag_data(event)
}
