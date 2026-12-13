///|
fn read_repo_file(relative_path : V) -> V {
  call(fs, "readFileSync", [
    call(path, "join", [call(global("process"), "cwd", []), relative_path]),
    value("utf8"),
  ])
}

///|
fn verify_desk_style_imports() -> V {
  let runtime_files = list([
    value("ui/rabbita-desk/bootstrap.js"),
    value("ui/rabbita-desk/index.html"),
    value("ui/rabbita-desk/dist/index.html"),
    value("ui/rabbita-desk/styles.css"),
    value("ui/rabbita-desk/styles/product-shell.css"),
    value("ui/rabbita-desk/styles/mooncode.css"),
  ])

  let violations = list([])

  for file in entries(runtime_files) {
    let text_ = read_repo_file(file)

    if truth(call(text_, "includes", [value("moonsuite-theme.css")])) {
      ignore(
        call(violations, "push", [
          value(text(file) + " imports moonsuite-theme.css"),
        ]),
      )
    }
    if truth(call(text_, "includes", [value("--ms-")])) {
      ignore(
        call(violations, "push", [
          value(text(file) + " contains MoonSuite warm theme tokens"),
        ]),
      )
    }
  }
  ignore(
    assert_(
      value(equal(get(violations, "length"), value(0.0))),
      value(
        "Desk runtime CSS must stay neutral and avoid broad MoonSuite warm tokens: " +
        text(call(violations, "join", [value("; ")])),
      ),
    ),
  )
  missing
}

///|
async fn click_test_id(session : V, test_id : V) -> V {
  let ok = wait(() => {
    call(session, "evaluate", [
      probe(23, [call(global("JSON"), "stringify", [test_id])]),
    ])
  })

  ignore(assert_(ok, value("Missing clickable test id " + text(test_id))))
  missing
}

///|
pub async fn set_input_by_placeholder(
  session : V,
  placeholder : V,
  value_ : V,
) -> V {
  let ok = wait(() => {
    call(session, "evaluate", [
      probe(24, [placeholder, value_, value_, placeholder, value_]),
    ])
  })

  ignore(
    assert_(
      ok,
      value("Input did not settle for placeholder " + text(placeholder)),
    ),
  )
  missing
}

///|
pub async fn pointer_click_test_id(session : V, test_id : V) -> V {
  let point = wait(() => {
    call(session, "evaluate", [
      probe(25, [call(global("JSON"), "stringify", [test_id])]),
    ])
  })

  ignore(
    assert_(
      and_then(
        and_then(point, () => {
          call(global("Number"), "isFinite", [get(point, "x")])
        }),
        () => call(global("Number"), "isFinite", [get(point, "y")]),
      ),
      value("Missing pointer target " + text(test_id)),
    ),
  )
  ignore(
    wait(() => {
      call(session, "send", [
        value("Input.dispatchMouseEvent"),
        object([
          ("type", value("mouseMoved")),
          ("x", get(point, "x")),
          ("y", get(point, "y")),
        ]),
      ])
    }),
  )
  ignore(
    wait(() => {
      call(session, "send", [
        value("Input.dispatchMouseEvent"),
        object([
          ("type", value("mousePressed")),
          ("x", get(point, "x")),
          ("y", get(point, "y")),
          ("button", value("left")),
          ("clickCount", value(1.0)),
        ]),
      ])
    }),
  )
  ignore(
    wait(() => {
      call(session, "send", [
        value("Input.dispatchMouseEvent"),
        object([
          ("type", value("mouseReleased")),
          ("x", get(point, "x")),
          ("y", get(point, "y")),
          ("button", value("left")),
          ("clickCount", value(1.0)),
        ]),
      ])
    }),
  )
  missing
}

///|
async fn open_details_test_id(session : V, test_id : V) -> V {
  let opened = wait(() => {
    call(session, "evaluate", [
      probe(26, [call(global("JSON"), "stringify", [test_id])]),
    ])
  })

  ignore(
    assert_(opened, value("Missing or closed details test id " + text(test_id))),
  )
  missing
}

///|
async fn close_details_test_id(session : V, test_id : V) -> V {
  let closed = wait(() => {
    call(session, "evaluate", [
      probe(27, [call(global("JSON"), "stringify", [test_id])]),
    ])
  })

  ignore(
    assert_(closed, value("Missing or open details test id " + text(test_id))),
  )
  missing
}

///|
async fn key_down_file_list(session : V, key : V, argument_2 : V) -> V {
  let options = defaulted(argument_2, () => object([]))
  let ok = wait(() => {
    call(session, "evaluate", [
      probe(28, [
        key,
        get(options, "ctrlKey"),
        get(options, "metaKey"),
        get(options, "shiftKey"),
      ]),
    ])
  })

  ignore(assert_(ok, value("Missing Desk file list for key " + text(key))))
  missing
}

///|
async fn set_input_by_test_id(session : V, test_id : V, value_ : V) -> V {
  let ok = wait(() => {
    call(session, "evaluate", [
      probe(29, [call(global("JSON"), "stringify", [test_id]), value_, value_]),
    ])
  })

  ignore(assert_(ok, value("Missing input test id " + text(test_id))))
  missing
}

///|
async fn key_down_input_by_test_id(session : V, test_id : V, key : V) -> V {
  let ok = wait(() => {
    call(session, "evaluate", [
      probe(30, [call(global("JSON"), "stringify", [test_id]), key]),
    ])
  })

  ignore(
    assert_(
      ok,
      value("Missing input test id " + text(test_id) + " for key " + text(key)),
    ),
  )
  missing
}

///|
async fn set_inline_rename(session : V, target_path : V, value_ : V) -> V {
  let ok = wait(() => {
    call(session, "evaluate", [probe(31, [target_path, value_, value_])])
  })

  ignore(
    assert_(ok, value("Missing inline rename input for " + text(target_path))),
  )
  missing
}

///|
async fn key_down_inline_rename(session : V, target_path : V, key : V) -> V {
  let ok = wait(() => call(session, "evaluate", [probe(32, [target_path, key])]))

  ignore(
    assert_(
      ok,
      value(
        "Missing inline rename input for key " +
        text(key) +
        " on " +
        text(target_path),
      ),
    ),
  )
  missing
}

///|
async fn click_workspace(session : V, workspace_id : V) -> V {
  let ok = wait(() => call(session, "evaluate", [probe(33, [workspace_id])]))

  ignore(assert_(ok, value("Missing workspace row " + text(workspace_id))))
  missing
}

///|
async fn mouse_down_path(session : V, target_path : V) -> V {
  let ok = wait(() => call(session, "evaluate", [probe(34, [target_path])]))

  ignore(assert_(ok, value("Missing file row " + text(target_path))))
  missing
}

///|
async fn double_click_path(session : V, target_path : V) -> V {
  let ok = wait(() => call(session, "evaluate", [probe(35, [target_path])]))

  ignore(assert_(ok, value("Missing file row " + text(target_path))))
  missing
}

///|
async fn click_details_button(session : V, text_ : V) -> V {
  let ok = wait(() => call(session, "evaluate", [probe(36, [text_])]))

  ignore(assert_(ok, value("Missing details button " + text(text_))))
  missing
}

///|
async fn click_trash_row(session : V, original_path : V) -> V {
  let ok = wait(() => call(session, "evaluate", [probe(37, [original_path])]))

  ignore(assert_(ok, value("Missing trash row for " + text(original_path))))
  missing
}

///|
async fn import_text_file_through_desk_browser(
  session : V,
  name : V,
  content : V,
  argument_3 : V,
) -> V {
  let relative_path = defaulted(argument_3, () => value(""))
  let result = wait(() => {
    call(session, "evaluate", [probe(38, [name, relative_path, content])])
  })

  ignore(
    assert_(
      value(equal(get(result, "ok"), value(true))),
      value(
        "Browser Desk import failed for " +
        text(alternative(relative_path, () => name)) +
        ": " +
        text(call(global("JSON"), "stringify", [result])),
      ),
    ),
  )
  missing
}

///|
fn trash_row_expression(original_path : V) -> V {
  probe(39, [original_path])
}

///|
fn row_exists_expression(target_path : V) -> V {
  probe(40, [target_path])
}

///|
fn wiki_row_exists_expression(target_path : V) -> V {
  probe(41, [target_path])
}

///|
async fn click_wiki_path(session : V, target_path : V) -> V {
  let ok = wait(() => call(session, "evaluate", [probe(42, [target_path])]))

  ignore(assert_(ok, value("Missing Pages tree row " + text(target_path))))
  missing
}
