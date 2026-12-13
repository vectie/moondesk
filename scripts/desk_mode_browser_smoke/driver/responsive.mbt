///|
async fn capability_responsive_geometry(
  session : V,
  item : V,
  surface : V,
  viewport : V,
  argument_4 : V,
) -> V {
  let allow_vertical_overflow = defaulted(argument_4, () => value(false))
  let code_uses_runtime_setup = and_then(value(equal(surface, value("code"))), () => {
    value(!equal(get(item, "id"), value("detected-running")))
  })

  let panel_selector = if equal(surface, value("code")) {
    if truth(code_uses_runtime_setup) {
      value("[data-testid=\"mooncode-runtime-setup\"]")
    } else {
      value("[data-testid=\"moongate-summary\"]")
    }
  } else if equal(surface, value("requests")) {
    value("[data-testid=\"requests-capability\"]")
  } else {
    value("[data-testid=\"moonflow-runs-state-panel\"]")
  }

  let public_selector = if equal(surface, value("code")) {
    if truth(code_uses_runtime_setup) {
      value("")
    } else {
      value("[data-testid=\"code-assistance-public-summary\"]")
    }
  } else {
    value("")
  }

  let expected_state = if equal(surface, value("flow")) {
    get(item, "flowState")
  } else {
    get(item, "id")
  }

  let expected_title = if equal(surface, value("code")) {
    get(item, "codeTitle")
  } else if equal(surface, value("requests")) {
    get(item, "requestsTitle")
  } else if truth(get(item, "flowAvailable")) {
    value("No executable work yet")
  } else {
    value("Executable work isn’t available")
  }

  let expected_detail = if equal(surface, value("code")) {
    get(item, "codeDetail")
  } else if equal(surface, value("requests")) {
    get(item, "requestsDetail")
  } else if truth(get(item, "flowAvailable")) {
    add(
      add(
        value("Start with the selected MoonBook's executable document. "),
        value(
          "MoonFlow creates the run, then publishes authority-bound handoffs ",
        ),
      ),
      value("for every governed decision."),
    )
  } else {
    value("This setup cannot provide governed runs for the selected book.")
  }

  let expected_action = if equal(surface, value("code")) {
    get(item, "codeAction")
  } else if equal(surface, value("requests")) {
    get(item, "requestsAction")
  } else if truth(get(item, "flowAvailable")) {
    value("Start governed run")
  } else {
    value("")
  }

  let expected_disclosure = alternative(
    alternative(value(equal(surface, value("code"))), () => {
      and_then(value(equal(surface, value("requests"))), () => {
        value(!truth(get(item, "unavailable")))
      })
    }),
    () => {
      and_then(value(equal(surface, value("flow"))), () => {
        value(!truth(get(item, "flowAvailable")))
      })
    },
  )

  wait(() => {
    call(session, "evaluate", [
      probe(95, [
        panel_selector,
        public_selector,
        public_selector,
        expected_title,
        expected_detail,
        expected_action,
        expected_disclosure,
        allow_vertical_overflow,
        and_then(value(equal(surface, value("code"))), () => {
          value(!truth(code_uses_runtime_setup))
        }),
        value(equal(surface, value("flow"))),
        value(equal(surface, value("code"))),
        code_uses_runtime_setup,
        value(equal(surface, value("requests"))),
        if equal(surface, value("code")) && truth(code_uses_runtime_setup) {
          value(3.0)
        } else {
          value(2.0)
        },
        value(equal(surface, value("flow"))),
        viewport,
        get(item, "id"),
        surface,
        expected_state,
        if equal(surface, value("code")) && truth(code_uses_runtime_setup) {
          value(3.0)
        } else {
          value(2.0)
        },
        value(equal(surface, value("flow"))),
      ]),
    ])
  })
}
