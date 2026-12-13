///|
fn begin_keyboard_case_199(packet : V) -> V {
  and_then(
    value(equal(get(global("document"), "readyState"), value("complete"))),
    () => dispatch(binding(packet, 0), missing),
  )
}

///|
fn prove_command_palette_transient_200() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-library-storage-details\"]"),
      ]),
    )),
  )
}

///|
fn prove_command_palette_transient_201() -> V {
  value(
    equal(
      get(get(get(global("document"), "activeElement"), "dataset"), "testid"),
      value("command-palette-input"),
    ),
  )
}

///|
fn prove_command_palette_transient_202() -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"command-palette-input\"]"),
        ]),
        "value",
      ),
      value("typed shortcut guard"),
    ),
  )
}

///|
fn prove_command_palette_transient_203() -> V {
  get(global("location"), "href")
}

///|
fn prove_command_palette_transient_204() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"command-palette-panel\"]"),
      ]),
    )),
  )
}

///|
fn prove_command_palette_transient_205() -> V {
  value(
    !truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"command-palette-panel\"]"),
      ]),
    ),
  )
}

///|
fn prove_session_menu_transient_206() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"mooncode-rail\"]"),
      ]),
    )),
  )
}

///|
fn prove_session_menu_transient_207() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"mooncode-session-menu\"]"),
      ]),
    )),
  )
}

///|
fn prove_session_menu_transient_208() -> V {
  object([
    ("url", get(global("location"), "href")),
    (
      "state",
      alternative(
        get(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"mooncode-sessions-state-panel\"]"),
            ]),
            "dataset",
          ),
          "state",
        ),
        () => value(""),
      ),
    ),
    (
      "railText",
      alternative(
        method_if(
          method_if(
            method_if(
              get(
                call(global("document"), "querySelector", [
                  value("[data-testid=\"mooncode-rail\"]"),
                ]),
                "textContent",
              ),
              "trim",
              [],
            ),
            "replace",
            [pattern("\\s+", "g"), value(" ")],
          ),
          "slice",
          [value(0.0), value(500.0)],
        ),
        () => value(""),
      ),
    ),
    (
      "menuCount",
      get(
        call(global("document"), "querySelectorAll", [
          value("[data-testid=\"mooncode-session-menu\"]"),
        ]),
        "length",
      ),
    ),
  ])
}

///|
fn verify_keyboard_transients_209() -> V {
  and_then(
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
        value("not-installed"),
      ),
    ),
    () => {
      value(
        !(!truth(
          call(global("document"), "querySelector", [
            value("[data-testid=\"code-assistance-technical-details\"]"),
          ]),
        )),
      )
    },
  )
}
