///|
async fn run_capability_scale_evidence() -> V {
  let session = connect(cdp_port)

  let modes = list([
    object([
      ("id", value("browser-zoom-200")),
      ("width", value(720.0)),
      ("height", value(450.0)),
      ("textFactor", null_value),
    ]),
    object([
      ("id", value("text-only-200-desktop")),
      ("width", value(1440.0)),
      ("height", value(900.0)),
      ("textFactor", value(2.0)),
    ]),
    object([
      ("id", value("text-only-200-narrow")),
      ("width", value(320.0)),
      ("height", value(700.0)),
      ("textFactor", value(2.0)),
    ]),
  ])

  let cases = list([])

  let screenshots = list([])

  let _ : Unit = {
    defer ignore(call(session, "close", []))
    ignore(wait(() => call(session, "send", [value("Page.enable")])))
    ignore(enable_page_problem_capture(session))
    ignore(set_english_locale(session))
    for item in entries(capability_rendered_cases) {
      let substitution = install_capability_response_substitution(session, item)

      let mut first_navigation = value(true)

      let _ : Unit = {
        defer @async.protect_from_cancel(() => {
          ignore(wait(() => call(substitution, "close", [])))
        })
        for mode in entries(modes) {
          ignore(
            set_viewport(
              session,
              get(mode, "width"),
              get(mode, "height"),
              missing,
              missing,
            ),
          )
          for
            surface in entries(
              list([value("code"), value("requests"), value("flow")]),
            ) {
            let setup = and_then(value(equal(surface, value("code"))), () => {
              value(!equal(get(item, "id"), value("detected-running")))
            })

            let activity = if equal(surface, value("code")) {
              if truth(setup) {
                value("code")
              } else {
                value("home")
              }
            } else {
              surface
            }

            let panel_selector = if equal(surface, value("code")) {
              if truth(setup) {
                value("[data-testid=\"mooncode-runtime-setup\"]")
              } else {
                value("[data-testid=\"moongate-summary\"]")
              }
            } else if equal(surface, value("requests")) {
              value("[data-testid=\"requests-capability\"]")
            } else {
              value("[data-testid=\"moonflow-runs-state-panel\"]")
            }

            let expected_state = if equal(surface, value("flow")) {
              get(item, "flowState")
            } else {
              get(item, "id")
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
                          "/?locale=en-US&activity=" +
                          text(activity) +
                          "&workspace=book-research-alpha&",
                        ),
                        value(
                          "capability_case=" +
                          text(
                            invoke(global("encodeURIComponent"), [
                              get(item, "id"),
                            ]),
                          ),
                        ),
                      ),
                    ),
                  ]),
                ])
              }),
            )
            if truth(first_navigation) {
              ignore(wait(() => call(substitution, "waitForFirstSettle", [])))
              first_navigation = value(false)
            }
            ignore(
              wait_for(
                session,
                probe(96, [panel_selector, expected_state]),
                value(
                  text(get(mode, "id")) +
                  " " +
                  text(surface) +
                  " " +
                  text(get(item, "id")),
                ),
                missing,
              ),
            )
            ignore(wait(() => sleep(value(150.0))))
            ignore(
              wait_for(
                session,
                probe(96, [panel_selector, expected_state]),
                value(
                  text(get(mode, "id")) +
                  " " +
                  text(surface) +
                  " " +
                  text(get(item, "id")) +
                  " settled",
                ),
                missing,
              ),
            )
            let start = wait(() => call(session, "evaluate", [probe(97, [])]))

            ignore(
              assert_(
                value(
                  number(call(global("Math"), "abs", [get(start, "scrollY")])) <=
                  number(value(0.5)),
                ),
                value(
                  text(get(mode, "id")) +
                  " " +
                  text(surface) +
                  " " +
                  text(get(item, "id")) +
                  " must naturally start at scrollY zero",
                ),
              ),
            )
            let mut scaled = null_value

            if truth(get(mode, "textFactor")) {
              ignore(wait(() => sleep(value(250.0))))
              ignore(wait_two_animation_frames(session))
              scaled = set_text_only_scale(session, get(mode, "textFactor"))
            }
            let _ : Unit = {
              defer @async.protect_from_cancel(() => {
                if truth(get(mode, "textFactor")) {
                  let restored = restore_text_only_scale(session)

                  let after_restore = text_only_scale_coverage(session)

                  ignore(
                    assert_(
                      and_then(
                        and_then(
                          and_then(
                            value(
                              number(get(restored, "restored")) >
                              number(value(0.0)),
                            ),
                            () => {
                              value(
                                equal(get(restored, "remaining"), value(0.0)),
                              )
                            },
                          ),
                          () => value(!truth(get(after_restore, "active"))),
                        ),
                        () => {
                          value(
                            equal(get(after_restore, "markedCount"), value(0.0)),
                          )
                        },
                      ),
                      add(
                        value(
                          text(get(mode, "id")) +
                          " " +
                          text(surface) +
                          " " +
                          text(get(item, "id")) +
                          " did not fully restore ",
                        ),
                        value(
                          "text scaling: " +
                          text(
                            call(global("JSON"), "stringify", [
                              object([
                                ("restored", restored),
                                ("initial", get(scaled, "elementCount")),
                                ("afterRestore", after_restore),
                              ]),
                            ]),
                          ),
                        ),
                      ),
                    ),
                  )
                  ignore(
                    put(scaled, "restoredCount", get(restored, "restored")),
                  )
                  ignore(put(scaled, "afterRestore", after_restore))
                }
              })
              if truth(get(mode, "textFactor")) {
                ignore(
                  put(scaled, "coverage", text_only_scale_coverage(session)),
                )
                ignore(
                  assert_(
                    and_then(get(get(scaled, "coverage"), "active"), () => {
                      value(
                        equal(
                          get(get(scaled, "coverage"), "unmarkedCount"),
                          value(0.0),
                        ),
                      )
                    }),
                    add(
                      value(
                        text(get(mode, "id")) +
                        " " +
                        text(surface) +
                        " " +
                        text(get(item, "id")) +
                        " has incomplete text-scale ",
                      ),
                      value(
                        "coverage: " +
                        text(
                          call(global("JSON"), "stringify", [
                            get(scaled, "coverage"),
                          ]),
                        ),
                      ),
                    ),
                  ),
                )
              }
              let geometry = capability_responsive_geometry(
                session,
                item,
                surface,
                object([
                  ("width", get(mode, "width")),
                  ("height", get(mode, "height")),
                ]),
                value(!equal(get(mode, "textFactor"), null_value)),
              )

              for
                entry_7 in entries(
                  call(global("Object"), "entries", [
                    object([
                      ("atDocumentStart", get(geometry, "atDocumentStart")),
                      (
                        "noHorizontalOverflow",
                        get(geometry, "noHorizontalOverflow"),
                      ),
                      ("panelVisible", get(geometry, "panelVisible")),
                      (
                        "panelInsideContract",
                        get(geometry, "panelInsideContract"),
                      ),
                      ("panelNotClipped", get(geometry, "panelNotClipped")),
                      (
                        "titleVisible",
                        and_then(get(get(geometry, "title"), "visible"), () => {
                          get(get(geometry, "title"), "inside")
                        }),
                      ),
                      (
                        "detailVisible",
                        and_then(get(get(geometry, "detail"), "visible"), () => {
                          get(get(geometry, "detail"), "inside")
                        }),
                      ),
                      (
                        "disclosureContract",
                        get(geometry, "disclosureContract"),
                      ),
                      (
                        "actionReachable",
                        get(geometry, "actionVisibleWhenApplicable"),
                      ),
                      ("correctNavigation", get(geometry, "correctNavigation")),
                      ("noRootOverlap", get(geometry, "noRootOverlap")),
                      ("noContentOverlap", get(geometry, "noContentOverlap")),
                      ("primaryWorkUsable", get(geometry, "primaryWorkUsable")),
                    ]),
                  ]),
                ) {
                let destructured_8 = entry_7
                let key = get(destructured_8, "0")
                let value_ = get(destructured_8, "1")
                ignore(
                  assert_(
                    value_,
                    value(
                      text(get(mode, "id")) +
                      " " +
                      text(surface) +
                      " " +
                      text(get(item, "id")) +
                      " failed " +
                      text(key) +
                      ": " +
                      text(call(global("JSON"), "stringify", [geometry])),
                    ),
                  ),
                )
              }
              if truth(get(mode, "textFactor")) {
                ignore(
                  put(
                    scaled,
                    "geometryCoverage",
                    text_only_scale_coverage(session),
                  ),
                )
                ignore(
                  assert_(
                    and_then(get(get(scaled, "geometryCoverage"), "active"), () => {
                      value(
                        equal(
                          get(get(scaled, "geometryCoverage"), "unmarkedCount"),
                          value(0.0),
                        ),
                      )
                    }),
                    add(
                      value(
                        text(get(mode, "id")) +
                        " " +
                        text(surface) +
                        " " +
                        text(get(item, "id")) +
                        " replaced scaled nodes ",
                      ),
                      value(
                        "during geometry: " +
                        text(
                          call(global("JSON"), "stringify", [
                            get(scaled, "geometryCoverage"),
                          ]),
                        ),
                      ),
                    ),
                  ),
                )
              }
              ignore(
                call(cases, "push", [
                  object([
                    ("mode", get(mode, "id")),
                    (
                      "viewpoint",
                      value(
                        text(get(mode, "width")) +
                        "x" +
                        text(get(mode, "height")),
                      ),
                    ),
                    ("evidenceCase", get(item, "id")),
                    ("surface", surface),
                    ("state", expected_state),
                    ("scaled", scaled),
                    ("geometry", geometry),
                  ]),
                ]),
              )
              if (
                  (
                    (
                      equal(get(item, "id"), value("not-installed")) &&
                      equal(surface, value("code"))
                    ) ||
                    (
                      equal(get(item, "id"), value("misconfigured")) &&
                      equal(surface, value("requests"))
                    )
                  ) ||
                  (
                    equal(get(item, "id"), value("detected-running")) &&
                    equal(surface, value("flow"))
                  )
                ) ||
                (
                  equal(get(item, "id"), value("installed-stopped")) &&
                  equal(surface, value("flow"))
                ) {
                ignore(
                  call(screenshots, "push", [
                    capture_desk_screenshot(
                      session,
                      value(
                        "desk-capability-scale-" +
                        text(get(mode, "id")) +
                        "-" +
                        text(surface) +
                        "-" +
                        text(get(item, "id")),
                      ),
                      get(mode, "width"),
                      get(mode, "height"),
                    ),
                  ]),
                )
              }
              if truth(get(mode, "textFactor")) {
                ignore(
                  put(
                    scaled,
                    "captureCoverage",
                    text_only_scale_coverage(session),
                  ),
                )
                ignore(
                  assert_(
                    and_then(get(get(scaled, "captureCoverage"), "active"), () => {
                      value(
                        equal(
                          get(get(scaled, "captureCoverage"), "unmarkedCount"),
                          value(0.0),
                        ),
                      )
                    }),
                    add(
                      value(
                        text(get(mode, "id")) +
                        " " +
                        text(surface) +
                        " " +
                        text(get(item, "id")) +
                        " replaced scaled nodes ",
                      ),
                      value(
                        "during capture: " +
                        text(
                          call(global("JSON"), "stringify", [
                            get(scaled, "captureCoverage"),
                          ]),
                        ),
                      ),
                    ),
                  ),
                )
              }
            }
          }
        }
        let transport_problems = call(get(session, "pageProblems"), "map", [
          value((problem : V) => merge([problem])),
        ])

        if truth(get(item, "unavailable")) {
          ignore(
            assert_(
              and_then(
                value(
                  number(get(transport_problems, "length")) >=
                  number(value(2.0)),
                ),
                () => {
                  call(transport_problems, "every", [
                    value((problem : V) => {
                      and_then(
                        and_then(
                          value(equal(get(problem, "kind"), value("log.error"))),
                          () => {
                            call(get(problem, "text"), "includes", [
                              value("503"),
                            ])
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
                value(
                  "Capability scale unavailable case emitted unexpected errors: ",
                ),
                value(
                  text(call(global("JSON"), "stringify", [transport_problems])),
                ),
              ),
            ),
          )
        } else {
          ignore(
            call(session, "assertNoPageProblems", [
              value("capability scale " + text(get(item, "id"))),
            ]),
          )
        }
        ignore(call(session, "clearPageProblems", []))
      }
    }
    let counts = object([
      ("total", get(cases, "length")),
      (
        "browserZoom",
        get(
          call(cases, "filter", [
            value((item : V) => {
              value(equal(get(item, "mode"), value("browser-zoom-200")))
            }),
          ]),
          "length",
        ),
      ),
      (
        "textOnly",
        get(
          call(cases, "filter", [
            value((item : V) => {
              call(get(item, "mode"), "startsWith", [value("text-only")])
            }),
          ]),
          "length",
        ),
      ),
      (
        "evidenceCases",
        get(
          construct(global("Set"), [
            call(cases, "map", [value((item : V) => get(item, "evidenceCase"))]),
          ]),
          "size",
        ),
      ),
      (
        "surfaces",
        call(global("Object"), "fromEntries", [
          call(list([value("code"), value("requests"), value("flow")]), "map", [
            value((surface : V) => {
              list([
                surface,
                get(
                  call(cases, "filter", [
                    value((item : V) => {
                      value(equal(get(item, "surface"), surface))
                    }),
                  ]),
                  "length",
                ),
              ])
            }),
          ]),
        ]),
      ),
      (
        "viewpoints",
        call(global("Object"), "fromEntries", [
          call(modes, "map", [
            value((mode : V) => {
              list([
                get(mode, "id"),
                get(
                  call(cases, "filter", [
                    value((item : V) => {
                      value(equal(get(item, "mode"), get(mode, "id")))
                    }),
                  ]),
                  "length",
                ),
              ])
            }),
          ]),
        ]),
      ),
    ])

    let unique_keys = construct(global("Set"), [
      call(cases, "map", [
        value((item : V) => {
          value(
            text(get(item, "mode")) +
            ":" +
            text(get(item, "surface")) +
            ":" +
            text(get(item, "evidenceCase")) +
            ":" +
            text(get(item, "state")),
          )
        }),
      ]),
    ])

    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  and_then(
                    and_then(value(equal(get(counts, "total"), value(54.0))), () => {
                      value(equal(get(counts, "browserZoom"), value(18.0)))
                    }),
                    () => value(equal(get(counts, "textOnly"), value(36.0))),
                  ),
                  () => value(equal(get(counts, "evidenceCases"), value(6.0))),
                ),
                () => {
                  call(
                    call(global("Object"), "values", [get(counts, "surfaces")]),
                    "every",
                    [value((value_ : V) => value(equal(value_, value(18.0))))],
                  )
                },
              ),
              () => {
                call(
                  call(global("Object"), "values", [get(counts, "viewpoints")]),
                  "every",
                  [value((value_ : V) => value(equal(value_, value(18.0))))],
                )
              },
            ),
            () => value(equal(get(unique_keys, "size"), value(54.0))),
          ),
          () => value(equal(get(screenshots, "length"), value(12.0))),
        ),
        value(
          "capability scale matrix count mismatch: " +
          text(call(global("JSON"), "stringify", [counts])),
        ),
      ),
    )
    let proof = object([
      ("kind", value("moondesk-capability-scale-proof.v1")),
      ("version", value(1.0)),
      ("scaleFactor", value(2.0)),
      ("counts", counts),
      ("uniqueCaseCount", get(unique_keys, "size")),
      ("screenshotCount", get(screenshots, "length")),
      ("screenshots", screenshots),
      ("cases", cases),
    ])

    let proof_path = call(path, "join", [
      fixture_root,
      value("desk-capability-scale-proof.json"),
    ])

    ignore(
      call(fs, "writeFileSync", [
        proof_path,
        value(
          text(
            call(global("JSON"), "stringify", [proof, null_value, value(2.0)]),
          ) +
          "\n",
        ),
      ]),
    )
    ignore(
      call(global("console"), "log", [
        value("Capability scale proof: " + text(proof_path)),
      ]),
    )
    return proof
  }
  missing
}

///|
async fn run_capability_responsive_evidence() -> V {
  let session = connect(cdp_port)

  let _ : Unit = {
    defer ignore(call(session, "close", []))
    ignore(wait(() => call(session, "send", [value("Page.enable")])))
    ignore(enable_page_problem_capture(session))
    ignore(set_english_locale(session))
    let viewports = list([
      object([("width", value(1440.0)), ("height", value(900.0))]),
      object([("width", value(1024.0)), ("height", value(768.0))]),
      object([("width", value(390.0)), ("height", value(844.0))]),
      object([("width", value(320.0)), ("height", value(700.0))]),
    ])

    let cases = list([])

    let substitution_counts = list([])

    for item in entries(capability_rendered_cases) {
      let substitution = install_capability_response_substitution(session, item)

      let mut first_navigation = value(true)

      let _ : Unit = {
        defer @async.protect_from_cancel(() => {
          ignore(wait(() => call(substitution, "close", [])))
        })
        for viewport in entries(viewports) {
          ignore(
            set_viewport(
              session,
              get(viewport, "width"),
              get(viewport, "height"),
              missing,
              missing,
            ),
          )
          for
            surface in entries(
              list([value("code"), value("requests"), value("flow")]),
            ) {
            let code_uses_runtime_setup = and_then(
              value(equal(surface, value("code"))),
              () => value(!equal(get(item, "id"), value("detected-running"))),
            )

            let activity = if equal(surface, value("code")) {
              if truth(code_uses_runtime_setup) {
                value("code")
              } else {
                value("home")
              }
            } else {
              surface
            }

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

            let expected_state = if equal(surface, value("flow")) {
              get(item, "flowState")
            } else {
              get(item, "id")
            }

            ignore(
              wait(() => {
                call(session, "send", [
                  value("Page.navigate"),
                  object([
                    (
                      "url",
                      add(
                        add(
                          value(
                            text(base_url) +
                            "/?locale=en-US&activity=" +
                            text(activity) +
                            "&",
                          ),
                          value("workspace=book-research-alpha&"),
                        ),
                        value(
                          "capability_case=" +
                          text(
                            invoke(global("encodeURIComponent"), [
                              get(item, "id"),
                            ]),
                          ),
                        ),
                      ),
                    ),
                  ]),
                ])
              }),
            )
            if truth(first_navigation) {
              ignore(wait(() => call(substitution, "waitForFirstSettle", [])))
              first_navigation = value(false)
            }
            ignore(
              wait_for(
                session,
                probe(96, [panel_selector, expected_state]),
                value(
                  text(surface) +
                  " " +
                  text(get(item, "id")) +
                  " responsive capability panel",
                ),
                missing,
              ),
            )
            let geometry = capability_responsive_geometry(
              session, item, surface, viewport, missing,
            )

            for
              entry_9 in entries(
                call(global("Object"), "entries", [
                  object([
                    ("atDocumentStart", get(geometry, "atDocumentStart")),
                    (
                      "noHorizontalOverflow",
                      get(geometry, "noHorizontalOverflow"),
                    ),
                    ("panelVisible", get(geometry, "panelVisible")),
                    (
                      "panelInsideContract",
                      get(geometry, "panelInsideContract"),
                    ),
                    ("panelNotClipped", get(geometry, "panelNotClipped")),
                    ("disclosureContract", get(geometry, "disclosureContract")),
                    (
                      "actionVisibleWhenApplicable",
                      get(geometry, "actionVisibleWhenApplicable"),
                    ),
                    ("correctNavigation", get(geometry, "correctNavigation")),
                    ("noRootOverlap", get(geometry, "noRootOverlap")),
                    ("primaryWorkUsable", get(geometry, "primaryWorkUsable")),
                    ("titleVisible", get(get(geometry, "title"), "visible")),
                    ("detailVisible", get(get(geometry, "detail"), "visible")),
                  ]),
                ]),
              ) {
              let destructured_10 = entry_9
              let key = get(destructured_10, "0")
              let value_ = get(destructured_10, "1")
              ignore(
                assert_(
                  value_,
                  add(
                    value(
                      text(surface) +
                      "/" +
                      text(get(item, "id")) +
                      "/" +
                      text(get(viewport, "width")) +
                      "x" +
                      text(get(viewport, "height")) +
                      ": ",
                    ),
                    value(
                      text(key) +
                      ": " +
                      text(call(global("JSON"), "stringify", [geometry])),
                    ),
                  ),
                ),
              )
            }
            ignore(
              assert_(
                value(
                  equal(get(geometry, "state"), get(geometry, "expectedState")),
                ),
                value(
                  text(surface) +
                  "/" +
                  text(get(item, "id")) +
                  ": state mismatch",
                ),
              ),
            )
            let capture = alternative(
              alternative(
                alternative(
                  and_then(value(equal(surface, value("code"))), () => {
                    value(equal(get(item, "id"), value("not-installed")))
                  }),
                  () => {
                    and_then(value(equal(surface, value("requests"))), () => {
                      value(equal(get(item, "id"), value("misconfigured")))
                    })
                  },
                ),
                () => {
                  and_then(value(equal(surface, value("flow"))), () => {
                    get(item, "flowAvailable")
                  })
                },
              ),
              () => {
                and_then(value(equal(surface, value("flow"))), () => {
                  value(equal(get(item, "id"), value("installed-stopped")))
                })
              },
            )

            ignore(
              put(
                geometry,
                "screenshot",
                if truth(capture) {
                  capture_desk_screenshot(
                    session,
                    add(
                      value(
                        "desk-capability-responsive-" +
                        text(surface) +
                        "-" +
                        text(get(item, "id")) +
                        "-",
                      ),
                      value(
                        text(get(viewport, "width")) +
                        "x" +
                        text(get(viewport, "height")),
                      ),
                    ),
                    get(viewport, "width"),
                    get(viewport, "height"),
                  )
                } else {
                  value("")
                },
              ),
            )
            ignore(call(cases, "push", [geometry]))
          }
        }
        let transport_problems = call(get(session, "pageProblems"), "map", [
          value((problem : V) => merge([problem])),
        ])

        if truth(get(item, "unavailable")) {
          ignore(
            assert_(
              and_then(
                value(
                  number(get(transport_problems, "length")) >=
                  number(value(2.0)),
                ),
                () => {
                  call(transport_problems, "every", [
                    value((problem : V) => {
                      and_then(
                        and_then(
                          value(equal(get(problem, "kind"), value("log.error"))),
                          () => {
                            call(get(problem, "text"), "includes", [
                              value("503"),
                            ])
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
                value(
                  "Responsive unavailable case emitted unexpected browser errors: ",
                ),
                value(
                  text(call(global("JSON"), "stringify", [transport_problems])),
                ),
              ),
            ),
          )
        } else {
          ignore(
            call(session, "assertNoPageProblems", [
              value("responsive capability " + text(get(item, "id"))),
            ]),
          )
        }
        ignore(call(session, "clearPageProblems", []))
        ignore(
          call(substitution_counts, "push", [
            object([
              ("caseId", get(item, "id")),
              ("recordCount", get(get(substitution, "records"), "length")),
            ]),
          ]),
        )
      }
    }
    let case_keys = construct(global("Set"), [
      call(cases, "map", [
        value((item : V) => {
          add(
            value(
              text(get(item, "surface")) +
              ":" +
              text(get(item, "caseId")) +
              ":" +
              text(get(item, "state")) +
              ":",
            ),
            value(
              text(get(get(item, "viewport"), "width")) +
              "x" +
              text(get(get(item, "viewport"), "height")),
            ),
          )
        }),
      ]),
    ])

    let screenshot_count = get(
      call(cases, "filter", [
        value((item : V) => value(!equal(get(item, "screenshot"), value("")))),
      ]),
      "length",
    )

    ignore(
      assert_(
        value(equal(get(cases, "length"), value(72.0))),
        value("Responsive proof has " + text(get(cases, "length")) + " cases"),
      ),
    )
    ignore(
      assert_(
        value(equal(get(case_keys, "size"), value(72.0))),
        value(
          "Responsive proof has " +
          text(get(case_keys, "size")) +
          " unique cases",
        ),
      ),
    )
    ignore(
      assert_(
        value(equal(screenshot_count, value(16.0))),
        value("Responsive proof has " + text(screenshot_count) + " screenshots"),
      ),
    )
    for viewport in entries(viewports) {
      let viewport_cases = call(cases, "filter", [
        value((item : V) => {
          and_then(
            value(
              equal(get(get(item, "viewport"), "width"), get(viewport, "width")),
            ),
            () => {
              value(
                equal(
                  get(get(item, "viewport"), "height"),
                  get(viewport, "height"),
                ),
              )
            },
          )
        }),
      ])

      ignore(
        assert_(
          value(equal(get(viewport_cases, "length"), value(18.0))),
          value(
            text(get(viewport, "width")) +
            "x" +
            text(get(viewport, "height")) +
            " has " +
            text(get(viewport_cases, "length")) +
            " cases",
          ),
        ),
      )
    }
    let proof_path = call(path, "join", [
      fixture_root,
      value("desk-capability-responsive-geometry-proof.json"),
    ])

    ignore(
      call(fs, "writeFileSync", [
        proof_path,
        add(
          call(global("JSON"), "stringify", [
            object([
              (
                "kind",
                value("moondesk-capability-responsive-geometry-proof.v1"),
              ),
              ("viewports", viewports),
              ("caseCount", get(cases, "length")),
              ("screenshotCount", screenshot_count),
              (
                "surfaceCaseCounts",
                object([
                  ("code", value(24.0)),
                  ("requests", value(24.0)),
                  ("flow", value(24.0)),
                ]),
              ),
              (
                "stateCaseCounts",
                object([
                  ("code", value(6.0)),
                  ("requests", value(6.0)),
                  ("flow", value(2.0)),
                ]),
              ),
              ("substitutionCounts", substitution_counts),
              ("cases", cases),
              (
                "reuses",
                list([
                  value("moondesk-rendered-capability-state-proof.v1"),
                  value("moondesk-capability-keyboard-focus-proof.v1"),
                ]),
              ),
            ]),
            null_value,
            value(2.0),
          ]),
          value("\n"),
        ),
      ]),
    )
    ignore(
      call(global("console"), "log", [
        value("Responsive capability geometry proof: " + text(proof_path)),
      ]),
    )
  }
  missing
}

///|
async fn run_capability_rendered_evidence() -> V {
  let session = connect(cdp_port)

  let _ : Unit = {
    defer ignore(call(session, "close", []))
    ignore(wait(() => call(session, "send", [value("Page.enable")])))
    ignore(enable_page_problem_capture(session))
    ignore(set_english_locale(session))
    ignore(set_viewport(session, value(1440.0), value(900.0), missing, missing))
    let cases = list([])

    for item in entries(capability_rendered_cases) {
      ignore(call(cases, "push", [run_capability_rendered_case(session, item)]))
    }
    let code_states = construct(global("Set"), [
      call(cases, "map", [value((item : V) => get(get(item, "code"), "state"))]),
    ])

    let requests_states = construct(global("Set"), [
      call(cases, "map", [
        value((item : V) => get(get(item, "requests"), "state")),
      ]),
    ])

    let flow_states = construct(global("Set"), [
      call(cases, "map", [value((item : V) => get(get(item, "flow"), "state"))]),
    ])

    ignore(
      assert_(
        value(equal(get(code_states, "size"), value(6.0))),
        value(
          "Capability proof has " +
          text(get(code_states, "size")) +
          " Code states",
        ),
      ),
    )
    ignore(
      assert_(
        value(equal(get(requests_states, "size"), value(6.0))),
        value(
          "Capability proof has " +
          text(get(requests_states, "size")) +
          " Requests states",
        ),
      ),
    )
    ignore(
      assert_(
        and_then(call(flow_states, "has", [value("legitimate-zero")]), () => {
          call(flow_states, "has", [value("capability-limited")])
        }),
        value(
          "Capability proof is missing a Flow boundary: " +
          text(
            call(global("JSON"), "stringify", [
              list(spread([as_array(flow_states)])),
            ]),
          ),
        ),
      ),
    )
    let keyboard_cases = call(cases, "flatMap", [
      value((item : V) => {
        call(
          call(global("Object"), "values", [get(item, "keyboardFocus")]),
          "filter",
          [value((value_ : V) => value(!equal(value_, null_value)))],
        )
      }),
    ])

    let code_keyboard_cases = call(keyboard_cases, "filter", [
      value((item : V) => value(equal(get(item, "surface"), value("code")))),
    ])

    let requests_keyboard_cases = call(keyboard_cases, "filter", [
      value((item : V) => value(equal(get(item, "surface"), value("requests")))),
    ])

    let flow_keyboard_cases = call(keyboard_cases, "filter", [
      value((item : V) => value(equal(get(item, "surface"), value("flow")))),
    ])

    ignore(
      assert_(
        and_then(
          and_then(
            and_then(value(equal(get(keyboard_cases, "length"), value(16.0))), () => {
              value(equal(get(code_keyboard_cases, "length"), value(6.0)))
            }),
            () => {
              value(equal(get(requests_keyboard_cases, "length"), value(5.0)))
            },
          ),
          () => value(equal(get(flow_keyboard_cases, "length"), value(5.0))),
        ),
        add(
          value("Capability keyboard proof has the wrong matrix: "),
          value(
            text(
              call(global("JSON"), "stringify", [
                object([
                  ("total", get(keyboard_cases, "length")),
                  ("code", get(code_keyboard_cases, "length")),
                  ("requests", get(requests_keyboard_cases, "length")),
                  ("flow", get(flow_keyboard_cases, "length")),
                ]),
              ]),
            ),
          ),
        ),
      ),
    )
    let proof_path = call(path, "join", [
      fixture_root,
      value("desk-rendered-capability-state-proof.json"),
    ])

    ignore(
      call(fs, "writeFileSync", [
        proof_path,
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("kind", value("moondesk-rendered-capability-state-proof.v1")),
                (
                  "viewport",
                  object([("width", value(1440.0)), ("height", value(900.0))]),
                ),
                ("caseCount", get(cases, "length")),
                ("codeStates", list(spread([as_array(code_states)]))),
                ("requestsStates", list(spread([as_array(requests_states)]))),
                ("flowStates", list(spread([as_array(flow_states)]))),
                ("cases", cases),
              ]),
              null_value,
              value(2.0),
            ]),
          ) +
          "\n",
        ),
      ]),
    )
    ignore(
      call(global("console"), "log", [
        value("Rendered capability-state proof: " + text(proof_path)),
      ]),
    )
    let keyboard_proof_path = call(path, "join", [
      fixture_root,
      value("desk-capability-keyboard-focus-proof.json"),
    ])

    ignore(
      call(fs, "writeFileSync", [
        keyboard_proof_path,
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("kind", value("moondesk-capability-keyboard-focus-proof.v1")),
                (
                  "viewport",
                  object([("width", value(1440.0)), ("height", value(900.0))]),
                ),
                ("naturalDocumentFocus", value(true)),
                ("programmaticFocusUsed", value(false)),
                (
                  "activationKeys",
                  list([
                    value("Tab"),
                    value("Space"),
                    value("Escape"),
                    value("Shift+Tab"),
                  ]),
                ),
                ("caseCount", get(keyboard_cases, "length")),
                ("codeCaseCount", get(code_keyboard_cases, "length")),
                ("requestsCaseCount", get(requests_keyboard_cases, "length")),
                ("flowCaseCount", get(flow_keyboard_cases, "length")),
                ("cases", keyboard_cases),
              ]),
              null_value,
              value(2.0),
            ]),
          ) +
          "\n",
        ),
      ]),
    )
    ignore(
      call(global("console"), "log", [
        value("Capability keyboard-focus proof: " + text(keyboard_proof_path)),
      ]),
    )
  }
  missing
}
