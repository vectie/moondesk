///|
fn workspace_keyboard_state_11() -> V {
  let visible = value((element : V) => {
    if !instance(element, global("HTMLElement")) {
      return value(false)
    }
    let box = call(element, "getBoundingClientRect", [])

    let style = invoke(global("getComputedStyle"), [element])

    and_then(
      and_then(
        and_then(value(number(get(box, "width")) > number(value(0.0))), () => {
          value(number(get(box, "height")) > number(value(0.0)))
        }),
        () => value(!equal(get(style, "display"), value("none"))),
      ),
      () => value(!equal(get(style, "visibility"), value("hidden"))),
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

  let rows = call(
    call(
      list(
        spread([
          as_array(
            call(global("document"), "querySelectorAll", [
              value("[data-testid=\"desk-workspace-row\"]"),
            ]),
          ),
        ]),
      ),
      "filter",
      [visible],
    ),
    "map",
    [
      value((row : V, dom_index : V) => {
        object([
          (
            "id",
            alternative(get(get(row, "dataset"), "workspaceId"), () => value("")),
          ),
          (
            "name",
            call(
              alternative(
                get(
                  call(row, "querySelector", [value("strong")]),
                  "textContent",
                ),
                () => value(""),
              ),
              "trim",
              [],
            ),
          ),
          (
            "status",
            alternative(get(get(row, "dataset"), "status"), () => value("")),
          ),
          (
            "pressed",
            alternative(call(row, "getAttribute", [value("aria-pressed")]), () => {
              value("")
            }),
          ),
          ("active", call(get(row, "classList"), "contains", [value("active")])),
          (
            "accessibleName",
            call(
              call(
                alternative(
                  alternative(
                    alternative(
                      call(row, "getAttribute", [value("aria-label")]),
                      () => get(row, "innerText"),
                    ),
                    () => get(row, "textContent"),
                  ),
                  () => value(""),
                ),
                "trim",
                [],
              ),
              "replace",
              [pattern("\\s+", "g"), value(" ")],
            ),
          ),
          ("domIndex", dom_index),
          ("rect", invoke(rect, [row])),
        ])
      }),
    ],
  )

  let visual_order = call(
    call(list(spread([as_array(rows)])), "sort", [
      value((left : V, right : V) => {
        alternative(
          alternative(
            value(
              number(get(get(left, "rect"), "top")) -
              number(get(get(right, "rect"), "top")),
            ),
            () => {
              value(
                number(get(get(left, "rect"), "left")) -
                number(get(get(right, "rect"), "left")),
              )
            },
          ),
          () => {
            value(
              number(get(left, "domIndex")) - number(get(right, "domIndex")),
            )
          },
        )
      }),
    ]),
    "map",
    [value((row : V) => get(row, "id"))],
  )

  let panes = call(
    call(
      list([
        call(global("document"), "querySelector", [value(".desk-sidebar")]),
        call(global("document"), "querySelector", [value(".desk-browser")]),
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-details\"]"),
        ]),
      ]),
      "filter",
      [visible],
    ),
    "map",
    [
      value((element : V) => {
        object([
          (
            "selector",
            if truth(call(element, "matches", [value(".desk-sidebar")])) {
              value(".desk-sidebar")
            } else if truth(call(element, "matches", [value(".desk-browser")])) {
              value(".desk-browser")
            } else {
              value("[data-testid=desk-details]")
            },
          ),
          ("rect", invoke(rect, [element])),
        ])
      }),
    ],
  )

  let overlaps = list([])

  for index = value(0.0)
      number(index) < number(get(panes, "length"))
      index = add(index, value(1.0)) {
    for other = add(index, value(1.0))
        number(other) < number(get(panes, "length"))
        other = add(other, value(1.0)) {
      let left = get(panes, text(index))

      let right = get(panes, text(other))

      let width = call(global("Math"), "max", [
        value(0.0),
        value(
          number(
            call(global("Math"), "min", [
              get(get(left, "rect"), "right"),
              get(get(right, "rect"), "right"),
            ]),
          ) -
          number(
            call(global("Math"), "max", [
              get(get(left, "rect"), "left"),
              get(get(right, "rect"), "left"),
            ]),
          ),
        ),
      ])

      let height = call(global("Math"), "max", [
        value(0.0),
        value(
          number(
            call(global("Math"), "min", [
              get(get(left, "rect"), "bottom"),
              get(get(right, "rect"), "bottom"),
            ]),
          ) -
          number(
            call(global("Math"), "max", [
              get(get(left, "rect"), "top"),
              get(get(right, "rect"), "top"),
            ]),
          ),
        ),
      ])

      if number(value(number(width) * number(height))) > number(value(4.0)) {
        ignore(
          call(overlaps, "push", [
            list([get(left, "selector"), get(right, "selector"), width, height]),
          ]),
        )
      }
    }
  }
  let desktop_navigation = call(global("document"), "querySelector", [
    value(".primary-nav-desktop"),
  ])

  let compact_navigation = call(global("document"), "querySelector", [
    value("[data-testid=\"primary-nav-summary\"]"),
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
    ("rows", rows),
    ("domOrder", call(rows, "map", [value((row : V) => get(row, "id"))])),
    ("visualOrder", visual_order),
    (
      "selectedIds",
      call(
        call(rows, "filter", [
          value((row : V) => value(equal(get(row, "pressed"), value("true")))),
        ]),
        "map",
        [value((row : V) => get(row, "id"))],
      ),
    ),
    (
      "activeIds",
      call(
        call(rows, "filter", [value((row : V) => get(row, "active"))]),
        "map",
        [value((row : V) => get(row, "id"))],
      ),
    ),
    (
      "selectedName",
      call(
        alternative(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"desk-workspace-row\"].active strong"),
            ]),
            "textContent",
          ),
          () => value(""),
        ),
        "trim",
        [],
      ),
    ),
    (
      "browserWorkspace",
      call(
        alternative(
          get(
            call(global("document"), "querySelector", [
              value(".desk-browser-workspace"),
            ]),
            "textContent",
          ),
          () => value(""),
        ),
        "trim",
        [],
      ),
    ),
    (
      "directoryTitle",
      call(
        alternative(
          get(
            call(global("document"), "querySelector", [
              value(".desk-browser-head h2"),
            ]),
            "textContent",
          ),
          () => value(""),
        ),
        "trim",
        [],
      ),
    ),
    (
      "locationValue",
      alternative(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-location-input\"]"),
          ]),
          "value",
        ),
        () => value(""),
      ),
    ),
    (
      "workspaceParam",
      alternative(
        call(
          construct(global("URLSearchParams"), [
            get(global("location"), "search"),
          ]),
          "get",
          [value("workspace")],
        ),
        () => value(""),
      ),
    ),
    (
      "homeReady",
      and_then(
        value(
          !(!truth(
            call(global("document"), "querySelector", [
              value("[data-testid=\"desk-mode\"]"),
            ]),
          )),
        ),
        () => {
          value(
            !(!truth(
              call(global("document"), "querySelector", [
                value("[data-testid=\"desk-file-list\"]"),
              ]),
            )),
          )
        },
      ),
    ),
    (
      "navigation",
      object([
        ("desktop", invoke(visible, [desktop_navigation])),
        ("compact", invoke(visible, [compact_navigation])),
      ]),
    ),
    ("panes", panes),
    ("overlaps", overlaps),
  ])
}

///|
fn navigate_workspace_keyboard_case_12(packet : V) -> V {
  and_then(
    and_then(
      value(equal(get(global("document"), "readyState"), value("complete"))),
      () => {
        value(
          !(!truth(
            call(global("document"), "querySelector", [
              value("[data-testid=\"desk-mode\"]"),
            ]),
          )),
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
          binding(packet, 0),
        ),
      )
    },
  )
}

///|
fn navigate_workspace_keyboard_case_13(packet : V) -> V {
  call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[data-testid=\"desk-workspace-row\"]"),
          ]),
        ),
      ]),
    ),
    "some",
    [
      value((row : V) => {
        and_then(
          and_then(
            value(
              equal(get(get(row, "dataset"), "workspaceId"), binding(packet, 0)),
            ),
            () => call(get(row, "classList"), "contains", [value("active")]),
          ),
          () => {
            value(
              equal(
                call(row, "getAttribute", [value("aria-pressed")]),
                value("true"),
              ),
            )
          },
        )
      }),
    ],
  )
}

///|
fn navigate_workspace_keyboard_case_14(packet : V) -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value(".desk-browser-workspace"),
      ]),
      "textContent",
    ),
    "includes",
    [binding(packet, 0)],
  )
}

///|
fn verify_workspace_keyboard_matrix_15(packet : V) -> V {
  let rows = list(
    spread([
      as_array(
        call(global("document"), "querySelectorAll", [
          value("[data-testid=\"desk-workspace-row\"]"),
        ]),
      ),
    ]),
  )

  let selected = call(rows, "filter", [
    value((row : V) => {
      value(
        equal(call(row, "getAttribute", [value("aria-pressed")]), value("true")),
      )
    }),
  ])

  let active = call(rows, "filter", [
    value((row : V) => {
      call(get(row, "classList"), "contains", [value("active")])
    }),
  ])

  and_then(
    and_then(
      and_then(
        and_then(
          and_then(value(equal(get(selected, "length"), value(1.0))), () => {
            value(equal(get(active, "length"), value(1.0)))
          }),
          () => {
            value(
              equal(
                get(
                  get(get(selected, text(value(0.0))), "dataset"),
                  "workspaceId",
                ),
                binding(packet, 0),
              ),
            )
          },
        ),
        () => {
          value(
            equal(
              get(get(get(active, text(value(0.0))), "dataset"), "workspaceId"),
              binding(packet, 1),
            ),
          )
        },
      ),
      () => {
        value(
          equal(
            call(
              construct(global("URLSearchParams"), [
                get(global("location"), "search"),
              ]),
              "get",
              [value("workspace")],
            ),
            binding(packet, 2),
          ),
        )
      },
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value(".desk-browser-workspace"),
          ]),
          "textContent",
        ),
        "includes",
        [binding(packet, 3)],
      )
    },
  )
}

///|
fn verify_keyboard_acceptance_16() -> V {
  let details = call(global("document"), "querySelector", [
    value("[data-testid=\"desk-library-storage-details\"]"),
  ])

  let trigger = method_if(details, "querySelector", [value(":scope > summary")])

  if !truth(trigger) {
    return value(false)
  }
  ignore(put(details, "open", value(false)))
  ignore(call(trigger, "focus", []))
  value(equal(get(global("document"), "activeElement"), trigger))
}

///|
fn verify_keyboard_acceptance_17() -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-library-storage-details\"]"),
        ]),
        "open",
      ),
      value(true),
    ),
  )
}

///|
fn verify_keyboard_acceptance_18() -> V {
  let details = call(global("document"), "querySelector", [
    value("[data-testid=\"desk-library-storage-details\"]"),
  ])

  and_then(value(equal(get(details, "open"), value(false))), () => {
    value(
      equal(
        get(global("document"), "activeElement"),
        call(details, "querySelector", [value(":scope > summary")]),
      ),
    )
  })
}

///|
fn verify_keyboard_acceptance_19() -> V {
  let control = call(global("document"), "querySelector", [
    value("[data-testid=\"mode-wiki\"]"),
  ])

  if !truth(control) {
    return value(false)
  }
  ignore(call(control, "focus", []))
  value(equal(get(global("document"), "activeElement"), control))
}

///|
fn verify_keyboard_acceptance_20() -> V {
  value(
    equal(
      method_if(
        call(global("document"), "querySelector", [
          value("[data-testid=\"mode-wiki\"]"),
        ]),
        "getAttribute",
        [value("aria-pressed")],
      ),
      value("true"),
    ),
  )
}

///|
fn verify_keyboard_acceptance_21() -> V {
  value(
    !equal(
      call(global("document"), "querySelector", [
        value(
          "[data-testid=\"activity-library\"], [data-testid=\"wiki-focus-workspace\"]",
        ),
      ]),
      null_value,
    ),
  )
}

///|
fn capture_desk_viewport_22(packet : V) -> V {
  value(
    number(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-mode\"]"),
        ]),
        "clientWidth",
      ),
    ) <=
    number(binding(packet, 0)),
  )
}
