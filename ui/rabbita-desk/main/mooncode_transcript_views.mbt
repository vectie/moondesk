///|
#derive(Eq)
struct MoonCodeTranscriptRow {
  item_id : String
  role : String
  content : String
  content_parts : Array[Json]
  status : String
  command_id : String
  client_turn_id : String
}

///|
#derive(Eq)
struct MoonCodeTranscriptItem {
  message : MoonCodeTranscriptRow?
  activity : MoonCodeActivityRow?
}

///|
const MOONCODE_TRANSCRIPT_PAGE_SIZE : Int32 = 24

///|
const MOONCODE_HISTORY_EVIDENCE_LIMIT : Int32 = 32

///|
// One projection per mounted app. Never retain an old model, dispatch
// closure or HTML tree here. The session decoder replaces the turns array
// on every new snapshot, even when the backend reuses a turn identifier.
struct MoonCodeTranscriptCache {
  mut other_books : Array[(String, String)]
  mut books_version : Int32
  mut history : MoonCodeWatchHistory?
  mut session_id : String
  mut turns : Array[@mooncode_core.MoonCodeTurn]?
  mut optimistic : Array[MoonCodeOptimisticRow]
  mut items : Array[MoonCodeTranscriptItem]
  mut versions : Map[String, (MoonCodeTranscriptItem, Int32)]
  mut live_evidence : Map[String, (MoonCodeEvidenceRow, Int32)]
  mut evidence_serial : Int32
  mut serial : Int32
  mut copied : String
}

///|
fn mooncode_transcript_cache() -> MoonCodeTranscriptCache {
  {
    other_books: [],
    books_version: 0,
    history: None,
    session_id: "",
    turns: None,
    optimistic: [],
    items: [],
    versions: Map([]),
    live_evidence: Map([]),
    evidence_serial: 0,
    serial: 0,
    copied: "",
  }
}

///|
fn mooncode_visible_projection(
  model : Model,
  session : MoonCodeSession,
) -> Array[MoonCodeTranscriptItem] {
  let cache = model.mooncode_transcript_cache
  let turns = session.mooncode_conversation.map(c => c.turns)
  let same = match (cache.turns, turns) {
    (Some(before), Some(after)) => physical_equal(before, after)
    (None, None) => true
    _ => false
  }
  if cache.session_id != session.id ||
    !same ||
    cache.optimistic != model.mooncode_optimistic_rows {
    if cache.session_id != session.id {
      cache.versions = Map([])
      cache.live_evidence = Map([])
    }
    cache.session_id = session.id
    cache.turns = turns
    cache.optimistic = model.mooncode_optimistic_rows
    cache.items = mooncode_transcript_items(model, session)
  }
  cache.items
}

///|
fn mooncode_preserve_window_on_send(model : Model) -> Model {
  let sid = model.selected_mooncode_session_id
  if sid == "" {
    return model
  }
  if model.mooncode_visible_window_session_id == sid &&
    model.mooncode_visible_window_start >= 0 {
    return model
  }
  let pinned_start = match
    model.mooncode_sessions.iter().find_first(s => s.id == sid) {
    Some(session) =>
      mooncode_initial_window(
        model,
        sid,
        mooncode_visible_projection(model, session),
      )
    None => 0
  }
  {
    ..model,
    mooncode_visible_window_session_id: sid,
    mooncode_visible_window_start: pinned_start,
  }
}

///|
// WebKit's native edit cost depends on how much history is mounted, even
// with folded tool details. Charge only previous turns so a growing live
// turn never pushes the reader's anchor out of the tree. Keep the current
// and previous exchange together and honour explicitly loaded history.
fn mooncode_initial_window(
  model : Model,
  session_id : String,
  items : Array[MoonCodeTranscriptItem],
) -> Int32 {
  let start = mooncode_transcript_visible_start(
    model,
    session_id,
    items.length(),
  )
  if model.mooncode_visible_window_session_id == session_id &&
    model.mooncode_visible_window_start >= 0 {
    return start
  }
  let mut turns = 0
  let mut evidence = 0
  let mut boundary = start
  for i = items.length() - 1; i >= start; i = i - 1 {
    if items[i].message is Some({ role: "user", .. }) {
      turns += 1
      boundary = i
    } else if turns > 0 && items[i].activity is Some(row) {
      evidence += row.evidence.length()
      if turns >= 2 && evidence > MOONCODE_HISTORY_EVIDENCE_LIMIT {
        // A completed turn can include failed attempts followed by recovery.
        // Keep unresolved turns and pending approvals on the original page.
        for j in start..<boundary {
          if items[j].activity is Some(older) &&
            (
              (older.status != "done" && older.status != "cancelled") ||
              older.evidence.any(e => e.approval is Some(Pending(..)))
            ) {
            return start
          }
        }
        return boundary
      }
    }
  }
  start
}

///|
fn mooncode_transcript_visible_start(
  model : Model,
  session_id : String,
  total : Int32,
) -> Int32 {
  if model.mooncode_visible_window_session_id == session_id &&
    model.mooncode_visible_window_start >= 0 {
    return model.mooncode_visible_window_start.min(total)
  }
  (total - MOONCODE_TRANSCRIPT_PAGE_SIZE).max(0)
}

///|
// The read-only local receipt renders solely from its evidence. Rebuilding
// every historical command on each draft change is costly in a real book.
// Promotion and approval controls must always read the latest review state.
fn mooncode_evidence_needs_review_state(entry : MoonCodeEvidenceRow) -> Bool {
  entry.approval is Some(_) ||
  (
    entry.sandbox_receipt is Some(receipt) &&
    !mooncode_readonly_local_receipt(receipt)
  )
}

///|
fn render_mooncode_transcript(
  dispatch : Dispatch[Msg],
  model : Model,
  session : MoonCodeSession,
) -> @rabbita.Html {
  let items = mooncode_visible_projection(model, session)
  if items.length() == 0 {
    div(class="mooncode-empty", [
      h1(
        attrs=@html.Attrs::build().data_set(
          "i18n-scope",
          if session.status == "failed" ||
            session.status == "queued" ||
            session.queued_count > 0 ||
            session.status == "running" {
            "interface"
          } else {
            "content"
          },
        ),
        mooncode_empty_transcript_title(session),
      ),
      p(class="lead", mooncode_empty_transcript_message(session)),
    ])
  } else {
    let start_index = mooncode_initial_window(model, session.id, items)
    let children : Map[String, @rabbita.Html] = Map([])
    let cache = model.mooncode_transcript_cache
    let versions : Map[String, (MoonCodeTranscriptItem, Int32)] = Map([])
    let same_copy = cache.copied == model.mooncode_copied_item_id
    let live_evidence : Map[String, (MoonCodeEvidenceRow, Int32)] = Map([])
    if start_index > 0 {
      children["earlier"] = button(
        class="mooncode-load-earlier",
        attrs=@html.Attrs::build()
          .data_set("testid", "mooncode-load-earlier")
          .data_set("hidden-count", start_index.to_string())
          .data_set("i18n", "code.load_earlier")
          .data_set(
            "i18n-params",
            ({ "count": start_index } : Json).stringify(),
          ),
        on_click=dispatch(LoadEarlierMoonCodeMessages(session.id)),
        "Load earlier (\{start_index})",
      )
    }
    for index in start_index..<items.length() {
      let item = items[index]
      let key = match (item.message, item.activity) {
        (Some(row), _) =>
          row.role + ":" + row.client_turn_id + ":" + row.item_id
        (_, Some(row)) => "work:" + row.client_turn_id + ":" + row.item_id
        _ => continue
      }
      let key = if children.contains(key) {
        "duplicate:\{index}:" + key
      } else {
        key
      }
      // Approval and sandbox controls also read live review state. Never
      // reuse those handlers just because the transcript itself is unchanged.
      let interactive = item.activity is Some(row) &&
        row.evidence.any(mooncode_evidence_needs_review_state)
      // Streaming changes the outer work row on every update. Keep only
      // the visible live rows, and compare their full values before reuse.
      if item.activity is Some(row) && row.status == "running" {
        for entry in row.evidence {
          if mooncode_evidence_needs_review_state(entry) {
            continue
          }
          let version = match cache.live_evidence.get(entry.item_id) {
            Some((old, v)) if same_copy &&
              (physical_equal(old, entry) || old == entry) => v
            _ => {
              cache.evidence_serial += 1
              cache.evidence_serial
            }
          }
          live_evidence[entry.item_id] = (entry, version)
        }
      }
      let version = match cache.versions.get(key) {
        Some((old, v)) if same_copy &&
          !interactive &&
          (physical_equal(old, item) || old == item) => v
        _ => {
          cache.serial += 1
          cache.serial
        }
      }
      versions[key] = (item, version)
      children[key] = @html.memo_by(
        item,
        fn(value) {
          match (value.message, value.activity) {
            (Some(row), _) =>
              render_mooncode_transcript_row(dispatch, model, session.id, row)
            (_, Some(row)) => render_mooncode_activity_row(dispatch, model, row)
            _ => @html.nothing
          }
        },
        by=fn(_) { version },
      )
    }
    cache.live_evidence = live_evidence
    cache.versions = versions
    cache.copied = model.mooncode_copied_item_id
    div(class="mooncode-transcript-list mooncode-transcript", children)
  }
}

///|
fn mooncode_empty_transcript_title(session : MoonCodeSession) -> String {
  if session.status == "failed" {
    "No coding result yet"
  } else if session.status == "queued" || session.queued_count > 0 {
    "Request saved"
  } else if session.status == "running" {
    "MoonCode is working"
  } else {
    session.title
  }
}

///|
fn mooncode_empty_transcript_message(session : MoonCodeSession) -> String {
  if session.status == "failed" {
    "Resolve the issue above, then send the request again."
  } else if session.status == "queued" || session.queued_count > 0 {
    "The conversation will appear here when the worker begins."
  } else if session.status == "running" {
    "The first verified update will appear here."
  } else {
    "Start a MoonCode prompt to begin the conversation."
  }
}

///|
fn mooncode_transcript_items(
  model : Model,
  session : MoonCodeSession,
) -> Array[MoonCodeTranscriptItem] {
  // Hard architecture gate: the visible chat transcript is canonical
  // conversation plus unacknowledged optimistic rows. Raw stream/runtime events
  // stay diagnostic and must not become an alternate transcript source here.
  mooncode_canonical_transcript_items(model, session)
}

///|
fn mooncode_transcript_message_item(
  row : MoonCodeTranscriptRow,
) -> MoonCodeTranscriptItem {
  { message: Some(row), activity: None, }
}

///|
fn mooncode_transcript_activity_item(
  row : MoonCodeActivityRow,
) -> MoonCodeTranscriptItem {
  { message: None, activity: Some(row), }
}

///|
fn render_mooncode_transcript_row(
  dispatch : Dispatch[Msg],
  model : Model,
  session_id : String,
  row : MoonCodeTranscriptRow,
) -> @rabbita.Html {
  let message_id = if row.item_id == "" {
    @desk.stable_id("mooncode-message", row.client_turn_id + ":" + row.content)
  } else {
    row.item_id
  }
  let patches = source_answer_patches(row)
  let body = if row.role == "assistant" &&
    row.status == "failed" &&
    row.content ==
    "MoonCode could not complete this request. Review the failed work details and try again." {
    // .mooncode-message-body is reserved for verbatim user/model content
    // and deliberately skipped by the locale observer.
    p(
      class="mooncode-request-error",
      attrs=@html.Attrs::build()
        .role("alert")
        .data_set("i18n", "code.request_failed_recovery"),
      "Request failed. Check your model and MoonGate sign-in, then retry.",
    )
  } else if row.role == "assistant" {
    div(
      class="mooncode-message-body mooncode-markdown",
      mooncode_markdown_nodes(
        dispatch,
        model.mooncode_copied_item_id,
        row.content,
      ),
    )
  } else if row.role == "user" && !row.content_parts.is_empty() {
    render_mooncode_ordered_user_content(
      session_id,
      row.command_id,
      row.content_parts,
    )
  } else {
    pre(class="mooncode-message-body", row.content)
  }
  div(
    class="mooncode-message " + row.role + " " + row.status,
    attrs=@html.Attrs::build()
      .data_set("testid", "mooncode-message")
      .data_set("role", row.role)
      .data_set("status", row.status)
      .data_set("command-id", row.command_id)
      .data_set("client-turn-id", row.client_turn_id),
    [
      body,
      if row.role == "assistant" && row.status != "failed" {
        div(
          class="mooncode-message-actions",
          [
            ..patches.map(pair => {
              source_patch_button(
                dispatch,
                pair.0,
                pair.1,
                named=patches.length() > 1,
              )
            }),
            button(
              class="mooncode-inline-action moon-icon-button",
              attrs=@html.Attrs::build()
                .aria_label(
                  if model.mooncode_copied_item_id == message_id {
                    "Copied answer"
                  } else {
                    "Copy answer"
                  },
                )
                .data_set(
                  "i18n-aria-label",
                  if model.mooncode_copied_item_id == message_id {
                    "code.copied_answer_aria"
                  } else {
                    "code.copy_answer_aria"
                  },
                )
                .data_set("testid", "mooncode-copy-answer"),
              on_click=dispatch(CopyMoonCodeText(message_id, row.content)),
              [
                ui_icon(
                  if model.mooncode_copied_item_id == message_id {
                    "check"
                  } else {
                    "copy"
                  },
                ),
              ],
            ),
            button(
              class="mooncode-inline-action moon-icon-button",
              attrs=@html.Attrs::build()
                .data_set("mooncode-compare-from", "true")
                .aria_label("Try another implementation approach from here")
                .data_set("i18n-aria-label", "code.try_another_approach_aria"),
              [ui_icon("fork")],
            ),
          ],
        )
      } else {
        @html.nothing
      },
    ],
  )
}

///|
fn mooncode_transcript_part_string(part : Json, key : String) -> String {
  match part {
    Object(fields) =>
      match fields.get(key) {
        Some(String(value)) => value
        _ => ""
      }
    _ => ""
  }
}

///|
fn render_mooncode_ordered_user_content(
  session_id : String,
  command_id : String,
  parts : Array[Json],
) -> @rabbita.Html {
  let children : Array[@rabbita.Html] = []
  for part in parts {
    match mooncode_transcript_part_string(part, "type") {
      "text" =>
        children.push(
          pre(
            class="mooncode-message-text-part",
            mooncode_transcript_part_string(part, "text"),
          ),
        )
      "image" => {
        let media_type = mooncode_transcript_part_string(part, "media_type")
        let index = match part {
          Object(fields) =>
            match fields.get("image_index") {
              Some(Number(value, ..)) => value.to_int()
              _ => -1
            }
          _ => -1
        }
        let name = mooncode_transcript_part_string(part, "name")
        if ["image/png", "image/jpeg", "image/webp"].contains(media_type) &&
          mooncode_media_path_safe(session_id) &&
          mooncode_media_path_safe(command_id) &&
          index >= 0 &&
          index < 12 {
          children.push(
            img(
              src=@desk.mooncode_session_media_url(
                session_id, command_id, index,
              ),
              alt=if name == "" { "Attached image" } else { name },
              attrs=@html.Attrs::build().data_set(
                "testid", "mooncode-user-image",
              ),
            ),
          )
        }
      }
      _ => ()
    }
  }
  div(class="mooncode-message-body mooncode-ordered-content", children)
}

///|
fn mooncode_media_path_safe(value : String) -> Bool {
  if value == "" || value.length() > 160 {
    return false
  }
  for ch in value {
    if !((ch >= 'a' && ch <= 'z') ||
      (ch >= 'A' && ch <= 'Z') ||
      (ch >= '0' && ch <= '9') ||
      ch == '-' ||
      ch == '_' ||
      ch == '.' ||
      ch == '~') {
      return false
    }
  }
  true
}

///|
fn mooncode_transcript_message_role(role : String) -> String {
  match role {
    "user" => "user"
    "assistant" => "assistant"
    "tool" | "status" | "activity" => "activity"
    _ => "activity"
  }
}
