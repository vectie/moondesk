///|
async fn run_empty_library() -> V {
  let session = connect(cdp_port)

  let screenshots = list([])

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
    ignore(wait_for(session, probe(59, []), value("empty Desk mode"), missing))
    ignore(
      wait_for(
        session,
        probe(60, []),
        value("empty MoonBook library rows"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(174, []),
        value("empty MoonBook library state"),
        missing,
      ),
    )
    let library_state = wait(() => call(session, "evaluate", [probe(175, [])]))

    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  and_then(
                    call(get(library_state, "primaryText"), "includes", [
                      value("My MoonBooks"),
                    ]),
                    () => {
                      call(get(library_state, "primaryText"), "includes", [
                        value("0 MoonBooks"),
                      ])
                    },
                  ),
                  () => {
                    value(
                      !truth(
                        call(get(library_state, "primaryText"), "includes", [
                          value("books/"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  value(
                    !truth(
                      call(get(library_state, "visibleText"), "includes", [
                        value("MoonClaw"),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                call(get(library_state, "diagnosticText"), "includes", [
                  call(path, "join", [fixture_root, value("books")]),
                ])
              },
            ),
            () => value(!truth(get(library_state, "diagnosticsOpen"))),
          ),
          () => get(library_state, "addBookOpen"),
        ),
        value(
          "Empty Desk should hide implementation details by default: " +
          text(call(global("JSON"), "stringify", [library_state])),
        ),
      ),
    )
    let disabled_empty_actions = wait(() => {
      call(session, "evaluate", [probe(176, [])])
    })

    ignore(
      assert_(
        value(equal(get(disabled_empty_actions, "length"), value(0.0))),
        value(
          "Empty Desk library should disable scoped file actions: " +
          text(call(disabled_empty_actions, "join", [value(", ")])),
        ),
      ),
    )
    ignore(
      call(screenshots, "push", [
        capture_desk_viewport(
          session,
          value("empty-library"),
          value(1440.0),
          value(900.0),
        ),
      ]),
    )
    ignore(open_details_test_id(session, value("desk-add-moonbook")))
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-book-name"),
        value("Empty Library Created MoonBook"),
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-book-id"),
        value("empty-library-created"),
      ),
    )
    ignore(click_test_id(session, value("desk-create-book")))
    ignore(
      wait_for(
        session,
        probe(177, []),
        value("created MoonBook row from empty library"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(178, []),
        value("MoonBook library count after empty create"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(111, [row_exists_expression(value("wiki/index.md"))]),
        value("empty-created MoonBook opens starter wiki"),
        missing,
      ),
    )
    let enabled_created_actions = wait(() => {
      call(session, "evaluate", [probe(179, [])])
    })

    ignore(
      assert_(
        value(equal(get(enabled_created_actions, "length"), value(0.0))),
        value(
          "Created MoonBook should enable scoped file actions: " +
          text(call(enabled_created_actions, "join", [value(", ")])),
        ),
      ),
    )
    let created_book_root = call(path, "join", [
      fixture_root,
      value("books/empty-library-created"),
    ])

    ignore(
      wait_for_file(
        call(path, "join", [created_book_root, value("book.json")]),
        value("empty-created book.json"),
        missing,
      ),
    )
    ignore(
      wait_for_file(
        call(path, "join", [created_book_root, value("wiki/index.md")]),
        value("empty-created starter wiki"),
        missing,
      ),
    )
    ignore(
      assert_(
        value(
          !truth(
            call(fs, "existsSync", [
              call(path, "join", [fixture_root, value("empty-library-created")]),
            ]),
          ),
        ),
        value(
          "Empty-created MoonBook should not be written at the workspace root",
        ),
      ),
    )
    ignore(close_details_test_id(session, value("desk-add-moonbook")))
    ignore(
      call(screenshots, "push", [
        capture_desk_viewport(
          session,
          value("empty-created"),
          value(1440.0),
          value(900.0),
        ),
      ]),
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
                "/?activity=desk&workspace=book-empty-library-created",
              ),
            ),
          ]),
        ])
      }),
    )
    ignore(
      wait_for(
        session,
        probe(180, []),
        value("loaded Desk before MoonGate recovery"),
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
                "/?activity=requests&workspace=book-empty-library-created",
              ),
            ),
          ]),
        ])
      }),
    )
    ignore(
      wait_for(
        session,
        probe(181, []),
        value("Wiki tabs after empty-library creation"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("wiki-tab-requests")))
    ignore(
      wait_for(
        session,
        probe(182, []),
        value("Requests navigation after empty-library creation"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(183, []),
        value("truthful empty Requests ledger state"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(184, []),
        value("Requests misconfigured automation capability"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("requests-prompt"),
        value("Keep this request stageable without automation."),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(185, []),
        value("Requests composer remains enabled without automation"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("wiki-tab-runs")))
    ignore(
      wait_for(
        session,
        probe(186, []),
        value("honest empty Runs destination"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("wiki-tab-review")))
    ignore(
      wait_for(
        session,
        probe(187, []),
        value("honest empty Review destination"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("wiki-tab-publish")))
    ignore(
      wait_for(
        session,
        probe(74, []),
        value("honest Publish destination"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("mode-wiki")))
    ignore(
      wait_for(
        session,
        probe(188, []),
        value("Wiki page rail excludes workflow tabs"),
        missing,
      ),
    )
    ignore(set_viewport(session, value(320.0), value(700.0), missing, missing))
    ignore(
      wait_for(
        session,
        probe(189, []),
        value("compact primary navigation without horizontal overflow"),
        missing,
      ),
    )
    let compact_summary_focused = wait(() => {
      call(session, "evaluate", [probe(190, [])])
    })

    ignore(
      assert_(
        compact_summary_focused,
        value("Compact primary navigation summary cannot receive focus"),
      ),
    )
    ignore(dispatch_key(session, value(" "), value("Space"), missing))
    ignore(
      wait_for(
        session,
        probe(80, []),
        value("keyboard-opened compact primary navigation"),
        missing,
      ),
    )
    let compact_requests_focused = wait(() => {
      call(session, "evaluate", [probe(191, [])])
    })

    ignore(
      assert_(
        compact_requests_focused,
        value("Compact Wiki action cannot receive focus"),
      ),
    )
    ignore(dispatch_key(session, value(" "), value("Space"), missing))
    ignore(
      wait_for(
        session,
        probe(192, []),
        value("keyboard-operated compact Wiki Pages destination"),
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
                "/?activity=requests&workspace=book-empty-library-created",
              ),
            ),
          ]),
        ])
      }),
    )
    ignore(
      wait_for(
        session,
        probe(193, []),
        value("keyboard-operated compact Requests tab"),
        missing,
      ),
    )
    ignore(set_viewport(session, value(1440.0), value(900.0), missing, missing))
    ignore(click_test_id(session, value("mode-desk")))
    ignore(
      wait_for(
        session,
        probe(194, []),
        value("return Home after Requests capability proof"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("mode-code")))
    ignore(
      wait_for(
        session,
        probe(195, []),
        value("Code capability setup control"),
        missing,
      ),
    )
    let capability_control_debug = wait(() => {
      call(session, "evaluate", [probe(196, [])])
    })

    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              and_then(get(capability_control_debug, "rect"), () => {
                value(
                  number(get(get(capability_control_debug, "rect"), "width")) >
                  number(value(0.0)),
                )
              }),
              () => {
                value(
                  number(get(get(capability_control_debug, "rect"), "height")) >
                  number(value(0.0)),
                )
              },
            ),
            () => {
              call(get(capability_control_debug, "hit"), "includes", [
                get(capability_control_debug, "testid"),
              ])
            },
          ),
          () => value(!truth(get(capability_control_debug, "disabled"))),
        ),
        value(
          "Code capability setup control is not a visible pointer target: " +
          text(call(global("JSON"), "stringify", [capability_control_debug])),
        ),
      ),
    )
    ignore(
      call(global("console"), "log", [
        value(
          "Code capability pointer target: " +
          text(call(global("JSON"), "stringify", [capability_control_debug])),
        ),
      ]),
    )
    ignore(click_test_id(session, value("mode-desk")))
    ignore(
      wait_for(
        session,
        probe(197, []),
        value("Code capability return to Home"),
        missing,
      ),
    )
    ignore(
      call(global("console"), "log", [
        value(
          "Desk empty-library screenshots: " +
          text(call(screenshots, "join", [value(", ")])),
        ),
      ]),
    )
    let expected_moon_town_unavailable = call(
      get(session, "pageProblems"),
      "filter",
      [
        value((problem : V) => {
          and_then(
            and_then(value(equal(get(problem, "kind"), value("log.error"))), () => {
              call(get(problem, "text"), "includes", [value("503")])
            }),
            () => {
              alternative(
                call(get(problem, "url"), "endsWith", [
                  value("/api/town/requests"),
                ]),
                () => {
                  call(get(problem, "url"), "endsWith", [
                    value("/api/town/standing-goals"),
                  ])
                },
              )
            },
          )
        }),
      ],
    )

    ignore(
      assert_(
        value(
          equal(
            get(expected_moon_town_unavailable, "length"),
            get(get(session, "pageProblems"), "length"),
          ),
        ),
        value(
          "Empty-library smoke emitted unexpected browser errors: " +
          text(
            call(global("JSON"), "stringify", [get(session, "pageProblems")]),
          ),
        ),
      ),
    )
    ignore(call(session, "clearPageProblems", []))
    ignore(
      call(session, "assertNoPageProblems", [value("Desk empty-library smoke")]),
    )
  }
  missing
}
