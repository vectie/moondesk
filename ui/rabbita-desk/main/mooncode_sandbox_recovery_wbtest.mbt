///|
test "return receipt recovery remains available after acknowledged return and reload" {
  let receipt = sandbox_ui_test_receipt()
  let key = receipt.review_key()
  let base = {
    ..init_model(),
    mooncode_sandbox_review_key: key,
    mooncode_sandbox_selected_paths: ["src/main.mbt"],
  }
  let result = sandbox_ui_promotion_result(
    receipt,
    "applied-durable",
    true,
    ["src/main.mbt"],
    [],
    false,
    "",
  )
  let (_, saved) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    CompletedMoonCodeSandboxPromotion(key, 0, Ok(result)),
    base,
  )
  assert_true(saved.mooncode_sandbox_locked_review_keys.contains(key))
  assert_eq(saved.mooncode_sandbox_selected_paths, ["src/main.mbt"])
  assert_true(saved.mooncode_sandbox_promotion_status.contains("src/main.mbt"))
  let markup = render_test_dom(
    component_of_html(
      render_mooncode_sandbox_receipt(code_mode_test_dispatch, saved, receipt),
    ),
  )
  assert_true(markup.contains("sandbox-recover-receipt"))
  assert_true(markup.contains("Promotion locked"))
  assert_true(markup.contains("copies the file again"))
  let (_, recovering) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    RecoverMoonCodeSandboxReceipt(receipt),
    saved,
  )
  assert_true(recovering.mooncode_sandbox_promotion_pending)
  assert_true(
    recovering.mooncode_sandbox_promotion_status.contains(
      "No execution or promotion",
    ),
  )
  let (_, reloaded) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    ToggleMoonCodeSandboxFile(receipt, "src/main.mbt"),
    init_model(),
  )
  let (_, after_reload) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    RecoverMoonCodeSandboxReceipt(receipt),
    reloaded,
  )
  assert_true(after_reload.mooncode_sandbox_promotion_pending)
  assert_eq(after_reload.mooncode_sandbox_selected_paths, ["src/main.mbt"])
}

///|
test "return receipt recovery ignores repeat clicks and changed selection while pending" {
  let receipt = sandbox_ui_test_receipt()
  let key = receipt.review_key()
  let base = {
    ..init_model(),
    mooncode_sandbox_review_key: key,
    mooncode_sandbox_selected_paths: ["src/main.mbt"],
  }
  let (_, pending) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    RecoverMoonCodeSandboxReceipt(receipt),
    base,
  )
  for
    message in [
      RecoverMoonCodeSandboxReceipt(receipt),
      PromoteMoonCodeSandboxReceipt(receipt),
      ToggleMoonCodeSandboxFile(receipt, "notes.txt"),
    ] {
    let (_, unchanged) = update_mooncode_session_actions(
      code_mode_test_dispatch, message, pending,
    )
    assert_eq(unchanged.mooncode_sandbox_selected_paths, ["src/main.mbt"])
    assert_eq(
      unchanged.mooncode_sandbox_promotion_status,
      pending.mooncode_sandbox_promotion_status,
    )
    assert_true(unchanged.mooncode_sandbox_promotion_pending)
  }
  let (_, stale) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    CompletedMoonCodeSandboxPromotion("other-receipt", 0, Err("wrong response")),
    pending,
  )
  assert_true(stale.mooncode_sandbox_promotion_pending)
  let (_, missing) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    RecoverMoonCodeSandboxReceipt(receipt),
    init_model(),
  )
  assert_false(missing.mooncode_sandbox_promotion_pending)
  assert_true(
    missing.mooncode_sandbox_promotion_status.contains("Select exactly one"),
  )
}

///|
test "return receipt recovery failures retain selection without claiming a destination" {
  let receipt = sandbox_ui_test_receipt()
  let key = receipt.review_key()
  let base = {
    ..init_model(),
    mooncode_sandbox_review_key: key,
    mooncode_sandbox_selected_paths: ["src/main.mbt"],
    mooncode_sandbox_promotion_pending: true,
  }
  let (_, failed) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    CompletedMoonCodeSandboxPromotion(
      key,
      0,
      Err("No matching saved return receipt; destination unresolved"),
    ),
    base,
  )
  assert_false(failed.mooncode_sandbox_promotion_pending)
  assert_eq(failed.mooncode_sandbox_selected_paths, ["src/main.mbt"])
  assert_false(failed.mooncode_sandbox_locked_review_keys.contains(key))
  assert_true(failed.mooncode_sandbox_promotion_status.contains("unresolved"))
}

///|
fn return_http_install() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_state : @bridge.V = @bridge.object([
          ("previous", @bridge.get(@bridge.global("globalThis"), "fetch")),
          ("requests", @bridge.list([])),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__returnReceiptHttp",
          v_state,
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value((v_url : @bridge.V, arg_1 : @bridge.V) => {
            let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
              @bridge.object([])
            })
            @bridge.construct(@bridge.global("Promise"), [
              @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
                @bridge.call(@bridge.get(v_state, "requests"), "push", [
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
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
test "newer receipt selection remains usable while an older response arrives late" {
  let old = sandbox_ui_test_receipt()
  let newer = sandbox_ui_test_receipt(retention_id="retention-newer")
  let pending = {
    ..init_model(),
    mooncode_sandbox_review_key: old.review_key(),
    mooncode_sandbox_selected_paths: ["src/main.mbt"],
    mooncode_sandbox_promotion_pending: true,
  }
  let (_, selected) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    ToggleMoonCodeSandboxFile(newer, "notes.txt"),
    pending,
  )
  assert_eq(selected.mooncode_sandbox_review_key, newer.review_key())
  assert_false(selected.mooncode_sandbox_promotion_pending)
  assert_eq(selected.mooncode_sandbox_selected_paths, ["notes.txt"])
  let (_, late) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    CompletedMoonCodeSandboxPromotion(
      old.review_key(),
      0,
      Err("late old error"),
    ),
    selected,
  )
  assert_eq(late.mooncode_sandbox_review_key, newer.review_key())
  assert_eq(late.mooncode_sandbox_promotion_status, "")
  let (_, recovering) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    RecoverMoonCodeSandboxReceipt(newer),
    late,
  )
  assert_true(recovering.mooncode_sandbox_promotion_pending)
  assert_eq(recovering.mooncode_sandbox_selected_paths, ["notes.txt"])
  let (_, returned) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    ToggleMoonCodeSandboxFile(old, "src/main.mbt"),
    recovering,
  )
  let (_, again) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    RecoverMoonCodeSandboxReceipt(old),
    returned,
  )
  let (_, outdated_same_receipt) = update_mooncode_session_actions(
    code_mode_test_dispatch,
    CompletedMoonCodeSandboxPromotion(old.review_key(), 0, Err("older visit")),
    again,
  )
  assert_true(outdated_same_receipt.mooncode_sandbox_promotion_pending)
  assert_eq(
    outdated_same_receipt.mooncode_sandbox_request_generation,
    again.mooncode_sandbox_request_generation,
  )
  assert_false(
    outdated_same_receipt.mooncode_sandbox_promotion_status.contains(
      "older visit",
    ),
  )
}

///|
fn return_http_restore() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "__returnReceiptHttp"),
            "previous",
          ),
        )
        |> ignore
        @bridge.remove(@bridge.global("globalThis"), "__returnReceiptHttp")
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn return_http_requests() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.call(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "__returnReceiptHttp"),
            "requests",
          ),
          "map",
          [
            @bridge.value((v_r : @bridge.V) => {
              @bridge.object([
                ("url", @bridge.get(v_r, "url")),
                ("method", @bridge.get(@bridge.get(v_r, "options"), "method")),
                (
                  "body",
                  @bridge.call(@bridge.global("JSON"), "parse", [
                    @bridge.get(@bridge.get(v_r, "options"), "body"),
                  ]),
                ),
              ])
            }),
          ],
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn return_http_resolve(
  index : Int32,
  payload : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V, v_payload : @bridge.V) => {
      @bridge.call(
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "__returnReceiptHttp"),
            "requests",
          ),
          @bridge.text(v_index),
        ),
        "resolve",
        [
          @bridge.object([
            ("ok", @bridge.value(true)),
            ("status", @bridge.value(200)),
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
    [@bridge.value(index), @bridge.value(payload)],
  ).cast()
}

///|
async test "actual recovery effect uses only the receipt endpoint and rejects mismatched readback" {
  return_http_install()
  defer return_http_restore()
  let scheduler : RequestedSelectionTestScheduler = RequestedSelectionTestScheduler::{
  }
  let receipt = sandbox_ui_test_receipt()
  let key = receipt.review_key()
  let base = {
    ..init_model(),
    mooncode_sandbox_review_key: key,
    mooncode_sandbox_selected_paths: ["src/main.mbt"],
  }
  let cell = Ref(base)
  fn dispatch(message : Msg) -> @rabbita.Cmd {
    let (command, next) = update_mooncode_session_actions(
      dispatch,
      message,
      cell.val,
    )
    cell.val = next
    @cmd.Scheduler::add(scheduler, command)
    @rabbita.none
  }
  ignore(dispatch(RecoverMoonCodeSandboxReceipt(receipt)))
  ignore(dispatch(PromoteMoonCodeSandboxReceipt(receipt)))
  guard @json.parse(return_http_requests()) is [Object(request)] else {
    fail("Expected exactly one recovery request")
  }
  assert_eq(
    request.get("url"),
    Some("/api/mooncode/execution-sandbox/promotion-receipt"),
  )
  assert_eq(request.get("method"), Some("POST"))
  assert_eq(
    request.get("body"),
    Some(
      mooncode_sandbox_promotion_request(receipt, ["src/main.mbt"])
      .unwrap()
      .to_json(),
    ),
  )
  let applied = sandbox_ui_promotion_result(
    receipt,
    "applied-durable",
    true,
    ["src/main.mbt"],
    [],
    false,
    "",
  )
  ignore(return_http_resolve(0, applied.to_json().stringify()).wait())
  assert_false(cell.val.mooncode_sandbox_promotion_pending)
  assert_true(cell.val.mooncode_sandbox_locked_review_keys.contains(key))
  assert_true(
    cell.val.mooncode_sandbox_promotion_status.contains("src/main.mbt"),
  )
  cell.val = base
  ignore(dispatch(RecoverMoonCodeSandboxReceipt(receipt)))
  let wrong = { ..applied, command_digest: "f".repeat(64), }
  ignore(return_http_resolve(1, wrong.to_json().stringify()).wait())
  assert_false(cell.val.mooncode_sandbox_promotion_pending)
  assert_false(cell.val.mooncode_sandbox_locked_review_keys.contains(key))
  assert_true(
    cell.val.mooncode_sandbox_promotion_status.contains("did not match"),
  )
}
