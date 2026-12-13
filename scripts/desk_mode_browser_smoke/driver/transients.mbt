///|
async fn begin_keyboard_case(
  session : V,
  viewport : V,
  url : V,
  ready_expression : V,
  label : V,
) -> V {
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
      call(session, "send", [value("Page.navigate"), object([("url", url)])])
    }),
  )
  ignore(
    wait_for(
      session,
      probe(199, [ready_expression]),
      value(text(label) + " rendered surface"),
      missing,
    ),
  )
  ignore(wait_two_animation_frames(session))
  let natural_focus = active_keyboard_focus(session)

  ignore(
    assert_(
      and_then(
        and_then(value(equal(get(natural_focus, "tag"), value("body"))), () => {
          value(equal(get(natural_focus, "index"), value(-number(value(1.0)))))
        }),
        () => value(equal(get(natural_focus, "owningTestid"), value(""))),
      ),
      add(
        value(text(label) + " did not begin at natural document focus: "),
        value(text(call(global("JSON"), "stringify", [natural_focus]))),
      ),
    ),
  )
  let navigation = keyboard_navigation_state(session, viewport)

  object([("naturalFocus", natural_focus), ("navigation", navigation)])
}

///|
async fn tab_to_owned_test_id(
  session : V,
  owning_testid : V,
  trace : V,
  label : V,
  argument_4 : V,
) -> V {
  let max_steps = defaulted(argument_4, () => value(180.0))
  let seen = construct(global("Set"), [])

  for step = value(1.0)
      number(step) <= number(max_steps)
      step = add(step, value(1.0)) {
    ignore(dispatch_key(session, value("Tab"), value("Tab"), missing))
    ignore(wait_two_animation_frames(session))
    let focus = active_keyboard_focus(session)

    ignore(
      call(trace, "push", [
        merge([
          object([("operation", value("Tab"))]),
          object([("step", step)]),
          focus,
        ]),
      ]),
    )
    ignore(
      assert_usable_keyboard_focus(
        focus,
        value(text(label) + " Tab " + text(step)),
      ),
    )
    if equal(get(focus, "owningTestid"), owning_testid) {
      return focus
    }
    ignore(
      assert_(
        value(!truth(call(seen, "has", [get(focus, "key")]))),
        value(
          text(label) +
          " cycled before " +
          text(owning_testid) +
          ": " +
          text(call(global("JSON"), "stringify", [trace])),
        ),
      ),
    )
    ignore(call(seen, "add", [get(focus, "key")]))
  }
  invalid(
    construct(global("Error"), [
      value(text(label) + " did not reach owned surface " + text(owning_testid)),
    ]),
  )
}

///|
async fn assert_keyboard_round_trip(
  session : V,
  trigger : V,
  trace : V,
  label : V,
) -> V {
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
      merge([object([("operation", value("Shift+Tab after restore"))]), reverse]),
    ]),
  )
  ignore(
    assert_usable_keyboard_focus(
      reverse,
      value(text(label) + " reverse traversal"),
    ),
  )
  ignore(
    assert_(
      value(!equal(get(reverse, "key"), get(trigger, "key"))),
      value(text(label) + " reverse traversal remained on the trigger"),
    ),
  )
  ignore(dispatch_key(session, value("Tab"), value("Tab"), missing))
  ignore(wait_two_animation_frames(session))
  let returned = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([object([("operation", value("Tab after reverse"))]), returned]),
    ]),
  )
  ignore(
    assert_usable_keyboard_focus(
      returned,
      value(text(label) + " forward traversal"),
    ),
  )
  ignore(
    assert_(
      value(equal(get(returned, "key"), get(trigger, "key"))),
      add(
        value(text(label) + " did not round-trip to its exact trigger: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("trigger", trigger),
                ("reverse", reverse),
                ("returned", returned),
              ]),
            ]),
          ),
        ),
      ),
    ),
  )
  object([("reverse", reverse), ("returned", returned)])
}

///|
async fn prove_disclosure_transient(session : V, argument_1 : V) -> V {
  let destructured_15 = argument_1
  let case_id = get(destructured_15, "caseId")
  let surface = get(destructured_15, "surface")
  let viewport = get(destructured_15, "viewport")
  let url = get(destructured_15, "url")
  let ready_expression = get(destructured_15, "readyExpression")
  let owning_testid = get(destructured_15, "owningTestid")
  let inner_testid = defaulted(get(destructured_15, "innerTestid"), () => {
    value("")
  })
  let activation_key = get(destructured_15, "activationKey")
  let label = value(text(case_id) + " " + text(surface))

  let trace = list([])

  let start = begin_keyboard_case(
    session, viewport, url, ready_expression, label,
  )

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Natural document focus"))]),
        get(start, "naturalFocus"),
      ]),
    ]),
  )
  let trigger = tab_to_owned_test_id(
    session, owning_testid, trace, label, missing,
  )

  ignore(
    assert_(
      and_then(value(equal(get(trigger, "tag"), value("summary"))), () => {
        value(!truth(get(trigger, "detailsOpen")))
      }),
      value(
        text(label) +
        " did not reach a closed summary: " +
        text(call(global("JSON"), "stringify", [trigger])),
      ),
    ),
  )
  ignore(
    dispatch_key(
      session,
      activation_key,
      if equal(activation_key, value(" ")) {
        value("Space")
      } else {
        value("Enter")
      },
      missing,
    ),
  )
  ignore(wait_two_animation_frames(session))
  let opened = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([
          (
            "operation",
            if equal(activation_key, value(" ")) {
              value("Space")
            } else {
              value("Enter")
            },
          ),
        ]),
        opened,
      ]),
    ]),
  )
  ignore(assert_usable_keyboard_focus(opened, value(text(label) + " open")))
  ignore(
    assert_(
      and_then(value(equal(get(opened, "key"), get(trigger, "key"))), () => {
        get(opened, "detailsOpen")
      }),
      add(
        value(text(label) + " did not open its exact owned disclosure: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([("trigger", trigger), ("opened", opened)]),
            ]),
          ),
        ),
      ),
    ),
  )
  let mut inner = null_value

  if !equal(inner_testid, value("")) {
    inner = tab_to_test_id(session, inner_testid, trace, label, missing)
    ignore(
      assert_usable_keyboard_focus(
        inner,
        value(text(label) + " first disclosed action"),
      ),
    )
    ignore(
      assert_(
        value(equal(get(inner, "detailsTestid"), owning_testid)),
        value(
          text(label) +
          " escaped its owned disclosure: " +
          text(call(global("JSON"), "stringify", [inner])),
        ),
      ),
    )
  }
  let screenshot = capture_desk_screenshot(
    session,
    value("desk-keyboard-transient-" + text(case_id)),
    get(viewport, "width"),
    get(viewport, "height"),
  )

  ignore(dispatch_key(session, value("Escape"), value("Escape"), missing))
  ignore(wait_two_animation_frames(session))
  let restored = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([object([("operation", value("Escape"))]), restored]),
    ]),
  )
  ignore(
    assert_usable_keyboard_focus(
      restored,
      value(text(label) + " Escape restoration"),
    ),
  )
  ignore(
    assert_(
      and_then(value(equal(get(restored, "key"), get(trigger, "key"))), () => {
        value(!truth(get(restored, "detailsOpen")))
      }),
      add(
        value(text(label) + " did not restore its exact trigger: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([("trigger", trigger), ("restored", restored)]),
            ]),
          ),
        ),
      ),
    ),
  )
  let round_trip = assert_keyboard_round_trip(session, trigger, trace, label)

  merge([
    object([("caseId", case_id)]),
    object([("kind", surface)]),
    object([("viewport", viewport)]),
    object([
      (
        "activationKey",
        if equal(activation_key, value(" ")) {
          value("Space")
        } else {
          value("Enter")
        },
      ),
    ]),
    object([("owningTestid", owning_testid)]),
    object([("innerTestid", inner_testid)]),
    object([("naturalFocus", get(start, "naturalFocus"))]),
    object([("navigation", get(start, "navigation"))]),
    object([("trigger", trigger)]),
    object([("opened", opened)]),
    object([("inner", inner)]),
    object([("restored", restored)]),
    round_trip,
    object([("screenshot", screenshot)]),
    object([("trace", trace)]),
  ])
}

///|
async fn prove_command_palette_transient(
  session : V,
  viewport : V,
  index : V,
) -> V {
  let case_id = value(
    "palette-" +
    text(get(viewport, "width")) +
    "x" +
    text(get(viewport, "height")),
  )

  let label = value(text(case_id) + " command palette")

  let trace = list([])

  let start = begin_keyboard_case(
    session,
    viewport,
    add(
      value(
        text(base_url) +
        "/?locale=en-US&activity=home&workspace=book-research-alpha&",
      ),
      value("keyboard_case=" + text(case_id)),
    ),
    probe(200, []),
    label,
  )

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Natural document focus"))]),
        get(start, "naturalFocus"),
      ]),
    ]),
  )
  let trigger_testid = if equal(get(viewport, "navigation"), value("desktop")) {
    value("command-palette-toggle")
  } else {
    value("primary-nav-summary")
  }

  let trigger = tab_to_test_id(session, trigger_testid, trace, label, missing)

  ignore(assert_usable_keyboard_focus(trigger, value(text(label) + " trigger")))
  let shortcut = if equal(value(number(index) % number(value(2.0))), value(0.0)) {
    object([("meta", value(true))])
  } else {
    object([("ctrl", value(true))])
  }

  ignore(dispatch_key(session, value("k"), value("KeyK"), shortcut))
  ignore(
    wait_for(
      session,
      probe(201, []),
      value(text(label) + " input autofocus"),
      missing,
    ),
  )
  let opened = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([
          (
            "operation",
            if truth(get(shortcut, "meta")) {
              value("Meta+K")
            } else {
              value("Control+K")
            },
          ),
        ]),
        opened,
      ]),
    ]),
  )
  ignore(
    assert_usable_keyboard_focus(opened, value(text(label) + " autofocus")),
  )
  ignore(
    assert_(
      value(equal(get(opened, "testid"), value("command-palette-input"))),
      value(text(label) + " did not autofocus the palette input"),
    ),
  )
  let semantics = accessibility_node_for_selector(
    session,
    value("[data-testid=\"command-palette-panel\"]"),
  )

  ignore(
    assert_(
      and_then(
        and_then(value(equal(get(semantics, "role"), value("dialog"))), () => {
          value(equal(get(semantics, "name"), value("Commands")))
        }),
        () => {
          alternative(
            value(
              equal(get(get(semantics, "properties"), "modal"), value(true)),
            ),
            () => {
              value(
                equal(get(get(semantics, "properties"), "modal"), value("true")),
              )
            },
          )
        },
      ),
      value(
        text(label) +
        " dialog semantics mismatch: " +
        text(call(global("JSON"), "stringify", [semantics])),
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
  let trapped_last = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Shift+Tab wraps to last"))]),
        trapped_last,
      ]),
    ]),
  )
  ignore(
    assert_usable_keyboard_focus(
      trapped_last,
      value(text(label) + " reverse trap"),
    ),
  )
  ignore(
    assert_(
      and_then(
        value(
          !equal(get(trapped_last, "testid"), value("command-palette-input")),
        ),
        () => {
          value(
            equal(
              get(trapped_last, "dialogTestid"),
              value("command-palette-panel"),
            ),
          )
        },
      ),
      value(
        text(label) +
        " reverse Tab escaped the dialog: " +
        text(call(global("JSON"), "stringify", [trapped_last])),
      ),
    ),
  )
  ignore(dispatch_key(session, value("Tab"), value("Tab"), missing))
  ignore(wait_two_animation_frames(session))
  let trapped_first = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Tab wraps to first"))]),
        trapped_first,
      ]),
    ]),
  )
  ignore(
    assert_usable_keyboard_focus(
      trapped_first,
      value(text(label) + " forward trap"),
    ),
  )
  ignore(
    assert_(
      value(equal(get(trapped_first, "testid"), value("command-palette-input"))),
      add(
        value(text(label) + " forward Tab did not wrap to the input: "),
        value(text(call(global("JSON"), "stringify", [trapped_first]))),
      ),
    ),
  )
  let screenshot = capture_desk_screenshot(
    session,
    value("desk-keyboard-transient-" + text(case_id)),
    get(viewport, "width"),
    get(viewport, "height"),
  )

  ignore(
    wait(() => {
      call(session, "send", [
        value("Input.insertText"),
        object([("text", value("typed shortcut guard"))]),
      ])
    }),
  )
  ignore(
    wait_for(
      session,
      probe(202, []),
      value(text(label) + " typed query"),
      missing,
    ),
  )
  let location_before_shortcut = wait(() => {
    call(session, "evaluate", [probe(203, [])])
  })

  ignore(dispatch_key(session, value("1"), value("Digit1"), shortcut))
  ignore(wait_two_animation_frames(session))
  let typing_guard = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([
          (
            "operation",
            if truth(get(shortcut, "meta")) {
              value("Meta+1 while typing")
            } else {
              value("Control+1 while typing")
            },
          ),
        ]),
        typing_guard,
      ]),
    ]),
  )
  let location_after_shortcut = wait(() => {
    call(session, "evaluate", [probe(203, [])])
  })

  ignore(
    assert_(
      if present(
          and_then(
            value(equal(location_after_shortcut, location_before_shortcut)),
            () => {
              value(
                equal(
                  get(typing_guard, "testid"),
                  value("command-palette-input"),
                ),
              )
            },
          ),
        ) {
        and_then(
          value(equal(location_after_shortcut, location_before_shortcut)),
          () => {
            value(
              equal(get(typing_guard, "testid"), value("command-palette-input")),
            )
          },
        )
      } else {
        wait(() => call(session, "evaluate", [probe(204, [])]))
      },
      add(
        value(text(label) + " fired an app shortcut while typing: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("locationBeforeShortcut", location_before_shortcut),
                ("locationAfterShortcut", location_after_shortcut),
                ("typingGuard", typing_guard),
              ]),
            ]),
          ),
        ),
      ),
    ),
  )
  ignore(dispatch_key(session, value("Escape"), value("Escape"), missing))
  ignore(
    wait_for(session, probe(205, []), value(text(label) + " close"), missing),
  )
  ignore(wait_two_animation_frames(session))
  let restored = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([object([("operation", value("Escape"))]), restored]),
    ]),
  )
  ignore(
    assert_usable_keyboard_focus(
      restored,
      value(text(label) + " Escape restoration"),
    ),
  )
  ignore(
    assert_(
      value(equal(get(restored, "key"), get(trigger, "key"))),
      add(
        value(text(label) + " did not restore its exact visible trigger: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([("trigger", trigger), ("restored", restored)]),
            ]),
          ),
        ),
      ),
    ),
  )
  let round_trip = assert_keyboard_round_trip(session, trigger, trace, label)

  merge([
    object([("caseId", case_id)]),
    object([("kind", value("command-palette"))]),
    object([("viewport", viewport)]),
    object([
      (
        "shortcut",
        if truth(get(shortcut, "meta")) {
          value("Meta+K")
        } else {
          value("Control+K")
        },
      ),
    ]),
    object([("naturalFocus", get(start, "naturalFocus"))]),
    object([("navigation", get(start, "navigation"))]),
    object([("trigger", trigger)]),
    object([("opened", opened)]),
    object([("semantics", semantics)]),
    object([("trappedLast", trapped_last)]),
    object([("trappedFirst", trapped_first)]),
    object([("typingGuard", typing_guard)]),
    object([("restored", restored)]),
    round_trip,
    object([("screenshot", screenshot)]),
    object([("trace", trace)]),
  ])
}

///|
fn command061_session_fixture() -> V {
  object([
    ("id", value("command061-keyboard-session")),
    ("workspace_id", value("book-research-alpha")),
    ("workspace_name", value("Research Alpha")),
    (
      "cwd",
      call(path, "join", [fixture_root, value("books"), value("research-alpha")]),
    ),
    ("source", value("moonclaw")),
    (
      "mooncode_runtime_session_id",
      value("runtime-command061-keyboard-session"),
    ),
    ("title", value("Keyboard focus proof")),
    ("model", value("codex/gpt-5.6-sol")),
    ("status", value("idle")),
    ("queued_count", value(0.0)),
    (
      "mooncode_summary",
      object([
        ("event_count", value(0.0)),
        ("verified_test_count", value(0.0)),
        ("pending_diff_count", value(0.0)),
      ]),
    ),
    ("archived", value(false)),
  ])
}

///|
async fn install_command061_session_substitution(session : V) -> V {
  let fixture = command061_session_fixture()

  let records = list([])

  let mut failure = null_value

  let listener = value((params : V) => {
    let url = construct(global("URL"), [get(get(params, "request"), "url")])

    if !truth(
        call(get(url, "pathname"), "startsWith", [
          value("/api/mooncode/sessions"),
        ]),
      ) {
      return missing
    }
    ignore(
      call(
        invoke(
          value(() => {
            promise(() => {
              let mut body = missing

              if equal(get(url, "pathname"), value("/api/mooncode/sessions")) {
                body = if equal(
                    call(get(url, "searchParams"), "get", [value("scope")]),
                    value("archived"),
                  ) {
                  list([])
                } else {
                  list([fixture])
                }
              } else if equal(
                  get(url, "pathname"),
                  value(
                    "/api/mooncode/sessions/" +
                    text(get(fixture, "id")) +
                    "/watch",
                  ),
                ) {
                body = object([
                  ("kind", value("moonsuite-conversation-watch")),
                  ("contract_id", value("moonsuite-conversation-watch.v1")),
                  ("session_id", get(fixture, "id")),
                  ("revision", value(0.0)),
                  ("next_sequence", value(0.0)),
                  ("changed", value(false)),
                  ("heartbeat", value(true)),
                  ("terminal", value(false)),
                  ("retry_after_ms", value(60000.0)),
                ])
              } else {
                body = fixture
              }
              ignore(
                wait(() => {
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
              ignore(
                call(records, "push", [
                  object([
                    ("pathname", get(url, "pathname")),
                    (
                      "format",
                      alternative(
                        call(get(url, "searchParams"), "get", [value("format")]),
                        () => value(""),
                      ),
                    ),
                    (
                      "scope",
                      alternative(
                        call(get(url, "searchParams"), "get", [value("scope")]),
                        () => value("active"),
                      ),
                    ),
                  ]),
                ]),
              )
              missing
            })
          }),
          [],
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
                ("urlPattern", value("*/api/mooncode/sessions*")),
                ("requestStage", value("Request")),
              ]),
            ]),
          ),
        ]),
      ])
    }),
  )
  object([
    ("fixture", fixture),
    ("records", records),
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
async fn prove_session_menu_transient(
  session : V,
  viewport : V,
  index : V,
  session_records : V,
) -> V {
  let case_id = value(
    "session-menu-" +
    text(get(viewport, "width")) +
    "x" +
    text(get(viewport, "height")),
  )

  let label = value(text(case_id) + " Code session actions")

  let trace = list([])

  let start = begin_keyboard_case(
    session,
    viewport,
    add(
      value(
        text(base_url) +
        "/?locale=en-US&activity=code&workspace=book-research-alpha&",
      ),
      value("keyboard_case=" + text(case_id)),
    ),
    probe(206, []),
    label,
  )

  let _ : Unit = ignore(
    wait_for(
      session,
      probe(207, []),
      value(text(label) + " deterministic session menu"),
      value(5000.0),
    ),
  ) catch {
    caught_problem => {
      let error = error_value(caught_problem)
      let diagnostic = wait(() => call(session, "evaluate", [probe(208, [])]))

      return invalid(
        construct(global("Error"), [
          add(
            value(
              text(get(error, "message")) +
              "; diagnostic=" +
              text(call(global("JSON"), "stringify", [diagnostic])) +
              "; ",
            ),
            value(
              "requests=" +
              text(call(global("JSON"), "stringify", [session_records])),
            ),
          ),
        ]),
      )
    }
  }
  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Natural document focus"))]),
        get(start, "naturalFocus"),
      ]),
    ]),
  )
  let trigger = tab_to_test_id(
    session,
    value("mooncode-session-menu"),
    trace,
    label,
    missing,
  )

  ignore(assert_usable_keyboard_focus(trigger, value(text(label) + " trigger")))
  ignore(
    assert_(
      value(!truth(get(trigger, "detailsOpen"))),
      value(text(label) + " began open"),
    ),
  )
  let activation_key = if equal(
      value(number(index) % number(value(2.0))),
      value(0.0),
    ) {
    value(" ")
  } else {
    value("Enter")
  }

  ignore(
    dispatch_key(
      session,
      activation_key,
      if equal(activation_key, value(" ")) {
        value("Space")
      } else {
        value("Enter")
      },
      missing,
    ),
  )
  ignore(wait_two_animation_frames(session))
  let opened = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([
          (
            "operation",
            if equal(activation_key, value(" ")) {
              value("Space")
            } else {
              value("Enter")
            },
          ),
        ]),
        opened,
      ]),
    ]),
  )
  ignore(assert_usable_keyboard_focus(opened, value(text(label) + " open")))
  ignore(
    assert_(
      and_then(value(equal(get(opened, "key"), get(trigger, "key"))), () => {
        get(opened, "detailsOpen")
      }),
      value(text(label) + " did not open while retaining its trigger"),
    ),
  )
  ignore(dispatch_key(session, value("Tab"), value("Tab"), missing))
  ignore(wait_two_animation_frames(session))
  let rename = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([object([("operation", value("Tab to Rename"))]), rename]),
    ]),
  )
  ignore(assert_usable_keyboard_focus(rename, value(text(label) + " Rename")))
  ignore(
    assert_(
      and_then(
        value(equal(get(rename, "testid"), value("mooncode-session-rename"))),
        () => {
          value(
            equal(
              get(rename, "detailsSummaryTestid"),
              value("mooncode-session-menu"),
            ),
          )
        },
      ),
      value(
        text(label) +
        " did not reach Rename first: " +
        text(call(global("JSON"), "stringify", [rename])),
      ),
    ),
  )
  let screenshot = capture_desk_screenshot(
    session,
    value("desk-keyboard-transient-" + text(case_id)),
    get(viewport, "width"),
    get(viewport, "height"),
  )

  ignore(dispatch_key(session, value("Escape"), value("Escape"), missing))
  ignore(wait_two_animation_frames(session))
  let restored = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([object([("operation", value("Escape"))]), restored]),
    ]),
  )
  ignore(
    assert_usable_keyboard_focus(
      restored,
      value(text(label) + " Escape restoration"),
    ),
  )
  ignore(
    assert_(
      and_then(value(equal(get(restored, "key"), get(trigger, "key"))), () => {
        value(!truth(get(restored, "detailsOpen")))
      }),
      add(
        value(text(label) + " did not restore its exact trigger: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([("trigger", trigger), ("restored", restored)]),
            ]),
          ),
        ),
      ),
    ),
  )
  let round_trip = assert_keyboard_round_trip(session, trigger, trace, label)

  merge([
    object([("caseId", case_id)]),
    object([("kind", value("session-action-menu"))]),
    object([("viewport", viewport)]),
    object([
      (
        "activationKey",
        if equal(activation_key, value(" ")) {
          value("Space")
        } else {
          value("Enter")
        },
      ),
    ]),
    object([("naturalFocus", get(start, "naturalFocus"))]),
    object([("navigation", get(start, "navigation"))]),
    object([("trigger", trigger)]),
    object([("opened", opened)]),
    object([("rename", rename)]),
    object([("restored", restored)]),
    round_trip,
    object([("screenshot", screenshot)]),
    object([("trace", trace)]),
  ])
}

///|
async fn prove_compact_navigation_transient(
  session : V,
  viewport : V,
  index : V,
) -> V {
  let case_id = value(
    "compact-navigation-" +
    text(get(viewport, "width")) +
    "x" +
    text(get(viewport, "height")),
  )

  let label = value(text(case_id) + " primary navigation")

  let trace = list([])

  let start = begin_keyboard_case(
    session,
    viewport,
    add(
      value(
        text(base_url) +
        "/?locale=en-US&activity=home&workspace=book-research-alpha&",
      ),
      value("keyboard_case=" + text(case_id)),
    ),
    probe(200, []),
    label,
  )

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Natural document focus"))]),
        get(start, "naturalFocus"),
      ]),
    ]),
  )
  let trigger = tab_to_test_id(
    session,
    value("primary-nav-summary"),
    trace,
    label,
    missing,
  )

  ignore(assert_usable_keyboard_focus(trigger, value(text(label) + " trigger")))
  let activation_key = if equal(
      value(number(index) % number(value(2.0))),
      value(0.0),
    ) {
    value("Enter")
  } else {
    value(" ")
  }

  ignore(
    dispatch_key(
      session,
      activation_key,
      if equal(activation_key, value(" ")) {
        value("Space")
      } else {
        value("Enter")
      },
      missing,
    ),
  )
  ignore(wait_two_animation_frames(session))
  let opened = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([
          (
            "operation",
            if equal(activation_key, value(" ")) {
              value("Space")
            } else {
              value("Enter")
            },
          ),
        ]),
        opened,
      ]),
    ]),
  )
  ignore(assert_usable_keyboard_focus(opened, value(text(label) + " open")))
  ignore(
    assert_(
      and_then(value(equal(get(opened, "key"), get(trigger, "key"))), () => {
        get(opened, "detailsOpen")
      }),
      value(text(label) + " did not open while retaining its trigger"),
    ),
  )
  let destination = tab_to_test_id(
    session,
    value("compact-mode-wiki"),
    trace,
    label,
    missing,
  )

  ignore(
    assert_usable_keyboard_focus(
      destination,
      value(text(label) + " Wiki destination"),
    ),
  )
  ignore(
    assert_(
      and_then(
        value(
          equal(
            get(destination, "detailsSummaryTestid"),
            value("primary-nav-summary"),
          ),
        ),
        () => get(destination, "detailsOpen"),
      ),
      add(
        value(text(label) + " Wiki destination escaped the open navigation: "),
        value(text(call(global("JSON"), "stringify", [destination]))),
      ),
    ),
  )
  let screenshot = capture_desk_screenshot(
    session,
    value("desk-keyboard-transient-" + text(case_id)),
    get(viewport, "width"),
    get(viewport, "height"),
  )

  ignore(dispatch_key(session, value("Escape"), value("Escape"), missing))
  ignore(wait_two_animation_frames(session))
  let restored = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([object([("operation", value("Escape"))]), restored]),
    ]),
  )
  ignore(
    assert_usable_keyboard_focus(
      restored,
      value(text(label) + " Escape restoration"),
    ),
  )
  ignore(
    assert_(
      and_then(value(equal(get(restored, "key"), get(trigger, "key"))), () => {
        value(!truth(get(restored, "detailsOpen")))
      }),
      value(text(label) + " did not restore its exact visible compact trigger"),
    ),
  )
  let round_trip = assert_keyboard_round_trip(session, trigger, trace, label)

  merge([
    object([("caseId", case_id)]),
    object([("kind", value("compact-primary-navigation"))]),
    object([("viewport", viewport)]),
    object([
      (
        "activationKey",
        if equal(activation_key, value(" ")) {
          value("Space")
        } else {
          value("Enter")
        },
      ),
    ]),
    object([("naturalFocus", get(start, "naturalFocus"))]),
    object([("navigation", get(start, "navigation"))]),
    object([("trigger", trigger)]),
    object([("opened", opened)]),
    object([("destination", destination)]),
    object([("restored", restored)]),
    round_trip,
    object([("screenshot", screenshot)]),
    object([("trace", trace)]),
  ])
}

///|
async fn verify_keyboard_transients() -> V {
  let session = connect(cdp_port)

  let cases = list([])

  let _ : Unit = {
    defer ignore(call(session, "close", []))
    ignore(wait(() => call(session, "send", [value("Page.enable")])))
    ignore(enable_page_problem_capture(session))
    ignore(set_english_locale(session))
    for entry_16 in entries(call(keyboard_transient_viewports, "entries", [])) {
      let destructured_17 = entry_16
      let index = get(destructured_17, "0")
      let viewport = get(destructured_17, "1")
      ignore(
        call(cases, "push", [
          prove_disclosure_transient(
            session,
            object([
              (
                "caseId",
                value(
                  "home-storage-" +
                  text(get(viewport, "width")) +
                  "x" +
                  text(get(viewport, "height")),
                ),
              ),
              ("surface", value("home-storage-disclosure")),
              ("viewport", viewport),
              (
                "url",
                add(
                  value(
                    text(base_url) +
                    "/?locale=en-US&activity=home&workspace=book-research-alpha&",
                  ),
                  value(
                    "keyboard_case=home-storage-" +
                    text(get(viewport, "width")) +
                    "x" +
                    text(get(viewport, "height")),
                  ),
                ),
              ),
              ("readyExpression", probe(200, [])),
              ("owningTestid", value("desk-library-storage-details")),
              ("innerTestid", value("desk-change-library-folder")),
              (
                "activationKey",
                if equal(value(number(index) % number(value(2.0))), value(0.0)) {
                  value(" ")
                } else {
                  value("Enter")
                },
              ),
            ]),
          ),
        ]),
      )
    }
    let capability_case = call(capability_rendered_cases, "find", [
      value((item : V) => value(equal(get(item, "id"), value("not-installed")))),
    ])

    ignore(
      assert_(
        capability_case,
        value("Command 061 capability fixture is missing"),
      ),
    )
    let capability = install_capability_response_substitution(
      session, capability_case,
    )

    let _ : Unit = {
      defer @async.protect_from_cancel(() => {
        ignore(wait(() => call(capability, "close", [])))
      })
      for entry_18 in entries(call(keyboard_transient_viewports, "entries", [])) {
        let destructured_19 = entry_18
        let index = get(destructured_19, "0")
        let viewport = get(destructured_19, "1")
        ignore(
          call(cases, "push", [
            prove_disclosure_transient(
              session,
              object([
                (
                  "caseId",
                  value(
                    "code-setup-" +
                    text(get(viewport, "width")) +
                    "x" +
                    text(get(viewport, "height")),
                  ),
                ),
                ("surface", value("code-setup-disclosure")),
                ("viewport", viewport),
                (
                  "url",
                  add(
                    value(
                      text(base_url) +
                      "/?locale=en-US&activity=home&workspace=book-research-alpha&",
                    ),
                    value(
                      "keyboard_case=code-setup-" +
                      text(get(viewport, "width")) +
                      "x" +
                      text(get(viewport, "height")),
                    ),
                  ),
                ),
                ("readyExpression", probe(209, [])),
                ("owningTestid", value("code-assistance-technical-details")),
                (
                  "activationKey",
                  if equal(
                      value(number(index) % number(value(2.0))),
                      value(0.0),
                    ) {
                    value("Enter")
                  } else {
                    value(" ")
                  },
                ),
              ]),
            ),
          ]),
        )
      }
    }
    for entry_20 in entries(call(keyboard_transient_viewports, "entries", [])) {
      let destructured_21 = entry_20
      let index = get(destructured_21, "0")
      let viewport = get(destructured_21, "1")
      ignore(
        call(cases, "push", [
          prove_command_palette_transient(session, viewport, index),
        ]),
      )
    }
    let session_substitution = install_command061_session_substitution(session)

    let _ : Unit = {
      defer @async.protect_from_cancel(() => {
        ignore(wait(() => call(session_substitution, "close", [])))
      })
      for entry_22 in entries(call(keyboard_transient_viewports, "entries", [])) {
        let destructured_23 = entry_22
        let index = get(destructured_23, "0")
        let viewport = get(destructured_23, "1")
        ignore(
          call(cases, "push", [
            prove_session_menu_transient(
              session,
              viewport,
              index,
              get(session_substitution, "records"),
            ),
          ]),
        )
      }
      ignore(
        assert_(
          call(get(session_substitution, "records"), "some", [
            value((record : V) => {
              and_then(
                value(
                  equal(
                    get(record, "pathname"),
                    value("/api/mooncode/sessions"),
                  ),
                ),
                () => value(equal(get(record, "scope"), value("active"))),
              )
            }),
          ]),
          add(
            value(
              "Command 061 session substitution did not serve the active listing: ",
            ),
            value(
              text(
                call(global("JSON"), "stringify", [
                  get(session_substitution, "records"),
                ]),
              ),
            ),
          ),
        ),
      )
    }
    for
      entry_24 in entries(
        call(
          call(keyboard_transient_viewports, "filter", [
            value((item : V) => {
              value(equal(get(item, "navigation"), value("compact")))
            }),
          ]),
          "entries",
          [],
        ),
      ) {
      let destructured_25 = entry_24
      let index = get(destructured_25, "0")
      let viewport = get(destructured_25, "1")
      ignore(
        call(cases, "push", [
          prove_compact_navigation_transient(session, viewport, index),
        ]),
      )
    }
    let expected_counts = object([
      ("home-storage-disclosure", value(4.0)),
      ("code-setup-disclosure", value(4.0)),
      ("command-palette", value(4.0)),
      ("session-action-menu", value(4.0)),
      ("compact-primary-navigation", value(2.0)),
    ])

    let actual_counts = call(global("Object"), "fromEntries", [
      call(call(global("Object"), "keys", [expected_counts]), "map", [
        value((kind_ : V) => {
          list([
            kind_,
            get(
              call(cases, "filter", [
                value((item : V) => value(equal(get(item, "kind"), kind_))),
              ]),
              "length",
            ),
          ])
        }),
      ]),
    ])

    ignore(
      assert_(
        and_then(value(equal(get(cases, "length"), value(18.0))), () => {
          call(call(global("Object"), "entries", [expected_counts]), "every", [
            value((argument_0 : V) => {
              let destructured_26 = argument_0
              let kind_ = get(destructured_26, "0")
              let count = get(destructured_26, "1")
              value(equal(get(actual_counts, text(kind_)), count))
            }),
          ])
        }),
        add(
          value("Command 061 proof has the wrong matrix: "),
          value(
            text(
              call(global("JSON"), "stringify", [
                object([
                  ("expectedCounts", expected_counts),
                  ("actualCounts", actual_counts),
                  ("count", get(cases, "length")),
                ]),
              ]),
            ),
          ),
        ),
      ),
    )
    let unique = construct(global("Set"), [
      call(cases, "map", [value((item : V) => get(item, "caseId"))]),
    ])

    ignore(
      assert_(
        value(equal(get(unique, "size"), get(cases, "length"))),
        value(
          "Command 061 proof has duplicate cases: " +
          text(
            call(global("JSON"), "stringify", [list(spread([as_array(unique)]))]),
          ),
        ),
      ),
    )
    ignore(
      assert_(
        call(cases, "every", [
          value((item : V) => {
            and_then(
              and_then(
                and_then(get(item, "screenshot"), () => {
                  call(fs, "existsSync", [get(item, "screenshot")])
                }),
                () => {
                  value(
                    equal(
                      get(get(item, "restored"), "key"),
                      get(get(item, "trigger"), "key"),
                    ),
                  )
                },
              ),
              () => {
                value(
                  equal(
                    get(get(item, "returned"), "key"),
                    get(get(item, "trigger"), "key"),
                  ),
                )
              },
            )
          }),
        ]),
        value("Command 061 proof has incomplete screenshot or focus evidence"),
      ),
    )
    ignore(
      call(session, "assertNoPageProblems", [
        value("Command 061 keyboard transient matrix"),
      ]),
    )
    let proof_path = call(path, "join", [
      fixture_root,
      value("desk-page-keyboard-transient-proof.v1.json"),
    ])

    ignore(
      call(fs, "writeFileSync", [
        proof_path,
        add(
          call(global("JSON"), "stringify", [
            object([
              ("kind", value("moondesk-page-keyboard-transient-proof.v1")),
              ("caseCount", get(cases, "length")),
              ("expectedCounts", expected_counts),
              ("actualCounts", actual_counts),
              ("viewports", keyboard_transient_viewports),
              ("screenshotCount", get(cases, "length")),
              ("cases", cases),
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
        value("Page keyboard transient proof: " + text(proof_path)),
      ]),
    )
  }
  missing
}
