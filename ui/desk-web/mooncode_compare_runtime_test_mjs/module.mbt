///|
/// ui/rabbita-desk/mooncode-compare-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "partial comparison start preserves accepted conversation and retry identity",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_progress : @bridge.V = @bridge.list([])
        let v_calls : @bridge.V = @bridge.list([])
        let v_branches : @bridge.V = @bridge.list([
          @bridge.object([
            ("label", @bridge.value("A")),
            ("model", @bridge.value("first")),
            ("client_turn_id", @bridge.value("stable-a")),
          ]),
          @bridge.object([
            ("label", @bridge.value("B")),
            ("model", @bridge.value("second")),
            ("client_turn_id", @bridge.value("stable-b")),
          ]),
        ])
        let v_create : @bridge.V = @bridge.value((v_branch : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_calls, "push", [
              @bridge.get(v_branch, "client_turn_id"),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_branch, "label"),
                    @bridge.value("B"),
                  ),
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value("Provider unavailable"),
                ]),
              )
            }
            return {
              let object_700 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_700, v_branch,
              ])
              |> ignore
              @bridge.put(object_700, "id", @bridge.value("accepted-a"))
              |> ignore
              @bridge.put(object_700, "status", @bridge.value("running"))
              |> ignore
              object_700
            }
          })
        })
        let v_result : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(
            @bridge.get(bindings, "startComparisonBranches"),
            [
              v_branches,
              v_create,
              @bridge.value((v_state : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.checked_call(v_progress, "push", [v_state])
                })
              }),
            ],
          ),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "sessions"),
              @bridge.text(@bridge.value(0)),
            ),
            "id",
          ),
          @bridge.value("accepted-a"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "failed_branches"),
              @bridge.text(@bridge.value(0)),
            ),
            "client_turn_id",
          ),
          @bridge.value("stable-b"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "failed_branches"),
              @bridge.text(@bridge.value(0)),
            ),
            "model",
          ),
          @bridge.value("second"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_progress, "some", [
            @bridge.value((v_state : @bridge.V) => {
              @bridge.call(@bridge.get(v_state, "sessions"), "some", [
                @bridge.value((v_session : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_session, "id"),
                      @bridge.value("accepted-a"),
                    ),
                  )
                }),
              ])
            }),
          ]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(
            @bridge.get(bindings, "startComparisonBranches"),
            [
              @bridge.get(v_result, "failed_branches"),
              @bridge.value((v_branch : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.checked_call(v_calls, "push", [
                    @bridge.get(v_branch, "client_turn_id"),
                  ])
                  |> ignore
                  return {
                    let object_1247 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_1247, v_branch,
                    ])
                    |> ignore
                    @bridge.put(object_1247, "id", @bridge.value("accepted-b"))
                    |> ignore
                    object_1247
                  }
                })
              }),
            ],
          ),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_calls,
          @bridge.list([
            @bridge.value("stable-a"),
            @bridge.value("stable-b"),
            @bridge.value("stable-b"),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "comparison refresh waits for canonical turn completion rather than an idle empty session",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "comparisonNeedsRefresh"), [
          @bridge.list([
            @bridge.object([
              ("status", @bridge.value("idle")),
              ("answer", @bridge.value("")),
            ]),
          ]),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "comparisonNeedsRefresh"), [
          @bridge.list([
            @bridge.object([
              ("status", @bridge.value("idle")),
              ("turn_status", @bridge.value("running")),
              ("answer", @bridge.value("partial")),
            ]),
          ]),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "comparisonNeedsRefresh"), [
          @bridge.list([
            @bridge.object([
              ("status", @bridge.value("idle")),
              ("turn_status", @bridge.value("completed")),
              ("answer", @bridge.value("done")),
            ]),
          ]),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "comparisonNeedsRefresh"), [
          @bridge.list([@bridge.object([("status", @bridge.value("failed"))])]),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "comparison requires a meaningful goal without losing its local draft",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [
            @bridge.value(
              "<main data-workspace-id=\"compare-input\"><section data-developer-tool-panel=\"compare\"></section></main>",
            ),
            @bridge.object([
              ("url", @bridge.value("http://localhost")),
              ("runScripts", @bridge.value("outside-only")),
            ]),
          ],
        )
        {
          let outcome = @bridge.attempt_async(() => {
            let mut v_requests : @bridge.V = @bridge.value(0)
            @bridge.put(
              @bridge.get(v_dom, "window"),
              "fetch",
              @bridge.value(() => {
                ({
                  let prior = v_requests
                  ({
                    v_requests = @bridge.add(v_requests, @bridge.value(1))
                    v_requests
                  })
                  |> ignore
                  prior
                })
                |> ignore
                return @bridge.throw_error(
                  @bridge.construct(@bridge.global("Error"), [
                    @bridge.value("Unexpected request"),
                  ]),
                )
              }),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_dom, "window"),
              "evidence",
              @bridge.object([
                (
                  "loadComparison",
                  @bridge.value(() => @bridge.promise(() => @bridge.null_value)),
                ),
              ]),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_dom, "window"),
              "installComparison",
              @bridge.get(
                @bridge.checked_invoke(@bridge.get(bindings, "instantiate"), [
                  @bridge.value("./mooncode-compare-runtime.js"),
                  @bridge.get(v_dom, "window"),
                  @bridge.object([
                    (
                      "load:./mooncode-compare-evidence-runtime.js",
                      @bridge.value(() => {
                        @bridge.call(@bridge.global("Promise"), "resolve", [
                          @bridge.get(@bridge.get(v_dom, "window"), "evidence"),
                        ])
                      }),
                    ),
                  ]),
                ]),
                "installMoonCodeCompare",
              ),
            )
            |> ignore
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
              "querySelector",
              [@bridge.value("main")],
            )
            @bridge.checked_call(
              @bridge.get(v_dom, "window"),
              "installComparison",
              [v_root],
            )
            |> ignore
            let v_goal : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value("[data-developer-compare-goal]")],
            )
            let v_submit : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value("button[type=\"submit\"]")],
            )
            let v_input : @bridge.V = @bridge.value((v_value : @bridge.V) => {
              @bridge.put(v_goal, "value", v_value) |> ignore
              @bridge.call(v_goal, "dispatchEvent", [
                @bridge.construct(
                  @bridge.get(@bridge.get(v_dom, "window"), "Event"),
                  [
                    @bridge.value("input"),
                    @bridge.object([("bubbles", @bridge.value(true))]),
                  ],
                ),
              ])
              |> ignore
              @bridge.missing
            })
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_submit, "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_invoke(v_input, [@bridge.value("  ")]) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_submit, "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_invoke(v_input, [
              @bridge.value("Compare two approaches"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_submit, "disabled"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(@bridge.global("JSON"), "parse", [
                  @bridge.checked_call(
                    @bridge.get(@bridge.get(v_dom, "window"), "localStorage"),
                    "getItem",
                    [@bridge.value("moondesk.compare.draft:compare-input")],
                  ),
                ]),
                "goal",
              ),
              @bridge.value("Compare two approaches"),
            ])
            |> ignore
            @bridge.checked_invoke(v_input, [@bridge.value("")]) |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("form"),
              ]),
              "dispatchEvent",
              [
                @bridge.checked_construct(
                  @bridge.get(@bridge.get(v_dom, "window"), "Event"),
                  [
                    @bridge.value("submit"),
                    @bridge.object([("cancelable", @bridge.value(true))]),
                  ],
                ),
              ],
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_requests,
              @bridge.value(0),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
