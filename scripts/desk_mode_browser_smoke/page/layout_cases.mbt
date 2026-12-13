///|
fn run_phase8_layout_98(packet : V) -> V {
  and_then(
    and_then(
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
                binding(packet, 0),
              ),
            )
          },
        ),
        () => {
          value(
            equal(
              get(
                call(global("document"), "querySelectorAll", [
                  value(".primary-nav-desktop [data-testid^=\"mode-\"]"),
                ]),
                "length",
              ),
              value(5.0),
            ),
          )
        },
      ),
      () => {
        value(
          equal(
            call(global("JSON"), "stringify", [
              call(
                list(
                  spread([
                    as_array(
                      call(global("document"), "querySelectorAll", [
                        value(".primary-nav-desktop [data-testid^=\"mode-\"]"),
                      ]),
                    ),
                  ]),
                ),
                "map",
                [
                  value((node : V) => call(get(node, "textContent"), "trim", [])),
                ],
              ),
            ]),
            binding(packet, 1),
          ),
        )
      },
    ),
    () => {
      method_if(
        get(
          call(global("document"), "querySelector", [
            value("[data-testid=\"destination-announcement\"]"),
          ]),
          "textContent",
        ),
        "includes",
        [binding(packet, 2)],
      )
    },
  )
}

///|
fn run_phase8_layout_99(packet : V) -> V {
  promise(() => {
    let expected_labels = list([
      value("Desk"),
      value("Wiki"),
      value("Code"),
      value("Flow"),
      value("Packs"),
    ])

    let snapshot = value(() => {
      let main = call(global("document"), "querySelector", [
        value("#moondesk-main-content"),
      ])

      let action = call(
        list(
          spread([
            as_array(
              call(global("document"), "querySelectorAll", [binding(packet, 0)]),
            ),
          ]),
        ),
        "find",
        [
          value((element : V) => {
            and_then(
              and_then(value(instance(element, global("HTMLElement"))), () => {
                value(
                  number(
                    get(call(element, "getBoundingClientRect", []), "width"),
                  ) >
                  number(value(0.0)),
                )
              }),
              () => {
                value(
                  number(
                    get(call(element, "getBoundingClientRect", []), "height"),
                  ) >
                  number(value(0.0)),
                )
              },
            )
          }),
        ],
      )

      let navigation = call(
        list(
          spread([
            as_array(
              call(global("document"), "querySelectorAll", [
                value(".primary-nav-desktop [data-testid^=\"mode-\"]"),
              ]),
            ),
          ]),
        ),
        "map",
        [
          value((element : V) => {
            let box = call(element, "getBoundingClientRect", [])

            let style = invoke(global("getComputedStyle"), [element])

            let label = call(element, "querySelector", [
              value(".primary-nav-label"),
            ])

            let label_box = method_if(label, "getBoundingClientRect", [])

            let label_style = if truth(label) {
              invoke(global("getComputedStyle"), [label])
            } else {
              null_value
            }

            object([
              ("text", call(get(element, "textContent"), "trim", [])),
              ("display", get(style, "display")),
              ("visibility", get(style, "visibility")),
              ("opacity", get(style, "opacity")),
              ("color", get(style, "color")),
              ("font", get(style, "font")),
              (
                "rect",
                call(
                  list([
                    get(box, "left"),
                    get(box, "top"),
                    get(box, "width"),
                    get(box, "height"),
                  ]),
                  "map",
                  [
                    value((value_ : V) => {
                      value(
                        number(
                          call(global("Math"), "round", [
                            value(number(value_) * number(value(100.0))),
                          ]),
                        ) /
                        number(value(100.0)),
                      )
                    }),
                  ],
                ),
              ),
              (
                "label",
                if (truth(label) && truth(label_box)) && truth(label_style) {
                  object([
                    ("text", call(get(label, "textContent"), "trim", [])),
                    ("display", get(label_style, "display")),
                    ("visibility", get(label_style, "visibility")),
                    ("opacity", get(label_style, "opacity")),
                    ("color", get(label_style, "color")),
                    ("font", get(label_style, "font")),
                    ("fontWeight", get(label_style, "fontWeight")),
                    (
                      "rect",
                      call(
                        list([
                          get(label_box, "left"),
                          get(label_box, "top"),
                          get(label_box, "width"),
                          get(label_box, "height"),
                        ]),
                        "map",
                        [
                          value((value_ : V) => {
                            value(
                              number(
                                call(global("Math"), "round", [
                                  value(number(value_) * number(value(100.0))),
                                ]),
                              ) /
                              number(value(100.0)),
                            )
                          }),
                        ],
                      ),
                    ),
                  ])
                } else {
                  null_value
                },
              ),
            ])
          }),
        ],
      )

      let painted = and_then(
        value(equal(get(navigation, "length"), get(expected_labels, "length"))),
        () => {
          call(navigation, "every", [
            value((item : V, index : V) => {
              and_then(
                and_then(
                  and_then(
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
                                        get(item, "text"),
                                        get(expected_labels, text(index)),
                                      ),
                                    ),
                                    () => {
                                      value(
                                        !equal(
                                          get(item, "display"),
                                          value("none"),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    value(
                                      equal(
                                        get(item, "visibility"),
                                        value("visible"),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  value(
                                    number(
                                      invoke(global("Number"), [
                                        get(item, "opacity"),
                                      ]),
                                    ) >
                                    number(value(0.0)),
                                  )
                                },
                              ),
                              () => {
                                value(
                                  number(
                                    get(get(item, "rect"), text(value(2.0))),
                                  ) >
                                  number(value(0.0)),
                                )
                              },
                            ),
                            () => {
                              value(
                                number(get(get(item, "rect"), text(value(3.0)))) >
                                number(value(0.0)),
                              )
                            },
                          ),
                          () => {
                            value(
                              equal(
                                get(get(item, "label"), "text"),
                                get(expected_labels, text(index)),
                              ),
                            )
                          },
                        ),
                        () => {
                          value(
                            !equal(
                              get(get(item, "label"), "display"),
                              value("none"),
                            ),
                          )
                        },
                      ),
                      () => {
                        value(
                          equal(
                            get(get(item, "label"), "visibility"),
                            value("visible"),
                          ),
                        )
                      },
                    ),
                    () => {
                      value(
                        number(
                          invoke(global("Number"), [
                            get(get(item, "label"), "opacity"),
                          ]),
                        ) >
                        number(value(0.0)),
                      )
                    },
                  ),
                  () => {
                    value(
                      number(
                        get(get(get(item, "label"), "rect"), text(value(2.0))),
                      ) >
                      number(value(0.0)),
                    )
                  },
                ),
                () => {
                  value(
                    number(
                      get(get(get(item, "label"), "rect"), text(value(3.0))),
                    ) >
                    number(value(0.0)),
                  )
                },
              )
            }),
          ])
        },
      )

      object([
        (
          "routeReady",
          value(
            equal(
              method_if(main, "getAttribute", [value("aria-label")]),
              binding(packet, 1),
            ),
          ),
        ),
        ("actionReady", invoke(global("Boolean"), [action])),
        ("painted", painted),
        ("navigation", navigation),
      ])
    })

    let mut previous = value("")

    let mut consistent_frames = value(0.0)

    let mut current = invoke(snapshot, [])

    for frame = value(0.0)
        number(frame) < number(value(120.0))
        frame = add(frame, value(1.0)) {
      ignore(
        wait(() => {
          construct(global("Promise"), [
            value((resolve_ : V) => {
              invoke(global("requestAnimationFrame"), [resolve_])
            }),
          ])
        }),
      )
      current = invoke(snapshot, [])
      let key = call(global("JSON"), "stringify", [get(current, "navigation")])

      consistent_frames = if (
          (
            truth(get(current, "routeReady")) &&
            truth(get(current, "actionReady"))
          ) &&
          truth(get(current, "painted"))
        ) &&
        equal(key, previous) {
        add(consistent_frames, value(1.0))
      } else {
        value(0.0)
      }
      previous = key
      if number(consistent_frames) >= number(value(3.0)) {
        ignore(
          wait(() => {
            construct(global("Promise"), [
              value((resolve_ : V) => {
                invoke(global("requestAnimationFrame"), [resolve_])
              }),
            ])
          }),
        )
        return merge([
          current,
          object([("consistentFrames", consistent_frames)]),
        ])
      }
    }
    merge([current, object([("consistentFrames", consistent_frames)])])
  })
}

///|
fn run_phase8_layout_100(packet : V) -> V {
  let visible = value((element : V) => {
    if !instance(element, global("HTMLElement")) {
      return value(false)
    }
    let box = call(element, "getBoundingClientRect", [])

    let style = invoke(global("getComputedStyle"), [element])

    and_then(
      and_then(
        and_then(
          and_then(
            and_then(value(number(get(box, "width")) > number(value(0.0))), () => {
              value(number(get(box, "height")) > number(value(0.0)))
            }),
            () => value(!equal(get(style, "display"), value("none"))),
          ),
          () => value(!equal(get(style, "visibility"), value("hidden"))),
        ),
        () => value(number(get(box, "bottom")) > number(value(0.0))),
      ),
      () => value(number(get(box, "top")) < number(global("innerHeight"))),
    )
  })

  let rect = value((element : V) => {
    let box = call(element, "getBoundingClientRect", [])

    object([
      ("left", get(box, "left")),
      ("top", get(box, "top")),
      ("right", get(box, "right")),
      ("bottom", get(box, "bottom")),
    ])
  })

  let _ = call(global("document"), "querySelector", [
    value("#moondesk-main-content"),
  ])

  let controls = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [
            value("button,a[href],input,select,textarea"),
          ]),
        ),
      ]),
    ),
    "filter",
    [
      value((element : V) => {
        and_then(
          and_then(
            and_then(invoke(visible, [element]), () => {
              call(element, "closest", [value("#moondesk-main-content")])
            }),
            () => value(!truth(get(element, "disabled"))),
          ),
          () => {
            value(
              !equal(
                call(element, "getAttribute", [value("aria-disabled")]),
                value("true"),
              ),
            )
          },
        )
      }),
    ],
  )

  let preferred = call(
    list(
      spread([
        as_array(
          call(global("document"), "querySelectorAll", [binding(packet, 0)]),
        ),
      ]),
    ),
    "find",
    [value((element : V) => call(controls, "includes", [element]))],
  )

  let primary = alternative(preferred, () => {
    call(controls, "find", [
      value((element : V) => {
        alternative(
          call(get(element, "classList"), "contains", [value("primary-button")]),
          () => {
            method_if(get(get(element, "dataset"), "testid"), "includes", [
              value("primary"),
            ])
          },
        )
      }),
    ])
  })

  let geometry_selectors = list([
    value("[data-testid=\"source-editor\"]"),
    value("[data-testid=\"source-path\"]"),
    value("[data-testid=\"source-open\"]"),
    value("[data-testid=\"source-save\"]"),
    value("[data-testid=\"office-editor\"]"),
    value("[data-testid=\"office-editor\"] h3"),
    value("[data-testid=\"office-path\"]"),
    value("[data-testid=\"office-open\"]"),
    value("[data-testid=\"office-save\"]"),
  ])

  let items = call(geometry_selectors, "flatMap", [
    value((selector : V) => {
      call(
        call(
          list(
            spread([
              as_array(call(global("document"), "querySelectorAll", [selector])),
            ]),
          ),
          "filter",
          [visible],
        ),
        "map",
        [
          value((element : V) => {
            object([("selector", selector), ("rect", invoke(rect, [element]))])
          }),
        ],
      )
    }),
  ])

  let overlaps = list([])

  for i = value(0.0)
      number(i) < number(get(items, "length"))
      i = add(i, value(1.0)) {
    for j = add(i, value(1.0))
        number(j) < number(get(items, "length"))
        j = add(j, value(1.0)) {
      let same_owner = alternative(
        alternative(
          alternative(
            and_then(
              value(
                equal(
                  get(get(items, text(i)), "selector"),
                  value("[data-testid=\"source-editor\"]"),
                ),
              ),
              () => {
                call(get(get(items, text(j)), "selector"), "startsWith", [
                  value("[data-testid=\"source-"),
                ])
              },
            ),
            () => {
              and_then(
                value(
                  equal(
                    get(get(items, text(j)), "selector"),
                    value("[data-testid=\"source-editor\"]"),
                  ),
                ),
                () => {
                  call(get(get(items, text(i)), "selector"), "startsWith", [
                    value("[data-testid=\"source-"),
                  ])
                },
              )
            },
          ),
          () => {
            and_then(
              value(
                equal(
                  get(get(items, text(i)), "selector"),
                  value("[data-testid=\"office-editor\"]"),
                ),
              ),
              () => {
                call(get(get(items, text(j)), "selector"), "startsWith", [
                  value("[data-testid=\"office-"),
                ])
              },
            )
          },
        ),
        () => {
          and_then(
            value(
              equal(
                get(get(items, text(j)), "selector"),
                value("[data-testid=\"office-editor\"]"),
              ),
            ),
            () => {
              call(get(get(items, text(i)), "selector"), "startsWith", [
                value("[data-testid=\"office-"),
              ])
            },
          )
        },
      )

      if truth(same_owner) {
        continue
      }
      let a = get(get(items, text(i)), "rect")
      let b = get(get(items, text(j)), "rect")

      let width = value(
        number(call(global("Math"), "min", [get(a, "right"), get(b, "right")])) -
        number(call(global("Math"), "max", [get(a, "left"), get(b, "left")])),
      )

      let height = value(
        number(
          call(global("Math"), "min", [get(a, "bottom"), get(b, "bottom")]),
        ) -
        number(call(global("Math"), "max", [get(a, "top"), get(b, "top")])),
      )

      if number(width) > number(value(1.0)) &&
        number(height) > number(value(1.0)) {
        ignore(
          call(overlaps, "push", [
            list([
              get(get(items, text(i)), "selector"),
              get(get(items, text(j)), "selector"),
            ]),
          ]),
        )
      }
    }
  }
  let animated = get(
    call(
      list(
        spread([
          as_array(call(global("document"), "querySelectorAll", [value("*")])),
        ]),
      ),
      "filter",
      [
        value((element : V) => {
          let style = invoke(global("getComputedStyle"), [element])

          alternative(
            value(!equal(get(style, "animationName"), value("none"))),
            () => {
              call(
                call(get(style, "transitionDuration"), "split", [value(",")]),
                "some",
                [
                  value((value_ : V) => {
                    value(
                      number(invoke(global("parseFloat"), [value_])) >
                      number(value(0.001)),
                    )
                  }),
                ],
              )
            },
          )
        }),
      ],
    ),
    "length",
  )

  object([
    (
      "viewport",
      object([
        ("width", global("innerWidth")),
        ("height", global("innerHeight")),
      ]),
    ),
    (
      "navigation",
      call(
        list(
          spread([
            as_array(
              call(global("document"), "querySelectorAll", [
                value(".primary-nav-desktop [data-testid^=\"mode-\"]"),
              ]),
            ),
          ]),
        ),
        "map",
        [value((node : V) => call(get(node, "textContent"), "trim", []))],
      ),
    ),
    (
      "documentWidth",
      get(get(global("document"), "documentElement"), "scrollWidth"),
    ),
    (
      "reducedMotion",
      get(
        invoke(global("matchMedia"), [value("(prefers-reduced-motion: reduce)")]),
        "matches",
      ),
    ),
    ("animated", animated),
    ("items", items),
    ("overlaps", overlaps),
    (
      "primary",
      if truth(primary) {
        object([
          ("tag", get(primary, "tagName")),
          ("text", call(get(primary, "textContent"), "trim", [])),
          ("rect", invoke(rect, [primary])),
        ])
      } else {
        null_value
      },
    ),
  ])
}
