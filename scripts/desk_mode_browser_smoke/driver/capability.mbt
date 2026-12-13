///|
fn capability_code_response(item : V) -> V {
  object([
    ("running", get(item, "running")),
    (
      "port",
      if truth(get(item, "running")) {
        value(4188.0)
      } else {
        value(0.0)
      },
    ),
    ("message", value("command057-code-" + text(get(item, "id")) + "-private")),
    ("model_ready", get(item, "configured")),
    ("service_configured", get(item, "configured")),
    ("managed_install", get(item, "installed")),
    ("managed_running", get(item, "running")),
    (
      "platform_evidence",
      object([
        ("supported", get(item, "supported")),
        (
          "platform",
          value("command057-platform-" + text(get(item, "id")) + "-private"),
        ),
        ("architecture", value("command057-architecture-private")),
      ]),
    ),
    (
      "installation_evidence",
      object([
        ("installed", get(item, "installed")),
        (
          "source",
          value("command057-installation-" + text(get(item, "id")) + "-private"),
        ),
        (
          "reason",
          if truth(get(item, "installed")) {
            value("runtime-present")
          } else {
            value("runtime-absent")
          },
        ),
      ]),
    ),
    (
      "configuration_evidence",
      object([
        ("configured", get(item, "configured")),
        ("valid", get(item, "configured")),
        (
          "reason",
          if truth(get(item, "configured")) {
            value("configuration-valid")
          } else {
            value("configuration-invalid")
          },
        ),
      ]),
    ),
  ])
}

///|
fn capability_requests_response(item : V) -> V {
  object([
    ("ok", value(true)),
    ("action", value("status")),
    (
      "status",
      if truth(get(item, "running")) {
        value("running")
      } else {
        value("stopped")
      },
    ),
    ("running", get(item, "running")),
    (
      "pid",
      if truth(get(item, "running")) {
        value(57057.0)
      } else {
        value(0.0)
      },
    ),
    ("command", value("command057-requests-command-private")),
    ("cwd", value("command057-requests-cwd-private")),
    ("started_at", value("")),
    ("stopped_at", value("")),
    ("pid_file", value("command057-requests-pid-private")),
    ("stdout_path", value("command057-requests-stdout-private")),
    ("stderr_path", value("command057-requests-stderr-private")),
    (
      "message",
      value("command057-requests-" + text(get(item, "id")) + "-private"),
    ),
    ("supervision_enabled", value(false)),
    ("desired_state", value("stopped")),
    ("restart_count", value(0.0)),
    ("last_health_check", value("")),
    ("policy_file", value("command057-requests-policy-private")),
    ("service_configured", get(item, "configured")),
    ("service_config_path", value("command057-requests-config-private")),
    ("service_cwd", value("command057-requests-service-cwd-private")),
    (
      "platform_evidence",
      object([
        ("supported", get(item, "supported")),
        (
          "platform",
          value("command057-platform-" + text(get(item, "id")) + "-private"),
        ),
        ("architecture", value("command057-architecture-private")),
      ]),
    ),
    (
      "installation_evidence",
      object([
        ("installed", get(item, "installed")),
        (
          "source",
          value("command057-installation-" + text(get(item, "id")) + "-private"),
        ),
      ]),
    ),
    (
      "configuration_evidence",
      object([
        ("configured", get(item, "configured")),
        ("valid", get(item, "configured")),
        (
          "reason",
          if truth(get(item, "configured")) {
            value("configuration-valid")
          } else {
            value("configuration-invalid")
          },
        ),
      ]),
    ),
  ])
}

///|
fn capability_flow_response(item : V) -> V {
  object([
    ("ok", value(true)),
    (
      "status",
      if truth(get(item, "flowAvailable")) {
        value("ready")
      } else {
        value("unavailable")
      },
    ),
    (
      "message",
      if truth(get(item, "flowAvailable")) {
        value("Flow preparation is available")
      } else {
        value("Flow preparation is not available in the current setup")
      },
    ),
    (
      "next_action",
      if truth(get(item, "flowAvailable")) {
        value("prepare_flow")
      } else {
        value("review_flow_setup")
      },
    ),
    ("available", get(item, "flowAvailable")),
    (
      "reason",
      if truth(get(item, "flowAvailable")) {
        value("capability-ready")
      } else {
        value("runtime-root-unavailable")
      },
    ),
    ("root", value("command057-flow-" + text(get(item, "id")) + "-private")),
    (
      "platform_evidence",
      object([
        ("supported", value(true)),
        ("platform", value("command057-flow-platform-private")),
        ("architecture", value("command057-flow-architecture-private")),
      ]),
    ),
    (
      "installation_evidence",
      object([
        ("installed", value(true)),
        ("source", value("command057-flow-installation-private")),
        ("reason", value("runtime-command-available")),
      ]),
    ),
    (
      "configuration_evidence",
      object([
        ("configured", value(true)),
        ("valid", get(item, "flowAvailable")),
        (
          "reason",
          if truth(get(item, "flowAvailable")) {
            value("configuration-valid")
          } else {
            value("runtime-root-unavailable")
          },
        ),
      ]),
    ),
  ])
}

///|
fn capability_models_response(item : V) -> V {
  object([
    ("ok", value(true)),
    ("daemon", capability_code_response(item)),
    (
      "models",
      if truth(get(item, "configured")) {
        list([object([("name", value("moongate/test-model"))])])
      } else {
        list([])
      },
    ),
  ])
}

///|
async fn install_capability_response_substitution(session : V, item : V) -> V {
  let route_for_path = value((pathname : V) => {
    if equal(pathname, value("/api/moonclaw/daemon")) {
      return value("code")
    }
    if equal(pathname, value("/api/moonclaw/models")) {
      return value("code-models")
    }
    if equal(pathname, value("/api/town/daemon/status")) {
      return value("requests")
    }
    if equal(pathname, value("/api/moonflow/capability")) {
      return value("flow")
    }
    value("")
  })

  let records = list([])

  let seen = construct(global("Set"), [])

  let mut failure = null_value

  let mut first_settle_resolve = missing

  let mut first_settle_reject = missing

  let first_settle = construct(global("Promise"), [
    value((resolve_ : V, reject : V) => {
      first_settle_resolve = resolve_
      first_settle_reject = reject
      missing
    }),
  ])

  let listener = value((params : V) => {
    let pathname = get(
      construct(global("URL"), [get(get(params, "request"), "url")]),
      "pathname",
    )

    let route = invoke(route_for_path, [pathname])

    if !truth(route) {
      return missing
    }
    ignore(
      call(
        invoke(
          value(() => {
            promise(() => {
              let unavailable = and_then(get(item, "unavailable"), () => {
                alternative(value(equal(route, value("code"))), () => {
                  value(equal(route, value("requests")))
                })
              })

              let response = if equal(route, value("code")) {
                capability_code_response(item)
              } else if equal(route, value("code-models")) {
                capability_models_response(item)
              } else if equal(route, value("requests")) {
                capability_requests_response(item)
              } else {
                capability_flow_response(item)
              }

              let response_code = if truth(unavailable) {
                value(503.0)
              } else {
                value(200.0)
              }

              let body = if truth(unavailable) {
                object([
                  (
                    "error",
                    object([
                      ("code", value("capability-unavailable")),
                      (
                        "message",
                        value(
                          "command057-" +
                          text(route) +
                          "-" +
                          text(get(item, "id")) +
                          "-private",
                        ),
                      ),
                    ]),
                  ),
                ])
              } else {
                response
              }

              ignore(
                wait(() => {
                  call(session, "send", [
                    value("Fetch.fulfillRequest"),
                    object([
                      ("requestId", get(params, "requestId")),
                      ("responseCode", response_code),
                      (
                        "responseHeaders",
                        list([
                          object([
                            ("name", value("Content-Type")),
                            ("value", value("application/json; charset=utf-8")),
                          ]),
                          object([
                            ("name", value("Cache-Control")),
                            ("value", value("no-store")),
                          ]),
                        ]),
                      ),
                      (
                        "body",
                        call(
                          call(global("Buffer"), "from", [
                            call(global("JSON"), "stringify", [body]),
                          ]),
                          "toString",
                          [value("base64")],
                        ),
                      ),
                    ]),
                  ])
                }),
              )
              ignore(
                call(records, "push", [
                  object([
                    ("caseId", get(item, "id")),
                    ("route", route),
                    ("pathname", pathname),
                    ("responseCode", response_code),
                    (
                      "evidence",
                      if truth(unavailable) {
                        value("http-unavailable")
                      } else {
                        value("structured-json")
                      },
                    ),
                  ]),
                ]),
              )
              if !equal(route, value("code-models")) {
                ignore(call(seen, "add", [route]))
              }
              if equal(get(seen, "size"), value(3.0)) {
                ignore(invoke(first_settle_resolve, []))
              }
              missing
            })
          }),
          [],
        ),
        "catch",
        [
          value((error : V) => {
            failure = error
            ignore(invoke(first_settle_reject, [error]))
            missing
          }),
        ],
      ),
    )
    missing
  })

  ignore(call(session, "on", [value("Fetch.requestPaused"), listener]))
  ignore(
    wait(() => {
      call(session, "send", [
        value("Fetch.enable"),
        object([
          (
            "patterns",
            list([
              object([
                ("urlPattern", value("*/api/moonclaw/daemon*")),
                ("requestStage", value("Request")),
              ]),
              object([
                ("urlPattern", value("*/api/moonclaw/models*")),
                ("requestStage", value("Request")),
              ]),
              object([
                ("urlPattern", value("*/api/town/daemon/status*")),
                ("requestStage", value("Request")),
              ]),
              object([
                ("urlPattern", value("*/api/moonflow/capability*")),
                ("requestStage", value("Request")),
              ]),
            ]),
          ),
        ]),
      ])
    }),
  )
  object([
    ("records", records),
    (
      "waitForFirstSettle",
      value((argument_0 : V) => {
        promise(() => {
          let timeout_ms = defaulted(argument_0, () => value(15000.0))
          let mut timer = missing

          ignore(
            wait(() => {
              call(
                call(global("Promise"), "race", [
                  list([
                    first_settle,
                    construct(global("Promise"), [
                      value((_unused : V, reject : V) => {
                        timer = invoke(global("setTimeout"), [
                          value(() => {
                            invoke(reject, [
                              construct(global("Error"), [
                                add(
                                  value(
                                    "Capability substitution did not receive every route for " +
                                    text(get(item, "id")) +
                                    ": ",
                                  ),
                                  value(
                                    text(
                                      call(global("JSON"), "stringify", [
                                        list(spread([as_array(seen)])),
                                      ]),
                                    ),
                                  ),
                                ),
                              ]),
                            ])
                          }),
                          timeout_ms,
                        ])
                        missing
                      }),
                    ]),
                  ]),
                ]),
                "finally",
                [value(() => invoke(global("clearTimeout"), [timer]))],
              )
            }),
          )
          if truth(failure) {
            return invalid(failure)
          }
          missing
        })
      }),
    ),
    (
      "close",
      value(() => {
        promise(() => {
          ignore(call(session, "off", [value("Fetch.requestPaused"), listener]))
          ignore(wait(() => call(session, "send", [value("Fetch.disable")])))
          if truth(failure) {
            return invalid(failure)
          }
          missing
        })
      }),
    ),
  ])
}

///|
async fn capability_panel_evidence(
  session : V,
  panel_selector : V,
  public_selector : V,
) -> V {
  wait(() => {
    call(session, "evaluate", [probe(91, [panel_selector, public_selector])])
  })
}

///|
async fn run_capability_rendered_case(session : V, item : V) -> V {
  let substitution = install_capability_response_substitution(session, item)

  let screenshots = list([])

  let _ : Unit = {
    defer @async.protect_from_cancel(() => {
      ignore(wait(() => call(substitution, "close", [])))
    })
    ignore(
      wait(() => {
        call(session, "send", [
          value("Page.navigate"),
          object([
            (
              "url",
              add(
                value(
                  text(base_url) +
                  "/?locale=en-US&activity=home&workspace=book-research-alpha&",
                ),
                value(
                  "capability_case=" +
                  text(invoke(global("encodeURIComponent"), [get(item, "id")])),
                ),
              ),
            ),
          ]),
        ])
      }),
    )
    ignore(wait(() => call(substitution, "waitForFirstSettle", [])))
    ignore(
      wait_for(
        session,
        probe(92, [get(item, "id")]),
        value(text(get(item, "id")) + " Code capability"),
        missing,
      ),
    )
    let code = capability_panel_evidence(
      session,
      value("[data-testid=\"moongate-summary\"]"),
      value("[data-testid=\"code-assistance-public-summary\"]"),
    )

    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  and_then(
                    and_then(
                      and_then(
                        and_then(
                          and_then(code, () => {
                            value(equal(get(code, "state"), get(item, "id")))
                          }),
                          () => {
                            value(
                              equal(get(code, "title"), get(item, "codeTitle")),
                            )
                          },
                        ),
                        () => {
                          value(
                            equal(get(code, "detail"), get(item, "codeDetail")),
                          )
                        },
                      ),
                      () => {
                        value(
                          equal(get(code, "action"), get(item, "codeAction")),
                        )
                      },
                    ),
                    () => get(code, "titleVisible"),
                  ),
                  () => get(code, "detailVisible"),
                ),
                () => {
                  alternative(
                    value(equal(get(item, "codeAction"), value(""))),
                    () => get(code, "actionVisible"),
                  )
                },
              ),
              () => get(code, "detailsPresent"),
            ),
            () => value(!truth(get(code, "detailsOpen"))),
          ),
          () => {
            value(
              !truth(
                call(get(code, "ordinaryText"), "includes", [
                  value("command057-"),
                ]),
              ),
            )
          },
        ),
        value(
          text(get(item, "id")) +
          " Code presentation is not honest: " +
          text(call(global("JSON"), "stringify", [code])),
        ),
      ),
    )
    ignore(
      call(screenshots, "push", [
        capture_desk_screenshot(
          session,
          value("desk-capability-code-" + text(get(item, "id"))),
          value(1440.0),
          value(900.0),
        ),
      ]),
    )
    let code_keyboard = prove_owned_disclosure_keyboard_restoration(
      session,
      object([
        ("caseId", get(item, "id")),
        ("surface", value("code")),
        ("owningTestid", value("code-assistance-technical-details")),
        (
          "screenshotName",
          if equal(get(item, "id"), value("not-installed")) {
            value("desk-capability-keyboard-code-not-installed")
          } else {
            value("")
          },
        ),
      ]),
    )

    ignore(
      wait(() => {
        call(session, "send", [
          value("Page.navigate"),
          object([
            (
              "url",
              add(
                value(
                  text(base_url) +
                  "/?locale=en-US&activity=requests&workspace=book-research-alpha&",
                ),
                value(
                  "capability_case=" +
                  text(invoke(global("encodeURIComponent"), [get(item, "id")])),
                ),
              ),
            ),
          ]),
        ])
      }),
    )
    ignore(
      wait_for(
        session,
        probe(93, [get(item, "id")]),
        value(text(get(item, "id")) + " Requests capability"),
        missing,
      ),
    )
    let requests = capability_panel_evidence(
      session,
      value("[data-testid=\"requests-capability\"]"),
      value(":scope"),
    )

    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  and_then(
                    and_then(
                      and_then(
                        and_then(requests, () => {
                          value(equal(get(requests, "state"), get(item, "id")))
                        }),
                        () => {
                          value(
                            equal(
                              get(requests, "title"),
                              get(item, "requestsTitle"),
                            ),
                          )
                        },
                      ),
                      () => {
                        value(
                          equal(
                            get(requests, "detail"),
                            get(item, "requestsDetail"),
                          ),
                        )
                      },
                    ),
                    () => {
                      value(
                        equal(
                          get(requests, "action"),
                          get(item, "requestsAction"),
                        ),
                      )
                    },
                  ),
                  () => get(requests, "titleVisible"),
                ),
                () => get(requests, "detailVisible"),
              ),
              () => {
                alternative(
                  value(equal(get(item, "requestsAction"), value(""))),
                  () => get(requests, "actionVisible"),
                )
              },
            ),
            () => value(!truth(get(requests, "detailsOpen"))),
          ),
          () => {
            value(
              !truth(
                call(get(requests, "ordinaryText"), "includes", [
                  value("command057-"),
                ]),
              ),
            )
          },
        ),
        value(
          text(get(item, "id")) +
          " Requests presentation is not honest: " +
          text(call(global("JSON"), "stringify", [requests])),
        ),
      ),
    )
    ignore(
      call(screenshots, "push", [
        capture_desk_screenshot(
          session,
          value("desk-capability-requests-" + text(get(item, "id"))),
          value(1440.0),
          value(900.0),
        ),
      ]),
    )
    let requests_keyboard = if truth(get(item, "unavailable")) {
      null_value
    } else {
      prove_owned_disclosure_keyboard_restoration(
        session,
        object([
          ("caseId", get(item, "id")),
          ("surface", value("requests")),
          ("owningTestid", value("requests-capability")),
          (
            "screenshotName",
            if equal(get(item, "id"), value("misconfigured")) {
              value("desk-capability-keyboard-requests-misconfigured")
            } else {
              value("")
            },
          ),
        ]),
      )
    }

    ignore(
      wait(() => {
        call(session, "send", [
          value("Page.navigate"),
          object([
            (
              "url",
              add(
                value(
                  text(base_url) +
                  "/?locale=en-US&activity=flow&workspace=book-research-alpha&",
                ),
                value(
                  "capability_case=" +
                  text(invoke(global("encodeURIComponent"), [get(item, "id")])),
                ),
              ),
            ),
          ]),
        ])
      }),
    )
    ignore(
      wait_for(
        session,
        probe(94, [get(item, "flowState")]),
        value(text(get(item, "id")) + " Flow capability"),
        missing,
      ),
    )
    let flow = capability_panel_evidence(
      session,
      value("[data-testid=\"moonflow-runs-state-panel\"]"),
      value(":scope"),
    )

    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  and_then(flow, () => {
                    value(equal(get(flow, "state"), get(item, "flowState")))
                  }),
                  () => get(flow, "titleVisible"),
                ),
                () => get(flow, "detailVisible"),
              ),
              () => value(!truth(get(flow, "detailsOpen"))),
            ),
            () => {
              value(
                !truth(
                  call(get(flow, "ordinaryText"), "includes", [
                    value("command057-"),
                  ]),
                ),
              )
            },
          ),
          () => {
            if truth(get(item, "flowAvailable")) {
              and_then(
                and_then(
                  value(equal(get(flow, "action"), value("Start governed run"))),
                  () => get(flow, "actionVisible"),
                ),
                () => value(!truth(get(flow, "detailsPresent"))),
              )
            } else {
              and_then(
                and_then(
                  and_then(
                    value(
                      equal(
                        get(flow, "title"),
                        value("Executable work isn’t available"),
                      ),
                    ),
                    () => value(equal(get(flow, "action"), value(""))),
                  ),
                  () => get(flow, "detailsPresent"),
                ),
                () => {
                  call(get(flow, "technicalText"), "includes", [
                    value(
                      "command057-flow-" + text(get(item, "id")) + "-private",
                    ),
                  ])
                },
              )
            }
          },
        ),
        value(
          text(get(item, "id")) +
          " Flow presentation is not honest: " +
          text(call(global("JSON"), "stringify", [flow])),
        ),
      ),
    )
    if truth(get(item, "flowAvailable")) ||
      equal(get(item, "id"), value("installed-stopped")) {
      ignore(
        call(screenshots, "push", [
          capture_desk_screenshot(
            session,
            value("desk-capability-flow-" + text(get(item, "id"))),
            value(1440.0),
            value(900.0),
          ),
        ]),
      )
    }
    let flow_keyboard = if truth(get(item, "flowAvailable")) {
      null_value
    } else {
      prove_owned_disclosure_keyboard_restoration(
        session,
        object([
          ("caseId", get(item, "id")),
          ("surface", value("flow")),
          ("owningTestid", value("moonflow-runs-state-panel")),
          (
            "screenshotName",
            if equal(get(item, "id"), value("installed-stopped")) {
              value("desk-capability-keyboard-flow-installed-stopped")
            } else {
              value("")
            },
          ),
        ]),
      )
    }

    let transport_problems = call(get(session, "pageProblems"), "map", [
      value((problem : V) => merge([problem])),
    ])

    if truth(get(item, "unavailable")) {
      ignore(
        assert_(
          and_then(
            value(
              number(get(transport_problems, "length")) >= number(value(2.0)),
            ),
            () => {
              call(transport_problems, "every", [
                value((problem : V) => {
                  and_then(
                    and_then(
                      value(equal(get(problem, "kind"), value("log.error"))),
                      () => {
                        call(get(problem, "text"), "includes", [value("503")])
                      },
                    ),
                    () => {
                      alternative(
                        call(get(problem, "url"), "endsWith", [
                          value("/api/moonclaw/daemon"),
                        ]),
                        () => {
                          call(get(problem, "url"), "endsWith", [
                            value("/api/town/daemon/status"),
                          ])
                        },
                      )
                    },
                  )
                }),
              ])
            },
          ),
          add(
            value("Unavailable capability emitted unexpected browser errors: "),
            value(text(call(global("JSON"), "stringify", [transport_problems]))),
          ),
        ),
      )
      ignore(call(session, "clearPageProblems", []))
    } else {
      ignore(
        call(session, "assertNoPageProblems", [
          value("rendered capability " + text(get(item, "id"))),
        ]),
      )
    }
    return object([
      ("id", get(item, "id")),
      (
        "structuredFacts",
        object([
          ("supported", get(item, "supported")),
          ("installed", get(item, "installed")),
          ("configured", get(item, "configured")),
          ("running", get(item, "running")),
          ("unavailable", value(equal(get(item, "unavailable"), value(true)))),
          ("flowAvailable", get(item, "flowAvailable")),
        ]),
      ),
      ("code", code),
      ("requests", requests),
      ("flow", flow),
      (
        "keyboardFocus",
        object([
          ("code", code_keyboard),
          ("requests", requests_keyboard),
          ("flow", flow_keyboard),
        ]),
      ),
      ("screenshots", screenshots),
      ("substitutions", get(substitution, "records")),
      ("transportProblems", transport_problems),
    ])
  }
  missing
}
