///|
test "agent preferences select the exact revisioned record" {
  let records : Array[Json] = [
    { "id": "pref-a", "revision": 2, "label": "Tone" },
    { "id": "pref-b", "revision": 5, "label": "Spelling" },
  ]
  let selected = agent_preference_previous(records, "pref-b").unwrap()
  assert_eq(json_int(selected, "revision", default=0), 5)
  assert_true(agent_preference_previous(records, "pref-missing") is None)
}

///|
async test "preference records are written atomically with private permissions" {
  let root = "/tmp/moondesk-agent-preferences-" +
    @desk.stable_id("test", @async.now().to_string())
  @moonlib/fsx.make_directory(root, recursive=true, exists_ok=true)
  let path = @pathx.join(root, "agent-memory.json")
  write_preference_records(path, [
    { "id": "pref-a", "revision": 1, "label": "Tone" },
  ])
  let records = read_json_array_file(path)
  assert_eq(records.length(), 1)
  assert_eq(json_string(records[0], "id", default=""), "pref-a")
}

///|
async test "confirmed Chinese conventions stay in one book and disabling removes the next prompt instruction" {
  @moonlib/fsx.with_temporary_directory("desk-rule-", root => {
    let id = agent_preference_id("a", "workspace", "convention", "讲稿")
    assert_false(
      id == agent_preference_id("a", "workspace", "convention", "报告"),
    )
    assert_false(
      id == agent_preference_id("b", "workspace", "convention", "讲稿"),
    )
    let item : Json = {
      "id": id,
      "workspace_id": "a",
      "scope": "workspace",
      "label": "讲稿",
      "detail": "脱离幻灯片仍能读懂",
      "enabled": true,
    }
    let path = agent_preferences_path(root)
    write_preference_records(path, [item])
    let usage = moonclaw_preferences_for_prompt(root, "a")
    let prompt = moonclaw_general_chat_prompt(
      "wiki/next.md",
      [],
      "准备讲稿",
      preference_context=mooncode_output_text(usage, "context"),
    )
    assert_true(prompt.contains("脱离幻灯片仍能读懂"))
    assert_eq(json_string_array_items(usage, "ids"), [id])
    assert_false(
      moonclaw_preferences_for_prompt(root, "b").stringify().contains("讲稿"),
    )
    write_preference_records(path, [
      mooncode_session_with_field(item, "enabled", Json::boolean(false)),
    ])
    assert_false(
      moonclaw_preferences_for_prompt(root, "a").stringify().contains("讲稿"),
    )
  })
}
