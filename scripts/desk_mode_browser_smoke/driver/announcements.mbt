///|
async fn install_screen_reader_live_trace(
  session : V,
  key : V,
  selector : V,
) -> V {
  let installed = wait(() => {
    call(session, "evaluate", [probe(217, [key, selector])])
  })

  ignore(
    assert_(
      installed,
      value("Could not install screen-reader live trace " + text(key)),
    ),
  )
  installed
}

///|
async fn stop_screen_reader_live_trace(session : V, key : V) -> V {
  wait(() => call(session, "evaluate", [probe(218, [key])]))
}

///|
async fn prove_destination_announcement_sequence(session : V) -> V {
  let viewport = get(screen_reader_viewports, text(value(0.0)))

  ignore(navigate_to_accessibility_home(session, viewport))
  let trace_key = value("screen-reader-destination-sequence")

  ignore(
    install_screen_reader_live_trace(
      session,
      trace_key,
      value("[data-testid=\"destination-announcement\"]"),
    ),
  )
  let expected_labels = list([
    value("Wiki"),
    value("Code"),
    value("Flow"),
    value("Packs"),
  ])

  for index = value(0.0)
      number(index) < number(get(expected_labels, "length"))
      index = add(index, value(1.0)) {
    let destination = get(
      shared_shell_destinations,
      text(add(index, value(1.0))),
    )

    ignore(
      dispatch_key(
        session,
        invoke(global("String"), [add(index, value(2.0))]),
        value("Digit" + text(add(index, value(2.0)))),
        object([("meta", value(true))]),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(219, [value(text(get(destination, "label")) + " workspace")]),
        value(text(get(destination, "label")) + " destination sequence"),
        missing,
      ),
    )
    ignore(wait_two_animation_frames(session))
  }
  let nested_wiki_destinations = call(screen_reader_destinations, "filter", [
    value((destination : V) => {
      value(equal(get(destination, "source"), value("command-palette")))
    }),
  ])

  for destination in entries(nested_wiki_destinations) {
    ignore(
      activate_screen_reader_palette_command(
        session,
        get(destination, "command"),
        value(text(get(destination, "label")) + " destination sequence"),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(219, [value(text(get(destination, "label")) + " workspace")]),
        value(text(get(destination, "label")) + " destination sequence"),
        missing,
      ),
    )
    ignore(wait_two_animation_frames(session))
  }
  ignore(
    dispatch_key(
      session,
      value("1"),
      value("Digit1"),
      object([("meta", value(true))]),
    ),
  )
  ignore(
    wait_for(
      session,
      probe(220, []),
      value("Desk destination sequence"),
      missing,
    ),
  )
  ignore(wait_two_animation_frames(session))
  let before_unrelated = wait(() => call(session, "evaluate", [probe(221, [])]))

  let refresh_focused = wait(() => call(session, "evaluate", [probe(222, [])]))

  ignore(
    assert_(
      refresh_focused,
      value("Destination sequence could not focus Home Refresh"),
    ),
  )
  ignore(dispatch_key(session, value("Enter"), value("Enter"), missing))
  ignore(wait_two_animation_frames(session))
  ignore(wait(() => sleep(value(150.0))))
  let result = stop_screen_reader_live_trace(session, trace_key)

  let expected_announcements = call(
    list(
      spread([
        as_array(expected_labels),
        as_array(
          call(nested_wiki_destinations, "map", [
            value((destination : V) => get(destination, "label")),
          ]),
        ),
        list([value("Desk")]),
      ]),
    ),
    "map",
    [
      value((label : V) => {
        value(text(label) + " destination. Selected book: Research Alpha.")
      }),
    ],
  )

  ignore(
    assert_(
      and_then(
        value(
          equal(
            get(get(result, "entries"), "length"),
            get(expected_announcements, "length"),
          ),
        ),
        () => {
          call(get(result, "entries"), "every", [
            value((entry : V, argument_1 : V) => {
              let index = argument_1
              and_then(
                and_then(
                  and_then(
                    value(
                      equal(
                        get(entry, "text"),
                        get(expected_announcements, text(index)),
                      ),
                    ),
                    () => value(equal(get(entry, "role"), value("status"))),
                  ),
                  () => value(equal(get(entry, "live"), value("polite"))),
                ),
                () => value(equal(get(entry, "atomic"), value("true"))),
              )
            }),
          ])
        },
      ),
      add(
        value("Destination announcement order/dedup mismatch: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("expectedAnnouncements", expected_announcements),
                ("result", result),
              ]),
            ]),
          ),
        ),
      ),
    ),
  )
  ignore(
    assert_(
      and_then(
        value(
          equal(
            get(get(result, "entries"), "length"),
            get(before_unrelated, "entryCount"),
          ),
        ),
        () => {
          value(
            equal(
              get(result, "rawTargetMutationBatches"),
              get(before_unrelated, "rawTargetMutationBatches"),
            ),
          )
        },
      ),
      add(
        value("Unrelated Home Refresh mutated the destination announcement: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([("beforeUnrelated", before_unrelated), ("result", result)]),
            ]),
          ),
        ),
      ),
    ),
  )
  ignore(
    assert_(
      call(get(result, "entries"), "every", [
        value((entry : V) => {
          value(
            !truth(
              call(
                pattern(
                  "(technical|daemon|service|moonclaw|http|internal)", "i",
                ),
                "test",
                [get(entry, "text")],
              ),
            ),
          )
        }),
      ]),
      add(
        value("Destination announcement exposed internal detail: "),
        value(text(call(global("JSON"), "stringify", [get(result, "entries")]))),
      ),
    ),
  )
  let screenshot = capture_desk_screenshot(
    session,
    value("desk-screen-reader-destination-sequence-1440x900"),
    get(viewport, "width"),
    get(viewport, "height"),
  )

  object([
    ("caseId", value("live-destination-order")),
    ("kind", value("live-region-sequence")),
    ("viewport", viewport),
    ("expectedAnnouncements", expected_announcements),
    ("unrelatedAction", value("Home Refresh via Enter")),
    ("beforeUnrelated", before_unrelated),
    ("result", result),
    ("screenshot", screenshot),
  ])
}

///|
fn install_screen_reader_search_sequence(session : V) -> V {
  let requests = list([])

  let failure = null_value

  let listener = value((params : V) => {
    let url = construct(global("URL"), [get(get(params, "request"), "url")])

    if !equal(get(url, "pathname"), value("/api/search")) {
      return missing
    }
    ignore(call(requests, "push", [params]))
    missing
  })

  ignore(call(session, "on", [value("Fetch.requestPaused"), listener]))
  let ready = call(session, "send", [
    value("Fetch.enable"),
    object([
      (
        "patterns",
        list([
          object([
            ("urlPattern", value("*/api/search*")),
            ("requestStage", value("Request")),
          ]),
        ]),
      ),
    ]),
  ])

  let wait_for_request = value((index : V) => {
    promise(() => {
      ignore(wait(() => ready))
      let started = call(global("Date"), "now", [])

      while number(get(requests, "length")) <= number(index) &&
            number(
              value(number(call(global("Date"), "now", [])) - number(started)),
            ) <
            number(value(15000.0)) {
        ignore(wait(() => sleep(value(20.0))))
      }
      ignore(
        assert_(
          get(requests, text(index)),
          value(
            "Pages search request " +
            text(add(index, value(1.0))) +
            " was not intercepted",
          ),
        ),
      )
      if truth(failure) {
        return invalid(failure)
      }
      get(requests, text(index))
    })
  })

  object([
    ("requests", requests),
    (
      "fail",
      value((index : V) => {
        promise(() => {
          let request = wait(() => invoke(wait_for_request, [index]))

          ignore(
            wait(() => {
              call(session, "send", [
                value("Fetch.failRequest"),
                object([
                  ("requestId", get(request, "requestId")),
                  ("errorReason", value("Failed")),
                ]),
              ])
            }),
          )
          request
        })
      }),
    ),
    (
      "fulfillZero",
      value((index : V) => {
        promise(() => {
          let request = wait(() => invoke(wait_for_request, [index]))

          let url = construct(global("URL"), [
            get(get(request, "request"), "url"),
          ])

          let body = object([
            ("contract", value("pages-search.v1")),
            ("ok", value(true)),
            ("status", value("ready")),
            ("message", value("Search completed")),
            (
              "query",
              or_else(call(get(url, "searchParams"), "get", [value("query")]), () => {
                value("")
              }),
            ),
            (
              "workspace_id",
              or_else(
                call(get(url, "searchParams"), "get", [value("workspace")]),
                () => value(""),
              ),
            ),
            ("hits", list([])),
          ])

          ignore(
            wait(() => {
              call(session, "send", [
                value("Fetch.fulfillRequest"),
                object([
                  ("requestId", get(request, "requestId")),
                  ("responseCode", value(200.0)),
                  (
                    "responseHeaders",
                    list([
                      object([
                        ("name", value("Content-Type")),
                        ("value", value("application/json; charset=utf-8")),
                      ]),
                      object([
                        ("name", value("Cache-Control")),
                        ("value", value("no-store")),
                      ]),
                    ]),
                  ),
                  (
                    "body",
                    call(
                      call(global("Buffer"), "from", [
                        call(global("JSON"), "stringify", [body]),
                      ]),
                      "toString",
                      [value("base64")],
                    ),
                  ),
                ]),
              ])
            }),
          )
          object([("request", request), ("body", body)])
        })
      }),
    ),
    (
      "close",
      value(() => {
        promise(() => {
          ignore(call(session, "off", [value("Fetch.requestPaused"), listener]))
          ignore(wait(() => call(session, "send", [value("Fetch.disable")])))
          if truth(failure) {
            return invalid(failure)
          }
          missing
        })
      }),
    ),
  ])
}

///|
async fn prove_pages_search_announcement_sequence(session : V) -> V {
  let viewport = get(screen_reader_viewports, text(value(0.0)))

  ignore(
    set_viewport(
      session,
      get(viewport, "width"),
      get(viewport, "height"),
      missing,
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
            add(
              value(text(base_url) + "/?locale=en-US&activity=pages&"),
              value(
                "workspace=book-research-alpha&screen_reader_case=search-sequence",
              ),
            ),
          ),
        ]),
      ])
    }),
  )
  ignore(
    wait_for(
      session,
      probe(223, []),
      value("Pages search announcement baseline"),
      missing,
    ),
  )
  let opened = wait(() => call(session, "evaluate", [probe(224, [])]))

  ignore(
    assert_(
      opened,
      value("Pages Find control is missing from the screen-reader flow"),
    ),
  )
  ignore(
    wait_for(
      session,
      probe(82, []),
      value("Pages Find and Add search"),
      missing,
    ),
  )
  let focused = wait(() => call(session, "evaluate", [probe(225, [])]))

  ignore(
    assert_(
      focused,
      value("Pages search announcement input could not receive focus"),
    ),
  )
  let query = value("command-062-deterministic-zero")

  ignore(
    wait(() => {
      call(session, "send", [
        value("Input.insertText"),
        object([("text", query)]),
      ])
    }),
  )
  ignore(
    wait_for(
      session,
      probe(226, [query]),
      value("Pages deterministic search query"),
      missing,
    ),
  )
  let search_responses = install_screen_reader_search_sequence(session)

  let state_trace_key = value("screen-reader-pages-search")

  let destination_trace_key = value("screen-reader-pages-destination")

  ignore(
    install_screen_reader_live_trace(
      session,
      state_trace_key,
      value("[data-testid=\"pages-search-state-announcement\"]"),
    ),
  )
  ignore(
    install_screen_reader_live_trace(
      session,
      destination_trace_key,
      value("[data-testid=\"destination-announcement\"]"),
    ),
  )
  let focus_action = wait(() => call(session, "evaluate", [probe(227, [])]))

  ignore(
    assert_(focus_action, value("Pages Search action could not receive focus")),
  )
  ignore(dispatch_key(session, value("Enter"), value("Enter"), missing))
  let first_request = wait(() => call(search_responses, "fail", [value(0.0)]))

  ignore(
    wait_for(
      session,
      probe(228, []),
      value("Pages recoverable search state"),
      missing,
    ),
  )
  let focus_retry = wait(() => call(session, "evaluate", [probe(227, [])]))

  ignore(
    assert_(focus_retry, value("Pages Retry action could not receive focus")),
  )
  ignore(dispatch_key(session, value("Enter"), value("Enter"), missing))
  let second_response = wait(() => {
    call(search_responses, "fulfillZero", [value(1.0)])
  })

  ignore(
    wait_for(
      session,
      probe(229, []),
      value("Pages legitimate-zero search state"),
      missing,
    ),
  )
  ignore(wait_two_animation_frames(session))
  let state_result = stop_screen_reader_live_trace(session, state_trace_key)

  let destination_result = stop_screen_reader_live_trace(
    session, destination_trace_key,
  )

  ignore(wait(() => call(search_responses, "close", [])))
  let expected_states = list([
    value("loading"),
    value("recoverable-error"),
    value("loading"),
    value("legitimate-zero"),
  ])

  let entries_ = get(state_result, "entries")

  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            and_then(value(equal(get(entries_, "length"), value(4.0))), () => {
              call(entries_, "every", [
                value((entry : V) => {
                  and_then(
                    and_then(
                      and_then(
                        value(equal(get(entry, "role"), value("status"))),
                        () => value(equal(get(entry, "live"), value("polite"))),
                      ),
                      () => value(equal(get(entry, "atomic"), value("true"))),
                    ),
                    () => {
                      value(
                        !truth(
                          call(
                            pattern(
                              "(technical|daemon|service|moonclaw|http|internal|err_failed)",
                              "i",
                            ),
                            "test",
                            [get(entry, "text")],
                          ),
                        ),
                      )
                    },
                  )
                }),
              ])
            }),
            () => {
              value(
                equal(
                  get(get(entries_, text(value(0.0))), "text"),
                  get(get(entries_, text(value(2.0))), "text"),
                ),
              )
            },
          ),
          () => {
            value(
              !equal(
                get(get(entries_, text(value(0.0))), "text"),
                get(get(entries_, text(value(1.0))), "text"),
              ),
            )
          },
        ),
        () => {
          value(
            !equal(
              get(get(entries_, text(value(1.0))), "text"),
              get(get(entries_, text(value(3.0))), "text"),
            ),
          )
        },
      ),
      add(
        value("Pages live announcement order/dedup mismatch: "),
        value(text(call(global("JSON"), "stringify", [state_result]))),
      ),
    ),
  )
  ignore(
    assert_(
      value(
        equal(get(get(destination_result, "entries"), "length"), value(0.0)),
      ),
      add(
        value("Pages search also mutated the destination live region: "),
        value(text(call(global("JSON"), "stringify", [destination_result]))),
      ),
    ),
  )
  let state_transitions = wait(() => call(session, "evaluate", [probe(230, [])]))

  ignore(
    assert_(
      and_then(
        value(
          equal(get(state_transitions, "finalState"), value("legitimate-zero")),
        ),
        () => value(!truth(get(state_transitions, "technicalOpen"))),
      ),
      value(
        "Pages final search evidence mismatch: " +
        text(call(global("JSON"), "stringify", [state_transitions])),
      ),
    ),
  )
  let expected_request_problem = call(get(session, "pageProblems"), "filter", [
    value((problem : V) => {
      and_then(
        and_then(value(equal(get(problem, "kind"), value("log.error"))), () => {
          call(get(problem, "text"), "includes", [value("net::ERR_FAILED")])
        }),
        () => {
          value(
            equal(
              get(problem, "url"),
              get(get(first_request, "request"), "url"),
            ),
          )
        },
      )
    }),
  ])

  ignore(
    assert_(
      value(equal(get(expected_request_problem, "length"), value(1.0))),
      add(
        value("Pages deterministic failure produced unexpected diagnostics: "),
        value(
          text(
            call(global("JSON"), "stringify", [get(session, "pageProblems")]),
          ),
        ),
      ),
    ),
  )
  ignore(
    put(
      session,
      "pageProblems",
      call(get(session, "pageProblems"), "filter", [
        value((problem : V) => {
          value(!truth(call(expected_request_problem, "includes", [problem])))
        }),
      ]),
    ),
  )
  let screenshot = capture_desk_screenshot(
    session,
    value("desk-screen-reader-pages-search-sequence-1440x900"),
    get(viewport, "width"),
    get(viewport, "height"),
  )

  object([
    ("caseId", value("live-pages-search-order")),
    ("kind", value("live-region-sequence")),
    ("viewport", viewport),
    ("expectedStates", expected_states),
    (
      "requestUrls",
      list([
        get(get(first_request, "request"), "url"),
        get(get(get(second_response, "request"), "request"), "url"),
      ]),
    ),
    ("stateResult", state_result),
    ("destinationResult", destination_result),
    ("final", state_transitions),
    (
      "expectedBrowserDiagnostic",
      get(expected_request_problem, text(value(0.0))),
    ),
    ("screenshot", screenshot),
  ])
}

///|
async fn install_screen_reader_flow_composition(session : V) -> V {
  let requests = list([])

  let mut failure = null_value

  let listener = value((params : V) => {
    let url = construct(global("URL"), [get(get(params, "request"), "url")])

    if !equal(get(url, "pathname"), value("/api/moonflow/composition")) {
      return missing
    }
    ignore(
      call(
        call(
          call(session, "send", [
            value("Fetch.fulfillRequest"),
            object([
              ("requestId", get(params, "requestId")),
              ("responseCode", value(200.0)),
              (
                "responseHeaders",
                list([
                  object([
                    ("name", value("Content-Type")),
                    ("value", value("application/json; charset=utf-8")),
                  ]),
                  object([
                    ("name", value("Cache-Control")),
                    ("value", value("no-store")),
                  ]),
                ]),
              ),
              (
                "body",
                call(
                  call(global("Buffer"), "from", [
                    call(global("JSON"), "stringify", [
                      object([
                        ("selected_item_ids", list([])),
                        ("items", list([])),
                      ]),
                    ]),
                  ]),
                  "toString",
                  [value("base64")],
                ),
              ),
            ]),
          ]),
          "then",
          [
            value(() => {
              ignore(
                call(requests, "push", [
                  object([
                    ("method", get(get(params, "request"), "method")),
                    ("pathname", get(url, "pathname")),
                    ("evidence", value("deterministic-empty-composition")),
                  ]),
                ]),
              )
              missing
            }),
          ],
        ),
        "catch",
        [
          value((error : V) => {
            failure = error
            missing
          }),
        ],
      ),
    )
    missing
  })

  ignore(call(session, "on", [value("Fetch.requestPaused"), listener]))
  ignore(
    wait(() => {
      call(session, "send", [
        value("Fetch.enable"),
        object([
          (
            "patterns",
            list([
              object([
                ("urlPattern", value("*/api/moonflow/composition*")),
                ("requestStage", value("Request")),
              ]),
            ]),
          ),
        ]),
      ])
    }),
  )
  object([
    ("requests", requests),
    (
      "close",
      value(() => {
        promise(() => {
          ignore(call(session, "off", [value("Fetch.requestPaused"), listener]))
          ignore(wait(() => call(session, "send", [value("Fetch.disable")])))
          if truth(failure) {
            return invalid(failure)
          }
          missing
        })
      }),
    ),
  ])
}

///|
async fn run_screen_reader_scenario() -> V {
  let session = connect(cdp_port)

  let route_cases = list([])

  let palette_cases = list([])

  let live_region_cases = list([])

  let mut flow_composition = null_value

  let _ : Unit = {
    defer @async.protect_from_cancel(() => {
      ignore(wait(() => method_if(flow_composition, "close", [])))
      ignore(call(session, "close", []))
    })
    ignore(enable_page_problem_capture(session))
    ignore(set_english_locale(session))
    flow_composition = install_screen_reader_flow_composition(session)
    for viewport in entries(screen_reader_viewports) {
      for index = value(0.0)
          number(index) < number(get(screen_reader_destinations, "length"))
          index = add(index, value(1.0)) {
        ignore(
          call(route_cases, "push", [
            prove_screen_reader_route_case(
              session,
              viewport,
              get(screen_reader_destinations, text(index)),
              index,
            ),
          ]),
        )
      }
      ignore(
        call(palette_cases, "push", [
          prove_screen_reader_palette_case(session, viewport),
        ]),
      )
    }
    ignore(
      call(live_region_cases, "push", [
        prove_destination_announcement_sequence(session),
      ]),
    )
    ignore(
      call(live_region_cases, "push", [
        prove_pages_search_announcement_sequence(session),
      ]),
    )
    let cases = list(
      spread([
        as_array(route_cases),
        as_array(palette_cases),
        as_array(live_region_cases),
      ]),
    )

    let unique_case_ids = construct(global("Set"), [
      call(cases, "map", [value((item : V) => get(item, "caseId"))]),
    ])

    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              and_then(value(equal(get(route_cases, "length"), value(18.0))), () => {
                value(equal(get(palette_cases, "length"), value(2.0)))
              }),
              () => value(equal(get(live_region_cases, "length"), value(2.0))),
            ),
            () => value(equal(get(cases, "length"), value(22.0))),
          ),
          () => value(equal(get(unique_case_ids, "size"), value(22.0))),
        ),
        add(
          value("Screen-reader proof matrix mismatch: "),
          value(
            text(
              call(global("JSON"), "stringify", [
                object([
                  ("routeCount", get(route_cases, "length")),
                  ("paletteCount", get(palette_cases, "length")),
                  ("liveRegionCount", get(live_region_cases, "length")),
                  ("caseCount", get(cases, "length")),
                  ("uniqueCaseCount", get(unique_case_ids, "size")),
                ]),
              ]),
            ),
          ),
        ),
      ),
    )
    let screenshots = call(
      call(cases, "map", [value((item : V) => get(item, "screenshot"))]),
      "filter",
      [global("Boolean")],
    )

    ignore(
      assert_(
        and_then(
          value(number(get(screenshots, "length")) >= number(value(8.0))),
          () => {
            call(screenshots, "every", [
              value((screenshot : V) => call(fs, "existsSync", [screenshot])),
            ])
          },
        ),
        add(
          value("Screen-reader proof lacks representative screenshots: "),
          value(text(call(global("JSON"), "stringify", [screenshots]))),
        ),
      ),
    )
    let voice_over_checklist = call(
      list([
        object([
          ("caseId", value("voiceover-desktop-home-landmarks")),
          (
            "journey",
            value("Desktop Home landmark and Primary destinations navigation"),
          ),
        ]),
        object([
          ("caseId", value("voiceover-compact-home-navigation")),
          (
            "journey",
            value("Compact Home navigation and discoverable Commands trigger"),
          ),
        ]),
        object([
          ("caseId", value("voiceover-command-palette-dialog")),
          (
            "journey",
            value(
              "Commands dialog name, controls, containment, and Escape return",
            ),
          ),
        ]),
        object([
          ("caseId", value("voiceover-pages-recoverable-search")),
          (
            "journey",
            value(
              "Pages loading, recoverable failure, retry, and zero-result speech",
            ),
          ),
        ]),
      ]),
      "map",
      [
        value((item : V) => {
          merge([
            item,
            object([("status", value("pending-real-voiceover-verification"))]),
            object([("spokenRoleNameState", value(""))]),
            object([("announcementTranscript", value(""))]),
            object([("operatorNotes", value(""))]),
          ])
        }),
      ],
    )

    let proof_path = call(path, "join", [
      fixture_root,
      value("moondesk-screen-reader-announcement-proof.v1.json"),
    ])

    ignore(
      call(fs, "writeFileSync", [
        proof_path,
        add(
          call(global("JSON"), "stringify", [
            object([
              ("kind", value("moondesk-screen-reader-announcement-proof.v1")),
              ("caseCount", get(cases, "length")),
              ("routeCaseCount", get(route_cases, "length")),
              ("paletteCaseCount", get(palette_cases, "length")),
              ("liveRegionCaseCount", get(live_region_cases, "length")),
              ("voiceOverChecklistCount", get(voice_over_checklist, "length")),
              ("viewports", screen_reader_viewports),
              ("screenshotCount", get(screenshots, "length")),
              ("screenshots", screenshots),
              ("cases", cases),
              ("voiceOverChecklist", voice_over_checklist),
              (
                "deterministicFixtures",
                object([
                  ("flowCompositionRequests", get(flow_composition, "requests")),
                ]),
              ),
              (
                "limits",
                list([
                  value(
                    "DOM and Chromium accessibility-tree evidence do not prove spoken VoiceOver output.",
                  ),
                  value(
                    "The four VoiceOver rows remain pending until a real macOS assistive-technology journey records them.",
                  ),
                ]),
              ),
            ]),
            null_value,
            value(2.0),
          ]),
          value("\n"),
        ),
      ]),
    )
    ignore(
      call(global("console"), "log", [
        value("Screen-reader announcement proof: " + text(proof_path)),
      ]),
    )
    ignore(
      call(session, "assertNoPageProblems", [
        value("screen-reader announcement matrix"),
      ]),
    )
  }
  missing
}
