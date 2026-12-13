///|
fn run_101() -> V {
  value(
    number(
      get(
        call(global("document"), "querySelectorAll", [
          value("[data-testid=\"desk-workspace-row\"]"),
        ]),
        "length",
      ),
    ) >=
    number(value(3.0)),
  )
}

///|
fn run_102() -> V {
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
    "map",
    [
      value((row : V) => {
        object([
          ("id", get(get(row, "dataset"), "workspaceId")),
          ("status", get(get(row, "dataset"), "status")),
          ("text", get(row, "textContent")),
          ("title", get(row, "title")),
        ])
      }),
    ],
  )
}

///|
fn run_103() -> V {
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
    (
      "fileHeaderText",
      or_else(
        get(
          call(global("document"), "querySelector", [value(".desk-file-header")]),
          "textContent",
        ),
        () => value(""),
      ),
    ),
  ])
}

///|
fn run_104() -> V {
  let card = call(global("document"), "querySelector", [
    value("[data-testid=\"moongate-summary\"]"),
  ])

  let public_summary = method_if(card, "querySelector", [
    value("[data-testid=\"code-assistance-public-summary\"]"),
  ])

  let technical = method_if(card, "querySelector", [
    value("[data-testid=\"code-assistance-technical-details\"]"),
  ])

  object([
    ("state", or_else(get(get(card, "dataset"), "state"), () => value(""))),
    ("cardVisibleText", or_else(get(card, "innerText"), () => value(""))),
    ("publicText", or_else(get(public_summary, "textContent"), () => value(""))),
    ("technicalText", or_else(get(technical, "textContent"), () => value(""))),
    ("technicalOpen", value(equal(get(technical, "open"), value(true)))),
  ])
}

///|
fn run_105() -> V {
  or_else(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-import-book-archive\"]"),
      ]),
      "textContent",
    ),
    () => value(""),
  )
}

///|
fn run_106() -> V {
  or_else(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-import-book-folder\"]"),
      ]),
      "textContent",
    ),
    () => value(""),
  )
}

///|
fn run_107() -> V {
  and_then(
    value(
      !truth(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-create-book\"]"),
          ]),
          "disabled",
        ),
      ),
    ),
    () => {
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-import-book\"]"),
        ]),
        "disabled",
      )
    },
  )
}

///|
fn run_108() -> V {
  value(
    !truth(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-create-book\"]"),
        ]),
        "disabled",
      ),
    ),
  )
}

///|
fn run_109() -> V {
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
              value("book-browser-created-moonbook"),
            ),
          ),
          () => {
            call(get(row, "title"), "includes", [
              value("books/browser-created-moonbook"),
            ])
          },
        )
      }),
    ],
  )
}

///|
fn run_110() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-library-root\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("5 MoonBooks")],
  )
}

///|
fn run_111(packet : V) -> V {
  and_then(
    method_if(
      get(
        call(global("document"), "querySelector", [
          value(".desk-browser-head h2"),
        ]),
        "textContent",
      ),
      "includes",
      [value("wiki")],
    ),
    () => dispatch(binding(packet, 0), missing),
  )
}

///|
fn run_112() -> V {
  and_then(
    and_then(
      and_then(
        value(
          equal(
            get(
              call(global("document"), "querySelector", [
                value("[data-testid=\"desk-new-book-name\"]"),
              ]),
              "value",
            ),
            value(""),
          ),
        ),
        () => {
          value(
            equal(
              get(
                call(global("document"), "querySelector", [
                  value("[data-testid=\"desk-new-book-id\"]"),
                ]),
                "value",
              ),
              value(""),
            ),
          )
        },
      ),
      () => {
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-create-book\"]"),
          ]),
          "disabled",
        )
      },
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value(".desk-new-book-panel"),
          ]),
          "textContent",
        ),
        "includes",
        [value("created browser-created-moonbook")],
      )
    },
  )
}

///|
fn run_113() -> V {
  value(
    !truth(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-import-book\"]"),
        ]),
        "disabled",
      ),
    ),
  )
}

///|
fn run_114() -> V {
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
              value("book-sidebar-imported-moonbook"),
            ),
          ),
          () => {
            call(get(row, "title"), "includes", [
              value("books/sidebar-imported-moonbook"),
            ])
          },
        )
      }),
    ],
  )
}

///|
fn run_115() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-library-root\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("6 MoonBooks")],
  )
}

///|
fn run_116(packet : V) -> V {
  and_then(
    and_then(
      and_then(
        and_then(
          value(
            equal(
              get(
                call(global("document"), "querySelector", [
                  value("[data-testid=\"desk-import-book-path\"]"),
                ]),
                "value",
              ),
              value(""),
            ),
          ),
          () => {
            get(
              call(global("document"), "querySelector", [
                value("[data-testid=\"desk-import-book\"]"),
              ]),
              "disabled",
            )
          },
        ),
        () => {
          method_if(
            get(
              call(global("document"), "querySelector", [
                value(".desk-new-book-panel"),
              ]),
              "textContent",
            ),
            "includes",
            [value("imported sidebar-imported-moonbook")],
          )
        },
      ),
      () => {
        method_if(
          get(
            call(global("document"), "querySelector", [
              value(".desk-browser-head h2"),
            ]),
            "textContent",
          ),
          "includes",
          [value("wiki")],
        )
      },
    ),
    () => dispatch(binding(packet, 0), missing),
  )
}

///|
fn run_117() -> V {
  list([
    get(
      invoke(global("getComputedStyle"), [
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-mode\"]"),
        ]),
      ]),
      "backgroundColor",
    ),
    get(
      invoke(global("getComputedStyle"), [
        call(global("document"), "querySelector", [value(".desk-sidebar")]),
      ]),
      "backgroundColor",
    ),
    get(
      invoke(global("getComputedStyle"), [
        call(global("document"), "querySelector", [value(".desk-browser")]),
      ]),
      "backgroundColor",
    ),
    get(
      invoke(global("getComputedStyle"), [
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-details\"]"),
        ]),
      ]),
      "backgroundColor",
    ),
  ])
}

///|
fn run_118(packet : V) -> V {
  value(!truth(dispatch(binding(packet, 0), missing)))
}

///|
fn run_119() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-preview\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("index.html")],
  )
}

///|
fn run_120() -> V {
  and_then(
    method_if(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-open-embedded-preview\"]"),
        ]),
        "textContent",
      ),
      "includes",
      [value("Open in Code")],
    ),
    () => {
      value(
        !truth(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-preview\"] a[target=\"_blank\"]"),
          ]),
        ),
      )
    },
  )
}

///|
fn run_121() -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"mooncode-developer-tools\"]"),
          ]),
          "dataset",
        ),
        "preferredTool",
      ),
      value("browser"),
    ),
  )
}

///|
fn run_122() -> V {
  and_then(
    value(
      equal(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"mooncode-developer-tools\"]"),
          ]),
          "open",
        ),
        value(true),
      ),
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value("[data-developer-tool-panel=\"browser\"]"),
          ]),
          "classList",
        ),
        "contains",
        [value("active")],
      )
    },
  )
}

///|
fn run_123() -> V {
  value(
    !equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"mooncode-developer-browser-frame\"]"),
        ]),
        "src",
      ),
      value("about:blank"),
    ),
  )
}

///|
fn run_124() -> V {
  alternative(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"mooncode-developer-browser-frame\"]"),
      ]),
      "src",
    ),
    () => value(""),
  )
}

///|
fn run_125() -> V {
  let button = call(global("document"), "querySelector", [
    value("[data-testid=\"mooncode-developer-browser-prepare-evidence\"]"),
  ])

  and_then(
    and_then(
      value(equal(get(get(button, "dataset"), "evidenceReady"), value("true"))),
      () => value(equal(get(button, "disabled"), value(false))),
    ),
    () => {
      call(get(button, "textContent"), "includes", [value("Prepare evidence")])
    },
  )
}

///|
fn run_126() -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"mooncode-developer-browser\"]"),
          ]),
          "dataset",
        ),
        "evidenceState",
      ),
      value("persisted"),
    ),
  )
}

///|
fn run_127() -> V {
  alternative(
    get(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"mooncode-developer-browser\"]"),
        ]),
        "dataset",
      ),
      "evidenceRef",
    ),
    () => value(""),
  )
}

///|
fn run_128() -> V {
  call(global("globalThis"), "dispatchEvent", [
    construct(global("CustomEvent"), [
      value("moondesk-browser-evidence-status"),
      object([
        (
          "detail",
          object([
            ("protocol", value("moondesk-browser-host-v1")),
            ("state", value("persisted")),
          ]),
        ),
      ]),
    ]),
  ])
}

///|
fn run_129() -> V {
  value(
    !equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"mooncode-developer-browser\"]"),
          ]),
          "dataset",
        ),
        "evidenceState",
      ),
      value("persisted"),
    ),
  )
}

///|
fn run_130() -> V {
  call(global("globalThis"), "dispatchEvent", [
    construct(global("CustomEvent"), [
      value("moondesk-browser-evidence-status"),
      object([
        (
          "detail",
          object([
            ("protocol", value("moondesk-browser-host-v1")),
            ("state", value("failed")),
            ("reason", value("fixture persistence failure")),
          ]),
        ),
      ]),
    ]),
  ])
}

///|
fn run_131() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"mooncode-developer-browser-evidence-status\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("Evidence not persisted")],
  )
}

///|
fn run_132() -> V {
  call(global("globalThis"), "dispatchEvent", [
    construct(global("CustomEvent"), [
      value("moondesk-browser-evidence-status"),
      object([
        (
          "detail",
          object([
            ("protocol", value("moondesk-browser-host-v1")),
            ("state", value("persisted")),
            ("hostReceiptId", value("fixture-host-receipt")),
            ("evidenceRef", value("book://evidence/browser/fixture.json")),
          ]),
        ),
      ]),
    ]),
  ])
}

///|
fn run_133() -> V {
  call(global("globalThis"), "dispatchEvent", [
    construct(global("CustomEvent"), [
      value("moondesk-browser-host-status"),
      object([
        (
          "detail",
          object([
            ("protocol", value("moondesk-browser-host-v1")),
            ("state", value("restarted")),
            ("label", value("Browser host restarted")),
          ]),
        ),
      ]),
    ]),
  ])
}

///|
fn run_134() -> V {
  and_then(
    value(
      equal(
        get(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"mooncode-developer-browser\"]"),
            ]),
            "dataset",
          ),
          "evidenceState",
        ),
        value("not-persisted"),
      ),
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value(
              "[data-testid=\"mooncode-developer-browser-evidence-status\"]",
            ),
          ]),
          "textContent",
        ),
        "includes",
        [value("not persisted")],
      )
    },
  )
}

///|
fn run_135(packet : V) -> V {
  call(
    invoke(global("fetch"), [
      value("/api/mooncode/comparisons"),
      object([
        ("method", value("POST")),
        ("headers", object([("content-type", value("application/json"))])),
        (
          "body",
          call(global("JSON"), "stringify", [
            object([
              ("contract", value("moondesk.mooncode_comparison.v1")),
              ("id", value("comparison-browser-smoke")),
              ("workspace_id", value("book-research-alpha")),
              ("context_path", value("book/site/generated/index.html")),
              (
                "baseline_request_digest",
                value("sha256:" + text(binding(packet, 0))),
              ),
              ("goal", value("Verify the durable comparison workspace")),
              (
                "sessions",
                list([
                  object([
                    ("label", value("A")),
                    ("id", value("compare-session-a")),
                    ("status", value("running")),
                    ("event_count", value(2.0)),
                  ]),
                  object([
                    ("label", value("B")),
                    ("id", value("compare-session-b")),
                    ("status", value("queued")),
                    ("event_count", value(1.0)),
                  ]),
                ]),
              ),
              ("selected_branch", value("")),
            ]),
          ]),
        ),
      ]),
    ]),
    "then",
    [
      value((response : V) => {
        promise(() => {
          object([
            ("status", get(response, "status")),
            ("body", wait(() => call(response, "json", []))),
          ])
        })
      }),
    ],
  )
}

///|
fn run_136() -> V {
  method_if(
    call(global("document"), "querySelector", [
      value("[data-developer-tool-tab=\"compare\"]"),
    ]),
    "click",
    [],
  )
}

///|
fn run_137() -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"mooncode-developer-compare-submit\"]"),
          ]),
          "dataset",
        ),
        "compareReady",
      ),
      value("true"),
    ),
  )
}

///|
fn run_138() -> V {
  and_then(
    value(
      equal(
        get(
          call(global("document"), "querySelectorAll", [
            value(".mooncode-compare-result"),
          ]),
          "length",
        ),
        value(2.0),
      ),
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"mooncode-developer-compare-status\"]"),
          ]),
          "textContent",
        ),
        "includes",
        [value("durable comparison")],
      )
    },
  )
}

///|
fn run_139() -> V {
  call(global("document"), "querySelector", [
    value("[data-testid=\"desk-mode\"]"),
  ])
}

///|
fn run_140() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [value(".desk-file-table")]),
      "classList",
    ),
    "contains",
    [value("density-comfortable")],
  )
}

///|
fn run_141() -> V {
  alternative(
    get(
      method_if(
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-file-row\"]"),
        ]),
        "getBoundingClientRect",
        [],
      ),
      "height",
    ),
    () => value(0.0),
  )
}

///|
fn run_142() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [value(".desk-file-table")]),
      "classList",
    ),
    "contains",
    [value("density-compact")],
  )
}

///|
fn run_143() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-density-compact\"]"),
      ]),
      "classList",
    ),
    "contains",
    [value("active")],
  )
}

///|
fn run_144(packet : V) -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [value(".desk-location-meta")]),
      "textContent",
    ),
    "includes",
    [binding(packet, 0)],
  )
}

///|
fn run_145() -> V {
  and_then(
    and_then(
      method_if(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-details\"]"),
          ]),
          "textContent",
        ),
        "includes",
        [value("Selection")],
      ),
      () => {
        method_if(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"desk-details\"]"),
            ]),
            "textContent",
          ),
          "includes",
          [value("folders")],
        )
      },
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-details\"]"),
          ]),
          "textContent",
        ),
        "includes",
        [value("Total Size")],
      )
    },
  )
}

///|
fn run_146() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-preview\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("Alpha Desk")],
  )
}

///|
fn run_147() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-reveal-selection\"]"),
      ]),
    )),
  )
}

///|
fn run_148() -> V {
  let details = call(global("document"), "querySelector", [
    value("[data-testid=\"desk-selection-technical-details\"]"),
  ])

  object([
    ("open", value(equal(get(details, "open"), value(true)))),
    ("visibleText", or_else(get(details, "innerText"), () => value(""))),
    ("allText", or_else(get(details, "textContent"), () => value(""))),
  ])
}

///|
fn run_149() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-selection-technical-details\"]"),
      ]),
      "innerText",
    ),
    "includes",
    [value("Source area")],
  )
}

///|
fn run_150() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-details\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("copied path wiki/index.md")],
  )
}

///|
fn run_151() -> V {
  call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[data-testid=\"desk-favorite-row\"]"),
          ]),
        ),
      ]),
    ),
    "some",
    [
      value((row : V) => {
        value(equal(get(get(row, "dataset"), "path"), value("wiki/index.md")))
      }),
    ],
  )
}

///|
fn run_152() -> V {
  and_then(
    value(
      !truth(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-up\"]"),
          ]),
          "disabled",
        ),
      ),
    ),
    () => {
      value(
        !truth(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"desk-root\"]"),
            ]),
            "disabled",
          ),
        ),
      )
    },
  )
}

///|
fn run_153() -> V {
  and_then(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-up\"]"),
      ]),
      "disabled",
    ),
    () => {
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-root\"]"),
        ]),
        "disabled",
      )
    },
  )
}

///|
fn run_154() -> V {
  let status = call(global("document"), "querySelector", [
    value(".desk-create-status"),
  ])

  object([
    (
      "role",
      or_else(method_if(status, "getAttribute", [value("role")]), () => {
        value("")
      }),
    ),
    (
      "live",
      or_else(method_if(status, "getAttribute", [value("aria-live")]), () => {
        value("")
      }),
    ),
  ])
}

///|
fn run_155() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [value(".desk-location-meta")]),
      "textContent",
    ),
    "includes",
    [value("No selection")],
  )
}

///|
fn run_156() -> V {
  value(
    !truth(
      call(
        alternative(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"desk-preview\"]"),
            ]),
            "textContent",
          ),
          () => value(""),
        ),
        "includes",
        [value("Alpha Desk")],
      ),
    ),
  )
}

///|
fn run_157() -> V {
  value(
    !truth(
      call(
        alternative(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"desk-details\"]"),
            ]),
            "textContent",
          ),
          () => value(""),
        ),
        "includes",
        [value("index.md")],
      ),
    ),
  )
}

///|
fn run_158() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-reveal-current-directory\"]"),
      ]),
    )),
  )
}

///|
fn run_159() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [value(".desk-browser-head h2")]),
      "textContent",
    ),
    "includes",
    [value("wiki/browser-created")],
  )
}

///|
fn run_160() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-empty-folder\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("This folder is empty")],
  )
}

///|
fn run_161() -> V {
  value(
    !truth(
      call(
        alternative(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"desk-empty-folder\"]"),
            ]),
            "textContent",
          ),
          () => value(""),
        ),
        "includes",
        [value("No virtual files loaded")],
      ),
    ),
  )
}

///|
fn run_162() -> V {
  object([
    (
      "deskStatus",
      or_else(
        get(
          call(global("document"), "querySelector", [
            value(".desk-create-status"),
          ]),
          "textContent",
        ),
        () => value(""),
      ),
    ),
    (
      "inboxStatus",
      or_else(
        get(
          call(global("document"), "querySelector", [value(".inbox-status")]),
          "textContent",
        ),
        () => value(""),
      ),
    ),
    (
      "visibleMode",
      if truth(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-mode\"]"),
          ]),
        ) {
        value("desk")
      } else {
        value("other")
      },
    ),
    (
      "queued",
      or_else(
        get(
          get(get(global("window"), "__moondeskImportState"), "queue"),
          "length",
        ),
        () => value(-number(value(1.0))),
      ),
    ),
  ])
}

///|
fn run_163() -> V {
  value(
    !(!truth(
      call(
        list(
          spread([
            as_array(
              call(global("document"), "querySelectorAll", [
                value("[data-testid=\"desk-inline-rename\"]"),
              ]),
            ),
          ]),
        ),
        "find",
        [
          value((input : V) => {
            value(
              equal(
                get(get(input, "dataset"), "path"),
                value("wiki/browser-created/rename-browser.md"),
              ),
            )
          }),
        ],
      ),
    )),
  )
}

///|
fn run_164() -> V {
  or_else(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-details\"]"),
      ]),
      "textContent",
    ),
    () => value(""),
  )
}

///|
fn run_165() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-details\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("copied wiki/browser-created/daily-browser.md")],
  )
}

///|
fn run_166() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [value(".desk-browser-head h2")]),
      "textContent",
    ),
    "includes",
    [value("wiki/browser-created/browser-target")],
  )
}

///|
fn run_167() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-details\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("cut wiki/browser-created/browser-target/cut-source.md")],
  )
}

///|
fn run_168() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [value(".desk-browser-head h2")]),
      "textContent",
    ),
    "includes",
    [value("wiki/browser-created/browser-target/cut-target")],
  )
}

///|
fn run_169() -> V {
  value(
    !truth(
      call(
        list(
          spread([
            as_array(
              call(global("document"), "querySelectorAll", [
                value("[data-testid=\"desk-file-row\"]"),
              ]),
            ),
          ]),
        ),
        "some",
        [
          value((row : V) => {
            value(
              equal(
                get(get(row, "dataset"), "path"),
                value(
                  "wiki/browser-created/browser-target/cut-target/cut-source.md",
                ),
              ),
            )
          }),
        ],
      ),
    ),
  )
}

///|
fn run_170() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"desk-preview\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("Beta Desk")],
  )
}

///|
fn run_171() -> V {
  object([
    ("width", global("innerWidth")),
    ("height", global("innerHeight")),
    ("devicePixelRatio", global("devicePixelRatio")),
  ])
}

///|
fn run_172() -> V {
  promise(() => {
    ignore(invoke(global("scrollTo"), [value(0.0), value(0.0)]))
    for
      element in entries(
        call(global("document"), "querySelectorAll", [
          value(".desk-sidebar,.desk-browser,.desk-details,.desk-file-table"),
        ]),
      ) {
      ignore(put(element, "scrollTop", value(0.0)))
      ignore(put(element, "scrollLeft", value(0.0)))
    }
    ignore(
      wait(() => {
        construct(global("Promise"), [
          value((resolve_ : V) => {
            invoke(global("requestAnimationFrame"), [
              value(() => invoke(global("requestAnimationFrame"), [resolve_])),
            ])
          }),
        ])
      }),
    )
    missing
  })
}

///|
fn run_173() -> V {
  object([
    ("width", get(global("window"), "innerWidth")),
    ("height", get(global("window"), "innerHeight")),
    (
      "compactPrimaryVisible",
      invoke(
        value(() => {
          let control = call(global("document"), "querySelector", [
            value(".primary-nav-compact summary"),
          ])

          if !truth(control) {
            return value(false)
          }
          let style = invoke(global("getComputedStyle"), [control])

          let rect = call(control, "getBoundingClientRect", [])

          and_then(
            and_then(
              and_then(value(!equal(get(style, "display"), value("none"))), () => {
                value(!equal(get(style, "visibility"), value("hidden")))
              }),
              () => value(number(get(rect, "width")) > number(value(0.0))),
            ),
            () => value(number(get(rect, "height")) > number(value(0.0))),
          )
        }),
        [],
      ),
    ),
    (
      "compactPrimaryFocusable",
      invoke(
        value(() => {
          let control = call(global("document"), "querySelector", [
            value(".primary-nav-compact summary"),
          ])

          if !truth(control) {
            return value(false)
          }
          ignore(call(control, "focus", []))
          value(equal(get(global("document"), "activeElement"), control))
        }),
        [],
      ),
    ),
  ])
}
