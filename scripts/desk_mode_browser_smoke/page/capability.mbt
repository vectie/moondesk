///|
fn capability_panel_evidence_91(packet : V) -> V {
  let panel = call(global("document"), "querySelector", [binding(packet, 0)])

  let public_root = alternative(
    method_if(panel, "querySelector", [binding(packet, 1)]),
    () => panel,
  )

  if !instance(panel, global("HTMLElement")) ||
    !instance(public_root, global("HTMLElement")) {
    return null_value
  }
  let details = call(panel, "querySelector", [
    value("details.technical-details"),
  ])

  let visible = value((element : V) => {
    if !instance(element, global("HTMLElement")) {
      return value(false)
    }
    let rect = call(element, "getBoundingClientRect", [])

    let style = invoke(global("getComputedStyle"), [element])

    and_then(
      and_then(
        and_then(value(number(get(rect, "width")) > number(value(0.0))), () => {
          value(number(get(rect, "height")) > number(value(0.0)))
        }),
        () => value(!equal(get(style, "display"), value("none"))),
      ),
      () => value(!equal(get(style, "visibility"), value("hidden"))),
    )
  })

  let visible_ordinary = value((selector : V) => {
    call(
      list(
        spread([as_array(call(public_root, "querySelectorAll", [selector]))]),
      ),
      "find",
      [
        value((element : V) => {
          and_then(
            and_then(
              value(
                !truth(call(element, "closest", [value(".visually-hidden")])),
              ),
              () => {
                value(
                  !truth(
                    call(element, "closest", [
                      value("details.technical-details"),
                    ]),
                  ),
                )
              },
            ),
            () => invoke(visible, [element]),
          )
        }),
      ],
    )
  })

  let title = invoke(visible_ordinary, [value("strong")])

  let detail = invoke(visible_ordinary, [value("p")])

  let action = invoke(visible_ordinary, [value("button")])

  let ordinary = call(public_root, "cloneNode", [value(true)])

  ignore(
    call(
      call(ordinary, "querySelectorAll", [value("details.technical-details")]),
      "forEach",
      [value((node : V) => call(node, "remove", []))],
    ),
  )
  ignore(
    call(
      call(ordinary, "querySelectorAll", [value(".visually-hidden")]),
      "forEach",
      [value((node : V) => call(node, "remove", []))],
    ),
  )
  object([
    ("state", alternative(get(get(panel, "dataset"), "state"), () => value(""))),
    (
      "title",
      alternative(method_if(get(title, "textContent"), "trim", []), () => {
        value("")
      }),
    ),
    (
      "detail",
      alternative(method_if(get(detail, "textContent"), "trim", []), () => {
        value("")
      }),
    ),
    (
      "action",
      alternative(method_if(get(action, "textContent"), "trim", []), () => {
        value("")
      }),
    ),
    ("titleVisible", invoke(visible, [title])),
    ("detailVisible", invoke(visible, [detail])),
    ("actionVisible", invoke(visible, [action])),
    (
      "ordinaryText",
      call(call(get(ordinary, "textContent"), "trim", []), "replace", [
        pattern("\\s+", "g"),
        value(" "),
      ]),
    ),
    ("detailsPresent", value(instance(details, global("HTMLDetailsElement")))),
    (
      "detailsOpen",
      and_then(value(instance(details, global("HTMLDetailsElement"))), () => {
        get(details, "open")
      }),
    ),
    (
      "technicalText",
      alternative(
        method_if(
          method_if(get(details, "textContent"), "trim", []),
          "replace",
          [pattern("\\s+", "g"), value(" ")],
        ),
        () => value(""),
      ),
    ),
  ])
}

///|
fn run_capability_rendered_case_92(packet : V) -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"moongate-summary\"]"),
          ]),
          "dataset",
        ),
        "state",
      ),
      binding(packet, 0),
    ),
  )
}

///|
fn run_capability_rendered_case_93(packet : V) -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"requests-capability\"]"),
          ]),
          "dataset",
        ),
        "state",
      ),
      binding(packet, 0),
    ),
  )
}

///|
fn run_capability_rendered_case_94(packet : V) -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"moonflow-runs-state-panel\"]"),
          ]),
          "dataset",
        ),
        "state",
      ),
      binding(packet, 0),
    ),
  )
}
