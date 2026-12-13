///|
fn source_save_http_fixture() -> @js.Value {
  @bridge.invoke(
    @bridge.value(() => @bridge.object([("requests", @bridge.list([]))])),
    [],
  ).cast()
}

///|
fn source_save_http_activate(fixture : @js.Value) -> @js.Value {
  @bridge.invoke(
    @bridge.value((v_fixture : @bridge.V) => {
      let v_previous : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "fetch",
      )
      @bridge.put(
        @bridge.global("globalThis"),
        "fetch",
        @bridge.value((v_url : @bridge.V, arg_1 : @bridge.V) => {
          let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.object([])
          })
          @bridge.construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
              @bridge.call(@bridge.get(v_fixture, "requests"), "push", [
                @bridge.object([
                  ("url", v_url),
                  ("options", v_options),
                  ("resolve", v_resolve),
                  ("reject", v_reject),
                ]),
              ])
            }),
          ])
        }),
      )
      |> ignore
      return v_previous
    }),
    [@bridge.value(fixture)],
  ).cast()
}

///|
fn source_save_http_restore(previous : @js.Value) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_previous : @bridge.V) => {
        @bridge.put(@bridge.global("globalThis"), "fetch", v_previous) |> ignore
        @bridge.missing
      }),
      [@bridge.value(previous)],
    ),
  )
}

///|
fn source_save_http_requests(fixture : @js.Value) -> String {
  @bridge.invoke(
    @bridge.value((v_fixture : @bridge.V) => {
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.call(@bridge.get(v_fixture, "requests"), "map", [
          @bridge.value((v_r : @bridge.V) => {
            @bridge.object([
              ("url", @bridge.get(v_r, "url")),
              ("method", @bridge.get(@bridge.get(v_r, "options"), "method")),
              (
                "body",
                if @bridge.truth(
                    @bridge.get(@bridge.get(v_r, "options"), "body"),
                  ) {
                  @bridge.call(@bridge.global("JSON"), "parse", [
                    @bridge.get(@bridge.get(v_r, "options"), "body"),
                  ])
                } else {
                  @bridge.null_value
                },
              ),
            ])
          }),
        ]),
      ])
    }),
    [@bridge.value(fixture)],
  ).cast()
}

///|
fn source_save_http_resolve(
  fixture : @js.Value,
  index : Int32,
  status : Int32,
  payload : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_fixture : @bridge.V,
      v_index : @bridge.V,
      v_status : @bridge.V,
      v_payload : @bridge.V,
    ) => {
      @bridge.call(
        @bridge.get(@bridge.get(v_fixture, "requests"), @bridge.text(v_index)),
        "resolve",
        [
          @bridge.object([
            (
              "ok",
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(v_status, @bridge.value(200), ">="),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_status, @bridge.value(300), "<"),
                  )
                },
              ),
            ),
            ("status", v_status),
            (
              "text",
              @bridge.value(() => {
                @bridge.call(@bridge.global("Promise"), "resolve", [v_payload])
              }),
            ),
          ]),
        ],
      )
      |> ignore
      return @bridge.construct(@bridge.global("Promise"), [
        @bridge.value((v_resolve : @bridge.V) => {
          @bridge.invoke(@bridge.global("setTimeout"), [
            v_resolve,
            @bridge.value(0),
          ])
        }),
      ])
    }),
    [
      @bridge.value(fixture),
      @bridge.value(index),
      @bridge.value(status),
      @bridge.value(payload),
    ],
  ).cast()
}

///|
fn source_save_http_reject(
  fixture : @js.Value,
  index : Int32,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_fixture : @bridge.V, v_index : @bridge.V) => {
      @bridge.call(
        @bridge.get(@bridge.get(v_fixture, "requests"), @bridge.text(v_index)),
        "reject",
        [
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("connection unavailable"),
          ]),
        ],
      )
      |> ignore
      return @bridge.construct(@bridge.global("Promise"), [
        @bridge.value((v_resolve : @bridge.V) => {
          @bridge.invoke(@bridge.global("setTimeout"), [
            v_resolve,
            @bridge.value(0),
          ])
        }),
      ])
    }),
    [@bridge.value(fixture), @bridge.value(index)],
  ).cast()
}

///|
fn source_save_test_state(draft~ : String = "human edit") -> SourcePaneState {
  let loading = update_source_pane(
    init_source_pane("book-demo", "session"),
    RequestSource("src/main.mbt"),
  )
  let ready = update_source_pane(
    loading,
    PreviewResult(source_pane_identity(loading), Ok(source_pane_test_preview())),
  )
  update_source_pane(ready, EditDraft(draft))
}

///|
fn source_save_test_send(
  fixture : @js.Value,
  cell : Ref[SourcePaneState],
  action : SourcePaneMsg,
) -> Unit raise {
  let previous = source_save_http_activate(fixture)
  defer source_save_http_restore(previous)
  let scheduler : RequestedSelectionTestScheduler = RequestedSelectionTestScheduler::{
  }
  let dispatch : Dispatch[Msg] = fn(message) {
    if message is SourcePane(result) {
      cell.val = update_source_pane(cell.val, result)
    }
    @rabbita.none
  }
  cell.val = update_source_pane(cell.val, action)
  assert_true(cell.val.saving)
  @cmd.Scheduler::add(scheduler, save_source_pane_cmd(dispatch, cell.val))
}

///|
fn source_save_test_success(content : String) -> Json {
  {
    "ok": true,
    "workspace_id": "book-demo",
    "path": "src/main.mbt",
    "content": content,
  }
}

///|
async test "source save transport rejects host errors and preserves the retry draft" {
  let fixture = source_save_http_fixture()
  let failures : Array[(Int32, Json)] = [
    (
      400,
      {
        "code": 400,
        "reason": "Bad Request",
        "error": "Source path is missing or outside the selected workspace",
      },
    ),
    (404, { "ok": false, "status": "error", "error": "Unknown workspace" }),
    (
      415,
      {
        "code": 415,
        "reason": "Unsupported Media Type",
        "error": "Source editor supports UTF-8 text files only",
      },
    ),
    (
      500,
      {
        "code": 500,
        "reason": "Internal Server Error",
        "error": "Could not save source file; the draft is preserved",
      },
    ),
  ]
  for index, failure in failures {
    let (status, payload) = failure
    let cell = Ref(source_save_test_state())
    source_save_test_send(fixture, cell, Save)
    ignore(
      source_save_http_resolve(fixture, index, status, payload.stringify()).wait(),
    )
    assert_eq(cell.val.draft, "human edit")
    assert_eq(cell.val.baseline, "fn main {}")
    assert_true(source_pane_dirty(cell.val))
    assert_false(cell.val.saving)
    assert_eq(cell.val.status, json_field_string(payload, "error", default=""))
    assert_true(cell.val.server_content is None)
  }
  let retry = Ref(source_save_test_state())
  source_save_test_send(fixture, retry, Save)
  ignore(
    source_save_http_resolve(fixture, 4, 500, failures[3].1.stringify()).wait(),
  )
  source_save_test_send(fixture, retry, Save)
  guard @json.parse(source_save_http_requests(fixture)) is Array(requests) else {
    fail("Expected recorded source requests")
  }
  assert_eq(
    handoff_field(requests[4], "body"),
    handoff_field(requests[5], "body"),
  )
  assert_eq(
    handoff_text(requests[5], "url"),
    @desk.workspace_endpoint_url("book-demo", "source"),
  )
  assert_eq(handoff_text(requests[5], "method"), "POST")
  ignore(
    source_save_http_resolve(
      fixture,
      5,
      200,
      source_save_test_success("human edit").stringify(),
    ).wait(),
  )
  assert_eq(retry.val.status, "Saved")
  assert_eq(retry.val.baseline, "human edit")
  assert_false(source_pane_dirty(retry.val))
}

///|
async test "source save empty external conflict preserves the edit and supports deliberate replace" {
  let fixture = source_save_http_fixture()
  let cell = Ref(source_save_test_state())
  let conflict : Json = {
    "code": 409,
    "reason": "Conflict",
    "error": "File changed after this draft was opened",
    "path": "src/main.mbt",
    "current_content": "",
  }
  for index in 0..<2 {
    source_save_test_send(fixture, cell, Save)
    ignore(
      source_save_http_resolve(fixture, index, 409, conflict.stringify()).wait(),
    )
    assert_eq(cell.val.draft, "human edit")
    assert_eq(cell.val.baseline, "fn main {}")
    assert_true(cell.val.server_content is Some(""))
    assert_true(source_pane_dirty(cell.val))
    assert_false(cell.val.saving)
    assert_eq(cell.val.status, "File changed after this draft was opened")
  }
  source_save_test_send(fixture, cell, ReplaceServer)
  guard @json.parse(source_save_http_requests(fixture)) is Array(requests) else {
    fail("Expected source requests")
  }
  assert_eq(
    handoff_field(requests[2], "body"),
    (
      {
        "path": "src/main.mbt",
        "content": "human edit",
        "expected_content": "",
      } : Json),
  )
  ignore(
    source_save_http_resolve(
      fixture,
      2,
      200,
      source_save_test_success("human edit").stringify(),
    ).wait(),
  )
  assert_eq(cell.val.status, "Saved")
  assert_eq(cell.val.draft, "human edit")
  assert_false(source_pane_dirty(cell.val))
}

///|
async test "source save external conflicts reload both empty and nonempty versions" {
  let fixture = source_save_http_fixture()
  for index, current in ["", "agent replacement"] {
    let cell = Ref(source_save_test_state())
    let conflict : Json = {
      "code": 409,
      "reason": "Conflict",
      "error": "File changed after this draft was opened",
      "path": "src/main.mbt",
      "current_content": current,
    }
    source_save_test_send(fixture, cell, Save)
    ignore(
      source_save_http_resolve(fixture, index, 409, conflict.stringify()).wait(),
    )
    assert_eq(cell.val.server_content, Some(current))
    cell.val = update_source_pane(cell.val, ReloadServer)
    assert_eq(cell.val.draft, current)
    assert_eq(cell.val.baseline, current)
    assert_false(source_pane_dirty(cell.val))
    assert_eq(cell.val.status, "Reloaded external version")
  }
}

///|
async test "source save successful empty and nonempty contents stay supported" {
  let fixture = source_save_http_fixture()
  for index, content in ["", "human edit"] {
    let cell = Ref(source_save_test_state(draft=content))
    source_save_test_send(fixture, cell, Save)
    ignore(
      source_save_http_resolve(
        fixture,
        index,
        200,
        source_save_test_success(content).stringify(),
      ).wait(),
    )
    assert_eq(cell.val.draft, content)
    assert_eq(cell.val.baseline, content)
    assert_false(source_pane_dirty(cell.val))
    assert_false(cell.val.saving)
    assert_eq(cell.val.status, "Saved")
  }
}

///|
async test "source save incomplete and malformed responses never retire the draft" {
  let fixture = source_save_http_fixture()
  for
    index, body in [
      "", "{}", "{\"ok\":true}", "{\"ok\":false,\"content\":\"wrong\"}", "null",
      "not json",
    ] {
    let cell = Ref(source_save_test_state())
    source_save_test_send(fixture, cell, Save)
    ignore(source_save_http_resolve(fixture, index, 200, body).wait())
    assert_eq(cell.val.draft, "human edit")
    assert_eq(cell.val.baseline, "fn main {}")
    assert_true(source_pane_dirty(cell.val))
    assert_false(cell.val.saving)
    assert_true(cell.val.status.contains("Could not save source file"))
  }
}

///|
async test "source save network failure keeps the edit available to retry" {
  let fixture = source_save_http_fixture()
  let cell = Ref(source_save_test_state())
  source_save_test_send(fixture, cell, Save)
  ignore(source_save_http_reject(fixture, 0).wait())
  assert_eq(cell.val.draft, "human edit")
  assert_eq(cell.val.baseline, "fn main {}")
  assert_true(source_pane_dirty(cell.val))
  assert_false(cell.val.saving)
  source_save_test_send(fixture, cell, Save)
  ignore(
    source_save_http_resolve(
      fixture,
      1,
      200,
      source_save_test_success("human edit").stringify(),
    ).wait(),
  )
  assert_eq(cell.val.status, "Saved")
  assert_false(source_pane_dirty(cell.val))
}
