///|
test "probe inputs survive a structured transport round trip" {
  let sample = "O'Neill \"quoted\" \nβ 世界 🚀"
  let packet = probe(4, [value(sample), value(false)])
  let body = call(global("JSON"), "stringify", [packet])
  let decoded = call(global("JSON"), "parse", [body])
  assert_eq(number(get(decoded, "index")), 4.0)
  let args = entries(get(decoded, "arguments"))
  assert_eq(text(args[0]), sample)
  assert_false(truth(args[1]))
}

///|
test "DevTools diagnostics preserve empty values and console coordinates" {
  let messages = list([])
  let api = object([("pageProblems", messages)])
  let session : CdpSession = {
    socket: missing,
    next_id: 1,
    pending: Map([]),
    listeners: Map([]),
    api,
  }
  let params = object([
    ("type", value("error")),
    (
      "args",
      list([
        object([("value", value(false))]),
        object([("value", value(0))]),
        object([("description", value("failed"))]),
      ]),
    ),
    (
      "stackTrace",
      object([
        (
          "callFrames",
          list([object([("lineNumber", value(7)), ("columnNumber", value(11))])]),
        ),
      ]),
    ),
  ])
  session.record(
    object([("method", value("Runtime.consoleAPICalled")), ("params", params)]),
  )
  let items = entries(messages)
  assert_eq(items.length(), 1)
  assert_eq(text(get(items[0], "text")), "false 0 failed")
  assert_eq(number(get(items[0], "line")), 7.0)
  assert_eq(number(get(items[0], "column")), 11.0)
}

///|
/// Opt in with the port of a disposable headless Chrome instance. This test
/// creates its own blank target. It never opens a workspace or contacts a model.
async test "compiled browser probes on an inert document" {
  let port = get(get(global("process"), "env"), "MOONDESK_FIXTURE_CDP_PORT")
  if !present(port) {
    return
  }
  let n = number(port).to_int()
  guard text(port) == n.to_string() && n > 0 && n <= 65535 else {
    fail("Expected a local Chrome debugging port")
  }
  let page = create_page_session(value(n))
  defer @async.protect_from_cancel(() => {
    ignore(wait(() => call(page, "close", [])))
  })
  let session = get(page, "session")
  ignore(enable_page_problem_capture(session))
  let tree = wait(() => call(session, "send", [value("Page.getFrameTree")]))
  let frame = get(get(get(tree, "frameTree"), "frame"), "id")
  let document =
    #|<!doctype html><main><button data-testid="apply">Apply</button>
    #|<input data-testid="name" aria-label="Name" placeholder="Display name">
    #|<details data-testid="extra"><summary>More</summary>Details</details></main>
  let options = object([("frameId", frame), ("html", value(document))])
  ignore(
    wait(() => {
      call(session, "send", [value("Page.setDocumentContent"), options])
    }),
  )
  ignore(
    set_input_by_placeholder(
      session,
      value("Display name"),
      value("O'Neill \"β\""),
    ),
  )
  ignore(set_input_by_test_id(session, value("name"), value("Updated value")))
  ignore(pointer_click_test_id(session, value("apply")))
  let focus = wait(() => call(session, "evaluate", [probe(5, [])]))
  assert_eq(text(get(focus, "testid")), "apply")
  ignore(open_details_test_id(session, value("extra")))
  ignore(close_details_test_id(session, value("extra")))
  let button = accessibility_node_for_selector(session, value("button"))
  assert_eq(text(get(button, "role")), "button")
  assert_eq(text(get(button, "name")), "Apply")
  let subtree = screen_reader_ax_subtree_for_selector(session, value("button"))
  let nodes = screen_reader_dom_evidence_for_ax_nodes(
    session,
    list([get(subtree, "root")]),
  )
  let dom = get(entries(nodes)[0], "dom")
  assert_eq(text(get(dom, "testid")), "apply")
  ignore(set_text_only_scale(session, value(2)))
  ignore(restore_text_only_scale(session))
  ignore(
    call(session, "assertNoPageProblems", [value("Synthetic Desk document")]),
  )
}
