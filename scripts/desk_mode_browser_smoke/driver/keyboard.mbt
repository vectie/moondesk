///|
async fn set_english_locale(session : V) -> V {
  ignore(
    wait(() => {
      call(session, "send", [
        value("Emulation.setLocaleOverride"),
        object([("locale", value("en-US"))]),
      ])
    }),
  )
  missing
}

///|
async fn dispatch_key(
  session : V,
  key : V,
  argument_2 : V,
  argument_3 : V,
) -> V {
  let code = defaulted(argument_2, () => key)
  let options = defaulted(argument_3, () => object([]))
  let key_code = if equal(key, value("Escape")) {
    value(27.0)
  } else if equal(key, value("Enter")) {
    value(13.0)
  } else if equal(key, value(" ")) {
    value(32.0)
  } else if equal(key, value("Tab")) {
    value(9.0)
  } else if equal(key, value("Backspace")) {
    value(8.0)
  } else if equal(get(key, "length"), value(1.0)) {
    call(call(key, "toUpperCase", []), "charCodeAt", [value(0.0)])
  } else {
    value(0.0)
  }

  let modifiers = value(
    number(
      value(
        number(
          value(
            number(
              if truth(get(options, "alt")) {
                value(1.0)
              } else {
                value(0.0)
              },
            ).to_int() |
            number(
              if truth(get(options, "ctrl")) {
                value(2.0)
              } else {
                value(0.0)
              },
            ).to_int(),
          ),
        ).to_int() |
        number(
          if truth(get(options, "meta")) {
            value(4.0)
          } else {
            value(0.0)
          },
        ).to_int(),
      ),
    ).to_int() |
    number(if truth(get(options, "shift")) { value(8.0) } else { value(0.0) }).to_int(),
  )

  let text_ = if equal(modifiers, value(0.0)) {
    if equal(key, value("Enter")) {
      value("\r")
    } else if equal(key, value(" ")) {
      value(" ")
    } else {
      value("")
    }
  } else {
    value("")
  }

  ignore(
    wait(() => {
      call(session, "send", [
        value("Input.dispatchKeyEvent"),
        merge([
          object([("type", value("keyDown"))]),
          object([("key", key)]),
          object([("code", code)]),
          object([("modifiers", modifiers)]),
          if truth(get(options, "commands")) {
            object([("commands", get(options, "commands"))])
          } else {
            object([])
          },
          if truth(text_) {
            object([("text", text_), ("unmodifiedText", text_)])
          } else {
            object([])
          },
          object([("windowsVirtualKeyCode", key_code)]),
          object([("nativeVirtualKeyCode", key_code)]),
        ]),
      ])
    }),
  )
  ignore(
    wait(() => {
      call(session, "send", [
        value("Input.dispatchKeyEvent"),
        object([
          ("type", value("keyUp")),
          ("key", key),
          ("code", code),
          ("modifiers", modifiers),
          ("windowsVirtualKeyCode", key_code),
          ("nativeVirtualKeyCode", key_code),
        ]),
      ])
    }),
  )
  missing
}

///|
async fn active_keyboard_focus(session : V) -> V {
  wait(() => call(session, "evaluate", [probe(5, [])]))
}

///|
async fn prove_owned_disclosure_keyboard_restoration(
  session : V,
  argument_1 : V,
) -> V {
  let destructured_1 = argument_1
  let case_id = get(destructured_1, "caseId")
  let surface = get(destructured_1, "surface")
  let owning_testid = get(destructured_1, "owningTestid")
  let screenshot_name = defaulted(get(destructured_1, "screenshotName"), () => {
    value("")
  })
  let max_steps = defaulted(get(destructured_1, "maxSteps"), () => value(160.0))
  let label = value(text(case_id) + " " + text(surface) + " technical details")

  let trace = list([])

  let natural_focus = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Natural document focus"))]),
        object([("label", label)]),
        natural_focus,
      ]),
    ]),
  )
  ignore(
    assert_(
      and_then(
        and_then(value(equal(get(natural_focus, "tag"), value("body"))), () => {
          value(equal(get(natural_focus, "index"), value(-number(value(1.0)))))
        }),
        () => value(equal(get(natural_focus, "owningTestid"), value(""))),
      ),
      add(
        value(text(label) + " did not start from natural document focus: "),
        value(text(call(global("JSON"), "stringify", [natural_focus]))),
      ),
    ),
  )
  let seen = construct(global("Set"), [])

  let mut trigger = null_value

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
            and_then(
              and_then(
                and_then(get(focus, "connected"), () => get(focus, "visible")),
                () => get(focus, "inViewport"),
              ),
              () => value(!truth(get(focus, "disabled"))),
            ),
            () => get(focus, "focusVisible"),
          ),
          () => get(focus, "focusIndicator"),
        ),
        add(
          value(
            text(label) +
            " reached a target without a usable visible keyboard focus: ",
          ),
          value(text(call(global("JSON"), "stringify", [focus]))),
        ),
      ),
    )
    if equal(get(focus, "tag"), value("summary")) &&
      equal(get(focus, "owningTestid"), owning_testid) {
      trigger = focus
      break
    }
    ignore(
      assert_(
        value(!truth(call(seen, "has", [get(focus, "key")]))),
        value(
          text(label) +
          " cycled before reaching its owned summary: " +
          text(call(global("JSON"), "stringify", [trace])),
        ),
      ),
    )
    ignore(call(seen, "add", [get(focus, "key")]))
  }
  ignore(
    assert_(
      value(!equal(trigger, null_value)),
      value(
        text(label) +
        " did not reach its owned summary within " +
        text(max_steps) +
        " Tab steps",
      ),
    ),
  )
  ignore(
    assert_(
      value(!truth(get(trigger, "detailsOpen"))),
      value(
        text(label) +
        " started open: " +
        text(call(global("JSON"), "stringify", [trigger])),
      ),
    ),
  )
  ignore(dispatch_key(session, value(" "), value("Space"), missing))
  ignore(wait_two_animation_frames(session))
  let opened = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Space"))]),
        object([("label", label)]),
        opened,
      ]),
    ]),
  )
  ignore(
    assert_(
      and_then(
        and_then(
          and_then(value(equal(get(opened, "key"), get(trigger, "key"))), () => {
            get(opened, "detailsOpen")
          }),
          () => get(opened, "focusVisible"),
        ),
        () => get(opened, "focusIndicator"),
      ),
      add(
        value(
          text(label) +
          " did not open from Space while retaining visible focus: ",
        ),
        value(text(call(global("JSON"), "stringify", [opened]))),
      ),
    ),
  )
  ignore(dispatch_key(session, value("Escape"), value("Escape"), missing))
  ignore(wait_two_animation_frames(session))
  let restored = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Escape"))]),
        object([("label", label)]),
        restored,
      ]),
    ]),
  )
  ignore(
    assert_(
      and_then(
        and_then(
          and_then(value(equal(get(restored, "key"), get(trigger, "key"))), () => {
            value(!truth(get(restored, "detailsOpen")))
          }),
          () => get(restored, "focusVisible"),
        ),
        () => get(restored, "focusIndicator"),
      ),
      add(
        value(
          text(label) +
          " did not close and restore the exact trigger on Escape: ",
        ),
        value(text(call(global("JSON"), "stringify", [restored]))),
      ),
    ),
  )
  let screenshot = if equal(screenshot_name, value("")) {
    value("")
  } else {
    capture_desk_screenshot(
      session,
      screenshot_name,
      value(1440.0),
      value(900.0),
    )
  }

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
        object([("operation", value("Shift+Tab"))]),
        object([("label", label)]),
        reverse,
      ]),
    ]),
  )
  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  value(!equal(get(reverse, "key"), get(trigger, "key"))),
                  () => get(reverse, "connected"),
                ),
                () => get(reverse, "visible"),
              ),
              () => get(reverse, "inViewport"),
            ),
            () => value(!truth(get(reverse, "disabled"))),
          ),
          () => get(reverse, "focusVisible"),
        ),
        () => get(reverse, "focusIndicator"),
      ),
      add(
        value(
          text(label) +
          " reverse traversal did not reach a usable visibly focused target: ",
        ),
        value(text(call(global("JSON"), "stringify", [reverse]))),
      ),
    ),
  )
  ignore(dispatch_key(session, value("Tab"), value("Tab"), missing))
  ignore(wait_two_animation_frames(session))
  let returned = active_keyboard_focus(session)

  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Tab"))]),
        object([("label", label)]),
        returned,
      ]),
    ]),
  )
  ignore(
    assert_(
      and_then(
        and_then(
          and_then(value(equal(get(returned, "key"), get(trigger, "key"))), () => {
            value(!truth(get(returned, "detailsOpen")))
          }),
          () => get(returned, "focusVisible"),
        ),
        () => get(returned, "focusIndicator"),
      ),
      add(
        value(
          text(label) +
          " forward traversal did not return to the exact trigger: ",
        ),
        value(text(call(global("JSON"), "stringify", [returned]))),
      ),
    ),
  )
  object([
    ("caseId", case_id),
    ("surface", surface),
    ("owningTestid", owning_testid),
    ("naturalFocus", natural_focus),
    ("trigger", trigger),
    ("opened", opened),
    ("restored", restored),
    ("reverse", reverse),
    ("returned", returned),
    ("screenshot", screenshot),
    ("trace", trace),
  ])
}

///|
async fn tab_to_test_id(
  session : V,
  test_id : V,
  trace : V,
  label : V,
  argument_4 : V,
) -> V {
  let destructured_2 = defaulted(argument_4, () => object([]))
  let shift = defaulted(get(destructured_2, "shift"), () => value(false))
  let max_steps = defaulted(get(destructured_2, "maxSteps"), () => value(160.0))
  let seen = construct(global("Set"), [])

  for step = value(1.0)
      number(step) <= number(max_steps)
      step = add(step, value(1.0)) {
    ignore(
      dispatch_key(
        session,
        value("Tab"),
        value("Tab"),
        object([("shift", shift)]),
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(6, [])])))
    let focus = active_keyboard_focus(session)

    ignore(
      call(trace, "push", [
        merge([
          object([
            (
              "operation",
              if truth(shift) {
                value("Shift+Tab")
              } else {
                value("Tab")
              },
            ),
          ]),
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
    if equal(get(focus, "testid"), test_id) {
      return focus
    }
    ignore(
      assert_(
        value(!truth(call(seen, "has", [get(focus, "key")]))),
        value(
          text(label) +
          " cycled before reaching " +
          text(test_id) +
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
        " did not reach " +
        text(test_id) +
        " within " +
        text(max_steps) +
        " keyboard steps: " +
        text(call(global("JSON"), "stringify", [trace])),
      ),
    ]),
  )
}

///|
async fn insert_text_at_keyboard_focus(
  session : V,
  test_id : V,
  value_ : V,
  trace : V,
  label : V,
) -> V {
  let before = active_keyboard_focus(session)

  ignore(
    assert_(
      and_then(
        and_then(value(equal(get(before, "testid"), test_id)), () => {
          get(before, "visible")
        }),
        () => value(!truth(get(before, "disabled"))),
      ),
      value(
        text(label) +
        " requires keyboard focus on " +
        text(test_id) +
        ": " +
        text(call(global("JSON"), "stringify", [before])),
      ),
    ),
  )
  let existing_value = wait(() => {
    call(session, "evaluate", [
      probe(7, [call(global("JSON"), "stringify", [test_id])]),
    ])
  })

  if !equal(existing_value, value("")) {
    ignore(
      dispatch_key(
        session,
        value("a"),
        value("KeyA"),
        object([("meta", value(true)), ("commands", list([value("SelectAll")]))]),
      ),
    )
    let selected_range = wait(() => {
      call(session, "evaluate", [
        probe(8, [call(global("JSON"), "stringify", [test_id])]),
      ])
    })

    ignore(
      assert_(
        and_then(
          and_then(selected_range, () => {
            value(equal(get(selected_range, "start"), value(0.0)))
          }),
          () => {
            value(
              equal(get(selected_range, "end"), get(selected_range, "length")),
            )
          },
        ),
        value(
          text(label) +
          " keyboard select-all failed: " +
          text(call(global("JSON"), "stringify", [selected_range])),
        ),
      ),
    )
    ignore(
      dispatch_key(session, value("Backspace"), value("Backspace"), missing),
    )
    ignore(
      wait_for(
        session,
        probe(9, [call(global("JSON"), "stringify", [test_id])]),
        value(text(label) + " keyboard clear"),
        missing,
      ),
    )
    ignore(
      call(trace, "push", [
        merge([
          object([("operation", value("Meta+A Backspace"))]),
          object([("label", label)]),
          object([("previousValueLength", get(existing_value, "length"))]),
          active_keyboard_focus(session),
        ]),
      ]),
    )
  }
  ignore(
    wait(() => {
      call(session, "send", [
        value("Input.insertText"),
        object([("text", value_)]),
      ])
    }),
  )
  ignore(
    wait_for(
      session,
      probe(10, [call(global("JSON"), "stringify", [test_id]), value_]),
      value(text(label) + " input"),
      missing,
    ),
  )
  let after = active_keyboard_focus(session)

  ignore(
    assert_(
      and_then(
        and_then(value(equal(get(after, "testid"), test_id)), () => {
          get(after, "visible")
        }),
        () => value(!truth(get(after, "disabled"))),
      ),
      value(
        text(label) +
        " lost keyboard focus after typing: " +
        text(call(global("JSON"), "stringify", [after])),
      ),
    ),
  )
  ignore(
    call(trace, "push", [
      merge([
        object([("operation", value("Input.insertText"))]),
        object([("label", label)]),
        object([("valueLength", get(value_, "length"))]),
        after,
      ]),
    ]),
  )
  missing
}

///|
async fn activate_keyboard_focus(
  session : V,
  test_id : V,
  key : V,
  trace : V,
  label : V,
) -> V {
  let before = active_keyboard_focus(session)

  ignore(
    assert_(
      and_then(
        and_then(value(equal(get(before, "testid"), test_id)), () => {
          get(before, "visible")
        }),
        () => value(!truth(get(before, "disabled"))),
      ),
      value(
        text(label) +
        " requires keyboard focus on " +
        text(test_id) +
        ": " +
        text(call(global("JSON"), "stringify", [before])),
      ),
    ),
  )
  ignore(
    assert_(
      alternative(value(equal(key, value("Enter"))), () => {
        value(equal(key, value(" ")))
      }),
      value(text(label) + " uses an unsupported activation key"),
    ),
  )
  ignore(
    call(trace, "push", [
      merge([
        object([
          (
            "operation",
            if equal(key, value(" ")) {
              value("Space")
            } else {
              value("Enter")
            },
          ),
        ]),
        object([("label", label)]),
        before,
      ]),
    ]),
  )
  ignore(
    dispatch_key(
      session,
      key,
      if equal(key, value(" ")) {
        value("Space")
      } else {
        value("Enter")
      },
      missing,
    ),
  )
  missing
}

///|
fn assert_usable_keyboard_focus(focus : V, label : V) -> V {
  ignore(
    assert_(
      and_then(
        and_then(
          and_then(
            and_then(
              and_then(get(focus, "connected"), () => get(focus, "visible")),
              () => get(focus, "inViewport"),
            ),
            () => value(!truth(get(focus, "disabled"))),
          ),
          () => get(focus, "focusVisible"),
        ),
        () => get(focus, "focusIndicator"),
      ),
      value(
        text(label) +
        " has no usable visible keyboard focus: " +
        text(call(global("JSON"), "stringify", [focus])),
      ),
    ),
  )
  missing
}

///|
async fn keyboard_navigation_state(session : V, viewport : V) -> V {
  let state = wait(() => call(session, "evaluate", [probe(198, [])]))

  ignore(
    assert_(
      value(
        number(get(state, "documentWidth")) <=
        number(get(state, "viewportWidth")),
      ),
      add(
        value(
          "keyboard " +
          text(get(viewport, "width")) +
          "x" +
          text(get(viewport, "height")) +
          " has horizontal overflow: ",
        ),
        value(text(call(global("JSON"), "stringify", [state]))),
      ),
    ),
  )
  ignore(
    assert_(
      if equal(get(viewport, "navigation"), value("compact")) {
        and_then(get(state, "compactVisible"), () => {
          value(!truth(get(state, "desktopVisible")))
        })
      } else {
        and_then(value(!truth(get(state, "compactVisible"))), () => {
          get(state, "desktopVisible")
        })
      },
      add(
        value(
          "keyboard " +
          text(get(viewport, "width")) +
          "x" +
          text(get(viewport, "height")) +
          " navigation mismatch: ",
        ),
        value(text(call(global("JSON"), "stringify", [state]))),
      ),
    ),
  )
  ignore(
    assert_(
      value(equal(get(state, "hiddenFocusableCount"), value(0.0))),
      value(
        "keyboard " +
        text(get(viewport, "width")) +
        "x" +
        text(get(viewport, "height")) +
        " exposes hidden navigation controls",
      ),
    ),
  )
  state
}
