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

///|
test "live evidence reuses stable rows and invalidates output, copy and session state" {
  let model = init_model()
  let cache = model.mooncode_transcript_cache
  let render = fn(
    sid : String,
    output : String,
    copied : String,
    status : String,
  ) {
    let steps : Array[Json] = []
    for i in 0..<2 {
      steps.push({
        "item_id": "shell-\{i}",
        "source_kind": "tool",
        "title": "Checked context",
        "summary": "run",
        "evidence": {
          "kind": "tool",
          "tool": "shell",
          "command": "pwd",
          "output": if i == 0 {
            "stable"
          } else {
            output
          },
          "exit_code": 0,
        },
      })
    }
    let session = {
      ..code_mode_test_session(sid, status~),
      mooncode_conversation: Some(
        code_mode_test_conversation(sid, [
          code_mode_test_turn("turn", "question", steps~, status~),
        ]),
      ),
    }
    render_test_dom(
      component_of_html(
        render_mooncode_transcript(
          code_mode_test_dispatch,
          { ..model, mooncode_copied_item_id: copied, },
          session,
        ),
      ),
    )
  }
  let html = render("a", "first", "", "running")
  assert_true(html.contains("code.work_checked"))
  assert_eq(cache.live_evidence.length(), 2)
  let first = cache.evidence_serial
  let updated = render("a", "second", "", "running")
  assert_true(updated.contains("second"))
  assert_false(updated.contains("first"))
  assert_eq(cache.evidence_serial, first + 1)
  ignore(render("a", "second", "shell-0:output", "running"))
  assert_eq(cache.evidence_serial, first + 3)
  ignore(render("b", "second", "shell-0:output", "running"))
  assert_eq(cache.evidence_serial, first + 5)
  ignore(render("b", "second", "", "done"))
  assert_true(cache.live_evidence.is_empty())
}

///|
test "live command labels are translated without changing paths or output" {
  let row = {
    ..mooncode_tool_detail_test_row("recorded"),
    kind: "command",
    path: "",
    title: "Finished command",
    output: "Running command",
  }
  fn render(row : MoonCodeEvidenceRow) {
    render_test_dom(
      component_of_html(
        render_mooncode_evidence(
          code_mode_test_dispatch,
          init_model(),
          "a",
          row,
        ),
      ),
    )
  }
  let html = render(row)
  assert_true(html.contains("code.work_command_finished"))
  assert_true(html.contains("Running command"))
  assert_false(html.contains("code.work_command_running"))
  let path = render({ ..row, path: "Finished command", })
  assert_false(path.contains("code.work_command_finished"))
  let error = "ExecutionSandbox configuration failed closed: Commands are enabled only for the operator-configured MoonBook"
  let failed = render({ ..row, state: "failed", output: error, })
  assert_true(failed.contains("code.shell_other_book"))
  assert_true(failed.contains(error))
  assert_false(failed.contains("code.shell_unavailable"))
}

///|
test "failed command explains an unavailable executor while retaining the raw error" {
  let output = "native execution refused: no configured ExecutionSandbox route is available"
  let row = { ..mooncode_tool_detail_test_row("failed"), output, }
  let html = render_test_dom(
    component_of_html(
      render_mooncode_evidence(code_mode_test_dispatch, init_model(), "a", row),
    ),
  )
  assert_true(html.contains("code.shell_unavailable"))
  assert_true(html.contains(output))
  for
    status in [
      "MoonCode message sent", "message queued for MoonCode", "MoonCode session started",
    ] {
    assert_true(mooncode_composer_status_hidden(status))
  }
}

///|
test "only the runtime fallback receives model recovery guidance" {
  let content = "MoonCode could not complete this request. Review the failed work details and try again."
  let render = fn(role : String, status : String, content : String) {
    render_test_dom(
      component_of_html(
        render_mooncode_transcript_row(
          code_mode_test_dispatch,
          init_model(),
          "s",
          {
            role,
            status,
            content,
            item_id: "reply",
            command_id: "run",
            client_turn_id: "turn",
            content_parts: [],
          },
        ),
      ),
    )
  }
  let key = "code.request_failed_recovery"
  let fallback = render("assistant", "failed", content)
  assert_true(fallback.contains(key))
  assert_false(fallback.contains("mooncode-message-body"))
  assert_false(render("assistant", "done", content).contains(key))
  assert_false(render("user", "failed", content).contains(key))
  assert_true(
    render("assistant", "failed", "real error text").contains("real error text"),
  )
}

///|
test "live summary follows watch and survives a delayed compact session list" {
  let existing = {
    ..code_mode_test_session("a", status="running"),
    canonical_unchanged: Some(true),
    mooncode_conversation: Some(
      code_mode_test_conversation("a", [code_mode_test_turn("t", "ask")]),
    ),
  }
  guard code_mode_test_watch_snapshot(existing, "2")
    is Snapshot(session=summary, conversation~, ..) else {
    fail("expected snapshot")
  }
  let counts : Json = {
    "event_count": 235,
    "pending_diff_count": 3,
    "verified_test_count": 1,
  }
  let current = mooncode_session_from_watch_snapshot(
    existing,
    { ..summary, extensions: Map([("mooncode_summary", counts)]), },
    conversation,
  )
  assert_false(mooncode_session_canonical_unchanged(current))
  assert_eq(current.mooncode_summary.event_count, 235)
  assert_eq(current.mooncode_summary.pending_diff_count, 3)
  assert_eq(current.mooncode_summary.verified_test_count, 1)
  let compact = mooncode_merge_selected_listing_session(current, existing)
  assert_eq(compact.mooncode_summary.pending_diff_count, 3)
  let missing = mooncode_session_from_watch_snapshot(
    current, summary, conversation,
  )
  assert_eq(missing.mooncode_summary.event_count, 235)
}

///|
test "planner failure guidance is localizable but other work output stays verbatim" {
  let detail = "Started working on the request.\nThe model plan was unavailable, so MoonClaw continued with a bounded local plan."
  let render = fn(text : String) {
    render_test_dom(component_of_html(mooncode_activity_detail(text)))
  }
  assert_true(render(detail).contains("code.planner_fallback"))
  assert_true(render(detail).has_prefix("<p"))
  let raw = render(detail + "\ncheck.sh")
  assert_true(raw.has_prefix("<pre"))
  assert_true(raw.contains("check.sh"))
}

///|
test "watch restores only explicit worker references at the same position" {
  let root = @js.Value::from_json_string(
    (
      #|{"snapshot":{"mooncode_conversation":{"turns":[{},null,{"output":"new"}]}},"revision":"9223372036854775810"}
    ),
  )
  let data = @bridge.get(@bridge.get(root, "snapshot"), "mooncode_conversation")
  let turns = @bridge.get(data, "turns")
  turns.set_with_index(0, @bridge.missing)
  assert_true(
    (Some(mooncode_convert_snapshot(root, [])) catch { _ => None }) is None,
  )
  let first : Json = { "tool": "skill", "output": "保留" }
  let old : Array[Json] = [first, { "output": "removed" }, { "output": "old" }]
  let body = mooncode_convert_snapshot(root, old)
  guard body
    is {
      "snapshot": { "mooncode_conversation": { "turns": Array(items), .. }, .. },
      "revision": "9223372036854775810",
      ..
    } else {
    fail("missing turns")
  }
  assert_true(physical_equal(items[0], first))
  assert_true(items[1] is Null)
  assert_true(items[2] is { "output": "new", .. })
  assert_true(old[2] is { "output": "old", .. })
}

///|
test "watch history belongs to only one watch and clears after release" {
  let cache = mooncode_transcript_cache()
  let history = mooncode_watch_history(cache, "a", 1)
  history.items = [{ "tool": "shell" }]
  assert_true(physical_equal(history, mooncode_watch_history(cache, "a", 1)))
  let newer = mooncode_watch_history(cache, "a", 2)
  assert_true(history.items.is_empty())
  assert_true(newer.items.is_empty())
  newer.items = [{ "tool": "read" }]
  newer.busy = true
  let other = mooncode_watch_history(cache, "b", 2)
  assert_true(other.items.is_empty())
  assert_true(newer.detached)
  assert_eq(newer.items.length(), 1)
  newer.release()
  assert_true(newer.items.is_empty())
  other.items = [{ "tool": "read" }]
  ignore(stop_mooncode_watch_cmd(cache))
  assert_true(cache.history is None)
  assert_true(other.detached && other.items.is_empty())
}

///|
test "a terminal watch releases worker and JSON without touching the next watch" {
  let cache = mooncode_transcript_cache()
  let history = mooncode_watch_history(cache, "a", 1)
  let stopped = Ref(0)
  history.worker = @bridge.object([
    (
      "terminate",
      @bridge.value(() => {
        stopped.val += 1
        @bridge.missing
      }),
    ),
  ])
  history.items = [{ "tool": "read" }]
  let cursor = @mooncode_core.mooncode_watch_origin_cursor()
  history.after_reply(
    Heartbeat(cursor~, session_id="a", retry_after_ms=50, terminal=false),
  )
  assert_eq(history.items.length(), 1)
  assert_eq(stopped.val, 0)
  history.after_reply(
    Heartbeat(cursor~, session_id="a", retry_after_ms=50, terminal=true),
  )
  assert_true(history.items.is_empty())
  assert_eq(stopped.val, 1)
  let next = mooncode_watch_history(cache, "b", 2)
  next.items = [{ "tool": "edit" }]
  history.after_reply(Disconnected(cursor~, reason="replaced"))
  assert_eq(stopped.val, 1)
  assert_eq(next.items.length(), 1)
}

///|
async test "worker startup failure decodes the same large watch without losing updates" {
  let history = mooncode_watch_history(mooncode_transcript_cache(), "a", 1)
  let host = @bridge.global("globalThis")
  let original = @bridge.get(host, "Worker")
  defer (if original.is_undefined() {
    @bridge.remove(host, "Worker") |> ignore
  } else {
    host.set_with_string("Worker", original)
  })
  host.set_with_string("Worker", true)
  let value : Json = { "text": "a".repeat(262144), "changed": true }
  assert_true(
    mooncode_watch_body(history, @bridge.value(value.stringify())) == value,
  )
  assert_true(history.disabled)
  assert_false(history.busy)
  assert_true(mooncode_watch_body(history, @bridge.value("{}")) is Object(_))
  let other = mooncode_watch_history(mooncode_transcript_cache(), "b", 1)
  let unicode : Json = { "text": "月🌙".repeat(40000) }
  let response = @bridge.construct(@bridge.global("Response"), [
    @bridge.value(unicode.stringify()),
  ])
  let blob = read_mooncode_watch_response(response)
  assert_false(blob.is_string())
  assert_true(large_watch_body(blob))
  assert_true(mooncode_watch_body(other, blob) == unicode)
  assert_true(other.disabled)
  assert_true(parse_watch_body(blob) == unicode)
}

///|
test "only exact duplicate work summaries disappear and recovery remains visible" {
  let first = { ..mooncode_tool_detail_test_row("failed"), detail: "one", }
  let second = { ..first, detail: "two", }
  let items = [first, second, first]
  assert_true(mooncode_detail_repeats_evidence("one\ntwo", items))
  assert_false(mooncode_detail_repeats_evidence("one\ntwo\nactive", items))
  assert_false(mooncode_detail_repeats_evidence("two\none", items))
  let denied = {
    ..first,
    output: "native execution refused: no configured ExecutionSandbox route is available",
  }
  assert_false(mooncode_detail_repeats_evidence("one", [denied]))
  assert_false(
    mooncode_detail_repeats_evidence("one", [{ ..first, title: "one", }]),
  )
}
