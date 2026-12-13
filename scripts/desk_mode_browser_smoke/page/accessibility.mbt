///|
fn navigate_to_accessibility_home_77() -> V {
  and_then(
    and_then(
      and_then(
        and_then(
          value(equal(get(global("document"), "readyState"), value("complete"))),
          () => {
            value(
              equal(
                method_if(
                  call(global("document"), "querySelector", [
                    value("[data-testid=\"mode-desk\"]"),
                  ]),
                  "getAttribute",
                  [value("aria-current")],
                ),
                value("page"),
              ),
            )
          },
        ),
        () => {
          value(
            equal(
              method_if(
                call(global("document"), "querySelector", [
                  value("#moondesk-main-content"),
                ]),
                "getAttribute",
                [value("aria-label")],
              ),
              value("Desk workspace"),
            ),
          )
        },
      ),
      () => {
        value(
          equal(
            get(
              call(global("document"), "querySelectorAll", [
                value("[data-testid=\"desk-workspace-row\"]"),
              ]),
              "length",
            ),
            value(4.0),
          ),
        )
      },
    ),
    () => {
      value(
        equal(
          get(global("document"), "activeElement"),
          get(global("document"), "body"),
        ),
      )
    },
  )
}

///|
fn shared_shell_dom_state_78() -> V {
  let visible = value((element : V) => {
    if !instance(element, global("HTMLElement")) {
      return value(false)
    }
    let rect = call(element, "getBoundingClientRect", [])

    let style = invoke(global("getComputedStyle"), [element])

    and_then(
      and_then(
        and_then(
          and_then(value(number(get(rect, "width")) > number(value(0.0))), () => {
            value(number(get(rect, "height")) > number(value(0.0)))
          }),
          () => value(!equal(get(style, "display"), value("none"))),
        ),
        () => value(!equal(get(style, "visibility"), value("hidden"))),
      ),
      () => {
        value(
          !equal(
            call(element, "getAttribute", [value("aria-hidden")]),
            value("true"),
          ),
        )
      },
    )
  })

  let rect = value((element : V) => {
    let box = call(element, "getBoundingClientRect", [])

    object([
      ("left", get(box, "left")),
      ("top", get(box, "top")),
      ("right", get(box, "right")),
      ("bottom", get(box, "bottom")),
      ("width", get(box, "width")),
      ("height", get(box, "height")),
    ])
  })

  let overlaps = list([])

  let panes = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value(
              ".desk-sidebar,.desk-browser,.desk-details,.activity-pane,.mooncode-pane,.mooncode-center",
            ),
          ]),
        ),
      ]),
    ),
    "filter",
    [visible],
  )

  for first = value(0.0)
      number(first) < number(get(panes, "length"))
      first = add(first, value(1.0)) {
    for second = add(first, value(1.0))
        number(second) < number(get(panes, "length"))
        second = add(second, value(1.0)) {
      let a = call(get(panes, text(first)), "getBoundingClientRect", [])

      let b = call(get(panes, text(second)), "getBoundingClientRect", [])

      let width = value(
        number(call(global("Math"), "min", [get(a, "right"), get(b, "right")])) -
        number(call(global("Math"), "max", [get(a, "left"), get(b, "left")])),
      )

      let height = value(
        number(
          call(global("Math"), "min", [get(a, "bottom"), get(b, "bottom")]),
        ) -
        number(call(global("Math"), "max", [get(a, "top"), get(b, "top")])),
      )

      if number(width) > number(value(1.0)) &&
        number(height) > number(value(1.0)) {
        ignore(
          call(overlaps, "push", [
            object([
              ("first", get(get(panes, text(first)), "className")),
              ("second", get(get(panes, text(second)), "className")),
              ("width", width),
              ("height", height),
            ]),
          ]),
        )
      }
    }
  }
  let route_buttons = list(
    spread([
      as_array(
        call(global("document"), "querySelectorAll", [
          value("[data-testid^=\"mode-\"],[data-testid^=\"compact-mode-\"]"),
        ]),
      ),
    ]),
  )

  let current = call(route_buttons, "filter", [
    value((button : V) => {
      value(
        equal(
          call(button, "getAttribute", [value("aria-current")]),
          value("page"),
        ),
      )
    }),
  ])

  let pressed = call(route_buttons, "filter", [
    value((button : V) => {
      value(
        equal(
          call(button, "getAttribute", [value("aria-pressed")]),
          value("true"),
        ),
      )
    }),
  ])

  let active = call(route_buttons, "filter", [
    value((button : V) => {
      call(get(button, "classList"), "contains", [value("active")])
    }),
  ])

  let visible_navigation = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[role=\"navigation\"]"),
          ]),
        ),
      ]),
    ),
    "filter",
    [visible],
  )

  let main = call(global("document"), "querySelector", [
    value("#moondesk-main-content"),
  ])

  let announcement = call(global("document"), "querySelector", [
    value("[data-testid=\"destination-announcement\"]"),
  ])

  object([
    (
      "viewport",
      object([
        (
          "width",
          get(get(global("document"), "documentElement"), "clientWidth"),
        ),
        (
          "height",
          get(get(global("document"), "documentElement"), "clientHeight"),
        ),
      ]),
    ),
    (
      "documentWidth",
      get(get(global("document"), "documentElement"), "scrollWidth"),
    ),
    (
      "horizontalOverflow",
      value(
        number(get(get(global("document"), "documentElement"), "scrollWidth")) >
        number(
          add(
            get(get(global("document"), "documentElement"), "clientWidth"),
            value(1.0),
          ),
        ),
      ),
    ),
    (
      "mainCount",
      get(
        call(global("document"), "querySelectorAll", [value("main")]),
        "length",
      ),
    ),
    (
      "mainIdCount",
      get(
        call(global("document"), "querySelectorAll", [
          value("#moondesk-main-content"),
        ]),
        "length",
      ),
    ),
    (
      "main",
      if truth(main) {
        object([
          (
            "name",
            alternative(call(main, "getAttribute", [value("aria-label")]), () => {
              value("")
            }),
          ),
          (
            "focused",
            value(equal(get(global("document"), "activeElement"), main)),
          ),
          (
            "tabindex",
            alternative(call(main, "getAttribute", [value("tabindex")]), () => {
              value("")
            }),
          ),
          ("rect", invoke(rect, [main])),
        ])
      } else {
        null_value
      },
    ),
    ("visibleNavigationCount", get(visible_navigation, "length")),
    (
      "visibleNavigationClass",
      alternative(get(get(visible_navigation, text(value(0.0))), "className"), () => {
        value("")
      }),
    ),
    (
      "current",
      call(current, "map", [
        value((button : V) => get(get(button, "dataset"), "testid")),
      ]),
    ),
    (
      "pressed",
      call(pressed, "map", [
        value((button : V) => get(get(button, "dataset"), "testid")),
      ]),
    ),
    (
      "active",
      call(active, "map", [
        value((button : V) => get(get(button, "dataset"), "testid")),
      ]),
    ),
    (
      "announcement",
      if truth(announcement) {
        object([
          ("text", call(get(announcement, "textContent"), "trim", [])),
          (
            "role",
            alternative(call(announcement, "getAttribute", [value("role")]), () => {
              value("")
            }),
          ),
          (
            "live",
            alternative(
              call(announcement, "getAttribute", [value("aria-live")]),
              () => value(""),
            ),
          ),
          (
            "atomic",
            alternative(
              call(announcement, "getAttribute", [value("aria-atomic")]),
              () => value(""),
            ),
          ),
        ])
      } else {
        null_value
      },
    ),
    ("overlaps", overlaps),
  ])
}

///|
fn run_skip_landmark_accessibility_case_79() -> V {
  value(
    equal(
      get(get(global("document"), "activeElement"), "id"),
      value("moondesk-main-content"),
    ),
  )
}

///|
fn activate_destination_by_keyboard_80() -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"primary-nav-summary\"]"),
          ]),
          "parentElement",
        ),
        "open",
      ),
      value(true),
    ),
  )
}

///|
fn activate_destination_by_keyboard_81(packet : V) -> V {
  and_then(
    and_then(
      call(get(global("location"), "search"), "includes", [
        value("activity=" + text(binding(packet, 0))),
      ]),
      () => {
        value(
          equal(
            method_if(
              call(global("document"), "querySelector", [
                value("#moondesk-main-content"),
              ]),
              "getAttribute",
              [value("aria-label")],
            ),
            binding(packet, 1),
          ),
        )
      },
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"destination-announcement\"]"),
          ]),
          "textContent",
        ),
        "includes",
        [binding(packet, 2)],
      )
    },
  )
}

///|
fn prove_search_state_announcements_82() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"universal-search-input\"]"),
      ]),
    )),
  )
}

///|
fn prove_search_state_announcements_83() -> V {
  let button = call(global("document"), "querySelector", [
    value("[data-testid=\"wiki-find\"]"),
  ])

  ignore(method_if(button, "click", []))
  value(!(!truth(button)))
}

///|
fn prove_search_state_announcements_84() -> V {
  let input = call(global("document"), "querySelector", [
    value("[data-testid=\"universal-search-input\"]"),
  ])

  if !instance(input, global("HTMLInputElement")) {
    return value(false)
  }
  ignore(call(input, "focus", []))
  value(true)
}

///|
fn prove_search_state_announcements_85() -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"universal-search-input\"]"),
        ]),
        "value",
      ),
      value("command-040-no-results"),
    ),
  )
}

///|
fn prove_search_state_announcements_86() -> V {
  let button = call(global("document"), "querySelector", [
    value("[data-testid=\"pages-search-state-action\"]"),
  ])

  ignore(method_if(button, "click", []))
  value(!(!truth(button)))
}

///|
fn prove_search_state_announcements_87() -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"pages-search-state\"]"),
          ]),
          "dataset",
        ),
        "state",
      ),
      value("loading"),
    ),
  )
}

///|
fn prove_search_state_announcements_88() -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"pages-search-state\"]"),
          ]),
          "dataset",
        ),
        "state",
      ),
      value("recoverable-error"),
    ),
  )
}

///|
fn prove_search_state_announcements_89() -> V {
  let announcement = call(global("document"), "querySelector", [
    value("[data-testid=\"pages-search-state-announcement\"]"),
  ])

  let panel = call(global("document"), "querySelector", [
    value("[data-testid=\"pages-search-state\"]"),
  ])

  object([
    (
      "announcementText",
      alternative(method_if(get(announcement, "textContent"), "trim", []), () => {
        value("")
      }),
    ),
    (
      "panelText",
      alternative(method_if(get(panel, "textContent"), "trim", []), () => {
        value("")
      }),
    ),
    (
      "technicalOpen",
      value(
        equal(
          get(
            method_if(panel, "querySelector", [
              value("details.technical-details"),
            ]),
            "open",
          ),
          value(true),
        ),
      ),
    ),
  ])
}

///|
fn prove_search_state_announcements_90() -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"pages-search-state\"]"),
          ]),
          "dataset",
        ),
        "state",
      ),
      value("legitimate-zero"),
    ),
  )
}
