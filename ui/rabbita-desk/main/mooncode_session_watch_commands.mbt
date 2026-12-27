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
              let v_body = read_mooncode_watch_response(v_response)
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
// WebKit decodes Response.text on the page before postMessage copies the
// entire string. Hand off an immutable Blob instead, including chunked
// snapshots with no Content-Length. Keep short known heartbeats cheap.
async fn read_mooncode_watch_response(response : @bridge.V) -> @bridge.V {
  let length = @bridge.method_if(@bridge.get(response, "headers"), "get", [
    @bridge.value("content-length"),
  ])
  let use_blob = (
      !@bridge.present(length) || @bridge.number(length) >= 262144.0
    ) &&
    @bridge.present(@bridge.global("Worker")) &&
    @bridge.present(@bridge.get(response, "blob")) &&
    @bridge.present(
      @bridge.get(@bridge.get(@bridge.global("Blob"), "prototype"), "text"),
    )
  @bridge.resolve(
    @bridge.checked_call(response, if use_blob { "blob" } else { "text" }, []),
  )
}

///|
fn large_watch_body(data : @bridge.V) -> Bool {
  if data.is_string() {
    @bridge.text(data).length() >= 262144
  } else {
    @bridge.number(@bridge.get(data, "size")) >= 262144.0
  }
}

///|
async fn parse_watch_body(data : @bridge.V) -> Json {
  let text = if data.is_string() {
    data
  } else {
    @bridge.resolve(@bridge.checked_call(data, "text", []))
  }
  mooncode_parse_snapshot(@bridge.text(text))
}

///|
// One previous full snapshot for the current watch. A heartbeat contains
// no turns. Replacing the watch detaches the old request's history.
priv struct MoonCodeWatchHistory {
  generation : Int32
  session_id : String
  mut worker : @js.Value
  mut idle_timer : @js.Value
  mut busy : Bool
  mut detached : Bool
  mut disabled : Bool
  mut items : Array[Json]
  mut decoder : @mooncode_core.MoonCodeWatchDecoder
}

///|
fn MoonCodeWatchHistory::release(self : MoonCodeWatchHistory) -> Unit {
  if !@bridge.present(self.worker) &&
    !@bridge.present(self.idle_timer) &&
    self.items.is_empty() {
    return
  }
  if @bridge.present(self.idle_timer) {
    @bridge.invoke(@bridge.global("clearTimeout"), [self.idle_timer]) |> ignore
    self.idle_timer = @bridge.missing
  }
  if @bridge.present(self.worker) {
    @bridge.call(self.worker, "terminate", []) |> ignore
    self.worker = @bridge.missing
  }
  self.items = []
  self.decoder = @mooncode_core.MoonCodeWatchDecoder::new()
}

///|
fn MoonCodeWatchHistory::after_reply(
  self : MoonCodeWatchHistory,
  result : @mooncode_core.MoonCodeWatchResult,
) -> Unit {
  // The session owns the decoded result. A terminal reply or a transport
  // failure can release the worker before the quiet-watch timer elapses.
  match result {
    Snapshot(terminal=true, ..)
    | Heartbeat(terminal=true, ..)
    | Malformed(..)
    | Disconnected(..) => if !self.busy { self.release() }
    _ => ()
  }
}

///|
// Finish a conversion that already owns a reply. Its delta still needs
// the previous items until it has reconstructed the changed conversation.
fn detach_mooncode_history(cache : MoonCodeTranscriptCache) -> Unit {
  if cache.history is Some(history) {
    cache.history = None
    history.detached = true
    if !history.busy {
      history.release()
    }
  }
}

///|
fn mooncode_watch_history(
  cache : MoonCodeTranscriptCache,
  session_id : String,
  generation : Int32,
) -> MoonCodeWatchHistory {
  if cache.history is Some(history) &&
    history.session_id == session_id &&
    history.generation == generation {
    return history
  }
  detach_mooncode_history(cache)
  let history = {
    generation,
    session_id,
    worker: @bridge.missing,
    idle_timer: @bridge.missing,
    busy: false,
    detached: false,
    disabled: false,
    items: [],
    decoder: @mooncode_core.MoonCodeWatchDecoder::new(),
  }
  cache.history = Some(history)
  history
}

///|
// Only large watch responses pay for crossing the worker boundary. JSON
// parsing and comparison run there. Keep protocol validation on the same
// path as the synchronous fallback, including duplicate and rollback checks.
async fn MoonCodeWatchHistory::convert(
  self : MoonCodeWatchHistory,
  data : @bridge.V,
) -> Json {
  if !@bridge.present(self.worker) {
    self.worker = @bridge.checked_construct(@bridge.global("Worker"), [
      @bridge.value("/mooncode-watch-worker.js"),
    ])
  }
  let worker = self.worker
  let response = @bridge.checked_construct(@bridge.global("Promise"), [
    @bridge.value((resolve : @bridge.V, reject : @bridge.V) => {
      worker.set_with_string("onmessage", (event : @bridge.V) => {
        @bridge.invoke(resolve, [@bridge.get(event, "data")])
      })
      worker.set_with_string("onerror", reject)
      worker.set_with_string("onmessageerror", reject)
      @bridge.call(worker, "postMessage", [data])
    }),
  ])
  defer {
    worker.set_with_string("onmessage", @bridge.null_value)
    worker.set_with_string("onerror", @bridge.null_value)
    worker.set_with_string("onmessageerror", @bridge.null_value)
  }
  let root = @async.with_timeout(1500, () => @bridge.resolve(response))
  let body = mooncode_convert_snapshot(root, self.items)
  if body
    is {
      "snapshot": { "mooncode_conversation": { "turns": Array(turns), .. }, .. },
      ..
    } {
    self.items = turns
  }
  body
}

///|
async fn mooncode_watch_body(
  history : MoonCodeWatchHistory,
  data : @bridge.V,
) -> Json {
  if !large_watch_body(data) ||
    history.detached ||
    history.disabled ||
    history.busy ||
    !@bridge.present(@bridge.global("Worker")) {
    return parse_watch_body(data)
  }
  history.busy = true
  defer {
    history.busy = false
    if history.detached {
      history.release()
    }
  }
  if @bridge.present(history.idle_timer) {
    @bridge.invoke(@bridge.global("clearTimeout"), [history.idle_timer])
    |> ignore
  }
  let body = history.convert(data) catch {
    _ => {
      history.release()
      history.disabled = true
      return parse_watch_body(data)
    }
  }
  // A stopped or quiet watch should not hold a large trace indefinitely.
  history.idle_timer = @bridge.invoke(@bridge.global("setTimeout"), [
    @bridge.value(() => history.release()),
    @bridge.value(30000),
  ])
  body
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
  let history = mooncode_watch_history(
    model.mooncode_transcript_cache,
    session_id,
    generation,
  )
  let sequence = cursor.sequence()
  let url = @desk.mooncode_session_watch_url(session_id, revision, sequence)
  @rabbita.perform(
    fn(result : @mooncode_core.MoonCodeWatchResult) {
      history.after_reply(result)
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
      let data = @bridge.get(envelope, "body")
      let body = mooncode_watch_body(history, data) catch {
        error =>
          return Malformed(cursor~, reason="invalid watch response: \{error}")
      }
      // Yield between the browser JSON conversion and protocol validation
      // for large snapshots. The next watch still waits for this result.
      let large = large_watch_body(data)
      if large {
        @async.sleep(0)
      }
      @mooncode_core.decode_mooncode_watch_result(
        body,
        current=cursor,
        expected_session_id=session_id,
        decoder?=if large && !history.items.is_empty() {
          Some(history.decoder)
        } else {
          None
        },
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
fn stop_mooncode_watch_cmd(cache : MoonCodeTranscriptCache) -> @rabbita.Cmd {
  detach_mooncode_history(cache)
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
