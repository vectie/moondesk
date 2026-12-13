///|
async fn verify_desk_visual_layout(session : V, label : V) -> V {
  let layout = wait(() => call(session, "evaluate", [probe(76, [])]))

  ignore(
    assert_(
      value(equal(get(layout, "warmThemeToken"), value(""))),
      value(
        text(label) +
        " Desk should not load warm MoonSuite color tokens: " +
        text(get(layout, "warmThemeToken")),
      ),
    ),
  )
  ignore(
    assert_(
      value(
        number(get(layout, "documentWidth")) <=
        number(add(get(layout, "viewportWidth"), value(1.0))),
      ),
      value(
        text(label) +
        " Desk layout overflows horizontally: " +
        text(call(global("JSON"), "stringify", [layout])),
      ),
    ),
  )
  ignore(
    assert_(
      value(equal(get(get(layout, "overlaps"), "length"), value(0.0))),
      value(
        text(label) +
        " Desk panes overlap: " +
        text(call(global("JSON"), "stringify", [get(layout, "overlaps")])),
      ),
    ),
  )
  ignore(
    assert_(
      value(equal(get(get(layout, "libraryOverflow"), "length"), value(0.0))),
      value(
        text(label) +
        " Desk library root path overflows its card: " +
        text(
          call(global("JSON"), "stringify", [get(layout, "libraryOverflow")]),
        ),
      ),
    ),
  )
  if number(get(layout, "viewportWidth")) <= number(value(760.0)) {
    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              and_then(
                and_then(
                  and_then(
                    and_then(get(layout, "browser"), () => {
                      get(layout, "details")
                    }),
                    () => get(layout, "sidebar"),
                  ),
                  () => {
                    value(
                      number(get(get(layout, "browser"), "top")) <
                      number(get(layout, "viewportHeight")),
                    )
                  },
                ),
                () => {
                  value(
                    number(get(get(layout, "browser"), "top")) <
                    number(get(get(layout, "details"), "top")),
                  )
                },
              ),
              () => {
                value(
                  number(get(get(layout, "details"), "top")) <
                  number(get(get(layout, "sidebar"), "top")),
                )
              },
            ),
            () => get(layout, "fileTableOverflow"),
          ),
          () => {
            value(
              number(get(get(layout, "fileTableOverflow"), "scrollWidth")) <=
              number(
                add(
                  get(get(layout, "fileTableOverflow"), "clientWidth"),
                  value(1.0),
                ),
              ),
            )
          },
        ),
        value(
          text(label) +
          " Desk should order browser, details, then library on phones: " +
          text(call(global("JSON"), "stringify", [layout])),
        ),
      ),
    )
  } else if number(get(layout, "viewportWidth")) <= number(value(1120.0)) {
    ignore(
      assert_(
        and_then(
          and_then(
            and_then(
              and_then(get(layout, "browser"), () => get(layout, "details")),
              () => get(layout, "sidebar"),
            ),
            () => {
              value(
                equal(
                  get(get(layout, "browser"), "left"),
                  get(get(layout, "details"), "left"),
                ),
              )
            },
          ),
          () => {
            value(
              number(get(get(layout, "browser"), "bottom")) <=
              number(add(get(get(layout, "details"), "top"), value(1.0))),
            )
          },
        ),
        value(
          text(label) +
          " Desk should retain selection details below the browser on tablets: " +
          text(call(global("JSON"), "stringify", [layout])),
        ),
      ),
    )
  }
  let large_brown = call(
    call(get(layout, "surfaces"), "map", [
      value((surface : V) => {
        value(
          text(get(surface, "selector")) +
          "=" +
          text(get(surface, "background")),
        )
      }),
    ]),
    "filter",
    [
      value((item : V) => {
        is_large_brown(call(call(item, "split", [value("=")]), "pop", []))
      }),
    ],
  )

  ignore(
    assert_(
      value(equal(get(large_brown, "length"), value(0.0))),
      value(
        text(label) +
        " Desk large surfaces should not use brown/chocolate fills: " +
        text(call(large_brown, "join", [value(", ")])),
      ),
    ),
  )
  missing
}
