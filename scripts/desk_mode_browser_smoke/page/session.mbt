///|
fn set_text_only_scale_0(packet : V) -> V {
  promise(() => {
    let key = value("__deskTextOnlyFontSize")

    let elements = call(
      call(global("Array"), "from", [
        call(global("document"), "querySelectorAll", [value("*")]),
      ]),
      "filter",
      [value((element : V) => value(instance(element, global("HTMLElement"))))],
    )

    let snapshots = call(elements, "map", [
      value((element : V) => {
        object([
          ("element", element),
          ("inlineFontSize", get(get(element, "style"), "fontSize")),
          (
            "computedPixels",
            call(global("Number"), "parseFloat", [
              get(invoke(global("getComputedStyle"), [element]), "fontSize"),
            ]),
          ),
        ])
      }),
    ])

    if truth(
        call(snapshots, "some", [
          value((argument_0 : V) => {
            let destructured_1 = argument_0
            let element = get(destructured_1, "element")
            value(has(get(element, "dataset"), key))
          }),
        ]),
      ) {
      return invalid(
        construct(global("Error"), [value("text-only scale is already active")]),
      )
    }
    if truth(
        call(snapshots, "some", [
          value((argument_0 : V) => {
            let destructured_2 = argument_0
            let computed_pixels = get(destructured_2, "computedPixels")
            value(!truth(call(global("Number"), "isFinite", [computed_pixels])))
          }),
        ]),
      ) {
      return invalid(
        construct(global("Error"), [value("non-pixel computed font size")]),
      )
    }
    for entry_3 in entries(snapshots) {
      let destructured_4 = entry_3
      let element = get(destructured_4, "element")
      let inline_font_size = get(destructured_4, "inlineFontSize")
      let computed_pixels = get(destructured_4, "computedPixels")
      ignore(put(get(element, "dataset"), text(key), inline_font_size))
      ignore(
        put(
          get(element, "style"),
          "fontSize",
          add(
            invoke(global("String"), [
              value(number(computed_pixels) * number(binding(packet, 0))),
            ]),
            value("px"),
          ),
        ),
      )
    }
    let scale_added = value((element : V) => {
      if !instance(element, global("HTMLElement")) ||
        has(get(element, "dataset"), key) {
        return missing
      }
      let computed_pixels = call(global("Number"), "parseFloat", [
        get(invoke(global("getComputedStyle"), [element]), "fontSize"),
      ])

      if !truth(call(global("Number"), "isFinite", [computed_pixels])) {
        return missing
      }
      ignore(
        put(
          get(element, "dataset"),
          text(key),
          get(get(element, "style"), "fontSize"),
        ),
      )
      ignore(
        put(
          get(element, "style"),
          "fontSize",
          add(
            invoke(global("String"), [
              value(number(computed_pixels) * number(binding(packet, 1))),
            ]),
            value("px"),
          ),
        ),
      )
      missing
    })

    let observer = construct(global("MutationObserver"), [
      value((records : V) => {
        for record in entries(records) {
          for node in entries(get(record, "addedNodes")) {
            if !instance(node, global("HTMLElement")) {
              continue
            }
            ignore(invoke(scale_added, [node]))
            for element in entries(call(node, "querySelectorAll", [value("*")])) {
              ignore(invoke(scale_added, [element]))
            }
          }
        }
        missing
      }),
    ])

    ignore(
      call(observer, "observe", [
        get(global("document"), "documentElement"),
        object([("childList", value(true)), ("subtree", value(true))]),
      ]),
    )
    ignore(put(global("globalThis"), "__deskTextOnlyScaleObserver", observer))
    ignore(
      wait(() => {
        construct(global("Promise"), [
          value((resolve_ : V) => {
            invoke(global("requestAnimationFrame"), [
              value(() => invoke(global("requestAnimationFrame"), [resolve_])),
            ])
          }),
        ])
      }),
    )
    object([
      ("factor", binding(packet, 2)),
      ("elementCount", get(elements, "length")),
      (
        "viewport",
        object([
          ("width", global("innerWidth")),
          ("height", global("innerHeight")),
        ]),
      ),
      ("devicePixelRatio", global("devicePixelRatio")),
    ])
  })
}

///|
fn restore_text_only_scale_1() -> V {
  promise(() => {
    let key = value("__deskTextOnlyFontSize")

    ignore(
      method_if(
        get(global("globalThis"), "__deskTextOnlyScaleObserver"),
        "disconnect",
        [],
      ),
    )
    ignore(
      call(global("Reflect"), "deleteProperty", [
        global("globalThis"),
        value("__deskTextOnlyScaleObserver"),
      ]),
    )
    let mut restored = value(0.0)

    for
      element in entries(
        call(global("document"), "querySelectorAll", [
          value("[data-__desk-text-only-font-size]"),
        ]),
      ) {
      if !instance(element, global("HTMLElement")) {
        continue
      }
      ignore(
        put(
          get(element, "style"),
          "fontSize",
          alternative(get(get(element, "dataset"), text(key)), () => value("")),
        ),
      )
      ignore(
        call(global("Reflect"), "deleteProperty", [
          get(element, "dataset"),
          value(text(key)),
        ]),
      )
      restored = add(restored, value(1.0))
    }
    ignore(
      wait(() => {
        construct(global("Promise"), [
          value((resolve_ : V) => {
            invoke(global("requestAnimationFrame"), [
              value(() => invoke(global("requestAnimationFrame"), [resolve_])),
            ])
          }),
        ])
      }),
    )
    object([
      ("restored", restored),
      (
        "remaining",
        get(
          call(global("document"), "querySelectorAll", [
            value("[data-__desk-text-only-font-size]"),
          ]),
          "length",
        ),
      ),
    ])
  })
}

///|
fn text_only_scale_coverage_2() -> V {
  let elements = call(
    call(global("Array"), "from", [
      call(global("document"), "querySelectorAll", [value("*")]),
    ]),
    "filter",
    [value((element : V) => value(instance(element, global("HTMLElement"))))],
  )

  let marked = call(elements, "filter", [
    value((element : V) => {
      value(has(get(element, "dataset"), value("__deskTextOnlyFontSize")))
    }),
  ])

  object([
    ("active", value(number(get(marked, "length")) > number(value(0.0)))),
    ("elementCount", get(elements, "length")),
    ("markedCount", get(marked, "length")),
    (
      "unmarkedCount",
      value(number(get(elements, "length")) - number(get(marked, "length"))),
    ),
  ])
}

///|
fn collect_text_only_geometry_3(packet : V) -> V {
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

  let rendered = value((element : V) => {
    let box = call(element, "getBoundingClientRect", [])

    let style = invoke(global("getComputedStyle"), [element])

    and_then(
      and_then(
        and_then(value(number(get(box, "width")) > number(value(0.0))), () => {
          value(number(get(box, "height")) > number(value(0.0)))
        }),
        () => value(!equal(get(style, "visibility"), value("hidden"))),
      ),
      () => value(!equal(get(style, "display"), value("none"))),
    )
  })

  let compact = value(number(global("innerWidth")) <= number(value(760.0)))

  let selectors = object([
    ("headings", value(".desk-browser-head h2")),
    (
      "navigation",
      if truth(compact) {
        value("[data-testid=primary-nav-summary]")
      } else {
        value(".primary-nav-desktop [data-testid^=mode-]")
      },
    ),
    ("selectedBook", value("[data-testid=desk-workspace-row].active")),
    ("currentPath", value(".desk-browser-head h2")),
    (
      "actions",
      value(
        "[data-testid=desk-refresh],[data-testid=desk-up],[data-testid=desk-root]",
      ),
    ),
    (
      "historyActions",
      value("[data-testid=desk-back],[data-testid=desk-forward]"),
    ),
  ])

  let targets = call(global("Object"), "fromEntries", [
    call(call(global("Object"), "entries", [selectors]), "map", [
      value((argument_0 : V) => {
        let destructured_5 = argument_0
        let name = get(destructured_5, "0")
        let selector = get(destructured_5, "1")
        list([
          name,
          call(
            call(
              call(global("Array"), "from", [
                call(global("document"), "querySelectorAll", [selector]),
              ]),
              "filter",
              [rendered],
            ),
            "map",
            [
              value((element : V) => {
                object([
                  (
                    "text",
                    call(
                      alternative(
                        alternative(get(element, "innerText"), () => {
                          call(element, "getAttribute", [value("aria-label")])
                        }),
                        () => value(""),
                      ),
                      "trim",
                      [],
                    ),
                  ),
                  ("rect", invoke(rect, [element])),
                  (
                    "enabled",
                    alternative(value(!has(element, value("disabled"))), () => {
                      value(!truth(get(element, "disabled")))
                    }),
                  ),
                  (
                    "clipped",
                    alternative(
                      value(
                        number(get(element, "scrollWidth")) >
                        number(add(get(element, "clientWidth"), value(1.0))),
                      ),
                      () => {
                        value(
                          number(get(element, "scrollHeight")) >
                          number(add(get(element, "clientHeight"), value(1.0))),
                        )
                      },
                    ),
                  ),
                ])
              }),
            ],
          ),
        ])
      }),
    ]),
  ])

  let panes = call(
    call(
      call(global("Array"), "from", [
        call(global("document"), "querySelectorAll", [
          value(".desk-sidebar,.desk-browser,.desk-details"),
        ]),
      ]),
      "filter",
      [rendered],
    ),
    "map",
    [
      value((element : V) => {
        object([
          ("className", get(element, "className")),
          ("rect", invoke(rect, [element])),
        ])
      }),
    ],
  )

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
      "expectedViewport",
      object([("width", binding(packet, 0)), ("height", binding(packet, 1))]),
    ),
    ("devicePixelRatio", global("devicePixelRatio")),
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
      "compactPrimaryVisible",
      and_then(
        invoke(rendered, [
          alternative(
            call(global("document"), "querySelector", [
              value("[data-testid=primary-nav-summary]"),
            ]),
            () => get(global("document"), "body"),
          ),
        ]),
        () => {
          value(
            !(!truth(
              call(global("document"), "querySelector", [
                value("[data-testid=primary-nav-summary]"),
              ]),
            )),
          )
        },
      ),
    ),
    (
      "desktopPrimaryVisible",
      call(
        call(global("Array"), "from", [
          call(global("document"), "querySelectorAll", [
            value(".primary-nav-desktop [data-testid^=mode-]"),
          ]),
        ]),
        "some",
        [rendered],
      ),
    ),
    ("panes", panes),
    ("targets", targets),
  ])
}

///|
fn accessibility_node_for_selector_4(packet : V) -> V {
  call(global("document"), "querySelector", [binding(packet, 0)])
}
