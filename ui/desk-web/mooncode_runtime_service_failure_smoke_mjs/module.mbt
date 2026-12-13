///|
/// scripts/mooncode_runtime_service_failure_smoke.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_turn_by_command : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_run_smoke : Ref[@bridge.V] = Ref(@bridge.missing)
    v_turn_by_command.val = @bridge.value((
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
                    ("title", @bridge.value("MoonCode - Runtime Failure Smoke")),
                    (
                      "message",
                      @bridge.value(
                        "Prove runtime-service failure becomes a visible reply.",
                      ),
                    ),
                    (
                      "client_turn_id",
                      @bridge.value("runtime-service-failure-client-turn-1"),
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
        let v_command_id : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "acceptedCommandId"),
          [v_created],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.and_then(v_session_id, () => v_command_id),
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
            "Create response should stay queued: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_created,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_initial_turn : @bridge.V = @bridge.checked_invoke(
          v_turn_by_command.val,
          [v_created, v_command_id],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_initial_turn, "status"),
              @bridge.value("queued"),
            ),
          ),
          @bridge.value(
            "Initial turn should be queued: " +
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
            !@bridge.truth(
              @bridge.get(@bridge.get(v_initial_turn, "assistant"), "content"),
            ),
          ),
          @bridge.value(
            "Submit path should not fabricate an assistant reply: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_initial_turn,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_runtime_failure : @bridge.V = @bridge.resolve(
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
                      @bridge.value("mooncode-runtime-service-failure-smoke"),
                    ),
                    ("max_turns", @bridge.value(1)),
                    ("live_wait_ms", @bridge.value(0)),
                    ("poll_ms", @bridge.value(25)),
                  ]),
                ]),
              ),
            ]),
            @bridge.list([@bridge.value(409), @bridge.value(502)]),
          ]),
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_runtime_failure, "ok"),
              @bridge.value(false),
            ),
          ),
          @bridge.value(
            "Runtime-service failure should be an API error: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_runtime_failure,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_projected : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "waitFor"), [
            @bridge.value("durable runtime failure projection"),
            @bridge.value(() => {
              @bridge.promise(() => {
                let v_session : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "fetchCanonicalSession"),
                    [@bridge.get(v_moondesk, "base"), v_session_id],
                  ),
                )
                let v_turn : @bridge.V = @bridge.checked_invoke(
                  v_turn_by_command.val,
                  [v_session, v_command_id],
                )
                return if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_turn, "status"),
                          @bridge.value("failed"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_turn, "assistant"),
                              "status",
                            ),
                            @bridge.value("failed"),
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
            @bridge.value(10000),
          ]),
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(@bridge.get(v_projected, "turn"), "assistant"),
              "content",
            ),
            "includes",
            [@bridge.value("MoonClaw")],
          ),
          @bridge.value(
            "Failed assistant content should explain the MoonClaw runtime failure: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_projected, "turn"),
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_projected, "session"),
                  "mooncode_summary",
                ),
                "append_log_count",
              ),
              @bridge.value(2),
            ),
          ),
          @bridge.value(
            "Expected prompt plus one runtime failure event: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_projected, "session"),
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
            "Runtime-service failure smoke created legacy .moonclaw root",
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
              ("command_id", v_command_id),
              (
                "turn_status",
                @bridge.get(@bridge.get(v_projected, "turn"), "status"),
              ),
              (
                "assistant_status",
                @bridge.get(
                  @bridge.get(@bridge.get(v_projected, "turn"), "assistant"),
                  "status",
                ),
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
