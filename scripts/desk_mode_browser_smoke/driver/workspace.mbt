///|
async fn wait_two_animation_frames(session : V) -> V {
  ignore(wait(() => call(session, "evaluate", [probe(6, [])])))
  missing
}

///|
async fn tab_to_workspace_id(
  session : V,
  workspace_id : V,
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
          object([("label", label)]),
          object([("step", step)]),
          focus,
        ]),
      ]),
    )
    ignore(
      assert_(
        and_then(
          and_then(
            and_then(get(focus, "connected"), () => get(focus, "visible")),
            () => get(focus, "inViewport"),
          ),
          () => value(!truth(get(focus, "disabled"))),
        ),
        value(
          text(label) +
          " reached an unusable focus target: " +
          text(call(global("JSON"), "stringify", [focus])),
        ),
      ),
    )
    if equal(get(focus, "workspaceId"), workspace_id) {
      return focus
    }
    ignore(
      assert_(
        value(!truth(call(seen, "has", [get(focus, "key")]))),
        value(
          text(label) +
          " cycled before reaching workspace " +
          text(workspace_id) +
          ": " +
          text(call(global("JSON"), "stringify", [trace])),
        ),
      ),
    )
    ignore(call(seen, "add", [get(focus, "key")]))
  }
  invalid(
    construct(global("Error"), [
      value(
        text(label) +
        " did not reach workspace " +
        text(workspace_id) +
        " within " +
        text(max_steps) +
        " keyboard steps",
      ),
    ]),
  )
}

///|
async fn workspace_keyboard_state(session : V) -> V {
  wait(() => call(session, "evaluate", [probe(11, [])]))
}

///|
async fn navigate_workspace_keyboard_case(
  session : V,
  viewport : V,
  start_workspace_id : V,
  expected_row_count : V,
  expected_start_name : V,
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
  let url = value(
    text(base_url) +
    "/?locale=en-US&workspace=" +
    text(invoke(global("encodeURIComponent"), [start_workspace_id])),
  )

  ignore(
    wait(() => {
      call(session, "send", [value("Page.navigate"), object([("url", url)])])
    }),
  )
  ignore(
    wait_for(
      session,
      probe(12, [expected_row_count]),
      value(text(label) + " Home and row cardinality"),
      missing,
    ),
  )
  ignore(
    wait_for(
      session,
      probe(13, [start_workspace_id]),
      value(text(label) + " initial semantic selection"),
      missing,
    ),
  )
  ignore(
    wait_for(
      session,
      probe(14, [expected_start_name]),
      value(text(label) + " initial Home content"),
      missing,
    ),
  )
  ignore(wait_two_animation_frames(session))
  let initial_focus = active_keyboard_focus(session)

  ignore(
    assert_(
      value(equal(get(initial_focus, "tag"), value("body"))),
      value(
        text(label) +
        " must begin from natural document focus: " +
        text(call(global("JSON"), "stringify", [initial_focus])),
      ),
    ),
  )
  initial_focus
}

///|
async fn verify_workspace_keyboard_matrix(session : V, argument_1 : V) -> V {
  let destructured_3 = argument_1
  let cardinality = get(destructured_3, "cardinality")
  let expected_row_count = get(destructured_3, "expectedRowCount")
  let start_workspace_id = get(destructured_3, "startWorkspaceId")
  let start_workspace_name = get(destructured_3, "startWorkspaceName")
  let target_workspace_id = get(destructured_3, "targetWorkspaceId")
  let target_workspace_name = get(destructured_3, "targetWorkspaceName")
  let cases = list([])

  for index = value(0.0)
      number(index) < number(get(workspace_keyboard_viewports, "length"))
      index = add(index, value(1.0)) {
    let viewport = get(workspace_keyboard_viewports, text(index))

    let label = value(
      text(cardinality) +
      "-book keyboard " +
      text(get(viewport, "width")) +
      "x" +
      text(get(viewport, "height")),
    )

    let trace = list([])

    let initial_focus = navigate_workspace_keyboard_case(
      session, viewport, start_workspace_id, expected_row_count, start_workspace_name,
      label,
    )

    ignore(
      call(trace, "push", [
        merge([
          object([("operation", value("initial"))]),
          object([("label", label)]),
          initial_focus,
        ]),
      ]),
    )
    let before = workspace_keyboard_state(session)

    ignore(
      assert_(
        and_then(
          and_then(
            value(
              equal(
                get(get(before, "viewport"), "width"),
                get(viewport, "width"),
              ),
            ),
            () => {
              value(
                equal(
                  get(get(before, "viewport"), "height"),
                  get(viewport, "height"),
                ),
              )
            },
          ),
          () => {
            value(
              number(get(before, "documentWidth")) <=
              number(add(get(get(before, "viewport"), "width"), value(1.0))),
            )
          },
        ),
        value(
          text(label) +
          " viewport or document width mismatch: " +
          text(call(global("JSON"), "stringify", [before])),
        ),
      ),
    )
    ignore(
      assert_(
        and_then(
          value(equal(get(get(before, "rows"), "length"), expected_row_count)),
          () => {
            value(
              equal(
                call(get(before, "domOrder"), "join", [value("|")]),
                call(get(before, "visualOrder"), "join", [value("|")]),
              ),
            )
          },
        ),
        value(
          text(label) +
          " row DOM/visual order mismatch: " +
          text(call(global("JSON"), "stringify", [before])),
        ),
      ),
    )
    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              value(
                equal(get(get(before, "selectedIds"), "length"), value(1.0)),
              ),
              () => {
                value(
                  equal(get(get(before, "activeIds"), "length"), value(1.0)),
                )
              },
            ),
            () => {
              value(
                equal(
                  get(get(before, "selectedIds"), text(value(0.0))),
                  start_workspace_id,
                ),
              )
            },
          ),
          () => {
            value(
              equal(
                get(get(before, "activeIds"), text(value(0.0))),
                start_workspace_id,
              ),
            )
          },
        ),
        value(
          text(label) +
          " initial selected state mismatch: " +
          text(call(global("JSON"), "stringify", [before])),
        ),
      ),
    )
    ignore(
      assert_(
        if equal(get(viewport, "navigation"), value("compact")) {
          and_then(get(get(before, "navigation"), "compact"), () => {
            value(!truth(get(get(before, "navigation"), "desktop")))
          })
        } else {
          and_then(get(get(before, "navigation"), "desktop"), () => {
            value(!truth(get(get(before, "navigation"), "compact")))
          })
        },
        value(
          text(label) +
          " primary navigation form mismatch: " +
          text(call(global("JSON"), "stringify", [get(before, "navigation")])),
        ),
      ),
    )
    ignore(
      assert_(
        value(equal(get(get(before, "overlaps"), "length"), value(0.0))),
        value(
          text(label) +
          " panes overlap before keyboard selection: " +
          text(call(global("JSON"), "stringify", [get(before, "overlaps")])),
        ),
      ),
    )
    let target_index = call(get(before, "domOrder"), "indexOf", [
      target_workspace_id,
    ])

    ignore(
      assert_(
        value(number(target_index) >= number(value(0.0))),
        value(text(label) + " target workspace is missing"),
      ),
    )
    let focused = tab_to_workspace_id(
      session,
      target_workspace_id,
      trace,
      value(text(label) + " forward traversal"),
      missing,
    )

    let traversed_rows = call(
      call(trace, "filter", [
        value((item : V) => {
          and_then(value(equal(get(item, "operation"), value("Tab"))), () => {
            get(item, "workspaceId")
          })
        }),
      ]),
      "map",
      [value((item : V) => get(item, "workspaceId"))],
    )

    ignore(
      assert_(
        value(
          equal(
            call(traversed_rows, "join", [value("|")]),
            call(
              call(get(before, "domOrder"), "slice", [
                value(0.0),
                add(target_index, value(1.0)),
              ]),
              "join",
              [value("|")],
            ),
          ),
        ),
        value(
          text(label) +
          " row focus order mismatch: " +
          text(
            call(global("JSON"), "stringify", [
              object([
                ("traversedRows", traversed_rows),
                (
                  "expected",
                  call(get(before, "domOrder"), "slice", [
                    value(0.0),
                    add(target_index, value(1.0)),
                  ]),
                ),
                ("trace", trace),
              ]),
            ]),
          ),
        ),
      ),
    )
    ignore(
      assert_(
        and_then(get(focused, "focusVisible"), () => {
          get(focused, "focusIndicator")
        }),
        value(
          text(label) +
          " workspace focus has no visible indicator: " +
          text(call(global("JSON"), "stringify", [focused])),
        ),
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
          object([("label", value(text(label) + " activate"))]),
          focused,
        ]),
      ]),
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
    ignore(
      wait_for(
        session,
        probe(15, [
          target_workspace_id, target_workspace_id, target_workspace_id, target_workspace_name,
        ]),
        value(text(label) + " activated selection agreement"),
        missing,
      ),
    )
    ignore(wait_two_animation_frames(session))
    let retained_focus = active_keyboard_focus(session)

    ignore(
      assert_(
        and_then(
          and_then(
            value(
              equal(get(retained_focus, "workspaceId"), target_workspace_id),
            ),
            () => get(retained_focus, "focusVisible"),
          ),
          () => get(retained_focus, "focusIndicator"),
        ),
        value(
          text(label) +
          " did not retain focus on the activated workspace: " +
          text(call(global("JSON"), "stringify", [retained_focus])),
        ),
      ),
    )
    ignore(
      call(trace, "push", [
        merge([
          object([("operation", value("retained focus"))]),
          object([("label", label)]),
          retained_focus,
        ]),
      ]),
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
    let reverse_focus = active_keyboard_focus(session)

    ignore(
      call(trace, "push", [
        merge([
          object([("operation", value("Shift+Tab"))]),
          object([("label", value(text(label) + " reverse"))]),
          reverse_focus,
        ]),
      ]),
    )
    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              and_then(get(reverse_focus, "connected"), () => {
                get(reverse_focus, "visible")
              }),
              () => get(reverse_focus, "inViewport"),
            ),
            () => value(!truth(get(reverse_focus, "disabled"))),
          ),
          () => {
            if equal(target_index, value(0.0)) {
              value(equal(get(reverse_focus, "workspaceId"), value("")))
            } else {
              value(
                equal(
                  get(reverse_focus, "workspaceId"),
                  get(
                    get(before, "domOrder"),
                    text(value(number(target_index) - number(value(1.0)))),
                  ),
                ),
              )
            }
          },
        ),
        value(
          text(label) +
          " reverse traversal mismatch: " +
          text(call(global("JSON"), "stringify", [reverse_focus])),
        ),
      ),
    )
    ignore(dispatch_key(session, value("Tab"), value("Tab"), missing))
    ignore(wait_two_animation_frames(session))
    let returned_focus = active_keyboard_focus(session)

    ignore(
      call(trace, "push", [
        merge([
          object([("operation", value("Tab"))]),
          object([("label", value(text(label) + " return"))]),
          returned_focus,
        ]),
      ]),
    )
    ignore(
      assert_(
        and_then(
          and_then(
            value(
              equal(get(returned_focus, "workspaceId"), target_workspace_id),
            ),
            () => get(returned_focus, "focusVisible"),
          ),
          () => get(returned_focus, "focusIndicator"),
        ),
        value(
          text(label) +
          " forward return did not restore target focus: " +
          text(call(global("JSON"), "stringify", [returned_focus])),
        ),
      ),
    )
    let after = workspace_keyboard_state(session)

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
                          value(
                            equal(
                              get(get(after, "selectedIds"), "length"),
                              value(1.0),
                            ),
                          ),
                          () => {
                            value(
                              equal(
                                get(get(after, "activeIds"), "length"),
                                value(1.0),
                              ),
                            )
                          },
                        ),
                        () => {
                          value(
                            equal(
                              get(get(after, "selectedIds"), text(value(0.0))),
                              target_workspace_id,
                            ),
                          )
                        },
                      ),
                      () => {
                        value(
                          equal(
                            get(get(after, "activeIds"), text(value(0.0))),
                            target_workspace_id,
                          ),
                        )
                      },
                    ),
                    () => {
                      value(
                        equal(get(after, "workspaceParam"), target_workspace_id),
                      )
                    },
                  ),
                  () => {
                    value(
                      equal(get(after, "selectedName"), target_workspace_name),
                    )
                  },
                ),
                () => {
                  call(get(after, "browserWorkspace"), "includes", [
                    target_workspace_name,
                  ])
                },
              ),
              () => get(after, "homeReady"),
            ),
            () => {
              value(
                number(get(after, "documentWidth")) <=
                number(add(get(get(after, "viewport"), "width"), value(1.0))),
              )
            },
          ),
          () => value(equal(get(get(after, "overlaps"), "length"), value(0.0))),
        ),
        value(
          text(label) +
          " final product state disagrees: " +
          text(call(global("JSON"), "stringify", [after])),
        ),
      ),
    )
    let screenshot = capture_desk_screenshot(
      session,
      value(
        "desk-keyboard-" +
        text(cardinality) +
        "-" +
        text(get(viewport, "width")) +
        "x" +
        text(get(viewport, "height")),
      ),
      get(viewport, "width"),
      get(viewport, "height"),
    )

    ignore(
      call(cases, "push", [
        object([
          ("cardinality", cardinality),
          ("viewport", viewport),
          (
            "activationKey",
            if equal(activation_key, value(" ")) {
              value("Space")
            } else {
              value("Enter")
            },
          ),
          ("startWorkspaceId", start_workspace_id),
          ("targetWorkspaceId", target_workspace_id),
          (
            "changedSelection",
            value(!equal(start_workspace_id, target_workspace_id)),
          ),
          ("screenshot", screenshot),
          ("before", before),
          ("after", after),
          ("trace", trace),
        ]),
      ]),
    )
  }
  cases
}

///|
fn write_workspace_keyboard_partial_proof(cardinality : V, cases : V) -> V {
  let proof_path = call(path, "join", [
    fixture_root,
    value("desk-workspace-keyboard-" + text(cardinality) + "-proof.json"),
  ])

  ignore(
    call(fs, "writeFileSync", [
      proof_path,
      value(
        text(
          call(global("JSON"), "stringify", [
            object([
              ("kind", value("moondesk-workspace-keyboard-partial-proof.v1")),
              ("cardinality", cardinality),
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
  proof_path
}

///|
async fn verify_keyboard_acceptance(session : V) -> V {
  let prepared = wait(() => call(session, "evaluate", [probe(16, [])]))

  ignore(
    assert_(
      prepared,
      value(
        "Library storage disclosure summary is missing or cannot receive focus",
      ),
    ),
  )
  ignore(dispatch_key(session, value(" "), value("Space"), missing))
  ignore(
    wait_for(
      session,
      probe(17, []),
      value("Space to open the library storage disclosure"),
      missing,
    ),
  )
  ignore(dispatch_key(session, value("Escape"), value("Escape"), missing))
  ignore(
    wait_for(
      session,
      probe(18, []),
      value(
        "Escape to close the library storage disclosure and restore summary focus",
      ),
      missing,
    ),
  )
  let navigation_prepared = wait(() => {
    call(session, "evaluate", [probe(19, [])])
  })

  ignore(
    assert_(
      navigation_prepared,
      value(
        "Pages primary navigation button is missing or cannot receive focus",
      ),
    ),
  )
  ignore(dispatch_key(session, value(" "), value("Space"), missing))
  ignore(
    wait_for(
      session,
      probe(20, []),
      value("Space to activate Pages primary navigation"),
      missing,
    ),
  )
  ignore(
    wait_for(
      session,
      probe(21, []),
      value("Pages surface after keyboard navigation"),
      missing,
    ),
  )
  missing
}

///|
async fn capture_desk_screenshot(
  session : V,
  name : V,
  width : V,
  height : V,
) -> V {
  let result = wait(() => {
    call(session, "send", [
      value("Page.captureScreenshot"),
      object([
        ("format", value("png")),
        ("captureBeyondViewport", value(false)),
        ("fromSurface", value(true)),
      ]),
    ])
  })

  ignore(
    assert_(
      and_then(
        value(equal(value(kind(get(result, "data"))), value("string"))),
        () => {
          value(number(get(get(result, "data"), "length")) > number(value(0.0)))
        },
      ),
      value(text(name) + " screenshot returned no PNG data"),
    ),
  )
  let buffer = call(global("Buffer"), "from", [
    get(result, "data"),
    value("base64"),
  ])

  let signature = call(
    call(buffer, "subarray", [value(0.0), value(8.0)]),
    "toString",
    [value("hex")],
  )

  ignore(
    assert_(
      value(equal(signature, value("89504e470d0a1a0a"))),
      value(text(name) + " screenshot is not a PNG"),
    ),
  )
  ignore(
    assert_(
      value(number(get(buffer, "length")) > number(value(1024.0))),
      value(
        text(name) +
        " screenshot is unexpectedly small: " +
        text(get(buffer, "length")) +
        " bytes",
      ),
    ),
  )
  ignore(
    assert_(
      value(equal(call(buffer, "readUInt32BE", [value(16.0)]), width)),
      value(text(name) + " screenshot width mismatch"),
    ),
  )
  ignore(
    assert_(
      value(equal(call(buffer, "readUInt32BE", [value(20.0)]), height)),
      value(text(name) + " screenshot height mismatch"),
    ),
  )
  let screenshot_dir = call(path, "join", [fixture_root, value("screenshots")])

  ignore(
    call(fs, "mkdirSync", [screenshot_dir, object([("recursive", value(true))])]),
  )
  let screenshot_path = call(path, "join", [
    screenshot_dir,
    value(text(name) + ".png"),
  ])

  ignore(call(fs, "writeFileSync", [screenshot_path, buffer]))
  ignore(
    assert_(
      value(
        equal(
          get(call(fs, "statSync", [screenshot_path]), "size"),
          get(buffer, "length"),
        ),
      ),
      value(text(name) + " screenshot was not written completely"),
    ),
  )
  screenshot_path
}

///|
async fn capture_desk_viewport(
  session : V,
  label : V,
  width : V,
  height : V,
) -> V {
  ignore(set_viewport(session, width, height, missing, missing))
  ignore(
    wait_for(
      session,
      probe(22, [width]),
      value(text(label) + " viewport"),
      missing,
    ),
  )
  ignore(verify_desk_visual_layout(session, label))
  capture_desk_screenshot(
    session,
    value("desk-" + text(label) + "-" + text(width) + "x" + text(height)),
    width,
    height,
  )
}
