///|
/// ui/rabbita-desk/mooncode-realtime-client.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  v_fixture.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_overrides : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.object([])
    })
    let v_track : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_channel : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_peer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v__peer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_events : @bridge.V = @bridge.list([])
    let v_requests : @bridge.V = @bridge.list([])
    let v_transcripts : @bridge.V = @bridge.list([])
    let v_coding : @bridge.V = @bridge.list([])
    v_track.val = {
      let object_258 = @bridge.object([])
      @bridge.put(object_258, "enabled", @bridge.value(true)) |> ignore
      @bridge.put(object_258, "stopped", @bridge.value(0)) |> ignore
      @bridge.put(
        object_258,
        "stop",
        @bridge.value(() => {
          ({
            let prior = @bridge.get(object_258, "stopped")
            @bridge.put(
              object_258,
              "stopped",
              @bridge.add(@bridge.get(object_258, "stopped"), @bridge.value(1)),
            )
            |> ignore
            prior
          })
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      object_258
    }
    let v_stream : @bridge.V = @bridge.object([
      ("getTracks", @bridge.value(() => @bridge.list([v_track.val]))),
      ("getAudioTracks", @bridge.value(() => @bridge.list([v_track.val]))),
    ])
    v_channel.val = {
      let object_410 = @bridge.object([])
      @bridge.put(object_410, "readyState", @bridge.value("open")) |> ignore
      @bridge.put(
        object_410,
        "send",
        @bridge.value((v_value : @bridge.V) => {
          @bridge.call(v_events, "push", [
            @bridge.call(@bridge.global("JSON"), "parse", [v_value]),
          ])
        }),
      )
      |> ignore
      @bridge.put(
        object_410,
        "close",
        @bridge.value(() => {
          @bridge.put(object_410, "readyState", @bridge.value("closed"))
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      object_410
    }
    v_peer.val = @bridge.missing
    v__peer.val = @bridge.factory(arguments => {
      let instance_533 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_533,
        "addTrack",
        @bridge.value((v_value : @bridge.V) => {
          @bridge.put(instance_533, "track", v_value) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_533,
        "createDataChannel",
        @bridge.value((v_name : @bridge.V) => {
          @bridge.put(instance_533, "channelName", v_name) |> ignore
          return v_channel.val
        }),
      )
      |> ignore
      @bridge.put(
        instance_533,
        "createOffer",
        @bridge.value(() => {
          @bridge.promise(() => {
            return @bridge.object([
              ("type", @bridge.value("offer")),
              ("sdp", @bridge.value("fixture-sdp-offer")),
            ])
          })
        }),
      )
      |> ignore
      @bridge.put(
        instance_533,
        "setLocalDescription",
        @bridge.value((v_value : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.put(instance_533, "local", v_value) |> ignore
            @bridge.missing
          })
        }),
      )
      |> ignore
      @bridge.put(
        instance_533,
        "setRemoteDescription",
        @bridge.value((v_value : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.put(instance_533, "remote", v_value) |> ignore
            @bridge.missing
          })
        }),
      )
      |> ignore
      @bridge.put(
        instance_533,
        "close",
        @bridge.value(() => {
          @bridge.put(instance_533, "closed", @bridge.value(true)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value(() => {
          ({
            v_peer.val = instance_533
            v_peer.val
          })
          |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_533
    })
    let v_audio : @bridge.V = @bridge.object([
      ("pause", @bridge.value(() => @bridge.missing)),
      ("play", @bridge.value(() => @bridge.promise(() => @bridge.missing))),
    ])
    let v_client : @bridge.V = @bridge.construct(
      @bridge.get(bindings, "MoonCodeRealtimeClient"),
      [
        {
          let object_1032 = @bridge.object([])
          @bridge.put(object_1032, "Peer", v__peer.val) |> ignore
          @bridge.put(object_1032, "audio", v_audio) |> ignore
          @bridge.put(
            object_1032,
            "media",
            @bridge.object([
              (
                "getUserMedia",
                @bridge.value(() => @bridge.promise(() => { return v_stream })),
              ),
            ]),
          )
          |> ignore
          @bridge.put(
            object_1032,
            "createSession",
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.object([
                  ("value", @bridge.value("ephemeral-fixture")),
                  (
                    "endpoint",
                    @bridge.value("https://voice.fixture/v1/realtime/calls"),
                  ),
                ])
              })
            }),
          )
          |> ignore
          @bridge.put(
            object_1032,
            "fetch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.checked_call(v_requests, "push", [v_args]) |> ignore
                  return @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "text",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          @bridge.value("fixture-sdp-answer")
                        })
                      }),
                    ),
                  ])
                })
              }),
            ),
          )
          |> ignore
          @bridge.put(
            object_1032,
            "onTranscript",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_transcripts, "push", [v_args])
              }),
            ),
          )
          |> ignore
          @bridge.put(
            object_1032,
            "onCodingRequest",
            @bridge.value((v_request : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.checked_call(v_coding, "push", [v_request]) |> ignore
                return @bridge.object([("status", @bridge.value("running"))])
              })
            }),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1032, v_overrides,
          ])
          |> ignore
          object_1032
        },
      ],
    )
    return @bridge.object([
      ("client", v_client),
      ("channel", v_channel.val),
      ("events", v_events),
      ("requests", v_requests),
      ("transcripts", v_transcripts),
      ("coding", v_coding),
      ("track", v_track.val),
      ("audio", v_audio),
      ("peer", @bridge.value(() => v_peer.val)),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "WebRTC exchanges SDP with ephemeral token and configures real coding tool",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_f : @bridge.V = @bridge.checked_invoke(v_fixture.val, [])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_f, "client"), "start", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.checked_call(v_f, "peer", []), "channelName"),
          @bridge.value("oai-events"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.checked_call(v_f, "peer", []), "track"),
          @bridge.get(v_f, "track"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.checked_call(v_f, "peer", []), "remote"),
          @bridge.object([
            ("type", @bridge.value("answer")),
            ("sdp", @bridge.value("fixture-sdp-answer")),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_f, "requests"),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.text(@bridge.value(1)),
              ),
              "headers",
            ),
            "Authorization",
          ),
          @bridge.value("Bearer ephemeral-fixture"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_f, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.text(@bridge.value(1)),
            ),
            "body",
          ),
          @bridge.value("fixture-sdp-offer"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_f, "channel"), "onopen", [])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_f, "events"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "session",
                ),
                "tools",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "name",
          ),
          @bridge.value("send_coding_request"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_f, "client"), "mute", [
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_f, "track"), "enabled"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_f, "client"), "interrupt", [])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.checked_call(@bridge.get(v_f, "events"), "slice", [
              @bridge.value(-@bridge.number(@bridge.value(2))),
            ]),
            "map",
            [
              @bridge.value((v_event : @bridge.V) => {
                @bridge.get(v_event, "type")
              }),
            ],
          ),
          @bridge.list([
            @bridge.value("response.cancel"),
            @bridge.value("output_audio_buffer.clear"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_f, "client"), "close", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_f, "track"), "stopped"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.checked_call(v_f, "peer", []), "closed"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "provider transcripts and coding calls are forwarded once, results returned to provider",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_f : @bridge.V = @bridge.checked_invoke(v_fixture.val, [])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_f, "client"), "start", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_f, "client"), "receive", [
          @bridge.object([
            (
              "type",
              @bridge.value(
                "conversation.item.input_audio_transcription.completed",
              ),
            ),
            ("transcript", @bridge.value("Fix tests")),
            ("item_id", @bridge.value("u1")),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_f, "client"), "receive", [
          @bridge.object([
            ("type", @bridge.value("response.output_audio_transcript.done")),
            ("transcript", @bridge.value("Starting the task")),
            ("item_id", @bridge.value("a1")),
          ]),
        ])
        |> ignore
        let v_event : @bridge.V = @bridge.object([
          ("type", @bridge.value("response.done")),
          (
            "response",
            @bridge.object([
              (
                "output",
                @bridge.list([
                  @bridge.object([
                    ("type", @bridge.value("function_call")),
                    ("name", @bridge.value("send_coding_request")),
                    ("call_id", @bridge.value("call1")),
                    ("arguments", @bridge.value("{\"request\":\"Fix tests\"}")),
                  ]),
                ]),
              ),
            ]),
          ),
        ])
        @bridge.checked_call(@bridge.get(v_f, "client"), "receive", [v_event])
        |> ignore
        @bridge.checked_call(@bridge.get(v_f, "client"), "receive", [v_event])
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.invoke(@bridge.global("setImmediate"), [v_resolve])
            }),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_f, "coding"),
          @bridge.list([@bridge.value("Fix tests")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_f, "transcripts"), "length"),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_f, "events"),
                @bridge.text(@bridge.value(0)),
              ),
              "item",
            ),
            "type",
          ),
          @bridge.value("function_call_output"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_f, "events"),
                @bridge.text(@bridge.value(0)),
              ),
              "item",
            ),
            "call_id",
          ),
          @bridge.value("call1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_f, "events"),
              @bridge.text(@bridge.value(1)),
            ),
            "type",
          ),
          @bridge.value("response.create"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_f, "client"), "close", []) |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "late microphone permission after close is discarded without provider request",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_grant : @bridge.V = @bridge.missing
        let mut v_stopped : @bridge.V = @bridge.value(0)
        let mut v_sessions : @bridge.V = @bridge.value(0)
        let v_f : @bridge.V = @bridge.checked_invoke(v_fixture.val, [
          @bridge.object([
            (
              "media",
              @bridge.object([
                (
                  "getUserMedia",
                  @bridge.value(() => {
                    @bridge.construct(@bridge.global("Promise"), [
                      @bridge.value((v_resolve : @bridge.V) => {
                        ({
                          v_grant = v_resolve
                          v_grant
                        })
                        |> ignore
                        @bridge.missing
                      }),
                    ])
                  }),
                ),
              ]),
            ),
            (
              "createSession",
              @bridge.value(() => {
                @bridge.promise(() => {
                  ({
                    let prior = v_sessions
                    ({
                      v_sessions = @bridge.add(v_sessions, @bridge.value(1))
                      v_sessions
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  return @bridge.object([])
                })
              }),
            ),
          ]),
        ])
        let v_pending : @bridge.V = @bridge.checked_call(
          @bridge.get(v_f, "client"),
          "start",
          [],
        )
        @bridge.checked_call(@bridge.get(v_f, "client"), "close", []) |> ignore
        @bridge.checked_invoke(v_grant, [
          @bridge.object([
            (
              "getTracks",
              @bridge.value(() => {
                @bridge.list([
                  @bridge.object([
                    (
                      "stop",
                      @bridge.value(() => {
                        ({
                          let prior = v_stopped
                          ({
                            v_stopped = @bridge.add(v_stopped, @bridge.value(1))
                            v_stopped
                          })
                          |> ignore
                          prior
                        })
                        |> ignore
                        @bridge.missing
                      }),
                    ),
                  ]),
                ])
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.resolve(v_pending) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_stopped,
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_sessions,
          @bridge.value(0),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "provider negotiation failure releases the microphone and peer",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_states : @bridge.V = @bridge.list([])
        let v_f : @bridge.V = @bridge.checked_invoke(v_fixture.val, [
          @bridge.object([
            (
              "fetch",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.object([
                    ("ok", @bridge.value(false)),
                    ("status", @bridge.value(400)),
                  ])
                })
              }),
            ),
            (
              "onState",
              @bridge.variadic(
                @bridge.value((v_args : @bridge.V) => {
                  @bridge.call(v_states, "push", [v_args])
                }),
              ),
            ),
          ]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_f, "client"), "start", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_f, "track"), "stopped"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.checked_call(v_f, "peer", []), "closed"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_states, "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ]),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.value("error"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.checked_call(v_states, "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ]),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("400"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
