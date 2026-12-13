///|
fn screen_reader_dom_evidence_for_ax_nodes_210(probe_target : V) -> V {
  invoke(
    value((target : V) => {
      object([
        (
          "tag",
          alternative(method_if(get(target, "tagName"), "toLowerCase", []), () => {
            value("")
          }),
        ),
        (
          "testid",
          alternative(get(get(target, "dataset"), "testid"), () => value("")),
        ),
        (
          "className",
          if equal(value(kind(get(target, "className"))), value("string")) {
            get(target, "className")
          } else {
            value("")
          },
        ),
        (
          "outerHTML",
          alternative(
            method_if(get(target, "outerHTML"), "slice", [
              value(0.0),
              value(800.0),
            ]),
            () => value(""),
          ),
        ),
      ])
    }),
    [probe_target],
  )
}

///|
fn activate_screen_reader_palette_command_211() -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"command-palette-input\"]"),
        ]),
        "value",
      ),
      value(""),
    ),
  )
}

///|
fn activate_screen_reader_palette_command_212(packet : V) -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"command-palette-input\"]"),
        ]),
        "value",
      ),
      binding(packet, 0),
    ),
  )
}

///|
fn screen_reader_route_dom_state_213() -> V {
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

  let main = call(global("document"), "querySelector", [
    value("#moondesk-main-content"),
  ])

  let primary_navigations = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[role=\"navigation\"][aria-label=\"Primary destinations\"]"),
          ]),
        ),
      ]),
    ),
    "filter",
    [visible],
  )

  let selected = call(primary_navigations, "flatMap", [
    value((navigation : V) => {
      call(
        call(
          list(
            spread([
              as_array(call(navigation, "querySelectorAll", [value("button")])),
            ]),
          ),
          "filter",
          [
            value((button : V) => {
              alternative(
                alternative(
                  value(
                    equal(
                      call(button, "getAttribute", [value("aria-current")]),
                      value("page"),
                    ),
                  ),
                  () => {
                    value(
                      equal(
                        call(button, "getAttribute", [value("aria-pressed")]),
                        value("true"),
                      ),
                    )
                  },
                ),
                () => {
                  call(get(button, "classList"), "contains", [value("active")])
                },
              )
            }),
          ],
        ),
        "map",
        [
          value((button : V) => {
            object([
              (
                "testid",
                alternative(get(get(button, "dataset"), "testid"), () => {
                  value("")
                }),
              ),
              (
                "name",
                alternative(
                  call(button, "getAttribute", [value("aria-label")]),
                  () => call(get(button, "textContent"), "trim", []),
                ),
              ),
              (
                "current",
                alternative(
                  call(button, "getAttribute", [value("aria-current")]),
                  () => value(""),
                ),
              ),
              (
                "pressed",
                alternative(
                  call(button, "getAttribute", [value("aria-pressed")]),
                  () => value(""),
                ),
              ),
              (
                "active",
                call(get(button, "classList"), "contains", [value("active")]),
              ),
            ])
          }),
        ],
      )
    }),
  ])

  let headings = call(
    call(
      list(
        spread([
          as_array(
            call(global("document"), "querySelectorAll", [
              value("h1,h2,h3,h4,h5,h6"),
            ]),
          ),
        ]),
      ),
      "filter",
      [visible],
    ),
    "map",
    [
      value((heading : V) => {
        object([
          (
            "level",
            invoke(global("Number"), [
              call(get(heading, "tagName"), "slice", [value(1.0)]),
            ]),
          ),
          (
            "text",
            call(call(get(heading, "textContent"), "trim", []), "replace", [
              pattern("\\s+", "g"),
              value(" "),
            ]),
          ),
          (
            "insideMain",
            value(equal(method_if(main, "contains", [heading]), value(true))),
          ),
        ])
      }),
    ],
  )

  let announcement = call(global("document"), "querySelector", [
    value("[data-testid=\"destination-announcement\"]"),
  ])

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
    ("scrollX", get(global("window"), "scrollX")),
    ("scrollY", get(global("window"), "scrollY")),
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
      "mainName",
      alternative(method_if(main, "getAttribute", [value("aria-label")]), () => {
        value("")
      }),
    ),
    ("primaryNavigationCount", get(primary_navigations, "length")),
    (
      "primaryNavigationName",
      alternative(
        method_if(get(primary_navigations, text(value(0.0))), "getAttribute", [
          value("aria-label"),
        ]),
        () => value(""),
      ),
    ),
    ("selected", selected),
    ("headings", headings),
    (
      "announcement",
      if truth(announcement) {
        object([
          (
            "text",
            call(
              call(get(announcement, "textContent"), "trim", []),
              "replace",
              [pattern("\\s+", "g"), value(" ")],
            ),
          ),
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
  ])
}

///|
fn prove_screen_reader_palette_case_214() -> V {
  let trigger = call(global("document"), "querySelector", [
    value("[data-testid=\"command-palette-toggle\"]"),
  ])

  object([
    (
      "visible",
      and_then(
        and_then(value(instance(trigger, global("HTMLElement"))), () => {
          value(
            number(get(call(trigger, "getBoundingClientRect", []), "width")) >
            number(value(0.0)),
          )
        }),
        () => {
          value(
            number(get(call(trigger, "getBoundingClientRect", []), "height")) >
            number(value(0.0)),
          )
        },
      ),
    ),
    (
      "haspopup",
      alternative(
        method_if(trigger, "getAttribute", [value("aria-haspopup")]),
        () => value(""),
      ),
    ),
    (
      "expanded",
      alternative(
        method_if(trigger, "getAttribute", [value("aria-expanded")]),
        () => value(""),
      ),
    ),
    (
      "keyshortcuts",
      alternative(
        method_if(trigger, "getAttribute", [value("aria-keyshortcuts")]),
        () => value(""),
      ),
    ),
  ])
}

///|
fn prove_screen_reader_palette_case_215() -> V {
  let trigger = call(global("document"), "querySelector", [
    value("[data-testid=\"command-palette-toggle\"]"),
  ])

  object([
    (
      "expanded",
      alternative(
        method_if(trigger, "getAttribute", [value("aria-expanded")]),
        () => value(""),
      ),
    ),
    (
      "panelCount",
      get(
        call(global("document"), "querySelectorAll", [
          value("[data-testid=\"command-palette-panel\"]"),
        ]),
        "length",
      ),
    ),
    (
      "focusInside",
      value(
        equal(
          method_if(
            call(global("document"), "querySelector", [
              value("[data-testid=\"command-palette-panel\"]"),
            ]),
            "contains",
            [get(global("document"), "activeElement")],
          ),
          value(true),
        ),
      ),
    ),
    (
      "outsideFocusableCount",
      get(
        call(
          list(
            spread([
              as_array(
                call(global("document"), "querySelectorAll", [
                  value(
                    "a[href],button,input,textarea,select,[tabindex]:not([tabindex=\"-1\"])",
                  ),
                ]),
              ),
            ]),
          ),
          "filter",
          [
            value((element : V) => {
              if !instance(element, global("HTMLElement")) {
                return value(false)
              }
              let panel = call(global("document"), "querySelector", [
                value("[data-testid=\"command-palette-panel\"]"),
              ])

              let rect = call(element, "getBoundingClientRect", [])

              let style = invoke(global("getComputedStyle"), [element])

              and_then(
                and_then(
                  and_then(
                    and_then(
                      value(!truth(method_if(panel, "contains", [element]))),
                      () => {
                        value(number(get(rect, "width")) > number(value(0.0)))
                      },
                    ),
                    () => {
                      value(number(get(rect, "height")) > number(value(0.0)))
                    },
                  ),
                  () => value(!equal(get(style, "display"), value("none"))),
                ),
                () => value(!equal(get(style, "visibility"), value("hidden"))),
              )
            }),
          ],
        ),
        "length",
      ),
    ),
  ])
}
