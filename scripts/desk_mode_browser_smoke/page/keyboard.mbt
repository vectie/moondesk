///|
fn active_keyboard_focus_5() -> V {
  let el = get(global("document"), "activeElement")

  if !instance(el, global("HTMLElement")) {
    return object([
      ("key", value("")),
      ("tag", value("")),
      ("testid", value("")),
      ("owningTestid", value("")),
      ("workspaceId", value("")),
      ("visible", value(false)),
      ("inViewport", value(false)),
      ("focusVisible", value(false)),
      ("focusIndicator", value(false)),
      ("disabled", value(true)),
    ])
  }
  let rect = call(el, "getBoundingClientRect", [])

  let style = invoke(global("getComputedStyle"), [el])

  let focusables = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value(
              "a[href], button, input, textarea, select, details > summary, [tabindex]:not([tabindex=\"-1\"])",
            ),
          ]),
        ),
      ]),
    ),
    "filter",
    [
      value((candidate : V) => {
        if !instance(candidate, global("HTMLElement")) {
          return value(false)
        }
        let candidate_rect = call(candidate, "getBoundingClientRect", [])

        let candidate_style = invoke(global("getComputedStyle"), [candidate])

        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  value(
                    number(get(candidate_rect, "width")) > number(value(0.0)),
                  ),
                  () => {
                    value(
                      number(get(candidate_rect, "height")) > number(value(0.0)),
                    )
                  },
                ),
                () => {
                  value(!equal(get(candidate_style, "display"), value("none")))
                },
              ),
              () => {
                value(
                  !equal(get(candidate_style, "visibility"), value("hidden")),
                )
              },
            ),
            () => {
              value(
                !equal(
                  call(candidate, "getAttribute", [value("aria-hidden")]),
                  value("true"),
                ),
              )
            },
          ),
          () => value(!truth(call(candidate, "matches", [value(":disabled")]))),
        )
      }),
    ],
  )

  let testid = alternative(get(get(el, "dataset"), "testid"), () => value(""))

  let owning_testid = alternative(
    get(get(call(el, "closest", [value("[data-testid]")]), "dataset"), "testid"),
    () => value(""),
  )

  let owning_details = call(el, "closest", [value("details")])

  let owning_dialog = call(el, "closest", [value("[role=\"dialog\"]")])

  let workspace_id = alternative(get(get(el, "dataset"), "workspaceId"), () => {
    value("")
  })

  let index = call(focusables, "indexOf", [el])

  let text_ = call(
    call(
      call(
        alternative(
          alternative(
            alternative(call(el, "getAttribute", [value("aria-label")]), () => {
              get(el, "textContent")
            }),
            () => call(el, "getAttribute", [value("placeholder")]),
          ),
          () => value(""),
        ),
        "trim",
        [],
      ),
      "replace",
      [pattern("\\s+", "g"), value(" ")],
    ),
    "slice",
    [value(0.0), value(120.0)],
  )

  object([
    (
      "key",
      call(
        list([
          call(get(el, "tagName"), "toLowerCase", []),
          testid,
          workspace_id,
          invoke(global("String"), [index]),
          text_,
        ]),
        "join",
        [value("|")],
      ),
    ),
    ("tag", call(get(el, "tagName"), "toLowerCase", [])),
    ("testid", testid),
    ("owningTestid", owning_testid),
    (
      "detailsTestid",
      alternative(get(get(owning_details, "dataset"), "testid"), () => value("")),
    ),
    (
      "detailsSummaryTestid",
      alternative(
        get(
          get(
            method_if(owning_details, "querySelector", [
              value(":scope > summary"),
            ]),
            "dataset",
          ),
          "testid",
        ),
        () => value(""),
      ),
    ),
    (
      "dialogTestid",
      alternative(get(get(owning_dialog, "dataset"), "testid"), () => value("")),
    ),
    (
      "detailsOpen",
      and_then(value(instance(owning_details, global("HTMLDetailsElement"))), () => {
        get(owning_details, "open")
      }),
    ),
    ("workspaceId", workspace_id),
    ("text", text_),
    ("index", index),
    (
      "visible",
      and_then(
        and_then(
          and_then(value(number(get(rect, "width")) > number(value(0.0))), () => {
            value(number(get(rect, "height")) > number(value(0.0)))
          }),
          () => value(!equal(get(style, "display"), value("none"))),
        ),
        () => value(!equal(get(style, "visibility"), value("hidden"))),
      ),
    ),
    (
      "inViewport",
      and_then(
        and_then(
          and_then(
            and_then(
              and_then(value(number(get(rect, "width")) > number(value(0.0))), () => {
                value(number(get(rect, "height")) > number(value(0.0)))
              }),
              () => value(number(get(rect, "right")) > number(value(0.0))),
            ),
            () => value(number(get(rect, "bottom")) > number(value(0.0))),
          ),
          () => value(number(get(rect, "left")) < number(global("innerWidth"))),
        ),
        () => value(number(get(rect, "top")) < number(global("innerHeight"))),
      ),
    ),
    ("focusVisible", call(el, "matches", [value(":focus-visible")])),
    (
      "focusIndicator",
      alternative(
        and_then(
          and_then(
            and_then(
              value(
                number(
                  call(global("Number"), "parseFloat", [
                    get(style, "outlineWidth"),
                  ]),
                ) >=
                number(value(2.0)),
              ),
              () => value(!equal(get(style, "outlineStyle"), value("none"))),
            ),
            () => {
              value(!equal(get(style, "outlineColor"), value("transparent")))
            },
          ),
          () => {
            value(!equal(get(style, "outlineColor"), value("rgba(0, 0, 0, 0)")))
          },
        ),
        () => value(!equal(get(style, "boxShadow"), value("none"))),
      ),
    ),
    ("outlineWidth", get(style, "outlineWidth")),
    ("outlineStyle", get(style, "outlineStyle")),
    ("outlineColor", get(style, "outlineColor")),
    ("boxShadow", get(style, "boxShadow")),
    (
      "rect",
      object([
        ("left", get(rect, "left")),
        ("top", get(rect, "top")),
        ("right", get(rect, "right")),
        ("bottom", get(rect, "bottom")),
      ]),
    ),
    ("disabled", call(el, "matches", [value(":disabled")])),
    ("connected", get(el, "isConnected")),
  ])
}

///|
fn tab_to_test_id_6() -> V {
  construct(global("Promise"), [
    value((resolve_ : V) => {
      invoke(global("requestAnimationFrame"), [
        value(() => invoke(global("requestAnimationFrame"), [resolve_])),
      ])
    }),
  ])
}

///|
fn insert_text_at_keyboard_focus_7(packet : V) -> V {
  or_else(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=" + text(binding(packet, 0)) + "]"),
      ]),
      "value",
    ),
    () => value(""),
  )
}

///|
fn insert_text_at_keyboard_focus_8(packet : V) -> V {
  let el = call(global("document"), "querySelector", [
    value("[data-testid=" + text(binding(packet, 0)) + "]"),
  ])
  if truth(el) && equal(el, get(global("document"), "activeElement")) {
    object([
      ("start", get(el, "selectionStart")),
      ("end", get(el, "selectionEnd")),
      ("length", get(get(el, "value"), "length")),
    ])
  } else {
    null_value
  }
}

///|
fn insert_text_at_keyboard_focus_9(packet : V) -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=" + text(binding(packet, 0)) + "]"),
        ]),
        "value",
      ),
      value(""),
    ),
  )
}

///|
fn insert_text_at_keyboard_focus_10(packet : V) -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=" + text(binding(packet, 0)) + "]"),
        ]),
        "value",
      ),
      binding(packet, 1),
    ),
  )
}
