///|
/// scripts/mooncode_live_runtime_contract_smoke.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_run_smoke : Ref[@bridge.V] = Ref(@bridge.missing)
    v_run_smoke.val = @bridge.value(() => {
      @bridge.promise(() => {
        let v_watched : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_turns : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_moonclaw : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "startMoonClaw"), []),
        )
        let v_moondesk : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "startMoondesk"), []),
        )
        let v_reply : @bridge.V = @bridge.value(
          "Live MoonClaw runtime contract smoke reply.",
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
                      @bridge.value("MoonCode - Live Runtime Contract Smoke"),
                    ),
                    ("message", @bridge.value("Live runtime contract smoke")),
                    (
                      "client_turn_id",
                      @bridge.value("live-runtime-contract-client-turn"),
                    ),
                    ("model", @bridge.value("codex/gpt-5.4")),
                    ("web_search", @bridge.value(false)),
                    ("max_turns", @bridge.value(1)),
                    ("live_wait_ms", @bridge.value(0)),
                    ("poll_ms", @bridge.value(25)),
                    (
                      "runtime_tool_calls",
                      @bridge.list([
                        @bridge.object([
                          ("tool", @bridge.value("finish")),
                          ("arguments", @bridge.object([("answer", v_reply)])),
                        ]),
                      ]),
                    ),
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
        v_watched.val = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "waitFor"), [
            @bridge.value("MoonDesk typed watch contract"),
            @bridge.value(() => {
              @bridge.promise(() => {
                let v_watched : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_moondesk, "base")) +
                      "/api/mooncode/sessions/" +
                      @bridge.text(
                        @bridge.checked_invoke(
                          @bridge.global("encodeURIComponent"),
                          [v_session_id],
                        ),
                      ) +
                      "/watch?since_revision=0&since_sequence=0",
                    ),
                  ]),
                )
                let v_valid : @bridge.V = @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_watched, "changed"),
                          @bridge.value(true),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_watched, "session_id"),
                            v_session_id,
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.loose_equal(
                          @bridge.get(v_watched, "snapshot"),
                          @bridge.null_value,
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.checked_method_if(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_watched, "snapshot"),
                          "mooncode_conversation",
                        ),
                        "turns",
                      ),
                      "some",
                      [
                        @bridge.value((v_item : @bridge.V) => {
                          @bridge.and_then(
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
                                    @bridge.get(v_item, "assistant"),
                                    "content",
                                  ),
                                  v_reply,
                                ),
                              )
                            },
                          )
                        }),
                      ],
                    )
                  },
                )
                return if @bridge.truth(v_valid) {
                  v_watched
                } else {
                  @bridge.null_value
                }
              })
            }),
            @bridge.value(20000),
          ]),
        )
        let v_session : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(
            @bridge.get(bindings, "fetchCanonicalSession"),
            [@bridge.get(v_moondesk, "base"), v_session_id],
          ),
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(@bridge.get(v_session, "id"), v_session_id),
          ),
          @bridge.value(
            "MoonDesk session missing after native import: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_session,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        v_turns.val = @bridge.alternative(
          @bridge.get(@bridge.get(v_session, "mooncode_conversation"), "turns"),
          () => @bridge.list([]),
        )
        let v_turn : @bridge.V = @bridge.checked_call(v_turns.val, "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "command_id"), v_command_id),
            )
          }),
        ])
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_turn, "assistant"), "content"),
              v_reply,
            ),
          ),
          @bridge.value(
            "Native reply was not canonical conversation output: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_turns.val,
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
          @bridge.value("Live runtime smoke created legacy .moonclaw root"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("ok", @bridge.value(true)),
              ("suite_root", @bridge.get(bindings, "suiteRoot")),
              ("moondesk", @bridge.get(v_moondesk, "base")),
              ("moonclaw", @bridge.get(v_moonclaw, "base")),
              ("session_id", v_session_id),
              ("command_id", v_command_id),
              ("watch_contract_id", @bridge.get(v_watched.val, "contract_id")),
              ("changed", @bridge.get(v_watched.val, "changed")),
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
