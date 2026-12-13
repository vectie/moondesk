///|
fn run_empty_library_174() -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-cold-start\"]"),
          ]),
          "dataset",
        ),
        "state",
      ),
      value("empty-library"),
    ),
  )
}

///|
fn run_empty_library_175() -> V {
  let root = call(global("document"), "querySelector", [
    value("[data-testid=\"desk-library-root\"]"),
  ])

  let summary = method_if(root, "querySelector", [
    value(":scope > .desk-library-summary"),
  ])

  let diagnostics = method_if(root, "querySelector", [
    value("[data-testid=\"desk-library-storage-details\"]"),
  ])

  object([
    ("primaryText", or_else(get(summary, "textContent"), () => value(""))),
    ("visibleText", or_else(get(root, "innerText"), () => value(""))),
    (
      "diagnosticText",
      or_else(get(diagnostics, "textContent"), () => value("")),
    ),
    ("diagnosticsOpen", value(equal(get(diagnostics, "open"), value(true)))),
    (
      "addBookOpen",
      value(
        equal(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"desk-add-moonbook\"]"),
            ]),
            "open",
          ),
          value(true),
        ),
      ),
    ),
  ])
}

///|
fn run_empty_library_176() -> V {
  let ids = list([
    value("desk-new-item-name"),
    value("desk-new-folder"),
    value("desk-new-note"),
    value("desk-filter-query"),
    value("desk-clear-filter"),
    value("desk-import-files"),
    value("desk-import-folder"),
    value("desk-location-input"),
    value("desk-location-go"),
    value("desk-paste-clipboard"),
    value("desk-copy-path"),
    value("desk-reveal-current-directory"),
  ])

  call(
    call(
      call(ids, "map", [
        value((id : V) => {
          let el = call(global("document"), "querySelector", [
            add(add(value("[data-testid=\""), id), value("\"]")),
          ])

          list([
            id,
            alternative(value(!truth(el)), () => {
              value(equal(get(el, "disabled"), value(true)))
            }),
          ])
        }),
      ]),
      "filter",
      [
        value((argument_0 : V) => {
          let destructured_6 = argument_0
          let disabled = get(destructured_6, "1")
          value(!truth(disabled))
        }),
      ],
    ),
    "map",
    [
      value((argument_0 : V) => {
        let destructured_7 = argument_0
        let id = get(destructured_7, "0")
        id
      }),
    ],
  )
}

///|
fn run_empty_library_177() -> V {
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
          value(
            equal(
              get(get(row, "dataset"), "workspaceId"),
              value("book-empty-library-created"),
            ),
          ),
          () => {
            call(get(row, "title"), "includes", [
              value("books/empty-library-created"),
            ])
          },
        )
      }),
    ],
  )
}

///|
fn run_empty_library_178() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-library-root\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("1 MoonBook")],
  )
}

///|
fn run_empty_library_179() -> V {
  let ids = list([
    value("desk-new-item-name"),
    value("desk-new-folder"),
    value("desk-new-note"),
    value("desk-filter-query"),
    value("desk-import-files"),
    value("desk-import-folder"),
    value("desk-location-input"),
    value("desk-location-go"),
  ])

  call(
    call(
      call(ids, "map", [
        value((id : V) => {
          list([
            id,
            value(
              equal(
                get(
                  call(global("document"), "querySelector", [
                    add(add(value("[data-testid=\""), id), value("\"]")),
                  ]),
                  "disabled",
                ),
                value(false),
              ),
            ),
          ])
        }),
      ]),
      "filter",
      [
        value((argument_0 : V) => {
          let destructured_8 = argument_0
          let enabled = get(destructured_8, "1")
          value(!truth(enabled))
        }),
      ],
    ),
    "map",
    [
      value((argument_0 : V) => {
        let destructured_9 = argument_0
        let id = get(destructured_9, "0")
        id
      }),
    ],
  )
}

///|
fn run_empty_library_180() -> V {
  and_then(
    and_then(
      value(equal(get(global("document"), "readyState"), value("complete"))),
      () => {
        value(
          equal(
            method_if(
              call(global("document"), "querySelector", [
                value("[data-testid=\"mode-desk\"]"),
              ]),
              "getAttribute",
              [value("aria-pressed")],
            ),
            value("true"),
          ),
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
          value(1.0),
        ),
      )
    },
  )
}

///|
fn run_empty_library_181() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"wiki-tab-requests\"]"),
      ]),
    )),
  )
}

///|
fn run_empty_library_182() -> V {
  and_then(
    call(get(global("location"), "search"), "includes", [
      value("activity=requests"),
    ]),
    () => {
      value(
        equal(
          method_if(
            call(global("document"), "querySelector", [
              value("[data-testid=\"wiki-tab-requests\"]"),
            ]),
            "getAttribute",
            [value("aria-pressed")],
          ),
          value("true"),
        ),
      )
    },
  )
}

///|
fn run_empty_library_183() -> V {
  let panel = call(global("document"), "querySelector", [
    value("[data-testid=\"requests-state-panel\"]"),
  ])

  if !truth(panel) {
    return value(false)
  }
  let text_ = get(panel, "innerText")

  alternative(
    and_then(
      and_then(
        value(
          equal(get(get(panel, "dataset"), "state"), value("legitimate-zero")),
        ),
        () => call(text_, "includes", [value("No requests yet")]),
      ),
      () => call(text_, "includes", [value("no saved requests yet")]),
    ),
    () => {
      and_then(
        and_then(
          value(
            equal(
              get(get(panel, "dataset"), "state"),
              value("recoverable-error"),
            ),
          ),
          () => {
            call(text_, "includes", [value("Requests couldn’t be loaded")])
          },
        ),
        () => call(text_, "includes", [value("Retry")]),
      )
    },
  )
}

///|
fn run_empty_library_184() -> V {
  and_then(
    and_then(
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
          value("not-installed"),
        ),
      ),
      () => {
        method_if(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"requests-capability\"]"),
            ]),
            "innerText",
          ),
          "includes",
          [value("Requests can still be saved")],
        )
      },
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"requests-capability\"]"),
          ]),
          "innerText",
        ),
        "includes",
        [value("Review setup")],
      )
    },
  )
}

///|
fn run_empty_library_185() -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"requests-submit\"]"),
        ]),
        "disabled",
      ),
      value(false),
    ),
  )
}

///|
fn run_empty_library_186() -> V {
  and_then(
    and_then(
      and_then(
        call(get(global("location"), "search"), "includes", [
          value("activity=runs"),
        ]),
        () => {
          value(
            !(!truth(
              call(global("document"), "querySelector", [
                value("[data-testid=\"runs-workspace\"]"),
              ]),
            )),
          )
        },
      ),
      () => {
        value(
          equal(
            get(
              get(
                call(global("document"), "querySelector", [
                  value("[data-testid=\"runs-state-panel\"]"),
                ]),
                "dataset",
              ),
              "state",
            ),
            value("legitimate-zero"),
          ),
        )
      },
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"runs-state-panel\"]"),
          ]),
          "textContent",
        ),
        "includes",
        [value("No runs yet")],
      )
    },
  )
}

///|
fn run_empty_library_187() -> V {
  and_then(
    call(get(global("location"), "search"), "includes", [
      value("activity=review"),
    ]),
    () => {
      value(
        equal(
          get(
            get(
              call(global("document"), "querySelector", [
                value("[data-testid=\"review-state-panel\"]"),
              ]),
              "dataset",
            ),
            "state",
          ),
          value("legitimate-zero"),
        ),
      )
    },
  )
}

///|
fn run_empty_library_188() -> V {
  and_then(
    and_then(
      and_then(
        call(get(global("location"), "search"), "includes", [
          value("activity=pages"),
        ]),
        () => {
          value(
            !truth(
              call(global("document"), "querySelector", [
                value("[data-testid=\"activity-activity\"]"),
              ]),
            ),
          )
        },
      ),
      () => {
        value(
          !truth(
            call(global("document"), "querySelector", [
              value("[data-testid=\"activity-review\"]"),
            ]),
          ),
        )
      },
    ),
    () => {
      value(
        !truth(
          call(global("document"), "querySelector", [
            value("[data-testid=\"wiki-tab-requests\"]"),
          ]),
        ),
      )
    },
  )
}

///|
fn run_empty_library_189() -> V {
  and_then(
    and_then(
      value(
        equal(
          get(
            invoke(global("getComputedStyle"), [
              call(global("document"), "querySelector", [
                value(".primary-nav-desktop"),
              ]),
            ]),
            "display",
          ),
          value("none"),
        ),
      ),
      () => {
        value(
          !equal(
            get(
              invoke(global("getComputedStyle"), [
                call(global("document"), "querySelector", [
                  value("[data-testid=\"primary-nav-summary\"]"),
                ]),
              ]),
              "display",
            ),
            value("none"),
          ),
        )
      },
    ),
    () => {
      value(
        number(get(get(global("document"), "documentElement"), "scrollWidth")) <=
        number(
          add(
            get(get(global("document"), "documentElement"), "clientWidth"),
            value(1.0),
          ),
        ),
      )
    },
  )
}

///|
fn run_empty_library_190() -> V {
  let summary = call(global("document"), "querySelector", [
    value("[data-testid=\"primary-nav-summary\"]"),
  ])

  ignore(method_if(summary, "focus", []))
  value(equal(get(global("document"), "activeElement"), summary))
}

///|
fn run_empty_library_191() -> V {
  let button = call(global("document"), "querySelector", [
    value("[data-testid=\"compact-mode-wiki\"]"),
  ])

  ignore(method_if(button, "focus", []))
  value(equal(get(global("document"), "activeElement"), button))
}

///|
fn run_empty_library_192() -> V {
  and_then(
    call(get(global("location"), "search"), "includes", [
      value("activity=pages"),
    ]),
    () => {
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
    },
  )
}

///|
fn run_empty_library_193() -> V {
  and_then(
    call(get(global("location"), "search"), "includes", [
      value("activity=requests"),
    ]),
    () => {
      value(
        !(!truth(
          call(global("document"), "querySelector", [
            value("[data-testid=\"requests-state-panel\"]"),
          ]),
        )),
      )
    },
  )
}

///|
fn run_empty_library_194() -> V {
  value(
    equal(
      method_if(
        call(global("document"), "querySelector", [
          value("[data-testid=\"mode-desk\"]"),
        ]),
        "getAttribute",
        [value("aria-pressed")],
      ),
      value("true"),
    ),
  )
}

///|
fn run_empty_library_195() -> V {
  and_then(
    and_then(
      value(equal(get(global("document"), "readyState"), value("complete"))),
      () => {
        value(
          !(!truth(
            call(global("document"), "querySelector", [
              value("[data-testid=\"mooncode-runtime-setup\"]"),
            ]),
          )),
        )
      },
    ),
    () => {
      value(
        !(!truth(
          call(global("document"), "querySelector", [
            value(
              "[data-testid=\"mooncode-install-moonclaw\"],[data-testid=\"mooncode-start-moonclaw\"],[data-testid=\"mooncode-capability-retry-daemon\"],[data-testid=\"mooncode-capability-refetch\"]",
            ),
          ]),
        )),
      )
    },
  )
}

///|
fn run_empty_library_196() -> V {
  let el = call(global("document"), "querySelector", [
    add(
      add(
        add(
          value("[data-testid=\"mooncode-install-moonclaw\"],"),
          value("[data-testid=\"mooncode-start-moonclaw\"],"),
        ),
        value("[data-testid=\"mooncode-capability-retry-daemon\"],"),
      ),
      value("[data-testid=\"mooncode-capability-refetch\"]"),
    ),
  ])

  let rect = method_if(el, "getBoundingClientRect", [])

  let hit = if truth(rect) {
    call(global("document"), "elementFromPoint", [
      add(
        get(rect, "left"),
        value(number(get(rect, "width")) / number(value(2.0))),
      ),
      add(
        get(rect, "top"),
        value(number(get(rect, "height")) / number(value(2.0))),
      ),
    ])
  } else {
    null_value
  }

  object([
    ("html", or_else(get(el, "outerHTML"), () => value(""))),
    (
      "rect",
      if truth(rect) {
        object([
          ("x", get(rect, "x")),
          ("y", get(rect, "y")),
          ("width", get(rect, "width")),
          ("height", get(rect, "height")),
        ])
      } else {
        null_value
      },
    ),
    ("hit", or_else(get(hit, "outerHTML"), () => value(""))),
    (
      "testid",
      or_else(method_if(el, "getAttribute", [value("data-testid")]), () => {
        value("")
      }),
    ),
    ("disabled", value(equal(get(el, "disabled"), value(true)))),
  ])
}

///|
fn run_empty_library_197() -> V {
  and_then(
    and_then(
      call(get(global("location"), "search"), "includes", [
        value("activity=home"),
      ]),
      () => {
        call(get(global("location"), "search"), "includes", [
          value("workspace=book-empty-library-created"),
        ])
      },
    ),
    () => {
      value(
        equal(
          method_if(
            call(global("document"), "querySelector", [
              value("[data-testid=\"mode-desk\"]"),
            ]),
            "getAttribute",
            [value("aria-pressed")],
          ),
          value("true"),
        ),
      )
    },
  )
}

///|
fn keyboard_navigation_state_198() -> V {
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

  let compact = call(global("document"), "querySelector", [
    value("[data-testid=primary-nav-summary]"),
  ])

  let desktop = call(global("Array"), "from", [
    call(global("document"), "querySelectorAll", [
      value(".primary-nav-desktop [data-testid^=mode-]"),
    ]),
  ])

  let visible_focusables = call(
    call(global("Array"), "from", [
      call(global("document"), "querySelectorAll", [
        add(
          value("a[href],button,input,textarea,select,details > summary,"),
          value("[tabindex]:not([tabindex=\"-1\"])"),
        ),
      ]),
    ]),
    "filter",
    [visible],
  )

  object([
    ("compactVisible", invoke(visible, [compact])),
    ("desktopVisible", call(desktop, "some", [visible])),
    (
      "hiddenFocusableCount",
      get(
        call(visible_focusables, "filter", [
          value((element : V) => {
            and_then(
              call(element, "closest", [value(".primary-nav-compact")]),
              () => value(!truth(invoke(visible, [compact]))),
            )
          }),
        ]),
        "length",
      ),
    ),
    (
      "documentWidth",
      get(get(global("document"), "documentElement"), "scrollWidth"),
    ),
    ("viewportWidth", global("innerWidth")),
  ])
}
