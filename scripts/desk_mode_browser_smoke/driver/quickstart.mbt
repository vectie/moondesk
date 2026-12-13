///|
fn quickstart_inbox_path() -> V {
  let inbox_root = call(path, "join", [
    fixture_root,
    value("books/quickstart-book/inbox"),
  ])

  if !truth(call(fs, "existsSync", [inbox_root])) {
    return value("")
  }
  let matches = call(
    call(call(fs, "readdirSync", [inbox_root]), "filter", [
      value((name : V) => {
        and_then(
          call(name, "startsWith", [value("note-durable-quickstart-note-")]),
          () => call(name, "endsWith", [value(".md")]),
        )
      }),
    ]),
    "sort",
    [],
  )

  ignore(
    assert_(
      value(equal(get(matches, "length"), value(1.0))),
      value(
        "Expected one durable quickstart note, found " +
        text(call(global("JSON"), "stringify", [matches])),
      ),
    ),
  )
  value("inbox/" + text(get(matches, text(value(0.0)))))
}

///|
async fn wait_for_quickstart_inbox_path(argument_0 : V) -> V {
  let timeout_ms = defaulted(argument_0, () => value(12000.0))
  let deadline = add(call(global("Date"), "now", []), timeout_ms)

  while number(call(global("Date"), "now", [])) < number(deadline) {
    let inbox_root = call(path, "join", [
      fixture_root,
      value("books/quickstart-book/inbox"),
    ])

    if truth(call(fs, "existsSync", [inbox_root])) {
      let matches = call(call(fs, "readdirSync", [inbox_root]), "filter", [
        value((name : V) => {
          and_then(
            call(name, "startsWith", [value("note-durable-quickstart-note-")]),
            () => call(name, "endsWith", [value(".md")]),
          )
        }),
      ])

      if equal(get(matches, "length"), value(1.0)) {
        return value("inbox/" + text(get(matches, text(value(0.0)))))
      }
    }
    ignore(wait(() => sleep(value(100.0))))
  }
  invalid(
    construct(global("Error"), [
      value("Timed out waiting for durable quickstart Inbox note"),
    ]),
  )
}

///|
async fn run_quickstart_moon_code(session : V) -> V {
  let inbox_path = quickstart_inbox_path()

  let prompt = value("Read " + text(inbox_path))

  ignore(click_test_id(session, value("mode-code")))
  ignore(
    wait_for(session, probe(55, []), value("quickstart Code mode"), missing),
  )
  ignore(
    wait_for(session, probe(56, []), value("quickstart Code composer"), missing),
  )
  ignore(
    wait_for(
      session,
      probe(57, []),
      value("quickstart honest empty Code session listing"),
      missing,
    ),
  )
  ignore(set_input_by_test_id(session, value("mooncode-input"), prompt))
  ignore(
    wait_for(
      session,
      probe(51, [prompt]),
      value("quickstart Code prompt typed"),
      missing,
    ),
  )
  ignore(click_test_id(session, value("mooncode-send")))
  ignore(
    wait_for_state_pass(
      session,
      mooncode_backend_turns_state_expression(
        list([prompt]),
        missing,
        missing,
        missing,
      ),
      value("quickstart backend canonical turn"),
      value(12000.0),
    ),
  )
  ignore(
    wait_for_state_pass(
      session,
      mooncode_ui_session_ready_state_expression(list([prompt])),
      value("quickstart UI session acknowledgement"),
      value(12000.0),
    ),
  )
  ignore(
    wait_for(
      session,
      probe(58, []),
      value("quickstart ready Code session listing"),
      missing,
    ),
  )
  ignore(
    wait_for_state_pass(
      session,
      mooncode_transcript_state_expression(list([prompt]), value(false)),
      value("quickstart canonical conversation append"),
      value(12000.0),
    ),
  )
  let completed_state = wait_for_state_pass(
    session,
    mooncode_backend_turns_state_expression(
      list([prompt]),
      list([]),
      value(true),
      value(true),
    ),
    value("quickstart backend terminal native reply"),
    value(30000.0),
  )

  let completed_sessions = call(get(completed_state, "summaries"), "filter", [
    value((summary : V) => {
      and_then(
        and_then(
          and_then(
            value(equal(get(get(summary, "userTexts"), "length"), value(1.0))),
            () => {
              value(
                equal(get(get(summary, "userTexts"), text(value(0.0))), prompt),
              )
            },
          ),
          () => {
            value(
              equal(get(get(summary, "assistantTexts"), "length"), value(1.0)),
            )
          },
        ),
        () => {
          call(get(summary, "statuses"), "every", [
            value((status : V) => value(equal(status, value("done")))),
          ])
        },
      )
    }),
  ])

  ignore(
    assert_(
      value(equal(get(completed_sessions, "length"), value(1.0))),
      value(
        "Expected one completed quickstart Code session: " +
        text(call(global("JSON"), "stringify", [completed_state])),
      ),
    ),
  )
  let backend_reply = get(
    get(get(completed_sessions, text(value(0.0))), "assistantTexts"),
    text(value(0.0)),
  )

  ignore(
    assert_(
      value(!equal(call(backend_reply, "trim", []), value(""))),
      value("Quickstart Code completed with an empty assistant reply"),
    ),
  )
  let completed_transcript = wait_for_state_pass(
    session,
    mooncode_completed_transcript_state_expression(list([prompt])),
    value("quickstart UI terminal native reply"),
    value(16000.0),
  )

  let rendered_reply = get(
    get(completed_transcript, "assistantTexts"),
    text(value(0.0)),
  )

  ignore(
    wait_for_state_pass(
      session,
      mooncode_transcript_reply_state_expression(
        list([prompt]),
        list([rendered_reply]),
      ),
      value("quickstart canonical evidence-backed reply"),
      value(16000.0),
    ),
  )
  ignore(
    sample_moon_code_stable_transcript(
      session,
      list([prompt]),
      value("quickstart stable canonical conversation"),
      list([rendered_reply]),
      value(800.0),
    ),
  )
  ignore(
    call(fs, "writeFileSync", [
      call(path, "join", [
        fixture_root,
        value("quickstart-conversation-proof.json"),
      ]),
      value(
        text(
          call(global("JSON"), "stringify", [
            object([
              ("prompt", prompt),
              ("backendReply", backend_reply),
              ("renderedReply", rendered_reply),
            ]),
            null_value,
            value(2.0),
          ]),
        ) +
        "\n",
      ),
    ]),
  )
  missing
}

///|
async fn run_quickstart_before_restart() -> V {
  let session = connect(cdp_port)

  let keyboard_focus_trace = list([])

  let _ : Unit = {
    defer ignore(call(session, "close", []))
    ignore(wait(() => call(session, "send", [value("Page.enable")])))
    ignore(set_english_locale(session))
    ignore(enable_page_problem_capture(session))
    ignore(set_viewport(session, value(1440.0), value(900.0), missing, missing))
    ignore(
      wait(() => {
        call(session, "send", [
          value("Page.navigate"),
          object([("url", value(text(base_url) + "/?locale=en-US"))]),
        ])
      }),
    )
    ignore(
      wait_for(session, probe(59, []), value("quickstart empty Home"), missing),
    )
    ignore(
      wait_for(
        session,
        probe(60, []),
        value("quickstart empty library"),
        missing,
      ),
    )
    let initial_focus = active_keyboard_focus(session)

    ignore(
      assert_(
        value(equal(get(initial_focus, "tag"), value("body"))),
        value(
          "quickstart must begin from natural document focus: " +
          text(call(global("JSON"), "stringify", [initial_focus])),
        ),
      ),
    )
    ignore(
      call(keyboard_focus_trace, "push", [
        merge([
          object([("operation", value("initial"))]),
          object([("label", value("empty-library document focus"))]),
          initial_focus,
        ]),
      ]),
    )
    ignore(
      tab_to_test_id(
        session,
        value("desk-new-book-name"),
        keyboard_focus_trace,
        value("reach MoonBook name"),
        missing,
      ),
    )
    ignore(
      insert_text_at_keyboard_focus(
        session,
        value("desk-new-book-name"),
        value("Quickstart Book"),
        keyboard_focus_trace,
        value("type MoonBook name"),
      ),
    )
    ignore(
      tab_to_test_id(
        session,
        value("desk-new-book-id"),
        keyboard_focus_trace,
        value("reach MoonBook folder name"),
        missing,
      ),
    )
    ignore(
      insert_text_at_keyboard_focus(
        session,
        value("desk-new-book-id"),
        value("quickstart-book"),
        keyboard_focus_trace,
        value("type MoonBook folder name"),
      ),
    )
    ignore(
      tab_to_test_id(
        session,
        value("desk-create-book"),
        keyboard_focus_trace,
        value("reach Create MoonBook"),
        missing,
      ),
    )
    ignore(
      activate_keyboard_focus(
        session,
        value("desk-create-book"),
        value(" "),
        keyboard_focus_trace,
        value("create MoonBook"),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(61, []),
        value("quickstart book created and selected"),
        missing,
      ),
    )
    ignore(
      wait_for_file(
        call(path, "join", [
          fixture_root,
          value("books/quickstart-book/book.json"),
        ]),
        value("quickstart book manifest"),
        missing,
      ),
    )
    ignore(
      tab_to_test_id(
        session,
        value("mode-wiki"),
        keyboard_focus_trace,
        value("reach Pages"),
        missing,
      ),
    )
    ignore(
      activate_keyboard_focus(
        session,
        value("mode-wiki"),
        value(" "),
        keyboard_focus_trace,
        value("open Pages"),
      ),
    )
    ignore(
      wait_for(session, probe(20, []), value("quickstart Pages mode"), missing),
    )
    ignore(
      tab_to_test_id(
        session,
        value("wiki-new-note"),
        keyboard_focus_trace,
        value("reach New note"),
        missing,
      ),
    )
    ignore(
      activate_keyboard_focus(
        session,
        value("wiki-new-note"),
        value("Enter"),
        keyboard_focus_trace,
        value("open Inbox note composer"),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(62, []),
        value("quickstart Inbox note composer"),
        missing,
      ),
    )
    ignore(
      tab_to_test_id(
        session,
        value("wiki-inbox-title"),
        keyboard_focus_trace,
        value("reach note title"),
        missing,
      ),
    )
    ignore(
      insert_text_at_keyboard_focus(
        session,
        value("wiki-inbox-title"),
        value("Durable quickstart note"),
        keyboard_focus_trace,
        value("type note title"),
      ),
    )
    ignore(
      tab_to_test_id(
        session,
        value("wiki-inbox-body"),
        keyboard_focus_trace,
        value("reach note body"),
        missing,
      ),
    )
    ignore(
      insert_text_at_keyboard_focus(
        session,
        value("wiki-inbox-body"),
        value("Saved through the visible Pages UI."),
        keyboard_focus_trace,
        value("type note body"),
      ),
    )
    ignore(
      wait_for_state_pass(
        session,
        probe(63, []),
        value("quickstart Inbox note draft settled"),
        missing,
      ),
    )
    ignore(
      tab_to_test_id(
        session,
        value("wiki-save-note"),
        keyboard_focus_trace,
        value("reach Save note"),
        missing,
      ),
    )
    ignore(
      activate_keyboard_focus(
        session,
        value("wiki-save-note"),
        value(" "),
        keyboard_focus_trace,
        value("save Inbox note"),
      ),
    )
    let inbox_path = wait_for_quickstart_inbox_path(missing)

    ignore(
      call(fs, "writeFileSync", [
        call(path, "join", [
          fixture_root,
          value("quickstart-keyboard-focus-proof.json"),
        ]),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("kind", value("moondesk-keyboard-first-use-proof.v1")),
                (
                  "viewport",
                  object([("width", value(1440.0)), ("height", value(900.0))]),
                ),
                (
                  "path",
                  list([
                    value("create MoonBook"),
                    value("open Pages"),
                    value("open Inbox note composer"),
                    value("save durable Inbox note"),
                  ]),
                ),
                ("inboxPath", inbox_path),
                ("trace", keyboard_focus_trace),
              ]),
              null_value,
              value(2.0),
            ]),
          ) +
          "\n",
        ),
      ]),
    )
    ignore(
      wait_for(
        session,
        probe(64, []),
        value("quickstart selected book and Pages activity URL"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(65, []),
        value("quickstart saved note preview"),
        missing,
      ),
    )
    let one_book_keyboard_cases = verify_workspace_keyboard_matrix(
      session,
      object([
        ("cardinality", value("one")),
        ("expectedRowCount", value(1.0)),
        ("startWorkspaceId", value("book-quickstart-book")),
        ("startWorkspaceName", value("Quickstart Book")),
        ("targetWorkspaceId", value("book-quickstart-book")),
        ("targetWorkspaceName", value("Quickstart Book")),
      ]),
    )

    let one_book_keyboard_proof = write_workspace_keyboard_partial_proof(
      value("one"),
      one_book_keyboard_cases,
    )

    ignore(
      call(global("console"), "log", [
        value("One-book keyboard proof: " + text(one_book_keyboard_proof)),
      ]),
    )
    ignore(set_viewport(session, value(1440.0), value(900.0), missing, missing))
    ignore(
      wait(() => {
        call(session, "send", [
          value("Page.navigate"),
          object([
            (
              "url",
              value(
                text(base_url) + "/?locale=en-US&workspace=book-quickstart-book",
              ),
            ),
          ]),
        ])
      }),
    )
    ignore(
      wait_for(
        session,
        probe(66, []),
        value("quickstart Home after one-book keyboard matrix"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("mode-desk")))
    ignore(
      wait_for(session, probe(67, []), value("quickstart Home return"), missing),
    )
    ignore(click_test_id(session, value("mode-wiki")))
    ignore(
      wait_for(
        session,
        probe(68, []),
        value("quickstart Pages rail after Home"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("activity-library")))
    ignore(
      wait_for(
        session,
        probe(69, []),
        value("quickstart Pages library controls"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("wiki-section-inbox")))
    ignore(
      wait_for(
        session,
        wiki_row_exists_expression(inbox_path),
        value("quickstart note after Pages return"),
        missing,
      ),
    )
    ignore(click_wiki_path(session, inbox_path))
    ignore(
      wait_for(
        session,
        probe(65, []),
        value("quickstart note preview after navigation"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(70, [inbox_path]),
        value("quickstart selected note URL"),
        missing,
      ),
    )
    ignore(
      wait(() => {
        call(session, "send", [
          value("Page.reload"),
          object([("ignoreCache", value(true))]),
        ])
      }),
    )
    ignore(
      wait_for(
        session,
        probe(71, [wiki_row_exists_expression(inbox_path)]),
        value("quickstart note after hard reload"),
        missing,
      ),
    )
    ignore(click_wiki_path(session, inbox_path))
    ignore(
      wait_for(
        session,
        probe(65, []),
        value("quickstart durable note preview after hard reload"),
        missing,
      ),
    )
    ignore(run_quickstart_moon_code(session))
    ignore(click_test_id(session, value("mode-wiki")))
    ignore(
      wait_for(
        session,
        probe(72, []),
        value("quickstart Wiki tabs after Code"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("wiki-tab-review")))
    ignore(
      wait_for(
        session,
        probe(73, []),
        value("quickstart honest Review result"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("wiki-tab-publish")))
    ignore(
      wait_for(
        session,
        probe(74, []),
        value("quickstart honest Publish result"),
        missing,
      ),
    )
    ignore(
      wait(() => {
        call(session, "send", [
          value("Page.navigate"),
          object([
            (
              "url",
              value(
                text(base_url) +
                "/?activity=code&workspace=book-quickstart-book",
              ),
            ),
          ]),
        ])
      }),
    )
    let destructured_4 = call(global("JSON"), "parse", [
      call(fs, "readFileSync", [
        call(path, "join", [
          fixture_root,
          value("quickstart-conversation-proof.json"),
        ]),
        value("utf8"),
      ]),
    ])
    let prompt = get(destructured_4, "prompt")
    let rendered_reply = get(destructured_4, "renderedReply")

    ignore(
      wait_for_state_pass(
        session,
        mooncode_transcript_reply_state_expression(
          list([prompt]),
          list([rendered_reply]),
        ),
        value("quickstart conversation before host restart"),
        value(12000.0),
      ),
    )
    ignore(
      call(session, "assertNoPageProblems", [value("Quickstart before restart")]),
    )
  }
  missing
}

///|
async fn run_quickstart_after_restart() -> V {
  let session = connect(cdp_port)

  let _ : Unit = {
    defer ignore(call(session, "close", []))
    ignore(wait(() => call(session, "send", [value("Page.enable")])))
    ignore(set_english_locale(session))
    ignore(enable_page_problem_capture(session))
    ignore(
      wait(() => {
        call(session, "send", [
          value("Page.reload"),
          object([("ignoreCache", value(true))]),
        ])
      }),
    )
    ignore(
      wait_for(
        session,
        probe(75, []),
        value("quickstart selected book after host restart"),
        missing,
      ),
    )
    let inbox_path = quickstart_inbox_path()

    let destructured_5 = call(global("JSON"), "parse", [
      call(fs, "readFileSync", [
        call(path, "join", [
          fixture_root,
          value("quickstart-conversation-proof.json"),
        ]),
        value("utf8"),
      ]),
    ])
    let prompt = get(destructured_5, "prompt")
    let backend_reply = get(destructured_5, "backendReply")
    let rendered_reply = get(destructured_5, "renderedReply")

    ignore(
      wait_for_state_pass(
        session,
        mooncode_transcript_reply_state_expression(
          list([prompt]),
          list([rendered_reply]),
        ),
        value("quickstart durable conversation after host restart"),
        value(16000.0),
      ),
    )
    ignore(
      wait_for_state_pass(
        session,
        mooncode_backend_turns_state_expression(
          list([prompt]),
          list([backend_reply]),
          missing,
          missing,
        ),
        value("quickstart durable backend conversation after host restart"),
        value(12000.0),
      ),
    )
    let restored_items = wait(() => {
      call(session, "evaluate", [mooncode_transcript_items_expression()])
    })

    ignore(
      assert_(
        and_then(
          value(
            equal(
              get(
                call(restored_items, "filter", [
                  value((item : V) => {
                    and_then(
                      value(equal(get(item, "kind"), value("message"))),
                      () => value(equal(get(item, "role"), value("user"))),
                    )
                  }),
                ]),
                "length",
              ),
              value(1.0),
            ),
          ),
          () => {
            value(
              equal(
                get(
                  call(restored_items, "filter", [
                    value((item : V) => {
                      and_then(
                        value(equal(get(item, "kind"), value("message"))),
                        () => {
                          value(equal(get(item, "role"), value("assistant")))
                        },
                      )
                    }),
                  ]),
                  "length",
                ),
                value(1.0),
              ),
            )
          },
        ),
        value(
          "Quickstart restored duplicate or non-durable chat rows: " +
          text(call(global("JSON"), "stringify", [restored_items])),
        ),
      ),
    )
    ignore(click_test_id(session, value("mode-wiki")))
    ignore(
      wait_for(
        session,
        probe(68, []),
        value("quickstart Pages rail after host restart"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("activity-library")))
    ignore(
      wait_for(
        session,
        probe(69, []),
        value("quickstart Inbox control after host restart"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("wiki-section-inbox")))
    ignore(
      wait_for(
        session,
        wiki_row_exists_expression(inbox_path),
        value("quickstart saved note after host restart"),
        missing,
      ),
    )
    ignore(click_wiki_path(session, inbox_path))
    ignore(
      wait_for(
        session,
        probe(65, []),
        value("quickstart saved content after host restart"),
        missing,
      ),
    )
    let persisted = call(fs, "readFileSync", [
      call(path, "join", [
        fixture_root,
        value("books/quickstart-book"),
        inbox_path,
      ]),
      value("utf8"),
    ])

    ignore(
      assert_(
        and_then(
          call(persisted, "includes", [value("# Durable quickstart note")]),
          () => {
            call(persisted, "includes", [
              value("Saved through the visible Pages UI."),
            ])
          },
        ),
        value(
          "Quickstart durable note bytes are incomplete: " + text(persisted),
        ),
      ),
    )
    ignore(
      call(session, "assertNoPageProblems", [value("Quickstart after restart")]),
    )
    ignore(
      call(global("console"), "log", [
        value("MoonDesk clean-workspace quickstart E2E passed"),
      ]),
    )
  }
  missing
}

///|
fn is_large_brown(rgb : V) -> V {
  let match_ = call(
    pattern("^rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)", ""),
    "exec",
    [rgb],
  )

  if !truth(match_) {
    return value(false)
  }
  let destructured_6 = match_
  let r_text = get(destructured_6, "1")
  let g_text = get(destructured_6, "2")
  let b_text = get(destructured_6, "3")

  let r = invoke(global("Number"), [r_text])

  let g = invoke(global("Number"), [g_text])

  let b = invoke(global("Number"), [b_text])

  let warm_dominant = and_then(value(number(r) > number(g)), () => {
    value(number(g) >= number(b))
  })

  let muted_brown = and_then(
    and_then(
      value(number(value(number(r) - number(b))) > number(value(24.0))),
      () => value(number(value(number(g) - number(b))) > number(value(12.0))),
    ),
    () => value(number(r) < number(value(190.0))),
  )

  and_then(warm_dominant, () => muted_brown)
}
