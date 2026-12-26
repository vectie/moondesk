///|
/// ui/rabbita-desk/mooncode-media-tools-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_recognition_class : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_composer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_update_summary : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stop_listening : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stop_voice : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stop_realtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start_realtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stop_capture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_append_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_latest_answer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_speak : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start_listening : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start_capture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_attach_frame : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_shell : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_moon_code_media_tools : Ref[@bridge.V] = Ref(@bridge.missing)
  v_node.val = @bridge.value((
    v_tag : @bridge.V,
    v_class_name : @bridge.V,
    v_text : @bridge.V,
  ) => {
    let v_element : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [v_tag],
    )
    @bridge.put(v_element, "className", v_class_name) |> ignore
    if @bridge.truth(v_text) {
      @bridge.put(v_element, "textContent", v_text) |> ignore
    }
    return v_element
  })
  v_button.val = @bridge.value((v_label : @bridge.V, v_action : @bridge.V) => {
    let v_element : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("button"),
      @bridge.value("mooncode-media-button"),
      v_label,
    ])
    @bridge.put(v_element, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_element, "addEventListener", [
      @bridge.value("click"),
      v_action,
    ])
    |> ignore
    let v_icon : @bridge.V = @bridge.get(
      @bridge.object([
        ("Dictate", @bridge.value("mic")),
        ("Voice turns", @bridge.value("chat")),
        ("Stop speaking", @bridge.value("stop")),
        ("Share screen", @bridge.value("browser")),
        ("Attach this frame", @bridge.value("attach")),
        ("Stop capture", @bridge.value("stop")),
        ("Start provider voice", @bridge.value("mic")),
        ("Mute", @bridge.value("mic")),
        ("Interrupt voice", @bridge.value("stop")),
        ("Transcript to draft", @bridge.value("chat")),
      ]),
      @bridge.text(v_label),
    )
    if @bridge.truth(v_icon) {
      @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
        v_element, v_icon, v_label,
      ])
      |> ignore
    }
    return v_element
  })
  v_status.val = @bridge.value((v_message : @bridge.V, arg_1 : @bridge.V) => {
    let v_severity : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("info")
    })
    if @bridge.truth(
        @bridge.and_then(@bridge.get(v_state.val, "status"), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_state.val, "status"), "textContent"),
              v_message,
            ),
          )
        }),
      ) {
      @bridge.put(@bridge.get(v_state.val, "status"), "textContent", v_message)
      |> ignore
    }
    @bridge.put(v_state.val, "noticeSeverity", v_severity) |> ignore
    if @bridge.truth(@bridge.get(v_state.val, "status")) {
      @bridge.put(
        @bridge.get(@bridge.get(v_state.val, "status"), "dataset"),
        "severity",
        v_severity,
      )
      |> ignore
    }
    @bridge.invoke(v_update_summary.val, []) |> ignore
    @bridge.missing
  })
  v_update_summary.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "summary"))),
      ) {
      return @bridge.missing
    }
    let v_active : @bridge.V = @bridge.list([])
    if @bridge.truth(@bridge.get(v_state.val, "realtime")) {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_state.val, "realtimePhase"),
              @bridge.value("connected"),
            ),
          ),
        ) {
        @bridge.call(v_active, "push", [
          if @bridge.truth(@bridge.get(v_state.val, "realtimeMuted")) {
            @bridge.value("Muted")
          } else {
            @bridge.value("Voice connected")
          },
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_state.val, "realtimePhase"),
              @bridge.value("connecting"),
            ),
          ),
        ) {
        @bridge.call(v_active, "push", [@bridge.value("Connecting")]) |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_state.val, "realtimePhase"),
              @bridge.value("reconnecting"),
            ),
          ),
        ) {
        @bridge.call(v_active, "push", [@bridge.value("Reconnecting")])
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_state.val, "realtimePhase"),
              @bridge.value("playback-blocked"),
            ),
          ),
        ) {
        @bridge.call(v_active, "push", [@bridge.value("Audio paused")])
        |> ignore
      }
    }
    if @bridge.truth(@bridge.get(v_state.val, "recognition")) {
      @bridge.call(v_active, "push", [@bridge.value("Listening")]) |> ignore
    } else if @bridge.truth(@bridge.get(v_state.val, "speaking")) {
      @bridge.call(v_active, "push", [@bridge.value("Speaking")]) |> ignore
    } else if @bridge.truth(@bridge.get(v_state.val, "voice")) {
      @bridge.call(v_active, "push", [
        if @bridge.truth(@bridge.get(v_state.val, "waiting")) {
          @bridge.value("Waiting for answer")
        } else {
          @bridge.value("Voice turns on")
        },
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_state.val, "stream")) {
      @bridge.call(v_active, "push", [
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_state.val, "captureKind"),
                @bridge.value("screen"),
              ),
            ),
          ) {
          @bridge.value("Screen shared")
        } else {
          @bridge.value("Camera on")
        },
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state.val, "noticeSeverity"),
            @bridge.value("error"),
          ),
        ),
      ) {
      @bridge.call(v_active, "push", [@bridge.value("Needs attention")])
      |> ignore
    }
    let v_label : @bridge.V = @bridge.value(
      "Voice & screen" +
      @bridge.text(
        if @bridge.truth(@bridge.get(v_active, "length")) {
          @bridge.value(
            " · " +
            @bridge.text(
              @bridge.call(v_active, "join", [@bridge.value(" · ")]),
            ) +
            "",
          )
        } else {
          @bridge.value("")
        },
      ) +
      "",
    )
    let v_icon : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state.val, "noticeSeverity"),
            @bridge.value("error"),
          ),
        ),
      ) {
      @bridge.value("failed")
    } else if @bridge.truth(@bridge.get(v_state.val, "realtimeMuted")) {
      @bridge.value("mic-off")
    } else {
      @bridge.value("mic")
    }
    let v_signature : @bridge.V = @bridge.value(
      "" + @bridge.text(v_icon) + ":" + @bridge.text(v_label) + "",
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(
              @bridge.get(@bridge.get(v_state.val, "summary"), "dataset"),
              "signature",
            ),
            v_signature,
          ),
        ),
      ) {
      @bridge.put(
        @bridge.get(@bridge.get(v_state.val, "summary"), "dataset"),
        "signature",
        v_signature,
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_state.val, "summary"),
        "innerHTML",
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [v_icon]),
          ) +
          "" +
          @bridge.text(
            if @bridge.truth(@bridge.get(v_active, "length")) {
              @bridge.value(
                "<span class=\"mooncode-media-indicator\">" +
                @bridge.text(
                  @bridge.call(v_active, "join", [@bridge.value(" · ")]),
                ) +
                "</span>",
              )
            } else {
              @bridge.value("")
            },
          ) +
          "",
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(v_state.val, "summary"), "setAttribute", [
        @bridge.value("aria-label"),
        v_label,
      ])
      |> ignore
      @bridge.put(@bridge.get(v_state.val, "summary"), "title", v_label)
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(v_state.val, "summary"), "dataset"),
        "tooltip",
        v_label,
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(v_state.val, "summary"), "dataset"),
        "active",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
            @bridge.get(v_active, "length"),
          ]),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(v_state.val, "summary"), "dataset"),
        "severity",
        @bridge.alternative(@bridge.get(v_state.val, "noticeSeverity"), () => {
          @bridge.value("info")
        }),
      )
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_state.val, "screenButton")) {
      @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
        @bridge.get(v_state.val, "screenButton"),
        @bridge.value("browser"),
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_state.val, "stream"), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state.val, "captureKind"),
                  @bridge.value("screen"),
                ),
              )
            }),
          ) {
          @bridge.value("Choose another screen")
        } else {
          @bridge.value("Share screen")
        },
        @bridge.object([
          (
            "pressed",
            @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
              @bridge.and_then(@bridge.get(v_state.val, "stream"), () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_state.val, "captureKind"),
                    @bridge.value("screen"),
                  ),
                )
              }),
            ]),
          ),
        ]),
      ])
      |> ignore
    }
    @bridge.method_if(
      @bridge.get(v_state.val, "cameraButton"),
      "setAttribute",
      [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
            @bridge.and_then(@bridge.get(v_state.val, "stream"), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state.val, "captureKind"),
                  @bridge.value("camera"),
                ),
              )
            }),
          ]),
        ]),
      ],
    )
    |> ignore
    if @bridge.truth(@bridge.get(v_state.val, "stopSpeaking")) {
      @bridge.put(
        @bridge.get(v_state.val, "stopSpeaking"),
        "disabled",
        @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "voice"))),
          () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "speaking")))
          },
        ),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_stop_listening.val = @bridge.value(() => {
    let v_recognition : Ref[@bridge.V] = Ref(@bridge.missing)
    v_recognition.val = @bridge.get(v_state.val, "recognition")
    @bridge.put(v_state.val, "recognition", @bridge.null_value) |> ignore
    @bridge.method_if(v_recognition.val, "abort", []) |> ignore
    @bridge.invoke(v_update_summary.val, []) |> ignore
    if @bridge.truth(@bridge.get(v_state.val, "dictate")) {
      @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
        @bridge.get(v_state.val, "dictate"),
        @bridge.value("mic"),
        @bridge.value("Dictate into draft"),
        @bridge.object([("pressed", @bridge.value(false))]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_stop_voice.val = @bridge.value(() => {
    ({
      let prior = @bridge.get(v_state.val, "speechToken")
      @bridge.put(
        v_state.val,
        "speechToken",
        @bridge.add(@bridge.get(v_state.val, "speechToken"), @bridge.value(1)),
      )
      |> ignore
      prior
    })
    |> ignore
    @bridge.put(v_state.val, "voice", @bridge.value(false)) |> ignore
    @bridge.put(v_state.val, "waiting", @bridge.value(false)) |> ignore
    @bridge.put(v_state.val, "speaking", @bridge.value(false)) |> ignore
    @bridge.invoke(v_stop_listening.val, []) |> ignore
    @bridge.method_if(
      @bridge.get(@bridge.environment(bindings, "window"), "speechSynthesis"),
      "cancel",
      [],
    )
    |> ignore
    if @bridge.truth(@bridge.get(v_state.val, "voiceButton")) {
      @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
        @bridge.get(v_state.val, "voiceButton"),
        @bridge.value("chat"),
        @bridge.value("Start voice turns: send each phrase and read the answer"),
        @bridge.object([("pressed", @bridge.value(false))]),
      ])
      |> ignore
    }
    @bridge.invoke(v_update_summary.val, []) |> ignore
    @bridge.missing
  })
  v_stop_realtime.val = @bridge.value(() => {
    let v_realtime : Ref[@bridge.V] = Ref(@bridge.missing)
    v_realtime.val = @bridge.get(v_state.val, "realtime")
    @bridge.put(v_state.val, "realtime", @bridge.null_value) |> ignore
    @bridge.method_if(v_realtime.val, "close", []) |> ignore
    @bridge.put(v_state.val, "realtimeWaiting", @bridge.value(false)) |> ignore
    @bridge.put(v_state.val, "realtimeMuted", @bridge.value(false)) |> ignore
    @bridge.put(v_state.val, "realtimePhase", @bridge.value("closed")) |> ignore
    if @bridge.truth(@bridge.get(v_state.val, "realtimeAudio")) {
      @bridge.put(
        @bridge.get(v_state.val, "realtimeAudio"),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_state.val, "realtimeStart")) {
      @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
        @bridge.get(v_state.val, "realtimeStart"),
        @bridge.value("mic"),
        @bridge.value("Start provider voice"),
        @bridge.object([("pressed", @bridge.value(false))]),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_state.val, "realtimeMute")) {
      @bridge.put(
        @bridge.get(v_state.val, "realtimeMute"),
        "disabled",
        @bridge.value(true),
      )
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
        @bridge.get(v_state.val, "realtimeMute"),
        @bridge.value("mic"),
        @bridge.value("Mute microphone"),
        @bridge.object([("pressed", @bridge.value(false))]),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_state.val, "realtimeInterrupt")) {
      @bridge.put(
        @bridge.get(v_state.val, "realtimeInterrupt"),
        "disabled",
        @bridge.value(true),
      )
      |> ignore
    }
    @bridge.invoke(v_update_summary.val, []) |> ignore
    @bridge.missing
  })
  v_start_realtime.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_client : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(@bridge.get(v_state.val, "realtime")) {
        @bridge.checked_invoke(v_stop_realtime.val, []) |> ignore
        @bridge.checked_invoke(v_status.val, [
          @bridge.value("Provider voice ended."),
        ])
        |> ignore
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.checked_method_if(
            @bridge.get(@bridge.checked_invoke(v_composer.val, []), "value"),
            "trim",
            [],
          ),
        ) {
        @bridge.checked_invoke(v_status.val, [
          @bridge.value(
            "Send or clear your existing draft before starting provider voice.",
          ),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v_composer.val, []),
          "focus",
          [],
        )
        |> ignore
        return @bridge.missing
      }
      @bridge.checked_invoke(v_stop_voice.val, []) |> ignore
      let v_root : @bridge.V = @bridge.checked_call(
        @bridge.environment(bindings, "document"),
        "querySelector",
        [@bridge.value("[data-testid=\"mooncode-center\"]")],
      )
      v_workspace_id.val = @bridge.get(
        @bridge.get(v_root, "dataset"),
        "workspaceId",
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_workspace_id.val))) {
        @bridge.checked_invoke(v_status.val, [
          @bridge.value("Choose a Book before starting provider voice."),
        ])
        |> ignore
        return @bridge.missing
      }
      @bridge.put(v_state.val, "realtimeLines", @bridge.list([])) |> ignore
      @bridge.put(
        @bridge.get(v_state.val, "realtimeTranscript"),
        "textContent",
        @bridge.value(""),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_state.val, "transcriptToDraft"),
        "disabled",
        @bridge.value(true),
      )
      |> ignore
      v_client.val = @bridge.checked_construct(
        @bridge.get(bindings, "MoonCodeRealtimeClient"),
        [
          @bridge.object([
            ("audio", @bridge.get(v_state.val, "realtimeAudio")),
            (
              "createSession",
              @bridge.value((v_signal : @bridge.V) => {
                @bridge.promise(() => {
                  let v_model : @bridge.V = @bridge.alternative(
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.environment(bindings, "document"),
                        "querySelector",
                        [
                          @bridge.value(
                            "[data-testid=\"mooncode-model-select\"]",
                          ),
                        ],
                      ),
                      "value",
                    ),
                    () => @bridge.value(""),
                  )
                  let v_response : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "fetch"),
                      [
                        @bridge.value(
                          "/api/mooncode/workspaces/" +
                          @bridge.text(
                            @bridge.checked_invoke(
                              @bridge.environment(
                                bindings, "encodeURIComponent",
                              ),
                              [v_workspace_id.val],
                            ),
                          ) +
                          "/realtime-session",
                        ),
                        @bridge.object([
                          ("method", @bridge.value("POST")),
                          (
                            "headers",
                            @bridge.object([
                              (
                                "Content-Type",
                                @bridge.value("application/json"),
                              ),
                            ]),
                          ),
                          ("signal", v_signal),
                          (
                            "body",
                            @bridge.checked_call(
                              @bridge.environment(bindings, "JSON"),
                              "stringify",
                              [
                                @bridge.object([
                                  (
                                    "session_id",
                                    @bridge.alternative(
                                      @bridge.get(
                                        @bridge.get(v_root, "dataset"),
                                        "sessionId",
                                      ),
                                      () => @bridge.value(""),
                                    ),
                                  ),
                                  ("model", v_model),
                                  (
                                    "realtime_model",
                                    @bridge.alternative(
                                      @bridge.checked_call(
                                        @bridge.get(
                                          @bridge.get(
                                            v_state.val,
                                            "realtimeModel",
                                          ),
                                          "value",
                                        ),
                                        "trim",
                                        [],
                                      ),
                                      () => @bridge.value("gpt-realtime"),
                                    ),
                                  ),
                                  ("voice", @bridge.value("marin")),
                                  (
                                    "context",
                                    @bridge.value(
                                      "You are a spoken coding companion in MoonDesk. For repository investigation or edits, use send_coding_request; actual work happens in the coding chat. Do not claim work is complete until the chat result is provided. Latest chat answer:\n" +
                                      @bridge.text(
                                        @bridge.alternative(
                                          @bridge.checked_method_if(
                                            @bridge.get(
                                              @bridge.checked_invoke(
                                                v_latest_answer.val,
                                                [],
                                              ),
                                              "text",
                                            ),
                                            "slice",
                                            [
                                              @bridge.value(
                                                -@bridge.number(
                                                  @bridge.value(12000),
                                                ),
                                              ),
                                            ],
                                          ),
                                          () => @bridge.value("(new chat)"),
                                        ),
                                      ) +
                                      "",
                                    ),
                                  ),
                                ]),
                              ],
                            ),
                          ),
                        ]),
                      ],
                    ),
                  )
                  let v_result : @bridge.V = @bridge.resolve(
                    @bridge.checked_call(v_response, "json", []),
                  )
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_response, "ok")),
                      ),
                    ) {
                    return @bridge.invalid(
                      @bridge.checked_construct(
                        @bridge.environment(bindings, "Error"),
                        [
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.get(
                                  @bridge.get(v_result, "error"),
                                  "message",
                                ),
                                () => @bridge.get(v_result, "error"),
                              ),
                              () => @bridge.get(v_result, "message"),
                            ),
                            () => {
                              @bridge.value(
                                "Could not start provider voice. Check the selected provider configuration.",
                              )
                            },
                          ),
                        ],
                      ),
                    )
                  }
                  return v_result
                })
              }),
            ),
            (
              "onState",
              @bridge.value((v_phase : @bridge.V, v_message : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_state.val, "realtime"),
                        v_client.val,
                      ),
                    ),
                  ) {
                  return @bridge.missing
                }
                @bridge.put(v_state.val, "realtimePhase", v_phase) |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_phase, @bridge.value("error")),
                    ),
                  ) {
                  @bridge.invoke(v_stop_realtime.val, []) |> ignore
                  @bridge.invoke(v_status.val, [
                    v_message,
                    @bridge.value("error"),
                  ])
                  |> ignore
                  return @bridge.missing
                }
                let v_labels : @bridge.V = @bridge.object([
                  ("connecting", @bridge.value("Connecting provider voice…")),
                  (
                    "connected",
                    @bridge.value(
                      "Provider voice connected. Speak naturally; coding requests run in this chat.",
                    ),
                  ),
                  (
                    "reconnecting",
                    @bridge.value(
                      "Voice connection interrupted. Waiting for the network…",
                    ),
                  ),
                  (
                    "playback-blocked",
                    @bridge.value("Press Play voice to enable audio playback."),
                  ),
                ])
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.get(v_labels, @bridge.text(v_phase)),
                      () => v_message,
                    ),
                  ) {
                  @bridge.invoke(v_status.val, [
                    @bridge.alternative(v_message, () => {
                      @bridge.get(v_labels, @bridge.text(v_phase))
                    }),
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_phase, @bridge.value("notice")),
                        ),
                      ) {
                      @bridge.value("error")
                    } else {
                      @bridge.value("info")
                    },
                  ])
                  |> ignore
                }
                if @bridge.truth(
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("connected"),
                        @bridge.value("playback-blocked"),
                      ]),
                      "includes",
                      [v_phase],
                    ),
                  ) {
                  @bridge.put(
                    @bridge.get(v_state.val, "realtimeAudio"),
                    "hidden",
                    @bridge.value(false),
                  )
                  |> ignore
                }
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_phase, @bridge.value("connected")),
                    ),
                  ) {
                  @bridge.put(
                    @bridge.get(v_state.val, "realtimeMute"),
                    "disabled",
                    @bridge.value(false),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_state.val, "realtimeInterrupt"),
                    "disabled",
                    @bridge.value(false),
                  )
                  |> ignore
                }
                @bridge.invoke(v_update_summary.val, []) |> ignore
                @bridge.missing
              }),
            ),
            (
              "onTranscript",
              @bridge.value((
                v_speaker : @bridge.V,
                v_text : @bridge.V,
                v_id : @bridge.V,
              ) => {
                if @bridge.truth(
                    @bridge.alternative(@bridge.value(!@bridge.truth(v_text)), () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_state.val, "realtime"),
                          v_client.val,
                        ),
                      )
                    }),
                  ) {
                  return @bridge.missing
                }
                let v_existing : @bridge.V = @bridge.call(
                  @bridge.get(v_state.val, "realtimeLines"),
                  "find",
                  [
                    @bridge.value((v_line : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(@bridge.get(v_line, "id"), v_id),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_line, "speaker"),
                              v_speaker,
                            ),
                          )
                        },
                      )
                    }),
                  ],
                )
                if @bridge.truth(v_existing) {
                  @bridge.put(v_existing, "text", v_text) |> ignore
                } else {
                  @bridge.call(
                    @bridge.get(v_state.val, "realtimeLines"),
                    "push",
                    [
                      @bridge.object([
                        ("speaker", v_speaker),
                        ("text", v_text),
                        ("id", v_id),
                      ]),
                    ],
                  )
                  |> ignore
                }
                @bridge.put(
                  @bridge.get(v_state.val, "realtimeTranscript"),
                  "textContent",
                  @bridge.call(
                    @bridge.call(
                      @bridge.get(v_state.val, "realtimeLines"),
                      "map",
                      [
                        @bridge.value((v_line : @bridge.V) => {
                          @bridge.value(
                            "" +
                            @bridge.text(@bridge.get(v_line, "speaker")) +
                            ": " +
                            @bridge.text(@bridge.get(v_line, "text")) +
                            "",
                          )
                        }),
                      ],
                    ),
                    "join",
                    [@bridge.value("\n")],
                  ),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_state.val, "transcriptToDraft"),
                  "disabled",
                  @bridge.value(false),
                )
                |> ignore
                @bridge.missing
              }),
            ),
            (
              "onCodingRequest",
              @bridge.value((v_request : @bridge.V) => {
                @bridge.promise(() => {
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_state.val, "realtime"),
                              v_client.val,
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.value(@bridge.kind(v_request)),
                                @bridge.value("string"),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_call(v_request, "trim", []),
                            ),
                          )
                        },
                      ),
                    ) {
                    return @bridge.object([
                      ("error", @bridge.value("No coding request provided")),
                    ])
                  }
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.get(v_state.val, "realtimeWaiting"),
                        () => {
                          @bridge.checked_method_if(
                            @bridge.get(
                              @bridge.checked_invoke(v_composer.val, []),
                              "value",
                            ),
                            "trim",
                            [],
                          )
                        },
                      ),
                    ) {
                    return @bridge.object([
                      (
                        "error",
                        @bridge.value(
                          "A coding request or user draft is already in progress. Ask the user to review it first.",
                        ),
                      ),
                    ])
                  }
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_invoke(v_append_draft.val, [v_request]),
                        ),
                      ),
                    ) {
                    return @bridge.object([
                      (
                        "error",
                        @bridge.value("The coding chat is no longer available"),
                      ),
                    ])
                  }
                  @bridge.resolve(
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Promise"),
                      [
                        @bridge.value((v_resolve : @bridge.V) => {
                          @bridge.invoke(
                            @bridge.environment(
                              bindings, "requestAnimationFrame",
                            ),
                            [v_resolve],
                          )
                        }),
                      ],
                    ),
                  )
                  |> ignore
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_state.val, "realtime"),
                          v_client.val,
                        ),
                      ),
                    ) {
                    return @bridge.object([
                      ("error", @bridge.value("Voice session ended")),
                    ])
                  }
                  let v_send : @bridge.V = @bridge.checked_call(
                    @bridge.environment(bindings, "document"),
                    "querySelector",
                    [@bridge.value("[data-testid=\"mooncode-send\"]")],
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(!@bridge.truth(v_send)),
                        () => @bridge.get(v_send, "disabled"),
                      ),
                    ) {
                    return @bridge.object([
                      ("status", @bridge.value("draft")),
                      (
                        "message",
                        @bridge.value(
                          "Request added to draft. User needs to review and send it.",
                        ),
                      ),
                    ])
                  }
                  @bridge.put(
                    v_state.val,
                    "realtimeReplyBefore",
                    @bridge.alternative(
                      @bridge.get(
                        @bridge.checked_invoke(v_latest_answer.val, []),
                        "key",
                      ),
                      () => @bridge.value(""),
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    v_state.val,
                    "realtimeWaiting",
                    @bridge.value(true),
                  )
                  |> ignore
                  @bridge.checked_call(v_send, "click", []) |> ignore
                  return @bridge.object([
                    ("status", @bridge.value("running")),
                    (
                      "message",
                      @bridge.value(
                        "Coding task started in the chat. Results will follow when it completes.",
                      ),
                    ),
                  ])
                })
              }),
            ),
          ]),
        ],
      )
      @bridge.put(v_state.val, "realtime", v_client.val) |> ignore
      @bridge.put(v_state.val, "realtimePhase", @bridge.value("connecting"))
      |> ignore
      @bridge.checked_invoke(@bridge.get(bindings, "setIconButton"), [
        @bridge.get(v_state.val, "realtimeStart"),
        @bridge.value("stop"),
        @bridge.value("End provider voice"),
        @bridge.object([("pressed", @bridge.value(true))]),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_state.val, "realtimeMute"),
        "disabled",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_state.val, "realtimeInterrupt"),
        "disabled",
        @bridge.value(true),
      )
      |> ignore
      @bridge.checked_invoke(v_update_summary.val, []) |> ignore
      @bridge.resolve(@bridge.checked_call(v_client.val, "start", [])) |> ignore
      @bridge.missing
    })
  })
  v_stop_capture.val = @bridge.value(() => {
    ({
      let prior = @bridge.get(v_state.val, "captureToken")
      @bridge.put(
        v_state.val,
        "captureToken",
        @bridge.add(@bridge.get(v_state.val, "captureToken"), @bridge.value(1)),
      )
      |> ignore
      prior
    })
    |> ignore
    @bridge.method_if(
      @bridge.method_if(@bridge.get(v_state.val, "stream"), "getTracks", []),
      "forEach",
      [
        @bridge.value((v_track : @bridge.V) => @bridge.call(v_track, "stop", [])),
      ],
    )
    |> ignore
    @bridge.put(v_state.val, "stream", @bridge.null_value) |> ignore
    if @bridge.truth(@bridge.get(v_state.val, "video")) {
      @bridge.put(
        @bridge.get(v_state.val, "video"),
        "srcObject",
        @bridge.null_value,
      )
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_state.val, "preview")) {
      @bridge.put(
        @bridge.get(v_state.val, "preview"),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_state.val, "snapshot")) {
      @bridge.put(
        @bridge.get(v_state.val, "snapshot"),
        "disabled",
        @bridge.value(true),
      )
      |> ignore
    }
    @bridge.invoke(v_update_summary.val, []) |> ignore
    @bridge.missing
  })
  v_append_draft.val = @bridge.value((v_text : @bridge.V) => {
    let v_field : @bridge.V = @bridge.invoke(v_composer.val, [])
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_field)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.invoke(v_context.val, []),
              @bridge.get(v_state.val, "context"),
            ),
          )
        }),
      ) {
      return @bridge.value(false)
    }
    @bridge.put(
      v_field,
      "value",
      @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_field, "value")) +
        "" +
        @bridge.text(
          if @bridge.truth(
              @bridge.call(@bridge.get(v_field, "value"), "trim", []),
            ) {
            @bridge.value("\n")
          } else {
            @bridge.value("")
          },
        ) +
        "" +
        @bridge.text(v_text) +
        "",
      ),
    )
    |> ignore
    @bridge.call(v_field, "dispatchEvent", [
      @bridge.construct(@bridge.environment(bindings, "InputEvent"), [
        @bridge.value("input"),
        @bridge.object([
          ("bubbles", @bridge.value(true)),
          ("composed", @bridge.value(true)),
          ("inputType", @bridge.value("insertText")),
          ("data", v_text),
        ]),
      ]),
    ])
    |> ignore
    return @bridge.value(true)
  })
  v_latest_answer.val = @bridge.value(() => {
    let v_messages : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.call(
            @bridge.environment(bindings, "document"),
            "querySelectorAll",
            [@bridge.value(".mooncode-message[data-role=\"assistant\"]")],
          ),
        ]),
      ]),
    )
    let v_message : @bridge.V = @bridge.call(v_messages, "at", [
      @bridge.value(-@bridge.number(@bridge.value(1))),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_message))) {
      return @bridge.null_value
    }
    let v_body : @bridge.V = @bridge.call(v_message, "querySelector", [
      @bridge.value(".mooncode-message-body"),
    ])
    let v_text : @bridge.V = @bridge.alternative(
      @bridge.alternative(
        @bridge.method_if(@bridge.get(v_body, "innerText"), "trim", []),
        () => @bridge.method_if(@bridge.get(v_body, "textContent"), "trim", []),
      ),
      () => @bridge.value(""),
    )
    let v_identity : @bridge.V = @bridge.value(
      "" +
      @bridge.text(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_message, "dataset"), "commandId"),
          () => @bridge.value(""),
        ),
      ) +
      ":" +
      @bridge.text(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_message, "dataset"), "clientTurnId"),
          () => @bridge.value(""),
        ),
      ) +
      "",
    )
    return @bridge.object([
      ("text", v_text),
      ("status", @bridge.get(@bridge.get(v_message, "dataset"), "status")),
      (
        "key",
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_identity, @bridge.value(":"))),
          ) {
          v_text
        } else {
          v_identity
        },
      ),
    ])
  })
  v_speak.val = @bridge.value((v_text : @bridge.V, v_after : @bridge.V) => {
    let v_next : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.environment(bindings, "window"),
                "speechSynthesis",
              ),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.environment(bindings, "window"),
                  "SpeechSynthesisUtterance",
                ),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_status.val, [
        @bridge.value("Read aloud is not available in this browser."),
      ])
      |> ignore
      @bridge.invoke_if(v_after, []) |> ignore
      return @bridge.missing
    }
    @bridge.invoke(v_stop_listening.val, []) |> ignore
    let v_token : @bridge.V = @bridge.put(
      v_state.val,
      "speechToken",
      @bridge.add(@bridge.get(v_state.val, "speechToken"), @bridge.value(1)),
    )
    @bridge.put(v_state.val, "speaking", @bridge.value(true)) |> ignore
    @bridge.call(
      @bridge.get(@bridge.environment(bindings, "window"), "speechSynthesis"),
      "cancel",
      [],
    )
    |> ignore
    let v_chunks : @bridge.V = @bridge.alternative(
      @bridge.call(v_text, "match", [
        @bridge.construct(@bridge.environment(bindings, "RegExp"), [
          @bridge.value("[^.!?。！？\\n]+[.!?。！？\\n]*"),
          @bridge.value("g"),
        ]),
      ]),
      () => @bridge.list([v_text]),
    )
    let mut v_index : @bridge.V = @bridge.value(0)
    v_next.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(v_token, @bridge.get(v_state.val, "speechToken")),
          ),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(v_index, @bridge.get(v_chunks, "length"), ">="),
          ),
        ) {
        @bridge.put(v_state.val, "speaking", @bridge.value(false)) |> ignore
        @bridge.invoke(v_status.val, [@bridge.value("Finished reading.")])
        |> ignore
        @bridge.invoke_if(v_after, []) |> ignore
        return @bridge.missing
      }
      let v_utterance : @bridge.V = @bridge.construct(
        @bridge.environment(bindings, "SpeechSynthesisUtterance"),
        [
          @bridge.get(
            v_chunks,
            @bridge.text(
              {
                let prior = v_index
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
                prior
              },
            ),
          ),
        ],
      )
      @bridge.put(
        v_utterance,
        "lang",
        @bridge.get(@bridge.get(v_state.val, "language"), "value"),
      )
      |> ignore
      @bridge.put(v_utterance, "onend", v_next.val) |> ignore
      @bridge.put(
        v_utterance,
        "onerror",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_token, @bridge.get(v_state.val, "speechToken")),
              ),
            ) {
            @bridge.invoke(v_stop_voice.val, []) |> ignore
            @bridge.invoke(v_status.val, [
              @bridge.value("Reading stopped."),
              @bridge.value("error"),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.environment(bindings, "window"), "speechSynthesis"),
        "speak",
        [v_utterance],
      )
      |> ignore
      @bridge.missing
    })
    @bridge.invoke(v_status.val, [@bridge.value("Reading the answer aloud…")])
    |> ignore
    @bridge.invoke(v_next.val, []) |> ignore
    @bridge.missing
  })
  v_start_listening.val = @bridge.value(() => {
    let v__recognition : @bridge.V = @bridge.invoke(v_recognition_class.val, [])
    if @bridge.truth(@bridge.value(!@bridge.truth(v__recognition))) {
      @bridge.invoke(v_status.val, [
        @bridge.value(
          "Dictation is not supported in this browser. You can still attach screen or camera images.",
        ),
      ])
      |> ignore
      return @bridge.missing
    }
    @bridge.invoke(v_stop_listening.val, []) |> ignore
    ({
      let prior = @bridge.get(v_state.val, "speechToken")
      @bridge.put(
        v_state.val,
        "speechToken",
        @bridge.add(@bridge.get(v_state.val, "speechToken"), @bridge.value(1)),
      )
      |> ignore
      prior
    })
    |> ignore
    @bridge.method_if(
      @bridge.get(@bridge.environment(bindings, "window"), "speechSynthesis"),
      "cancel",
      [],
    )
    |> ignore
    let v_recognition : @bridge.V = @bridge.construct(v__recognition, [])
    @bridge.put(v_state.val, "recognition", v_recognition) |> ignore
    @bridge.put(
      v_recognition,
      "lang",
      @bridge.get(@bridge.get(v_state.val, "language"), "value"),
    )
    |> ignore
    @bridge.put(v_recognition, "continuous", @bridge.value(false)) |> ignore
    @bridge.put(v_recognition, "interimResults", @bridge.value(true)) |> ignore
    let mut v_final_text : @bridge.V = @bridge.value("")
    @bridge.put(
      v_recognition,
      "onresult",
      @bridge.value((v_event : @bridge.V) => {
        let mut v_interim : @bridge.V = @bridge.value("")
        {
          let mut v_index : @bridge.V = @bridge.get(v_event, "resultIndex")
          while @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_index,
                      @bridge.get(@bridge.get(v_event, "results"), "length"),
                      "<",
                    ),
                  ),
                ) {
            let v_text : @bridge.V = @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_event, "results"),
                  @bridge.text(v_index),
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "transcript",
            )
            if @bridge.truth(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_event, "results"),
                    @bridge.text(v_index),
                  ),
                  "isFinal",
                ),
              ) {
              ({
                v_final_text = @bridge.add(v_final_text, v_text)
                v_final_text
              })
              |> ignore
            } else {
              ({
                v_interim = @bridge.add(v_interim, v_text)
                v_interim
              })
              |> ignore
            }
            ({
              let prior = v_index
              ({
                v_index = @bridge.add(v_index, @bridge.value(1))
                v_index
              })
              |> ignore
              prior
            })
            |> ignore
          }
        }
        @bridge.put(
          @bridge.get(v_state.val, "transcript"),
          "textContent",
          @bridge.add(v_final_text, v_interim),
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      v_recognition,
      "onerror",
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_state.val, "recognition"),
                  v_recognition,
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "error"),
                    @bridge.value("aborted"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.invoke(v_stop_voice.val, []) |> ignore
        @bridge.invoke(v_status.val, [
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "error"),
                  @bridge.value("not-allowed"),
                ),
              ),
            ) {
            @bridge.value(
              "Microphone access was not granted. Enable it in browser settings and try again.",
            )
          } else {
            @bridge.value(
              "Dictation stopped: " +
              @bridge.text(@bridge.get(v_event, "error")) +
              ". You can try again.",
            )
          },
          @bridge.value("error"),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      v_recognition,
      "onend",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_state.val, "recognition"),
                v_recognition,
              ),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(v_state.val, "recognition", @bridge.null_value) |> ignore
        @bridge.invoke(v_update_summary.val, []) |> ignore
        @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
          @bridge.get(v_state.val, "dictate"),
          @bridge.value("mic"),
          @bridge.value("Dictate into draft"),
          @bridge.object([("pressed", @bridge.value(false))]),
        ])
        |> ignore
        let v_text : @bridge.V = @bridge.call(v_final_text, "trim", [])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_text))) {
          @bridge.invoke(v_stop_voice.val, []) |> ignore
          @bridge.invoke(v_status.val, [
            @bridge.value("No speech detected. Press Dictate to try again."),
          ])
          |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.invoke(v_append_draft.val, [v_text])),
            ),
          ) {
          @bridge.invoke(v_stop_voice.val, []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "voice"))),
          ) {
          @bridge.invoke(v_status.val, [
            @bridge.value(
              "Dictation added to your draft. Review and send when ready.",
            ),
          ])
          |> ignore
          return @bridge.missing
        }
        @bridge.invoke(@bridge.environment(bindings, "requestAnimationFrame"), [
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "voice"))),
              ) {
              return @bridge.missing
            }
            let v_send : @bridge.V = @bridge.call(
              @bridge.environment(bindings, "document"),
              "querySelector",
              [@bridge.value("[data-testid=\"mooncode-send\"]")],
            )
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_send)), () => {
                  @bridge.get(v_send, "disabled")
                }),
              ) {
              @bridge.invoke(v_stop_voice.val, []) |> ignore
              @bridge.invoke(v_status.val, [
                @bridge.value(
                  "Your voice message is in the draft. Review and send when ready.",
                ),
              ])
              |> ignore
              return @bridge.missing
            }
            @bridge.put(
              v_state.val,
              "replyBefore",
              @bridge.alternative(
                @bridge.get(@bridge.invoke(v_latest_answer.val, []), "key"),
                () => @bridge.value(""),
              ),
            )
            |> ignore
            @bridge.put(v_state.val, "waiting", @bridge.value(true)) |> ignore
            @bridge.call(v_send, "click", []) |> ignore
            @bridge.invoke(v_status.val, [
              @bridge.value(
                "Waiting for the answer. Voice turns will read it aloud, then listen again.",
              ),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    match
      @bridge.attempt(() => {
        @bridge.call(v_recognition, "start", []) |> ignore
        @bridge.invoke(v_update_summary.val, []) |> ignore
        @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
          @bridge.get(v_state.val, "dictate"),
          @bridge.value("mic"),
          @bridge.value("Stop dictation"),
          @bridge.object([("pressed", @bridge.value(true))]),
        ])
        |> ignore
        @bridge.invoke(v_status.val, [
          if @bridge.truth(@bridge.get(v_state.val, "voice")) {
            @bridge.value(
              "Listening. Your next phrase will be sent when you finish speaking.",
            )
          } else {
            @bridge.value(
              "Listening. Your words will be added to the draft for review.",
            )
          },
        ])
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        @bridge.invoke(v_stop_voice.val, []) |> ignore
        @bridge.invoke(v_status.val, [
          @bridge.alternative(@bridge.get(v_error, "message"), () => {
            @bridge.value("Could not start dictation.")
          }),
          @bridge.value("error"),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_start_capture.val = @bridge.value((v_kind : @bridge.V) => {
    @bridge.promise(() => {
      let v_capture_token : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.checked_invoke(v_stop_capture.val, []) |> ignore
      v_capture_token.val = @bridge.get(v_state.val, "captureToken")
      match
        @bridge.attempt_async(() => {
          let v_media : @bridge.V = @bridge.get(
            @bridge.environment(bindings, "navigator"),
            "mediaDevices",
          )
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_media)), () => {
                @bridge.and_then(
                  @bridge.value(@bridge.equal(v_kind, @bridge.value("screen"))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_media, "getDisplayMedia")),
                    )
                  },
                )
              }),
            ) {
            return Some(
              @bridge.invalid(
                @bridge.checked_construct(
                  @bridge.environment(bindings, "Error"),
                  [
                    @bridge.value(
                      "Screen sharing is not supported in this browser. Attach a screenshot instead.",
                    ),
                  ],
                ),
              ),
            )
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_kind, @bridge.value("camera"))),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_media, "getUserMedia")),
                  )
                },
              ),
            ) {
            return Some(
              @bridge.invalid(
                @bridge.checked_construct(
                  @bridge.environment(bindings, "Error"),
                  [
                    @bridge.value(
                      "Camera capture is not supported in this browser. Attach a photo instead.",
                    ),
                  ],
                ),
              ),
            )
          }
          let v_started_in : @bridge.V = @bridge.checked_invoke(v_context.val, [])
          let v_stream : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("screen"))),
            ) {
            @bridge.resolve(
              @bridge.checked_call(v_media, "getDisplayMedia", [
                @bridge.object([
                  ("video", @bridge.value(true)),
                  ("audio", @bridge.value(false)),
                ]),
              ]),
            )
          } else {
            @bridge.resolve(
              @bridge.checked_call(v_media, "getUserMedia", [
                @bridge.object([
                  (
                    "video",
                    @bridge.object([
                      ("facingMode", @bridge.value("environment")),
                    ]),
                  ),
                  ("audio", @bridge.value(false)),
                ]),
              ]),
            )
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      v_capture_token.val,
                      @bridge.get(v_state.val, "captureToken"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        v_started_in,
                        @bridge.checked_invoke(v_context.val, []),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.get(v_state.val, "shell"),
                        "isConnected",
                      ),
                    ),
                  )
                },
              ),
            ) {
            @bridge.checked_call(
              @bridge.checked_call(v_stream, "getTracks", []),
              "forEach",
              [
                @bridge.value((v_track : @bridge.V) => {
                  @bridge.call(v_track, "stop", [])
                }),
              ],
            )
            |> ignore
            return Some(@bridge.missing)
          }
          @bridge.put(v_state.val, "stream", v_stream) |> ignore
          @bridge.put(v_state.val, "captureKind", v_kind) |> ignore
          @bridge.checked_invoke(v_update_summary.val, []) |> ignore
          @bridge.put(@bridge.get(v_state.val, "video"), "srcObject", v_stream)
          |> ignore
          @bridge.put(
            @bridge.get(v_state.val, "preview"),
            "hidden",
            @bridge.value(false),
          )
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_state.val, "video"), "play", []),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_state.val, "snapshot"),
            "disabled",
            @bridge.value(false),
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(
              @bridge.checked_call(v_stream, "getVideoTracks", []),
              @bridge.text(@bridge.value(0)),
            ),
            "addEventListener",
            [
              @bridge.value("ended"),
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_state.val, "stream"),
                        v_stream,
                      ),
                    ),
                  ) {
                  @bridge.invoke(v_stop_capture.val, []) |> ignore
                  @bridge.invoke(v_status.val, [
                    @bridge.value("Capture stopped."),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
              @bridge.object([("once", @bridge.value(true))]),
            ],
          )
          |> ignore
          @bridge.checked_invoke(v_status.val, [
            @bridge.value(
              "Showing " +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_kind, @bridge.value("screen")),
                    ),
                  ) {
                  @bridge.value("your shared screen")
                } else {
                  @bridge.value("your camera")
                },
              ) +
              ". Only frames you attach are sent with a message.",
            ),
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  v_capture_token.val,
                  @bridge.get(v_state.val, "captureToken"),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.checked_invoke(v_stop_capture.val, []) |> ignore
          @bridge.checked_invoke(v_status.val, [
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_error, "name"),
                    @bridge.value("NotAllowedError"),
                  ),
                ),
              ) {
              @bridge.value(
                "Capture was cancelled or permission was not granted.",
              )
            } else {
              @bridge.alternative(@bridge.get(v_error, "message"), () => {
                @bridge.value("Could not start capture.")
              })
            },
            @bridge.value("error"),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_attach_frame.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_video : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "stream"))),
            () => @bridge.get(v_state.val, "busyCapture"),
          ),
        ) {
        return @bridge.missing
      }
      let v_input : @bridge.V = @bridge.checked_call(
        @bridge.environment(bindings, "document"),
        "querySelector",
        [@bridge.value("[data-testid=\"mooncode-image-file-input\"]")],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_input)), () => {
            @bridge.get(v_input, "disabled")
          }),
        ) {
        @bridge.checked_invoke(v_status.val, [
          @bridge.value(
            "The image tray is full or a message is sending. Remove an image or wait, then attach the frame.",
          ),
        ])
        |> ignore
        return @bridge.missing
      }
      v_video.val = @bridge.get(v_state.val, "video")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(@bridge.get(v_video.val, "videoWidth")),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(v_video.val, "videoHeight")),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_status.val, [
          @bridge.value("Waiting for the first video frame…"),
        ])
        |> ignore
        return @bridge.missing
      }
      let v_selected_context : @bridge.V = @bridge.checked_invoke(
        v_context.val,
        [],
      )
      @bridge.put(v_state.val, "busyCapture", @bridge.value(true)) |> ignore
      {
        defer @bridge.put(v_state.val, "busyCapture", @bridge.value(false))
          |> ignore
        match
          @bridge.attempt_async(() => {
            let v_scale : @bridge.V = @bridge.checked_call(
              @bridge.environment(bindings, "Math"),
              "min",
              [
                @bridge.value(1),
                @bridge.value(
                  @bridge.number(@bridge.value(2560)) /
                  @bridge.number(
                    @bridge.checked_call(
                      @bridge.environment(bindings, "Math"),
                      "max",
                      [
                        @bridge.get(v_video.val, "videoWidth"),
                        @bridge.get(v_video.val, "videoHeight"),
                      ],
                    ),
                  ),
                ),
              ],
            )
            let v_canvas : @bridge.V = @bridge.checked_call(
              @bridge.environment(bindings, "document"),
              "createElement",
              [@bridge.value("canvas")],
            )
            @bridge.put(
              v_canvas,
              "width",
              @bridge.checked_call(
                @bridge.environment(bindings, "Math"),
                "round",
                [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_video.val, "videoWidth")) *
                    @bridge.number(v_scale),
                  ),
                ],
              ),
            )
            |> ignore
            @bridge.put(
              v_canvas,
              "height",
              @bridge.checked_call(
                @bridge.environment(bindings, "Math"),
                "round",
                [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_video.val, "videoHeight")) *
                    @bridge.number(v_scale),
                  ),
                ],
              ),
            )
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_canvas, "getContext", [@bridge.value("2d")]),
              "drawImage",
              [
                v_video.val,
                @bridge.value(0),
                @bridge.value(0),
                @bridge.get(v_canvas, "width"),
                @bridge.get(v_canvas, "height"),
              ],
            )
            |> ignore
            let mut v_blob : @bridge.V = @bridge.resolve(
              @bridge.checked_construct(
                @bridge.environment(bindings, "Promise"),
                [
                  @bridge.value((v_resolve : @bridge.V) => {
                    @bridge.call(v_canvas, "toBlob", [
                      v_resolve,
                      @bridge.value("image/png"),
                    ])
                  }),
                ],
              ),
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_blob))) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Error"),
                    [@bridge.value("Could not capture the frame. Try again.")],
                  ),
                ),
              )
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_blob, "size"),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(8)) *
                          @bridge.number(@bridge.value(1024)),
                        ),
                      ) *
                      @bridge.number(@bridge.value(1024)),
                    ),
                    ">",
                  ),
                ),
              ) {
              ({
                v_blob = @bridge.resolve(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Promise"),
                    [
                      @bridge.value((v_resolve : @bridge.V) => {
                        @bridge.call(v_canvas, "toBlob", [
                          v_resolve,
                          @bridge.value("image/jpeg"),
                          @bridge.value(0.9),
                        ])
                      }),
                    ],
                  ),
                )
                v_blob
              })
              |> ignore
            }
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_blob)), () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_blob, "size"),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(8)) *
                            @bridge.number(@bridge.value(1024)),
                          ),
                        ) *
                        @bridge.number(@bridge.value(1024)),
                      ),
                      ">",
                    ),
                  )
                }),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Error"),
                    [
                      @bridge.value(
                        "This frame is too large. Share a smaller window and try again.",
                      ),
                    ],
                  ),
                ),
              )
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    v_selected_context,
                    @bridge.checked_invoke(v_context.val, []),
                  ),
                ),
              ) {
              return Some(@bridge.missing)
            }
            let v_name : @bridge.V = @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_state.val, "captureKind")) +
              "-" +
              @bridge.text(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Date"),
                      [],
                    ),
                    "toISOString",
                    [],
                  ),
                  "replaceAll",
                  [@bridge.value(":"), @bridge.value("-")],
                ),
              ) +
              "." +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_blob, "type"),
                        @bridge.value("image/png"),
                      ),
                    ),
                  ) {
                  @bridge.value("png")
                } else {
                  @bridge.value("jpg")
                },
              ) +
              "",
            )
            let v_file : @bridge.V = @bridge.checked_construct(
              @bridge.environment(bindings, "File"),
              [
                @bridge.list([v_blob]),
                v_name,
                @bridge.object([("type", @bridge.get(v_blob, "type"))]),
              ],
            )
            @bridge.checked_call(
              @bridge.environment(bindings, "window"),
              "dispatchEvent",
              [
                @bridge.checked_construct(
                  @bridge.environment(bindings, "CustomEvent"),
                  [
                    @bridge.value("moondesk:code-images"),
                    @bridge.object([
                      (
                        "detail",
                        @bridge.object([
                          ("files", @bridge.list([v_file])),
                          ("source", @bridge.get(v_state.val, "captureKind")),
                        ]),
                      ),
                    ]),
                  ],
                ),
              ],
            )
            |> ignore
            @bridge.checked_invoke(v_status.val, [
              @bridge.value(
                "Frame attached to the image tray. Add your question, then send it.",
              ),
            ])
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.checked_invoke(v_status.val, [
              @bridge.alternative(@bridge.get(v_error, "message"), () => {
                @bridge.value("Could not attach this frame.")
              }),
              @bridge.value("error"),
            ])
            |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_create_shell.val = @bridge.value(() => {
    let v_shell : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("details"),
      @bridge.value("mooncode-media-tools"),
    ])
    @bridge.put(
      @bridge.get(v_shell, "dataset"),
      "testid",
      @bridge.value("mooncode-media-tools"),
    )
    |> ignore
    @bridge.put(
      v_state.val,
      "summary",
      @bridge.invoke(v_node.val, [
        @bridge.value("summary"),
        @bridge.value("mooncode-media-disclosure"),
      ]),
    )
    |> ignore
    @bridge.call(v_shell, "append", [@bridge.get(v_state.val, "summary")])
    |> ignore
    let v_body : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-media-body"),
    ])
    @bridge.call(v_body, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("group"),
    ])
    |> ignore
    @bridge.call(v_body, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Voice and screen tools"),
    ])
    |> ignore
    let v_toolbar : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-media-toolbar"),
    ])
    @bridge.call(v_toolbar, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("group"),
    ])
    |> ignore
    @bridge.call(v_toolbar, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Browser speech"),
    ])
    |> ignore
    @bridge.call(v_toolbar, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("span"),
        @bridge.value("mooncode-media-group-label"),
        @bridge.value("Speech"),
      ]),
    ])
    |> ignore
    @bridge.put(
      v_state.val,
      "dictate",
      @bridge.invoke(v_button.val, [
        @bridge.value("Dictate"),
        @bridge.value(() => {
          if @bridge.truth(@bridge.get(v_state.val, "recognition")) {
            @bridge.call(@bridge.get(v_state.val, "recognition"), "stop", [])
            |> ignore
            return @bridge.missing
          }
          @bridge.invoke(v_stop_realtime.val, []) |> ignore
          @bridge.invoke(v_stop_voice.val, []) |> ignore
          @bridge.invoke(v_start_listening.val, []) |> ignore
          @bridge.missing
        }),
      ]),
    )
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
      @bridge.get(v_state.val, "dictate"),
      @bridge.value("mic"),
      @bridge.value("Dictate into draft"),
      @bridge.object([("pressed", @bridge.value(false))]),
    ])
    |> ignore
    @bridge.put(
      v_state.val,
      "voiceButton",
      @bridge.invoke(v_button.val, [
        @bridge.value("Voice turns"),
        @bridge.value(() => {
          if @bridge.truth(@bridge.get(v_state.val, "voice")) {
            @bridge.invoke(v_stop_voice.val, []) |> ignore
            @bridge.invoke(v_status.val, [@bridge.value("Voice turns ended.")])
            |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.method_if(
                @bridge.get(@bridge.invoke(v_composer.val, []), "value"),
                "trim",
                [],
              ),
            ) {
            @bridge.invoke(v_status.val, [
              @bridge.value(
                "Send or clear your existing draft before starting voice turns.",
              ),
            ])
            |> ignore
            @bridge.call(@bridge.invoke(v_composer.val, []), "focus", [])
            |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.invoke(v_recognition_class.val, [])),
              ),
            ) {
            @bridge.invoke(v_status.val, [
              @bridge.value(
                "Voice turns need browser speech recognition, which is unavailable here.",
              ),
            ])
            |> ignore
            return @bridge.missing
          }
          @bridge.invoke(v_stop_realtime.val, []) |> ignore
          @bridge.put(v_state.val, "voice", @bridge.value(true)) |> ignore
          @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
            @bridge.get(v_state.val, "voiceButton"),
            @bridge.value("stop"),
            @bridge.value("End voice turns"),
            @bridge.object([("pressed", @bridge.value(true))]),
          ])
          |> ignore
          @bridge.invoke(v_start_listening.val, []) |> ignore
          @bridge.missing
        }),
      ]),
    )
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
      @bridge.get(v_state.val, "voiceButton"),
      @bridge.value("chat"),
      @bridge.value("Start voice turns: send each phrase and read the answer"),
      @bridge.object([("pressed", @bridge.value(false))]),
    ])
    |> ignore
    let v_read : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("Read answer"),
      @bridge.value(() => {
        @bridge.invoke(v_stop_realtime.val, []) |> ignore
        @bridge.invoke(v_stop_voice.val, []) |> ignore
        let v_answer : @bridge.V = @bridge.invoke(v_latest_answer.val, [])
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_answer, "text"))),
          ) {
          @bridge.invoke(v_status.val, [
            @bridge.value("There is no answer to read yet."),
          ])
          |> ignore
          return @bridge.missing
        }
        @bridge.invoke(v_speak.val, [@bridge.get(v_answer, "text")]) |> ignore
        @bridge.missing
      }),
    ])
    @bridge.put(
      v_state.val,
      "stopSpeaking",
      @bridge.invoke(v_button.val, [
        @bridge.value("Stop speaking"),
        @bridge.value(() => {
          @bridge.invoke(v_stop_voice.val, []) |> ignore
          @bridge.invoke(v_status.val, [@bridge.value("Speaking stopped.")])
          |> ignore
          @bridge.missing
        }),
      ]),
    )
    |> ignore
    @bridge.put(
      v_state.val,
      "language",
      @bridge.invoke(v_node.val, [
        @bridge.value("select"),
        @bridge.value("mooncode-media-language"),
      ]),
    )
    |> ignore
    @bridge.call(@bridge.get(v_state.val, "language"), "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Spoken language"),
    ])
    |> ignore
    for
      item_19190 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value("en-US"), @bridge.value("English")]),
          @bridge.list([@bridge.value("zh-CN"), @bridge.value("中文")]),
          @bridge.list([@bridge.value("ja-JP"), @bridge.value("日本語")]),
          @bridge.list([@bridge.value("es-ES"), @bridge.value("Español")]),
          @bridge.list([@bridge.value("fr-FR"), @bridge.value("Français")]),
          @bridge.list([@bridge.value("de-DE"), @bridge.value("Deutsch")]),
          @bridge.list([@bridge.value("ko-KR"), @bridge.value("한국어")]),
        ]),
      ) {
      let group_19201 : @bridge.V = item_19190
      let v_value : @bridge.V = @bridge.get(group_19201, "0")
      let v_label : @bridge.V = @bridge.get(group_19201, "1")
      let v_option : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("option"),
        @bridge.value(""),
        v_label,
      ])
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.call(@bridge.get(v_state.val, "language"), "append", [v_option])
      |> ignore
    }
    @bridge.put(
      @bridge.get(v_state.val, "language"),
      "value",
      if @bridge.truth(
          @bridge.method_if(
            @bridge.get(@bridge.environment(bindings, "navigator"), "language"),
            "startsWith",
            [@bridge.value("zh")],
          ),
        ) {
        @bridge.value("zh-CN")
      } else {
        @bridge.value("en-US")
      },
    )
    |> ignore
    @bridge.call(v_toolbar, "append", [
      @bridge.get(v_state.val, "dictate"),
      @bridge.get(v_state.val, "voiceButton"),
      v_read,
      @bridge.get(v_state.val, "stopSpeaking"),
      @bridge.get(v_state.val, "language"),
    ])
    |> ignore
    let v_capture_toolbar : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-media-toolbar"),
    ])
    @bridge.call(v_capture_toolbar, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("group"),
    ])
    |> ignore
    @bridge.call(v_capture_toolbar, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Screen and camera capture"),
    ])
    |> ignore
    @bridge.put(
      v_state.val,
      "screenButton",
      @bridge.invoke(v_button.val, [
        @bridge.value("Share screen"),
        @bridge.value(() => {
          @bridge.invoke(v_start_capture.val, [@bridge.value("screen")])
        }),
      ]),
    )
    |> ignore
    @bridge.put(
      v_state.val,
      "cameraButton",
      @bridge.invoke(v_button.val, [
        @bridge.value("Camera"),
        @bridge.value(() => {
          @bridge.invoke(v_start_capture.val, [@bridge.value("camera")])
        }),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "cameraButton"),
      "title",
      @bridge.value("Open camera preview; attach only the frames you choose"),
    )
    |> ignore
    @bridge.call(v_capture_toolbar, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("span"),
        @bridge.value("mooncode-media-group-label"),
        @bridge.value("Capture"),
      ]),
      @bridge.get(v_state.val, "screenButton"),
      @bridge.get(v_state.val, "cameraButton"),
    ])
    |> ignore
    @bridge.put(
      v_state.val,
      "transcript",
      @bridge.invoke(v_node.val, [
        @bridge.value("p"),
        @bridge.value("mooncode-media-transcript"),
      ]),
    )
    |> ignore
    @bridge.call(@bridge.get(v_state.val, "transcript"), "setAttribute", [
      @bridge.value("aria-live"),
      @bridge.value("polite"),
    ])
    |> ignore
    @bridge.put(
      v_state.val,
      "status",
      @bridge.invoke(v_node.val, [
        @bridge.value("p"),
        @bridge.value("mooncode-media-status"),
      ]),
    )
    |> ignore
    @bridge.call(@bridge.get(v_state.val, "status"), "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    @bridge.put(
      v_state.val,
      "preview",
      @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("mooncode-media-preview"),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "preview"),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      v_state.val,
      "video",
      @bridge.invoke(v_node.val, [
        @bridge.value("video"),
        @bridge.value("mooncode-media-video"),
      ]),
    )
    |> ignore
    @bridge.put(@bridge.get(v_state.val, "video"), "muted", @bridge.value(true))
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "video"),
      "playsInline",
      @bridge.value(true),
    )
    |> ignore
    @bridge.call(@bridge.get(v_state.val, "video"), "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Live capture preview"),
    ])
    |> ignore
    @bridge.put(
      v_state.val,
      "snapshot",
      @bridge.invoke(v_button.val, [
        @bridge.value("Attach this frame"),
        v_attach_frame.val,
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "snapshot"),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    let v_capture_actions : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-media-toolbar"),
    ])
    @bridge.call(v_capture_actions, "append", [
      @bridge.get(v_state.val, "snapshot"),
      @bridge.invoke(v_button.val, [
        @bridge.value("Stop capture"),
        @bridge.value(() => {
          @bridge.invoke(v_stop_capture.val, []) |> ignore
          @bridge.invoke(v_status.val, [@bridge.value("Capture stopped.")])
          |> ignore
          @bridge.missing
        }),
      ]),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_state.val, "preview"), "append", [
      @bridge.get(v_state.val, "video"),
      v_capture_actions,
    ])
    |> ignore
    let v_realtime : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("details"),
      @bridge.value("mooncode-realtime-tools"),
    ])
    @bridge.call(v_realtime, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("summary"),
        @bridge.value(""),
        @bridge.value("Provider realtime voice"),
      ]),
    ])
    |> ignore
    let v_realtime_toolbar : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-media-toolbar"),
    ])
    @bridge.put(
      v_state.val,
      "realtimeModel",
      @bridge.invoke(v_node.val, [
        @bridge.value("input"),
        @bridge.value("mooncode-media-language"),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "realtimeModel"),
      "value",
      @bridge.value("gpt-realtime"),
    )
    |> ignore
    @bridge.call(@bridge.get(v_state.val, "realtimeModel"), "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Realtime model"),
    ])
    |> ignore
    let v_realtime_model_label : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("label"),
      @bridge.value("mooncode-media-model-label"),
    ])
    @bridge.call(v_realtime_model_label, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("span"),
        @bridge.value("mooncode-media-group-label"),
        @bridge.value("Model"),
      ]),
      @bridge.get(v_state.val, "realtimeModel"),
    ])
    |> ignore
    @bridge.put(
      v_state.val,
      "realtimeStart",
      @bridge.invoke(v_button.val, [
        @bridge.value("Start provider voice"),
        v_start_realtime.val,
      ]),
    )
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
      @bridge.get(v_state.val, "realtimeStart"),
      @bridge.value("mic"),
      @bridge.value("Start provider voice"),
      @bridge.object([("pressed", @bridge.value(false))]),
    ])
    |> ignore
    @bridge.put(
      v_state.val,
      "realtimeMute",
      @bridge.invoke(v_button.val, [
        @bridge.value("Mute"),
        @bridge.value(() => {
          let v_muted : @bridge.V = @bridge.value(
            !@bridge.equal(
              @bridge.call(
                @bridge.get(v_state.val, "realtimeMute"),
                "getAttribute",
                [@bridge.value("aria-pressed")],
              ),
              @bridge.value("true"),
            ),
          )
          @bridge.method_if(@bridge.get(v_state.val, "realtime"), "mute", [
            v_muted,
          ])
          |> ignore
          @bridge.put(v_state.val, "realtimeMuted", v_muted) |> ignore
          @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
            @bridge.get(v_state.val, "realtimeMute"),
            if @bridge.truth(v_muted) {
              @bridge.value("mic-off")
            } else {
              @bridge.value("mic")
            },
            if @bridge.truth(v_muted) {
              @bridge.value("Unmute microphone")
            } else {
              @bridge.value("Mute microphone")
            },
            @bridge.object([("pressed", v_muted)]),
          ])
          |> ignore
          @bridge.invoke(v_update_summary.val, []) |> ignore
          @bridge.missing
        }),
      ]),
    )
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
      @bridge.get(v_state.val, "realtimeMute"),
      @bridge.value("mic"),
      @bridge.value("Mute microphone"),
      @bridge.object([("pressed", @bridge.value(false))]),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "realtimeMute"),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      v_state.val,
      "realtimeInterrupt",
      @bridge.invoke(v_button.val, [
        @bridge.value("Interrupt voice"),
        @bridge.value(() => {
          @bridge.method_if(@bridge.get(v_state.val, "realtime"), "interrupt", [])
        }),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "realtimeInterrupt"),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      v_state.val,
      "realtimeAudio",
      @bridge.invoke(v_node.val, [@bridge.value("audio"), @bridge.value("")]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "realtimeAudio"),
      "autoplay",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "realtimeAudio"),
      "controls",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "realtimeAudio"),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    @bridge.call(@bridge.get(v_state.val, "realtimeAudio"), "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Play voice"),
    ])
    |> ignore
    @bridge.put(
      v_state.val,
      "realtimeTranscript",
      @bridge.invoke(v_node.val, [
        @bridge.value("p"),
        @bridge.value("mooncode-media-transcript mooncode-realtime-transcript"),
      ]),
    )
    |> ignore
    @bridge.put(
      v_state.val,
      "transcriptToDraft",
      @bridge.invoke(v_button.val, [
        @bridge.value("Transcript to draft"),
        @bridge.value(() => {
          let v_text : @bridge.V = @bridge.get(
            @bridge.get(v_state.val, "realtimeTranscript"),
            "textContent",
          )
          if @bridge.truth(
              @bridge.and_then(v_text, () => {
                @bridge.invoke(v_append_draft.val, [
                  @bridge.value(
                    "Voice conversation:\n" + @bridge.text(v_text) + "",
                  ),
                ])
              }),
            ) {
            @bridge.invoke(v_status.val, [
              @bridge.value(
                "Voice transcript added to your draft. Review and send to save it in this chat.",
              ),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_state.val, "transcriptToDraft"),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.call(v_realtime_toolbar, "append", [
      @bridge.get(v_state.val, "realtimeStart"),
      @bridge.get(v_state.val, "realtimeMute"),
      @bridge.get(v_state.val, "realtimeInterrupt"),
      @bridge.get(v_state.val, "transcriptToDraft"),
    ])
    |> ignore
    @bridge.call(v_realtime, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("p"),
        @bridge.value("mooncode-media-status"),
        @bridge.value(
          "Uses your chat provider’s Realtime API and microphone. Coding requests run in this chat. Add the transcript to your draft to keep it.",
        ),
      ]),
      v_realtime_model_label,
      v_realtime_toolbar,
      @bridge.get(v_state.val, "realtimeAudio"),
      @bridge.get(v_state.val, "realtimeTranscript"),
    ])
    |> ignore
    @bridge.call(v_body, "append", [
      v_toolbar,
      v_capture_toolbar,
      v_realtime,
      @bridge.get(v_state.val, "transcript"),
      @bridge.get(v_state.val, "status"),
      @bridge.get(v_state.val, "preview"),
    ])
    |> ignore
    @bridge.call(v_shell, "append", [v_body]) |> ignore
    @bridge.put(v_state.val, "shell", v_shell) |> ignore
    @bridge.invoke(v_update_summary.val, []) |> ignore
    return v_shell
  })
  v_install_moon_code_media_tools.val = @bridge.value(() => {
    let v_target : @bridge.V = @bridge.method_if(
      @bridge.invoke(v_composer.val, []),
      "closest",
      [@bridge.value(".mooncode-composer")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_target))) {
      if @bridge.truth(@bridge.get(v_state.val, "context")) {
        @bridge.invoke(v_stop_realtime.val, []) |> ignore
        @bridge.invoke(v_stop_voice.val, []) |> ignore
        @bridge.invoke(v_stop_capture.val, []) |> ignore
        @bridge.put(v_state.val, "context", @bridge.value("")) |> ignore
      }
      return @bridge.missing
    }
    let v_footer : @bridge.V = @bridge.call(v_target, "querySelector", [
      @bridge.value(".composer-footer"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_footer))) {
      return @bridge.missing
    }
    let v_next_context : @bridge.V = @bridge.invoke(v_context.val, [])
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_state.val, "context"), v_next_context),
        ),
      ) {
      let v_creating_session : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.alternative(
            @bridge.and_then(@bridge.get(v_state.val, "voice"), () => {
              @bridge.get(v_state.val, "waiting")
            }),
            () => {
              @bridge.and_then(@bridge.get(v_state.val, "realtime"), () => {
                @bridge.get(v_state.val, "realtimeWaiting")
              })
            },
          ),
          () => {
            @bridge.call(@bridge.get(v_state.val, "context"), "endsWith", [
              @bridge.value(":"),
            ])
          },
        ),
        () => {
          @bridge.call(v_next_context, "startsWith", [
            @bridge.get(v_state.val, "context"),
          ])
        },
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_creating_session))) {
        @bridge.invoke(v_stop_realtime.val, []) |> ignore
        @bridge.invoke(v_stop_voice.val, []) |> ignore
        @bridge.invoke(v_stop_capture.val, []) |> ignore
        @bridge.put(v_state.val, "realtimeLines", @bridge.list([])) |> ignore
        if @bridge.truth(@bridge.get(v_state.val, "realtimeTranscript")) {
          @bridge.put(
            @bridge.get(v_state.val, "realtimeTranscript"),
            "textContent",
            @bridge.value(""),
          )
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_state.val, "transcript")) {
          @bridge.put(
            @bridge.get(v_state.val, "transcript"),
            "textContent",
            @bridge.value(""),
          )
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_state.val, "transcriptToDraft")) {
          @bridge.put(
            @bridge.get(v_state.val, "transcriptToDraft"),
            "disabled",
            @bridge.value(true),
          )
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_state.val, "shell")) {
          @bridge.put(
            @bridge.get(v_state.val, "shell"),
            "open",
            @bridge.value(false),
          )
          |> ignore
        }
        @bridge.invoke(v_status.val, [@bridge.value("")]) |> ignore
      }
      @bridge.put(v_state.val, "context", v_next_context) |> ignore
    }
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "shell"))),
      ) {
      @bridge.invoke(v_create_shell.val, []) |> ignore
    }
    let v_attachment : @bridge.V = @bridge.call(v_footer, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-attach-image\"]"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_state.val, "shell"), "parentElement"),
              v_footer,
            ),
          ),
          () => {
            @bridge.and_then(v_attachment, () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.get(v_state.val, "shell"),
                    "nextElementSibling",
                  ),
                  v_attachment,
                ),
              )
            })
          },
        ),
      ) {
      @bridge.call(v_footer, "insertBefore", [
        @bridge.get(v_state.val, "shell"),
        v_attachment,
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(@bridge.get(v_state.val, "realtime"), () => {
          @bridge.get(v_state.val, "realtimeWaiting")
        }),
      ) {
      let v_answer : @bridge.V = @bridge.invoke(v_latest_answer.val, [])
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(@bridge.get(v_answer, "text"), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_answer, "key"),
                  @bridge.get(v_state.val, "realtimeReplyBefore"),
                ),
              )
            }),
            () => {
              @bridge.call(
                @bridge.list([
                  @bridge.value("done"),
                  @bridge.value("complete"),
                  @bridge.value("completed"),
                  @bridge.value("succeeded"),
                  @bridge.value("failed"),
                  @bridge.value("interrupted"),
                  @bridge.value("cancelled"),
                ]),
                "includes",
                [@bridge.get(v_answer, "status")],
              )
            },
          ),
        ) {
        @bridge.put(v_state.val, "realtimeWaiting", @bridge.value(false))
        |> ignore
        @bridge.call(@bridge.get(v_state.val, "realtime"), "addContext", [
          @bridge.value(
            "Coding chat result (" +
            @bridge.text(@bridge.get(v_answer, "status")) +
            "):\n" +
            @bridge.text(
              @bridge.call(@bridge.get(v_answer, "text"), "slice", [
                @bridge.value(-@bridge.number(@bridge.value(24000))),
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.and_then(@bridge.get(v_state.val, "voice"), () => {
          @bridge.get(v_state.val, "waiting")
        }),
      ) {
      let v_answer : @bridge.V = @bridge.invoke(v_latest_answer.val, [])
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(@bridge.get(v_answer, "text"), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_answer, "key"),
                  @bridge.get(v_state.val, "replyBefore"),
                ),
              )
            }),
            () => {
              @bridge.call(
                @bridge.list([
                  @bridge.value("done"),
                  @bridge.value("complete"),
                  @bridge.value("completed"),
                  @bridge.value("succeeded"),
                ]),
                "includes",
                [@bridge.get(v_answer, "status")],
              )
            },
          ),
        ) {
        @bridge.put(v_state.val, "waiting", @bridge.value(false)) |> ignore
        @bridge.invoke(v_speak.val, [
          @bridge.get(v_answer, "text"),
          @bridge.value(() => {
            if @bridge.truth(@bridge.get(v_state.val, "voice")) {
              @bridge.invoke(v_start_listening.val, []) |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_state.val = @bridge.object([
    ("shell", @bridge.null_value),
    ("context", @bridge.value("")),
    ("recognition", @bridge.null_value),
    ("stream", @bridge.null_value),
    ("voice", @bridge.value(false)),
    ("waiting", @bridge.value(false)),
    ("replyBefore", @bridge.value("")),
    ("captureKind", @bridge.value("")),
    ("busyCapture", @bridge.value(false)),
    ("speechToken", @bridge.value(0)),
    ("captureToken", @bridge.value(0)),
  ])
  v_recognition_class.val = @bridge.value(() => {
    @bridge.alternative(
      @bridge.get(@bridge.environment(bindings, "window"), "SpeechRecognition"),
      () => {
        @bridge.get(
          @bridge.environment(bindings, "window"),
          "webkitSpeechRecognition",
        )
      },
    )
  })
  v_composer.val = @bridge.value(() => {
    @bridge.call(@bridge.environment(bindings, "document"), "querySelector", [
      @bridge.value("[data-testid=\"mooncode-input\"]"),
    ])
  })
  v_context.val = @bridge.value(() => {
    let v_root : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value("[data-testid=\"mooncode-center\"]")],
    )
    return @bridge.value(
      "" +
      @bridge.text(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
          () => @bridge.value(""),
        ),
      ) +
      ":" +
      @bridge.text(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_root, "dataset"), "sessionId"),
          () => @bridge.value(""),
        ),
      ) +
      "",
    )
  })
  if @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.environment(bindings, "document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    @bridge.invoke(v_install_moon_code_media_tools.val, []) |> ignore
    @bridge.call(
      @bridge.construct(@bridge.environment(bindings, "MutationObserver"), [
        @bridge.value((records : @bridge.V) => {
          // Voice and realtime replies may arrive entirely inside a message.
          if !@bridge.truth(@bridge.get(v_state.val, "waiting")) &&
            !@bridge.truth(@bridge.get(v_state.val, "realtimeWaiting")) &&
            @observers.transcript_only(records) {
            return @bridge.missing
          }
          @bridge.invoke(v_install_moon_code_media_tools.val, [])
        }),
      ]),
      "observe",
      [
        @bridge.get(
          @bridge.environment(bindings, "document"),
          "documentElement",
        ),
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("subtree", @bridge.value(true)),
          ("attributes", @bridge.value(true)),
          (
            "attributeFilter",
            @bridge.list([
              @bridge.value("data-session-id"),
              @bridge.value("data-workspace-id"),
              @bridge.value("data-status"),
            ]),
          ),
        ]),
      ],
    )
    |> ignore
    @bridge.call(@bridge.environment(bindings, "window"), "addEventListener", [
      @bridge.value("pagehide"),
      @bridge.value(() => {
        @bridge.invoke(v_stop_realtime.val, []) |> ignore
        @bridge.invoke(v_stop_voice.val, []) |> ignore
        @bridge.invoke(v_stop_capture.val, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.environment(bindings, "window"), "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Escape"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.get(v_state.val, "shell"), "open"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.call(v_event, "stopPropagation", []) |> ignore
        @bridge.put(
          @bridge.get(v_state.val, "shell"),
          "open",
          @bridge.value(false),
        )
        |> ignore
        @bridge.call(@bridge.get(v_state.val, "summary"), "focus", []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.environment(bindings, "window"), "addEventListener", [
      @bridge.value("pointerdown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.get(@bridge.get(v_state.val, "shell"), "open"),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(v_state.val, "shell"),
                      "contains",
                      [@bridge.get(v_event, "target")],
                    ),
                  ),
                )
              },
            ),
          ) {
          @bridge.put(
            @bridge.get(v_state.val, "shell"),
            "open",
            @bridge.value(false),
          )
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
  }
  // Return instance-local diagnostics only to an explicitly supplied observer.
  let observer = @bridge.get(bindings, "observe")
  if @bridge.present(observer) {
    @bridge.invoke(observer, [
      @bridge.object([
        ("state", v_state.val),
        ("startListening", v_start_listening.val),
        ("stopVoice", v_stop_voice.val),
        ("speak", v_speak.val),
        ("startCapture", v_start_capture.val),
      ]),
    ])
    |> ignore
  }

  @bridge.object([
    ("installMoonCodeMediaTools", v_install_moon_code_media_tools.val),
  ])
}
