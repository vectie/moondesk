///|
fn prove_screen_reader_palette_case_216() -> V {
  alternative(
    method_if(
      call(global("document"), "querySelector", [
        value("[data-testid=\"command-palette-toggle\"]"),
      ]),
      "getAttribute",
      [value("aria-expanded")],
    ),
    () => value(""),
  )
}

///|
fn install_screen_reader_live_trace_217(packet : V) -> V {
  ignore(
    put(
      global("globalThis"),
      "__moondeskScreenReaderTraces",
      alternative(get(global("globalThis"), "__moondeskScreenReaderTraces"), () => {
        object([])
      }),
    ),
  )
  let key = binding(packet, 0)

  ignore(
    method_if(
      get(
        get(
          get(global("globalThis"), "__moondeskScreenReaderTraces"),
          text(key),
        ),
        "observer",
      ),
      "disconnect",
      [],
    ),
  )
  let selector = binding(packet, 1)

  let normalize = value((value_ : V) => {
    call(
      call(
        invoke(global("String"), [alternative(value_, () => value(""))]),
        "trim",
        [],
      ),
      "replace",
      [pattern("\\s+", "g"), value(" ")],
    )
  })

  let text_ = value((element : V) => {
    if !instance(element, global("HTMLElement")) {
      return value("")
    }
    let child_text = call(
      call(list(spread([as_array(get(element, "children"))])), "map", [
        value((child : V) => invoke(normalize, [get(child, "textContent")])),
      ]),
      "filter",
      [global("Boolean")],
    )

    invoke(normalize, [
      if number(get(child_text, "length")) > number(value(0.0)) {
        call(child_text, "join", [value(" ")])
      } else {
        get(element, "textContent")
      },
    ])
  })

  let state = value((element : V) => {
    object([
      (
        "testid",
        alternative(get(get(element, "dataset"), "testid"), () => value("")),
      ),
      ("text", invoke(text_, [element])),
      (
        "role",
        alternative(method_if(element, "getAttribute", [value("role")]), () => {
          value("")
        }),
      ),
      (
        "live",
        alternative(method_if(element, "getAttribute", [value("aria-live")]), () => {
          value("")
        }),
      ),
      (
        "atomic",
        alternative(
          method_if(element, "getAttribute", [value("aria-atomic")]),
          () => value(""),
        ),
      ),
    ])
  })

  let initial = invoke(state, [
    call(global("document"), "querySelector", [selector]),
  ])

  let trace = object([
    ("selector", selector),
    ("baseline", initial),
    ("lastText", get(initial, "text")),
    ("rawTargetMutationBatches", value(0.0)),
    ("entries", list([])),
  ])

  let touches_target = value((mutation : V) => {
    let target = if instance(get(mutation, "target"), global("Element")) {
      get(mutation, "target")
    } else {
      get(get(mutation, "target"), "parentElement")
    }

    if truth(method_if(target, "matches", [selector])) ||
      truth(method_if(target, "closest", [selector])) {
      return value(true)
    }
    call(
      list(
        spread([
          as_array(get(mutation, "addedNodes")),
          as_array(get(mutation, "removedNodes")),
        ]),
      ),
      "some",
      [
        value((node : V) => {
          if !instance(node, global("Element")) {
            return method_if(get(node, "parentElement"), "closest", [selector])
          }
          alternative(call(node, "matches", [selector]), () => {
            call(node, "querySelector", [selector])
          })
        }),
      ],
    )
  })

  ignore(
    put(
      trace,
      "observer",
      construct(global("MutationObserver"), [
        value((mutations : V) => {
          if !truth(call(mutations, "some", [touches_target])) {
            return missing
          }
          ignore(
            put(
              trace,
              "rawTargetMutationBatches",
              add(get(trace, "rawTargetMutationBatches"), value(1.0)),
            ),
          )
          let next = invoke(state, [
            call(global("document"), "querySelector", [selector]),
          ])

          if !truth(get(next, "text")) ||
            equal(get(next, "text"), get(trace, "lastText")) {
            return missing
          }
          ignore(put(trace, "lastText", get(next, "text")))
          ignore(
            call(get(trace, "entries"), "push", [
              merge([
                next,
                object([
                  (
                    "ordinal",
                    add(get(get(trace, "entries"), "length"), value(1.0)),
                  ),
                ]),
                object([("timestamp", call(global("performance"), "now", []))]),
              ]),
            ]),
          )
          missing
        }),
      ]),
    ),
  )
  ignore(
    call(get(trace, "observer"), "observe", [
      get(global("document"), "documentElement"),
      object([
        ("childList", value(true)),
        ("characterData", value(true)),
        ("subtree", value(true)),
      ]),
    ]),
  )
  ignore(
    put(
      get(global("globalThis"), "__moondeskScreenReaderTraces"),
      text(key),
      trace,
    ),
  )
  object([("baseline", get(trace, "baseline"))])
}

///|
fn stop_screen_reader_live_trace_218(packet : V) -> V {
  let trace = get(
    get(global("globalThis"), "__moondeskScreenReaderTraces"),
    text(binding(packet, 0)),
  )

  if !truth(trace) {
    return null_value
  }
  ignore(call(get(trace, "observer"), "disconnect", []))
  object([
    ("selector", get(trace, "selector")),
    ("baseline", get(trace, "baseline")),
    ("rawTargetMutationBatches", get(trace, "rawTargetMutationBatches")),
    ("entries", get(trace, "entries")),
  ])
}

///|
fn prove_destination_announcement_sequence_219(packet : V) -> V {
  value(
    equal(
      method_if(
        call(global("document"), "querySelector", [
          value("#moondesk-main-content"),
        ]),
        "getAttribute",
        [value("aria-label")],
      ),
      binding(packet, 0),
    ),
  )
}

///|
fn prove_destination_announcement_sequence_220() -> V {
  value(
    equal(
      method_if(
        call(global("document"), "querySelector", [
          value("#moondesk-main-content"),
        ]),
        "getAttribute",
        [value("aria-label")],
      ),
      value("Desk workspace"),
    ),
  )
}

///|
fn prove_destination_announcement_sequence_221() -> V {
  let trace = get(
    get(global("globalThis"), "__moondeskScreenReaderTraces"),
    text(value("screen-reader-destination-sequence")),
  )

  object([
    (
      "entryCount",
      alternative(get(get(trace, "entries"), "length"), () => value(0.0)),
    ),
    (
      "rawTargetMutationBatches",
      alternative(get(trace, "rawTargetMutationBatches"), () => value(0.0)),
    ),
  ])
}

///|
fn prove_destination_announcement_sequence_222() -> V {
  let refresh = call(global("document"), "querySelector", [
    value("[data-testid=\"desk-refresh\"]"),
  ])

  if !instance(refresh, global("HTMLElement")) {
    return value(false)
  }
  ignore(call(refresh, "focus", []))
  value(equal(get(global("document"), "activeElement"), refresh))
}

///|
fn prove_pages_search_announcement_sequence_223() -> V {
  and_then(
    and_then(
      value(equal(get(global("document"), "readyState"), value("complete"))),
      () => {
        value(
          equal(
            method_if(
              call(global("document"), "querySelector", [
                value("#moondesk-main-content"),
              ]),
              "getAttribute",
              [value("aria-label")],
            ),
            value("Wiki workspace"),
          ),
        )
      },
    ),
    () => {
      value(
        equal(
          get(global("document"), "activeElement"),
          get(global("document"), "body"),
        ),
      )
    },
  )
}

///|
fn prove_pages_search_announcement_sequence_224() -> V {
  let button = call(global("document"), "querySelector", [
    value("[data-testid=\"wiki-find\"]"),
  ])

  ignore(method_if(button, "click", []))
  value(!(!truth(button)))
}

///|
fn prove_pages_search_announcement_sequence_225() -> V {
  let input = call(global("document"), "querySelector", [
    value("[data-testid=\"universal-search-input\"]"),
  ])

  if !instance(input, global("HTMLInputElement")) {
    return value(false)
  }
  ignore(call(input, "focus", []))
  value(equal(get(global("document"), "activeElement"), input))
}

///|
fn prove_pages_search_announcement_sequence_226(packet : V) -> V {
  value(
    equal(
      get(
        call(global("document"), "querySelector", [
          value("[data-testid=\"universal-search-input\"]"),
        ]),
        "value",
      ),
      binding(packet, 0),
    ),
  )
}

///|
fn prove_pages_search_announcement_sequence_227() -> V {
  let action = call(global("document"), "querySelector", [
    value("[data-testid=\"pages-search-state-action\"]"),
  ])

  if !instance(action, global("HTMLElement")) {
    return value(false)
  }
  ignore(call(action, "focus", []))
  value(equal(get(global("document"), "activeElement"), action))
}

///|
fn prove_pages_search_announcement_sequence_228() -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"pages-search-state\"]"),
          ]),
          "dataset",
        ),
        "state",
      ),
      value("recoverable-error"),
    ),
  )
}

///|
fn prove_pages_search_announcement_sequence_229() -> V {
  value(
    equal(
      get(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"pages-search-state\"]"),
          ]),
          "dataset",
        ),
        "state",
      ),
      value("legitimate-zero"),
    ),
  )
}

///|
fn prove_pages_search_announcement_sequence_230() -> V {
  let panel = call(global("document"), "querySelector", [
    value("[data-testid=\"pages-search-state\"]"),
  ])

  let announcement = call(global("document"), "querySelector", [
    value("[data-testid=\"pages-search-state-announcement\"]"),
  ])

  object([
    (
      "finalState",
      alternative(get(get(panel, "dataset"), "state"), () => value("")),
    ),
    (
      "finalAnnouncement",
      alternative(
        method_if(
          method_if(get(announcement, "textContent"), "trim", []),
          "replace",
          [pattern("\\s+", "g"), value(" ")],
        ),
        () => value(""),
      ),
    ),
    (
      "technicalOpen",
      value(
        equal(
          get(
            method_if(panel, "querySelector", [
              value("details.technical-details"),
            ]),
            "open",
          ),
          value(true),
        ),
      ),
    ),
  ])
}
