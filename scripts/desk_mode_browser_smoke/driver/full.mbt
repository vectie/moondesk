///|
async fn run() -> V {
  ignore(verify_desk_style_imports())
  let session = connect(cdp_port)

  let screenshots = list([])

  let _ : Unit = {
    defer ignore(call(session, "close", []))
    ignore(wait(() => call(session, "send", [value("Page.enable")])))
    ignore(set_english_locale(session))
    ignore(enable_page_problem_capture(session))
    ignore(set_viewport(session, value(1440.0), value(900.0), missing, missing))
    ignore(
      wait(() => {
        call(session, "send", [
          value("Page.navigate"),
          object([("url", value(text(base_url) + "/?locale=en-US"))]),
        ])
      }),
    )
    ignore(wait_for(session, probe(59, []), value("Desk mode"), missing))
    ignore(
      wait_for(
        session,
        probe(101, []),
        value("multiple MoonBook rows"),
        missing,
      ),
    )
    let workspace_rows = wait(() => call(session, "evaluate", [probe(102, [])]))

    let workspace_ids = call(workspace_rows, "map", [
      value((row : V) => get(row, "id")),
    ])

    ignore(
      assert_(
        call(workspace_ids, "includes", [value("book-research-alpha")]),
        value("Research Alpha MoonBook is not listed"),
      ),
    )
    ignore(
      assert_(
        call(workspace_ids, "includes", [value("book-research-beta")]),
        value("Research Beta MoonBook is not listed"),
      ),
    )
    ignore(
      assert_(
        call(workspace_ids, "includes", [value("book-research-gamma")]),
        value("Research Gamma MoonBook is not listed"),
      ),
    )
    ignore(
      assert_(
        call(workspace_ids, "includes", [value("book-research-recovered")]),
        value("Incomplete recovered MoonBook folder is not listed"),
      ),
    )
    ignore(
      assert_(
        call(workspace_rows, "some", [
          value((row : V) => {
            and_then(
              value(equal(get(row, "id"), value("book-research-alpha"))),
              () => {
                call(get(row, "text"), "includes", [value("Research Alpha")])
              },
            )
          }),
        ]),
        value("Research Alpha MoonBook row should show the manifest name"),
      ),
    )
    ignore(
      assert_(
        call(workspace_rows, "some", [
          value((row : V) => {
            and_then(
              value(equal(get(row, "id"), value("book-research-beta"))),
              () => call(get(row, "text"), "includes", [value("Research Beta")]),
            )
          }),
        ]),
        value("Research Beta MoonBook row should show the manifest name"),
      ),
    )
    ignore(
      assert_(
        call(workspace_rows, "some", [
          value((row : V) => {
            and_then(
              value(equal(get(row, "id"), value("book-research-gamma"))),
              () => {
                call(get(row, "text"), "includes", [value("Research Gamma")])
              },
            )
          }),
        ]),
        value("Research Gamma MoonBook row should show the manifest name"),
      ),
    )
    ignore(
      assert_(
        call(workspace_rows, "some", [
          value((row : V) => {
            and_then(
              and_then(
                and_then(
                  value(equal(get(row, "id"), value("book-research-recovered"))),
                  () => {
                    value(equal(get(row, "status"), value("needs-attention")))
                  },
                ),
                () => {
                  call(get(row, "text"), "includes", [
                    value("research-recovered"),
                  ])
                },
              ),
              () => call(get(row, "text"), "includes", [value("Needs setup")]),
            )
          }),
        ]),
        value(
          "Manifest-less MoonBook folder should remain visible with Needs setup status",
        ),
      ),
    )
    ignore(
      assert_(
        call(workspace_rows, "every", [
          value((row : V) => {
            and_then(
              and_then(call(get(row, "title"), "includes", [value("books/")]), () => {
                value(
                  !truth(call(get(row, "text"), "includes", [value("books/")])),
                )
              }),
              () => {
                value(
                  !truth(call(get(row, "title"), "includes", [fixture_root])),
                )
              },
            )
          }),
        ]),
        value(
          "Workspace rows should keep storage labels out of visible text: " +
          text(call(global("JSON"), "stringify", [workspace_rows])),
        ),
      ),
    )
    let many_book_keyboard_cases = verify_workspace_keyboard_matrix(
      session,
      object([
        ("cardinality", value("many")),
        ("expectedRowCount", value(4.0)),
        ("startWorkspaceId", value("book-research-alpha")),
        ("startWorkspaceName", value("Research Alpha")),
        ("targetWorkspaceId", value("book-research-beta")),
        ("targetWorkspaceName", value("Research Beta")),
      ]),
    )

    let many_book_keyboard_proof = write_workspace_keyboard_partial_proof(
      value("many"),
      many_book_keyboard_cases,
    )

    ignore(
      call(global("console"), "log", [
        value("Many-book keyboard proof: " + text(many_book_keyboard_proof)),
      ]),
    )
    ignore(
      navigate_workspace_keyboard_case(
        session,
        get(workspace_keyboard_viewports, text(value(0.0))),
        value("book-research-alpha"),
        value(4.0),
        value("Research Alpha"),
        value("restore populated Home after many-book keyboard matrix"),
      ),
    )
    let library_state = wait(() => call(session, "evaluate", [probe(103, [])]))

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
                        call(get(library_state, "primaryText"), "includes", [
                          value("My MoonBooks"),
                        ]),
                        () => {
                          call(get(library_state, "primaryText"), "includes", [
                            value("4 MoonBooks"),
                          ])
                        },
                      ),
                      () => {
                        value(
                          !truth(
                            call(
                              get(library_state, "primaryText"),
                              "includes",
                              [value("books/")],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      value(
                        !truth(
                          call(get(library_state, "visibleText"), "includes", [
                            value("MoonClaw"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    value(
                      !truth(
                        call(get(library_state, "visibleText"), "includes", [
                          fixture_root,
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  call(get(library_state, "diagnosticText"), "includes", [
                    call(path, "join", [fixture_root, value("books")]),
                  ])
                },
              ),
              () => value(!truth(get(library_state, "diagnosticsOpen"))),
            ),
            () => value(!truth(get(library_state, "addBookOpen"))),
          ),
          () => {
            value(
              !truth(
                call(get(library_state, "fileHeaderText"), "includes", [
                  value("Layer"),
                ]),
              ),
            )
          },
        ),
        value(
          "Desk should hide implementation details by default: " +
          text(call(global("JSON"), "stringify", [library_state])),
        ),
      ),
    )
    let code_assistance_state = wait(() => {
      call(session, "evaluate", [probe(104, [])])
    })

    let ordinary_internal_terms = list([
      value("MoonClaw"),
      value("MoonGate"),
      value("daemon"),
      value("AI boundary"),
    ])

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
                        value(
                          equal(
                            get(code_assistance_state, "state"),
                            value("temporarily-unavailable"),
                          ),
                        ),
                        () => {
                          call(
                            get(code_assistance_state, "publicText"),
                            "includes",
                            [value("Code assistance status is unavailable")],
                          )
                        },
                      ),
                      () => {
                        call(
                          get(code_assistance_state, "publicText"),
                          "includes",
                          [
                            value(
                              "Check again when status information is available.",
                            ),
                          ],
                        )
                      },
                    ),
                    () => {
                      call(ordinary_internal_terms, "every", [
                        value((term : V) => {
                          value(
                            !truth(
                              call(
                                get(code_assistance_state, "publicText"),
                                "includes",
                                [term],
                              ),
                            ),
                          )
                        }),
                      ])
                    },
                  ),
                  () => {
                    call(ordinary_internal_terms, "every", [
                      value((term : V) => {
                        value(
                          !truth(
                            call(
                              get(code_assistance_state, "cardVisibleText"),
                              "includes",
                              [term],
                            ),
                          ),
                        )
                      }),
                    ])
                  },
                ),
                () => {
                  call(
                    get(code_assistance_state, "technicalText"),
                    "includes",
                    [value("MoonClaw")],
                  )
                },
              ),
              () => {
                call(get(code_assistance_state, "technicalText"), "includes", [
                  value("Runningyes"),
                ])
              },
            ),
            () => {
              call(get(code_assistance_state, "technicalText"), "includes", [
                value("Model readynot reported"),
              ])
            },
          ),
          () => value(!truth(get(code_assistance_state, "technicalOpen"))),
        ),
        value(
          "Home Code assistance copy boundary mismatch: " +
          text(call(global("JSON"), "stringify", [code_assistance_state])),
        ),
      ),
    )
    let copy_proof_path = call(path, "join", [
      fixture_root,
      value("desk-first-use-copy-proof.json"),
    ])

    ignore(
      call(fs, "writeFileSync", [
        copy_proof_path,
        value(
          text(
            call(global("JSON"), "stringify", [
              merge([
                object([
                  ("kind", value("moondesk-first-use-copy-partial-proof.v1")),
                ]),
                object([("scope", value("home-code-assistance"))]),
                object([("ordinaryInternalTerms", ordinary_internal_terms)]),
                code_assistance_state,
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
        value("First-use copy proof: " + text(copy_proof_path)),
      ]),
    )
    let archive_picker_text = wait(() => {
      call(session, "evaluate", [probe(105, [])])
    })

    ignore(
      assert_(
        call(archive_picker_text, "includes", [value("Choose Archive")]),
        value(
          "Desk library should expose picked archive import: " +
          text(archive_picker_text),
        ),
      ),
    )
    let folder_picker_text = wait(() => {
      call(session, "evaluate", [probe(106, [])])
    })

    ignore(
      assert_(
        call(folder_picker_text, "includes", [value("Choose Folder")]),
        value(
          "Desk library should expose picked folder import: " +
          text(folder_picker_text),
        ),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(107, []),
        value("initial library action disabled states"),
        missing,
      ),
    )
    ignore(open_details_test_id(session, value("desk-add-moonbook")))
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-book-name"),
        value("Browser Created MoonBook"),
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-book-id"),
        value("browser-created-moonbook"),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(108, []),
        value("create MoonBook enabled with draft values"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("desk-create-book")))
    ignore(
      wait_for(
        session,
        probe(109, []),
        value("browser-created MoonBook row in dedicated library"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(110, []),
        value("MoonBook library count after browser create"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(111, [row_exists_expression(value("wiki/index.md"))]),
        value("browser-created MoonBook opens starter wiki"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(112, []),
        value("MoonBook create form cleared after success"),
        missing,
      ),
    )
    let created_book_root = call(path, "join", [
      fixture_root,
      value("books/browser-created-moonbook"),
    ])

    ignore(
      wait_for_file(
        call(path, "join", [created_book_root, value("book.json")]),
        value("browser-created book.json"),
        missing,
      ),
    )
    ignore(
      wait_for_file(
        call(path, "join", [created_book_root, value("wiki/index.md")]),
        value("browser-created starter wiki"),
        missing,
      ),
    )
    ignore(
      assert_(
        value(
          !truth(
            call(fs, "existsSync", [
              call(path, "join", [
                fixture_root,
                value("browser-created-moonbook"),
              ]),
            ]),
          ),
        ),
        value(
          "Browser-created MoonBook should not be written at the workspace root",
        ),
      ),
    )
    let import_source_root = call(path, "join", [
      call(path, "dirname", [fixture_root]),
      value(
        text(call(path, "basename", [fixture_root])) + "-sidebar-import-source",
      ),
    ])

    ignore(
      call(fs, "mkdirSync", [
        call(path, "join", [import_source_root, value("wiki")]),
        object([("recursive", value(true))]),
      ]),
    )
    ignore(
      call(fs, "mkdirSync", [
        call(path, "join", [import_source_root, value("raw")]),
        object([("recursive", value(true))]),
      ]),
    )
    ignore(
      call(fs, "mkdirSync", [
        call(path, "join", [import_source_root, value(".git")]),
        object([("recursive", value(true))]),
      ]),
    )
    ignore(
      call(fs, "writeFileSync", [
        call(path, "join", [import_source_root, value("book.json")]),
        value(
          "{\"id\":\"sidebar-imported-moonbook\",\"name\":\"Sidebar Imported MoonBook\"}\n",
        ),
      ]),
    )
    ignore(
      call(fs, "writeFileSync", [
        call(path, "join", [import_source_root, value("wiki/index.md")]),
        value("# Sidebar Imported MoonBook\n\nimported through Desk sidebar\n"),
      ]),
    )
    ignore(
      call(fs, "writeFileSync", [
        call(path, "join", [import_source_root, value("raw/evidence.txt")]),
        value("sidebar import evidence\n"),
      ]),
    )
    ignore(
      call(fs, "writeFileSync", [
        call(path, "join", [import_source_root, value(".git/config")]),
        value("skip me\n"),
      ]),
    )
    ignore(open_details_test_id(session, value("desk-add-moonbook")))
    ignore(open_details_test_id(session, value("desk-import-from-path")))
    ignore(
      set_input_by_test_id(
        session,
        value("desk-import-book-path"),
        import_source_root,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(113, []),
        value("Import MoonBook enabled with source path"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("desk-import-book")))
    ignore(
      wait_for(
        session,
        probe(114, []),
        value("sidebar-imported MoonBook row in dedicated library"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(115, []),
        value("MoonBook library count after browser import"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(116, [row_exists_expression(value("wiki/index.md"))]),
        value("sidebar import opens starter wiki and clears import path"),
        missing,
      ),
    )
    let imported_book_root = call(path, "join", [
      fixture_root,
      value("books/sidebar-imported-moonbook"),
    ])

    ignore(
      wait_for_file(
        call(path, "join", [imported_book_root, value("book.json")]),
        value("sidebar-imported book.json"),
        missing,
      ),
    )
    ignore(
      wait_for_file(
        call(path, "join", [imported_book_root, value("wiki/index.md")]),
        value("sidebar-imported starter wiki"),
        missing,
      ),
    )
    ignore(
      wait_for_file(
        call(path, "join", [imported_book_root, value("raw/evidence.txt")]),
        value("sidebar-imported raw evidence"),
        missing,
      ),
    )
    ignore(
      assert_(
        call(fs, "existsSync", [
          call(path, "join", [import_source_root, value("wiki/index.md")]),
        ]),
        value("Sidebar import source was moved instead of copied"),
      ),
    )
    ignore(
      assert_(
        value(
          !truth(
            call(fs, "existsSync", [
              call(path, "join", [imported_book_root, value(".git/config")]),
            ]),
          ),
        ),
        value("Sidebar import copied host VCS metadata"),
      ),
    )
    ignore(
      assert_(
        value(
          !truth(
            call(fs, "existsSync", [
              call(path, "join", [
                fixture_root,
                value("sidebar-imported-moonbook"),
              ]),
            ]),
          ),
        ),
        value(
          "Sidebar-imported MoonBook should not be written at the workspace root",
        ),
      ),
    )
    ignore(close_details_test_id(session, value("desk-add-moonbook")))
    let large_backgrounds = wait(() => {
      call(session, "evaluate", [probe(117, [])])
    })

    ignore(
      assert_(
        value(!truth(call(large_backgrounds, "some", [value(is_large_brown)]))),
        value(
          "Desk large surfaces should not use brown/chocolate fills: " +
          text(call(large_backgrounds, "join", [value(", ")])),
        ),
      ),
    )
    ignore(
      call(screenshots, "push", [
        capture_desk_viewport(
          session,
          value("desktop"),
          value(1440.0),
          value(900.0),
        ),
      ]),
    )
    ignore(
      call(screenshots, "push", [
        capture_desk_viewport(
          session,
          value("small-desktop"),
          value(1280.0),
          value(720.0),
        ),
      ]),
    )
    ignore(
      call(screenshots, "push", [
        capture_desk_viewport(
          session,
          value("tablet"),
          value(1024.0),
          value(768.0),
        ),
      ]),
    )
    ignore(set_viewport(session, value(1440.0), value(900.0), missing, missing))
    ignore(click_workspace(session, value("book-research-alpha")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki")),
        value("alpha root wiki row"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(value("raw")),
        value("alpha root raw row"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(value("book/site/generated")),
        value("alpha root generated-site virtual row"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(118, [row_exists_expression(value("book"))]),
        value(
          "alpha root hides raw book directory while exposing generated site",
        ),
        missing,
      ),
    )
    let root_rows = wait(() => {
      call(session, "evaluate", [visible_rows_expression()])
    })

    ignore(
      assert_(
        value(
          !truth(
            call(root_rows, "some", [
              value((item : V) => {
                alternative(call(item, "includes", [value(".git")]), () => {
                  call(item, "includes", [value(".DS_Store")])
                })
              }),
            ]),
          ),
        ),
        value("Hidden host noise is visible in Desk"),
      ),
    )
    ignore(
      assert_(
        call(fs, "existsSync", [
          call(path, "join", [
            fixture_root,
            value("books/research-alpha/book/moonbook-ui-state.json"),
          ]),
        ]),
        value(
          "Rabbita projection state was not placed under the fresh books root",
        ),
      ),
    )
    ignore(
      assert_(
        value(
          !truth(
            call(fs, "existsSync", [
              call(path, "join", [
                fixture_root,
                value(
                  ".moontown/books/research-alpha/book/moonbook-ui-state.json",
                ),
              ]),
            ]),
          ),
        ),
        value(
          "Browser smoke fixture should not create legacy .moontown book projections",
        ),
      ),
    )
    ignore(double_click_path(session, value("book/site/generated")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("book/site/generated/index.html")),
        value("generated-site index row"),
        missing,
      ),
    )
    ignore(mouse_down_path(session, value("book/site/generated/index.html")))
    ignore(
      wait_for(
        session,
        probe(119, []),
        value("generated-site inline preview title"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(120, []),
        value(
          "generated-site preview routes to MoonCode without leaving MoonDesk",
        ),
        missing,
      ),
    )
    ignore(click_test_id(session, value("desk-open-embedded-preview")))
    ignore(
      wait_for(
        session,
        probe(121, []),
        value("MoonCode browser workspace handoff"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(122, []),
        value("MoonCode browser disclosure"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(123, []),
        value("MoonCode browser non-empty workspace preview"),
        missing,
      ),
    )
    let moon_code_browser_source = wait(() => {
      call(session, "evaluate", [probe(124, [])])
    })

    ignore(
      assert_(
        call(moon_code_browser_source, "includes", [
          value("/api/workspaces/book-research-alpha/site/"),
        ]),
        value(
          "MoonCode browser preview is not bound to the selected generated site: " +
          text(moon_code_browser_source),
        ),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(125, []),
        value("MoonCode browser evidence preparation control"),
        missing,
      ),
    )
    ignore(
      click_test_id(
        session,
        value("mooncode-developer-browser-prepare-evidence"),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(126, []),
        value("MoonCode browser evidence host receipt persisted"),
        missing,
      ),
    )
    let durable_evidence_ref = wait(() => {
      call(session, "evaluate", [probe(127, [])])
    })

    ignore(
      assert_(
        and_then(
          call(durable_evidence_ref, "startsWith", [
            value("book/evidence/browser/"),
          ]),
          () => {
            call(fs, "existsSync", [
              call(path, "join", [
                fixture_root,
                value("books/research-alpha"),
                durable_evidence_ref,
              ]),
            ])
          },
        ),
        value(
          "Browser evidence receipt did not resolve to durable book evidence: " +
          text(durable_evidence_ref),
        ),
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(128, [])])))
    ignore(
      assert_(
        wait(() => call(session, "evaluate", [probe(129, [])])),
        value(
          "Evidence became persisted without host receipt and durable reference",
        ),
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(130, [])])))
    ignore(
      wait_for(
        session,
        probe(131, []),
        value("browser evidence persistence failure"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(132, [])])))
    ignore(
      wait_for(
        session,
        probe(126, []),
        value("browser evidence persisted receipt"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(133, [])])))
    ignore(
      wait_for(
        session,
        probe(134, []),
        value("browser evidence reset after host restart"),
        missing,
      ),
    )
    let comparison_seed = wait(() => {
      call(session, "evaluate", [
        probe(135, [call(value("b"), "repeat", [value(64.0)])]),
      ])
    })

    ignore(
      assert_(
        and_then(value(equal(get(comparison_seed, "status"), value(200.0))), () => {
          value(
            equal(get(get(comparison_seed, "body"), "revision"), value(1.0)),
          )
        }),
        value(
          "MoonCode durable comparison seed failed: " +
          text(call(global("JSON"), "stringify", [comparison_seed])),
        ),
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(136, [])])))
    ignore(
      wait_for(
        session,
        probe(137, []),
        value("MoonCode comparison lazy runtime readiness"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(138, []),
        value("MoonCode durable comparison restoration"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("mode-desk")))
    ignore(
      wait_for(
        session,
        probe(139, []),
        value("return to Desk after embedded preview evidence test"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("desk-root")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki")),
        value("generated-site smoke returned to root"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(140, []),
        value("default comfortable Desk density"),
        missing,
      ),
    )
    let comfortable_row_height = wait(() => {
      call(session, "evaluate", [probe(141, [])])
    })

    ignore(open_details_test_id(session, value("desk-view-options")))
    ignore(click_test_id(session, value("desk-density-compact")))
    ignore(
      wait_for(
        session,
        probe(142, []),
        value("compact Desk density class"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(143, []),
        value("compact Desk density active button"),
        missing,
      ),
    )
    let compact_row_height = wait(() => {
      call(session, "evaluate", [probe(141, [])])
    })

    ignore(
      assert_(
        and_then(
          and_then(value(number(compact_row_height) > number(value(0.0))), () => {
            value(number(comfortable_row_height) > number(value(0.0)))
          }),
          () => {
            value(number(compact_row_height) <= number(comfortable_row_height))
          },
        ),
        value(
          "Compact Desk density should not make rows taller: comfortable=" +
          text(comfortable_row_height) +
          ", compact=" +
          text(compact_row_height),
        ),
      ),
    )
    ignore(open_details_test_id(session, value("desk-view-options")))
    ignore(click_test_id(session, value("desk-density-comfortable")))
    ignore(
      wait_for(
        session,
        probe(140, []),
        value("comfortable Desk density restored"),
        missing,
      ),
    )
    ignore(close_details_test_id(session, value("desk-view-options")))
    ignore(
      key_down_file_list(
        session,
        value("a"),
        object([("ctrlKey", value(true))]),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(144, [value(text(get(root_rows, "length")) + " selected")]),
        value("keyboard select all row count"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(145, []),
        value("multi-selection aggregate details"),
        missing,
      ),
    )
    ignore(double_click_path(session, value("wiki")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/index.md")),
        value("wiki index row"),
        missing,
      ),
    )
    ignore(mouse_down_path(session, value("wiki/index.md")))
    ignore(
      wait_for(session, probe(146, []), value("markdown preview"), missing),
    )
    ignore(
      wait_for(
        session,
        probe(147, []),
        value("single selection reveal control"),
        missing,
      ),
    )
    let technical_details_state = wait(() => {
      call(session, "evaluate", [probe(148, [])])
    })

    ignore(
      assert_(
        and_then(
          and_then(
            and_then(value(!truth(get(technical_details_state, "open"))), () => {
              value(
                !truth(
                  call(
                    get(technical_details_state, "visibleText"),
                    "includes",
                    [value("Source area")],
                  ),
                ),
              )
            }),
            () => {
              call(get(technical_details_state, "allText"), "includes", [
                value("Source area"),
              ])
            },
          ),
          () => {
            call(get(technical_details_state, "allText"), "includes", [
              value("wiki/index.md"),
            ])
          },
        ),
        value(
          "Selection internals should be available but closed by default: " +
          text(call(global("JSON"), "stringify", [technical_details_state])),
        ),
      ),
    )
    ignore(
      open_details_test_id(session, value("desk-selection-technical-details")),
    )
    ignore(
      wait_for(
        session,
        probe(149, []),
        value("selection technical details disclosure"),
        missing,
      ),
    )
    ignore(
      close_details_test_id(session, value("desk-selection-technical-details")),
    )
    ignore(open_details_test_id(session, value("desk-selection-more-actions")))
    ignore(click_test_id(session, value("desk-copy-path")))
    ignore(
      wait_for(
        session,
        probe(150, []),
        value("single selection copy path status"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("desk-toggle-favorite")))
    ignore(
      wait_for(
        session,
        probe(151, []),
        value("Desk favorite quick access row"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(152, []),
        value("non-root toolbar navigation enabled"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("desk-back")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki")),
        value("history back to root"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(153, []),
        value("root toolbar navigation disabled"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("desk-forward")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/index.md")),
        value("history forward to wiki"),
        missing,
      ),
    )
    ignore(open_details_test_id(session, value("desk-go-to-folder")))
    ignore(
      set_input_by_test_id(session, value("desk-location-input"), value("raw")),
    )
    ignore(click_test_id(session, value("desk-location-go")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("raw/evidence.txt")),
        value("location bar opened raw"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-location-input"),
        value("wiki/../raw"),
      ),
    )
    ignore(
      key_down_input_by_test_id(
        session,
        value("desk-location-input"),
        value("Enter"),
      ),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(value("raw/evidence.txt")),
        value("location bar canonicalized parent segment to raw"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(152, []),
        value("raw toolbar navigation enabled"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("desk-root")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki")),
        value("Root toolbar returned to root"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-location-input"),
        value("/wiki/"),
      ),
    )
    ignore(
      key_down_input_by_test_id(
        session,
        value("desk-location-input"),
        value("Enter"),
      ),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/index.md")),
        value("location bar Enter returned to wiki"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("desk-up")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki")),
        value("Up toolbar returned to parent root"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-location-input"),
        value("/wiki/"),
      ),
    )
    ignore(
      key_down_input_by_test_id(
        session,
        value("desk-location-input"),
        value("Enter"),
      ),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/index.md")),
        value("location bar Enter reopened wiki after Up"),
        missing,
      ),
    )
    ignore(close_details_test_id(session, value("desk-go-to-folder")))
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-item-name"),
        value("Shortcut Folder"),
      ),
    )
    ignore(
      key_down_file_list(
        session,
        value("N"),
        object([("ctrlKey", value(true)), ("shiftKey", value(true))]),
      ),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/Shortcut Folder")),
        value("Ctrl+Shift+N created a folder in the current directory"),
        missing,
      ),
    )
    ignore(
      wait_for_file(
        call(path, "join", [
          fixture_root,
          value("books/research-alpha/wiki/Shortcut Folder"),
        ]),
        value("shortcut-created folder"),
        missing,
      ),
    )
    let desk_status_semantics = wait(() => {
      call(session, "evaluate", [probe(154, [])])
    })

    ignore(
      assert_(
        and_then(
          value(equal(get(desk_status_semantics, "role"), value("status"))),
          () => {
            value(equal(get(desk_status_semantics, "live"), value("polite")))
          },
        ),
        value(
          "Desk operation feedback should be announced: " +
          text(call(global("JSON"), "stringify", [desk_status_semantics])),
        ),
      ),
    )
    ignore(
      set_input_by_test_id(session, value("desk-filter-query"), value("notes")),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/notes")),
        value("filter shows notes directory"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(118, [row_exists_expression(value("wiki/index.md"))]),
        value("filter hides nonmatching wiki index row"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(155, []),
        value("filter clears selection hidden by current folder filter"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(156, []),
        value("filter does not leave hidden file preview visible"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(157, []),
        value("filter does not leave hidden file details visible"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(158, []),
        value("current directory reveal control after hidden selection"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("desk-clear-filter")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/index.md")),
        value("clearing filter restores wiki index row"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-item-name"),
        value("browser-created"),
      ),
    )
    ignore(click_test_id(session, value("desk-new-folder")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/browser-created")),
        value("created folder row"),
        missing,
      ),
    )
    ignore(
      assert_(
        call(fs, "existsSync", [
          call(path, "join", [
            fixture_root,
            value("books/research-alpha/wiki/browser-created"),
          ]),
        ]),
        value("Browser-created folder was not written inside the MoonBook"),
      ),
    )
    ignore(double_click_path(session, value("wiki/browser-created")))
    ignore(
      wait_for(
        session,
        probe(159, []),
        value("created folder directory"),
        missing,
      ),
    )
    ignore(
      wait_for(session, probe(160, []), value("empty folder state"), missing),
    )
    ignore(
      wait_for(
        session,
        probe(161, []),
        value("empty folder avoids developer loading copy"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-item-name"),
        value("daily-browser"),
      ),
    )
    ignore(click_test_id(session, value("desk-new-note")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/browser-created/daily-browser.md")),
        value("created note row"),
        missing,
      ),
    )
    let note_path = call(path, "join", [
      fixture_root,
      value("books/research-alpha/wiki/browser-created/daily-browser.md"),
    ])

    ignore(
      assert_(
        call(fs, "existsSync", [note_path]),
        value("Browser-created note was not written inside the MoonBook"),
      ),
    )
    let refreshed_path = call(path, "join", [
      fixture_root,
      value("books/research-alpha/wiki/browser-created/external-refresh.md"),
    ])

    ignore(
      call(fs, "writeFileSync", [
        refreshed_path,
        value("# External Refresh\n\nCreated outside the UI.\n"),
        value("utf8"),
      ]),
    )
    let external_visible_before_refresh = wait(() => {
      call(session, "evaluate", [
        row_exists_expression(value("wiki/browser-created/external-refresh.md")),
      ])
    })

    ignore(
      assert_(
        value(!truth(external_visible_before_refresh)),
        value("Out-of-band file appeared before Desk refresh"),
      ),
    )
    ignore(click_test_id(session, value("desk-refresh")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/browser-created/external-refresh.md")),
        value("refreshed external file row"),
        missing,
      ),
    )
    ignore(
      import_text_file_through_desk_browser(
        session,
        value("desk-dropped.txt"),
        value("dropped into desk\n"),
        missing,
      ),
    )
    let dropped_path = call(path, "join", [
      fixture_root,
      value("books/research-alpha/wiki/browser-created/desk-dropped.txt"),
    ])

    let _ : Unit = ignore(
      wait_for_file(
        dropped_path,
        value("dropped Desk import file"),
        value(15000.0),
      ),
    ) catch {
      caught_problem => {
        let error = error_value(caught_problem)
        let drop_state = wait(() => call(session, "evaluate", [probe(162, [])]))

        return invalid(
          construct(global("Error"), [
            value(
              text(get(error, "message")) +
              "; Desk state: " +
              text(call(global("JSON"), "stringify", [drop_state])),
            ),
          ]),
        )
      }
    }
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/browser-created/desk-dropped.txt")),
        value("dropped Desk import row"),
        value(15000.0),
      ),
    )
    ignore(
      import_text_file_through_desk_browser(
        session,
        value("folder-evidence.txt"),
        value("folder drop into desk\n"),
        value("desk-folder/nested/folder-evidence.txt"),
      ),
    )
    let dropped_folder_path = call(path, "join", [
      fixture_root,
      value(
        "books/research-alpha/wiki/browser-created/desk-folder/nested/folder-evidence.txt",
      ),
    ])

    ignore(
      wait_for_file(
        dropped_folder_path,
        value("dropped Desk folder import file"),
        value(15000.0),
      ),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/browser-created/desk-folder")),
        value("dropped Desk folder row"),
        value(15000.0),
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-item-name"),
        value("rename-browser"),
      ),
    )
    ignore(click_test_id(session, value("desk-new-note")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/browser-created/rename-browser.md")),
        value("rename source note row"),
        missing,
      ),
    )
    let rename_source_path = call(path, "join", [
      fixture_root,
      value("books/research-alpha/wiki/browser-created/rename-browser.md"),
    ])

    let rename_target_path = call(path, "join", [
      fixture_root,
      value("books/research-alpha/wiki/browser-created/renamed-browser.md"),
    ])

    ignore(
      assert_(
        call(fs, "existsSync", [rename_source_path]),
        value("Inline rename source note was not created"),
      ),
    )
    ignore(
      mouse_down_path(session, value("wiki/browser-created/rename-browser.md")),
    )
    ignore(key_down_file_list(session, value("F2"), missing))
    ignore(
      wait_for(session, probe(163, []), value("inline rename input"), missing),
    )
    ignore(
      set_inline_rename(
        session,
        value("wiki/browser-created/rename-browser.md"),
        value("renamed-browser"),
      ),
    )
    ignore(
      key_down_inline_rename(
        session,
        value("wiki/browser-created/rename-browser.md"),
        value("Enter"),
      ),
    )
    ignore(
      wait_for_file(
        rename_target_path,
        value("inline renamed note file"),
        missing,
      ),
    )
    ignore(
      wait_for_missing_file(
        rename_source_path,
        value("inline rename source note file"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/browser-created/renamed-browser.md")),
        value("inline renamed note row"),
        missing,
      ),
    )
    ignore(
      mouse_down_path(session, value("wiki/browser-created/daily-browser.md")),
    )
    let copied_note_path = call(path, "join", [
      fixture_root,
      value("books/research-alpha/wiki/browser-created/daily-browser copy.md"),
    ])

    ignore(click_details_button(session, value("Duplicate")))
    ignore(
      wait_for_file(copied_note_path, value("duplicated note file"), missing),
    )
    let copied_row_visible = resolve(
      call(
        promise(() => {
          wait_for(
            session,
            row_exists_expression(
              value("wiki/browser-created/daily-browser copy.md"),
            ),
            value("duplicated note row"),
            missing,
          )
        }),
        "catch",
        [
          value((error : V) => {
            promise(() => {
              let rows = wait(() => {
                call(session, "evaluate", [visible_rows_expression()])
              })

              let details = wait(() => {
                call(session, "evaluate", [probe(164, [])])
              })

              invalid(
                construct(global("Error"), [
                  value(
                    text(get(error, "message")) +
                    "; visible rows=" +
                    text(call(global("JSON"), "stringify", [rows])) +
                    "; details=" +
                    text(call(global("JSON"), "stringify", [details])),
                  ),
                ]),
              )
            })
          }),
        ],
      ),
    )

    ignore(
      assert_(
        copied_row_visible,
        value("Duplicated note was not visible beside the source"),
      ),
    )
    ignore(
      mouse_down_path(session, value("wiki/browser-created/daily-browser.md")),
    )
    ignore(
      key_down_file_list(
        session,
        value("c"),
        object([("ctrlKey", value(true))]),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(165, []),
        value("keyboard copied note clipboard status"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-item-name"),
        value("browser-target"),
      ),
    )
    ignore(click_test_id(session, value("desk-new-folder")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/browser-created/browser-target")),
        value("paste target folder row"),
        missing,
      ),
    )
    ignore(
      double_click_path(session, value("wiki/browser-created/browser-target")),
    )
    ignore(
      wait_for(
        session,
        probe(166, []),
        value("paste target directory"),
        missing,
      ),
    )
    ignore(
      key_down_file_list(
        session,
        value("v"),
        object([("ctrlKey", value(true))]),
      ),
    )
    let pasted_note_path = call(path, "join", [
      fixture_root,
      value(
        "books/research-alpha/wiki/browser-created/browser-target/daily-browser.md",
      ),
    ])

    ignore(wait_for_file(pasted_note_path, value("pasted note file"), missing))
    ignore(
      wait_for(
        session,
        row_exists_expression(
          value("wiki/browser-created/browser-target/daily-browser.md"),
        ),
        value("pasted note row"),
        missing,
      ),
    )
    ignore(
      assert_(
        call(fs, "existsSync", [note_path]),
        value("Pasting note removed the source file"),
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-item-name"),
        value("cut-target"),
      ),
    )
    ignore(click_test_id(session, value("desk-new-folder")))
    ignore(
      wait_for(
        session,
        row_exists_expression(
          value("wiki/browser-created/browser-target/cut-target"),
        ),
        value("cut target folder row"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("desk-new-item-name"),
        value("cut-source"),
      ),
    )
    ignore(click_test_id(session, value("desk-new-note")))
    ignore(
      wait_for(
        session,
        row_exists_expression(
          value("wiki/browser-created/browser-target/cut-source.md"),
        ),
        value("cut source note row"),
        missing,
      ),
    )
    let cut_source_path = call(path, "join", [
      fixture_root,
      value(
        "books/research-alpha/wiki/browser-created/browser-target/cut-source.md",
      ),
    ])

    let cut_moved_path = call(path, "join", [
      fixture_root,
      value(
        "books/research-alpha/wiki/browser-created/browser-target/cut-target/cut-source.md",
      ),
    ])

    ignore(
      assert_(
        call(fs, "existsSync", [cut_source_path]),
        value("Cut source note was not created before moving"),
      ),
    )
    ignore(
      mouse_down_path(
        session,
        value("wiki/browser-created/browser-target/cut-source.md"),
      ),
    )
    ignore(
      key_down_file_list(
        session,
        value("x"),
        object([("ctrlKey", value(true))]),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(167, []),
        value("keyboard cut note clipboard status"),
        missing,
      ),
    )
    ignore(
      double_click_path(
        session,
        value("wiki/browser-created/browser-target/cut-target"),
      ),
    )
    ignore(
      wait_for(session, probe(168, []), value("cut target directory"), missing),
    )
    ignore(
      key_down_file_list(
        session,
        value("v"),
        object([("ctrlKey", value(true))]),
      ),
    )
    ignore(
      wait_for_file(cut_moved_path, value("cut-pasted note file"), missing),
    )
    ignore(
      wait_for_missing_file(
        cut_source_path,
        value("cut source note file"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(
          value("wiki/browser-created/browser-target/cut-target/cut-source.md"),
        ),
        value("cut-pasted note row"),
        missing,
      ),
    )
    ignore(
      mouse_down_path(
        session,
        value("wiki/browser-created/browser-target/cut-target/cut-source.md"),
      ),
    )
    ignore(click_details_button(session, value("Move to Trash")))
    ignore(
      wait_for_missing_file(
        cut_moved_path,
        value("trashed UI note file"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(169, []),
        value("trashed note hidden from current directory"),
        missing,
      ),
    )
    ignore(
      assert_(
        call(fs, "existsSync", [
          call(path, "join", [
            fixture_root,
            value(".moonsuite/products/moondesk/trash/files"),
          ]),
        ]),
        value(
          "Desk trash directory was not created in the MoonDesk product home",
        ),
      ),
    )
    ignore(
      assert_(
        value(
          !truth(
            call(fs, "existsSync", [
              call(path, "join", [
                fixture_root,
                value("books/research-alpha/.moontown/trash"),
              ]),
            ]),
          ),
        ),
        value(
          "Desk trash should not recreate legacy book-local .moontown trash",
        ),
      ),
    )
    ignore(
      assert_(
        value(
          !truth(
            call(fs, "existsSync", [
              call(path, "join", [
                fixture_root,
                value("books/research-alpha/.moonsuite/products/moondesk/trash"),
              ]),
            ]),
          ),
        ),
        value(
          "Desk trash should not create nested book-local MoonDesk product trash",
        ),
      ),
    )
    ignore(
      wait_for(
        session,
        trash_row_expression(
          value("wiki/browser-created/browser-target/cut-target/cut-source.md"),
        ),
        value("trash listing row for moved note"),
        missing,
      ),
    )
    ignore(
      click_trash_row(
        session,
        value("wiki/browser-created/browser-target/cut-target/cut-source.md"),
      ),
    )
    ignore(
      wait_for_file(cut_moved_path, value("restored UI note file"), missing),
    )
    ignore(
      wait_for(
        session,
        row_exists_expression(
          value("wiki/browser-created/browser-target/cut-target/cut-source.md"),
        ),
        value("restored note row"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(118, [
          trash_row_expression(
            value(
              "wiki/browser-created/browser-target/cut-target/cut-source.md",
            ),
          ),
        ]),
        value("restored note removed from trash listing"),
        missing,
      ),
    )
    ignore(click_workspace(session, value("book-research-beta")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki")),
        value("beta root wiki row"),
        missing,
      ),
    )
    ignore(double_click_path(session, value("wiki")))
    ignore(
      wait_for(
        session,
        row_exists_expression(value("wiki/index.md")),
        value("beta wiki index row"),
        missing,
      ),
    )
    ignore(mouse_down_path(session, value("wiki/index.md")))
    ignore(
      wait_for(
        session,
        probe(170, []),
        value("workspace switch preview"),
        missing,
      ),
    )
    ignore(
      call(screenshots, "push", [
        capture_desk_viewport(
          session,
          value("mobile"),
          value(390.0),
          value(844.0),
        ),
      ]),
    )
    ignore(
      call(screenshots, "push", [
        capture_desk_viewport(
          session,
          value("narrow-mobile"),
          value(320.0),
          value(700.0),
        ),
      ]),
    )
    ignore(
      call(screenshots, "push", [
        capture_desk_viewport(
          session,
          value("zoom-200-percent"),
          value(720.0),
          value(450.0),
        ),
      ]),
    )
    let text_only_proof = list([])

    for
      entry_11 in entries(
        list([
          list([value("desktop"), value(1440.0), value(900.0)]),
          list([value("narrow"), value(320.0), value(700.0)]),
        ]),
      ) {
      let destructured_12 = entry_11
      let label = get(destructured_12, "0")
      let width = get(destructured_12, "1")
      let height = get(destructured_12, "2")
      ignore(set_viewport(session, width, height, value(false), value(true)))
      let before = wait(() => call(session, "evaluate", [probe(171, [])]))

      let applied = set_text_only_scale(session, value(2.0))

      let _ : Unit = {
        defer @async.protect_from_cancel(() => {
          let restored = restore_text_only_scale(session)

          ignore(
            assert_(
              and_then(
                value(number(get(restored, "restored")) > number(value(0.0))),
                () => value(equal(get(restored, "remaining"), value(0.0))),
              ),
              value(
                "text-only " +
                text(label) +
                " left scaled elements behind: " +
                text(
                  call(global("JSON"), "stringify", [
                    object([
                      ("restored", restored),
                      ("initial", get(applied, "elementCount")),
                    ]),
                  ]),
                ),
              ),
            ),
          )
        })
        ignore(wait(() => call(session, "evaluate", [probe(172, [])])))
        ignore(
          verify_desk_visual_layout(session, value("text-only-" + text(label))),
        )
        let geometry = collect_text_only_geometry(session, width, height)

        ignore(
          assert_(
            and_then(
              value(equal(get(get(geometry, "viewport"), "width"), width)),
              () => {
                value(equal(get(get(geometry, "viewport"), "height"), height))
              },
            ),
            value(
              "text-only " +
              text(label) +
              " changed viewport: " +
              text(
                call(global("JSON"), "stringify", [get(geometry, "viewport")]),
              ),
            ),
          ),
        )
        ignore(
          assert_(
            value(
              equal(
                get(applied, "devicePixelRatio"),
                get(before, "devicePixelRatio"),
              ),
            ),
            value("text-only " + text(label) + " changed device scale"),
          ),
        )
        ignore(
          assert_(
            value(!truth(get(geometry, "horizontalOverflow"))),
            value(
              "text-only " +
              text(label) +
              " horizontally overflows: " +
              text(call(global("JSON"), "stringify", [geometry])),
            ),
          ),
        )
        ignore(
          assert_(
            call(get(geometry, "panes"), "every", [
              value((pane : V, index : V, panes : V) => {
                call(panes, "every", [
                  value((other : V, other_index : V) => {
                    alternative(
                      alternative(
                        alternative(
                          alternative(value(equal(index, other_index)), () => {
                            value(
                              number(get(get(pane, "rect"), "right")) <=
                              number(
                                add(get(get(other, "rect"), "left"), value(1.0)),
                              ),
                            )
                          }),
                          () => {
                            value(
                              number(get(get(other, "rect"), "right")) <=
                              number(
                                add(get(get(pane, "rect"), "left"), value(1.0)),
                              ),
                            )
                          },
                        ),
                        () => {
                          value(
                            number(get(get(pane, "rect"), "bottom")) <=
                            number(
                              add(get(get(other, "rect"), "top"), value(1.0)),
                            ),
                          )
                        },
                      ),
                      () => {
                        value(
                          number(get(get(other, "rect"), "bottom")) <=
                          number(add(get(get(pane, "rect"), "top"), value(1.0))),
                        )
                      },
                    )
                  }),
                ])
              }),
            ]),
            value(
              "text-only " +
              text(label) +
              " panes overlap: " +
              text(call(global("JSON"), "stringify", [get(geometry, "panes")])),
            ),
          ),
        )
        ignore(
          assert_(
            if equal(label, value("narrow")) {
              and_then(get(geometry, "compactPrimaryVisible"), () => {
                value(!truth(get(geometry, "desktopPrimaryVisible")))
              })
            } else {
              and_then(get(geometry, "desktopPrimaryVisible"), () => {
                value(!truth(get(geometry, "compactPrimaryVisible")))
              })
            },
            value(
              "text-only " +
              text(label) +
              " uses the wrong primary navigation: " +
              text(call(global("JSON"), "stringify", [geometry])),
            ),
          ),
        )
        for
          entry_13 in entries(
            call(global("Object"), "entries", [get(geometry, "targets")]),
          ) {
          let destructured_14 = entry_13
          let group = get(destructured_14, "0")
          let targets = get(destructured_14, "1")
          ignore(
            assert_(
              value(number(get(targets, "length")) > number(value(0.0))),
              value(
                "text-only " + text(label) + " has no visible " + text(group),
              ),
            ),
          )
          ignore(
            assert_(
              call(targets, "every", [
                value((target : V) => {
                  and_then(value(!truth(get(target, "clipped"))), () => {
                    alternative(value(equal(group, value("historyActions"))), () => {
                      get(target, "enabled")
                    })
                  })
                }),
              ]),
              value(
                "text-only " +
                text(label) +
                " has disabled or clipped " +
                text(group) +
                ": " +
                text(call(global("JSON"), "stringify", [targets])),
              ),
            ),
          )
        }
        ignore(
          call(session, "assertNoPageProblems", [
            value("text-only " + text(label)),
          ]),
        )
        ignore(
          call(screenshots, "push", [
            capture_desk_screenshot(
              session,
              value(
                "desk-text-only-200-" +
                text(label) +
                "-" +
                text(width) +
                "x" +
                text(height),
              ),
              width,
              height,
            ),
          ]),
        )
        ignore(
          call(text_only_proof, "push", [
            object([
              ("label", label),
              ("factor", value(2.0)),
              ("applied", applied),
              ("geometry", geometry),
            ]),
          ]),
        )
      }
    }
    ignore(
      call(fs, "writeFileSync", [
        call(path, "join", [
          fixture_root,
          value("desk-text-only-200-geometry-proof.json"),
        ]),
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                ("kind", value("text-only-large-text")),
                ("cases", text_only_proof),
              ]),
              null_value,
              value(2.0),
            ]),
          ) +
          "\n",
        ),
      ]),
    )
    ignore(set_viewport(session, value(720.0), value(450.0), missing, missing))
    let zoom_contract = wait(() => call(session, "evaluate", [probe(173, [])]))

    ignore(
      assert_(
        and_then(value(equal(get(zoom_contract, "width"), value(720.0))), () => {
          value(equal(get(zoom_contract, "height"), value(450.0)))
        }),
        value(
          "200% browser zoom reflow contract requires a 720x450 CSS viewport for a 1440x900 physical window: " +
          text(call(global("JSON"), "stringify", [zoom_contract])),
        ),
      ),
    )
    ignore(
      assert_(
        and_then(get(zoom_contract, "compactPrimaryVisible"), () => {
          get(zoom_contract, "compactPrimaryFocusable")
        }),
        value(
          "200% browser zoom reflow at 1440x900 must keep the compact primary destination control visible and keyboard-focusable: " +
          text(call(global("JSON"), "stringify", [zoom_contract])),
        ),
      ),
    )
    ignore(set_viewport(session, value(1440.0), value(900.0), missing, missing))
    ignore(verify_keyboard_acceptance(session))
    ignore(
      call(global("console"), "log", [
        value(
          "Desk screenshots: " + text(call(screenshots, "join", [value(", ")])),
        ),
      ]),
    )
    ignore(call(session, "assertNoPageProblems", [value("Desk full smoke")]))
  }
  missing
}
