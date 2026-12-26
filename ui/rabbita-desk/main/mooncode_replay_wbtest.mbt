///|
test "a prompt or control receipt never consumes a follow-up draft" {
  let session = code_mode_test_session("a", status="done")
  let model = {
    ..init_model(),
    workspace_mode: MoonCode,
    selected_mooncode_session_id: session.id,
    mooncode_sessions: [session],
    mooncode_prompt: "next unsent request",
    mooncode_draft_revision: 4,
    mooncode_image_submit_revision: 3,
    mooncode_task_intent_submit_pending: true,
    mooncode_task_intent: "read_only",
  }
  for submitted in [None, Some("turn-a")] {
    let (_, next) = update_mooncode_session_results(
      code_mode_test_dispatch,
      CompletedMoonCodeCommand(session.id, submitted, Ok(session)),
      model,
    )
    assert_eq(next.mooncode_prompt, model.mooncode_prompt)
    assert_eq(next.mooncode_task_intent, "read_only")
    assert_eq(next.mooncode_task_intent_submit_pending, submitted is None)
  }
}

///|
test "switching scopes and receiving a late command keep the new selection" {
  let a = code_mode_test_session("a", status="running")
  let b = code_mode_test_session("b")
  let model = {
    ..init_model(),
    workspace_mode: MoonCode,
    selected_mooncode_session_id: a.id,
    mooncode_sessions: [a, b],
    mooncode_prompt: "A",
    mooncode_images: [mooncode_test_png_image()],
    mooncode_optimistic_rows: mooncode_append_optimistic_user_prompt(
      [],
      a.id,
      "first",
      client_turn_id="turn-a",
    ),
  }
  let changed = mooncode_select_session_model(model, b.id)
  assert_eq(changed.mooncode_prompt, "")
  assert_true(changed.mooncode_images.is_empty())
  let target = {
    ..changed,
    mooncode_prompt: "B",
    mooncode_composer_status: "draft",
  }
  for result in [Ok({ ..a, status: "done", }), Err("offline")] {
    let (_, next) = update_mooncode_session_results(
      code_mode_test_dispatch,
      CompletedMoonCodeCommand(a.id, Some("turn-a"), result),
      target,
    )
    assert_eq(next.selected_mooncode_session_id, b.id)
    assert_eq(next.mooncode_prompt, "B")
    assert_eq(next.mooncode_composer_status, "draft")
    assert_eq(next.mooncode_watch_generation, changed.mooncode_watch_generation)
    if result is Err(_) {
      assert_eq(next.mooncode_optimistic_rows[0].status, "failed")
    } else {
      assert_eq(next.mooncode_sessions[0].status, "done")
    }
  }
}

///|
test "browser watch JSON preserves opaque cursor strings, mixed values and source text" {
  let body : Json = {
    "revision": "9223372036854775810",
    "values": [null, true, false, 123, -4.5, {}, []],
    "steps": [{ "output": "console.log(\"你好\")\n📚" }],
  }
  assert_true(mooncode_parse_snapshot(body.stringify()) == body)
  assert_true(mooncode_decode_session_text("{") is Err(_))
}

///|
test "reused transcript rows invalidate on new output" {
  let model = init_model()
  let render = fn(output : String) {
    let step : Json = {
      "item_id": "shell",
      "source_kind": "tool",
      "summary": "run",
      "evidence": {
        "kind": "tool",
        "tool": "shell",
        "command": "pwd",
        "output": output,
        "exit_code": 1,
      },
    }
    let session = {
      ..code_mode_test_session("a"),
      mooncode_conversation: Some(
        code_mode_test_conversation("a", [
          code_mode_test_turn(
            "turn",
            "question",
            steps=[step],
            assistant="answer",
          ),
        ]),
      ),
    }
    render_test_dom(
      component_of_html(
        render_mooncode_transcript(code_mode_test_dispatch, model, session),
      ),
    )
  }
  let first = render("first output")
  let serial = model.mooncode_transcript_cache.serial
  assert_eq(render("first output"), first)
  assert_eq(model.mooncode_transcript_cache.serial, serial)
  let updated = render("second output")
  assert_eq(model.mooncode_transcript_cache.serial, serial + 1)
  assert_true(updated.contains("second output"))
  assert_false(updated.contains("first output"))
  assert_true(updated.contains("mooncode-tool-section command"))
  assert_true(updated.contains("data-exit-code=\"1\""))
  assert_true(updated.contains("data-i18n=\"code.evidence_exit\""))
}

///|
test "creation after leaving Code cannot steal focus or adopt another book's draft" {
  let session = code_mode_test_session("new")
  let source = {
    ..init_model(),
    workspace_mode: MoonCode,
    selected_workspace_id: session.workspace_id,
    selected_mooncode_session_id: "",
    mooncode_prompt: "first",
  }
  let (_, pending) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    SendMoonCodeMessage("first"),
    source,
  )
  let draft = mooncode_draft_session_id(pending)
  let away = { ..pending, workspace_mode: MoonWiki, activity: Inbox, }
  let (_, accepted) = update_mooncode_session_results(
    code_mode_test_dispatch,
    CreatedMoonCodeSession(draft, Ok(session)),
    away,
  )
  assert_true(accepted.workspace_mode is MoonWiki)
  assert_true(accepted.activity is Inbox)
  assert_eq(accepted.mooncode_optimistic_rows[0].session_id, session.id)
  assert_eq(accepted.mooncode_watch_generation, away.mooncode_watch_generation)
  let other = {
    ..pending,
    selected_workspace_id: "book-2",
    mooncode_prompt: "other",
    mooncode_composer_status: "draft",
  }
  for result in [Ok(session), Err("offline")] {
    let (_, next) = update_mooncode_session_results(
      code_mode_test_dispatch,
      CreatedMoonCodeSession(draft, result),
      other,
    )
    assert_eq(next.mooncode_prompt, "other")
    assert_eq(next.mooncode_composer_status, "draft")
    assert_eq(next.selected_mooncode_session_id, "")
  }
}
