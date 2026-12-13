///|
fn assert_(condition : V, message : V) -> V {
  if !truth(condition) {
    return throw_error(construct(global("Error"), [message]))
  }
  missing
}

///|
fn sleep(ms : V) -> V {
  construct(global("Promise"), [
    value((resolve_ : V) => invoke(global("setTimeout"), [resolve_, ms])),
  ])
}

///|
async fn set_text_only_scale(session : V, argument_1 : V) -> V {
  let factor = defaulted(argument_1, () => value(2.0))
  ignore(
    assert_(
      value(number(factor) > number(value(0.0))),
      value("text-only scale factor must be positive"),
    ),
  )
  wait(() => call(session, "evaluate", [probe(0, [factor, factor, factor])]))
}

///|
async fn restore_text_only_scale(session : V) -> V {
  wait(() => call(session, "evaluate", [probe(1, [])]))
}

///|
async fn text_only_scale_coverage(session : V) -> V {
  wait(() => call(session, "evaluate", [probe(2, [])]))
}

///|
async fn collect_text_only_geometry(
  session : V,
  expected_width : V,
  expected_height : V,
) -> V {
  wait(() => {
    call(session, "evaluate", [probe(3, [expected_width, expected_height])])
  })
}

///|
fn remote_object_text(value_ : V) -> V {
  if !truth(value_) || !equal(value(kind(value_)), value("object")) {
    return value("")
  }
  if present(get(value_, "unserializableValue")) {
    return invoke(global("String"), [get(value_, "unserializableValue")])
  }
  if present(get(value_, "value")) {
    return if equal(value(kind(get(value_, "value"))), value("string")) {
      get(value_, "value")
    } else {
      call(global("JSON"), "stringify", [get(value_, "value")])
    }
  }
  alternative(
    alternative(
      alternative(get(value_, "description"), () => get(value_, "className")),
      () => get(value_, "type"),
    ),
    () => value(""),
  )
}

///|
async fn connect(cdp_port : V) -> V {
  let targets = wait(() => {
    call(
      invoke(global("fetch"), [
        value("http://127.0.0.1:" + text(cdp_port) + "/json/list"),
      ]),
      "then",
      [value((r : V) => call(r, "json", []))],
    )
  })

  let target = or_else(
    call(targets, "find", [
      value((item : V) => value(equal(get(item, "type"), value("page")))),
    ]),
    () => get(targets, text(value(0.0))),
  )

  ignore(
    assert_(
      get(target, "webSocketDebuggerUrl"),
      value("No Chrome page target available"),
    ),
  )
  let ws = construct(global("WebSocket"), [get(target, "webSocketDebuggerUrl")])

  ignore(
    wait(() => {
      construct(global("Promise"), [
        value((resolve_ : V, reject : V) => {
          ignore(
            call(ws, "addEventListener", [
              value("open"),
              resolve_,
              object([("once", value(true))]),
            ]),
          )
          ignore(
            call(ws, "addEventListener", [
              value("error"),
              reject,
              object([("once", value(true))]),
            ]),
          )
          missing
        }),
      ])
    }),
  )
  session_new(ws, text(get(target, "url")) == "about:blank")
}

///|
async fn create_page_session(cdp_port : V) -> V {
  let target = wait(() => {
    call(
      invoke(global("fetch"), [
        value("http://127.0.0.1:" + text(cdp_port) + "/json/new?about:blank"),
        object([("method", value("PUT"))]),
      ]),
      "then",
      [value((response : V) => call(response, "json", []))],
    )
  })

  ignore(
    assert_(get(target, "id"), value("Chrome did not create a page target")),
  )
  ignore(
    assert_(
      get(target, "webSocketDebuggerUrl"),
      value("New Chrome page target has no debugger URL"),
    ),
  )
  let ws = construct(global("WebSocket"), [get(target, "webSocketDebuggerUrl")])

  ignore(
    wait(() => {
      construct(global("Promise"), [
        value((resolve_ : V, reject : V) => {
          ignore(
            call(ws, "addEventListener", [
              value("open"),
              resolve_,
              object([("once", value(true))]),
            ]),
          )
          ignore(
            call(ws, "addEventListener", [
              value("error"),
              reject,
              object([("once", value(true))]),
            ]),
          )
          missing
        }),
      ])
    }),
  )
  object([
    ("session", session_new(ws, true)),
    (
      "close",
      value(() => {
        promise(() => {
          ignore(call(ws, "close", []))
          ignore(
            wait(() => {
              invoke(global("fetch"), [
                value(
                  "http://127.0.0.1:" +
                  text(cdp_port) +
                  "/json/close/" +
                  text(get(target, "id")),
                ),
              ])
            }),
          )
          missing
        })
      }),
    ),
  ])
}

///|
async fn enable_page_problem_capture(session : V) -> V {
  ignore(wait(() => call(session, "send", [value("Runtime.enable")])))
  ignore(wait(() => call(session, "send", [value("Log.enable")])))
  ignore(wait(() => call(session, "send", [value("DOM.enable")])))
  ignore(wait(() => call(session, "send", [value("Accessibility.enable")])))
  ignore(call(session, "clearPageProblems", []))
  missing
}

///|
fn accessibility_value(value_ : V) -> V {
  if !truth(value_) || !equal(value(kind(value_)), value("object")) {
    return or_else(value_, () => null_value)
  }
  or_else(or_else(get(value_, "value"), () => get(value_, "description")), () =>
    null_value)
}

///|
async fn accessibility_node_for_selector(session : V, selector : V) -> V {
  let evaluated = wait(() => {
    call(session, "send", [
      value("Runtime.evaluate"),
      object([
        ("expression", probe(4, [selector])),
        ("returnByValue", value(false)),
      ]),
    ])
  })

  let object_id = get(get(evaluated, "result"), "objectId")

  ignore(
    assert_(
      object_id,
      value("Accessibility selector is missing: " + text(selector)),
    ),
  )
  defer @async.protect_from_cancel(() => release_handle(session, object_id))
  let described = wait(() => {
    call(session, "send", [
      value("DOM.describeNode"),
      object([("objectId", object_id)]),
    ])
  })

  let backend_node_id = get(get(described, "node"), "backendNodeId")

  ignore(
    assert_(
      backend_node_id,
      value("Accessibility selector has no backend node: " + text(selector)),
    ),
  )
  let tree = wait(() => {
    call(session, "send", [
      value("Accessibility.getPartialAXTree"),
      object([
        ("backendNodeId", backend_node_id),
        ("fetchRelatives", value(false)),
      ]),
    ])
  })

  let node = or_else(
    method_if(get(tree, "nodes"), "find", [
      value((item : V) => {
        and_then(value(equal(get(item, "backendDOMNodeId"), backend_node_id)), () => {
          value(!truth(get(item, "ignored")))
        })
      }),
    ]),
    () => {
      method_if(get(tree, "nodes"), "find", [
        value((item : V) => value(!truth(get(item, "ignored")))),
      ])
    },
  )

  ignore(
    assert_(
      node,
      value(
        "Accessibility tree omitted " +
        text(selector) +
        ": " +
        text(call(global("JSON"), "stringify", [get(tree, "nodes")])),
      ),
    ),
  )
  object([
    ("selector", selector),
    ("backendNodeId", backend_node_id),
    ("role", accessibility_value(get(node, "role"))),
    ("name", accessibility_value(get(node, "name"))),
    ("description", accessibility_value(get(node, "description"))),
    (
      "properties",
      call(global("Object"), "fromEntries", [
        call(or_else(get(node, "properties"), () => list([])), "map", [
          value((property : V) => {
            list([
              get(property, "name"),
              accessibility_value(get(property, "value")),
            ])
          }),
        ]),
      ]),
    ),
  ])
}

///|
async fn wait_for(session : V, expression : V, label : V, argument_3 : V) -> V {
  let timeout_ms = defaulted(argument_3, () => value(12000.0))
  let deadline = add(call(global("Date"), "now", []), timeout_ms)

  let mut last_value = missing

  while number(call(global("Date"), "now", [])) < number(deadline) {
    last_value = wait(() => call(session, "evaluate", [expression]))
    if truth(last_value) {
      return last_value
    }
    ignore(wait(() => sleep(value(100.0))))
  }
  invalid(
    construct(global("Error"), [
      value(
        "Timed out waiting for " +
        text(label) +
        "; last value: " +
        text(call(global("JSON"), "stringify", [last_value])),
      ),
    ]),
  )
}

///|
async fn wait_for_state_pass(
  session : V,
  expression : V,
  label : V,
  argument_3 : V,
) -> V {
  let timeout_ms = defaulted(argument_3, () => value(12000.0))
  let deadline = add(call(global("Date"), "now", []), timeout_ms)

  let mut last_value = missing

  while number(call(global("Date"), "now", [])) < number(deadline) {
    last_value = wait(() => call(session, "evaluate", [expression]))
    if equal(last_value, value(true)) ||
      equal(get(last_value, "pass"), value(true)) {
      return last_value
    }
    ignore(wait(() => sleep(value(100.0))))
  }
  invalid(
    construct(global("Error"), [
      value(
        "Timed out waiting for " +
        text(label) +
        "; last value: " +
        text(call(global("JSON"), "stringify", [last_value])),
      ),
    ]),
  )
}

///|
fn moon_code_terminal_decision(state : V) -> V {
  if equal(state, value(true)) || equal(get(state, "pass"), value(true)) {
    return value("complete")
  }
  let statuses = alternative(
    method_if(get(state, "summaries"), "flatMap", [
      value((summary : V) => {
        alternative(get(summary, "statuses"), () => list([]))
      }),
    ]),
    () => list([]),
  )

  if truth(
      call(statuses, "some", [
        value((status : V) => {
          call(
            list([
              value("failed"),
              value("aborted"),
              value("cancelled"),
              value("canceled"),
            ]),
            "includes",
            [status],
          )
        }),
      ]),
    ) {
    return value("terminal-failure")
  }
  let raw = alternative(
    method_if(
      method_if(get(state, "summaries"), "map", [
        value((summary : V) => alternative(get(summary, "raw"), () => value(""))),
      ]),
      "join",
      [value("\n")],
    ),
    () => value(""),
  )
  if truth(
      call(statuses, "some", [
        value((status : V) => value(equal(status, value("paused")))),
      ]),
    ) &&
    truth(call(raw, "includes", [value("planner-transport-interrupted")])) {
    value("resume-transport")
  } else {
    value("wait")
  }
}

///|
fn nested_moon_code_session(state : V) -> V {
  let paused = alternative(
    method_if(get(state, "summaries"), "filter", [
      value((summary : V) => {
        and_then(
          method_if(get(summary, "statuses"), "includes", [value("paused")]),
          () => {
            call(
              alternative(get(summary, "raw"), () => value("")),
              "includes",
              [value("planner-transport-interrupted")],
            )
          },
        )
      }),
    ]),
    () => list([]),
  )

  ignore(
    assert_(
      value(equal(get(paused, "length"), value(1.0))),
      value(
        "Expected one paused transport session: " +
        text(call(global("JSON"), "stringify", [state])),
      ),
    ),
  )
  ignore(
    assert_(
      get(get(paused, text(value(0.0))), "id"),
      value(
        "Paused transport session has no id: " +
        text(call(global("JSON"), "stringify", [get(paused, text(value(0.0)))])),
      ),
    ),
  )
  get(paused, text(value(0.0)))
}

///|
fn read_moon_claw_daemon_endpoint(root : V) -> V {
  let daemon_path = call(path, "join", [
    root,
    value(".moonsuite"),
    value("products"),
    value("moonclaw"),
    value("daemon.json"),
  ])

  let daemon = call(global("JSON"), "parse", [
    call(fs, "readFileSync", [daemon_path, value("utf8")]),
  ])

  ignore(
    assert_(
      and_then(call(global("Number"), "isInteger", [get(daemon, "port")]), () => {
        value(number(get(daemon, "port")) > number(value(0.0)))
      }),
      value("Invalid MoonClaw daemon endpoint: " + text(daemon_path)),
    ),
  )
  value("http://localhost:" + text(get(daemon, "port")))
}

///|
async fn resume_moon_code_transport_pause(state : V) -> V {
  let paused = nested_moon_code_session(state)

  let daemon_endpoint = read_moon_claw_daemon_endpoint(fixture_root)

  let listing_response = wait(() => {
    invoke(global("fetch"), [
      value(
        text(daemon_endpoint) +
        "/v1/code/sessions?book_root=" +
        text(invoke(global("encodeURIComponent"), [fixture_root])) +
        "&format=listing",
      ),
    ])
  })

  ignore(
    assert_(
      get(listing_response, "ok"),
      value(
        "MoonClaw session listing failed: " +
        text(get(listing_response, "status")),
      ),
    ),
  )
  let listing = wait(() => call(listing_response, "json", []))

  let records = if truth(call(global("Array"), "isArray", [listing])) {
    listing
  } else {
    get(listing, "sessions")
  }

  ignore(
    assert_(
      call(global("Array"), "isArray", [records]),
      value(
        "Invalid MoonClaw session listing: " +
        text(call(global("JSON"), "stringify", [listing])),
      ),
    ),
  )
  let matches = call(records, "filter", [
    value((record : V) => {
      value(equal(get(record, "session_id"), get(paused, "id")))
    }),
  ])

  ignore(
    assert_(
      value(equal(get(matches, "length"), value(1.0))),
      value(
        "Paused MoonCode session was not uniquely listed: " +
        text(get(paused, "id")),
      ),
    ),
  )
  let book_root = get(get(matches, text(value(0.0))), "book_root")

  ignore(
    assert_(
      and_then(value(equal(value(kind(book_root)), value("string"))), () => {
        value(!equal(book_root, value("")))
      }),
      value(
        "Paused MoonCode session has no bound book_root: " +
        text(get(paused, "id")),
      ),
    ),
  )
  let response = wait(() => {
    invoke(global("fetch"), [
      value(
        text(daemon_endpoint) +
        "/v1/code/sessions/" +
        text(invoke(global("encodeURIComponent"), [get(paused, "id")])) +
        "/runtime-turn?book_root=" +
        text(invoke(global("encodeURIComponent"), [book_root])),
      ),
      object([
        ("method", value("POST")),
        ("headers", object([("Content-Type", value("application/json"))])),
        ("body", value("{}")),
      ]),
    ])
  })

  ignore(
    assert_(
      get(response, "ok"),
      value(
        "MoonCode runtime resume failed: " +
        text(get(response, "status")) +
        " " +
        text(wait(() => call(response, "text", []))),
      ),
    ),
  )
  missing
}

///|
async fn wait_for_moon_code_terminal(
  session : V,
  expression : V,
  label : V,
  argument_3 : V,
) -> V {
  let timeout_ms = defaulted(argument_3, () => value(180000.0))
  let deadline = add(call(global("Date"), "now", []), timeout_ms)

  let mut last_state = null_value

  while number(call(global("Date"), "now", [])) < number(deadline) {
    let state = wait(() => call(session, "evaluate", [expression]))

    last_state = state
    let decision = moon_code_terminal_decision(state)

    if equal(decision, value("complete")) {
      return state
    }
    if equal(decision, value("terminal-failure")) {
      return invalid(
        construct(global("Error"), [
          value(
            text(label) +
            " reached terminal failure: " +
            text(call(global("JSON"), "stringify", [state])),
          ),
        ]),
      )
    }
    if equal(decision, value("resume-transport")) {
      ignore(resume_moon_code_transport_pause(state))
    }
    ignore(wait(() => sleep(value(250.0))))
  }
  invalid(
    construct(global("Error"), [
      value(
        text(label) +
        " did not reach a terminal state within " +
        text(timeout_ms) +
        "ms: " +
        text(call(global("JSON"), "stringify", [last_state])),
      ),
    ]),
  )
}

///|
async fn wait_for_file(file_path : V, label : V, argument_2 : V) -> V {
  let timeout_ms = defaulted(argument_2, () => value(12000.0))
  let deadline = add(call(global("Date"), "now", []), timeout_ms)

  while number(call(global("Date"), "now", [])) < number(deadline) {
    if truth(call(fs, "existsSync", [file_path])) {
      return missing
    }
    ignore(wait(() => sleep(value(100.0))))
  }
  invalid(
    construct(global("Error"), [
      value("Timed out waiting for " + text(label) + ": " + text(file_path)),
    ]),
  )
}

///|
async fn wait_for_missing_file(file_path : V, label : V, argument_2 : V) -> V {
  let timeout_ms = defaulted(argument_2, () => value(12000.0))
  let deadline = add(call(global("Date"), "now", []), timeout_ms)

  while number(call(global("Date"), "now", [])) < number(deadline) {
    if !truth(call(fs, "existsSync", [file_path])) {
      return missing
    }
    ignore(wait(() => sleep(value(100.0))))
  }
  invalid(
    construct(global("Error"), [
      value(
        "Timed out waiting for " +
        text(label) +
        " to disappear: " +
        text(file_path),
      ),
    ]),
  )
}

///|
async fn set_viewport(
  session : V,
  width : V,
  height : V,
  argument_3 : V,
  argument_4 : V,
) -> V {
  let mobile = defaulted(argument_3, () => {
    value(number(width) <= number(value(760.0)))
  })
  let reset_device_metrics = defaulted(argument_4, () => value(false))
  if truth(reset_device_metrics) {
    ignore(
      wait(() => {
        call(session, "send", [value("Emulation.clearDeviceMetricsOverride")])
      }),
    )
  }
  ignore(
    wait(() => {
      call(session, "send", [
        value("Emulation.setDeviceMetricsOverride"),
        object([
          ("width", width),
          ("height", height),
          ("deviceScaleFactor", value(1.0)),
          ("mobile", mobile),
        ]),
      ])
    }),
  )
  missing
}
