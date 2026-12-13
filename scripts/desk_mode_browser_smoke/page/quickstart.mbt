///|
fn run_quickstart_moon_code_55() -> V {
  and_then(
    value(
      !(!truth(
        call(global("document"), "querySelector", [
          value("[data-testid=\"mooncode-center\"]"),
        ]),
      )),
    ),
    () => {
      value(
        equal(
          call(
            construct(global("URLSearchParams"), [
              get(global("location"), "search"),
            ]),
            "get",
            [value("workspace")],
          ),
          value("book-quickstart-book"),
        ),
      )
    },
  )
}

///|
fn run_quickstart_moon_code_56() -> V {
  and_then(
    value(
      !(!truth(
        call(global("document"), "querySelector", [
          value("[data-testid=\"mooncode-input\"]"),
        ]),
      )),
    ),
    () => {
      value(
        !(!truth(
          call(global("document"), "querySelector", [
            value("[data-testid=\"mooncode-send\"]"),
          ]),
        )),
      )
    },
  )
}

///|
fn run_quickstart_moon_code_57() -> V {
  and_then(
    value(
      equal(
        get(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"mooncode-sessions-state-panel\"]"),
            ]),
            "dataset",
          ),
          "state",
        ),
        value("legitimate-zero"),
      ),
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"mooncode-sessions-state-panel\"]"),
          ]),
          "textContent",
        ),
        "includes",
        [value("No chats yet")],
      )
    },
  )
}

///|
fn run_quickstart_moon_code_58() -> V {
  and_then(
    value(
      !truth(
        call(global("document"), "querySelector", [
          value("[data-testid=\"mooncode-sessions-state-panel\"]"),
        ]),
      ),
    ),
    () => {
      value(
        equal(
          get(
            call(global("document"), "querySelectorAll", [
              value("[data-testid=\"mooncode-session\"]"),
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
fn run_quickstart_before_restart_59() -> V {
  and_then(
    value(equal(get(global("document"), "readyState"), value("complete"))),
    () => {
      value(
        !(!truth(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-mode\"]"),
          ]),
        )),
      )
    },
  )
}

///|
fn run_quickstart_before_restart_60() -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelectorAll", [
          value("[data-testid=\"desk-workspace-row\"]"),
        ]),
        "length",
      ),
      value(0.0),
    ),
  )
}

///|
fn run_quickstart_before_restart_61() -> V {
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
              value("book-quickstart-book"),
            ),
          ),
          () => call(get(row, "classList"), "contains", [value("active")]),
        )
      }),
    ],
  )
}

///|
fn run_quickstart_before_restart_62() -> V {
  call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("input, textarea"),
          ]),
        ),
      ]),
    ),
    "some",
    [
      value((input : V) => {
        value(
          equal(
            call(input, "getAttribute", [value("placeholder")]),
            value("Note title"),
          ),
        )
      }),
    ],
  )
}

///|
fn run_quickstart_before_restart_63() -> V {
  let fields = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("input, textarea"),
          ]),
        ),
      ]),
    ),
    "map",
    [
      value((input : V) => {
        object([
          (
            "placeholder",
            alternative(call(input, "getAttribute", [value("placeholder")]), () => {
              value("")
            }),
          ),
          ("value", alternative(get(input, "value"), () => value(""))),
        ])
      }),
    ],
  )

  let state = object([
    (
      "activity",
      alternative(
        call(
          construct(global("URLSearchParams"), [
            get(global("location"), "search"),
          ]),
          "get",
          [value("activity")],
        ),
        () => value(""),
      ),
    ),
    ("fields", fields),
    (
      "buttons",
      call(
        list(
          spread([
            as_array(
              call(global("document"), "querySelectorAll", [value("button")]),
            ),
          ]),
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
              ("text", call(get(button, "textContent"), "trim", [])),
            ])
          }),
        ],
      ),
    ),
    (
      "hasSave",
      value(
        !(!truth(
          call(global("document"), "querySelector", [
            value("[data-testid=\"wiki-save-note\"]"),
          ]),
        )),
      ),
    ),
  ])

  ignore(
    put(
      state,
      "pass",
      and_then(
        and_then(
          call(fields, "some", [
            value((input : V) => {
              and_then(
                value(equal(get(input, "placeholder"), value("Note title"))),
                () => {
                  value(
                    equal(get(input, "value"), value("Durable quickstart note")),
                  )
                },
              )
            }),
          ]),
          () => {
            call(fields, "some", [
              value((input : V) => {
                and_then(
                  value(
                    equal(
                      get(input, "placeholder"),
                      value("Write down an idea, observation, or source note."),
                    ),
                  ),
                  () => {
                    value(
                      equal(
                        get(input, "value"),
                        value("Saved through the visible Pages UI."),
                      ),
                    )
                  },
                )
              }),
            ])
          },
        ),
        () => get(state, "hasSave"),
      ),
    ),
  )
  state
}

///|
fn run_quickstart_before_restart_64() -> V {
  and_then(
    call(get(global("location"), "search"), "includes", [
      value("workspace=book-quickstart-book"),
    ]),
    () => {
      call(get(global("location"), "search"), "includes", [
        value("activity=inbox"),
      ])
    },
  )
}

///|
fn run_quickstart_before_restart_65() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [value(".preview-center")]),
      "textContent",
    ),
    "includes",
    [value("Saved through the visible Pages UI.")],
  )
}

///|
fn run_quickstart_before_restart_66() -> V {
  and_then(
    and_then(
      value(equal(get(global("document"), "readyState"), value("complete"))),
      () => {
        value(
          !(!truth(
            call(global("document"), "querySelector", [
              value("[data-testid=\"desk-mode\"]"),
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
                value("[data-testid=\"desk-workspace-row\"].active"),
              ]),
              "dataset",
            ),
            "workspaceId",
          ),
          value("book-quickstart-book"),
        ),
      )
    },
  )
}

///|
fn run_quickstart_before_restart_67() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-mode\"]"),
      ]),
    )),
  )
}

///|
fn run_quickstart_before_restart_68() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"activity-library\"]"),
      ]),
    )),
  )
}

///|
fn run_quickstart_before_restart_69() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"wiki-section-inbox\"]"),
      ]),
    )),
  )
}

///|
fn run_quickstart_before_restart_70(packet : V) -> V {
  value(
    equal(
      call(
        construct(global("URLSearchParams"), [get(global("location"), "search")]),
        "get",
        [value("path")],
      ),
      binding(packet, 0),
    ),
  )
}

///|
fn run_quickstart_before_restart_71(packet : V) -> V {
  and_then(
    value(equal(get(global("document"), "readyState"), value("complete"))),
    () => dispatch(binding(packet, 0), missing),
  )
}

///|
fn run_quickstart_before_restart_72() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"wiki-tab-review\"]"),
      ]),
    )),
  )
}

///|
fn run_quickstart_before_restart_73() -> V {
  and_then(
    and_then(
      and_then(
        value(
          equal(
            method_if(
              call(global("document"), "querySelector", [
                value("[data-testid=\"wiki-tab-review\"]"),
              ]),
              "getAttribute",
              [value("aria-pressed")],
            ),
            value("true"),
          ),
        ),
        () => {
          call(get(global("location"), "search"), "includes", [
            value("activity=review"),
          ])
        },
      ),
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
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"review-state-panel\"]"),
          ]),
          "textContent",
        ),
        "includes",
        [value("Nothing needs review")],
      )
    },
  )
}

///|
fn run_quickstart_before_restart_74() -> V {
  and_then(
    and_then(
      and_then(
        and_then(
          call(get(global("location"), "search"), "includes", [
            value("activity=publish"),
          ]),
          () => {
            value(
              !(!truth(
                call(global("document"), "querySelector", [
                  value("[data-testid=\"publish-workspace\"]"),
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
                    value("[data-testid=\"publish-state-panel\"]"),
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
        value(
          !(!truth(
            call(global("document"), "querySelector", [
              value("[data-testid=\"publish-output-check\"]"),
            ]),
          )),
        )
      },
    ),
    () => {
      value(
        !truth(
          method_if(
            get(
              call(global("document"), "querySelector", [
                value("[data-testid=\"publish-workspace\"]"),
              ]),
              "innerText",
            ),
            "includes",
            [value("output is ready")],
          ),
        ),
      )
    },
  )
}

///|
fn run_quickstart_after_restart_75() -> V {
  and_then(
    value(equal(get(global("document"), "readyState"), value("complete"))),
    () => {
      call(get(global("location"), "search"), "includes", [
        value("workspace=book-quickstart-book"),
      ])
    },
  )
}
