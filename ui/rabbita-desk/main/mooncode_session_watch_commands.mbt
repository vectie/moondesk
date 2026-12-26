///|
#cfg(target="js")
fn browser_watch_mooncode_session(
  url : String,
  generation : Int32,
  session_id : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_url : @bridge.V,
      v_generation : @bridge.V,
      v_session_id : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_controller : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_previous : @bridge.V = @bridge.get(
          @bridge.global("window"),
          "__moondeskMoonCodeWatch",
        )
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("AbortController"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_previous, "controller")],
            ),
          ) {
          @bridge.checked_call(@bridge.get(v_previous, "controller"), "abort", [])
          |> ignore
        }
        v_controller.val = @bridge.checked_construct(
          @bridge.global("AbortController"),
          [],
        )
        let v_state : @bridge.V = @bridge.object([
          ("controller", v_controller.val),
          ("generation", v_generation),
          ("sessionId", v_session_id),
        ])
        @bridge.put(
          @bridge.global("window"),
          "__moondeskMoonCodeWatch",
          v_state,
        )
        |> ignore
        let mut v_timed_out : @bridge.V = @bridge.value(false)
        let v_timeout : @bridge.V = @bridge.checked_invoke(
          @bridge.global("setTimeout"),
          [
            @bridge.value(() => {
              ({
                v_timed_out = @bridge.value(true)
                v_timed_out
              })
              |> ignore
              @bridge.call(v_controller.val, "abort", []) |> ignore
              @bridge.missing
            }),
            @bridge.value(20000),
          ],
        )
        {
          defer {
            @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timeout])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.global("window"),
                      "__moondeskMoonCodeWatch",
                    ),
                    v_state,
                  ),
                ),
              ) {
              @bridge.remove(
                @bridge.global("window"),
                "__moondeskMoonCodeWatch",
              )
              |> ignore
            }
          }
          match
            @bridge.attempt_async(() => {
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.global("fetch"), [
                  v_url,
                  @bridge.object([
                    ("method", @bridge.value("GET")),
                    (
                      "headers",
                      @bridge.object([
                        ("accept", @bridge.value("application/json")),
                      ]),
                    ),
                    ("cache", @bridge.value("no-store")),
                    ("signal", @bridge.get(v_controller.val, "signal")),
                  ]),
                ]),
              )
              let v_body : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_response, "text", []),
              )
              return Some(
                @bridge.object([
                  ("ok", @bridge.get(v_response, "ok")),
                  ("aborted", @bridge.value(false)),
                  ("body", v_body),
                  (
                    "error",
                    if @bridge.truth(@bridge.get(v_response, "ok")) {
                      @bridge.value("")
                    } else {
                      @bridge.value(
                        "MoonCode watch failed with HTTP " +
                        @bridge.text(@bridge.get(v_response, "status")) +
                        "",
                      )
                    },
                  ),
                ]),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              let v_replaced : @bridge.V = @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.global("window"),
                    "__moondeskMoonCodeWatch",
                  ),
                  v_state,
                ),
              )
              let v_aborted : @bridge.V = @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_error, "name"),
                    @bridge.value("AbortError"),
                  ),
                ),
                () => v_replaced,
              )
              let v_message : @bridge.V = if @bridge.truth(v_aborted) {
                @bridge.value("MoonCode watch replaced")
              } else if @bridge.truth(v_timed_out) {
                @bridge.value("MoonCode watch timed out")
              } else {
                @bridge.value(
                  "MoonCode watch disconnected: " +
                  @bridge.text(
                    @bridge.checked_invoke(@bridge.global("String"), [v_error]),
                  ) +
                  "",
                )
              }
              return @bridge.object([
                ("ok", @bridge.value(false)),
                ("aborted", v_aborted),
                ("body", @bridge.value("")),
                ("error", v_message),
              ])
            }
          }
        }
        @bridge.missing
      })
    }),
    [@bridge.value(url), @bridge.value(generation), @bridge.value(session_id)],
  ).cast()
}

///|
#cfg(target="js")
fn browser_stop_mooncode_watch() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_current : @bridge.V = @bridge.get(
          @bridge.global("window"),
          "__moondeskMoonCodeWatch",
        )
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("AbortController"), "prototype"),
              "isPrototypeOf",
              [@bridge.get(v_current, "controller")],
            ),
          ) {
          @bridge.remove(@bridge.global("window"), "__moondeskMoonCodeWatch")
          |> ignore
          @bridge.call(@bridge.get(v_current, "controller"), "abort", [])
          |> ignore
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn mooncode_watch_cmd(dispatch : Dispatch[Msg], model : Model) -> @rabbita.Cmd {
  let session_id = model.selected_mooncode_session_id
  if model.workspace_mode != MoonCode || session_id == "" {
    return @rabbita.none
  }
  let cursor = model.mooncode_watch_cursor
  let revision = cursor.revision()
  let generation = model.mooncode_watch_generation
  let sequence = cursor.sequence()
  let url = @desk.mooncode_session_watch_url(session_id, revision, sequence)
  @rabbita.perform(
    fn(result : @mooncode_core.MoonCodeWatchResult) {
      // WKWebView can be occluded even as the watch delivers new work.
      // Give only a changed conversation a bounded paint deadline.
      if result is Snapshot(..) {
        let document = @bridge.global("document")
        if @bridge.present(document) &&
          @bridge.truth(@bridge.get(document, "hidden")) {
          @bridge.call(document, "dispatchEvent", [
            @bridge.construct(@bridge.global("Event"), [
              @bridge.value("moondesk:conversation-changed"),
            ]),
          ])
          |> ignore
        }
      }
      dispatch(LoadedMoonCodeWatch(generation, session_id, result))
    },
    async fn() noraise {
      // Keep the transport in JS. Re-encoding and parsing an escaped copy
      // of the entire snapshot was blocking the UI before decoding began.
      let envelope = browser_watch_mooncode_session(url, generation, session_id).wait() catch {
        error =>
          return Disconnected(cursor~, reason="MoonCode watch failed: \{error}")
      }
      if @bridge.truth(@bridge.get(envelope, "aborted")) {
        return Disconnected(cursor~, reason="MoonCode watch replaced")
      }
      if !@bridge.truth(@bridge.get(envelope, "ok")) {
        return Disconnected(
          cursor~,
          reason=@bridge.text(@bridge.get(envelope, "error")),
        )
      }
      let text : String = @bridge.get(envelope, "body").cast()
      let body = mooncode_parse_snapshot(text) catch {
        error =>
          return Malformed(cursor~, reason="invalid watch response: \{error}")
      }
      // Yield between the browser JSON conversion and protocol validation
      // for large snapshots. The next watch still waits for this result.
      if text.length() >= 262144 {
        @async.sleep(0)
      }
      @mooncode_core.decode_mooncode_watch_result(
        body,
        current=cursor,
        expected_session_id=session_id,
      )
    },
  )
}

///|
fn mooncode_watch_is_current(
  model : Model,
  generation : Int32,
  session_id : String,
) -> Bool {
  model.workspace_mode == MoonCode &&
  generation == model.mooncode_watch_generation &&
  session_id != "" &&
  session_id == model.selected_mooncode_session_id
}

///|
fn stop_mooncode_watch_cmd() -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => browser_stop_mooncode_watch(), kind=AfterRender)
}

///|
fn schedule_mooncode_watch_resume(
  dispatch : Dispatch[Msg],
  generation : Int32,
  session_id : String,
  after_ms : Int32,
) -> @rabbita.Cmd {
  @rabbita.delay(
    dispatch(ResumeMoonCodeWatch(generation, session_id)),
    if after_ms < 40 {
      40
    } else {
      after_ms
    },
  )
}
