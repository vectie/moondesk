///|
async fn pause_next_request(session : V, url_pattern : V) -> V {
  let mut request = missing
  let mut accept = missing
  let mut cancel = missing
  let setup = (resolve : V, reject : V) => {
    accept = resolve
    cancel = reject
  }
  let paused = construct(global("Promise"), [value(setup)])
  let listener = value((params : V) => {
    if !present(request) &&
      truth(
        method_if(get(get(params, "request"), "url"), "includes", [url_pattern]),
      ) {
      request = params
      ignore(invoke(accept, [params]))
    }
  })
  let key = value("Fetch.requestPaused")
  ignore(call(session, "on", [key, listener]))
  fn unsubscribe() -> Unit {
    ignore(call(session, "off", [key, listener]))
  }
  async fn disable() -> V {
    unsubscribe()
    wait(() => call(session, "send", [value("Fetch.disable")]))
  }
  let filter = object([
    ("urlPattern", value("*" + text(url_pattern) + "*")),
    ("requestStage", value("Request")),
  ])
  let patterns = object([("patterns", list([filter]))])
  errdefer unsubscribe()
  ignore(wait(() => call(session, "send", [value("Fetch.enable"), patterns]))) catch {
    e => {
      ignore(invoke(cancel, [error_value(e)]))
      return invalid(error_value(e))
    }
  }
  async fn wait_paused(timeout : V) -> V {
    let mut timer = missing
    defer ignore(invoke(global("clearTimeout"), [timer]))
    let register = (_ : V, reject : V) => {
      let reject_late = () => {
        invoke(reject, [
          construct(global("Error"), [
            value(
              "Timed out waiting for an intercepted " +
              text(url_pattern) +
              " request",
            ),
          ]),
        ])
      }
      timer = invoke(global("setTimeout"), [
        value(reject_late),
        defaulted(timeout, () => value(15000)),
      ])
    }
    let alarm = construct(global("Promise"), [value(register)])
    errdefer @async.protect_from_cancel(() => ignore(disable()))
    wait(() => call(global("Promise"), "race", [list([paused, alarm])]))
  }
  let fail_request = (reason : V) => {
    promise(() => {
      let params = if present(request) { request } else { wait_paused(missing) }
      let detail = object([
        ("requestId", get(params, "requestId")),
        ("errorReason", defaulted(reason, () => value("Failed"))),
      ])
      ignore(
        wait(() => call(session, "send", [value("Fetch.failRequest"), detail])),
      )
      ignore(disable())
      or_else(get(get(params, "request"), "url"), () => value(""))
    })
  }
  object([
    ("paused", paused),
    ("wait", value((timeout : V) => promise(() => wait_paused(timeout)))),
    ("fail", value(fail_request)),
    ("cancel", value(() => promise(disable))),
  ])
}
