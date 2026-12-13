///|
fn capability_responsive_geometry_95(packet : V) -> V {
  let panel = call(global("document"), "querySelector", [binding(packet, 0)])

  if !truth(panel) {
    return throw_error(
      construct(global("Error"), [value("missing responsive capability panel")]),
    )
  }
  let public_root = if truth(binding(packet, 1)) {
    call(panel, "querySelector", [binding(packet, 2)])
  } else {
    panel
  }

  if !instance(public_root, global("HTMLElement")) {
    return throw_error(
      construct(global("Error"), [
        value("missing responsive capability public root"),
      ]),
    )
  }
  let visible = value((element : V) => {
    if !instance(element, global("HTMLElement")) {
      return value(false)
    }
    let closed_details = call(element, "closest", [value("details:not([open])")])

    if (truth(closed_details) && !equal(closed_details, element)) &&
      !truth(call(element, "closest", [value("summary")])) {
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

  let ordinary = call(
    call(global("Array"), "from", [
      call(public_root, "querySelectorAll", [value("strong,p,button,a")]),
    ]),
    "filter",
    [
      value((element : V) => {
        and_then(
          and_then(invoke(visible, [element]), () => {
            value(!truth(call(element, "closest", [value(".visually-hidden")])))
          }),
          () => {
            value(
              !truth(
                call(element, "closest", [value("details.technical-details")]),
              ),
            )
          },
        )
      }),
    ],
  )

  let find_text = value((text_ : V) => {
    call(ordinary, "find", [
      value((element : V) => {
        value(equal(call(get(element, "textContent"), "trim", []), text_))
      }),
    ])
  })

  let expected_title = binding(packet, 3)

  let expected_detail = binding(packet, 4)

  let title = invoke(find_text, [expected_title])

  let detail = invoke(find_text, [expected_detail])

  let expected_action = binding(packet, 5)

  let action = if truth(expected_action) {
    invoke(find_text, [expected_action])
  } else {
    null_value
  }

  let expected_disclosure = binding(packet, 6)

  let disclosure = call(panel, "querySelector", [
    value("details.technical-details"),
  ])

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

  let allow_vertical_overflow = binding(packet, 7)

  let allow_document_flow = alternative(allow_vertical_overflow, () => {
    binding(packet, 8)
  })

  let inside = value((element : V) => {
    let box = call(element, "getBoundingClientRect", [])

    and_then(
      and_then(
        and_then(value(number(get(box, "left")) >= number(value(0.0))), () => {
          value(number(get(box, "top")) >= number(value(0.0)))
        }),
        () => {
          value(
            number(get(box, "right")) <=
            number(add(global("innerWidth"), value(0.5))),
          )
        },
      ),
      () => {
        value(
          number(get(box, "bottom")) <=
          number(add(global("innerHeight"), value(0.5))),
        )
      },
    )
  })

  let horizontally_inside = value((element : V) => {
    let box = call(element, "getBoundingClientRect", [])

    and_then(
      value(number(get(box, "left")) >= number(value(-number(value(0.5))))),
      () => {
        value(
          number(get(box, "right")) <=
          number(add(global("innerWidth"), value(0.5))),
        )
      },
    )
  })

  let vertically_reachable = value((element : V) => {
    let box = call(element, "getBoundingClientRect", [])

    let top = add(get(box, "top"), global("scrollY"))

    let bottom = add(get(box, "bottom"), global("scrollY"))

    if number(top) >= number(value(-number(value(0.5)))) &&
      number(bottom) <=
      number(
        add(
          get(get(global("document"), "documentElement"), "scrollHeight"),
          value(0.5),
        ),
      ) {
      return value(true)
    }
    for ancestor = get(element, "parentElement")
        truth(ancestor) && !equal(ancestor, get(global("document"), "body"))
        ancestor = get(ancestor, "parentElement") {
      let style = invoke(global("getComputedStyle"), [ancestor])

      let scrollable = alternative(
        value(equal(get(style, "overflowY"), value("auto"))),
        () => value(equal(get(style, "overflowY"), value("scroll"))),
      )

      if !truth(scrollable) ||
        number(get(ancestor, "scrollHeight")) <=
        number(add(get(ancestor, "clientHeight"), value(1.0))) {
        continue
      }
      let ancestor_box = call(ancestor, "getBoundingClientRect", [])

      let content_top = add(
        value(number(get(box, "top")) - number(get(ancestor_box, "top"))),
        get(ancestor, "scrollTop"),
      )

      let content_bottom = add(
        value(number(get(box, "bottom")) - number(get(ancestor_box, "top"))),
        get(ancestor, "scrollTop"),
      )

      if number(content_top) >= number(value(-number(value(0.5)))) &&
        number(content_bottom) <=
        number(add(get(ancestor, "scrollHeight"), value(0.5))) {
        return value(true)
      }
    }
    value(false)
  })

  let clipped_by_ancestor = value((element : V) => {
    let box = call(element, "getBoundingClientRect", [])

    let mut horizontal_box = object([
      ("left", get(box, "left")),
      ("right", get(box, "right")),
    ])

    let mut vertical_box = object([
      ("top", get(box, "top")),
      ("bottom", get(box, "bottom")),
    ])

    for ancestor = get(element, "parentElement")
        truth(ancestor) && !equal(ancestor, get(global("document"), "body"))
        ancestor = get(ancestor, "parentElement") {
      let style = invoke(global("getComputedStyle"), [ancestor])

      let ancestor_box = call(ancestor, "getBoundingClientRect", [])

      let scrolls_x = and_then(
        alternative(value(equal(get(style, "overflowX"), value("auto"))), () => {
          value(equal(get(style, "overflowX"), value("scroll")))
        }),
        () => {
          value(
            number(get(ancestor, "scrollWidth")) >
            number(add(get(ancestor, "clientWidth"), value(1.0))),
          )
        },
      )

      let scrolls_y = and_then(
        alternative(value(equal(get(style, "overflowY"), value("auto"))), () => {
          value(equal(get(style, "overflowY"), value("scroll")))
        }),
        () => {
          value(
            number(get(ancestor, "scrollHeight")) >
            number(add(get(ancestor, "clientHeight"), value(1.0))),
          )
        },
      )

      if truth(scrolls_x) {
        horizontal_box = object([
          ("left", get(ancestor_box, "left")),
          ("right", get(ancestor_box, "right")),
        ])
      }
      if truth(scrolls_y) {
        vertical_box = object([
          ("top", get(ancestor_box, "top")),
          ("bottom", get(ancestor_box, "bottom")),
        ])
      }
      let clips_x = alternative(
        value(equal(get(style, "overflowX"), value("hidden"))),
        () => value(equal(get(style, "overflowX"), value("clip"))),
      )

      let clips_y = alternative(
        value(equal(get(style, "overflowY"), value("hidden"))),
        () => value(equal(get(style, "overflowY"), value("clip"))),
      )

      if truth(clips_x) &&
        (
          number(get(horizontal_box, "left")) <
          number(value(number(get(ancestor_box, "left")) - number(value(0.5)))) ||
          number(get(horizontal_box, "right")) >
          number(add(get(ancestor_box, "right"), value(0.5)))
        ) {
        return value(true)
      }
      if truth(clips_y) &&
        (
          number(get(vertical_box, "top")) <
          number(value(number(get(ancestor_box, "top")) - number(value(0.5)))) ||
          number(get(vertical_box, "bottom")) >
          number(add(get(ancestor_box, "bottom"), value(0.5)))
        ) {
        return value(true)
      }
    }
    value(false)
  })

  let layout_inside = value((element : V) => {
    if truth(allow_document_flow) {
      and_then(
        and_then(invoke(horizontally_inside, [element]), () => {
          invoke(vertically_reachable, [element])
        }),
        () => value(!truth(invoke(clipped_by_ancestor, [element]))),
      )
    } else {
      and_then(invoke(inside, [element]), () => {
        value(!truth(invoke(clipped_by_ancestor, [element])))
      })
    }
  })

  let roots = call(
    call(global("Array"), "from", [
      call(global("document"), "querySelectorAll", [
        value(".desk-sidebar,.desk-browser,.desk-details"),
      ]),
    ]),
    "filter",
    [visible],
  )

  let overlap = value((a : V, b : V) => {
    let x = value(
      number(call(global("Math"), "min", [get(a, "right"), get(b, "right")])) -
      number(call(global("Math"), "max", [get(a, "left"), get(b, "left")])),
    )

    let y = value(
      number(call(global("Math"), "min", [get(a, "bottom"), get(b, "bottom")])) -
      number(call(global("Math"), "max", [get(a, "top"), get(b, "top")])),
    )

    and_then(value(number(x) > number(value(1.0))), () => {
      value(number(y) > number(value(1.0)))
    })
  })

  let root_rects = call(roots, "map", [rect])

  let compact = value(number(global("innerWidth")) <= number(value(760.0)))

  let compact_nav = call(global("document"), "querySelector", [
    value("[data-testid=primary-nav-summary]"),
  ])

  let desktop_nav = call(global("document"), "querySelector", [
    value(".primary-nav-desktop"),
  ])

  let flow_chrome = if truth(binding(packet, 9)) {
    call(global("document"), "querySelector", [value(".flow-canvas-chrome")])
  } else {
    null_value
  }

  let flow_title = alternative(
    method_if(flow_chrome, "querySelector", [value(".flow-canvas-title")]),
    () => null_value,
  )

  let flow_tools = alternative(
    method_if(flow_chrome, "querySelector", [value(".flow-canvas-tools")]),
    () => null_value,
  )

  let flow_controls = if truth(flow_tools) {
    call(
      call(global("Array"), "from", [
        call(flow_tools, "querySelectorAll", [value("button")]),
      ]),
      "filter",
      [visible],
    )
  } else {
    list([])
  }

  let flow_title_rect = if truth(flow_title) {
    invoke(rect, [flow_title])
  } else {
    null_value
  }

  let flow_tools_rect = if truth(flow_tools) {
    invoke(rect, [flow_tools])
  } else {
    null_value
  }

  let flow_title_tools_overlap = if truth(flow_title_rect) &&
    truth(flow_tools_rect) {
    invoke(overlap, [flow_title_rect, flow_tools_rect])
  } else {
    value(false)
  }

  let surface_chrome_elements = if truth(binding(packet, 10)) {
    if truth(binding(packet, 11)) {
      list([
        call(global("document"), "querySelector", [
          value("[data-testid=\"mooncode-rail\"] .pane-heading"),
        ]),
        call(global("document"), "querySelector", [
          value("[data-testid=\"mooncode-new-session\"]"),
        ]),
        call(global("document"), "querySelector", [
          value("[data-testid=\"mooncode-session-search\"]"),
        ]),
      ])
    } else {
      list([
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-mode\"] .desk-sidebar .pane-heading h2"),
        ]),
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-refresh-workspaces\"]"),
        ]),
      ])
    }
  } else if truth(binding(packet, 12)) {
    list([
      call(global("document"), "querySelector", [
        value(".user-pane .pane-heading h2"),
      ]),
      call(global("document"), "querySelector", [
        value(".user-pane .pane-heading button"),
      ]),
    ])
  } else {
    list([
      call(global("document"), "querySelector", [value(".flow-hero-compact h1")]),
      call(global("document"), "querySelector", [
        value(".flow-hero-compact button"),
      ]),
    ])
  }

  let surface_chrome_rects = call(
    call(surface_chrome_elements, "filter", [
      value((element : V) => value(instance(element, global("HTMLElement")))),
    ]),
    "map",
    [rect],
  )

  let surface_chrome_overlaps = list([])

  for index = value(0.0)
      number(index) < number(get(surface_chrome_rects, "length"))
      index = add(index, value(1.0)) {
    for other = add(index, value(1.0))
        number(other) < number(get(surface_chrome_rects, "length"))
        other = add(other, value(1.0)) {
      if truth(
          invoke(overlap, [
            get(surface_chrome_rects, text(index)),
            get(surface_chrome_rects, text(other)),
          ]),
        ) {
        ignore(
          call(surface_chrome_overlaps, "push", [
            object([
              (
                "first",
                call(
                  call(
                    get(
                      get(surface_chrome_elements, text(index)),
                      "textContent",
                    ),
                    "trim",
                    [],
                  ),
                  "slice",
                  [value(0.0), value(80.0)],
                ),
              ),
              (
                "second",
                call(
                  call(
                    get(
                      get(surface_chrome_elements, text(other)),
                      "textContent",
                    ),
                    "trim",
                    [],
                  ),
                  "slice",
                  [value(0.0), value(80.0)],
                ),
              ),
            ]),
          ]),
        )
      }
    }
  }
  let surface_chrome_usable = and_then(
    and_then(
      value(equal(get(surface_chrome_elements, "length"), binding(packet, 13))),
      () => {
        call(surface_chrome_elements, "every", [
          value((element : V) => {
            and_then(
              and_then(
                and_then(
                  and_then(
                    and_then(value(instance(element, global("HTMLElement"))), () => {
                      invoke(visible, [element])
                    }),
                    () => invoke(horizontally_inside, [element]),
                  ),
                  () => invoke(vertically_reachable, [element]),
                ),
                () => value(!truth(invoke(clipped_by_ancestor, [element]))),
              ),
              () => {
                value(
                  number(get(element, "scrollWidth")) <=
                  number(add(get(element, "clientWidth"), value(1.0))),
                )
              },
            )
          }),
        ])
      },
    ),
    () => value(equal(get(surface_chrome_overlaps, "length"), value(0.0))),
  )

  let flow_primary_work_usable = if truth(binding(packet, 14)) {
    invoke(global("Boolean"), [
      and_then(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  and_then(
                    and_then(and_then(flow_chrome, () => flow_title), () =>
                      flow_tools),
                    () => invoke(visible, [flow_chrome]),
                  ),
                  () => invoke(layout_inside, [flow_chrome]),
                ),
                () => invoke(visible, [flow_title]),
              ),
              () => invoke(visible, [flow_tools]),
            ),
            () => value(!truth(flow_title_tools_overlap)),
          ),
          () => {
            value(number(get(flow_controls, "length")) >= number(value(3.0)))
          },
        ),
        () => {
          call(flow_controls, "every", [
            value((control : V) => invoke(layout_inside, [control])),
          ])
        },
      ),
    ])
  } else {
    value(true)
  }

  let content_elements = call(
    list([title, detail, action, disclosure]),
    "filter",
    [
      value((element : V) => {
        and_then(value(instance(element, global("HTMLElement"))), () => {
          invoke(visible, [element])
        })
      }),
    ],
  )

  let content_rects = call(content_elements, "map", [rect])

  let content_overlaps = list([])

  for index = value(0.0)
      number(index) < number(get(content_rects, "length"))
      index = add(index, value(1.0)) {
    for other = add(index, value(1.0))
        number(other) < number(get(content_rects, "length"))
        other = add(other, value(1.0)) {
      if truth(
          invoke(overlap, [
            get(content_rects, text(index)),
            get(content_rects, text(other)),
          ]),
        ) {
        ignore(
          call(content_overlaps, "push", [
            object([
              (
                "first",
                call(
                  call(
                    get(get(content_elements, text(index)), "textContent"),
                    "trim",
                    [],
                  ),
                  "slice",
                  [value(0.0), value(80.0)],
                ),
              ),
              (
                "second",
                call(
                  call(
                    get(get(content_elements, text(other)), "textContent"),
                    "trim",
                    [],
                  ),
                  "slice",
                  [value(0.0), value(80.0)],
                ),
              ),
            ]),
          ]),
        )
      }
    }
  }
  let panel_box = call(panel, "getBoundingClientRect", [])

  let overflow_descendants = call(
    call(
      call(
        call(global("Array"), "from", [
          call(panel, "querySelectorAll", [value("*")]),
        ]),
        "filter",
        [
          value((element : V) => {
            and_then(
              and_then(value(instance(element, global("HTMLElement"))), () => {
                invoke(visible, [element])
              }),
              () => {
                value(
                  !truth(call(element, "closest", [value(".visually-hidden")])),
                )
              },
            )
          }),
        ],
      ),
      "map",
      [
        value((element : V) => {
          let box = call(element, "getBoundingClientRect", [])

          object([
            ("tag", call(get(element, "tagName"), "toLowerCase", [])),
            ("className", get(element, "className")),
            (
              "text",
              call(call(get(element, "textContent"), "trim", []), "slice", [
                value(0.0),
                value(80.0),
              ]),
            ),
            ("rect", invoke(rect, [element])),
            ("clientWidth", get(element, "clientWidth")),
            ("scrollWidth", get(element, "scrollWidth")),
            (
              "outsidePanel",
              alternative(
                value(
                  number(get(box, "left")) <
                  number(
                    value(number(get(panel_box, "left")) - number(value(0.5))),
                  ),
                ),
                () => {
                  value(
                    number(get(box, "right")) >
                    number(add(get(panel_box, "right"), value(0.5))),
                  )
                },
              ),
            ),
            (
              "internallyOverflowing",
              value(
                number(get(element, "scrollWidth")) >
                number(add(get(element, "clientWidth"), value(1.0))),
              ),
            ),
          ])
        }),
      ],
    ),
    "filter",
    [
      value((entry : V) => {
        alternative(get(entry, "outsidePanel"), () => {
          get(entry, "internallyOverflowing")
        })
      }),
    ],
  )

  object([
    (
      "viewport",
      object([
        ("width", global("innerWidth")),
        ("height", global("innerHeight")),
      ]),
    ),
    ("expectedViewport", binding(packet, 15)),
    ("caseId", binding(packet, 16)),
    ("surface", binding(packet, 17)),
    ("state", get(get(panel, "dataset"), "state")),
    ("expectedState", binding(packet, 18)),
    ("scrollY", global("scrollY")),
    (
      "atDocumentStart",
      value(
        number(call(global("Math"), "abs", [global("scrollY")])) <=
        number(value(0.5)),
      ),
    ),
    (
      "documentWidth",
      get(get(global("document"), "documentElement"), "scrollWidth"),
    ),
    (
      "noHorizontalOverflow",
      value(
        number(get(get(global("document"), "documentElement"), "scrollWidth")) <=
        number(global("innerWidth")),
      ),
    ),
    (
      "panel",
      merge([
        invoke(rect, [panel]),
        object([("clientWidth", get(panel, "clientWidth"))]),
        object([("clientHeight", get(panel, "clientHeight"))]),
        object([("scrollWidth", get(panel, "scrollWidth"))]),
        object([("scrollHeight", get(panel, "scrollHeight"))]),
      ]),
    ),
    ("panelVisible", invoke(visible, [panel])),
    ("panelInside", invoke(inside, [panel])),
    ("panelInsideContract", invoke(layout_inside, [panel])),
    (
      "panelNotClipped",
      and_then(
        and_then(
          value(
            number(get(panel, "scrollWidth")) <=
            number(add(get(panel, "clientWidth"), value(1.0))),
          ),
          () => {
            value(
              number(get(panel, "scrollHeight")) <=
              number(add(get(panel, "clientHeight"), value(1.0))),
            )
          },
        ),
        () => value(!truth(invoke(clipped_by_ancestor, [panel]))),
      ),
    ),
    ("overflowDescendants", overflow_descendants),
    ("expectedTitle", expected_title),
    ("expectedDetail", expected_detail),
    (
      "title",
      if truth(title) {
        object([
          ("text", call(get(title, "textContent"), "trim", [])),
          ("rect", invoke(rect, [title])),
          ("inside", invoke(layout_inside, [title])),
          ("horizontallyInside", invoke(horizontally_inside, [title])),
          ("visible", invoke(visible, [title])),
          ("clippedByAncestor", invoke(clipped_by_ancestor, [title])),
        ])
      } else {
        null_value
      },
    ),
    (
      "detail",
      if truth(detail) {
        object([
          ("text", call(get(detail, "textContent"), "trim", [])),
          ("rect", invoke(rect, [detail])),
          ("inside", invoke(layout_inside, [detail])),
          ("horizontallyInside", invoke(horizontally_inside, [detail])),
          ("visible", invoke(visible, [detail])),
          ("clippedByAncestor", invoke(clipped_by_ancestor, [detail])),
        ])
      } else {
        null_value
      },
    ),
    ("expectedDisclosure", expected_disclosure),
    (
      "disclosure",
      if truth(disclosure) {
        object([
          ("present", value(true)),
          ("open", get(disclosure, "open")),
          ("visible", invoke(visible, [disclosure])),
          ("rect", invoke(rect, [disclosure])),
          ("inside", invoke(layout_inside, [disclosure])),
          ("horizontallyInside", invoke(horizontally_inside, [disclosure])),
          ("clippedByAncestor", invoke(clipped_by_ancestor, [disclosure])),
        ])
      } else {
        object([
          ("present", value(false)),
          ("open", value(false)),
          ("visible", value(false)),
          ("inside", value(false)),
        ])
      },
    ),
    (
      "disclosureContract",
      if truth(expected_disclosure) {
        invoke(global("Boolean"), [
          and_then(
            and_then(
              and_then(disclosure, () => value(!truth(get(disclosure, "open")))),
              () => invoke(visible, [disclosure]),
            ),
            () => invoke(layout_inside, [disclosure]),
          ),
        ])
      } else {
        value(!truth(disclosure))
      },
    ),
    ("expectedAction", expected_action),
    (
      "action",
      if truth(action) {
        object([
          ("rect", invoke(rect, [action])),
          ("inside", invoke(layout_inside, [action])),
          ("horizontallyInside", invoke(horizontally_inside, [action])),
          ("visible", invoke(visible, [action])),
          ("clippedByAncestor", invoke(clipped_by_ancestor, [action])),
          (
            "contentFits",
            value(
              number(get(action, "scrollWidth")) <=
              number(add(get(action, "clientWidth"), value(1.0))),
            ),
          ),
        ])
      } else {
        null_value
      },
    ),
    (
      "actionVisibleWhenApplicable",
      alternative(value(!truth(expected_action)), () => {
        invoke(global("Boolean"), [
          and_then(
            and_then(and_then(action, () => invoke(visible, [action])), () => {
              invoke(layout_inside, [action])
            }),
            () => {
              value(
                number(get(action, "scrollWidth")) <=
                number(add(get(action, "clientWidth"), value(1.0))),
              )
            },
          ),
        ])
      }),
    ),
    (
      "correctNavigation",
      if truth(compact) {
        and_then(invoke(visible, [compact_nav]), () => {
          value(!truth(invoke(visible, [desktop_nav])))
        })
      } else {
        and_then(invoke(visible, [desktop_nav]), () => {
          value(!truth(invoke(visible, [compact_nav])))
        })
      },
    ),
    ("compactNavigation", compact),
    (
      "noRootOverlap",
      call(root_rects, "every", [
        value((a : V, i : V) => {
          call(root_rects, "every", [
            value((b : V, j : V) => {
              alternative(value(number(i) >= number(j)), () => {
                value(!truth(invoke(overlap, [a, b])))
              })
            }),
          ])
        }),
      ]),
    ),
    ("contentOverlaps", content_overlaps),
    (
      "noContentOverlap",
      value(equal(get(content_overlaps, "length"), value(0.0))),
    ),
    (
      "surfaceChrome",
      object([
        ("expectedCount", binding(packet, 19)),
        (
          "elements",
          call(surface_chrome_elements, "map", [
            value((element : V) => {
              if instance(element, global("HTMLElement")) {
                object([
                  (
                    "text",
                    call(
                      call(get(element, "textContent"), "trim", []),
                      "slice",
                      [value(0.0), value(80.0)],
                    ),
                  ),
                  ("rect", invoke(rect, [element])),
                  ("visible", invoke(visible, [element])),
                  ("horizontallyInside", invoke(horizontally_inside, [element])),
                  (
                    "verticallyReachable",
                    invoke(vertically_reachable, [element]),
                  ),
                  ("clippedByAncestor", invoke(clipped_by_ancestor, [element])),
                  (
                    "contentFits",
                    value(
                      number(get(element, "scrollWidth")) <=
                      number(add(get(element, "clientWidth"), value(1.0))),
                    ),
                  ),
                ])
              } else {
                null_value
              }
            }),
          ]),
        ),
        ("overlaps", surface_chrome_overlaps),
        ("usable", surface_chrome_usable),
      ]),
    ),
    (
      "flowPrimaryWork",
      if truth(binding(packet, 20)) {
        object([
          (
            "chrome",
            if truth(flow_chrome) {
              invoke(rect, [flow_chrome])
            } else {
              null_value
            },
          ),
          ("title", flow_title_rect),
          ("tools", flow_tools_rect),
          ("controlCount", get(flow_controls, "length")),
          (
            "controls",
            call(flow_controls, "map", [
              value((control : V) => {
                object([
                  ("text", call(get(control, "textContent"), "trim", [])),
                  ("rect", invoke(rect, [control])),
                  ("inside", invoke(layout_inside, [control])),
                  ("horizontallyInside", invoke(horizontally_inside, [control])),
                  ("clippedByAncestor", invoke(clipped_by_ancestor, [control])),
                ])
              }),
            ]),
          ),
          ("titleToolsOverlap", flow_title_tools_overlap),
        ])
      } else {
        null_value
      },
    ),
    (
      "primaryWorkUsable",
      and_then(
        and_then(
          and_then(
            and_then(
              invoke(visible, [
                call(global("document"), "querySelector", [value("main")]),
              ]),
              () => {
                if truth(expected_action) {
                  invoke(global("Boolean"), [
                    and_then(
                      and_then(action, () => invoke(layout_inside, [action])),
                      () => {
                        value(
                          number(get(action, "scrollWidth")) <=
                          number(add(get(action, "clientWidth"), value(1.0))),
                        )
                      },
                    ),
                  ])
                } else {
                  value(true)
                }
              },
            ),
            () => surface_chrome_usable,
          ),
          () => flow_primary_work_usable,
        ),
        () => value(equal(get(content_overlaps, "length"), value(0.0))),
      ),
    ),
  ])
}
