///|
fn screen_reader_ax_property_value(value_ : V) -> V {
  if !truth(value_) || !equal(value(kind(value_)), value("object")) {
    return or_else(value_, () => null_value)
  }
  or_else(or_else(get(value_, "value"), () => get(value_, "description")), () =>
    null_value)
}

///|
fn screen_reader_ax_nodes(tree : V) -> V {
  call(or_else(get(tree, "nodes"), () => list([])), "map", [
    value((node : V) => {
      object([
        ("nodeId", get(node, "nodeId")),
        ("parentId", or_else(get(node, "parentId"), () => value(""))),
        ("childIds", or_else(get(node, "childIds"), () => list([]))),
        (
          "backendDOMNodeId",
          or_else(get(node, "backendDOMNodeId"), () => value(0.0)),
        ),
        ("ignored", invoke(global("Boolean"), [get(node, "ignored")])),
        (
          "role",
          or_else(screen_reader_ax_property_value(get(node, "role")), () => {
            value("")
          }),
        ),
        (
          "name",
          or_else(screen_reader_ax_property_value(get(node, "name")), () => {
            value("")
          }),
        ),
        (
          "description",
          or_else(screen_reader_ax_property_value(get(node, "description")), () => {
            value("")
          }),
        ),
        (
          "properties",
          call(global("Object"), "fromEntries", [
            call(or_else(get(node, "properties"), () => list([])), "map", [
              value((property : V) => {
                list([
                  get(property, "name"),
                  screen_reader_ax_property_value(get(property, "value")),
                ])
              }),
            ]),
          ]),
        ),
      ])
    }),
  ])
}

///|
fn screen_reader_ax_subtree(nodes : V, root_node_id : V) -> V {
  let by_id = construct(global("Map"), [
    call(nodes, "map", [value((node : V) => list([get(node, "nodeId"), node]))]),
  ])

  let result = list([])

  let pending = list([root_node_id])

  let seen = construct(global("Set"), [])

  while number(get(pending, "length")) > number(value(0.0)) {
    let node_id = call(pending, "shift", [])

    if truth(call(seen, "has", [node_id])) {
      continue
    }
    ignore(call(seen, "add", [node_id]))
    let node = call(by_id, "get", [node_id])

    if !truth(node) {
      continue
    }
    ignore(call(result, "push", [node]))
    ignore(call(pending, "push", spread([as_array(get(node, "childIds"))])))
  }
  result
}

///|
fn screen_reader_ax_text(nodes : V) -> V {
  call(
    call(
      call(
        call(
          call(
            call(nodes, "filter", [
              value((node : V) => {
                and_then(
                  and_then(value(!truth(get(node, "ignored"))), () => {
                    alternative(
                      value(equal(get(node, "role"), value("StaticText"))),
                      () => {
                        value(equal(get(node, "role"), value("InlineTextBox")))
                      },
                    )
                  }),
                  () => get(node, "name"),
                )
              }),
            ]),
            "map",
            [value((node : V) => get(node, "name"))],
          ),
          "filter",
          [
            value((value_ : V, index : V, values : V) => {
              alternative(value(equal(index, value(0.0))), () => {
                value(
                  !equal(
                    value_,
                    get(values, text(value(number(index) - number(value(1.0))))),
                  ),
                )
              })
            }),
          ],
        ),
        "join",
        [value(" ")],
      ),
      "trim",
      [],
    ),
    "replace",
    [pattern("\\s+", "g"), value(" ")],
  )
}

///|
async fn screen_reader_ax_subtree_for_selector(session : V, selector : V) -> V {
  let evaluated = wait(() => {
    call(session, "send", [
      value("Runtime.evaluate"),
      object([
        ("expression", probe(4, [selector])),
        ("returnByValue", value(false)),
      ]),
    ])
  })

  let object_id = get(get(evaluated, "result"), "objectId")

  ignore(
    assert_(
      object_id,
      value("Screen-reader selector is missing: " + text(selector)),
    ),
  )
  defer @async.protect_from_cancel(() => release_handle(session, object_id))
  let described = wait(() => {
    call(session, "send", [
      value("DOM.describeNode"),
      object([("objectId", object_id)]),
    ])
  })

  let backend_node_id = get(get(described, "node"), "backendNodeId")

  ignore(
    assert_(
      backend_node_id,
      value("Screen-reader selector has no backend node: " + text(selector)),
    ),
  )
  let nodes = screen_reader_ax_nodes(
    wait(() => {
      call(session, "send", [value("Accessibility.getFullAXTree"), object([])])
    }),
  )

  let root = call(nodes, "find", [
    value((node : V) => {
      and_then(value(!truth(get(node, "ignored"))), () => {
        value(equal(get(node, "backendDOMNodeId"), backend_node_id))
      })
    }),
  ])

  ignore(
    assert_(
      root,
      add(
        value("Full accessibility tree omitted " + text(selector) + ": "),
        value(
          text(
            call(global("JSON"), "stringify", [
              call(nodes, "slice", [value(0.0), value(40.0)]),
            ]),
          ),
        ),
      ),
    ),
  )
  let subtree = screen_reader_ax_subtree(nodes, get(root, "nodeId"))

  object([
    ("selector", selector),
    ("backendNodeId", backend_node_id),
    ("root", root),
    ("text", screen_reader_ax_text(subtree)),
    ("nodes", subtree),
  ])
}

///|
async fn screen_reader_dom_evidence_for_ax_nodes(session : V, nodes : V) -> V {
  let evidence = list([])

  for node in entries(nodes) {
    if !truth(get(node, "backendDOMNodeId")) {
      ignore(
        call(evidence, "push", [merge([node, object([("dom", null_value)])])]),
      )
      continue
    }
    let resolved = wait(() => {
      call(session, "send", [
        value("DOM.resolveNode"),
        object([("backendNodeId", get(node, "backendDOMNodeId"))]),
      ])
    })

    let object_id = get(get(resolved, "object"), "objectId")

    if !truth(object_id) {
      ignore(
        call(evidence, "push", [merge([node, object([("dom", null_value)])])]),
      )
      continue
    }
    defer @async.protect_from_cancel(() => release_handle(session, object_id))
    let described = wait(() => {
      call(session, "send", [
        value("Runtime.callFunctionOn"),
        object([
          ("objectId", object_id),
          ("functionDeclaration", probe(210, [])),
          ("returnByValue", value(true)),
        ]),
      ])
    })

    ignore(
      call(evidence, "push", [
        merge([
          node,
          object([
            (
              "dom",
              or_else(get(get(described, "result"), "value"), () => null_value),
            ),
          ]),
        ]),
      ]),
    )
  }
  evidence
}

///|
async fn activate_screen_reader_palette_command(
  session : V,
  command : V,
  label : V,
) -> V {
  ignore(
    dispatch_key(
      session,
      value("k"),
      value("KeyK"),
      object([("meta", value(true))]),
    ),
  )
  ignore(
    wait_for(
      session,
      probe(201, []),
      value(text(label) + " palette input"),
      missing,
    ),
  )
  ignore(
    dispatch_key(
      session,
      value("a"),
      value("KeyA"),
      object([("meta", value(true)), ("commands", list([value("selectAll")]))]),
    ),
  )
  ignore(dispatch_key(session, value("Backspace"), value("Backspace"), missing))
  ignore(
    wait_for(
      session,
      probe(211, []),
      value(text(label) + " cleared palette query"),
      missing,
    ),
  )
  ignore(
    wait(() => {
      call(session, "send", [
        value("Input.insertText"),
        object([("text", command)]),
      ])
    }),
  )
  ignore(
    wait_for(
      session,
      probe(212, [command]),
      value(text(label) + " palette query"),
      missing,
    ),
  )
  ignore(dispatch_key(session, value("Tab"), value("Tab"), missing))
  ignore(wait_two_animation_frames(session))
  ignore(dispatch_key(session, value("Tab"), value("Tab"), missing))
  ignore(wait_two_animation_frames(session))
  let focused = active_keyboard_focus(session)

  ignore(
    assert_(
      and_then(
        value(
          equal(get(focused, "dialogTestid"), value("command-palette-panel")),
        ),
        () => call(get(focused, "text"), "includes", [command]),
      ),
      value(
        text(label) +
        " did not reach " +
        text(command) +
        " by keyboard: " +
        text(call(global("JSON"), "stringify", [focused])),
      ),
    ),
  )
  ignore(dispatch_key(session, value("Enter"), value("Enter"), missing))
  focused
}

///|
async fn open_screen_reader_destination(
  session : V,
  viewport : V,
  destination : V,
  index : V,
) -> V {
  let trace = list([])

  if equal(get(destination, "source"), value("primary-navigation")) {
    ignore(
      activate_destination_by_keyboard(
        session, viewport, destination, trace, index,
      ),
    )
  } else {
    ignore(navigate_to_accessibility_home(session, viewport))
    let focused = activate_screen_reader_palette_command(
      session,
      get(destination, "command"),
      value(text(get(destination, "label")) + " destination"),
    )

    ignore(
      call(trace, "push", [
        merge([
          object([
            (
              "operation",
              value(
                "Keyboard palette command " + text(get(destination, "command")),
              ),
            ),
          ]),
          focused,
        ]),
      ]),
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
  }
  trace
}

///|
async fn screen_reader_route_dom_state(session : V) -> V {
  wait(() => call(session, "evaluate", [probe(213, [])]))
}

///|
async fn prove_screen_reader_route_case(
  session : V,
  viewport : V,
  destination : V,
  index : V,
) -> V {
  let label = value(
    "screen-reader " +
    text(get(destination, "label")) +
    " " +
    text(get(viewport, "width")) +
    "x" +
    text(get(viewport, "height")),
  )

  let trace = open_screen_reader_destination(
    session, viewport, destination, index,
  )

  let dom = screen_reader_route_dom_state(session)

  let ax_nodes = call(
    screen_reader_ax_nodes(
      wait(() => {
        call(session, "send", [value("Accessibility.getFullAXTree"), object([])])
      }),
    ),
    "filter",
    [value((node : V) => value(!truth(get(node, "ignored"))))],
  )

  let main_nodes = call(ax_nodes, "filter", [
    value((node : V) => {
      and_then(value(equal(get(node, "role"), value("main"))), () => {
        value(
          equal(
            get(node, "name"),
            value(text(get(destination, "label")) + " workspace"),
          ),
        )
      })
    }),
  ])

  let primary_navigation_nodes = call(ax_nodes, "filter", [
    value((node : V) => {
      and_then(value(equal(get(node, "role"), value("navigation"))), () => {
        value(equal(get(node, "name"), value("Primary destinations")))
      })
    }),
  ])

  let unnamed_action_nodes = call(ax_nodes, "filter", [
    value((node : V) => {
      and_then(
        call(screen_reader_actionable_roles, "has", [get(node, "role")]),
        () => value(equal(call(get(node, "name"), "trim", []), value(""))),
      )
    }),
  ])

  let decorative_name_nodes = call(ax_nodes, "filter", [
    value((node : V) => {
      call(
        list([value(">"), value("X"), value("⌄"), value("⌃")]),
        "includes",
        [call(get(node, "name"), "trim", [])],
      )
    }),
  ])

  let unnamed_actions = screen_reader_dom_evidence_for_ax_nodes(
    session, unnamed_action_nodes,
  )

  let decorative_names = screen_reader_dom_evidence_for_ax_nodes(
    session, decorative_name_nodes,
  )

  let landmarks = call(
    call(ax_nodes, "filter", [
      value((node : V) => {
        call(screen_reader_landmark_roles, "has", [get(node, "role")])
      }),
    ]),
    "map",
    [
      value((node : V) => {
        object([
          ("role", get(node, "role")),
          ("name", call(get(node, "name"), "trim", [])),
        ])
      }),
    ],
  )

  let landmark_counts = construct(global("Map"), [])

  for landmark in entries(landmarks) {
    let key = value(
      text(get(landmark, "role")) + "\u{0000}" + text(get(landmark, "name")),
    )

    ignore(
      call(landmark_counts, "set", [
        key,
        add(
          or_else(call(landmark_counts, "get", [key]), () => value(0.0)),
          value(1.0),
        ),
      ]),
    )
  }
  let duplicate_landmarks = call(
    call(
      list(spread([as_array(call(landmark_counts, "entries", []))])),
      "filter",
      [
        value((argument_0 : V) => {
          let destructured_27 = argument_0
          let count = get(destructured_27, "1")
          value(number(count) > number(value(1.0)))
        }),
      ],
    ),
    "map",
    [
      value((argument_0 : V) => {
        let destructured_28 = argument_0
        let key = get(destructured_28, "0")
        let count = get(destructured_28, "1")
        let destructured_29 = call(key, "split", [value("\u{0000}")])
        let role = get(destructured_29, "0")
        let name = get(destructured_29, "1")

        object([("role", role), ("name", name), ("count", count)])
      }),
    ],
  )

  let heading_skips = call(
    call(get(dom, "headings"), "slice", [value(1.0)]),
    "filter",
    [
      value((heading : V, heading_index : V) => {
        value(
          number(get(heading, "level")) >
          number(
            add(
              get(get(get(dom, "headings"), text(heading_index)), "level"),
              value(1.0),
            ),
          ),
        )
      }),
    ],
  )

  let expected_primary_selection = value(1.0)

  ignore(
    assert_(
      and_then(
        and_then(
          and_then(value(equal(get(dom, "mainCount"), value(1.0))), () => {
            value(equal(get(dom, "mainIdCount"), value(1.0)))
          }),
          () => {
            value(
              equal(
                get(dom, "mainName"),
                value(text(get(destination, "label")) + " workspace"),
              ),
            )
          },
        ),
        () => value(equal(get(main_nodes, "length"), value(1.0))),
      ),
      add(
        value(text(label) + " main landmark mismatch: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([("dom", dom), ("mainNodes", main_nodes)]),
            ]),
          ),
        ),
      ),
    ),
  )
  ignore(
    assert_(
      and_then(
        and_then(value(equal(get(dom, "primaryNavigationCount"), value(1.0))), () => {
          value(
            equal(
              get(dom, "primaryNavigationName"),
              value("Primary destinations"),
            ),
          )
        }),
        () => value(equal(get(primary_navigation_nodes, "length"), value(1.0))),
      ),
      add(
        value(text(label) + " primary navigation mismatch: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("dom", dom),
                ("primaryNavigationNodes", primary_navigation_nodes),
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
        and_then(
          and_then(value(!truth(get(dom, "horizontalOverflow"))), () => {
            value(
              number(get(dom, "documentWidth")) <=
              number(add(get(dom, "viewportWidth"), value(1.0))),
            )
          }),
          () => value(equal(get(dom, "scrollX"), value(0.0))),
        ),
        () => value(equal(get(dom, "scrollY"), value(0.0))),
      ),
      add(
        value(text(label) + " has horizontal overflow or a shifted viewport: "),
        value(text(call(global("JSON"), "stringify", [dom]))),
      ),
    ),
  )
  ignore(
    assert_(
      and_then(
        value(
          equal(get(get(dom, "selected"), "length"), expected_primary_selection),
        ),
        () => {
          call(get(dom, "selected"), "every", [
            value((item : V) => {
              and_then(
                and_then(value(equal(get(item, "current"), value("page"))), () => {
                  value(equal(get(item, "pressed"), value("true")))
                }),
                () => get(item, "active"),
              )
            }),
          ])
        },
      ),
      value(
        text(label) +
        " selected/current mismatch: " +
        text(call(global("JSON"), "stringify", [get(dom, "selected")])),
      ),
    ),
  )
  ignore(
    assert_(
      and_then(
        and_then(
          value(
            number(get(get(dom, "headings"), "length")) > number(value(0.0)),
          ),
          () => {
            value(
              equal(
                get(get(get(dom, "headings"), text(value(0.0))), "level"),
                value(1.0),
              ),
            )
          },
        ),
        () => value(equal(get(heading_skips, "length"), value(0.0))),
      ),
      value(
        text(label) +
        " heading order mismatch: " +
        text(call(global("JSON"), "stringify", [get(dom, "headings")])),
      ),
    ),
  )
  ignore(
    assert_(
      value(equal(get(unnamed_actions, "length"), value(0.0))),
      value(
        text(label) +
        " exposes unnamed actions: " +
        text(call(global("JSON"), "stringify", [unnamed_actions])),
      ),
    ),
  )
  ignore(
    assert_(
      value(equal(get(decorative_names, "length"), value(0.0))),
      value(
        text(label) +
        " exposes decorative text: " +
        text(call(global("JSON"), "stringify", [decorative_names])),
      ),
    ),
  )
  ignore(
    assert_(
      value(equal(get(duplicate_landmarks, "length"), value(0.0))),
      add(
        value(text(label) + " duplicates role/name landmarks: "),
        value(text(call(global("JSON"), "stringify", [duplicate_landmarks]))),
      ),
    ),
  )
  let announcement = screen_reader_ax_subtree_for_selector(
    session,
    value("[data-testid=\"destination-announcement\"]"),
  )

  let expected_announcement = value(
    text(get(destination, "label")) +
    " destination. Selected book: Research Alpha.",
  )

  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  and_then(
                    value(
                      equal(
                        get(get(dom, "announcement"), "text"),
                        expected_announcement,
                      ),
                    ),
                    () => {
                      value(
                        equal(
                          get(get(dom, "announcement"), "role"),
                          value("status"),
                        ),
                      )
                    },
                  ),
                  () => {
                    value(
                      equal(
                        get(get(dom, "announcement"), "live"),
                        value("polite"),
                      ),
                    )
                  },
                ),
                () => {
                  value(
                    equal(
                      get(get(dom, "announcement"), "atomic"),
                      value("true"),
                    ),
                  )
                },
              ),
              () => {
                value(
                  equal(get(get(announcement, "root"), "role"), value("status")),
                )
              },
            ),
            () => {
              value(
                equal(
                  get(get(get(announcement, "root"), "properties"), "live"),
                  value("polite"),
                ),
              )
            },
          ),
          () => {
            value(
              equal(
                get(get(get(announcement, "root"), "properties"), "atomic"),
                value(true),
              ),
            )
          },
        ),
        () => value(equal(get(announcement, "text"), expected_announcement)),
      ),
      add(
        value(text(label) + " announcement mismatch: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([("dom", get(dom, "announcement")), ("ax", announcement)]),
            ]),
          ),
        ),
      ),
    ),
  )
  let mut screenshot = value("")

  if truth(
      call(list([value("Desk"), value("Flow")]), "includes", [
        get(destination, "label"),
      ]),
    ) {
    screenshot = capture_desk_screenshot(
      session,
      value(
        "desk-screen-reader-" +
        text(get(destination, "activity")) +
        "-" +
        text(get(viewport, "width")) +
        "x" +
        text(get(viewport, "height")),
      ),
      get(viewport, "width"),
      get(viewport, "height"),
    )
  }
  object([
    (
      "caseId",
      value(
        "route-" +
        text(get(destination, "activity")) +
        "-" +
        text(get(viewport, "width")) +
        "x" +
        text(get(viewport, "height")),
      ),
    ),
    ("kind", value("route-landmark")),
    ("viewport", viewport),
    ("destination", get(destination, "label")),
    ("destinationSource", get(destination, "source")),
    ("expectedPrimarySelection", expected_primary_selection),
    ("dom", dom),
    (
      "accessibility",
      object([
        ("main", main_nodes),
        ("primaryNavigation", primary_navigation_nodes),
        ("landmarks", landmarks),
        ("announcement", announcement),
        ("unnamedActions", unnamed_actions),
        ("decorativeNames", decorative_names),
        ("duplicateLandmarks", duplicate_landmarks),
      ]),
    ),
    ("headingSkips", heading_skips),
    ("trace", trace),
    ("screenshot", screenshot),
  ])
}

///|
async fn prove_screen_reader_palette_case(session : V, viewport : V) -> V {
  let label = value(
    "screen-reader palette " +
    text(get(viewport, "width")) +
    "x" +
    text(get(viewport, "height")),
  )

  let trace = list([])

  let start = begin_keyboard_case(
    session,
    viewport,
    add(
      value(
        text(base_url) +
        "/?locale=en-US&activity=home&workspace=book-research-alpha&",
      ),
      value(
        "screen_reader_case=palette-" +
        text(get(viewport, "width")) +
        "x" +
        text(get(viewport, "height")),
      ),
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
    value("command-palette-toggle"),
    trace,
    label,
    object([("maxSteps", value(14.0))]),
  )

  ignore(assert_usable_keyboard_focus(trigger, value(text(label) + " trigger")))
  let trigger_before = wait(() => call(session, "evaluate", [probe(214, [])]))

  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            and_then(get(trigger_before, "visible"), () => {
              value(equal(get(trigger_before, "haspopup"), value("dialog")))
            }),
            () => value(equal(get(trigger_before, "expanded"), value("false"))),
          ),
          () => {
            call(get(trigger_before, "keyshortcuts"), "includes", [
              value("Meta+K"),
            ])
          },
        ),
        () => {
          call(get(trigger_before, "keyshortcuts"), "includes", [
            value("Control+K"),
          ])
        },
      ),
      add(
        value(text(label) + " closed trigger semantics mismatch: "),
        value(text(call(global("JSON"), "stringify", [trigger_before]))),
      ),
    ),
  )
  ignore(
    activate_keyboard_focus(
      session,
      value("command-palette-toggle"),
      value("Enter"),
      trace,
      label,
    ),
  )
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
      merge([object([("operation", value("Palette input autofocus"))]), opened]),
    ]),
  )
  let trigger_open = wait(() => call(session, "evaluate", [probe(215, [])]))

  let panel = screen_reader_ax_subtree_for_selector(
    session,
    value("[data-testid=\"command-palette-panel\"]"),
  )

  let input = accessibility_node_for_selector(
    session,
    value("[data-testid=\"command-palette-input\"]"),
  )

  let close = accessibility_node_for_selector(
    session,
    value("[data-testid=\"command-palette-close\"]"),
  )

  let exposed_palette_decoration = call(get(panel, "nodes"), "filter", [
    value((node : V) => {
      and_then(value(!truth(get(node, "ignored"))), () => {
        alternative(
          call(list([value(">"), value("X")]), "includes", [
            call(get(node, "name"), "trim", []),
          ]),
          () => {
            call(call(get(node, "name"), "trim", []), "startsWith", [
              value("> "),
            ])
          },
        )
      })
    }),
  ])

  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  and_then(
                    and_then(
                      and_then(
                        and_then(
                          and_then(
                            and_then(
                              and_then(
                                value(
                                  equal(
                                    get(trigger_open, "expanded"),
                                    value("true"),
                                  ),
                                ),
                                () => {
                                  value(
                                    equal(
                                      get(trigger_open, "panelCount"),
                                      value(1.0),
                                    ),
                                  )
                                },
                              ),
                              () => get(trigger_open, "focusInside"),
                            ),
                            () => {
                              value(
                                equal(
                                  get(get(panel, "root"), "role"),
                                  value("dialog"),
                                ),
                              )
                            },
                          ),
                          () => {
                            value(
                              equal(
                                get(get(panel, "root"), "name"),
                                value("Commands"),
                              ),
                            )
                          },
                        ),
                        () => {
                          alternative(
                            value(
                              equal(
                                get(
                                  get(get(panel, "root"), "properties"),
                                  "modal",
                                ),
                                value(true),
                              ),
                            ),
                            () => {
                              value(
                                equal(
                                  get(
                                    get(get(panel, "root"), "properties"),
                                    "modal",
                                  ),
                                  value("true"),
                                ),
                              )
                            },
                          )
                        },
                      ),
                      () => value(equal(get(input, "role"), value("textbox"))),
                    ),
                    () => {
                      value(equal(get(input, "name"), value("Search commands")))
                    },
                  ),
                  () => value(equal(get(close, "role"), value("button"))),
                ),
                () => {
                  value(
                    equal(get(close, "name"), value("Close command palette")),
                  )
                },
              ),
              () => {
                call(get(panel, "nodes"), "some", [
                  value((node : V) => {
                    value(
                      equal(
                        get(node, "nodeId"),
                        get(get(panel, "root"), "nodeId"),
                      ),
                    )
                  }),
                ])
              },
            ),
            () => {
              call(get(panel, "nodes"), "some", [
                value((node : V) => {
                  and_then(value(equal(get(node, "role"), value("textbox"))), () => {
                    value(equal(get(node, "name"), value("Search commands")))
                  })
                }),
              ])
            },
          ),
          () => {
            call(get(panel, "nodes"), "some", [
              value((node : V) => {
                and_then(value(equal(get(node, "role"), value("button"))), () => {
                  value(
                    equal(get(node, "name"), value("Close command palette")),
                  )
                })
              }),
            ])
          },
        ),
        () => {
          value(equal(get(exposed_palette_decoration, "length"), value(0.0)))
        },
      ),
      add(
        value(text(label) + " open dialog semantics mismatch: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("triggerOpen", trigger_open),
                ("panel", panel),
                ("input", input),
                ("close", close),
                ("exposedPaletteDecoration", exposed_palette_decoration),
              ]),
            ]),
          ),
        ),
      ),
    ),
  )
  let screenshot = capture_desk_screenshot(
    session,
    value(
      "desk-screen-reader-palette-" +
      text(get(viewport, "width")) +
      "x" +
      text(get(viewport, "height")),
    ),
    get(viewport, "width"),
    get(viewport, "height"),
  )

  ignore(dispatch_key(session, value("Escape"), value("Escape"), missing))
  ignore(
    wait_for(
      session,
      probe(205, []),
      value(text(label) + " Escape close"),
      missing,
    ),
  )
  ignore(wait_two_animation_frames(session))
  let restored = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([object([("operation", value("Escape"))]), restored]),
    ]),
  )
  let trigger_after = wait(() => call(session, "evaluate", [probe(216, [])]))

  ignore(
    assert_(
      and_then(
        and_then(value(equal(get(restored, "key"), get(trigger, "key"))), () => {
          value(equal(get(restored, "testid"), value("command-palette-toggle")))
        }),
        () => value(equal(trigger_after, value("false"))),
      ),
      add(
        value(text(label) + " did not restore the exact trigger: "),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("trigger", trigger),
                ("restored", restored),
                ("triggerAfter", trigger_after),
              ]),
            ]),
          ),
        ),
      ),
    ),
  )
  object([
    (
      "caseId",
      value(
        "palette-" +
        text(get(viewport, "width")) +
        "x" +
        text(get(viewport, "height")),
      ),
    ),
    ("kind", value("command-palette")),
    ("viewport", viewport),
    ("triggerBefore", trigger_before),
    ("triggerOpen", trigger_open),
    ("triggerAfter", trigger_after),
    ("opened", opened),
    ("restored", restored),
    (
      "accessibility",
      object([("panel", panel), ("input", input), ("close", close)]),
    ),
    ("screenshot", screenshot),
    ("trace", trace),
  ])
}
