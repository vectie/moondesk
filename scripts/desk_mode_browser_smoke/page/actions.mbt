///|
fn click_test_id_23(packet : V) -> V {
  let el = call(global("document"), "querySelector", [
    value("[data-testid=" + text(binding(packet, 0)) + "]"),
  ])

  if !truth(el) {
    return value(false)
  }
  ignore(call(el, "click", []))
  value(true)
}

///|
fn set_input_by_placeholder_24(packet : V) -> V {
  promise(() => {
    let el = call(
      list(
        spread([
          as_array(
            call(global("document"), "querySelectorAll", [
              value("input, textarea"),
            ]),
          ),
        ]),
      ),
      "find",
      [
        value((input : V) => {
          value(
            equal(
              call(input, "getAttribute", [value("placeholder")]),
              binding(packet, 0),
            ),
          )
        }),
      ],
    )

    if !truth(el) {
      return value(false)
    }
    ignore(call(el, "focus", []))
    ignore(put(el, "value", binding(packet, 1)))
    ignore(
      call(el, "dispatchEvent", [
        construct(global("InputEvent"), [
          value("input"),
          object([
            ("bubbles", value(true)),
            ("inputType", value("insertText")),
            ("data", binding(packet, 2)),
          ]),
        ]),
      ]),
    )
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
    let settled = call(
      list(
        spread([
          as_array(
            call(global("document"), "querySelectorAll", [
              value("input, textarea"),
            ]),
          ),
        ]),
      ),
      "find",
      [
        value((input : V) => {
          value(
            equal(
              call(input, "getAttribute", [value("placeholder")]),
              binding(packet, 3),
            ),
          )
        }),
      ],
    )

    value(equal(get(settled, "value"), binding(packet, 4)))
  })
}

///|
fn pointer_click_test_id_25(packet : V) -> V {
  let el = call(global("document"), "querySelector", [
    value("[data-testid=" + text(binding(packet, 0)) + "]"),
  ])

  if !truth(el) {
    return null_value
  }
  let rect = call(el, "getBoundingClientRect", [])

  object([
    (
      "x",
      add(
        get(rect, "left"),
        value(number(get(rect, "width")) / number(value(2.0))),
      ),
    ),
    (
      "y",
      add(
        get(rect, "top"),
        value(number(get(rect, "height")) / number(value(2.0))),
      ),
    ),
  ])
}

///|
fn open_details_test_id_26(packet : V) -> V {
  let el = call(global("document"), "querySelector", [
    value("[data-testid=" + text(binding(packet, 0)) + "]"),
  ])

  if !instance(el, global("HTMLDetailsElement")) {
    return value(false)
  }
  if !truth(get(el, "open")) {
    ignore(
      method_if(
        call(el, "querySelector", [value(":scope > summary")]),
        "click",
        [],
      ),
    )
  }
  get(el, "open")
}

///|
fn close_details_test_id_27(packet : V) -> V {
  let el = call(global("document"), "querySelector", [
    value("[data-testid=" + text(binding(packet, 0)) + "]"),
  ])

  if !instance(el, global("HTMLDetailsElement")) {
    return value(false)
  }
  if truth(get(el, "open")) {
    ignore(
      method_if(
        call(el, "querySelector", [value(":scope > summary")]),
        "click",
        [],
      ),
    )
  }
  value(!truth(get(el, "open")))
}

///|
fn key_down_file_list_28(packet : V) -> V {
  let el = call(global("document"), "querySelector", [
    value("[data-testid=\"desk-file-list\"]"),
  ])

  if !truth(el) {
    return value(false)
  }
  ignore(call(el, "focus", []))
  ignore(
    call(el, "dispatchEvent", [
      construct(global("KeyboardEvent"), [
        value("keydown"),
        object([
          ("bubbles", value(true)),
          ("cancelable", value(true)),
          ("key", binding(packet, 0)),
          ("ctrlKey", binding(packet, 1)),
          ("metaKey", binding(packet, 2)),
          ("shiftKey", binding(packet, 3)),
        ]),
      ]),
    ]),
  )
  value(true)
}

///|
fn set_input_by_test_id_29(packet : V) -> V {
  let el = call(global("document"), "querySelector", [
    value("[data-testid=" + text(binding(packet, 0)) + "]"),
  ])

  if !truth(el) {
    return value(false)
  }
  ignore(call(el, "focus", []))
  ignore(put(el, "value", binding(packet, 1)))
  ignore(
    call(el, "dispatchEvent", [
      construct(global("InputEvent"), [
        value("input"),
        object([
          ("bubbles", value(true)),
          ("inputType", value("insertText")),
          ("data", binding(packet, 2)),
        ]),
      ]),
    ]),
  )
  value(true)
}

///|
fn key_down_input_by_test_id_30(packet : V) -> V {
  let el = call(global("document"), "querySelector", [
    value("[data-testid=" + text(binding(packet, 0)) + "]"),
  ])

  if !truth(el) {
    return value(false)
  }
  ignore(call(el, "focus", []))
  ignore(
    call(el, "dispatchEvent", [
      construct(global("KeyboardEvent"), [
        value("keydown"),
        object([
          ("bubbles", value(true)),
          ("cancelable", value(true)),
          ("key", binding(packet, 1)),
        ]),
      ]),
    ]),
  )
  value(true)
}

///|
fn set_inline_rename_31(packet : V) -> V {
  let el = call(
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
        value(equal(get(get(input, "dataset"), "path"), binding(packet, 0)))
      }),
    ],
  )

  if !truth(el) {
    return value(false)
  }
  ignore(call(el, "focus", []))
  ignore(put(el, "value", binding(packet, 1)))
  ignore(
    call(el, "dispatchEvent", [
      construct(global("InputEvent"), [
        value("input"),
        object([
          ("bubbles", value(true)),
          ("inputType", value("insertText")),
          ("data", binding(packet, 2)),
        ]),
      ]),
    ]),
  )
  value(true)
}

///|
fn key_down_inline_rename_32(packet : V) -> V {
  let el = call(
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
        value(equal(get(get(input, "dataset"), "path"), binding(packet, 0)))
      }),
    ],
  )

  if !truth(el) {
    return value(false)
  }
  ignore(call(el, "focus", []))
  ignore(
    call(el, "dispatchEvent", [
      construct(global("KeyboardEvent"), [
        value("keydown"),
        object([
          ("bubbles", value(true)),
          ("cancelable", value(true)),
          ("key", binding(packet, 1)),
        ]),
      ]),
    ]),
  )
  value(true)
}

///|
fn click_workspace_33(packet : V) -> V {
  let el = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[data-testid=\"desk-workspace-row\"]"),
          ]),
        ),
      ]),
    ),
    "find",
    [
      value((row : V) => {
        value(
          equal(get(get(row, "dataset"), "workspaceId"), binding(packet, 0)),
        )
      }),
    ],
  )

  if !truth(el) {
    return value(false)
  }
  ignore(call(el, "click", []))
  value(true)
}

///|
fn mouse_down_path_34(packet : V) -> V {
  let el = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[data-testid=\"desk-file-row\"]"),
          ]),
        ),
      ]),
    ),
    "find",
    [
      value((row : V) => {
        value(equal(get(get(row, "dataset"), "path"), binding(packet, 0)))
      }),
    ],
  )

  if !truth(el) {
    return value(false)
  }
  ignore(
    call(el, "dispatchEvent", [
      construct(global("MouseEvent"), [
        value("mousedown"),
        object([
          ("bubbles", value(true)),
          ("button", value(0.0)),
          ("detail", value(1.0)),
          ("view", global("window")),
        ]),
      ]),
    ]),
  )
  value(true)
}

///|
fn double_click_path_35(packet : V) -> V {
  let el = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[data-testid=\"desk-file-row\"]"),
          ]),
        ),
      ]),
    ),
    "find",
    [
      value((row : V) => {
        value(equal(get(get(row, "dataset"), "path"), binding(packet, 0)))
      }),
    ],
  )

  if !truth(el) {
    return value(false)
  }
  ignore(
    call(el, "dispatchEvent", [
      construct(global("MouseEvent"), [
        value("mousedown"),
        object([
          ("bubbles", value(true)),
          ("button", value(0.0)),
          ("detail", value(1.0)),
          ("view", global("window")),
        ]),
      ]),
    ]),
  )
  ignore(
    call(el, "dispatchEvent", [
      construct(global("MouseEvent"), [
        value("dblclick"),
        object([
          ("bubbles", value(true)),
          ("button", value(0.0)),
          ("detail", value(2.0)),
          ("view", global("window")),
        ]),
      ]),
    ]),
  )
  value(true)
}

///|
fn click_details_button_36(packet : V) -> V {
  let details = call(global("document"), "querySelector", [
    value("[data-testid=\"desk-details\"]"),
  ])

  if !truth(details) {
    return value(false)
  }
  let button = call(
    list(
      spread([as_array(call(details, "querySelectorAll", [value("button")]))]),
    ),
    "find",
    [
      value((item : V) => {
        value(
          equal(call(get(item, "textContent"), "trim", []), binding(packet, 0)),
        )
      }),
    ],
  )

  if !truth(button) {
    return value(false)
  }
  ignore(call(button, "click", []))
  value(true)
}

///|
fn click_trash_row_37(packet : V) -> V {
  let row = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[data-testid=\"desk-trash-row\"]"),
          ]),
        ),
      ]),
    ),
    "find",
    [
      value((item : V) => {
        value(
          equal(get(get(item, "dataset"), "originalPath"), binding(packet, 0)),
        )
      }),
    ],
  )

  if !truth(row) {
    return value(false)
  }
  ignore(call(row, "click", []))
  value(true)
}

///|
fn import_text_file_through_desk_browser_38(packet : V) -> V {
  promise(() => {
    let workspace = call(global("document"), "querySelector", [
      value("[data-testid=\"desk-workspace-row\"].active"),
    ])

    let directory = or_else(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"desk-location-input\"]"),
        ]),
        "value",
      ),
      () => value(""),
    )

    let workspace_id = or_else(get(get(workspace, "dataset"), "workspaceId"), () => {
      value("")
    })

    if !truth(workspace_id) {
      return object([
        ("ok", value(false)),
        ("error", value("No active MoonBook")),
      ])
    }
    let response = wait(() => {
      invoke(global("fetch"), [
        add(
          add(
            value("/api/workspaces/"),
            invoke(global("encodeURIComponent"), [workspace_id]),
          ),
          value("/entries/import"),
        ),
        object([
          ("method", value("POST")),
          ("headers", object([("content-type", value("application/json"))])),
          (
            "body",
            call(global("JSON"), "stringify", [
              object([
                ("directory", directory),
                (
                  "files",
                  list([
                    object([
                      ("filename", binding(packet, 0)),
                      ("relative_path", binding(packet, 1)),
                      ("content", binding(packet, 2)),
                      ("content_type", value("text/plain")),
                      ("source", value("browser-smoke")),
                    ]),
                  ]),
                ),
              ]),
            ]),
          ),
        ]),
      ])
    })

    let body = wait(() => call(response, "text", []))

    if truth(get(response, "ok")) {
      ignore(
        method_if(
          call(global("document"), "querySelector", [
            value("[data-testid=\"desk-refresh\"]"),
          ]),
          "click",
          [],
        ),
      )
    }
    object([
      ("ok", get(response, "ok")),
      ("status", get(response, "status")),
      ("body", body),
    ])
  })
}

///|
fn trash_row_39(packet : V) -> V {
  call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[data-testid=\"desk-trash-row\"]"),
          ]),
        ),
      ]),
    ),
    "some",
    [
      value((row : V) => {
        value(
          equal(get(get(row, "dataset"), "originalPath"), binding(packet, 0)),
        )
      }),
    ],
  )
}

///|
fn row_exists_40(packet : V) -> V {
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
        value(equal(get(get(row, "dataset"), "path"), binding(packet, 0)))
      }),
    ],
  )
}

///|
fn wiki_row_exists_41(packet : V) -> V {
  call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[data-testid=\"wiki-tree-row\"]"),
          ]),
        ),
      ]),
    ),
    "some",
    [
      value((row : V) => {
        value(equal(get(get(row, "dataset"), "path"), binding(packet, 0)))
      }),
    ],
  )
}

///|
fn click_wiki_path_42(packet : V) -> V {
  let row = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("[data-testid=\"wiki-tree-row\"]"),
          ]),
        ),
      ]),
    ),
    "find",
    [
      value((item : V) => {
        value(equal(get(get(item, "dataset"), "path"), binding(packet, 0)))
      }),
    ],
  )

  if !truth(row) {
    return value(false)
  }
  ignore(call(row, "click", []))
  value(true)
}
