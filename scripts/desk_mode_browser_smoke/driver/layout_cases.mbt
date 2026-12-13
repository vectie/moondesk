///|
async fn run_accessibility() -> V {
  let session = connect(cdp_port)

  let _ : Unit = {
    defer ignore(call(session, "close", []))
    ignore(enable_page_problem_capture(session))
    ignore(set_english_locale(session))
    let skip_cases = list([])

    for viewport in entries(shared_shell_accessibility_viewports) {
      ignore(
        call(skip_cases, "push", [
          run_skip_landmark_accessibility_case(session, viewport),
        ]),
      )
    }
    let destination_cases = list([])

    for
      viewport in entries(
        list([
          get(shared_shell_accessibility_viewports, text(value(0.0))),
          get(shared_shell_accessibility_viewports, text(value(2.0))),
        ]),
      ) {
      ignore(
        call(destination_cases, "push", [
          run_destination_accessibility_case(session, viewport),
        ]),
      )
    }
    let state_transition_count = get(
      call(
        call(destination_cases, "flatMap", [
          value((item : V) => get(item, "routes")),
        ]),
        "flatMap",
        [
          value((item : V) => {
            or_else(get(get(item, "stateTransitions"), "states"), () => list([]))
          }),
        ],
      ),
      "length",
    )

    ignore(
      assert_(
        value(equal(get(skip_cases, "length"), value(4.0))),
        value("Accessibility proof requires four skip cases"),
      ),
    )
    ignore(
      assert_(
        and_then(value(equal(get(destination_cases, "length"), value(2.0))), () => {
          call(destination_cases, "every", [
            value((item : V) => {
              value(equal(get(item, "routeCount"), value(5.0)))
            }),
          ])
        }),
        value("Accessibility proof requires two five-destination cases"),
      ),
    )
    ignore(
      assert_(
        value(equal(state_transition_count, value(3.0))),
        value(
          "Accessibility proof requires three typed state transitions: " +
          text(state_transition_count),
        ),
      ),
    )
    let proof_path = call(path, "join", [
      fixture_root,
      value("desk-shared-shell-accessibility-proof.json"),
    ])

    ignore(
      call(fs, "writeFileSync", [
        proof_path,
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("kind", value("moondesk-shared-shell-accessibility-proof.v1")),
                ("skipCaseCount", get(skip_cases, "length")),
                ("destinationCaseCount", get(destination_cases, "length")),
                (
                  "routeCaseCount",
                  call(destination_cases, "reduce", [
                    value((count : V, item : V) => {
                      add(count, get(item, "routeCount"))
                    }),
                    value(0.0),
                  ]),
                ),
                ("stateTransitionCount", state_transition_count),
                ("skipCases", skip_cases),
                ("destinationCases", destination_cases),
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
      call(global("console"), "log", [
        value("Shared shell accessibility proof: " + text(proof_path)),
      ]),
    )
    ignore(
      call(session, "assertNoPageProblems", [
        value("shared shell accessibility"),
      ]),
    )
  }
  missing
}

///|
async fn run_phase8_layout() -> V {
  let viewport = object([
    ("width", value(844.0)),
    ("height", value(390.0)),
    ("orientation", value("short-landscape")),
  ])

  let routes = list([
    merge([
      get(shared_shell_destinations, text(value(0.0))),
      object([("action", value("[data-testid=desk-refresh]"))]),
    ]),
    merge([
      get(shared_shell_destinations, text(value(1.0))),
      object([
        (
          "action",
          value(
            "[data-testid=wiki-new-note],[data-testid=pages-search-state-action],#moondesk-main-content button.secondary-button",
          ),
        ),
      ]),
    ]),
    merge([
      get(shared_shell_destinations, text(value(2.0))),
      object([("action", value("[data-testid=mooncode-new-session]"))]),
    ]),
    merge([
      get(shared_shell_destinations, text(value(3.0))),
      object([
        (
          "action",
          value(
            "[data-testid=moonflow-prepare-selected],#moondesk-main-content button.secondary-button",
          ),
        ),
      ]),
    ]),
    merge([
      get(shared_shell_destinations, text(value(4.0))),
      object([
        (
          "action",
          value("[data-testid=pack-open],[data-testid=pack-home-refresh]"),
        ),
      ]),
    ]),
    object([
      ("label", value("Runs")),
      ("activity", value("runs")),
      (
        "action",
        value("[data-testid=runs-refresh],[data-testid=wiki-tab-runs]"),
      ),
    ]),
    object([
      ("label", value("Review")),
      ("activity", value("review")),
      (
        "action",
        value(
          "[data-testid=review-state-panel] button.secondary-button,#moondesk-main-content button.secondary-button",
        ),
      ),
    ]),
    object([
      ("label", value("Publish")),
      ("activity", value("publish")),
      (
        "action",
        value("[data-testid=publish-refresh],[data-testid=wiki-tab-publish]"),
      ),
    ]),
  ])

  let cases = list([])

  for route in entries(routes) {
    let page = create_page_session(cdp_port)

    let session = get(page, "session")

    let _ : Unit = {
      defer @async.protect_from_cancel(() => {
        ignore(wait(() => call(page, "close", [])))
      })
      let expected_label = if equal(get(route, "label"), value("Wiki")) {
        value("Wiki")
      } else {
        get(route, "label")
      }

      ignore(wait(() => call(session, "send", [value("Page.bringToFront")])))
      ignore(enable_page_problem_capture(session))
      ignore(set_english_locale(session))
      ignore(
        wait(() => {
          call(session, "send", [
            value("Emulation.setEmulatedMedia"),
            object([
              (
                "features",
                list([
                  object([
                    ("name", value("prefers-reduced-motion")),
                    ("value", value("reduce")),
                  ]),
                ]),
              ),
            ]),
          ])
        }),
      )
      ignore(
        set_viewport(
          session,
          get(viewport, "width"),
          get(viewport, "height"),
          value(false),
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
                  "/?locale=en-US&activity=" +
                  text(get(route, "activity")) +
                  "&workspace=book-research-alpha",
                ),
              ),
            ]),
          ])
        }),
      )
      ignore(
        wait_for(
          session,
          probe(98, [
            add(expected_label, value(" workspace")),
            call(global("JSON"), "stringify", [
              list([
                value("Desk"),
                value("Wiki"),
                value("Code"),
                value("Flow"),
                value("Packs"),
              ]),
            ]),
            add(expected_label, value(" destination")),
          ]),
          value(
            "Phase 8 " + text(get(route, "label")) + " short-landscape route",
          ),
          missing,
        ),
      )
      let paint_settlement = wait(() => {
        call(session, "evaluate", [
          probe(99, [
            get(route, "action"),
            add(expected_label, value(" workspace")),
          ]),
        ])
      })

      ignore(
        assert_(
          and_then(
            and_then(
              and_then(get(paint_settlement, "routeReady"), () => {
                get(paint_settlement, "actionReady")
              }),
              () => get(paint_settlement, "painted"),
            ),
            () => {
              value(
                number(get(paint_settlement, "consistentFrames")) >=
                number(value(3.0)),
              )
            },
          ),
          value(
            text(get(route, "label")) +
            " did not reach a stable painted frame: " +
            text(call(global("JSON"), "stringify", [paint_settlement])),
          ),
        ),
      )
      let geometry = wait(() => {
        call(session, "evaluate", [probe(100, [get(route, "action")])])
      })

      ignore(
        assert_(
          get(geometry, "reducedMotion"),
          value(text(get(route, "label")) + " did not emulate reduced motion"),
        ),
      )
      ignore(
        assert_(
          value(equal(get(geometry, "animated"), value(0.0))),
          value(
            text(get(route, "label")) +
            " retained animation/transition: " +
            text(call(global("JSON"), "stringify", [geometry])),
          ),
        ),
      )
      ignore(
        assert_(
          value(
            number(get(geometry, "documentWidth")) <=
            number(add(get(viewport, "width"), value(1.0))),
          ),
          value(
            text(get(route, "label")) +
            " horizontally overflows: " +
            text(call(global("JSON"), "stringify", [geometry])),
          ),
        ),
      )
      ignore(
        assert_(
          value(equal(get(get(geometry, "overlaps"), "length"), value(0.0))),
          value(
            text(get(route, "label")) +
            " panes overlap: " +
            text(call(global("JSON"), "stringify", [geometry])),
          ),
        ),
      )
      ignore(
        assert_(
          value(
            equal(
              call(global("JSON"), "stringify", [get(geometry, "navigation")]),
              call(global("JSON"), "stringify", [
                list([
                  value("Desk"),
                  value("Wiki"),
                  value("Code"),
                  value("Flow"),
                  value("Packs"),
                ]),
              ]),
            ),
          ),
          value(
            text(get(route, "label")) +
            " navigation was not stable: " +
            text(call(global("JSON"), "stringify", [geometry])),
          ),
        ),
      )
      ignore(
        assert_(
          and_then(
            and_then(get(geometry, "primary"), () => {
              value(
                number(get(get(get(geometry, "primary"), "rect"), "top")) <
                number(get(viewport, "height")),
              )
            }),
            () => {
              value(
                number(get(get(get(geometry, "primary"), "rect"), "bottom")) >
                number(value(0.0)),
              )
            },
          ),
          value(
            text(get(route, "label")) +
            " has no reachable primary action: " +
            text(call(global("JSON"), "stringify", [geometry])),
          ),
        ),
      )
      ignore(wait(() => call(session, "send", [value("Page.bringToFront")])))
      ignore(wait_two_animation_frames(session))
      let screenshot = capture_desk_screenshot(
        session,
        value(
          "phase8-" + text(get(route, "activity")) + "-844x390-reduced-motion",
        ),
        value(844.0),
        value(390.0),
      )

      ignore(
        call(cases, "push", [
          object([
            ("route", get(route, "label")),
            ("activity", get(route, "activity")),
            ("paintSettlement", paint_settlement),
            ("geometry", geometry),
            ("screenshot", screenshot),
          ]),
        ]),
      )
      ignore(
        call(session, "assertNoPageProblems", [
          value(
            "Phase 8 " +
            text(get(route, "label")) +
            " reduced-motion short-landscape",
          ),
        ]),
      )
    }
  }
  let proof_path = call(path, "join", [
    fixture_root,
    value("desk-phase8-layout-proof.v1.json"),
  ])

  ignore(
    call(fs, "writeFileSync", [
      proof_path,
      value(
        text(
          call(global("JSON"), "stringify", [
            object([
              ("kind", value("moondesk-phase8-layout-proof.v1")),
              ("viewport", viewport),
              ("reducedMotion", value(true)),
              ("caseCount", get(cases, "length")),
              ("cases", cases),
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
    call(global("console"), "log", [
      value("Phase 8 layout proof: " + text(proof_path)),
    ]),
  )
  missing
}
