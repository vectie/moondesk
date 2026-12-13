///|
/// scripts/mooncode_live_runtime_control_boundary_smoke.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_finish_call : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_start_service : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_post_command : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_fetch_session : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_session_turn : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_wait_for_reply : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_wait_for_event : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_assert_prompt_only_conversation : Ref[@bridge.V] = Ref(
      @bridge.missing,
    )
    let v_run_smoke : Ref[@bridge.V] = Ref(@bridge.missing)
    v_finish_call.val = @bridge.value((v_answer : @bridge.V) => {
      return @bridge.list([
        @bridge.object([
          ("tool", @bridge.value("finish")),
          ("arguments", @bridge.object([("answer", v_answer)])),
        ]),
      ])
    })
    v_start_service.val = @bridge.value((
      v_base : @bridge.V,
      v_session_id : @bridge.V,
      v_consumer_id : @bridge.V,
    ) => {
      @bridge.promise(() => {
        return @bridge.resolve(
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
                    ("consumer_id", v_consumer_id),
                    ("max_turns", @bridge.value(4)),
                    ("live_wait_ms", @bridge.value(0)),
                    ("poll_ms", @bridge.value(25)),
                  ]),
                ]),
              ),
            ]),
          ]),
        )
      })
    })
    v_post_command.val = @bridge.value((
      v_base : @bridge.V,
      v_session_id : @bridge.V,
      v_body : @bridge.V,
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
                  v_body,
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
            "Command response missing canonical command identity: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_result,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        return {
          let object_1089 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1089, v_result,
          ])
          |> ignore
          @bridge.put(object_1089, "command_id", v_command_id) |> ignore
          object_1089
        }
      })
    })
    v_fetch_session.val = @bridge.value((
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
              "/runtime-events",
            ),
          ]),
        )
        |> ignore
        return @bridge.resolve(
          @bridge.checked_invoke(
            @bridge.get(bindings, "fetchCanonicalSession"),
            [v_base, v_session_id],
          ),
        )
      })
    })
    v_session_turn.val = @bridge.value((
      v_session : @bridge.V,
      v_command_id : @bridge.V,
    ) => {
      return @bridge.call(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_session, "mooncode_conversation"), "turns"),
          () => @bridge.list([]),
        ),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "command_id"), v_command_id),
            )
          }),
        ],
      )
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
                let v_session : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_fetch_session.val, [
                    v_base, v_session_id,
                  ]),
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
    v_wait_for_event.val = @bridge.value((
      v_base : @bridge.V,
      v_session_id : @bridge.V,
      v_kind : @bridge.V,
      v_command_id : @bridge.V,
    ) => {
      @bridge.promise(() => {
        return @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "waitFor"), [
            @bridge.value(
              "" +
              @bridge.text(v_kind) +
              " for " +
              @bridge.text(v_command_id) +
              "",
            ),
            @bridge.value(() => {
              @bridge.promise(() => {
                let v_events : @bridge.V = @bridge.resolve(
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
                let v_found : @bridge.V = @bridge.checked_call(
                  @bridge.alternative(@bridge.get(v_events, "events"), () => {
                    @bridge.list([])
                  }),
                  "find",
                  [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(@bridge.get(v_item, "kind"), v_kind),
                        ),
                        () => {
                          @bridge.alternative(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_item, "command_id"),
                                v_command_id,
                              ),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(
                                    @bridge.get(v_item, "command_packet"),
                                    "command_id",
                                  ),
                                  v_command_id,
                                ),
                              )
                            },
                          )
                        },
                      )
                    }),
                  ],
                )
                let v_session : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_fetch_session.val, [
                    v_base, v_session_id,
                  ]),
                )
                return if @bridge.truth(v_found) {
                  @bridge.object([("event", v_found), ("session", v_session)])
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
    v_assert_prompt_only_conversation.val = @bridge.value((
      v_session : @bridge.V,
      v_expected : @bridge.V,
      v_blocked_text : @bridge.V,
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
          "Unexpected conversation turn count: " +
          @bridge.text(
            @bridge.call(@bridge.global("JSON"), "stringify", [v_turns.val]),
          ) +
          "",
        ),
      ])
      |> ignore
      for item_2686 in @bridge.entries(@bridge.call(v_expected, "entries", [])) {
        let group_2697 : @bridge.V = item_2686
        let v_index : @bridge.V = @bridge.get(group_2697, "0")
        let v_item : @bridge.V = @bridge.get(group_2697, "1")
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
            " command mismatch: " +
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
            " status mismatch: " +
            @bridge.text(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_turn]),
            ) +
            "",
          ),
        ])
        |> ignore
      }
      let v_rendered : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [
          @bridge.alternative(@bridge.get(v_session, "mooncode_conversation"), () => {
            @bridge.object([])
          }),
        ],
      )
      for item_3267 in @bridge.entries(v_blocked_text) {
        let v_text : @bridge.V = item_3267
        @bridge.invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            !@bridge.truth(@bridge.call(v_rendered, "includes", [v_text])),
          ),
          @bridge.value(
            "Control text leaked into conversation: " +
            @bridge.text(v_text) +
            "\n" +
            @bridge.text(v_rendered) +
            "",
          ),
        ])
        |> ignore
      }
      @bridge.missing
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
        let v_first : @bridge.V = @bridge.object([
          (
            "message",
            @bridge.value("First prompt for the control boundary smoke."),
          ),
          ("answer", @bridge.value("First boundary reply.")),
        ])
        let v_steer_text : @bridge.V = @bridge.value(
          "Keep the follow-up focused on scheduler-boundary control.",
        )
        let v_second : @bridge.V = @bridge.object([
          ("message", @bridge.value("Second prompt after deferred steering.")),
          ("answer", @bridge.value("Second boundary reply.")),
        ])
        let v_cancel_text : @bridge.V = @bridge.value(
          "Cancel after the prompt turns have settled.",
        )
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
                      @bridge.value("MoonCode - Runtime Control Boundary Smoke"),
                    ),
                    ("message", @bridge.get(v_first, "message")),
                    (
                      "client_turn_id",
                      @bridge.value("runtime-boundary-client-turn-1"),
                    ),
                    ("model", @bridge.value("codex/gpt-5.4")),
                    ("web_search", @bridge.value(false)),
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
            "Created session missing ids: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_created,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_start_service.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.value("mooncode-control-boundary-first"),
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
        let v_steer : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_post_command.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.object([
              ("action", @bridge.value("steer")),
              ("message", v_steer_text),
              ("client_turn_id", @bridge.value("runtime-boundary-client-steer")),
              ("model", @bridge.value("codex/gpt-5.4")),
              ("web_search", @bridge.value(false)),
            ]),
          ]),
        )
        @bridge.resolve(
          @bridge.checked_invoke(v_start_service.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.value("mooncode-control-boundary-steer"),
          ]),
        )
        |> ignore
        ({
          v_state = @bridge.resolve(
            @bridge.checked_invoke(v_wait_for_event.val, [
              @bridge.get(v_moondesk, "base"),
              v_session_id,
              @bridge.value("steer_deferred"),
              @bridge.get(v_steer, "command_id"),
            ]),
          )
          v_state
        })
        |> ignore
        @bridge.checked_invoke(v_assert_prompt_only_conversation.val, [
          @bridge.get(v_state, "session"),
          @bridge.list([
            @bridge.object([
              ("commandId", v_first_command_id),
              ("message", @bridge.get(v_first, "message")),
              ("answer", @bridge.get(v_first, "answer")),
            ]),
          ]),
          @bridge.list([v_steer_text, v_cancel_text]),
        ])
        |> ignore
        let v_second_command : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_post_command.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.object([
              ("action", @bridge.value("prompt")),
              ("message", @bridge.get(v_second, "message")),
              (
                "client_turn_id",
                @bridge.value("runtime-boundary-client-turn-2"),
              ),
              ("model", @bridge.value("codex/gpt-5.4")),
              ("web_search", @bridge.value(false)),
              (
                "runtime_tool_calls",
                @bridge.checked_invoke(v_finish_call.val, [
                  @bridge.get(v_second, "answer"),
                ]),
              ),
            ]),
          ]),
        )
        @bridge.resolve(
          @bridge.checked_invoke(v_start_service.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.value("mooncode-control-boundary-second"),
          ]),
        )
        |> ignore
        ({
          v_state = @bridge.resolve(
            @bridge.checked_invoke(v_wait_for_reply.val, [
              @bridge.get(v_moondesk, "base"),
              v_session_id,
              @bridge.get(v_second_command, "command_id"),
              @bridge.get(v_second, "answer"),
            ]),
          )
          v_state
        })
        |> ignore
        ({
          v_state = @bridge.resolve(
            @bridge.checked_invoke(v_wait_for_event.val, [
              @bridge.get(v_moondesk, "base"),
              v_session_id,
              @bridge.value("steer_applied"),
              @bridge.get(v_steer, "command_id"),
            ]),
          )
          v_state
        })
        |> ignore
        let v_cancel : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_post_command.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.object([
              ("action", @bridge.value("cancel")),
              ("message", v_cancel_text),
              (
                "client_turn_id",
                @bridge.value("runtime-boundary-client-cancel"),
              ),
              ("model", @bridge.value("codex/gpt-5.4")),
              ("web_search", @bridge.value(false)),
            ]),
          ]),
        )
        @bridge.resolve(
          @bridge.checked_invoke(v_start_service.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.value("mooncode-control-boundary-cancel"),
          ]),
        )
        |> ignore
        ({
          v_state = @bridge.resolve(
            @bridge.checked_invoke(v_wait_for_event.val, [
              @bridge.get(v_moondesk, "base"),
              v_session_id,
              @bridge.value("cancel_dropped"),
              @bridge.get(v_cancel, "command_id"),
            ]),
          )
          v_state
        })
        |> ignore
        @bridge.checked_invoke(v_assert_prompt_only_conversation.val, [
          @bridge.get(v_state, "session"),
          @bridge.list([
            @bridge.object([
              ("commandId", v_first_command_id),
              ("message", @bridge.get(v_first, "message")),
              ("answer", @bridge.get(v_first, "answer")),
            ]),
            @bridge.object([
              ("commandId", @bridge.get(v_second_command, "command_id")),
              ("message", @bridge.get(v_second, "message")),
              ("answer", @bridge.get(v_second, "answer")),
            ]),
          ]),
          @bridge.list([v_steer_text, v_cancel_text]),
        ])
        |> ignore
        let v_lifecycle : @bridge.V = @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.get(v_state, "session"), "mooncode_summary"),
            "steering_lifecycle",
          ),
          () => @bridge.object([]),
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_lifecycle, "latest_status"),
              @bridge.value("applied"),
            ),
          ),
          @bridge.value(
            "Steering lifecycle did not settle as applied: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_lifecycle,
              ]),
            ) +
            "",
          ),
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
            "Runtime control boundary smoke created legacy .moonclaw root",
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
                "prompt_command_ids",
                @bridge.list([
                  v_first_command_id,
                  @bridge.get(v_second_command, "command_id"),
                ]),
              ),
              ("steer_command_id", @bridge.get(v_steer, "command_id")),
              ("cancel_command_id", @bridge.get(v_cancel, "command_id")),
              ("steering_status", @bridge.get(v_lifecycle, "latest_status")),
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
