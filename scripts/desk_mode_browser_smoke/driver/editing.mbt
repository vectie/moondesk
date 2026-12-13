///|
async fn run_phase7_editing() -> V {
  let session = connect(cdp_port)

  let workspace_root = call(path, "join", [
    fixture_root,
    value("books"),
    value("research-alpha"),
  ])

  let package_cases = list([
    object([
      ("extension", value("docx")),
      ("relative", value("documents/browser report #1.docx")),
      ("member", value("word/document.xml")),
      ("preview", value(".office-preview-docx-text")),
      ("edited", value("DOCX browser edited")),
      ("preservedXml", value("<w:body>")),
      ("unknown", value("preserve-docx")),
    ]),
    object([
      ("extension", value("xlsx")),
      ("member", value("xl/worksheets/sheet1.xml")),
      ("preview", value(".office-preview-cell-card")),
      ("edited", value("42")),
      ("preservedXml", value("custom=\"keep\"")),
      ("unknown", value("preserve-xlsx")),
    ]),
    object([
      ("extension", value("pptx")),
      ("member", value("ppt/slides/slide1.xml")),
      ("preview", value(".office-preview-slide-object")),
      ("edited", value("PPTX browser edited")),
      ("preservedXml", value("name=\"keep-pptx\"")),
      ("unknown", value("preserve-pptx")),
    ]),
  ])

  let run_host = value((command : V, args : V) => {
    let result = invoke(spawn_sync, [
      command,
      args,
      object([("encoding", value("utf8"))]),
    ])

    ignore(
      assert_(
        value(equal(get(result, "status"), value(0.0))),
        value(
          text(command) +
          " " +
          text(call(args, "join", [value(" ")])) +
          " failed: " +
          text(get(result, "stderr")),
        ),
      ),
    )
    get(result, "stdout")
  })

  let _ : Unit = {
    defer ignore(call(session, "close", []))
    ignore(wait(() => call(session, "send", [value("Page.enable")])))
    ignore(enable_page_problem_capture(session))
    ignore(set_english_locale(session))
    ignore(set_viewport(session, value(1440.0), value(900.0), missing, missing))
    ignore(
      wait(() => {
        call(session, "send", [
          value("Page.navigate"),
          object([
            (
              "url",
              value(
                text(base_url) +
                "/?activity=code&workspace=book-research-alpha&locale=en-US",
              ),
            ),
          ]),
        ])
      }),
    )
    ignore(
      wait_for(
        session,
        probe(231, []),
        value("Phase 7 editors visible"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(232, [])])))
    ignore(
      wait_for(
        session,
        probe(233, []),
        value("MoonCode Markdown route runtime"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(234, [])])))
    ignore(wait(() => call(session, "evaluate", [probe(235, [])])))
    ignore(
      wait_for(
        session,
        probe(236, []),
        value("Phase 7 two-column editors visible"),
        missing,
      ),
    )
    let split_geometry = wait(() => call(session, "evaluate", [probe(237, [])]))

    ignore(
      assert_(
        and_then(
          and_then(split_geometry, () => {
            value(
              number(get(split_geometry, "sourceRight")) <=
              number(add(get(split_geometry, "splitterLeft"), value(1.0))),
            )
          }),
          () => {
            value(
              number(get(split_geometry, "splitterRight")) <=
              number(add(get(split_geometry, "officeLeft"), value(1.0))),
            )
          },
        ),
        value(
          "Phase 7 editor split is invalid: " +
          text(call(global("JSON"), "stringify", [split_geometry])),
        ),
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(238, [])])))
    ignore(
      wait_for(
        session,
        probe(239, [
          call(global("Math"), "floor", [
            add(get(split_geometry, "sourceWidth"), value(10.0)),
          ]),
        ]),
        value("Phase 7 keyboard splitter resize"),
        missing,
      ),
    )
    for item in entries(package_cases) {
      let relative = alternative(get(item, "relative"), () => {
        value("documents/browser." + text(get(item, "extension")))
      })

      let package_path = call(path, "join", [workspace_root, relative])

      ignore(set_input_by_test_id(session, value("office-path"), relative))
      ignore(click_test_id(session, value("office-open")))
      ignore(
        wait_for(
          session,
          probe(240, []),
          value(text(get(item, "extension")) + " open"),
          missing,
        ),
      )
      ignore(
        wait_for(
          session,
          probe(241, [get(item, "preview")]),
          value(text(get(item, "extension")) + " all-item preview"),
          missing,
        ),
      )
      ignore(
        set_input_by_test_id(session, value("office-text"), get(item, "edited")),
      )
      ignore(
        wait_for(
          session,
          probe(242, [get(item, "edited")]),
          value(text(get(item, "extension")) + " dirty edit"),
          missing,
        ),
      )
      ignore(click_test_id(session, value("office-save")))
      ignore(
        wait_for_state_pass(
          session,
          probe(243, []),
          value(text(get(item, "extension")) + " save"),
          missing,
        ),
      )
      let exported = wait(() => call(session, "evaluate", [probe(244, [])]))

      ignore(
        assert_(
          and_then(
            call(get(exported, "href"), "includes", [value("office/export")]),
            () => value(equal(get(exported, "download"), relative)),
          ),
          value(
            text(get(item, "extension")) +
            " export unavailable: " +
            text(call(global("JSON"), "stringify", [exported])),
          ),
        ),
      )
      ignore(click_test_id(session, value("office-close")))
      ignore(
        wait_for(
          session,
          probe(245, []),
          value(text(get(item, "extension")) + " close"),
          missing,
        ),
      )
      ignore(click_test_id(session, value("office-reopen")))
      ignore(
        wait_for(
          session,
          probe(246, [get(item, "edited")]),
          value(text(get(item, "extension")) + " reopen"),
          missing,
        ),
      )
      let integrity = invoke(run_host, [
        value("unzip"),
        list([value("-t"), package_path]),
      ])

      let member_ = invoke(run_host, [
        value("unzip"),
        list([value("-p"), package_path, get(item, "member")]),
      ])

      let unknown = invoke(run_host, [
        value("unzip"),
        list([value("-p"), package_path, value("unknown.txt")]),
      ])

      ignore(
        assert_(
          call(integrity, "includes", [value("No errors detected")]),
          value(text(get(item, "extension")) + " package integrity missing"),
        ),
      )
      ignore(
        assert_(
          and_then(call(member_, "includes", [get(item, "edited")]), () => {
            call(member_, "includes", [get(item, "preservedXml")])
          }),
          value(
            text(get(item, "extension")) +
            " edited/preserved XML missing: " +
            text(member_),
          ),
        ),
      )
      ignore(
        assert_(
          call(unknown, "includes", [get(item, "unknown")]),
          value(text(get(item, "extension")) + " unknown member missing"),
        ),
      )
      ignore(click_test_id(session, value("office-close")))
    }
    ignore(
      set_input_by_test_id(session, value("source-path"), value("main.mbt")),
    )
    ignore(click_test_id(session, value("source-open")))
    ignore(
      wait_for(session, probe(247, []), value("direct Code open"), missing),
    )
    ignore(click_test_id(session, value("source-compiler-check")))
    ignore(
      wait_for(
        session,
        probe(248, []),
        value("compiler-backed source diagnostics"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(249, [])])))
    ignore(click_test_id(session, value("source-go-definition")))
    ignore(
      wait_for(
        session,
        probe(250, []),
        value("compiler cross-file definition navigation"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(251, [])])))
    ignore(click_test_id(session, value("source-find-references")))
    ignore(
      wait_for(
        session,
        probe(252, []),
        value("compiler cross-file references"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(session, value("source-path"), value("main.mbt")),
    )
    ignore(click_test_id(session, value("source-open")))
    ignore(
      wait_for(
        session,
        probe(247, []),
        value("return from compiler navigation"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(253, []),
        value("direct Code line-number gutter"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(session, value("source-find"), value("same_file")),
    )
    ignore(click_test_id(session, value("source-find-next")))
    ignore(
      wait_for(
        session,
        probe(254, []),
        value("direct Code in-file search"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(255, [])])))
    ignore(
      wait_for(
        session,
        probe(256, []),
        value("direct Code selected indentation"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(257, [])])))
    ignore(
      wait_for(
        session,
        probe(258, []),
        value("direct Code selected outdent"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(259, [])])))
    ignore(
      wait_for(
        session,
        probe(260, []),
        value("direct Code Tab insertion"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("source-discard")))
    ignore(
      wait_for(session, probe(258, []), value("direct Code discard"), missing),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("source-editor-input"),
        value("fn same_file() { println(\"direct first\") }\n"),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(261, []),
        value("direct Code dirty edit"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("source-save")))
    ignore(
      wait_for(session, probe(262, []), value("direct Code save"), missing),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("source-editor-input"),
        value("fn same_file() { println(\"dirty preserved\") }\n"),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(263, []),
        value("direct Code conflict edit"),
        missing,
      ),
    )
    ignore(
      call(fs, "writeFileSync", [
        call(path, "join", [workspace_root, value("main.mbt")]),
        value("fn same_file() { println(\"external\") }\n"),
      ]),
    )
    ignore(click_test_id(session, value("source-save")))
    ignore(
      wait_for(
        session,
        probe(264, []),
        value("external-change conflict"),
        missing,
      ),
    )
    ignore(
      assert_(
        wait(() => call(session, "evaluate", [probe(265, [])])),
        value("conflict discarded dirty draft"),
      ),
    )
    let expected_conflict_problems = call(
      get(session, "pageProblems"),
      "filter",
      [
        value((problem : V) => {
          and_then(
            and_then(value(equal(get(problem, "kind"), value("log.error"))), () => {
              call(get(problem, "text"), "includes", [value("409 (Conflict)")])
            }),
            () => {
              call(get(problem, "url"), "endsWith", [
                value("/api/workspaces/book-research-alpha/source"),
              ])
            },
          )
        }),
      ],
    )

    ignore(
      assert_(
        value(equal(get(expected_conflict_problems, "length"), value(1.0))),
        value(
          "direct source conflict produced unexpected diagnostics: " +
          text(
            call(global("JSON"), "stringify", [get(session, "pageProblems")]),
          ),
        ),
      ),
    )
    ignore(
      put(
        session,
        "pageProblems",
        call(get(session, "pageProblems"), "filter", [
          value((problem : V) => {
            value(
              !truth(call(expected_conflict_problems, "includes", [problem])),
            )
          }),
        ]),
      ),
    )
    ignore(click_test_id(session, value("source-reload")))
    ignore(
      wait_for(
        session,
        probe(266, []),
        value("reload external source"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("source-path"),
        value("wiki/index.md"),
      ),
    )
    ignore(click_test_id(session, value("source-open")))
    ignore(
      wait_for(
        session,
        probe(267, []),
        value("source multi-buffer tabs"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(268, [])])))
    ignore(
      wait_for(
        session,
        probe(266, []),
        value("source tab restores main buffer"),
        missing,
      ),
    )
    ignore(
      wait_for(
        session,
        probe(269, []),
        value("source syntax highlight"),
        missing,
      ),
    )
    let assisted_source = value(
      "fn helper() { println(\"ok\") }\nfn main { hel }\n",
    )

    ignore(
      set_input_by_test_id(
        session,
        value("source-editor-input"),
        assisted_source,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(270, [])])))
    ignore(
      wait_for(
        session,
        probe(271, []),
        value("source local completion"),
        missing,
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(272, [])])))
    ignore(
      wait_for(
        session,
        probe(273, []),
        value("source completion accepted"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("source-editor-input"),
        value("fn broken() {\n"),
      ),
    )
    ignore(
      wait_for(
        session,
        probe(274, []),
        value("source structural diagnostics"),
        missing,
      ),
    )
    ignore(
      set_input_by_test_id(
        session,
        value("source-editor-input"),
        value("fn helper() { println(\"ok\") }\nfn main { helper }\n"),
      ),
    )
    ignore(wait(() => call(session, "evaluate", [probe(275, [])])))
    ignore(
      wait_for(
        session,
        probe(276, []),
        value("source same-buffer definition"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("source-discard")))
    let mut moon_code_bytes = null_value

    if equal(scenario, value("phase7-editing")) {
      let prompt = value(
        "Edit main.mbt so same_file prints \"MoonCode edited\". Make the change now.",
      )

      ignore(set_input_by_test_id(session, value("mooncode-input"), prompt))
      ignore(click_test_id(session, value("mooncode-send")))
      ignore(
        wait_for_moon_code_terminal(
          session,
          mooncode_backend_turns_state_expression(
            list([prompt]),
            list([]),
            value(true),
            value(true),
          ),
          value("real MoonCode edit completes"),
          missing,
        ),
      )
      ignore(
        wait_for(
          session,
          probe(277, []),
          value("MoonCode edit evidence"),
          value(20000.0),
        ),
      )
      moon_code_bytes = call(fs, "readFileSync", [
        call(path, "join", [workspace_root, value("main.mbt")]),
        value("utf8"),
      ])
      ignore(
        assert_(
          call(moon_code_bytes, "includes", [value("MoonCode edited")]),
          value(
            "MoonCode did not edit fixture main.mbt: " + text(moon_code_bytes),
          ),
        ),
      )
      ignore(
        wait(() => {
          call(session, "send", [
            value("Page.navigate"),
            object([
              (
                "url",
                value(
                  text(base_url) +
                  "/?activity=code&workspace=book-research-alpha&locale=en-US",
                ),
              ),
            ]),
          ])
        }),
      )
      ignore(
        wait_for(
          session,
          probe(278, []),
          value("same-file Code route visible"),
          missing,
        ),
      )
      ignore(
        set_input_by_test_id(session, value("source-path"), value("main.mbt")),
      )
      ignore(click_test_id(session, value("source-open")))
      ignore(
        wait_for(
          session,
          probe(279, []),
          value("same-file MoonCode result open"),
          missing,
        ),
      )
    } else {
      moon_code_bytes = call(fs, "readFileSync", [
        call(path, "join", [workspace_root, value("main.mbt")]),
        value("utf8"),
      ])
    }
    let final_bytes = if equal(scenario, value("phase7-editing")) {
      call(moon_code_bytes, "replace", [
        value("MoonCode edited"),
        value("MoonCode then direct edited"),
      ])
    } else {
      value("fn same_file() { println(\"editor UI edited\") }\n")
    }

    let expected_final_text = if equal(scenario, value("phase7-editing")) {
      value("MoonCode then direct edited")
    } else {
      value("editor UI edited")
    }

    ignore(
      set_input_by_test_id(session, value("source-editor-input"), final_bytes),
    )
    ignore(
      wait_for(
        session,
        probe(280, [expected_final_text]),
        value("same-file direct dirty edit"),
        missing,
      ),
    )
    ignore(click_test_id(session, value("source-save")))
    ignore(
      wait_for(session, probe(262, []), value("same-file direct save"), missing),
    )
    ignore(
      assert_(
        call(
          call(fs, "readFileSync", [
            call(path, "join", [workspace_root, value("main.mbt")]),
            value("utf8"),
          ]),
          "includes",
          [
            if equal(scenario, value("phase7-editing")) {
              value("MoonCode then direct edited")
            } else {
              value("editor UI edited")
            },
          ],
        ),
        value("same-file direct edit not persisted"),
      ),
    )
    if equal(scenario, value("editor-ui")) {
      ignore(
        set_viewport(session, value(390.0), value(844.0), missing, missing),
      )
      ignore(
        wait_for(
          session,
          probe(281, []),
          value("editor UI narrow viewport containment"),
          missing,
        ),
      )
      ignore(
        set_viewport(session, value(1440.0), value(900.0), missing, missing),
      )
    }
    let proof_path = call(path, "join", [
      fixture_root,
      if equal(scenario, value("phase7-editing")) {
        value("phase7-editing-proof.json")
      } else {
        value("editor-ui-proof.json")
      },
    ])

    ignore(
      call(fs, "writeFileSync", [
        proof_path,
        value(
          text(
            call(global("JSON"), "stringify", [
              object([
                (
                  "kind",
                  if equal(scenario, value("phase7-editing")) {
                    value("moondesk-phase7-editing-proof.v1")
                  } else {
                    value("moondesk-editor-ui-proof.v1")
                  },
                ),
                (
                  "packages",
                  call(package_cases, "map", [
                    value((item : V) => get(item, "extension")),
                  ]),
                ),
                ("conflictDraftPreserved", value(true)),
                (
                  "moonCodeEdit",
                  if equal(scenario, value("phase7-editing")) {
                    moon_code_bytes
                  } else {
                    null_value
                  },
                ),
                ("finalDirectEdit", final_bytes),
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
        value("Phase 7 editing proof: " + text(proof_path)),
      ]),
    )
    if equal(scenario, value("editor-ui")) {
      let expected_unavailable = call(get(session, "pageProblems"), "filter", [
        value((problem : V) => {
          and_then(
            and_then(value(equal(get(problem, "kind"), value("log.error"))), () => {
              call(get(problem, "text"), "includes", [
                value("503 (Service Unavailable)"),
              ])
            }),
            () => {
              alternative(
                call(get(problem, "url"), "endsWith", [
                  value("/api/town/requests"),
                ]),
                () => {
                  call(get(problem, "url"), "endsWith", [
                    value("/api/town/standing-goals"),
                  ])
                },
              )
            },
          )
        }),
      ])

      ignore(
        assert_(
          value(equal(get(expected_unavailable, "length"), value(2.0))),
          value(
            "editor-only journey produced unexpected runtime availability diagnostics: " +
            text(
              call(global("JSON"), "stringify", [get(session, "pageProblems")]),
            ),
          ),
        ),
      )
      ignore(
        put(
          session,
          "pageProblems",
          call(get(session, "pageProblems"), "filter", [
            value((problem : V) => {
              value(!truth(call(expected_unavailable, "includes", [problem])))
            }),
          ]),
        ),
      )
    }
    ignore(call(session, "assertNoPageProblems", [value("Phase 7 editing")]))
  }
  missing
}
