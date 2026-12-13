///|
/// The native host owns the MoonClaw credential. The browser sees only this
/// same-origin SSE proxy and keeps a small bounded queue for Rabbita polling.
#cfg(target="js")
fn browser_start_wiki_chat_stream(
  url : String,
  task_id : String,
  initial_cursor : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_url : @bridge.V,
        v_task_id : @bridge.V,
        v_initial_cursor : @bridge.V,
      ) => {
        let v_push : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_connect : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_previous : @bridge.V = @bridge.get(
          @bridge.global("window"),
          "__moondeskWikiChatStream",
        )
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("EventSource"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_previous, "source")],
            ),
          ) {
          @bridge.call(@bridge.get(v_previous, "source"), "close", []) |> ignore
        }
        let v__m_a_x__q_u_e_u_e_d__e_v_e_n_t_s : @bridge.V = @bridge.value(512)
        let v__m_a_x__r_e_c_o_n_n_e_c_t__a_t_t_e_m_p_t_s : @bridge.V = @bridge.value(
          8,
        )
        let v_base_url : @bridge.V = @bridge.get(
          @bridge.call(
            @bridge.invoke(@bridge.global("String"), [v_url]),
            "split",
            [@bridge.value("?")],
          ),
          @bridge.text(@bridge.value(0)),
        )
        let v_state : @bridge.V = @bridge.object([
          ("source", @bridge.null_value),
          ("taskId", v_task_id),
          (
            "cursor",
            @bridge.alternative(v_initial_cursor, () => @bridge.value("start")),
          ),
          ("events", @bridge.list([])),
          ("error", @bridge.value("")),
          ("reconnects", @bridge.value(0)),
          ("reconnectTimer", @bridge.value(0)),
        ])
        @bridge.put(
          @bridge.global("window"),
          "__moondeskWikiChatStream",
          v_state,
        )
        |> ignore
        v_push.val = @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.global("window"),
                    "__moondeskWikiChatStream",
                  ),
                  v_state,
                ),
              ),
            ) {
            return @bridge.missing
          }
          match
            @bridge.attempt(() => {
              let v_cursor : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_value : @bridge.V = @bridge.call(
                @bridge.global("JSON"),
                "parse",
                [
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.alternative(@bridge.get(v_event, "data"), () => {
                      @bridge.value("")
                    }),
                  ]),
                ],
              )
              v_cursor.val = @bridge.invoke(@bridge.global("String"), [
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_event, "lastEventId"), () => {
                    @bridge.get(v_value, "cursor")
                  }),
                  () => @bridge.value(""),
                ),
              ])
              if @bridge.truth(v_cursor.val) {
                @bridge.put(v_state, "cursor", v_cursor.val) |> ignore
              }
              @bridge.call(@bridge.get(v_state, "events"), "push", [v_value])
              |> ignore
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_state, "events"), "length"),
                        v__m_a_x__q_u_e_u_e_d__e_v_e_n_t_s,
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.call(
                        @bridge.get(@bridge.global("EventSource"), "prototype"),
                        "isPrototypeOf",
                        [@bridge.get(v_state, "source")],
                      )
                    },
                  ),
                ) {
                @bridge.call(@bridge.get(v_state, "source"), "close", [])
                |> ignore
                @bridge.put(v_state, "source", @bridge.null_value) |> ignore
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_state, "reconnectTimer")),
                    ),
                  ) {
                  @bridge.put(
                    v_state,
                    "reconnectTimer",
                    @bridge.call(@bridge.global("window"), "setTimeout", [
                      v_connect.val,
                      @bridge.value(250),
                    ]),
                  )
                  |> ignore
                }
              }
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) =>
              @bridge.put(
                v_state,
                "error",
                @bridge.value("MoonClaw returned an invalid event"),
              )
              |> ignore
          }
          @bridge.missing
        })
        v_connect.val = @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.global("window"),
                      "__moondeskWikiChatStream",
                    ),
                    v_state,
                  ),
                ),
                () => @bridge.get(v_state, "error"),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(v_state, "reconnectTimer", @bridge.value(0)) |> ignore
          let v_source : @bridge.V = @bridge.construct(
            @bridge.global("EventSource"),
            [
              @bridge.add(
                @bridge.add(v_base_url, @bridge.value("?cursor=")),
                @bridge.invoke(@bridge.global("encodeURIComponent"), [
                  @bridge.get(v_state, "cursor"),
                ]),
              ),
              @bridge.object([("withCredentials", @bridge.value(false))]),
            ],
          )
          @bridge.put(v_state, "source", v_source) |> ignore
          @bridge.call(v_source, "addEventListener", [
            @bridge.value("moonclaw-task-stream.v2"),
            v_push.val,
          ])
          |> ignore
          @bridge.put(
            v_source,
            "onopen",
            @bridge.value(() => {
              @bridge.put(v_state, "reconnects", @bridge.value(0)) |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            v_source,
            "onerror",
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.global("window"),
                        "__moondeskWikiChatStream",
                      ),
                      v_state,
                    ),
                  ),
                ) {
                return @bridge.missing
              }
              @bridge.call(v_source, "close", []) |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_state, "source"), v_source),
                  ),
                ) {
                @bridge.put(v_state, "source", @bridge.null_value) |> ignore
              }
              @bridge.put(
                v_state,
                "reconnects",
                @bridge.add(
                  @bridge.get(v_state, "reconnects"),
                  @bridge.value(1),
                ),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_state, "reconnects"),
                      v__m_a_x__r_e_c_o_n_n_e_c_t__a_t_t_e_m_p_t_s,
                      ">",
                    ),
                  ),
                ) {
                @bridge.put(
                  v_state,
                  "error",
                  @bridge.value("MoonClaw task stream disconnected"),
                )
                |> ignore
                return @bridge.missing
              }
              let v_delay : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "min",
                [
                  @bridge.value(2000),
                  @bridge.value(
                    @bridge.number(@bridge.value(100)) *
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "pow", [
                        @bridge.value(2),
                        @bridge.call(@bridge.global("Math"), "min", [
                          @bridge.get(v_state, "reconnects"),
                          @bridge.value(4),
                        ]),
                      ]),
                    ),
                  ),
                ],
              )
              @bridge.put(
                v_state,
                "reconnectTimer",
                @bridge.call(@bridge.global("window"), "setTimeout", [
                  v_connect.val,
                  v_delay,
                ]),
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.missing
        })
        @bridge.invoke(v_connect.val, []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(url),
        @bridge.value(task_id),
        @bridge.value(initial_cursor),
      ],
    ),
  )
}

///|
#cfg(target="js")
fn browser_take_wiki_chat_events(task_id : String) -> String {
  @bridge.invoke(
    @bridge.value((v_task_id : @bridge.V) => {
      let v_events : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : @bridge.V = @bridge.get(
        @bridge.global("window"),
        "__moondeskWikiChatStream",
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_state)), () => {
            @bridge.value(
              !@bridge.equal(@bridge.get(v_state, "taskId"), v_task_id),
            )
          }),
        ) {
        return @bridge.call(@bridge.global("JSON"), "stringify", [
          @bridge.object([
            ("events", @bridge.list([])),
            ("cursor", @bridge.value("start")),
            ("error", @bridge.value("")),
          ]),
        ])
      }
      v_events.val = @bridge.call(@bridge.get(v_state, "events"), "splice", [
        @bridge.value(0),
        @bridge.get(@bridge.get(v_state, "events"), "length"),
      ])
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(!@bridge.truth(@bridge.get(v_state, "source"))),
              () => @bridge.value(!@bridge.truth(@bridge.get(v_state, "error"))),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(v_state, "reconnectTimer")),
              )
            },
          ),
        ) {
        @bridge.put(v_state, "reconnects", @bridge.value(0)) |> ignore
      }
      return @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("events", v_events.val),
          (
            "cursor",
            @bridge.alternative(@bridge.get(v_state, "cursor"), () => {
              @bridge.value("start")
            }),
          ),
          (
            "error",
            @bridge.alternative(@bridge.get(v_state, "error"), () => {
              @bridge.value("")
            }),
          ),
        ]),
      ])
    }),
    [@bridge.value(task_id)],
  ).cast()
}

///|
#cfg(target="js")
fn browser_stop_wiki_chat_stream() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_state : @bridge.V = @bridge.get(
          @bridge.global("window"),
          "__moondeskWikiChatStream",
        )
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("EventSource"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_state, "source")],
            ),
          ) {
          @bridge.call(@bridge.get(v_state, "source"), "close", []) |> ignore
        }
        if @bridge.truth(@bridge.get(v_state, "reconnectTimer")) {
          @bridge.call(@bridge.global("window"), "clearTimeout", [
            @bridge.get(v_state, "reconnectTimer"),
          ])
          |> ignore
        }
        if @bridge.truth(v_state) {
          @bridge.remove(@bridge.global("window"), "__moondeskWikiChatStream")
          |> ignore
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
#derive(FromJson)
struct WikiChatStreamEnvelope {
  events : Array[Json]
  cursor : String
  error : String
}

///|
const WikiChatStreamStartPollDelayMs : Int32 = 100

///|
const WikiChatStreamPollDelayMs : Int32 = 200

///|
fn start_wiki_chat_stream_cmd(
  dispatch : Dispatch[Msg],
  task_id : String,
  cursor : String,
) -> @rabbita.Cmd {
  let url = @desk.moonclaw_task_events_url(task_id, cursor="")
  @rabbita.batch([
    @cmd.custom_cmd(
      _ => browser_start_wiki_chat_stream(url, task_id, cursor),
      kind=AfterRender,
    ),
    @rabbita.delay(
      dispatch(PollWikiChatStream(task_id)),
      WikiChatStreamStartPollDelayMs,
    ),
  ])
}

///|
fn poll_wiki_chat_stream_cmd(
  dispatch : Dispatch[Msg],
  task_id : String,
) -> @rabbita.Cmd {
  @rabbita.perform(
    fn(text) {
      let envelope : WikiChatStreamEnvelope = @json.from_json(@json.parse(text)) catch {
        _ =>
          {
            events: [],
            cursor: "start",
            error: "MoonClaw returned an invalid event envelope",
          }
      }
      if envelope.error == "" {
        dispatch(
          LoadedWikiChatEvents(task_id, envelope.cursor, Ok(envelope.events)),
        )
      } else {
        dispatch(
          LoadedWikiChatEvents(task_id, envelope.cursor, Err(envelope.error)),
        )
      }
    },
    fn() { browser_take_wiki_chat_events(task_id) },
  )
}

///|
fn stop_wiki_chat_stream_cmd() -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => browser_stop_wiki_chat_stream(), kind=AfterRender)
}
