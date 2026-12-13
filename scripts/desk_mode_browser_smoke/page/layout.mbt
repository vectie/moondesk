///|
fn verify_desk_visual_layout_76() -> V {
  let visible_rect = value((selector : V) => {
    let el = call(global("document"), "querySelector", [selector])

    if !truth(el) {
      return null_value
    }
    let rect = call(el, "getBoundingClientRect", [])

    if number(get(rect, "width")) <= number(value(0.0)) ||
      number(get(rect, "height")) <= number(value(0.0)) {
      return null_value
    }
    object([
      ("selector", selector),
      ("left", get(rect, "left")),
      ("right", get(rect, "right")),
      ("top", get(rect, "top")),
      ("bottom", get(rect, "bottom")),
      ("width", get(rect, "width")),
      ("height", get(rect, "height")),
      (
        "background",
        get(invoke(global("getComputedStyle"), [el]), "backgroundColor"),
      ),
    ])
  })

  let rects = call(
    list([
      invoke(visible_rect, [value(".desk-sidebar")]),
      invoke(visible_rect, [value(".desk-browser")]),
      invoke(visible_rect, [value("[data-testid=\"desk-details\"]")]),
    ]),
    "filter",
    [global("Boolean")],
  )

  let overlaps = list([])

  for i = value(0.0)
      number(i) < number(get(rects, "length"))
      i = add(i, value(1.0)) {
    for j = add(i, value(1.0))
        number(j) < number(get(rects, "length"))
        j = add(j, value(1.0)) {
      let a = get(rects, text(i))

      let b = get(rects, text(j))

      let width = call(global("Math"), "max", [
        value(0.0),
        value(
          number(
            call(global("Math"), "min", [get(a, "right"), get(b, "right")]),
          ) -
          number(call(global("Math"), "max", [get(a, "left"), get(b, "left")])),
        ),
      ])

      let height = call(global("Math"), "max", [
        value(0.0),
        value(
          number(
            call(global("Math"), "min", [get(a, "bottom"), get(b, "bottom")]),
          ) -
          number(call(global("Math"), "max", [get(a, "top"), get(b, "top")])),
        ),
      ])

      if number(value(number(width) * number(height))) > number(value(4.0)) {
        ignore(
          call(overlaps, "push", [
            list([get(a, "selector"), get(b, "selector"), width, height]),
          ]),
        )
      }
    }
  }
  let surfaces = call(
    list(
      spread([
        list([invoke(visible_rect, [value("[data-testid=\"desk-mode\"]")])]),
        as_array(rects),
        list([invoke(visible_rect, [value(".title-bar")])]),
      ]),
    ),
    "filter",
    [global("Boolean")],
  )

  let containment = call(
    call(
      list([
        value("html"),
        value("body"),
        value("#app"),
        value(".desk-shell"),
        value(".file-desk-main"),
        value(".desk-detail-panel"),
        value(".desk-file-table"),
        value(".desk-file-rows"),
        value(".desk-browser-head .toolbar-actions"),
      ]),
      "map",
      [
        value((selector : V) => {
          let el = call(global("document"), "querySelector", [selector])

          if !truth(el) {
            return null_value
          }
          let rect = call(el, "getBoundingClientRect", [])

          let style = invoke(global("getComputedStyle"), [el])

          object([
            ("selector", selector),
            ("left", get(rect, "left")),
            ("right", get(rect, "right")),
            ("width", get(rect, "width")),
            ("clientWidth", get(el, "clientWidth")),
            ("scrollWidth", get(el, "scrollWidth")),
            ("boxSizing", get(style, "boxSizing")),
            ("minWidth", get(style, "minWidth")),
            ("widthStyle", get(style, "width")),
            ("maxWidth", get(style, "maxWidth")),
            ("display", get(style, "display")),
            ("gridTemplateColumns", get(style, "gridTemplateColumns")),
          ])
        }),
      ],
    ),
    "filter",
    [global("Boolean")],
  )

  let horizontal_offenders = call(
    call(
      call(
        call(
          call(global("Array"), "from", [
            call(global("document"), "querySelectorAll", [value("body *")]),
          ]),
          "map",
          [
            value((el : V) => {
              let rect = call(el, "getBoundingClientRect", [])

              let style = invoke(global("getComputedStyle"), [el])

              let mut depth = value(0.0)

              for ancestor = get(el, "parentElement")
                  truth(ancestor)
                  ancestor = get(ancestor, "parentElement") {
                depth = add(depth, value(1.0))
              }
              object([
                ("tag", call(get(el, "tagName"), "toLowerCase", [])),
                ("id", get(el, "id")),
                (
                  "className",
                  if equal(value(kind(get(el, "className"))), value("string")) {
                    get(el, "className")
                  } else {
                    value("")
                  },
                ),
                (
                  "testid",
                  alternative(get(get(el, "dataset"), "testid"), () => value("")),
                ),
                (
                  "text",
                  call(
                    call(
                      call(
                        alternative(get(el, "textContent"), () => value("")),
                        "trim",
                        [],
                      ),
                      "replace",
                      [pattern("\\s+", "g"), value(" ")],
                    ),
                    "slice",
                    [value(0.0), value(100.0)],
                  ),
                ),
                ("depth", depth),
                ("left", get(rect, "left")),
                ("right", get(rect, "right")),
                ("width", get(rect, "width")),
                ("clientWidth", get(el, "clientWidth")),
                ("scrollWidth", get(el, "scrollWidth")),
                ("minWidth", get(style, "minWidth")),
                ("whiteSpace", get(style, "whiteSpace")),
                ("overflowX", get(style, "overflowX")),
                ("display", get(style, "display")),
                ("flexWrap", get(style, "flexWrap")),
                ("gridTemplateColumns", get(style, "gridTemplateColumns")),
              ])
            }),
          ],
        ),
        "filter",
        [
          value((item : V) => {
            and_then(value(number(get(item, "width")) > number(value(0.0))), () => {
              alternative(
                value(
                  number(get(item, "left")) < number(value(-number(value(1.0)))),
                ),
                () => {
                  value(
                    number(get(item, "right")) >
                    number(
                      add(
                        get(
                          get(global("document"), "documentElement"),
                          "clientWidth",
                        ),
                        value(1.0),
                      ),
                    ),
                  )
                },
              )
            })
          }),
        ],
      ),
      "sort",
      [
        value((a : V, b : V) => {
          alternative(
            value(number(get(b, "depth")) - number(get(a, "depth"))),
            () => value(number(get(b, "right")) - number(get(a, "right"))),
          )
        }),
      ],
    ),
    "slice",
    [value(0.0), value(40.0)],
  )

  let intrinsic_offenders = call(
    call(
      call(
        call(
          call(global("Array"), "from", [
            call(global("document"), "querySelectorAll", [value("body *")]),
          ]),
          "map",
          [
            value((el : V) => {
              let style = invoke(global("getComputedStyle"), [el])

              object([
                ("tag", call(get(el, "tagName"), "toLowerCase", [])),
                (
                  "className",
                  if equal(value(kind(get(el, "className"))), value("string")) {
                    get(el, "className")
                  } else {
                    value("")
                  },
                ),
                (
                  "testid",
                  alternative(get(get(el, "dataset"), "testid"), () => value("")),
                ),
                (
                  "text",
                  call(
                    call(
                      call(
                        alternative(get(el, "textContent"), () => value("")),
                        "trim",
                        [],
                      ),
                      "replace",
                      [pattern("\\s+", "g"), value(" ")],
                    ),
                    "slice",
                    [value(0.0), value(120.0)],
                  ),
                ),
                ("clientWidth", get(el, "clientWidth")),
                ("scrollWidth", get(el, "scrollWidth")),
                (
                  "overflowDelta",
                  value(
                    number(get(el, "scrollWidth")) -
                    number(get(el, "clientWidth")),
                  ),
                ),
                ("minWidth", get(style, "minWidth")),
                ("whiteSpace", get(style, "whiteSpace")),
                ("overflowWrap", get(style, "overflowWrap")),
                ("overflowX", get(style, "overflowX")),
              ])
            }),
          ],
        ),
        "filter",
        [
          value((item : V) => {
            and_then(
              value(number(get(item, "clientWidth")) > number(value(0.0))),
              () => {
                value(number(get(item, "overflowDelta")) > number(value(1.0)))
              },
            )
          }),
        ],
      ),
      "sort",
      [
        value((a : V, b : V) => {
          value(
            number(get(b, "overflowDelta")) - number(get(a, "overflowDelta")),
          )
        }),
      ],
    ),
    "slice",
    [value(0.0), value(30.0)],
  )

  let mut forced_viewport_probe = list([])

  if number(get(get(global("document"), "documentElement"), "scrollWidth")) >
    number(
      add(
        get(get(global("document"), "documentElement"), "clientWidth"),
        value(1.0),
      ),
    ) {
    let probe_ = call(global("document"), "createElement", [value("style")])

    ignore(
      put(
        probe_,
        "textContent",
        call(
          call(
            list([
              value("html"),
              value("body"),
              value("#app"),
              value(".desk-shell"),
              value(".title-bar"),
              value(".desk-main"),
              value(".desk-sidebar"),
              value(".desk-browser"),
              value(".desk-details"),
            ]),
            "map",
            [
              value((selector : V) => {
                add(
                  add(
                    add(
                      add(
                        add(selector, value("{width:")),
                        get(
                          get(global("document"), "documentElement"),
                          "clientWidth",
                        ),
                      ),
                      value("px!important;max-width:"),
                    ),
                    get(
                      get(global("document"), "documentElement"),
                      "clientWidth",
                    ),
                  ),
                  value("px!important;min-width:0!important}"),
                )
              }),
            ],
          ),
          "join",
          [value("")],
        ),
      ),
    )
    ignore(call(get(global("document"), "head"), "append", [probe_]))
    forced_viewport_probe = call(
      call(
        call(
          call(
            call(global("Array"), "from", [
              call(global("document"), "querySelectorAll", [value("body *")]),
            ]),
            "map",
            [
              value((el : V) => {
                let rect = call(el, "getBoundingClientRect", [])

                let style = invoke(global("getComputedStyle"), [el])

                object([
                  ("tag", call(get(el, "tagName"), "toLowerCase", [])),
                  (
                    "className",
                    if equal(value(kind(get(el, "className"))), value("string")) {
                      get(el, "className")
                    } else {
                      value("")
                    },
                  ),
                  (
                    "testid",
                    alternative(get(get(el, "dataset"), "testid"), () => {
                      value("")
                    }),
                  ),
                  (
                    "text",
                    call(
                      call(
                        call(
                          alternative(get(el, "textContent"), () => value("")),
                          "trim",
                          [],
                        ),
                        "replace",
                        [pattern("\\s+", "g"), value(" ")],
                      ),
                      "slice",
                      [value(0.0), value(120.0)],
                    ),
                  ),
                  ("left", get(rect, "left")),
                  ("right", get(rect, "right")),
                  ("width", get(rect, "width")),
                  ("clientWidth", get(el, "clientWidth")),
                  ("scrollWidth", get(el, "scrollWidth")),
                  ("minWidth", get(style, "minWidth")),
                  ("whiteSpace", get(style, "whiteSpace")),
                  ("overflowWrap", get(style, "overflowWrap")),
                  ("display", get(style, "display")),
                  ("flexWrap", get(style, "flexWrap")),
                  ("gridTemplateColumns", get(style, "gridTemplateColumns")),
                ])
              }),
            ],
          ),
          "filter",
          [
            value((item : V) => {
              and_then(value(number(get(item, "width")) > number(value(0.0))), () => {
                alternative(
                  value(
                    number(get(item, "left")) <
                    number(value(-number(value(1.0)))),
                  ),
                  () => {
                    value(
                      number(get(item, "right")) >
                      number(
                        add(
                          get(
                            get(global("document"), "documentElement"),
                            "clientWidth",
                          ),
                          value(1.0),
                        ),
                      ),
                    )
                  },
                )
              })
            }),
          ],
        ),
        "sort",
        [
          value((a : V, b : V) => {
            value(number(get(b, "right")) - number(get(a, "right")))
          }),
        ],
      ),
      "slice",
      [value(0.0), value(40.0)],
    )
    ignore(call(probe_, "remove", []))
  }
  let library_root = call(global("document"), "querySelector", [
    value("[data-testid=\"desk-library-root\"]"),
  ])

  let library_overflow = list([])

  if truth(library_root) {
    let root_rect = call(library_root, "getBoundingClientRect", [])

    for
      el in entries(
        call(library_root, "querySelectorAll", [value("strong, code")]),
      ) {
      let rect = call(el, "getBoundingClientRect", [])

      let style = invoke(global("getComputedStyle"), [el])

      if (
          (
            number(get(rect, "width")) <= number(value(0.0)) ||
            number(get(rect, "height")) <= number(value(0.0))
          ) ||
          equal(get(style, "display"), value("none"))
        ) ||
        equal(get(style, "visibility"), value("hidden")) {
        continue
      }
      if (
          number(call(global("Math"), "ceil", [get(el, "scrollWidth")])) >
          number(
            add(
              call(global("Math"), "ceil", [get(el, "clientWidth")]),
              value(1.0),
            ),
          ) ||
          number(get(rect, "left")) <
          number(value(number(get(root_rect, "left")) - number(value(1.0))))
        ) ||
        number(get(rect, "right")) >
        number(add(get(root_rect, "right"), value(1.0))) {
        ignore(
          call(library_overflow, "push", [
            object([
              ("tag", call(get(el, "tagName"), "toLowerCase", [])),
              ("text", get(el, "textContent")),
              ("clientWidth", get(el, "clientWidth")),
              ("scrollWidth", get(el, "scrollWidth")),
              ("left", get(rect, "left")),
              ("right", get(rect, "right")),
              ("rootLeft", get(root_rect, "left")),
              ("rootRight", get(root_rect, "right")),
              (
                "ancestors",
                invoke(
                  value(() => {
                    let items = list([])

                    for current = get(el, "parentElement")
                        truth(current) &&
                       number(get(items, "length")) < number(value(6.0))
                        current = get(current, "parentElement") {
                      let current_rect = call(
                        current,
                        "getBoundingClientRect",
                        [],
                      )

                      let current_style = invoke(global("getComputedStyle"), [
                        current,
                      ])

                      ignore(
                        call(items, "push", [
                          object([
                            (
                              "tag",
                              call(get(current, "tagName"), "toLowerCase", []),
                            ),
                            ("className", get(current, "className")),
                            ("clientWidth", get(current, "clientWidth")),
                            ("left", get(current_rect, "left")),
                            ("right", get(current_rect, "right")),
                            ("width", get(current_style, "width")),
                            ("minWidth", get(current_style, "minWidth")),
                            ("maxWidth", get(current_style, "maxWidth")),
                            (
                              "gridTemplateColumns",
                              get(current_style, "gridTemplateColumns"),
                            ),
                          ]),
                        ]),
                      )
                      if equal(current, library_root) {
                        break
                      }
                    }
                    items
                  }),
                  [],
                ),
              ),
            ]),
          ]),
        )
      }
    }
  }
  object([
    (
      "viewportWidth",
      get(get(global("document"), "documentElement"), "clientWidth"),
    ),
    (
      "documentWidth",
      get(get(global("document"), "documentElement"), "scrollWidth"),
    ),
    (
      "viewportHeight",
      get(get(global("document"), "documentElement"), "clientHeight"),
    ),
    (
      "documentHeight",
      get(get(global("document"), "documentElement"), "scrollHeight"),
    ),
    (
      "warmThemeToken",
      call(
        call(
          invoke(global("getComputedStyle"), [
            get(global("document"), "documentElement"),
          ]),
          "getPropertyValue",
          [value("--ms-espresso")],
        ),
        "trim",
        [],
      ),
    ),
    ("surfaces", surfaces),
    ("containment", containment),
    ("horizontalOffenders", horizontal_offenders),
    ("intrinsicOffenders", intrinsic_offenders),
    ("forcedViewportProbe", forced_viewport_probe),
    ("overlaps", overlaps),
    ("libraryOverflow", library_overflow),
    ("sidebar", invoke(visible_rect, [value(".desk-sidebar")])),
    ("browser", invoke(visible_rect, [value(".desk-browser")])),
    ("details", invoke(visible_rect, [value("[data-testid=\"desk-details\"]")])),
    (
      "fileTableOverflow",
      invoke(
        value(() => {
          let table = call(global("document"), "querySelector", [
            value(".desk-file-table"),
          ])

          if !truth(table) {
            return null_value
          }
          object([
            ("clientWidth", get(table, "clientWidth")),
            ("scrollWidth", get(table, "scrollWidth")),
          ])
        }),
        [],
      ),
    ),
  ])
}
