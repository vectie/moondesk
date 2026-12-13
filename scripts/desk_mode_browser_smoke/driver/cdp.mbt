///|
/// The driver can select one of the compiled browser probes and pass values.
/// Neither fixture text nor UI strings are concatenated into code.
fn probe(index : Int32, args : FixedArray[V]) -> V {
  object([("index", value(index)), ("arguments", list(args))])
}

///|
struct PendingResponse {
  resolve : V
  reject : V
}

///|
struct CdpSession {
  socket : V
  mut next_id : Int32
  pending : Map[Int32, PendingResponse]
  listeners : Map[String, Array[V]]
  api : V
}

///|
fn CdpSession::record(self : CdpSession, message : V) -> Unit {
  let params = get(message, "params")
  let record = match text(get(message, "method")) {
    "Runtime.exceptionThrown" => {
      let details = get(params, "exceptionDetails")
      let description = get(get(details, "exception"), "description")
      let error = alternative(get(details, "text"), () => {
        alternative(description, () => value("runtime exception"))
      })
      ("exception", error, details)
    }
    "Runtime.consoleAPICalled" => {
      let kind = text(get(params, "type"))
      if kind != "error" && kind != "assert" {
        return
      }
      let args = or_else(get(params, "args"), () => list([]))
      let body = entries(args)
        .map(arg => text(remote_object_text(arg)))
        .join(" ")
      (
        "console." + kind,
        value(body),
        get(get(get(params, "stackTrace"), "callFrames"), "0"),
      )
    }
    "Log.entryAdded" => {
      let entry = get(params, "entry")
      if text(get(entry, "level")) != "error" {
        return
      }
      ("log.error", alternative(get(entry, "text"), () => value("")), entry)
    }
    _ => return
  }
  let (kind, body, detail) = record
  let issue = object([
    ("kind", value(kind)),
    ("text", body),
    ("url", alternative(get(detail, "url"), () => value(""))),
    ("line", or_else(get(detail, "lineNumber"), () => value(0))),
    (
      "column",
      if kind == "log.error" {
        value(0)
      } else {
        or_else(get(detail, "columnNumber"), () => value(0))
      },
    ),
  ])
  ignore(call(get(self.api, "pageProblems"), "push", [issue]))
}

///|
fn CdpSession::receive(self : CdpSession, message : V) -> Unit {
  let id = get(message, "id")
  if present(id) && self.pending.get(number(id).to_int()) is Some(response) {
    self.pending.remove(number(id).to_int())
    if truth(get(message, "error")) {
      let detail = call(global("JSON"), "stringify", [get(message, "error")])
      ignore(invoke(response.reject, [construct(global("Error"), [detail])]))
    } else {
      ignore(
        invoke(response.resolve, [
          or_else(get(message, "result"), () => object([])),
        ]),
      )
    }
  } else {
    let method_name = text(get(message, "method"))
    if self.listeners.get(method_name) is Some(callbacks) {
      for callback in callbacks.copy() {
        ignore(
          invoke(callback, [or_else(get(message, "params"), () => object([]))]),
        )
      }
    }
    self.record(message)
  }
}

///|
fn CdpSession::send(self : CdpSession, command : String, params : V) -> V {
  let id = self.next_id
  self.next_id += 1
  let packet = object([
    ("id", value(id)),
    ("method", value(command)),
    ("params", params),
  ])
  let payload = call(global("JSON"), "stringify", [packet])
  let submit = (resolve : V, reject : V) => {
    self.pending[id] = { resolve, reject, }
    ignore(call(self.socket, "send", [payload]))
  }
  construct(global("Promise"), [value(submit)])
}

///|
async fn CdpSession::inspect(
  self : CdpSession,
  packet : V,
  by_value : Bool,
  target : V,
) -> V {
  let root = wait(() => {
    self.send(
      "Runtime.evaluate",
      object([
        ("expression", value("globalThis")),
        ("returnByValue", value(false)),
      ]),
    )
  })
  let object_id = get(get(root, "result"), "objectId")
  guard present(object_id) else { fail("Browser context unavailable") }
  defer @async.protect_from_cancel(() => release_handle(self.api, object_id))
  let target_arg = if present(target) {
    object([("objectId", target)])
  } else {
    object([("value", null_value)])
  }
  let options = object([
    ("functionDeclaration", value(page_entry)),
    ("objectId", object_id),
    ("arguments", list([object([("value", packet)]), target_arg])),
    ("awaitPromise", value(true)),
    ("returnByValue", value(by_value)),
  ])
  let result = wait(() => self.send("Runtime.callFunctionOn", options))
  if truth(get(result, "exceptionDetails")) {
    let detail = get(result, "exceptionDetails")
    let message = alternative(get(get(detail, "exception"), "description"), () => {
      get(detail, "text")
    })
    fail(
      "Browser probe " +
      text(get(packet, "index")) +
      " failed: " +
      text(message),
    )
  }
  result
}

///|
async fn session_new(ws : V, initial_blank : Bool) -> V {
  let api = object([("pageProblems", list([]))])
  let session : CdpSession = {
    socket: ws,
    next_id: 1,
    pending: Map([]),
    listeners: Map([]),
    api,
  }
  let receive = (event : V) => {
    session.receive(call(global("JSON"), "parse", [get(event, "data")]))
  }
  ignore(call(ws, "addEventListener", [value("message"), value(receive)]))
  ignore(
    put(
      api,
      "clearPageProblems",
      value(() => put(api, "pageProblems", list([]))),
    ),
  )
  ignore(
    put(
      api,
      "assertNoPageProblems",
      value((label : V) => {
        let errors = get(api, "pageProblems")
        if number(get(errors, "length")) > 0 {
          let details = text(call(global("JSON"), "stringify", [errors]))
          ignore(
            throw_error(
              construct(global("Error"), [
                value(
                  text(label) + " browser console/runtime errors: " + details,
                ),
              ]),
            ),
          )
        }
      }),
    ),
  )
  ignore(
    put(
      api,
      "on",
      value((key : V, listener : V) => {
        let method_name = text(key)
        let callbacks = session.listeners.get(method_name).unwrap_or([])
        if !callbacks.iter().any(existing => equal(existing, listener)) {
          callbacks.push(listener)
        }
        session.listeners[method_name] = callbacks
      }),
    ),
  )
  ignore(
    put(
      api,
      "off",
      value((key : V, listener : V) => {
        let method_name = text(key)
        if session.listeners.get(method_name) is Some(callbacks) {
          session.listeners[method_name] = callbacks.filter(existing => {
            !equal(existing, listener)
          })
        }
      }),
    ),
  )
  let send = (method_name : V, options : V) => {
    let params = defaulted(options, () => object([]))
    match text(method_name) {
      "Runtime.evaluate" =>
        promise(() => session.inspect(get(params, "expression"), false, missing))
      "Runtime.callFunctionOn" =>
        promise(() => {
          session.inspect(
            get(params, "functionDeclaration"),
            true,
            get(params, "objectId"),
          )
        })
      command => session.send(command, params)
    }
  }
  ignore(put(api, "send", value(send)))
  ignore(
    put(
      api,
      "evaluate",
      value((packet : V) => {
        promise(() => {
          let result = session.inspect(packet, true, missing)
          get(get(result, "result"), "value")
        })
      }),
    ),
  )
  ignore(put(api, "close", value(() => call(ws, "close", []))))
  ignore(
    wait(() => {
      session.send(
        "Page.addScriptToEvaluateOnNewDocument",
        object([
          ("source", value(page_program)),
          // A reconnect before the restart scenario reloads a target that
          // already has the compiler runtime. Avoid redeclaring its globals.
          ("runImmediately", value(initial_blank)),
        ]),
      )
    }),
  )
  api
}

///|
/// A navigation may already have discarded the old execution context.
async fn release_handle(session : V, object_id : V) -> Unit {
  try {
    let params = object([("objectId", object_id)])
    ignore(
      wait(() => call(session, "send", [value("Runtime.releaseObject"), params])),
    )
  } catch {
    _ => ()
  }
}
