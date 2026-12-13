///|
/// ui/rabbita-desk/test-dom-harness.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "DOM projection preserves real node semantics and restores the host realm",
    ),
    @bridge.value(() => {
      let v_original_document : @bridge.V = @bridge.call(
        @bridge.global("Object"),
        "getOwnPropertyDescriptor",
        [@bridge.global("globalThis"), @bridge.value("document")],
      )
      let v_original_fetch : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "fetch",
      )
      let v_markup : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "renderWithDOM"),
        [
          @bridge.value((v_id : @bridge.V) => {
            let v_root : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "getElementById",
              [v_id],
            )
            let v_input : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("input")],
            )
            @bridge.put(v_input, "value", @bridge.value("live value")) |> ignore
            @bridge.put(v_input, "checked", @bridge.value(true)) |> ignore
            @bridge.call(v_root, "append", [v_input]) |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_input, "value"),
              @bridge.value("live value"),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_input, "checked"),
              @bridge.value(true),
            ])
            |> ignore
            let v_label : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("p")],
            )
            @bridge.put(v_label, "textContent", @bridge.value("A < B & C"))
            |> ignore
            @bridge.call(v_root, "append", [v_label]) |> ignore
            @bridge.call(v_root, "append", [
              @bridge.call(@bridge.global("document"), "createElementNS", [
                @bridge.value("http://www.w3.org/2000/svg"),
                @bridge.value("svg"),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_markup,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("A &lt; B &amp; C"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_markup,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("value=\"live value\""),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_markup,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(" checked"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_markup,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("<svg"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.global("Object"), "getOwnPropertyDescriptor", [
          @bridge.global("globalThis"),
          @bridge.value("document"),
        ]),
        v_original_document,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.global("globalThis"), "fetch"),
        v_original_fetch,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "DOM projection restores globals after failure and denies network calls",
    ),
    @bridge.value(() => {
      let v_previous : @bridge.V = @bridge.call(
        @bridge.global("Object"),
        "getOwnPropertyDescriptor",
        [@bridge.global("globalThis"), @bridge.value("window")],
      )
      let v_original_fetch : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "fetch",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "renderWithDOM"), [
            @bridge.value(() => {
              @bridge.invoke(@bridge.global("fetch"), [
                @bridge.value("http://localhost.test/forbidden"),
              ])
            }),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("must not make network requests"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.global("Object"), "getOwnPropertyDescriptor", [
          @bridge.global("globalThis"),
          @bridge.value("window"),
        ]),
        v_previous,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.global("globalThis"), "fetch"),
        v_original_fetch,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("closing the projection cancels pending frames and timers"),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_effects : @bridge.V = @bridge.value(0)
        @bridge.checked_invoke(@bridge.get(bindings, "renderWithDOM"), [
          @bridge.value(() => {
            @bridge.call(@bridge.global("window"), "requestAnimationFrame", [
              @bridge.value(() => {
                ({
                  let prior = v_effects
                  ({
                    v_effects = @bridge.add(v_effects, @bridge.value(1))
                    v_effects
                  })
                  |> ignore
                  prior
                })
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.call(@bridge.global("window"), "setTimeout", [
              @bridge.value(() => {
                ({
                  let prior = v_effects
                  ({
                    v_effects = @bridge.add(v_effects, @bridge.value(1))
                    v_effects
                  })
                  |> ignore
                  prior
                })
                |> ignore
                @bridge.missing
              }),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V) => {
              @bridge.invoke(@bridge.global("setTimeout"), [
                v_resolve,
                @bridge.value(30),
              ])
            }),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_effects,
          @bridge.value(0),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Rabbita normalization omits only identified scaffolding and retains authored empty elements and comments",
    ),
    @bridge.value(() => {
      let v_markup : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "renderWithDOM"),
        [
          @bridge.value((v_id : @bridge.V) => {
            let v_root : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "getElementById",
              [v_id],
            )
            @bridge.put(v_root, "innerHTML", @bridge.value("<div></div>"))
            |> ignore
            @bridge.call(v_root, "append", [
              @bridge.call(@bridge.global("document"), "createComment", [
                @bridge.value("start"),
              ]),
            ])
            |> ignore
            @bridge.call(v_root, "insertAdjacentHTML", [
              @bridge.value("beforeend"),
              @bridge.value("<div></div><!--start--><details open></details>"),
            ])
            |> ignore
            @bridge.call(v_root, "append", [
              @bridge.call(@bridge.global("document"), "createComment", [
                @bridge.value("end"),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
          @bridge.value(true),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_markup,
        @bridge.value("<div></div><!--start--><details open></details>"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Rabbita normalization fails visibly when its bootstrap contract changes",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "renderWithDOM"), [
            @bridge.value((v_id : @bridge.V) => {
              @bridge.call(
                @bridge.call(@bridge.global("document"), "getElementById", [
                  v_id,
                ]),
                "append",
                [
                  @bridge.call(@bridge.global("document"), "createElement", [
                    @bridge.value("p"),
                  ]),
                ],
              )
              |> ignore
              @bridge.missing
            }),
            @bridge.value(true),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Unsupported Rabbita mount bootstrap"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "canonical notation never rewrites authored text that resembles attributes",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "literal open=\"\" href=\"it's\" < & >",
      )
      let v_markup : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "renderWithDOM"),
        [
          @bridge.value((v_id : @bridge.V) => {
            let v_p : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("p")],
            )
            @bridge.put(v_p, "textContent", v_text) |> ignore
            @bridge.call(v_p, "setAttribute", [
              @bridge.value("data-label"),
              @bridge.value("it's"),
            ])
            |> ignore
            @bridge.call(
              @bridge.call(@bridge.global("document"), "getElementById", [v_id]),
              "append",
              [v_p],
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_markup,
        @bridge.value(
          "<p data-label=\"it&#39;s\">literal open=\"\" href=\"it's\" &lt; &amp; &gt;</p>",
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "authored template content and inactive scripts remain intact without execution",
    ),
    @bridge.value(() => {
      let v_markup : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "renderWithDOM"),
        [
          @bridge.value((v_id : @bridge.V) => {
            @bridge.put(
              @bridge.call(@bridge.global("document"), "getElementById", [v_id]),
              "innerHTML",
              @bridge.value(
                "<template><b>keep &amp; preserve</b></template><script>globalThis.__deskProjectionScriptExecuted = true</script>",
              ),
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_markup,
        @bridge.value(
          "<template><b>keep &amp; preserve</b></template><script>globalThis.__deskProjectionScriptExecuted = true</script>",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.global("globalThis"),
          "__deskProjectionScriptExecuted",
        ),
        @bridge.missing,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "live textarea values replace multi-node defaults without losing text",
    ),
    @bridge.value(() => {
      let v_markup : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "renderWithDOM"),
        [
          @bridge.value((v_id : @bridge.V) => {
            let v_textarea : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("textarea")],
            )
            @bridge.call(v_textarea, "append", [
              @bridge.call(@bridge.global("document"), "createTextNode", [
                @bridge.value("old "),
              ]),
              @bridge.call(@bridge.global("document"), "createTextNode", [
                @bridge.value("default"),
              ]),
            ])
            |> ignore
            @bridge.put(v_textarea, "value", @bridge.value("live < & > value"))
            |> ignore
            @bridge.call(
              @bridge.call(@bridge.global("document"), "getElementById", [v_id]),
              "append",
              [v_textarea],
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        v_markup,
        @bridge.value("<textarea>live &lt; &amp; &gt; value</textarea>"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
