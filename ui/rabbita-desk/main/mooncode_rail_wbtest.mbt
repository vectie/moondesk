///|
test "Code watch only refreshes the workspace task list when its projection changes" {
  let a = code_mode_test_session("a")
  let b = code_mode_test_session("b")
  let base = {
    ..init_model(),
    workspace_mode: MoonCode,
    selected_workspace_id: a.workspace_id,
    selected_mooncode_session_id: a.id,
    mooncode_sessions: [a, b],
  }
  let live = { ..base, mooncode_sessions: [{ ..a, status: "running", }, b], }
  assert_true(same_watched_workspace_tasks(base, live))
  assert_eq(
    workspace_features_state_payload(base),
    workspace_features_state_payload(live),
  )
  for
    changed in [
      [{ ..a, title: "New title", }, b],
      [{ ..a, updated_at: Some("2026-12-10"), }, b],
      [{ ..a, workspace_id: "elsewhere", }, b],
      [b, a],
      [a],
    ] {
    assert_false(
      same_watched_workspace_tasks(base, { ..base, mooncode_sessions: changed, }),
    )
  }
}

///|
test "Code prompt preserves paths and identifiers without typing assistance" {
  let model = { ..init_model(), workspace_mode: MoonCode, }
  let markup = render_test_dom(
    component_of_html(render_mooncode_center(code_mode_test_dispatch, model)),
  )
  assert_true(markup.contains("data-testid=\"mooncode-input\""))
  assert_true(markup.contains("spellcheck=\"false\""))
  assert_true(markup.contains("autocorrect=\"off\""))
  assert_true(markup.contains("autocapitalize=\"off\""))
  assert_true(markup.contains("autocomplete=\"off\""))
  assert_true(markup.contains("writingsuggestions=\"false\""))
}

///|
test "Code heartbeat advances the cursor without rebuilding the workspace" {
  let state = {
    ..init_model(),
    workspace_mode: MoonCode,
    selected_mooncode_session_id: "abc",
    mooncode_sessions: [code_mode_test_session("abc")],
    mooncode_watch_generation: 3,
  }
  let msg = LoadedMoonCodeWatch(
    3,
    "abc",
    code_mode_test_watch_heartbeat("abc", "7", "8"),
  )
  let (_, next) = update(code_mode_test_dispatch, msg, state)
  assert_eq(next.mooncode_watch_cursor.revision(), "7")
  assert_false(mooncode_needs_paint(state, msg, next))
  assert_true(mooncode_needs_paint(state, LoadedMoonCodeSessions(Ok([])), next))
}

///|
test "Code typing keeps every draft revision and only repaints control transitions" {
  let mut state = { ..init_model(), workspace_mode: MoonCode, }
  for
    pair in [
      ("H", true),
      ("Hello", false),
      ("你好", false),
      ("  ", true),
      ("\n ", false),
      ("", true),
      ("Check", true),
      ("Check again", false),
    ] {
    let (value, repaint) = pair
    let previous = state
    let msg = SetMoonCodePrompt(value)
    let (_, next) = update(code_mode_test_dispatch, msg, previous)
    assert_eq(next.mooncode_prompt, value)
    assert_eq(
      next.mooncode_draft_revision,
      previous.mooncode_draft_revision + 1,
    )
    assert_eq(mooncode_needs_paint(previous, msg, next), repaint)
    state = next
  }
  assert_false(
    mooncode_needs_paint(state, ResumeMoonCodeWatch(0, "other"), state),
  )
  assert_true(mooncode_needs_paint(state, SelectMoonCodeSession("next"), state))
  assert_true(
    mooncode_needs_paint(state, SendMoonCodeMessage("Check again"), state),
  )
}

///|
test "Code keeps editor panels mounted across typing and watch paints" {
  let a = {
    ..code_mode_test_session("session-a", status="running"),
    mooncode_conversation: Some(
      code_mode_test_conversation("session-a", [
        code_mode_test_turn("turn-a", "Check this file"),
      ]),
    ),
  }
  let base = {
    ..init_model(),
    workspace_mode: MoonCode,
    selected_workspace_id: a.workspace_id,
    selected_mooncode_session_id: a.id,
    mooncode_sessions: [a],
  }
  let initial = CodePaint::initial()
  let edit = SetMoonCodePrompt("你好")
  let (_, draft) = update(code_mode_test_dispatch, edit, base)
  assert_true(mooncode_needs_paint(base, edit, draft))
  assert_true(physical_equal(initial, initial.advance(base, edit, draft)))
  let watch = LoadedMoonCodeWatch(
    0,
    a.id,
    code_mode_test_watch_snapshot(a, "2"),
  )
  let (_, live) = update(code_mode_test_dispatch, watch, draft)
  assert_eq(live.mooncode_prompt, "你好")
  assert_eq(live.mooncode_watch_cursor.revision(), "2")
  let next = initial.advance(draft, watch, live)
  assert_eq(next.shell, initial.shell)
  assert_eq(next.session, initial.session + 1)
  let unchanged = next.advance(live, watch, live)
  assert_eq(unchanged.overlay, next.overlay)
  let renamed = { ..live, mooncode_sessions: [{ ..a, title: "Renamed", }], }
  let refreshed = unchanged.advance(live, watch, renamed)
  assert_eq(refreshed.overlay, unchanged.overlay + 1)
  assert_eq(refreshed.shell, unchanged.shell)
  let switched = refreshed.advance(renamed, SelectMoonCodeSession("b"), base)
  assert_eq(switched.shell, refreshed.shell + 1)
  assert_eq(switched.overlay, refreshed.overlay + 1)
  assert_eq(switched.session, refreshed.session + 1)
  assert_false(mooncode_needs_paint(live, RefreshMoonCodeMetadata(0), live))
}

///|
test "Code rail folds empty unselected MoonBooks without hiding the selected book" {
  let model = {
    ..init_model(),
    selected_workspace_id: "book-a",
    workspaces: [
      @desk.workspace(
        id="book-a",
        name="Book A",
        root_path="/tmp/moonsuite/books/book-a",
        kind=MoonBook,
      ),
      @desk.workspace(
        id="book-b",
        name="Book B",
        root_path="/tmp/moonsuite/books/book-b",
        kind=MoonBook,
      ),
    ],
  }
  let children = mooncode_session_list_children(code_mode_test_dispatch, model)
  assert_true(children.get("group:workspace:book-a") is Some(_))
  assert_true(children.get("group:workspace:book-b") is None)
  assert_true(children.get("other-books") is Some(_))
  let cache = model.mooncode_transcript_cache
  let version = cache.books_version
  mooncode_session_list_children(code_mode_test_dispatch, {
    ..model,
    mooncode_prompt: "Review",
  })
  |> ignore
  assert_eq(cache.books_version, version)
  mooncode_session_list_children(code_mode_test_dispatch, {
    ..model,
    workspaces: [
      model.workspaces[0],
      @desk.workspace(
        id="book-b",
        name="Renamed",
        root_path="/tmp/moonsuite/books/book-b",
        kind=MoonBook,
      ),
    ],
  })
  |> ignore
  assert_true(cache.books_version > version)
  assert_eq(cache.other_books, [("book-b", "Renamed")])
  mooncode_session_list_children(code_mode_test_dispatch, {
    ..model,
    selected_workspace_id: "book-b",
  })
  |> ignore
  assert_eq(cache.other_books, [("book-a", "Book A")])
  let searching = {
    ..model,
    mooncode_session_query: "Book B",
    mooncode_sessions: [
      {
        ..code_mode_test_session("book-b-chat", workspace_id="book-b"),
        title: "Book B",
      },
    ],
  }
  let search_children = mooncode_session_list_children(
    code_mode_test_dispatch, searching,
  )
  assert_true(search_children.get("group:workspace:book-b") is Some(_))
  assert_true(search_children.get("other-books") is None)
}

///|
test "Code rail names completed and stopped sessions by outcome" {
  let completed = {
    ..code_mode_test_session("finished", workspace_id="book-a"),
    status: "done",
  }
  let stopped = { ..completed, status: "cancelled", }
  assert_eq(mooncode_session_status_line(completed), "Completed")
  assert_eq(
    mooncode_session_status_i18n_key(completed),
    "code.session_completed",
  )
  assert_eq(mooncode_session_status_line(stopped), "Stopped")
  assert_eq(mooncode_session_status_i18n_key(stopped), "code.session_stopped")
}

///|
test "Code rail does not call unknown execution state ready or completed" {
  let session = {
    ..code_mode_test_session("live", workspace_id="book-a"),
    status: "unknown",
    updated_at: None,
  }
  assert_eq(mooncode_session_status_line(session), "Status not loaded")
  assert_false(mooncode_can_guide_running_work(session))
  assert_eq(mooncode_session_status_i18n_key(session), "code.session_unknown")
}

///|
test "native binding metadata refresh preserves canonical execution status" {
  let active = {
    ..code_mode_test_session("active", workspace_id="book-a"),
    status: "running",
  }
  for status in ["unknown", "durable"] {
    let listed = { ..active, status, }
    assert_eq(
      mooncode_merge_selected_listing_session(active, listed).status,
      "running",
    )
  }
}
