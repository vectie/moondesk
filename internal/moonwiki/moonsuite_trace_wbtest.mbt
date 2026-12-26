///|
test "moonsuite trace adapters normalize all suite products into causal DAG" {
  let raw_records : Array[Json] = [
    {
      "contract_id": "moonsuite.trace.v1",
      "trace_id": "suite-e2e-1",
      "span_id": "town-root",
      "parent_span_id": "",
      "product": "moontown",
      "agent_role": "mayor",
      "operation": "delegate_research",
      "sequence": 0,
      "started_at_ms": 1700000000000,
      "duration_ms": 42,
      "status": "ok",
      "input_hash": "sha256:aaa",
      "output_hash": "sha256:bbb",
      "artifact_refs": ["books/demo/wiki/index.md"],
      "verifier_status": "verified",
    },
    {
      "contract_id": "moonfind.research-execution-record.v1",
      "attempt_id": "find-1",
      "parent_span_id": "town-root",
      "operation_ref": "arxiv.fetch",
      "revision": 1,
      "started_at_ms": 1700000000050,
      "duration_ms": 120,
      "status": "ok",
      "idempotency_key": "idem-1",
      "output_digest": "sha256:ccc",
    },
    {
      "event_id": "fish-1",
      "parent_span_id": "town-root",
      "action_type": "ashare.screen",
      "seq": 2,
      "timestamp_ms": 1700000000200,
      "duration_ms": 85,
      "outcome": "success",
      "source_revision": "nas-2026-12-25",
      "review_status": "verified",
    },
    {
      "prompt_sha256": "sha256:legal-1",
      "parent_span_id": "town-root",
      "started_at_ms": 1700000000300,
      "duration_ms": 60,
    },
    {
      "id": "claw-1",
      "parent_span_id": "town-root",
      "created": 1700000000400,
      "desc": {
        "msg": "AssistantMessage",
        "content": "Applied fix",
        "usage": { "input_tokens": 1200, "output_tokens": 150 },
      },
    },
  ]
  let spans : Array[Json] = []
  for i = 0; i < raw_records.length(); i = i + 1 {
    spans.push(
      normalize_moonsuite_span(raw_records[i], "suite-e2e-1", "auto", i),
    )
  }
  let report = verify_moonsuite_trace_spans("suite-e2e-1", spans)
  assert_eq(json_int(report, "span_count", default=0), 5)
  assert_eq(json_int(report, "root_spans", default=0), 1)
  assert_eq(json_int(report, "orphan_parent_count", default=-1), 0)
  assert_true(json_bool(report, "can_replay", default=false))
  assert_true(json_int(report, "quality_score", default=0) >= 70)
}

///|
test "moonsuite trace verifier flags orphan parent_span_id links" {
  let spans : Array[Json] = [
    normalize_moonsuite_span(
      {
        "contract_id": "moonsuite.trace.v1",
        "span_id": "child-1",
        "parent_span_id": "missing-parent",
        "product": "moonclaw",
        "operation": "edit_file",
      },
      "broken-trace",
      "auto",
      0,
    ),
  ]
  let report = verify_moonsuite_trace_spans("broken-trace", spans)
  assert_eq(json_int(report, "orphan_parent_count", default=0), 1)
  assert_false(json_bool(report, "can_replay", default=true))
}

///|
test "trace import rejects accidental empty replacements and malformed batches" {
  let invalid : Array[Json] = [
    {},
    { "spans": [] },
    { "spans": { "span_id": "new" } },
    { "records": [{}] },
    { "records": [{ "id": "first" }, null] },
    { "spans": false, "records": [{ "id": "ignored" }] },
  ]
  for payload in invalid {
    assert_true(moonsuite_trace_import_rows(payload) is None)
  }
  assert_true(
    moonsuite_trace_import_rows({ "records": [{ "id": "a" }] }) is Some([_]),
  )
  assert_true(
    moonsuite_trace_import_rows({ "spans": [{ "span_id": "a" }] }) is Some([_]),
  )
}

///|
test "trace verification uses replay order even with an independent root" {
  let root : Json = { "span_id": "root" }
  let a : Json = { "span_id": "a", "parent_span_id": "b" }
  let b : Json = { "span_id": "b", "parent_span_id": "a" }
  let ordered : Json = { "span_id": "b", "parent_span_id": "root" }
  let self : Json = { "span_id": "x", "parent_span_id": "x" }
  for spans in [[root, a, b], [root, a, ordered], [root, self]] {
    let check = verify_moonsuite_trace_spans("check", spans)
    assert_eq(json_int(check, "causal_order_violations", default=-1), 1)
    assert_eq(json_int(check, "orphan_parent_count", default=-1), 0)
    assert_false(json_bool(check, "can_replay", default=true))
  }
  let check = verify_moonsuite_trace_spans("check", [root, ordered, a])
  assert_true(json_bool(check, "can_replay", default=false))
}
