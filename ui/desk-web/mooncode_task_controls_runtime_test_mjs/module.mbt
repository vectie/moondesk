///|
/// ui/rabbita-desk/mooncode-task-controls-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a new question reveals its answer controls once without stealing the composer draft",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [
            @bridge.value(
              "<textarea id=\"composer\"></textarea><details class=\"code-task-inspector\"><summary>Task, queue and agents</summary><div data-mooncode-task-controls data-session-id=\"task\"></div></details>",
            ),
            @bridge.object([
              ("url", @bridge.value("http://localhost/")),
              ("pretendToBeVisual", @bridge.value(true)),
            ]),
          ],
        )
        let v_state : @bridge.V = @bridge.object([
          ("queue", @bridge.list([])),
          ("questions", @bridge.list([])),
          ("workers", @bridge.list([])),
          ("plan", @bridge.value("")),
          ("recap", @bridge.value("")),
          (
            "context",
            @bridge.object([
              ("book_root", @bridge.value("/book")),
              ("conversation", @bridge.list([])),
            ]),
          ),
        ])
        let v_requests : @bridge.V = @bridge.list([])
        let mut v_refresh : @bridge.V = @bridge.missing
        let mut v_scrolls : @bridge.V = @bridge.value(0)
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.get(v_dom, "window"), "HTMLElement"),
            "prototype",
          ),
          "scrollIntoView",
          @bridge.value(() => {
            ({
              v_scrolls = @bridge.add(v_scrolls, @bridge.value(1))
              v_scrolls
            })
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        let v_replacements : @bridge.V = @bridge.object([
          ("window", @bridge.get(v_dom, "window")),
          ("document", @bridge.get(@bridge.get(v_dom, "window"), "document")),
          (
            "MutationObserver",
            @bridge.get(@bridge.get(v_dom, "window"), "MutationObserver"),
          ),
          (
            "CustomEvent",
            @bridge.get(@bridge.get(v_dom, "window"), "CustomEvent"),
          ),
          (
            "setInterval",
            @bridge.value((v_callback : @bridge.V) => {
              ({
                v_refresh = v_callback
                v_refresh
              })
              |> ignore
              return @bridge.value(0)
            }),
          ),
          (
            "fetch",
            @bridge.value((_v__url : @bridge.V, v_request : @bridge.V) => {
              @bridge.promise(() => {
                let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
                v_body.val = @bridge.checked_call(
                  @bridge.global("JSON"),
                  "parse",
                  [@bridge.get(v_request, "body")],
                )
                @bridge.checked_call(v_requests, "push", [v_body.val]) |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_body.val, "action"),
                        @bridge.value("answer_question"),
                      ),
                    ),
                  ) {
                  @bridge.put(v_state, "questions", @bridge.list([])) |> ignore
                }
                return @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.checked_invoke(
                          @bridge.global("structuredClone"),
                          [v_state],
                        )
                      })
                    }),
                  ),
                ])
              })
            }),
          ),
        ])
        let v_previous : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [
            @bridge.checked_call(
              @bridge.checked_call(@bridge.global("Object"), "keys", [
                v_replacements,
              ]),
              "map",
              [
                @bridge.value((v_key : @bridge.V) => {
                  @bridge.list([
                    v_key,
                    @bridge.call(
                      @bridge.global("Object"),
                      "getOwnPropertyDescriptor",
                      [@bridge.global("globalThis"), v_key],
                    ),
                  ])
                }),
              ],
            ),
          ],
        )
        let mut v_dispose : @bridge.V = @bridge.missing
        {
          let outcome = @bridge.attempt_async(() => {
            for
              item_1443 in @bridge.entries(
                @bridge.checked_call(@bridge.global("Object"), "entries", [
                  v_replacements,
                ]),
              ) {
              let group_1454 : @bridge.V = item_1443
              let v_key : @bridge.V = @bridge.get(group_1454, "0")
              let v_value : @bridge.V = @bridge.get(group_1454, "1")
              @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
                @bridge.global("globalThis"),
                v_key,
                @bridge.object([
                  ("configurable", @bridge.value(true)),
                  ("writable", @bridge.value(true)),
                  ("value", v_value),
                ]),
              ])
              |> ignore
            }
            ({
              v_dispose = @bridge.checked_invoke(
                @bridge.get(bindings, "installMoonCodeTaskControls"),
                [],
              )
              v_dispose
            })
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(0),
                  ])
                }),
              ]),
            )
            |> ignore
            let v_inspector : @bridge.V = @bridge.checked_call(
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
              "querySelector",
              [@bridge.value("details")],
            )
            let v_composer : @bridge.V = @bridge.checked_call(
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
              "querySelector",
              [@bridge.value("#composer")],
            )
            @bridge.put(
              v_composer,
              "value",
              @bridge.value("write me a python version print hello world"),
            )
            |> ignore
            @bridge.checked_call(v_composer, "focus", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_inspector, "open"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.put(
              v_state,
              "questions",
              @bridge.list([
                @bridge.object([
                  ("question_id", @bridge.value("command:question")),
                  ("question", @bridge.value("What should I write?")),
                  ("options", @bridge.list([])),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_invoke(v_refresh, []) |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(0),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_inspector, "open"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_scrolls,
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(@bridge.get(v_dom, "window"), "document"),
                "activeElement",
              ),
              v_composer,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_composer, "value"),
              @bridge.value("write me a python version print hello world"),
            ])
            |> ignore
            @bridge.put(v_inspector, "open", @bridge.value(false)) |> ignore
            @bridge.checked_invoke(v_refresh, []) |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(0),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_inspector, "open"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_scrolls,
              @bridge.value(1),
            ])
            |> ignore
            @bridge.put(v_inspector, "open", @bridge.value(true)) |> ignore
            let v_answer : @bridge.V = @bridge.checked_call(
              v_inspector,
              "querySelector",
              [@bridge.value(".mooncode-task-question textarea")],
            )
            @bridge.put(v_answer, "value", @bridge.get(v_composer, "value"))
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.checked_call(v_inspector, "querySelectorAll", [
                        @bridge.value("button"),
                      ]),
                    ]),
                  ]),
                ),
                "find",
                [
                  @bridge.value((v_button : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_button, "textContent"),
                        @bridge.value("Send answer"),
                      ),
                    )
                  }),
                ],
              ),
              "click",
              [],
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(0),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_call(v_requests, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
              @bridge.object([
                ("action", @bridge.value("answer_question")),
                ("question_id", @bridge.value("command:question")),
                ("answer", @bridge.get(v_composer, "value")),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_inspector, "querySelector", [
                @bridge.value(".mooncode-task-question"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            None
          })
          @bridge.checked_invoke_if(v_dispose, []) |> ignore
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
          |> ignore
          for item_3067 in @bridge.entries(v_previous) {
            let group_3078 : @bridge.V = item_3067
            let v_key : @bridge.V = @bridge.get(group_3078, "0")
            let v_descriptor : @bridge.V = @bridge.get(group_3078, "1")
            if @bridge.truth(v_descriptor) {
              @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
                @bridge.global("globalThis"),
                v_key,
                v_descriptor,
              ])
              |> ignore
            } else {
              @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_key))
              |> ignore
            }
          }
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "single-agent task controls edit the working plan without a separate goal form",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [
            @bridge.value(
              "<div data-mooncode-task-controls data-session-id=\"task\"></div>",
            ),
            @bridge.object([("url", @bridge.value("http://localhost/"))]),
          ],
        )
        let v_state : @bridge.V = @bridge.object([
          ("queue", @bridge.list([])),
          ("questions", @bridge.list([])),
          ("workers", @bridge.list([])),
          ("plan", @bridge.value("Inspect, repair, verify")),
          ("recap", @bridge.value("")),
          (
            "context",
            @bridge.object([
              ("book_root", @bridge.value("/book")),
              ("conversation", @bridge.list([])),
            ]),
          ),
        ])
        let v_requests : @bridge.V = @bridge.list([])
        let v_replacements : @bridge.V = @bridge.object([
          ("window", @bridge.get(v_dom, "window")),
          ("document", @bridge.get(@bridge.get(v_dom, "window"), "document")),
          (
            "MutationObserver",
            @bridge.get(@bridge.get(v_dom, "window"), "MutationObserver"),
          ),
          (
            "CustomEvent",
            @bridge.get(@bridge.get(v_dom, "window"), "CustomEvent"),
          ),
          ("setInterval", @bridge.value(() => @bridge.value(0))),
          (
            "fetch",
            @bridge.value((_v__url : @bridge.V, v_request : @bridge.V) => {
              @bridge.promise(() => {
                let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
                v_body.val = @bridge.checked_call(
                  @bridge.global("JSON"),
                  "parse",
                  [@bridge.get(v_request, "body")],
                )
                @bridge.checked_call(v_requests, "push", [v_body.val]) |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_body.val, "action"),
                        @bridge.value("set_plan"),
                      ),
                    ),
                  ) {
                  @bridge.put(v_state, "plan", @bridge.get(v_body.val, "plan"))
                  |> ignore
                }
                return @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.checked_invoke(
                          @bridge.global("structuredClone"),
                          [v_state],
                        )
                      })
                    }),
                  ),
                ])
              })
            }),
          ),
        ])
        let v_previous : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [
            @bridge.checked_call(
              @bridge.checked_call(@bridge.global("Object"), "keys", [
                v_replacements,
              ]),
              "map",
              [
                @bridge.value((v_key : @bridge.V) => {
                  @bridge.list([
                    v_key,
                    @bridge.call(
                      @bridge.global("Object"),
                      "getOwnPropertyDescriptor",
                      [@bridge.global("globalThis"), v_key],
                    ),
                  ])
                }),
              ],
            ),
          ],
        )
        let mut v_dispose : @bridge.V = @bridge.missing
        {
          let outcome = @bridge.attempt_async(() => {
            let v_label : Ref[@bridge.V] = Ref(@bridge.missing)
            for
              item_4213 in @bridge.entries(
                @bridge.checked_call(@bridge.global("Object"), "entries", [
                  v_replacements,
                ]),
              ) {
              let group_4224 : @bridge.V = item_4213
              let v_key : @bridge.V = @bridge.get(group_4224, "0")
              let v_value : @bridge.V = @bridge.get(group_4224, "1")
              @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
                @bridge.global("globalThis"),
                v_key,
                @bridge.object([
                  ("configurable", @bridge.value(true)),
                  ("writable", @bridge.value(true)),
                  ("value", v_value),
                ]),
              ])
              |> ignore
            }
            ({
              v_dispose = @bridge.checked_invoke(
                @bridge.get(bindings, "installMoonCodeTaskControls"),
                [],
              )
              v_dispose
            })
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(0),
                  ])
                }),
              ]),
            )
            |> ignore
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
              "querySelector",
              [@bridge.value("[data-mooncode-task-controls]")],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(v_root, "textContent"),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Working plan"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(bindings, "assert"),
              "doesNotMatch",
              [
                @bridge.get(v_root, "textContent"),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value(
                    "Set goal|Done when|No delegated agents yet|Agent team",
                  ),
                  @bridge.value(""),
                ]),
              ],
            )
            |> ignore
            v_label.val = @bridge.checked_call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.checked_call(v_root, "querySelectorAll", [
                      @bridge.value("label"),
                    ]),
                  ]),
                ]),
              ),
              "find",
              [
                @bridge.value((v_label : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_label, "firstChild"),
                        "textContent",
                      ),
                      @bridge.value("Working plan"),
                    ),
                  )
                }),
              ],
            )
            @bridge.put(
              @bridge.checked_call(v_label.val, "querySelector", [
                @bridge.value("textarea"),
              ]),
              "value",
              @bridge.value("Deliver the verified repair"),
            )
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.checked_call(v_root, "querySelectorAll", [
                        @bridge.value("button"),
                      ]),
                    ]),
                  ]),
                ),
                "find",
                [
                  @bridge.value((v_button : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_button, "textContent"),
                        @bridge.value("Save plan"),
                      ),
                    )
                  }),
                ],
              ),
              "click",
              [],
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("setTimeout"), [
                    v_resolve,
                    @bridge.value(0),
                  ])
                }),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_call(v_requests, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
              @bridge.object([
                ("action", @bridge.value("set_plan")),
                ("plan", @bridge.value("Deliver the verified repair")),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_state, "plan"),
              @bridge.value("Deliver the verified repair"),
            ])
            |> ignore
            None
          })
          @bridge.checked_invoke_if(v_dispose, []) |> ignore
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
          |> ignore
          for item_5257 in @bridge.entries(v_previous) {
            let group_5268 : @bridge.V = item_5257
            let v_key : @bridge.V = @bridge.get(group_5268, "0")
            let v_descriptor : @bridge.V = @bridge.get(group_5268, "1")
            if @bridge.truth(v_descriptor) {
              @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
                @bridge.global("globalThis"),
                v_key,
                v_descriptor,
              ])
              |> ignore
            } else {
              @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_key))
              |> ignore
            }
          }
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
