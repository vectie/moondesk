///|
/// ui/rabbita-desk/mooncode-realtime-client.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__moon_code_realtime_client : Ref[@bridge.V] = Ref(@bridge.missing)
  v__moon_code_realtime_client.val = @bridge.factory(arguments => {
    let instance_158 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_158,
      "start",
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
          @bridge.checked_call(instance_158, "close", []) |> ignore
          v_generation.val = @bridge.get(instance_158, "generation")
          let v_current : @bridge.V = @bridge.value(() => {
            @bridge.value(
              @bridge.equal(
                v_generation.val,
                @bridge.get(instance_158, "generation"),
              ),
            )
          })
          @bridge.put(
            instance_158,
            "abort",
            @bridge.checked_construct(@bridge.global("AbortController"), []),
          )
          |> ignore
          @bridge.checked_call(instance_158, "onState", [
            @bridge.value("connecting"),
          ])
          |> ignore
          match
            @bridge.attempt_async(() => {
              let v_peer : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_channel : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_sdp : Ref[@bridge.V] = Ref(@bridge.missing)
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(instance_158, "Peer")),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(
                            @bridge.get(instance_158, "media"),
                            "getUserMedia",
                          ),
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Realtime voice requires WebRTC and microphone access in this browser.",
                      ),
                    ]),
                  ),
                )
              }
              let v_stream : @bridge.V = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.get(instance_158, "media"),
                  "getUserMedia",
                  [@bridge.object([("audio", @bridge.value(true))])],
                ),
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_current, [])),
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
              @bridge.put(instance_158, "stream", v_stream) |> ignore
              let v_session : @bridge.V = @bridge.resolve(
                @bridge.checked_call(instance_158, "createSession", [
                  @bridge.get(@bridge.get(instance_158, "abort"), "signal"),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_current, [])),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_session, "value")),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_session, "endpoint")),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value(
                        "The provider did not return a realtime session.",
                      ),
                    ]),
                  ),
                )
              }
              v_peer.val = @bridge.put(
                instance_158,
                "peer",
                @bridge.checked_construct(@bridge.get(instance_158, "Peer"), []),
              )
              @bridge.put(
                v_peer.val,
                "ontrack",
                @bridge.value((v_event : @bridge.V) => {
                  if @bridge.truth(@bridge.invoke(v_current, [])) {
                    @bridge.put(
                      @bridge.get(instance_158, "audio"),
                      "srcObject",
                      @bridge.get(
                        @bridge.get(v_event, "streams"),
                        @bridge.text(@bridge.value(0)),
                      ),
                    )
                    |> ignore
                    @bridge.method_if(
                      @bridge.call(@bridge.get(instance_158, "audio"), "play", []),
                      "catch",
                      [
                        @bridge.value(() => {
                          @bridge.call(instance_158, "onState", [
                            @bridge.value("playback-blocked"),
                          ])
                        }),
                      ],
                    )
                    |> ignore
                  }
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.put(
                v_peer.val,
                "onconnectionstatechange",
                @bridge.value(() => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.invoke(v_current, [])),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  if @bridge.truth(
                      @bridge.call(
                        @bridge.list([
                          @bridge.value("failed"),
                          @bridge.value("closed"),
                        ]),
                        "includes",
                        [@bridge.get(v_peer.val, "connectionState")],
                      ),
                    ) {
                    @bridge.call(instance_158, "close", []) |> ignore
                    @bridge.call(instance_158, "onState", [
                      @bridge.value("error"),
                      @bridge.value(
                        "Voice connection ended. Start again to reconnect.",
                      ),
                    ])
                    |> ignore
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_peer.val, "connectionState"),
                          @bridge.value("disconnected"),
                        ),
                      ),
                    ) {
                    @bridge.call(instance_158, "onState", [
                      @bridge.value("reconnecting"),
                    ])
                    |> ignore
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_peer.val, "connectionState"),
                          @bridge.value("connected"),
                        ),
                      ),
                    ) {
                    @bridge.call(instance_158, "onState", [
                      @bridge.value("connected"),
                    ])
                    |> ignore
                  }
                  @bridge.missing
                }),
              )
              |> ignore
              for
                item_1978 in @bridge.entries(
                  @bridge.checked_call(v_stream, "getAudioTracks", []),
                ) {
                let v_track : @bridge.V = item_1978
                @bridge.checked_call(v_peer.val, "addTrack", [v_track, v_stream])
                |> ignore
              }
              v_channel.val = @bridge.put(
                instance_158,
                "channel",
                @bridge.checked_call(v_peer.val, "createDataChannel", [
                  @bridge.value("oai-events"),
                ]),
              )
              @bridge.put(
                v_channel.val,
                "onclose",
                @bridge.value(() => {
                  if @bridge.truth(@bridge.invoke(v_current, [])) {
                    @bridge.call(instance_158, "close", []) |> ignore
                    @bridge.call(instance_158, "onState", [
                      @bridge.value("error"),
                      @bridge.value(
                        "Voice session ended. Start again to reconnect.",
                      ),
                    ])
                    |> ignore
                  }
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.put(
                v_channel.val,
                "onerror",
                @bridge.value(() => {
                  if @bridge.truth(@bridge.invoke(v_current, [])) {
                    @bridge.call(instance_158, "close", []) |> ignore
                    @bridge.call(instance_158, "onState", [
                      @bridge.value("error"),
                      @bridge.value(
                        "Voice connection failed. Start again to reconnect.",
                      ),
                    ])
                    |> ignore
                  }
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.put(
                v_channel.val,
                "onopen",
                @bridge.value(() => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.invoke(v_current, [])),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  @bridge.call(instance_158, "send", [
                    @bridge.object([
                      ("type", @bridge.value("session.update")),
                      (
                        "session",
                        @bridge.object([
                          ("type", @bridge.value("realtime")),
                          (
                            "audio",
                            @bridge.object([
                              (
                                "input",
                                @bridge.object([
                                  (
                                    "transcription",
                                    @bridge.object([
                                      (
                                        "model",
                                        @bridge.value("gpt-4o-mini-transcribe"),
                                      ),
                                    ]),
                                  ),
                                ]),
                              ),
                            ]),
                          ),
                          (
                            "tools",
                            @bridge.list([
                              @bridge.object([
                                ("type", @bridge.value("function")),
                                ("name", @bridge.value("send_coding_request")),
                                (
                                  "description",
                                  @bridge.value(
                                    "Send a requested code change, repository investigation, or command to the current MoonDesk coding chat. Use this tool for repository work; do not claim files were changed yourself.",
                                  ),
                                ),
                                (
                                  "parameters",
                                  @bridge.object([
                                    ("type", @bridge.value("object")),
                                    (
                                      "properties",
                                      @bridge.object([
                                        (
                                          "request",
                                          @bridge.object([
                                            ("type", @bridge.value("string")),
                                          ]),
                                        ),
                                      ]),
                                    ),
                                    (
                                      "required",
                                      @bridge.list([@bridge.value("request")]),
                                    ),
                                    (
                                      "additionalProperties",
                                      @bridge.value(false),
                                    ),
                                  ]),
                                ),
                              ]),
                            ]),
                          ),
                          ("tool_choice", @bridge.value("auto")),
                        ]),
                      ),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(instance_158, "onState", [
                    @bridge.value("connected"),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.put(
                v_channel.val,
                "onmessage",
                @bridge.value((v_event : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.invoke(v_current, [])),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  match
                    @bridge.attempt(() => {
                      @bridge.call(instance_158, "receive", [
                        @bridge.call(@bridge.global("JSON"), "parse", [
                          @bridge.get(v_event, "data"),
                        ]),
                        v_generation.val,
                      ])
                      |> ignore
                      None
                    }) {
                    Ok(Some(result)) => return result
                    Ok(None) => ()
                    Err(_) => ()
                  }
                  @bridge.missing
                }),
              )
              |> ignore
              let v_offer : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_peer.val, "createOffer", []),
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_current, [])),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              @bridge.resolve(
                @bridge.checked_call(v_peer.val, "setLocalDescription", [
                  v_offer,
                ]),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_current, [])),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_call(instance_158, "fetch", [
                  @bridge.get(v_session, "endpoint"),
                  @bridge.object([
                    ("method", @bridge.value("POST")),
                    ("body", @bridge.get(v_offer, "sdp")),
                    (
                      "headers",
                      @bridge.object([
                        (
                          "Authorization",
                          @bridge.value(
                            "Bearer " +
                            @bridge.text(@bridge.get(v_session, "value")) +
                            "",
                          ),
                        ),
                        ("Content-Type", @bridge.value("application/sdp")),
                      ]),
                    ),
                    (
                      "signal",
                      @bridge.get(@bridge.get(instance_158, "abort"), "signal"),
                    ),
                  ]),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Realtime connection failed (" +
                        @bridge.text(@bridge.get(v_response, "status")) +
                        "). Check that this provider supports WebRTC voice.",
                      ),
                    ]),
                  ),
                )
              }
              v_sdp.val = @bridge.resolve(
                @bridge.checked_call(v_response, "text", []),
              )
              if @bridge.truth(@bridge.checked_invoke(v_current, [])) {
                @bridge.resolve(
                  @bridge.checked_call(v_peer.val, "setRemoteDescription", [
                    @bridge.object([
                      ("type", @bridge.value("answer")),
                      ("sdp", v_sdp.val),
                    ]),
                  ]),
                )
                |> ignore
              }
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_current, [])),
                  ),
                ) {
                return @bridge.missing
              }
              @bridge.checked_call(instance_158, "close", []) |> ignore
              @bridge.checked_call(instance_158, "onState", [
                @bridge.value("error"),
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_error, "name"),
                        @bridge.value("NotAllowedError"),
                      ),
                    ),
                  ) {
                  @bridge.value("Microphone access was not granted.")
                } else {
                  @bridge.get(v_error, "message")
                },
              ])
              |> ignore
            }
          }
          @bridge.missing
        })
      }),
    )
    |> ignore
    @bridge.put(
      instance_158,
      "send",
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(instance_158, "channel"), "readyState"),
                @bridge.value("open"),
              ),
            ),
          ) {
          return @bridge.value(false)
        }
        @bridge.call(@bridge.get(instance_158, "channel"), "send", [
          @bridge.call(@bridge.global("JSON"), "stringify", [v_event]),
        ])
        |> ignore
        return @bridge.value(true)
      }),
    )
    |> ignore
    @bridge.put(
      instance_158,
      "receive",
      @bridge.value((v_event : @bridge.V, arg_1 : @bridge.V) => {
        let v_generation : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.get(instance_158, "generation")
        })
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "type"),
                @bridge.value(
                  "conversation.item.input_audio_transcription.completed",
                ),
              ),
            ),
          ) {
          @bridge.call(instance_158, "onTranscript", [
            @bridge.value("You"),
            @bridge.get(v_event, "transcript"),
            @bridge.get(v_event, "item_id"),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "type"),
                @bridge.value("response.output_audio_transcript.done"),
              ),
            ),
          ) {
          @bridge.call(instance_158, "onTranscript", [
            @bridge.value("Voice"),
            @bridge.get(v_event, "transcript"),
            @bridge.get(v_event, "item_id"),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "type"),
                @bridge.value("error"),
              ),
            ),
          ) {
          @bridge.call(instance_158, "onState", [
            @bridge.value("notice"),
            @bridge.alternative(
              @bridge.get(@bridge.get(v_event, "error"), "message"),
              () => @bridge.value("The voice provider reported an error."),
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "type"),
                @bridge.value("response.done"),
              ),
            ),
          ) {
          for
            item_4693 in @bridge.entries(
              @bridge.alternative(
                @bridge.get(@bridge.get(v_event, "response"), "output"),
                () => @bridge.list([]),
              ),
            ) {
            let v_item : @bridge.V = item_4693
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_item, "type"),
                      @bridge.value("function_call"),
                    ),
                  ),
                  () => {
                    @bridge.call(@bridge.get(instance_158, "calls"), "has", [
                      @bridge.get(v_item, "call_id"),
                    ])
                  },
                ),
              ) {
              continue
            }
            @bridge.call(@bridge.get(instance_158, "calls"), "add", [
              @bridge.get(v_item, "call_id"),
            ])
            |> ignore
            @bridge.call(
              @bridge.call(
                @bridge.call(
                  @bridge.call(@bridge.global("Promise"), "resolve", []),
                  "then",
                  [
                    @bridge.value(() => {
                      if @bridge.truth(
                          @bridge.value(
                            !@bridge.equal(
                              v_generation,
                              @bridge.get(instance_158, "generation"),
                            ),
                          ),
                        ) {
                        return @bridge.null_value
                      }
                      if @bridge.truth(
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_item, "name"),
                              @bridge.value("send_coding_request"),
                            ),
                          ),
                        ) {
                        return @bridge.object([
                          ("error", @bridge.value("Unknown tool")),
                        ])
                      }
                      return @bridge.call(instance_158, "onCodingRequest", [
                        @bridge.get(
                          @bridge.call(@bridge.global("JSON"), "parse", [
                            @bridge.get(v_item, "arguments"),
                          ]),
                          "request",
                        ),
                      ])
                    }),
                  ],
                ),
                "catch",
                [
                  @bridge.value((v_error : @bridge.V) => {
                    @bridge.object([("error", @bridge.get(v_error, "message"))])
                  }),
                ],
              ),
              "then",
              [
                @bridge.value((v_result : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.equal(
                          v_generation,
                          @bridge.get(instance_158, "generation"),
                        ),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  @bridge.call(instance_158, "send", [
                    @bridge.object([
                      ("type", @bridge.value("conversation.item.create")),
                      (
                        "item",
                        @bridge.object([
                          ("type", @bridge.value("function_call_output")),
                          ("call_id", @bridge.get(v_item, "call_id")),
                          (
                            "output",
                            @bridge.call(@bridge.global("JSON"), "stringify", [
                              v_result,
                            ]),
                          ),
                        ]),
                      ),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(instance_158, "send", [
                    @bridge.object([("type", @bridge.value("response.create"))]),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
            |> ignore
          }
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_158,
      "mute",
      @bridge.value((v_value : @bridge.V) => {
        @bridge.method_if(
          @bridge.method_if(
            @bridge.get(instance_158, "stream"),
            "getAudioTracks",
            [],
          ),
          "forEach",
          [
            @bridge.value((v_track : @bridge.V) => {
              @bridge.put(
                v_track,
                "enabled",
                @bridge.value(!@bridge.truth(v_value)),
              )
              |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_158,
      "interrupt",
      @bridge.value(() => {
        @bridge.call(instance_158, "send", [
          @bridge.object([("type", @bridge.value("response.cancel"))]),
        ])
        |> ignore
        @bridge.call(instance_158, "send", [
          @bridge.object([("type", @bridge.value("output_audio_buffer.clear"))]),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_158,
      "addContext",
      @bridge.value((v_text : @bridge.V) => {
        @bridge.call(instance_158, "send", [
          @bridge.object([
            ("type", @bridge.value("conversation.item.create")),
            (
              "item",
              @bridge.object([
                ("type", @bridge.value("message")),
                ("role", @bridge.value("user")),
                (
                  "content",
                  @bridge.list([
                    @bridge.object([
                      ("type", @bridge.value("input_text")),
                      ("text", v_text),
                    ]),
                  ]),
                ),
              ]),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(instance_158, "send", [
          @bridge.object([("type", @bridge.value("response.create"))]),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_158,
      "close",
      @bridge.value(() => {
        ({
          let prior = @bridge.get(instance_158, "generation")
          @bridge.put(
            instance_158,
            "generation",
            @bridge.add(
              @bridge.get(instance_158, "generation"),
              @bridge.value(1),
            ),
          )
          |> ignore
          prior
        })
        |> ignore
        @bridge.method_if(@bridge.get(instance_158, "abort"), "abort", [])
        |> ignore
        @bridge.method_if(
          @bridge.method_if(@bridge.get(instance_158, "stream"), "getTracks", []),
          "forEach",
          [
            @bridge.value((v_track : @bridge.V) => {
              @bridge.call(v_track, "stop", [])
            }),
          ],
        )
        |> ignore
        @bridge.put(instance_158, "stream", @bridge.null_value) |> ignore
        if @bridge.truth(@bridge.get(instance_158, "peer")) {
          @bridge.put(
            @bridge.get(instance_158, "peer"),
            "onconnectionstatechange",
            @bridge.null_value,
          )
          |> ignore
        }
        @bridge.method_if(@bridge.get(instance_158, "channel"), "close", [])
        |> ignore
        @bridge.method_if(@bridge.get(instance_158, "peer"), "close", [])
        |> ignore
        @bridge.put(instance_158, "channel", @bridge.null_value) |> ignore
        @bridge.put(instance_158, "peer", @bridge.null_value) |> ignore
        @bridge.call(@bridge.get(instance_158, "calls"), "clear", []) |> ignore
        if @bridge.truth(@bridge.get(instance_158, "audio")) {
          @bridge.method_if(@bridge.get(instance_158, "audio"), "pause", [])
          |> ignore
          @bridge.put(
            @bridge.get(instance_158, "audio"),
            "srcObject",
            @bridge.null_value,
          )
          |> ignore
        }
        @bridge.call(instance_158, "onState", [@bridge.value("closed")])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.invoke(
      @bridge.value((arg_0 : @bridge.V) => {
        let group_203 : @bridge.V = arg_0
        let v_create_session : @bridge.V = @bridge.get(
          group_203, "createSession",
        )
        let v_audio : @bridge.V = @bridge.get(group_203, "audio")
        let v_on_state : @bridge.V = @bridge.defaulted(
          @bridge.get(group_203, "onState"),
          () => @bridge.value(() => @bridge.missing),
        )
        let v_on_transcript : @bridge.V = @bridge.defaulted(
          @bridge.get(group_203, "onTranscript"),
          () => @bridge.value(() => @bridge.missing),
        )
        let v_on_coding_request : @bridge.V = @bridge.defaulted(
          @bridge.get(group_203, "onCodingRequest"),
          () => {
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.object([
                  ("error", @bridge.value("Coding is unavailable")),
                ])
              })
            })
          },
        )
        let v_fetch : @bridge.V = @bridge.defaulted(
          @bridge.get(group_203, "fetch"),
          () => @bridge.get(@bridge.global("globalThis"), "fetch"),
        )
        let v__peer : @bridge.V = @bridge.defaulted(
          @bridge.get(group_203, "Peer"),
          () => @bridge.get(@bridge.global("globalThis"), "RTCPeerConnection"),
        )
        let v_media : @bridge.V = @bridge.defaulted(
          @bridge.get(group_203, "media"),
          () => {
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "navigator"),
              "mediaDevices",
            )
          },
        )
        @bridge.call(@bridge.global("Object"), "assign", [
          instance_158,
          @bridge.object([
            ("createSession", v_create_session),
            ("audio", v_audio),
            ("onState", v_on_state),
            ("onTranscript", v_on_transcript),
            ("onCodingRequest", v_on_coding_request),
            ("fetch", v_fetch),
            ("Peer", v__peer),
            ("media", v_media),
          ]),
        ])
        |> ignore
        @bridge.put(instance_158, "generation", @bridge.value(0)) |> ignore
        @bridge.put(
          instance_158,
          "calls",
          @bridge.construct(@bridge.global("Set"), []),
        )
        |> ignore
        @bridge.missing
      }),
      arguments,
    )
    |> ignore
    instance_158
  })
  @bridge.object([("MoonCodeRealtimeClient", v__moon_code_realtime_client.val)])
}
