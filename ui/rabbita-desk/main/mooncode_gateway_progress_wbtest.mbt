///|
test "canonical transcript keeps the matching gateway link next to Stop" {
  let key = "11111111-1234-4000-8111-123456789012"
  let turn = code_mode_test_turn("slow", "Wait", status="running")
  turn.extensions["gateway"] = {
    "origin": "http://127.0.0.1:15733",
    "phase": "waiting",
    "round": key,
  }
  let payload = @mooncode_core.encode_mooncode_conversation({
    ..code_mode_test_conversation("s", [turn]),
    contract_id: "moonsuite-conversation.v3",
  })
  guard @mooncode_core.decode_mooncode_conversation(payload) is Ok(conversation) else {
    fail("round trip")
  }
  let session = {
    ..code_mode_test_session("s", status="running"),
    mooncode_conversation: Some(conversation),
  }
  let model = { ..init_model(), selected_mooncode_session_id: "s", }
  let dispatch : Dispatch[Msg] = fn(_msg) { @rabbita.none }
  let activities = mooncode_transcript_items(model, session).filter_map(item => {
    item.activity
  })
  assert_eq(activities.length(), 1)
  let markup = render_test_dom(
    component_of_html(
      render_mooncode_activity_row(dispatch, model, activities[0]),
    ),
  )
  assert_true(markup.contains("mooncode-stop"))
  assert_true(markup.contains("code.gate_waiting"))
  assert_true(markup.contains("#round/" + key))
}

///|
test "gateway link uses only the matching live or failed round on a local origin" {
  let key = "11111111-1234-4000-8111-123456789012"
  let origin = "http://127.0.0.1:15733"
  fn markup(state : String, phase : String) -> String {
    render_test_dom(
      component_of_html(
        render_gateway_progress(
          state,
          Some({ "origin": origin, "phase": phase, "round": key }),
        ),
      ),
    )
  }
  let live = markup("running", "waiting")
  assert_true(live.contains("code.gate_waiting"))
  assert_true(live.contains(origin + "/ui/rabbita#round/" + key))
  assert_true(markup("failed", "failed").contains("code.gate_inspect"))
  assert_false(markup("done", "waiting").contains("gateway-progress"))
  assert_false(markup("cancelled", "waiting").contains("gateway-progress"))
  assert_true(gateway_round_link(origin + "@other.invalid", key) is None)
  assert_true(gateway_round_link(origin, "bogus") is None)
}
