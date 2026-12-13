///|
async fn navigate_to_accessibility_home(session : V, viewport : V) -> V {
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
              value(text(base_url) + "/?locale=en-US&activity=home&"),
              value("workspace=book-research-alpha"),
            ),
          ),
        ]),
      ])
    }),
  )
  ignore(
    wait_for(
      session,
      probe(77, []),
      value(
        "fresh accessibility Home at " +
        text(get(viewport, "width")) +
        "x" +
        text(get(viewport, "height")),
      ),
      missing,
    ),
  )
  ignore(wait_two_animation_frames(session))
  missing
}

///|
async fn shared_shell_dom_state(session : V) -> V {
  wait(() => call(session, "evaluate", [probe(78, [])]))
}

///|
fn assert_ax_polite_atomic_status(node : V, label : V) -> V {
  ignore(
    assert_(
      value(equal(get(node, "role"), value("status"))),
      value(
        text(label) +
        " AX role mismatch: " +
        text(call(global("JSON"), "stringify", [node])),
      ),
    ),
  )
  ignore(
    assert_(
      value(equal(get(get(node, "properties"), "live"), value("polite"))),
      value(
        text(label) +
        " AX live mode mismatch: " +
        text(call(global("JSON"), "stringify", [node])),
      ),
    ),
  )
  ignore(
    assert_(
      value(equal(get(get(node, "properties"), "atomic"), value(true))),
      value(
        text(label) +
        " AX atomic mode mismatch: " +
        text(call(global("JSON"), "stringify", [node])),
      ),
    ),
  )
  missing
}

///|
async fn run_skip_landmark_accessibility_case(session : V, viewport : V) -> V {
  let label = value(
    "shared shell skip " +
    text(get(viewport, "width")) +
    "x" +
    text(get(viewport, "height")),
  )

  let trace = list([])

  ignore(navigate_to_accessibility_home(session, viewport))
  let focused_skip = tab_to_test_id(
    session,
    value("skip-to-main"),
    trace,
    label,
    object([("maxSteps", value(1.0))]),
  )

  ignore(
    assert_(
      and_then(
        and_then(get(focused_skip, "focusVisible"), () => {
          get(focused_skip, "focusIndicator")
        }),
        () => get(focused_skip, "inViewport"),
      ),
      value(
        text(label) +
        " skip link has no visible focus treatment: " +
        text(call(global("JSON"), "stringify", [focused_skip])),
      ),
    ),
  )
  let screenshot = capture_desk_screenshot(
    session,
    value(
      "desk-accessibility-skip-" +
      text(get(viewport, "width")) +
      "x" +
      text(get(viewport, "height")),
    ),
    get(viewport, "width"),
    get(viewport, "height"),
  )

  let skip_ax = accessibility_node_for_selector(
    session,
    value("[data-testid=\"skip-to-main\"]"),
  )

  let navigation_selector = if equal(
      get(viewport, "navigation"),
      value("desktop"),
    ) {
    value(".primary-nav-desktop")
  } else {
    value(".primary-nav-compact")
  }

  let navigation_ax = accessibility_node_for_selector(
    session, navigation_selector,
  )

  ignore(
    assert_(
      and_then(value(equal(get(skip_ax, "role"), value("link"))), () => {
        value(equal(get(skip_ax, "name"), value("Skip to main content")))
      }),
      value(
        text(label) +
        " skip AX contract mismatch: " +
        text(call(global("JSON"), "stringify", [skip_ax])),
      ),
    ),
  )
  ignore(
    assert_(
      and_then(value(equal(get(navigation_ax, "role"), value("navigation"))), () => {
        value(equal(get(navigation_ax, "name"), value("Primary destinations")))
      }),
      value(
        text(label) +
        " navigation AX contract mismatch: " +
        text(call(global("JSON"), "stringify", [navigation_ax])),
      ),
    ),
  )
  ignore(
    activate_keyboard_focus(
      session,
      value("skip-to-main"),
      value("Enter"),
      trace,
      label,
    ),
  )
  ignore(
    wait_for(
      session,
      probe(79, []),
      value(text(label) + " main focus transfer"),
      missing,
    ),
  )
  let main_ax = accessibility_node_for_selector(
    session,
    value("#moondesk-main-content"),
  )

  let destination_ax = accessibility_node_for_selector(
    session,
    value("[data-testid=\"destination-announcement\"]"),
  )

  ignore(
    assert_(
      and_then(value(equal(get(main_ax, "role"), value("main"))), () => {
        value(equal(get(main_ax, "name"), value("Desk workspace")))
      }),
      value(
        text(label) +
        " main AX contract mismatch: " +
        text(call(global("JSON"), "stringify", [main_ax])),
      ),
    ),
  )
  ignore(
    assert_ax_polite_atomic_status(
      destination_ax,
      value(text(label) + " destination"),
    ),
  )
  let after_activation = shared_shell_dom_state(session)

  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            value(equal(get(after_activation, "mainCount"), value(1.0))),
            () => value(equal(get(after_activation, "mainIdCount"), value(1.0))),
          ),
          () => get(get(after_activation, "main"), "focused"),
        ),
        () => {
          value(
            equal(get(get(after_activation, "main"), "tabindex"), value("-1")),
          )
        },
      ),
      value(
        text(label) +
        " main contract mismatch: " +
        text(call(global("JSON"), "stringify", [after_activation])),
      ),
    ),
  )
  ignore(
    assert_(
      and_then(
        and_then(
          value(
            equal(get(after_activation, "visibleNavigationCount"), value(1.0)),
          ),
          () => value(!truth(get(after_activation, "horizontalOverflow"))),
        ),
        () => {
          value(
            equal(get(get(after_activation, "overlaps"), "length"), value(0.0)),
          )
        },
      ),
      value(
        text(label) +
        " geometry/navigation mismatch: " +
        text(call(global("JSON"), "stringify", [after_activation])),
      ),
    ),
  )
  ignore(
    assert_(
      if equal(get(viewport, "navigation"), value("desktop")) {
        call(get(after_activation, "visibleNavigationClass"), "includes", [
          value("primary-nav-desktop"),
        ])
      } else {
        call(get(after_activation, "visibleNavigationClass"), "includes", [
          value("primary-nav-compact"),
        ])
      },
      value(
        text(label) +
        " rendered the wrong navigation: " +
        text(call(global("JSON"), "stringify", [after_activation])),
      ),
    ),
  )
  ignore(
    dispatch_key(
      session,
      value("Tab"),
      value("Tab"),
      object([("shift", value(true))]),
    ),
  )
  ignore(wait_two_animation_frames(session))
  let reverse = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Shift+Tab from main"))]),
        object([("label", label)]),
        reverse,
      ]),
    ]),
  )
  ignore(
    assert_(
      and_then(
        and_then(
          and_then(get(reverse, "connected"), () => get(reverse, "visible")),
          () => get(reverse, "inViewport"),
        ),
        () => value(!truth(get(reverse, "disabled"))),
      ),
      value(
        text(label) +
        " reverse traversal is unusable: " +
        text(call(global("JSON"), "stringify", [reverse])),
      ),
    ),
  )
  ignore(dispatch_key(session, value("Tab"), value("Tab"), missing))
  ignore(wait_two_animation_frames(session))
  let forward = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Tab after reverse"))]),
        object([("label", label)]),
        forward,
      ]),
    ]),
  )
  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            and_then(get(forward, "connected"), () => get(forward, "visible")),
            () => get(forward, "inViewport"),
          ),
          () => value(!truth(get(forward, "disabled"))),
        ),
        () => value(!equal(get(forward, "key"), get(reverse, "key"))),
      ),
      value(
        text(label) +
        " forward traversal is trapped: " +
        text(
          call(global("JSON"), "stringify", [
            object([("reverse", reverse), ("forward", forward)]),
          ]),
        ),
      ),
    ),
  )
  object([
    ("kind", value("skip-landmark")),
    ("viewport", viewport),
    ("screenshot", screenshot),
    ("focusedSkip", focused_skip),
    ("afterActivation", after_activation),
    (
      "accessibility",
      object([
        ("skip", skip_ax),
        ("navigation", navigation_ax),
        ("main", main_ax),
        ("destination", destination_ax),
      ]),
    ),
    ("reverse", reverse),
    ("forward", forward),
    ("trace", trace),
  ])
}

///|
async fn activate_destination_by_keyboard(
  session : V,
  viewport : V,
  destination : V,
  trace : V,
  index : V,
) -> V {
  ignore(navigate_to_accessibility_home(session, viewport))
  ignore(
    tab_to_test_id(
      session,
      value("skip-to-main"),
      trace,
      value(text(get(destination, "label")) + " skip"),
      object([("maxSteps", value(1.0))]),
    ),
  )
  let testid = if equal(get(viewport, "navigation"), value("desktop")) {
    get(destination, "testid")
  } else {
    get(destination, "compactTestid")
  }

  if equal(get(viewport, "navigation"), value("compact")) {
    ignore(
      tab_to_test_id(
        session,
        value("primary-nav-summary"),
        trace,
        value(text(get(destination, "label")) + " compact summary"),
        object([("maxSteps", value(1.0))]),
      ),
    )
    ignore(
      activate_keyboard_focus(
        session,
        value("primary-nav-summary"),
        value(" "),
        trace,
        value(text(get(destination, "label")) + " compact summary"),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(80, []),
        value(text(get(destination, "label")) + " compact navigation open"),
        missing,
      ),
    )
  }
  ignore(
    tab_to_test_id(
      session,
      testid,
      trace,
      value(text(get(destination, "label")) + " destination"),
      object([("maxSteps", value(12.0))]),
    ),
  )
  ignore(
    activate_keyboard_focus(
      session,
      testid,
      if equal(value(number(index) % number(value(2.0))), value(0.0)) {
        value("Enter")
      } else {
        value(" ")
      },
      trace,
      value(text(get(destination, "label")) + " destination"),
    ),
  )
  ignore(
    wait_for(
      session,
      probe(81, [
        get(destination, "activity"),
        value(text(get(destination, "label")) + " workspace"),
        value(text(get(destination, "label")) + " destination."),
      ]),
      value(text(get(destination, "label")) + " route and announcement"),
      missing,
    ),
  )
  ignore(wait_two_animation_frames(session))
  missing
}

///|
async fn assert_destination_accessibility(
  session : V,
  viewport : V,
  destination : V,
) -> V {
  let state = shared_shell_dom_state(session)

  let selected_ids = if equal(get(viewport, "navigation"), value("desktop")) {
    list([get(destination, "testid"), get(destination, "compactTestid")])
  } else {
    list([get(destination, "testid"), get(destination, "compactTestid")])
  }

  ignore(
    assert_(
      and_then(
        and_then(value(equal(get(state, "mainCount"), value(1.0))), () => {
          value(equal(get(state, "mainIdCount"), value(1.0)))
        }),
        () => {
          value(
            equal(
              get(get(state, "main"), "name"),
              value(text(get(destination, "label")) + " workspace"),
            ),
          )
        },
      ),
      value(
        text(get(destination, "label")) +
        " main mismatch: " +
        text(call(global("JSON"), "stringify", [state])),
      ),
    ),
  )
  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            value(equal(get(get(state, "current"), "length"), value(2.0))),
            () => value(equal(get(get(state, "pressed"), "length"), value(2.0))),
          ),
          () => value(equal(get(get(state, "active"), "length"), value(2.0))),
        ),
        () => {
          call(selected_ids, "every", [
            value((id : V) => {
              and_then(
                and_then(call(get(state, "current"), "includes", [id]), () => {
                  call(get(state, "pressed"), "includes", [id])
                }),
                () => call(get(state, "active"), "includes", [id]),
              )
            }),
          ])
        },
      ),
      value(
        text(get(destination, "label")) +
        " selection mismatch: " +
        text(call(global("JSON"), "stringify", [state])),
      ),
    ),
  )
  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            and_then(
              method_if(get(get(state, "announcement"), "text"), "includes", [
                value(text(get(destination, "label")) + " destination."),
              ]),
              () => {
                method_if(get(get(state, "announcement"), "text"), "includes", [
                  value("Selected book: Research Alpha."),
                ])
              },
            ),
            () => {
              value(
                equal(get(get(state, "announcement"), "role"), value("status")),
              )
            },
          ),
          () => {
            value(
              equal(get(get(state, "announcement"), "live"), value("polite")),
            )
          },
        ),
        () => {
          value(equal(get(get(state, "announcement"), "atomic"), value("true")))
        },
      ),
      value(
        text(get(destination, "label")) +
        " announcement mismatch: " +
        text(call(global("JSON"), "stringify", [state])),
      ),
    ),
  )
  let expected_visible_navigation_count = value(1.0)

  ignore(
    assert_(
      and_then(
        and_then(
          value(
            equal(
              get(state, "visibleNavigationCount"),
              expected_visible_navigation_count,
            ),
          ),
          () => value(!truth(get(state, "horizontalOverflow"))),
        ),
        () => value(equal(get(get(state, "overlaps"), "length"), value(0.0))),
      ),
      value(
        text(get(destination, "label")) +
        " shell geometry mismatch: " +
        text(call(global("JSON"), "stringify", [state])),
      ),
    ),
  )
  let navigation_ax = accessibility_node_for_selector(
    session,
    if equal(get(viewport, "navigation"), value("desktop")) {
      value(".primary-nav-desktop")
    } else {
      value(".primary-nav-compact")
    },
  )

  let main_ax = accessibility_node_for_selector(
    session,
    value("#moondesk-main-content"),
  )

  let destination_ax = accessibility_node_for_selector(
    session,
    value("[data-testid=\"destination-announcement\"]"),
  )

  ignore(
    assert_(
      and_then(value(equal(get(navigation_ax, "role"), value("navigation"))), () => {
        value(equal(get(navigation_ax, "name"), value("Primary destinations")))
      }),
      value(
        text(get(destination, "label")) +
        " navigation AX mismatch: " +
        text(call(global("JSON"), "stringify", [navigation_ax])),
      ),
    ),
  )
  ignore(
    assert_(
      and_then(value(equal(get(main_ax, "role"), value("main"))), () => {
        value(
          equal(
            get(main_ax, "name"),
            value(text(get(destination, "label")) + " workspace"),
          ),
        )
      }),
      value(
        text(get(destination, "label")) +
        " main AX mismatch: " +
        text(call(global("JSON"), "stringify", [main_ax])),
      ),
    ),
  )
  ignore(
    assert_ax_polite_atomic_status(
      destination_ax,
      value(text(get(destination, "label")) + " destination"),
    ),
  )
  let mut selected_ax = null_value

  if equal(get(viewport, "navigation"), value("desktop")) {
    selected_ax = accessibility_node_for_selector(
      session,
      value("[data-testid=\"" + text(get(destination, "testid")) + "\"]"),
    )
    ignore(
      assert_(
        and_then(value(equal(get(selected_ax, "role"), value("button"))), () => {
          alternative(
            value(
              equal(get(get(selected_ax, "properties"), "pressed"), value(true)),
            ),
            () => {
              value(
                equal(
                  get(get(selected_ax, "properties"), "pressed"),
                  value("true"),
                ),
              )
            },
          )
        }),
        value(
          text(get(destination, "label")) +
          " selected button AX mismatch: " +
          text(call(global("JSON"), "stringify", [selected_ax])),
        ),
      ),
    )
  }
  object([
    ("destination", destination),
    ("state", state),
    (
      "accessibility",
      object([
        ("navigation", navigation_ax),
        ("main", main_ax),
        ("destination", destination_ax),
        ("selected", selected_ax),
      ]),
    ),
  ])
}

///|
async fn prove_search_state_announcements(session : V) -> V {
  let controller = pause_next_request(session, value("/api/search"))

  let search_pane_ready = wait(() => call(session, "evaluate", [probe(82, [])]))

  if !truth(search_pane_ready) {
    let opened = wait(() => call(session, "evaluate", [probe(83, [])]))

    ignore(assert_(opened, value("Pages Find control is missing")))
    ignore(
      wait_for(
        session,
        probe(82, []),
        value("Pages Find and Add search"),
        missing,
      ),
    )
  }
  let focused = wait(() => call(session, "evaluate", [probe(84, [])]))

  ignore(assert_(focused, value("Pages search input is missing")))
  ignore(
    wait(() => {
      call(session, "send", [
        value("Input.insertText"),
        object([("text", value("command-040-no-results"))]),
      ])
    }),
  )
  ignore(
    wait_for(
      session,
      probe(85, []),
      value("Pages search keyboard input"),
      missing,
    ),
  )
  ignore(wait(() => call(session, "evaluate", [probe(6, [])])))
  let submitted = wait(() => call(session, "evaluate", [probe(86, [])]))

  ignore(assert_(submitted, value("Pages search action is missing")))
  let paused = wait(() => call(controller, "wait", []))

  ignore(
    assert_(
      method_if(get(get(paused, "request"), "url"), "includes", [
        value("/api/search"),
      ]),
      value(
        "Pages search interception used the wrong request: " +
        text(call(global("JSON"), "stringify", [paused])),
      ),
    ),
  )
  ignore(
    wait_for(
      session,
      probe(87, []),
      value("Pages Loading accessibility state"),
      missing,
    ),
  )
  let loading = accessibility_node_for_selector(
    session,
    value("[data-testid=\"pages-search-state-announcement\"]"),
  )

  ignore(assert_ax_polite_atomic_status(loading, value("Pages Loading")))
  ignore(wait(() => call(controller, "fail", [])))
  ignore(
    wait_for(
      session,
      probe(88, []),
      value("Pages recoverable accessibility state"),
      missing,
    ),
  )
  let recoverable = accessibility_node_for_selector(
    session,
    value("[data-testid=\"pages-search-state-announcement\"]"),
  )

  ignore(
    assert_ax_polite_atomic_status(
      recoverable,
      value("Pages recoverable failure"),
    ),
  )
  let recoverable_dom = wait(() => call(session, "evaluate", [probe(89, [])]))

  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            call(get(recoverable_dom, "announcementText"), "includes", [
              value("Something went wrong"),
            ]),
            () => {
              value(
                !truth(
                  call(get(recoverable_dom, "announcementText"), "includes", [
                    value("Technical details"),
                  ]),
                ),
              )
            },
          ),
          () => {
            call(get(recoverable_dom, "panelText"), "includes", [
              value("Technical details"),
            ])
          },
        ),
        () => value(!truth(get(recoverable_dom, "technicalOpen"))),
      ),
      value(
        "Pages recoverable announcement leaked technical disclosure: " +
        text(call(global("JSON"), "stringify", [recoverable_dom])),
      ),
    ),
  )
  let retried = wait(() => call(session, "evaluate", [probe(86, [])]))

  ignore(assert_(retried, value("Pages retry control is missing")))
  ignore(
    wait_for(
      session,
      probe(90, []),
      value("Pages legitimate-zero accessibility state"),
      missing,
    ),
  )
  let legitimate_zero = accessibility_node_for_selector(
    session,
    value("[data-testid=\"pages-search-state-announcement\"]"),
  )

  ignore(
    assert_ax_polite_atomic_status(
      legitimate_zero,
      value("Pages legitimate zero"),
    ),
  )
  let expected_failed_request_problems = call(
    get(session, "pageProblems"),
    "filter",
    [
      value((problem : V) => {
        and_then(
          and_then(value(equal(get(problem, "kind"), value("log.error"))), () => {
            call(get(problem, "text"), "includes", [value("net::ERR_FAILED")])
          }),
          () => {
            value(
              equal(get(problem, "url"), get(get(paused, "request"), "url")),
            )
          },
        )
      }),
    ],
  )

  ignore(
    assert_(
      value(equal(get(expected_failed_request_problems, "length"), value(1.0))),
      value(
        "Pages failed-request proof produced unexpected browser diagnostics: " +
        text(call(global("JSON"), "stringify", [get(session, "pageProblems")])),
      ),
    ),
  )
  ignore(
    put(
      session,
      "pageProblems",
      call(get(session, "pageProblems"), "filter", [
        value((problem : V) => {
          value(
            !truth(
              call(expected_failed_request_problems, "includes", [problem]),
            ),
          )
        }),
      ]),
    ),
  )
  object([
    ("requestUrl", get(get(paused, "request"), "url")),
    (
      "expectedBrowserDiagnostic",
      get(expected_failed_request_problems, text(value(0.0))),
    ),
    (
      "states",
      list([
        object([("state", value("loading")), ("accessibility", loading)]),
        object([
          ("state", value("recoverable-error")),
          ("accessibility", recoverable),
          ("dom", recoverable_dom),
        ]),
        object([
          ("state", value("legitimate-zero")),
          ("accessibility", legitimate_zero),
        ]),
      ]),
    ),
  ])
}

///|
async fn run_destination_accessibility_case(session : V, viewport : V) -> V {
  let trace = list([])

  let routes = list([])

  for index = value(0.0)
      number(index) < number(get(shared_shell_destinations, "length"))
      index = add(index, value(1.0)) {
    let destination = get(shared_shell_destinations, text(index))

    let flow_composition = if equal(get(destination, "label"), value("Flow")) {
      install_screen_reader_flow_composition(session)
    } else {
      null_value
    }

    ignore(
      activate_destination_by_keyboard(
        session, viewport, destination, trace, index,
      ),
    )
    let route = assert_destination_accessibility(session, viewport, destination)

    if equal(get(viewport, "width"), value(1440.0)) &&
      equal(get(destination, "label"), value("Wiki")) {
      ignore(
        put(
          route,
          "stateTransitions",
          prove_search_state_announcements(session),
        ),
      )
    }
    ignore(call(routes, "push", [route]))
    ignore(wait(() => method_if(flow_composition, "close", [])))
  }
  let screenshot = capture_desk_screenshot(
    session,
    value(
      "desk-accessibility-destinations-" +
      text(get(viewport, "width")) +
      "x" +
      text(get(viewport, "height")),
    ),
    get(viewport, "width"),
    get(viewport, "height"),
  )

  ignore(
    call(session, "assertNoPageProblems", [
      value(
        "shared shell destination accessibility " +
        text(get(viewport, "width")) +
        "x" +
        text(get(viewport, "height")),
      ),
    ]),
  )
  object([
    ("kind", value("destination-announcements")),
    ("viewport", viewport),
    ("routeCount", get(routes, "length")),
    ("screenshot", screenshot),
    ("routes", routes),
    ("trace", trace),
  ])
}
