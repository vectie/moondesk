///|
/// scripts/mooncode_live_runtime_loop_smoke.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_run_smoke : Ref[@bridge.V] = Ref(@bridge.missing)
    v_run_smoke.val = @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "startMoonClaw"), []),
        )
        |> ignore
        let v_moondesk : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "startMoondesk"), []),
        )
        let v_proof_path : @bridge.V = @bridge.value(
          "tools/live-runtime-loop/proof.txt",
        )
        let v_proof_text : @bridge.V = @bridge.value(
          "phase18 native runtime loop proof",
        )
        let v_reply : @bridge.V = @bridge.value(
          "Live MoonClaw runtime loop completed.",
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
                      @bridge.value("MoonCode - Live Runtime Loop Smoke"),
                    ),
                    (
                      "message",
                      @bridge.value(
                        "Create a deterministic runtime-loop proof.",
                      ),
                    ),
                    (
                      "client_turn_id",
                      @bridge.value("live-runtime-loop-client-turn"),
                    ),
                    ("model", @bridge.value("codex/gpt-5.4")),
                    ("web_search", @bridge.value(false)),
                    ("max_turns", @bridge.value(2)),
                    ("live_wait_ms", @bridge.value(0)),
                    ("poll_ms", @bridge.value(25)),
                    (
                      "runtime_tool_calls",
                      @bridge.list([
                        @bridge.object([
                          ("tool", @bridge.value("write")),
                          (
                            "arguments",
                            @bridge.object([
                              ("path", v_proof_path),
                              ("content", v_proof_text),
                            ]),
                          ),
                        ]),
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
        @bridge.resolve(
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
                      @bridge.value("mooncode-live-runtime-loop-smoke"),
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
        let v_proof_file : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "path"),
          "join",
          [@bridge.get(bindings, "suiteRoot"), v_proof_path],
        )
        let v_final_state : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "waitFor"), [
            @bridge.value("MoonClaw loop proof and canonical reply"),
            @bridge.value(() => {
              @bridge.promise(() => {
                let v_turns : Ref[@bridge.V] = Ref(@bridge.missing)
                @bridge.resolve(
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
                      "/runtime-events",
                    ),
                  ]),
                )
                |> ignore
                let v_session : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "fetchCanonicalSession"),
                    [@bridge.get(v_moondesk, "base"), v_session_id],
                  ),
                )
                v_turns.val = @bridge.alternative(
                  @bridge.get(
                    @bridge.get(v_session, "mooncode_conversation"),
                    "turns",
                  ),
                  () => @bridge.list([]),
                )
                let v_turn : @bridge.V = @bridge.checked_call(
                  v_turns.val,
                  "find",
                  [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "command_id"),
                          v_command_id,
                        ),
                      )
                    }),
                  ],
                )
                let v_proof_ready : @bridge.V = @bridge.and_then(
                  @bridge.checked_call(
                    @bridge.get(bindings, "fs"),
                    "existsSync",
                    [v_proof_file],
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.checked_call(
                          @bridge.get(bindings, "fs"),
                          "readFileSync",
                          [v_proof_file, @bridge.value("utf8")],
                        ),
                        v_proof_text,
                      ),
                    )
                  },
                )
                return if @bridge.truth(
                    @bridge.and_then(v_proof_ready, () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_turn, "assistant"),
                            "content",
                          ),
                          v_reply,
                        ),
                      )
                    }),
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
          @bridge.value("Live runtime loop smoke created legacy .moonclaw root"),
        ])
        |> ignore
        let v_restarted : @bridge.V = @bridge.resolve(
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
                      @bridge.value("mooncode-live-runtime-loop-smoke-restart"),
                    ),
                    ("max_turns", @bridge.value(1)),
                    ("live_wait_ms", @bridge.value(0)),
                    ("poll_ms", @bridge.value(25)),
                  ]),
                ]),
              ),
            ]),
          ]),
        )
        let v_restart_event : @bridge.V = @bridge.checked_call(
          @bridge.alternative(@bridge.get(v_restarted, "mooncode_events"), () => {
            @bridge.list([])
          }),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "kind"),
                    @bridge.value("runtime.service_started"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "consumer_id"),
                      @bridge.value("mooncode-live-runtime-loop-smoke-restart"),
                    ),
                  )
                },
              )
            }),
          ],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_restart_event, "status"),
              @bridge.value("running"),
            ),
          ),
          @bridge.value(
            "Terminal native service events should release the MoonDesk runtime-service lease: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_restarted,
              ]),
            ) +
            "",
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
                "status",
                @bridge.get(@bridge.get(v_final_state, "turn"), "status"),
              ),
              ("proof_path", v_proof_file),
              ("restart_service_id", @bridge.get(v_restart_event, "service_id")),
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
