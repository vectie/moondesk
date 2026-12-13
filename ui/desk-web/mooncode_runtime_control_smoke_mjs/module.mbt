///|
/// scripts/mooncode_runtime_control_smoke.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_decision_by_command : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_post_command : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_run_smoke : Ref[@bridge.V] = Ref(@bridge.missing)
    v_decision_by_command.val = @bridge.value((
      v_control : @bridge.V,
      v_command_id : @bridge.V,
    ) => {
      return @bridge.call(
        @bridge.alternative(@bridge.get(v_control, "decisions"), () => {
          @bridge.list([])
        }),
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
    v_post_command.val = @bridge.value((
      v_base : @bridge.V,
      v_session_id : @bridge.V,
      v_action : @bridge.V,
      v_message : @bridge.V,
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
                    ("action", v_action),
                    ("message", v_message),
                    ("client_turn_id", v_client_turn_id),
                    ("model", @bridge.value("codex/gpt-5.4")),
                    ("web_search", @bridge.value(false)),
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
        return v_command_id
      })
    })
    v_run_smoke.val = @bridge.value(() => {
      @bridge.promise(() => {
        let v_moondesk : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "startMoondesk"), []),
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
                    ("title", @bridge.value("MoonCode - Runtime Control Smoke")),
                    (
                      "message",
                      @bridge.value("Start a pending control smoke turn."),
                    ),
                    (
                      "client_turn_id",
                      @bridge.value("runtime-control-client-turn-1"),
                    ),
                    ("model", @bridge.value("codex/gpt-5.4")),
                    ("web_search", @bridge.value(false)),
                  ]),
                ]),
              ),
            ]),
          ]),
        )
        let v_session_id : @bridge.V = @bridge.get(v_created, "id")
        let v_prompt_command_id : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "acceptedCommandId"),
          [v_created],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.and_then(v_session_id, () => v_prompt_command_id),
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
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_created, "status"),
              @bridge.value("queued"),
            ),
          ),
          @bridge.value(
            "Create response should stay queued before explicit runtime start: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_created,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_steer_command_id : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_post_command.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.value("steer"),
            @bridge.value(
              "Keep this turn focused on the append-only control contract.",
            ),
            @bridge.value("runtime-control-client-steer-1"),
          ]),
        )
        let v_cancel_command_id : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_post_command.val, [
            @bridge.get(v_moondesk, "base"),
            v_session_id,
            @bridge.value("cancel"),
            @bridge.value("Withdraw the pending turn before MoonClaw starts."),
            @bridge.value("runtime-control-client-cancel-1"),
          ]),
        )
        let v_command_queue : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_moondesk, "base")) +
              "/api/mooncode/sessions/" +
              @bridge.text(
                @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                  v_session_id,
                ]),
              ) +
              "/commands",
            ),
          ]),
        )
        let v_actions : @bridge.V = @bridge.checked_call(
          @bridge.alternative(@bridge.get(v_command_queue, "commands"), () => {
            @bridge.list([])
          }),
          "map",
          [@bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "action"))],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_actions,
              ]),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.list([
                  @bridge.value("prompt"),
                  @bridge.value("steer"),
                  @bridge.value("cancel"),
                ]),
              ]),
            ),
          ),
          @bridge.value(
            "Command queue order mismatch: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_command_queue, "commands"),
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_runtime_feed : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_moondesk, "base")) +
              "/api/mooncode/sessions/" +
              @bridge.text(
                @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                  v_session_id,
                ]),
              ) +
              "/runtime-commands",
            ),
          ]),
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_runtime_feed, "runtime_command_count"),
              @bridge.value(3),
            ),
          ),
          @bridge.value(
            "Runtime command count mismatch: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_runtime_feed,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.checked_call(
                  @bridge.alternative(@bridge.get(v_runtime_feed, "commands"), () => {
                    @bridge.list([])
                  }),
                  "map",
                  [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.get(v_item, "command_id")
                    }),
                  ],
                ),
              ]),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.list([
                  v_prompt_command_id, v_steer_command_id, v_cancel_command_id,
                ]),
              ]),
            ),
          ),
          @bridge.value(
            "Runtime command id order mismatch: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_runtime_feed, "commands"),
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_control : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_moondesk, "base")) +
              "/api/mooncode/sessions/" +
              @bridge.text(
                @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                  v_session_id,
                ]),
              ) +
              "/runtime-control",
            ),
          ]),
        )
        let v_prompt_decision : @bridge.V = @bridge.checked_invoke(
          v_decision_by_command.val,
          [v_control, v_prompt_command_id],
        )
        let v_steer_decision : @bridge.V = @bridge.checked_invoke(
          v_decision_by_command.val,
          [v_control, v_steer_command_id],
        )
        let v_cancel_decision : @bridge.V = @bridge.checked_invoke(
          v_decision_by_command.val,
          [v_control, v_cancel_command_id],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_prompt_decision, "effect"),
              @bridge.value("start-turn"),
            ),
          ),
          @bridge.value(
            "Prompt decision mismatch: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_control,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_steer_decision, "effect"),
              @bridge.value("queue-steer"),
            ),
          ),
          @bridge.value(
            "Steer decision mismatch: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_control,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_steer_decision, "target_command_id"),
              v_prompt_command_id,
            ),
          ),
          @bridge.value(
            "Steer target mismatch: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_control,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_cancel_decision, "effect"),
              @bridge.value("withdraw-pending"),
            ),
          ),
          @bridge.value(
            "Cancel decision mismatch: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_control,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_cancel_decision, "target_command_id"),
              v_prompt_command_id,
            ),
          ),
          @bridge.value(
            "Cancel target mismatch: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_control,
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
          @bridge.value("Runtime control smoke created legacy .moonclaw root"),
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
                @bridge.list([
                  v_prompt_command_id, v_steer_command_id, v_cancel_command_id,
                ]),
              ),
              (
                "effects",
                @bridge.list([
                  @bridge.get(v_prompt_decision, "effect"),
                  @bridge.get(v_steer_decision, "effect"),
                  @bridge.get(v_cancel_decision, "effect"),
                ]),
              ),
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
