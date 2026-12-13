///|
/// scripts/mooncode_live_runtime_multiturn_smoke.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_finish_call : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_session_turn : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_wait_for_reply : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_assert_append_only_turns : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_run_runtime_service : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_post_prompt : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_run_smoke : Ref[@bridge.V] = Ref(@bridge.missing)
    v_finish_call.val = @bridge.value((v_answer : @bridge.V) => {
      return @bridge.list([
        @bridge.object([
          ("tool", @bridge.value("finish")),
          ("arguments", @bridge.object([("answer", v_answer)])),
        ]),
      ])
    })
    v_session_turn.val = @bridge.value((
      v_session : @bridge.V,
      v_command_id : @bridge.V,
    ) => {
      let v_turns : Ref[@bridge.V] = Ref(@bridge.missing)
      v_turns.val = @bridge.alternative(
        @bridge.get(@bridge.get(v_session, "mooncode_conversation"), "turns"),
        () => @bridge.list([]),
      )
      return @bridge.call(v_turns.val, "find", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_item, "command_id"), v_command_id),
          )
        }),
      ])
    })
    v_wait_for_reply.val = @bridge.value((
      v_base : @bridge.V,
      v_session_id : @bridge.V,
      v_command_id : @bridge.V,
      v_answer : @bridge.V,
    ) => {
      @bridge.promise(() => {
        return @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "waitFor"), [
            @bridge.value(
              "canonical reply for " + @bridge.text(v_command_id) + "",
            ),
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
                    @bridge.value(
                      "" +
                      @bridge.text(v_base) +
                      "/api/mooncode/sessions/" +
                      @bridge.text(
                        @bridge.checked_invoke(
                          @bridge.global("encodeURIComponent"),
                          [v_session_id],
                        ),
                      ) +
                      "/runtime-events",
                    ),
                  ]),
                )
                |> ignore
                let v_session : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "fetchCanonicalSession"),
                    [v_base, v_session_id],
                  ),
                )
                let v_turn : @bridge.V = @bridge.checked_invoke(
                  v_session_turn.val,
                  [v_session, v_command_id],
                )
                return if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_turn, "assistant"),
                            "content",
                          ),
                          v_answer,
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_turn, "status"),
                            @bridge.value("done"),
                          ),
                        )
                      },
                    ),
                  ) {
                  @bridge.object([("session", v_session), ("turn", v_turn)])
                } else {
                  @bridge.null_value
                }
              })
            }),
            @bridge.value(60000),
          ]),
        )
      })
    })
    v_assert_append_only_turns.val = @bridge.value((
      v_session : @bridge.V,
      v_expected : @bridge.V,
    ) => {
      let v_turns : Ref[@bridge.V] = Ref(@bridge.missing)
      v_turns.val = @bridge.alternative(
        @bridge.get(@bridge.get(v_session, "mooncode_conversation"), "turns"),
        () => @bridge.list([]),
      )
      @bridge.invoke(@bridge.get(bindings, "assert"), [
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_turns.val, "length"),
            @bridge.get(v_expected, "length"),
          ),
        ),
        @bridge.value(
          "Unexpected turn count: " +
          @bridge.text(
            @bridge.call(@bridge.global("JSON"), "stringify", [v_turns.val]),
          ) +
          "",
        ),
      ])
      |> ignore
      let v_seen : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
      for item_1255 in @bridge.entries(@bridge.call(v_expected, "entries", [])) {
        let group_1266 : @bridge.V = item_1255
        let v_index : @bridge.V = @bridge.get(group_1266, "0")
        let v_item : @bridge.V = @bridge.get(group_1266, "1")
        let v_turn : @bridge.V = @bridge.get(v_turns.val, @bridge.text(v_index))
        @bridge.invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_turn, "command_id"),
              @bridge.get(v_item, "commandId"),
            ),
          ),
          @bridge.value(
            "Turn " +
            @bridge.text(v_index) +
            " command id mismatch: " +
            @bridge.text(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_turns.val]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_turn, "user"), "content"),
              @bridge.get(v_item, "message"),
            ),
          ),
          @bridge.value(
            "Turn " +
            @bridge.text(v_index) +
            " user mismatch: " +
            @bridge.text(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_turn]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_turn, "assistant"), "content"),
              @bridge.get(v_item, "answer"),
            ),
          ),
          @bridge.value(
            "Turn " +
            @bridge.text(v_index) +
            " assistant mismatch: " +
            @bridge.text(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_turn]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(@bridge.get(v_turn, "status"), @bridge.value("done")),
          ),
          @bridge.value(
            "Turn " +
            @bridge.text(v_index) +
            " did not finish: " +
            @bridge.text(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_turn]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_seen, "has", [@bridge.get(v_turn, "command_id")]),
            ),
          ),
          @bridge.value(
            "Duplicate command id in turns: " +
            @bridge.text(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_turns.val]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.call(v_seen, "add", [@bridge.get(v_turn, "command_id")])
        |> ignore
      }
      @bridge.missing
    })
    v_run_runtime_service.val = @bridge.value((
      v_base : @bridge.V,
      v_session_id : @bridge.V,
    ) => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
            @bridge.value(
              "" +
              @bridge.text(v_base) +
              "/api/mooncode/sessions/" +
              @bridge.text(
                @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                  v_session_id,
                ]),
              ) +
              "/runtime-service",
            ),
            @bridge.object([
              ("method", @bridge.value("POST")),
              (
                "body",
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    (
                      "consumer_id",
                      @bridge.value("mooncode-live-runtime-multiturn-smoke"),
                    ),
                    ("max_turns", @bridge.value(2)),
                    ("live_wait_ms", @bridge.value(0)),
                    ("poll_ms", @bridge.value(25)),
                  ]),
                ]),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    })
    v_post_prompt.val = @bridge.value((
      v_base : @bridge.V,
      v_session_id : @bridge.V,
      v_message : @bridge.V,
      v_answer : @bridge.V,
      v_client_turn_id : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_result : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
            @bridge.value(
              "" +
              @bridge.text(v_base) +
              "/api/mooncode/sessions/" +
              @bridge.text(
                @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                  v_session_id,
                ]),
              ) +
              "/commands",
            ),
            @bridge.object([
              ("method", @bridge.value("POST")),
              (
                "body",
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("action", @bridge.value("prompt")),
                    ("message", v_message),
                    ("client_turn_id", v_client_turn_id),
                    ("model", @bridge.value("codex/gpt-5.4")),
                    ("web_search", @bridge.value(false)),
                    ("max_turns", @bridge.value(2)),
                    ("live_wait_ms", @bridge.value(0)),
                    ("poll_ms", @bridge.value(25)),
                    (
                      "runtime_tool_calls",
                      @bridge.checked_invoke(v_finish_call.val, [v_answer]),
                    ),
                  ]),
                ]),
              ),
            ]),
          ]),
        )
        let v_command_id : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "acceptedCommandId"),
          [v_result],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          v_command_id,
          @bridge.value(
            "Command response did not include canonical command identity: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_result,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        return v_command_id
      })
    })
    v_run_smoke.val = @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "startMoonClaw"), []),
        )
        |> ignore
        let v_moondesk : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "startMoondesk"), []),
        )
        let v_expected : @bridge.V = @bridge.list([])
        let v_first : @bridge.V = @bridge.object([
          ("message", @bridge.value("First deterministic native runtime turn.")),
          ("answer", @bridge.value("First native runtime reply.")),
        ])
        let v_created : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_moondesk, "base")) +
              "/api/mooncode/sessions",
            ),
            @bridge.object([
              ("method", @bridge.value("POST")),
              (
                "body",
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    (
                      "title",
                      @bridge.value("MoonCode - Live Runtime Multiturn Smoke"),
                    ),
                    ("message", @bridge.get(v_first, "message")),
                    (
                      "client_turn_id",
                      @bridge.value("live-runtime-multiturn-client-turn-1"),
                    ),
                    ("model", @bridge.value("codex/gpt-5.4")),
                    ("web_search", @bridge.value(false)),
                    ("max_turns", @bridge.value(2)),
                    ("live_wait_ms", @bridge.value(0)),
                    ("poll_ms", @bridge.value(25)),
                    (
                      "runtime_tool_calls",
                      @bridge.checked_invoke(v_finish_call.val, [
                        @bridge.get(v_first, "answer"),
                      ]),
                    ),
                  ]),
                ]),
              ),
            ]),
          ]),
        )
        let v_session_id : @bridge.V = @bridge.get(v_created, "id")
        let v_first_command_id : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "acceptedCommandId"),
          [v_created],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.and_then(v_session_id, () => v_first_command_id),
          @bridge.value(
            "Created session did not return ids: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_created,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.checked_call(v_expected, "push", [
          {
            let object_3919 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_3919, v_first,
            ])
            |> ignore
            @bridge.put(object_3919, "commandId", v_first_command_id) |> ignore
            object_3919
          },
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_run_runtime_service.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
          ]),
        )
        |> ignore
        let mut v_state : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_wait_for_reply.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            v_first_command_id,
            @bridge.get(v_first, "answer"),
          ]),
        )
        @bridge.checked_invoke(v_assert_append_only_turns.val, [
          @bridge.get(v_state, "session"),
          v_expected,
        ])
        |> ignore
        let v_second : @bridge.V = @bridge.object([
          (
            "message",
            @bridge.value("Second deterministic native runtime turn."),
          ),
          ("answer", @bridge.value("Second native runtime reply.")),
        ])
        let v_second_command_id : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_post_prompt.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.get(v_second, "message"),
            @bridge.get(v_second, "answer"),
            @bridge.value("live-runtime-multiturn-client-turn-2"),
          ]),
        )
        @bridge.checked_call(v_expected, "push", [
          {
            let object_4463 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4463, v_second,
            ])
            |> ignore
            @bridge.put(object_4463, "commandId", v_second_command_id) |> ignore
            object_4463
          },
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_run_runtime_service.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
          ]),
        )
        |> ignore
        ({
          v_state = @bridge.resolve(
            @bridge.checked_invoke(v_wait_for_reply.val, [
              @bridge.get(v_moondesk, "base"),
              v_session_id,
              v_second_command_id,
              @bridge.get(v_second, "answer"),
            ]),
          )
          v_state
        })
        |> ignore
        @bridge.checked_invoke(v_assert_append_only_turns.val, [
          @bridge.get(v_state, "session"),
          v_expected,
        ])
        |> ignore
        let v_third : @bridge.V = @bridge.object([
          ("message", @bridge.value("Third deterministic native runtime turn.")),
          ("answer", @bridge.value("Third native runtime reply.")),
        ])
        let v_third_command_id : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_post_prompt.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.get(v_third, "message"),
            @bridge.get(v_third, "answer"),
            @bridge.value("live-runtime-multiturn-client-turn-3"),
          ]),
        )
        @bridge.checked_call(v_expected, "push", [
          {
            let object_5001 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_5001, v_third,
            ])
            |> ignore
            @bridge.put(object_5001, "commandId", v_third_command_id) |> ignore
            object_5001
          },
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_run_runtime_service.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
          ]),
        )
        |> ignore
        ({
          v_state = @bridge.resolve(
            @bridge.checked_invoke(v_wait_for_reply.val, [
              @bridge.get(v_moondesk, "base"),
              v_session_id,
              v_third_command_id,
              @bridge.get(v_third, "answer"),
            ]),
          )
          v_state
        })
        |> ignore
        @bridge.checked_invoke(v_assert_append_only_turns.val, [
          @bridge.get(v_state, "session"),
          v_expected,
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(@bridge.get(bindings, "fs"), "existsSync", [
                @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                  @bridge.get(bindings, "suiteRoot"),
                  @bridge.value(".moonclaw"),
                ]),
              ]),
            ),
          ),
          @bridge.value(
            "Live runtime multiturn smoke created legacy .moonclaw root",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("ok", @bridge.value(true)),
              ("suite_root", @bridge.get(bindings, "suiteRoot")),
              ("moondesk", @bridge.get(v_moondesk, "base")),
              ("session_id", v_session_id),
              (
                "command_ids",
                @bridge.checked_call(v_expected, "map", [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.get(v_item, "commandId")
                  }),
                ]),
              ),
              ("turn_count", @bridge.get(v_expected, "length")),
            ]),
            @bridge.null_value,
            @bridge.value(2),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    })
    {
      let outcome = @bridge.attempt_async(() => {
        @bridge.resolve(@bridge.checked_invoke(v_run_smoke.val, [])) |> ignore
        None
      })
      @bridge.checked_invoke(@bridge.get(bindings, "cleanupProcesses"), [])
      |> ignore
      match outcome {
        Ok(_) => ()
        Err(cause) => @bridge.throw_error(cause) |> ignore
      }
    }
    @bridge.object([])
  })
}
