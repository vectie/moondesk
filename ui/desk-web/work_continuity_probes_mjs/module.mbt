///|
/// scripts/work_continuity_probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value((v_n : @bridge.V) => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(v_n, "scrollWidth"),
        @bridge.get(v_n, "clientWidth"),
        "<=",
      ),
    )
  })
  let v_probe1 : @bridge.V = @bridge.value((v_n : @bridge.V) => {
    @bridge.get(v_n, "inert")
  })
  let v_probe2 : @bridge.V = @bridge.value((v_n : @bridge.V) => {
    @bridge.value(
      @bridge.equal(
        v_n,
        @bridge.get(@bridge.global("document"), "activeElement"),
      ),
    )
  })
  let v_probe3 : @bridge.V = @bridge.value((v_n : @bridge.V) => {
    @bridge.get(v_n, "isConnected")
  })
  let v_probe4 : @bridge.V = @bridge.value(() => {
    let v_pending : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_request : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "requestAnimationFrame",
    )
    let v_cancel : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "cancelAnimationFrame",
    )
    let mut v_id : @bridge.V = @bridge.value(0)
    @bridge.put(
      @bridge.global("window"),
      "requestAnimationFrame",
      @bridge.value((v_fn : @bridge.V) => {
        @bridge.call(v_pending, "set", [
          {
            v_id = @bridge.value(
              @bridge.number(v_id) - @bridge.number(@bridge.value(1)),
            )
            v_id
          },
          v_fn,
        ])
        |> ignore
        return v_id
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.global("window"),
      "cancelAnimationFrame",
      @bridge.value((v_key : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_pending, "delete", [v_key])),
            ),
          ) {
          @bridge.call(v_cancel, "call", [@bridge.global("window"), v_key])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.global("window"),
      "restoreFrames",
      @bridge.value(() => {
        @bridge.put(
          @bridge.global("window"),
          "requestAnimationFrame",
          v_request,
        )
        |> ignore
        @bridge.put(@bridge.global("window"), "cancelAnimationFrame", v_cancel)
        |> ignore
        @bridge.remove(@bridge.global("document"), "hidden") |> ignore
        @bridge.call(@bridge.global("document"), "dispatchEvent", [
          @bridge.construct(@bridge.global("Event"), [
            @bridge.value("visibilitychange"),
          ]),
        ])
        |> ignore
        for item_736 in @bridge.entries(@bridge.call(v_pending, "values", [])) {
          let v_fn : @bridge.V = item_736
          @bridge.call(@bridge.global("window"), "requestAnimationFrame", [v_fn])
          |> ignore
        }
        @bridge.remove(@bridge.global("window"), "restoreFrames") |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.missing
  })
  let v_probe5 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("Object"), "defineProperty", [
      @bridge.global("document"),
      @bridge.value("hidden"),
      @bridge.object([
        ("configurable", @bridge.value(true)),
        ("value", @bridge.value(true)),
      ]),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "dispatchEvent", [
      @bridge.construct(@bridge.global("Event"), [
        @bridge.value("visibilitychange"),
      ]),
    ])
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value(".title-bar [data-testid=\"mode-packs\"]"),
      ]),
      "click",
      [],
    )
    |> ignore
    @bridge.missing
  })
  let v_probe6 : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
    let group_1125 : @bridge.V = arg_0
    let v_mode : @bridge.V = @bridge.get(group_1125, "0")
    let v_activity : @bridge.V = @bridge.get(group_1125, "1")
    @bridge.and_then(
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.call(
              @bridge.get(
                @bridge.construct(@bridge.global("URL"), [
                  @bridge.get(@bridge.global("location"), "href"),
                ]),
                "searchParams",
              ),
              "get",
              [@bridge.value("activity")],
            ),
            v_activity,
          ),
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.call(@bridge.global("document"), "querySelector", [
                    @bridge.value(".title-bar [aria-current=\"page\"]"),
                  ]),
                  "dataset",
                ),
                "testid",
              ),
              v_mode,
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value(".moonstem-preview canvas"),
            ]),
          ),
        )
      },
    )
  })
  let v_probe7 : @bridge.V = @bridge.value(() => {
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value(".title-bar [data-testid=\"mode-packs\"]"),
      ]),
      "focus",
      [],
    )
  })
  let v_probe8 : @bridge.V = @bridge.value((v_button : @bridge.V) => {
    @bridge.call(v_button, "click", [])
  })
  let v_probe9 : @bridge.V = @bridge.value(() => {
    let v_editor : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("[data-testid=\"source-editor-input\"]")],
    )
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.call(
                @bridge.get(
                  @bridge.construct(@bridge.global("URL"), [
                    @bridge.get(@bridge.global("location"), "href"),
                  ]),
                  "searchParams",
                ),
                "get",
                [@bridge.value("activity")],
              ),
              @bridge.value("code"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_editor, "selectionStart"),
                @bridge.value(15),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_editor, "selectionEnd"),
              @bridge.value(23),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value(".moonstem-preview canvas"),
              ]),
              "width",
            ),
            @bridge.value(0),
            ">",
          ),
        )
      },
    )
  })
  let v_probe10 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("window"), "restoreFrames", [])
  })
  let v_probe11 : @bridge.V = @bridge.value((v_n : @bridge.V) => {
    @bridge.call(v_n, "setSelectionRange", [
      @bridge.value(15),
      @bridge.value(23),
    ])
    |> ignore
    @bridge.call(v_n, "dispatchEvent", [
      @bridge.construct(@bridge.global("Event"), [
        @bridge.value("select"),
        @bridge.object([("bubbles", @bridge.value(true))]),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  let v_probe12 : @bridge.V = @bridge.value(() => {
    @bridge.call(
      @bridge.call(@bridge.global("Object"), "keys", [
        @bridge.global("localStorage"),
      ]),
      "some",
      [
        @bridge.value((v_k : @bridge.V) => {
          @bridge.and_then(
            @bridge.and_then(
              @bridge.call(v_k, "includes", [@bridge.value("position:")]),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.call(@bridge.global("JSON"), "parse", [
                        @bridge.get(
                          @bridge.global("localStorage"),
                          @bridge.text(v_k),
                        ),
                      ]),
                      "start",
                    ),
                    @bridge.value(15),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.call(@bridge.global("JSON"), "parse", [
                      @bridge.get(
                        @bridge.global("localStorage"),
                        @bridge.text(v_k),
                      ),
                    ]),
                    "end",
                  ),
                  @bridge.value(23),
                ),
              )
            },
          )
        }),
      ],
    )
  })
  let v_probe13 : @bridge.V = @bridge.value(() => {
    let v_n : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("[data-testid=source-editor-input]")],
    )
    return @bridge.and_then(
      @bridge.value(
        @bridge.equal(@bridge.get(v_n, "selectionStart"), @bridge.value(15)),
      ),
      () => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_n, "selectionEnd"), @bridge.value(23)),
        )
      },
    )
  })
  let v_probe14 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(@bridge.global("innerWidth"), @bridge.value(390)),
    )
  })
  let v_probe15 : @bridge.V = @bridge.value((v_n : @bridge.V) => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(v_n, "scrollWidth"),
        @bridge.get(v_n, "clientWidth"),
        "<=",
      ),
    )
  })
  let v_probe16 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value(".work-document-preview"),
          ]),
          "scrollHeight",
        ),
        @bridge.value(2500),
        ">",
      ),
    )
  })
  let v_probe17 : @bridge.V = @bridge.value((v_n : @bridge.V) => {
    @bridge.put(v_n, "scrollTop", @bridge.value(1533))
  })
  let v_probe18 : @bridge.V = @bridge.value(() => {
    @bridge.call(
      @bridge.call(@bridge.global("Object"), "keys", [
        @bridge.global("localStorage"),
      ]),
      "some",
      [
        @bridge.value((v_k : @bridge.V) => {
          @bridge.and_then(
            @bridge.and_then(
              @bridge.call(v_k, "startsWith", [
                @bridge.value("moondesk.reading:"),
              ]),
              () => @bridge.call(v_k, "includes", [@bridge.value("reading.md")]),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.call(@bridge.global("JSON"), "parse", [
                      @bridge.get(
                        @bridge.global("localStorage"),
                        @bridge.text(v_k),
                      ),
                    ]),
                    "top",
                  ),
                  @bridge.value(1533),
                ),
              )
            },
          )
        }),
      ],
    )
  })
  let v_probe19 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value(".work-document-preview"),
          ]),
          "scrollTop",
        ),
        @bridge.value(1533),
      ),
    )
  })
  @bridge.object([
    ("probe0", v_probe0),
    ("probe1", v_probe1),
    ("probe2", v_probe2),
    ("probe3", v_probe3),
    ("probe4", v_probe4),
    ("probe5", v_probe5),
    ("probe6", v_probe6),
    ("probe7", v_probe7),
    ("probe8", v_probe8),
    ("probe9", v_probe9),
    ("probe10", v_probe10),
    ("probe11", v_probe11),
    ("probe12", v_probe12),
    ("probe13", v_probe13),
    ("probe14", v_probe14),
    ("probe15", v_probe15),
    ("probe16", v_probe16),
    ("probe17", v_probe17),
    ("probe18", v_probe18),
    ("probe19", v_probe19),
  ])
}
