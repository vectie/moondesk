///|
fn run_phase7_editing_231() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"office-editor\"]"),
      ]),
    )),
  )
}

///|
fn run_phase7_editing_232() -> V {
  let fixture = call(global("document"), "createElement", [value("div")])

  ignore(put(fixture, "id", value("markdown-route-runtime-proof")))
  ignore(put(fixture, "className", value("mooncode-markdown")))
  let source = call(global("document"), "createElement", [value("pre")])

  ignore(
    put(get(source, "dataset"), "testid", value("mooncode-markdown-source")),
  )
  ignore(
    put(
      source,
      "textContent",
      value(
        "# Runtime proof\n\n**safe** [unsafe](javascript:alert(1))\n\n```moonbit\nfn proof() {}\n```\n\n| Check | State |\n| --- | --- |\n| route | split |",
      ),
    ),
  )
  ignore(call(fixture, "append", [source]))
  ignore(
    method_if(
      call(global("document"), "querySelector", [value("#app")]),
      "append",
      [fixture],
    ),
  )
  missing
}

///|
fn run_phase7_editing_233() -> V {
  let fixture = call(global("document"), "querySelector", [
    value("#markdown-route-runtime-proof"),
  ])

  and_then(
    and_then(
      and_then(
        and_then(
          value(
            equal(
              get(get(fixture, "dataset"), "markdownEnhanced"),
              value("true"),
            ),
          ),
          () => {
            value(
              equal(
                get(
                  call(fixture, "querySelector", [value("h1")]),
                  "textContent",
                ),
                value("Runtime proof"),
              ),
            )
          },
        ),
        () => {
          method_if(
            get(
              call(fixture, "querySelector", [
                value("[data-testid=\"mooncode-code-block\"] code"),
              ]),
              "textContent",
            ),
            "includes",
            [value("fn proof")],
          )
        },
      ),
      () => {
        value(
          equal(
            get(
              call(fixture, "querySelector", [value("table tbody td")]),
              "textContent",
            ),
            value("route"),
          ),
        )
      },
    ),
    () => {
      value(
        !truth(
          call(fixture, "querySelector", [
            value("script, a[href^=\"javascript:\"]"),
          ]),
        ),
      )
    },
  )
}

///|
fn run_phase7_editing_234() -> V {
  method_if(
    call(global("document"), "querySelector", [
      value("#markdown-route-runtime-proof"),
    ]),
    "remove",
    [],
  )
}

///|
fn run_phase7_editing_235() -> V {
  let editors = call(global("document"), "querySelector", [
    value("[data-testid=\"mooncode-workspace-editors\"]"),
  ])

  if instance(editors, global("HTMLDetailsElement")) {
    ignore(put(editors, "open", value(true)))
  }
  missing
}

///|
fn run_phase7_editing_236() -> V {
  and_then(
    value(
      number(
        get(
          method_if(
            call(global("document"), "querySelector", [
              value("[data-testid=\"source-editor\"]"),
            ]),
            "getBoundingClientRect",
            [],
          ),
          "width",
        ),
      ) >
      number(value(280.0)),
    ),
    () => {
      value(
        number(
          get(
            method_if(
              call(global("document"), "querySelector", [
                value("[data-testid=\"office-editor\"]"),
              ]),
              "getBoundingClientRect",
              [],
            ),
            "width",
          ),
        ) >
        number(value(280.0)),
      )
    },
  )
}

///|
fn run_phase7_editing_237() -> V {
  let source = method_if(
    call(global("document"), "querySelector", [
      value("[data-testid=\"source-editor\"]"),
    ]),
    "getBoundingClientRect",
    [],
  )

  let splitter = method_if(
    call(global("document"), "querySelector", [
      value("[data-testid=\"workspace-editor-splitter\"]"),
    ]),
    "getBoundingClientRect",
    [],
  )

  let office = method_if(
    call(global("document"), "querySelector", [
      value("[data-testid=\"office-editor\"]"),
    ]),
    "getBoundingClientRect",
    [],
  )
  if (truth(source) && truth(splitter)) && truth(office) {
    object([
      ("sourceRight", get(source, "right")),
      ("splitterLeft", get(splitter, "left")),
      ("splitterRight", get(splitter, "right")),
      ("officeLeft", get(office, "left")),
      ("sourceWidth", get(source, "width")),
      ("officeWidth", get(office, "width")),
    ])
  } else {
    null_value
  }
}

///|
fn run_phase7_editing_238() -> V {
  let splitter = call(global("document"), "querySelector", [
    value("[data-testid=\"workspace-editor-splitter\"]"),
  ])

  ignore(method_if(splitter, "focus", []))
  ignore(
    method_if(splitter, "dispatchEvent", [
      construct(global("KeyboardEvent"), [
        value("keydown"),
        object([("key", value("ArrowRight")), ("bubbles", value(true))]),
      ]),
    ]),
  )
  missing
}

///|
fn run_phase7_editing_239(packet : V) -> V {
  value(
    number(
      get(
        method_if(
          call(global("document"), "querySelector", [
            value("[data-testid=\"source-editor\"]"),
          ]),
          "getBoundingClientRect",
          [],
        ),
        "width",
      ),
    ) >
    number(binding(packet, 0)),
  )
}

///|
fn run_phase7_editing_240() -> V {
  and_then(
    value(
      !equal(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"office-text\"]"),
          ]),
          "value",
        ),
        missing,
      ),
    ),
    () => {
      value(
        !truth(
          method_if(
            get(
              call(global("document"), "querySelector", [
                value("[data-testid=\"office-status\"]"),
              ]),
              "textContent",
            ),
            "includes",
            [value("Opening")],
          ),
        ),
      )
    },
  )
}

///|
fn run_phase7_editing_241(packet : V) -> V {
  value(
    number(
      get(
        call(global("document"), "querySelectorAll", [binding(packet, 0)]),
        "length",
      ),
    ) >=
    number(value(2.0)),
  )
}

///|
fn run_phase7_editing_242(packet : V) -> V {
  and_then(
    value(
      equal(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"office-text\"]"),
          ]),
          "value",
        ),
        binding(packet, 0),
      ),
    ),
    () => {
      value(
        !truth(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"office-save\"]"),
            ]),
            "disabled",
          ),
        ),
      )
    },
  )
}

///|
fn run_phase7_editing_243() -> V {
  let status = alternative(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"office-status\"]"),
      ]),
      "textContent",
    ),
    () => value(""),
  )
  if truth(call(status, "includes", [value("Saved Office bytes")])) {
    value(true)
  } else {
    object([("pass", value(false)), ("status", status)])
  }
}

///|
fn run_phase7_editing_244() -> V {
  let link = call(global("document"), "querySelector", [
    value("[data-testid=\"office-export\"]"),
  ])

  object([
    ("href", alternative(get(link, "href"), () => value(""))),
    ("download", alternative(get(link, "download"), () => value(""))),
  ])
}

///|
fn run_phase7_editing_245() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"office-status\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("Closed")],
  )
}

///|
fn run_phase7_editing_246(packet : V) -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"office-text\"]"),
        ]),
        "value",
      ),
      binding(packet, 0),
    ),
  )
}

///|
fn run_phase7_editing_247() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-editor-input\"]"),
      ]),
      "value",
    ),
    "includes",
    [value("before")],
  )
}

///|
fn run_phase7_editing_248() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-semantic-results\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("MoonBit compiler: 0 errors")],
  )
}

///|
fn run_phase7_editing_249() -> V {
  let editor = call(global("document"), "querySelector", [
    value("[data-testid=\"source-editor-input\"]"),
  ])

  let call_ = call(get(editor, "value"), "indexOf", [value("shared_helper")])

  ignore(call(editor, "focus", []))
  ignore(
    call(editor, "setSelectionRange", [
      call_,
      add(call_, get(value("shared_helper"), "length")),
    ]),
  )
  missing
}

///|
fn run_phase7_editing_250() -> V {
  and_then(
    method_if(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"source-editor-input\"]"),
        ]),
        "value",
      ),
      "includes",
      [value("println(\"helper\")")],
    ),
    () => {
      value(
        equal(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"source-path\"]"),
            ]),
            "value",
          ),
          value("helper.mbt"),
        ),
      )
    },
  )
}

///|
fn run_phase7_editing_251() -> V {
  let editor = call(global("document"), "querySelector", [
    value("[data-testid=\"source-editor-input\"]"),
  ])

  let definition = call(get(editor, "value"), "indexOf", [
    value("shared_helper"),
  ])

  ignore(call(editor, "focus", []))
  ignore(
    call(editor, "setSelectionRange", [
      definition,
      add(definition, get(value("shared_helper"), "length")),
    ]),
  )
  missing
}

///|
fn run_phase7_editing_252() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-semantic-results\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("main.mbt:")],
  )
}

///|
fn run_phase7_editing_253() -> V {
  let editor = call(global("document"), "querySelector", [
    value("[data-testid=\"source-editor-input\"]"),
  ])
  let canvas = call(global("document"), "querySelector", [
    value("[data-testid=\"source-canvas\"] .CodeMirror"),
  ])
  and_then(and_then(editor, () => canvas), () => {
    let labels = entries(
      call(canvas, "querySelectorAll", [
        value(".CodeMirror-code .CodeMirror-linenumber"),
      ]),
    )
    let count = number(
      get(call(get(editor, "value"), "split", [value("\n")]), "length"),
    )
    guard labels.length() > 0 else { return value(false) }
    let start = number(get(labels[0], "textContent"))
    value(
      start >= 1 &&
      labels
      .mapi((i, label) => {
        let line = number(get(label, "textContent"))
        line == start + i.to_double() && line <= count
      })
      .all(valid => valid),
    )
  })
}

///|
fn run_phase7_editing_254() -> V {
  let editor = call(global("document"), "querySelector", [
    value("[data-testid=\"source-editor-input\"]"),
  ])

  and_then(
    value(
      equal(
        method_if(get(editor, "value"), "slice", [
          get(editor, "selectionStart"),
          get(editor, "selectionEnd"),
        ]),
        value("same_file"),
      ),
    ),
    () => {
      value(
        equal(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"source-find-result\"]"),
            ]),
            "textContent",
          ),
          value("1/1 matches"),
        ),
      )
    },
  )
}

///|
fn run_phase7_editing_255() -> V {
  let editor = call(global("document"), "querySelector", [
    value("[data-testid=\"source-editor-input\"]"),
  ])

  ignore(method_if(editor, "focus", []))
  ignore(
    method_if(editor, "setSelectionRange", [
      value(0.0),
      get(get(editor, "value"), "length"),
    ]),
  )
  ignore(
    method_if(editor, "dispatchEvent", [
      construct(global("KeyboardEvent"), [
        value("keydown"),
        object([("key", value("Tab")), ("bubbles", value(true))]),
      ]),
    ]),
  )
  missing
}

///|
fn run_phase7_editing_256() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-editor-input\"]"),
      ]),
      "value",
    ),
    "startsWith",
    [value("  fn same_file")],
  )
}

///|
fn run_phase7_editing_257() -> V {
  method_if(
    call(global("document"), "querySelector", [
      value("[data-testid=\"source-editor-input\"]"),
    ]),
    "dispatchEvent",
    [
      construct(global("KeyboardEvent"), [
        value("keydown"),
        object([
          ("key", value("Tab")),
          ("shiftKey", value(true)),
          ("bubbles", value(true)),
        ]),
      ]),
    ],
  )
}

///|
fn run_phase7_editing_258() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-editor-input\"]"),
      ]),
      "value",
    ),
    "startsWith",
    [value("fn same_file")],
  )
}

///|
fn run_phase7_editing_259() -> V {
  let editor = call(global("document"), "querySelector", [
    value("[data-testid=\"source-editor-input\"]"),
  ])

  ignore(method_if(editor, "focus", []))
  ignore(method_if(editor, "setSelectionRange", [value(0.0), value(0.0)]))
  ignore(
    method_if(editor, "dispatchEvent", [
      construct(global("KeyboardEvent"), [
        value("keydown"),
        object([("key", value("Tab")), ("bubbles", value(true))]),
      ]),
    ]),
  )
  missing
}

///|
fn run_phase7_editing_260() -> V {
  and_then(
    method_if(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"source-editor-input\"]"),
        ]),
        "value",
      ),
      "startsWith",
      [value("  fn same_file")],
    ),
    () => {
      value(
        !truth(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"source-discard\"]"),
            ]),
            "disabled",
          ),
        ),
      )
    },
  )
}

///|
fn run_phase7_editing_261() -> V {
  and_then(
    method_if(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"source-editor-input\"]"),
        ]),
        "value",
      ),
      "includes",
      [value("direct first")],
    ),
    () => {
      value(
        !truth(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"source-save\"]"),
            ]),
            "disabled",
          ),
        ),
      )
    },
  )
}

///|
fn run_phase7_editing_262() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-status\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("Saved")],
  )
}

///|
fn run_phase7_editing_263() -> V {
  and_then(
    method_if(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"source-editor-input\"]"),
        ]),
        "value",
      ),
      "includes",
      [value("dirty preserved")],
    ),
    () => {
      value(
        !truth(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"source-save\"]"),
            ]),
            "disabled",
          ),
        ),
      )
    },
  )
}

///|
fn run_phase7_editing_264() -> V {
  method_if(
    method_if(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"source-status\"]"),
        ]),
        "textContent",
      ),
      "toLowerCase",
      [],
    ),
    "includes",
    [value("changed")],
  )
}

///|
fn run_phase7_editing_265() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-editor-input\"]"),
      ]),
      "value",
    ),
    "includes",
    [value("dirty preserved")],
  )
}

///|
fn run_phase7_editing_266() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-editor-input\"]"),
      ]),
      "value",
    ),
    "includes",
    [value("external")],
  )
}

///|
fn run_phase7_editing_267() -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelectorAll", [
          value("[data-testid=\"source-tabs\"] [role=\"tab\"]"),
        ]),
        "length",
      ),
      value(2.0),
    ),
  )
}

///|
fn run_phase7_editing_268() -> V {
  method_if(
    call(global("document"), "querySelector", [
      value("[data-testid=\"source-tab-main.mbt\"]"),
    ]),
    "click",
    [],
  )
}

///|
fn run_phase7_editing_269() -> V {
  value(
    !equal(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-canvas\"] .CodeMirror-code .cm-keyword"),
      ]),
      null_value,
    ),
  )
}

///|
fn run_phase7_editing_270() -> V {
  let editor = call(global("document"), "querySelector", [
    value("[data-testid=\"source-editor-input\"]"),
  ])

  let caret = add(
    call(get(editor, "value"), "lastIndexOf", [value("hel")]),
    value(3.0),
  )

  ignore(call(editor, "focus", []))
  ignore(call(editor, "setSelectionRange", [caret, caret]))
  ignore(
    call(editor, "dispatchEvent", [
      construct(global("KeyboardEvent"), [
        value("keydown"),
        object([
          ("code", value("Space")),
          ("key", value(" ")),
          ("ctrlKey", value(true)),
          ("bubbles", value(true)),
        ]),
      ]),
    ]),
  )
  missing
}

///|
fn run_phase7_editing_271() -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"source-completions\"].is-open button"),
        ]),
        "textContent",
      ),
      value("helper"),
    ),
  )
}

///|
fn run_phase7_editing_272() -> V {
  method_if(
    call(global("document"), "querySelector", [
      value("[data-testid=\"source-editor-input\"]"),
    ]),
    "dispatchEvent",
    [
      construct(global("KeyboardEvent"), [
        value("keydown"),
        object([("key", value("Enter")), ("bubbles", value(true))]),
      ]),
    ],
  )
}

///|
fn run_phase7_editing_273() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-editor-input\"]"),
      ]),
      "value",
    ),
    "includes",
    [value("fn main { helper }")],
  )
}

///|
fn run_phase7_editing_274() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-local-diagnostics\"]"),
      ]),
      "textContent",
    ),
    "includes",
    [value("unmatched")],
  )
}

///|
fn run_phase7_editing_275() -> V {
  let editor = call(global("document"), "querySelector", [
    value("[data-testid=\"source-editor-input\"]"),
  ])

  let call_ = call(get(editor, "value"), "lastIndexOf", [value("helper")])

  ignore(call(editor, "focus", []))
  ignore(call(editor, "setSelectionRange", [call_, add(call_, value(6.0))]))
  ignore(
    call(editor, "dispatchEvent", [
      construct(global("KeyboardEvent"), [
        value("keydown"),
        object([("key", value("F12")), ("bubbles", value(true))]),
      ]),
    ]),
  )
  missing
}

///|
fn run_phase7_editing_276() -> V {
  let editor = call(global("document"), "querySelector", [
    value("[data-testid=\"source-editor-input\"]"),
  ])

  value(
    equal(
      get(editor, "selectionStart"),
      method_if(get(editor, "value"), "indexOf", [value("helper")]),
    ),
  )
}

///|
fn run_phase7_editing_277() -> V {
  value(
    !equal(
      call(global("document"), "querySelector", [
        value("[data-testid=\"mooncode-evidence\"]"),
      ]),
      null_value,
    ),
  )
}

///|
fn run_phase7_editing_278() -> V {
  value(
    !(!truth(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-open\"]"),
      ]),
    )),
  )
}

///|
fn run_phase7_editing_279() -> V {
  method_if(
    get(
      call(global("document"), "querySelector", [
        value("[data-testid=\"source-editor-input\"]"),
      ]),
      "value",
    ),
    "includes",
    [value("MoonCode edited")],
  )
}

///|
fn run_phase7_editing_280(packet : V) -> V {
  and_then(
    method_if(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"source-editor-input\"]"),
        ]),
        "value",
      ),
      "includes",
      [binding(packet, 0)],
    ),
    () => {
      value(
        !truth(
          get(
            call(global("document"), "querySelector", [
              value("[data-testid=\"source-save\"]"),
            ]),
            "disabled",
          ),
        ),
      )
    },
  )
}

///|
fn run_phase7_editing_281() -> V {
  value(
    number(get(get(global("document"), "documentElement"), "scrollWidth")) <=
    number(get(get(global("document"), "documentElement"), "clientWidth")),
  )
}
