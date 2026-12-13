///|
/// ui/rabbita-desk/mooncode-compare-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_create_comparison_session : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_refresh_comparison_sessions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start_comparison_branches : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_comparisons : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_comparison_needs_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_watch_comparison : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_comparison_session : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_moon_code_compare_from : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_comparison_sessions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_moon_code_compare : Ref[@bridge.V] = Ref(@bridge.missing)
  v_create_comparison_session.val = @bridge.value((
    v_root : @bridge.V,
    v_branch : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
          @bridge.value("/api/mooncode/sessions"),
          @bridge.object([
            ("method", @bridge.value("POST")),
            (
              "headers",
              @bridge.object([
                ("content-type", @bridge.value("application/json")),
              ]),
            ),
            (
              "body",
              @bridge.checked_call(
                @bridge.environment(bindings, "JSON"),
                "stringify",
                [
                  {
                    let object_212 = @bridge.object([])
                    @bridge.put(object_212, "action", @bridge.value("prompt"))
                    |> ignore
                    @bridge.put(
                      object_212,
                      "workspace_id",
                      @bridge.alternative(
                        @bridge.get(
                          @bridge.get(v_root, "dataset"),
                          "workspaceId",
                        ),
                        () => @bridge.value(""),
                      ),
                    )
                    |> ignore
                    @bridge.put(
                      object_212,
                      "title",
                      @bridge.get(v_branch, "title"),
                    )
                    |> ignore
                    @bridge.put(
                      object_212,
                      "message",
                      @bridge.get(v_branch, "prompt"),
                    )
                    |> ignore
                    @bridge.put(
                      object_212,
                      "model",
                      @bridge.alternative(@bridge.get(v_branch, "model"), () => {
                        @bridge.value("")
                      }),
                    )
                    |> ignore
                    @bridge.call(
                      @bridge.environment(bindings, "Object"),
                      "assign",
                      [
                        object_212,
                        if @bridge.truth(@bridge.get(v_branch, "task_intent")) {
                          @bridge.object([
                            (
                              "task_intent",
                              @bridge.get(v_branch, "task_intent"),
                            ),
                          ])
                        } else {
                          @bridge.object([])
                        },
                      ],
                    )
                    |> ignore
                    @bridge.put(
                      object_212,
                      "client_turn_id",
                      @bridge.alternative(
                        @bridge.get(v_branch, "client_turn_id"),
                        () => {
                          @bridge.value(
                            "compare-" +
                            @bridge.text(
                              @bridge.checked_call(
                                @bridge.get(v_branch, "label"),
                                "toLowerCase",
                                [],
                              ),
                            ) +
                            "-" +
                            @bridge.text(
                              @bridge.alternative(
                                @bridge.checked_method_if(
                                  @bridge.get(
                                    @bridge.environment(bindings, "globalThis"),
                                    "crypto",
                                  ),
                                  "randomUUID",
                                  [],
                                ),
                                () => {
                                  @bridge.checked_call(
                                    @bridge.environment(bindings, "Date"),
                                    "now",
                                    [],
                                  )
                                },
                              ),
                            ) +
                            "",
                          )
                        },
                      ),
                    )
                    |> ignore
                    @bridge.put(
                      object_212,
                      "planner_reasoning_effort",
                      @bridge.value("high"),
                    )
                    |> ignore
                    @bridge.put(
                      object_212,
                      "context_path",
                      @bridge.alternative(
                        @bridge.get(
                          @bridge.get(v_root, "dataset"),
                          "contextPath",
                        ),
                        () => @bridge.value(""),
                      ),
                    )
                    |> ignore
                    @bridge.put(
                      object_212,
                      "comparison",
                      @bridge.object([
                        (
                          "contract",
                          @bridge.value(
                            "moondesk.mooncode_comparison_branch.v1",
                          ),
                        ),
                        (
                          "comparison_id",
                          @bridge.get(v_branch, "comparison_id"),
                        ),
                        (
                          "baseline_request_digest",
                          @bridge.get(v_branch, "baseline_request_digest"),
                        ),
                        ("branch", @bridge.get(v_branch, "label")),
                      ]),
                    )
                    |> ignore
                    object_212
                  },
                ],
              ),
            ),
          ]),
        ]),
      )
      let v_payload : @bridge.V = @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_response, "json", []),
          "catch",
          [@bridge.value(() => @bridge.object([]))],
        ),
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_payload, "id"))),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.environment(bindings, "Error"), [
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_payload, "error"), "message"),
                  () => @bridge.get(v_payload, "error"),
                ),
                () => @bridge.get(v_payload, "message"),
              ),
              () => {
                @bridge.value(
                  "Branch " +
                  @bridge.text(@bridge.get(v_branch, "label")) +
                  " was not accepted",
                )
              },
            ),
          ]),
        )
      }
      return {
        let object_1150 = @bridge.object([])
        @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
          object_1150, v_branch,
        ])
        |> ignore
        @bridge.put(object_1150, "id", @bridge.get(v_payload, "id")) |> ignore
        @bridge.put(
          object_1150,
          "status",
          @bridge.alternative(@bridge.get(v_payload, "status"), () => {
            @bridge.value("queued")
          }),
        )
        |> ignore
        object_1150
      }
    })
  })
  v_refresh_comparison_sessions.val = @bridge.value((v_sessions : @bridge.V) => {
    @bridge.promise(() => {
      let group_1280 : @bridge.V = @bridge.resolve(
        @bridge.invoke(
          @bridge.get(bindings, "load:./mooncode-compare-evidence-runtime.js"),
          [],
        ),
      )
      let v_comparison_session_projection : @bridge.V = @bridge.get(
        group_1280, "comparisonSessionProjection",
      )
      let v_comparison_answer_projection : @bridge.V = @bridge.get(
        group_1280, "comparisonAnswerProjection",
      )
      return @bridge.checked_call(
        @bridge.environment(bindings, "Promise"),
        "all",
        [
          @bridge.checked_call(v_sessions, "map", [
            @bridge.value((v_session : @bridge.V) => {
              @bridge.promise(() => {
                match
                  @bridge.attempt_async(() => {
                    let v_response : @bridge.V = @bridge.resolve(
                      @bridge.checked_invoke(
                        @bridge.environment(bindings, "fetch"),
                        [
                          @bridge.value(
                            "/api/mooncode/sessions/" +
                            @bridge.text(
                              @bridge.checked_invoke(
                                @bridge.environment(
                                  bindings, "encodeURIComponent",
                                ),
                                [@bridge.get(v_session, "id")],
                              ),
                            ) +
                            "?format=compact",
                          ),
                        ],
                      ),
                    )
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_response, "ok")),
                        ),
                      ) {
                      return Some(
                        @bridge.invalid(
                          @bridge.checked_construct(
                            @bridge.environment(bindings, "Error"),
                            [
                              @bridge.value(
                                "Conversation unavailable (" +
                                @bridge.text(@bridge.get(v_response, "status")) +
                                ")",
                              ),
                            ],
                          ),
                        ),
                      )
                    }
                    let v_payload : @bridge.V = @bridge.resolve(
                      @bridge.checked_call(v_response, "json", []),
                    )
                    let v_task_response : @bridge.V = @bridge.resolve(
                      @bridge.checked_invoke(
                        @bridge.environment(bindings, "fetch"),
                        [
                          @bridge.value(
                            "/api/mooncode/sessions/" +
                            @bridge.text(
                              @bridge.checked_invoke(
                                @bridge.environment(
                                  bindings, "encodeURIComponent",
                                ),
                                [@bridge.get(v_session, "id")],
                              ),
                            ) +
                            "/task-controls",
                          ),
                          @bridge.object([
                            ("method", @bridge.value("POST")),
                            (
                              "headers",
                              @bridge.object([
                                (
                                  "Content-Type",
                                  @bridge.value("application/json"),
                                ),
                              ]),
                            ),
                            (
                              "body",
                              @bridge.checked_call(
                                @bridge.environment(bindings, "JSON"),
                                "stringify",
                                [
                                  @bridge.object([
                                    ("action", @bridge.value("inspect")),
                                  ]),
                                ],
                              ),
                            ),
                          ]),
                        ],
                      ),
                    )
                    let v_task : @bridge.V = if @bridge.truth(
                        @bridge.get(v_task_response, "ok"),
                      ) {
                      @bridge.resolve(
                        @bridge.checked_call(v_task_response, "json", []),
                      )
                    } else {
                      @bridge.null_value
                    }
                    let v_answer : @bridge.V = if @bridge.truth(v_task) {
                      @bridge.checked_invoke(v_comparison_answer_projection, [
                        v_task,
                      ])
                    } else {
                      @bridge.object([])
                    }
                    return Some(
                      {
                        let object_2094 = @bridge.object([])
                        @bridge.call(
                          @bridge.environment(bindings, "Object"),
                          "assign",
                          [object_2094, v_session],
                        )
                        |> ignore
                        @bridge.call(
                          @bridge.environment(bindings, "Object"),
                          "assign",
                          [
                            object_2094,
                            @bridge.checked_invoke(
                              v_comparison_session_projection,
                              [v_payload],
                            ),
                          ],
                        )
                        |> ignore
                        @bridge.call(
                          @bridge.environment(bindings, "Object"),
                          "assign",
                          [object_2094, v_answer],
                        )
                        |> ignore
                        @bridge.put(
                          object_2094,
                          "model",
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.get(v_answer, "model"),
                              () => @bridge.get(v_session, "model"),
                            ),
                            () => @bridge.value(""),
                          ),
                        )
                        |> ignore
                        @bridge.put(
                          object_2094,
                          "refresh_error",
                          @bridge.value(""),
                        )
                        |> ignore
                        object_2094
                      },
                    )
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(_) =>
                    return {
                      let object_2251 = @bridge.object([])
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_2251, v_session],
                      )
                      |> ignore
                      @bridge.put(
                        object_2251,
                        "refresh_error",
                        @bridge.value(
                          "Could not refresh this conversation. Its last result is preserved.",
                        ),
                      )
                      |> ignore
                      object_2251
                    }
                }
                @bridge.missing
              })
            }),
          ]),
        ],
      )
    })
  })
  v_start_comparison_branches.val = @bridge.value((
    v_branches : @bridge.V,
    v_create : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_progress : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(() => @bridge.promise(() => @bridge.missing))
    })
    @bridge.promise(() => {
      let v_sessions : @bridge.V = @bridge.list([])
      let v_failed : @bridge.V = @bridge.list([])
      let mut v_save : @bridge.V = @bridge.checked_call(
        @bridge.environment(bindings, "Promise"),
        "resolve",
        [],
      )
      @bridge.resolve(
        @bridge.checked_call(@bridge.environment(bindings, "Promise"), "all", [
          @bridge.checked_call(v_branches, "map", [
            @bridge.value((v_branch : @bridge.V) => {
              @bridge.promise(() => {
                match
                  @bridge.attempt_async(() => {
                    @bridge.checked_call(v_sessions, "push", [
                      @bridge.resolve(
                        @bridge.checked_invoke(v_create, [v_branch]),
                      ),
                    ])
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(failure) => {
                    let v_error : @bridge.V = failure
                    @bridge.checked_call(v_failed, "push", [
                      {
                        let object_2656 = @bridge.object([])
                        @bridge.call(
                          @bridge.environment(bindings, "Object"),
                          "assign",
                          [object_2656, v_branch],
                        )
                        |> ignore
                        @bridge.put(
                          object_2656,
                          "error",
                          @bridge.checked_invoke(
                            @bridge.environment(bindings, "String"),
                            [
                              @bridge.alternative(
                                @bridge.get(v_error, "message"),
                                () => v_error,
                              ),
                            ],
                          ),
                        )
                        |> ignore
                        object_2656
                      },
                    ])
                    |> ignore
                  }
                }
                let v_snapshot : @bridge.V = @bridge.object([
                  (
                    "sessions",
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(
                          @bridge.environment(bindings, "Array"),
                          "from",
                          [v_sessions],
                        ),
                      ]),
                    ),
                  ),
                  (
                    "failed_branches",
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(
                          @bridge.environment(bindings, "Array"),
                          "from",
                          [v_failed],
                        ),
                      ]),
                    ),
                  ),
                ])
                ({
                  v_save = @bridge.checked_call(v_save, "then", [
                    @bridge.value(() => @bridge.invoke(v_progress, [v_snapshot])),
                  ])
                  v_save
                })
                |> ignore
                @bridge.resolve(v_save) |> ignore
                @bridge.missing
              })
            }),
          ]),
        ]),
      )
      |> ignore
      return @bridge.object([
        (
          "sessions",
          @bridge.checked_call(v_sessions, "sort", [
            @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
              @bridge.call(@bridge.get(v_a, "label"), "localeCompare", [
                @bridge.get(v_b, "label"),
              ])
            }),
          ]),
        ),
        ("failed_branches", v_failed),
      ])
    })
  })
  v_comparison_needs_refresh.val = @bridge.value((v_sessions : @bridge.V) => {
    return @bridge.call(v_sessions, "some", [
      @bridge.value((v_session : @bridge.V) => {
        let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
        v_status.val = @bridge.alternative(
          @bridge.get(v_session, "turn_status"),
          () => @bridge.get(v_session, "status"),
        )
        if @bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("completed"),
                @bridge.value("done"),
                @bridge.value("failed"),
                @bridge.value("cancelled"),
                @bridge.value("stopped"),
              ]),
              "includes",
              [v_status.val],
            ),
          ) {
          return @bridge.value(false)
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_status.val, @bridge.value("idle"))),
              () => @bridge.get(v_session, "answer"),
            ),
          ) {
          return @bridge.value(false)
        }
        return @bridge.value(true)
      }),
    ])
  })
  v_watch_comparison.val = @bridge.value((
    v_panel : @bridge.V,
    v_root : @bridge.V,
    v_comparison : @bridge.V,
  ) => {
    let v_tick : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_previous : @bridge.V = @bridge.call(v_comparisons.val, "get", [
      v_panel,
    ])
    if @bridge.truth(@bridge.get(v_previous, "timer")) {
      @bridge.invoke(@bridge.environment(bindings, "clearTimeout"), [
        @bridge.get(v_previous, "timer"),
      ])
      |> ignore
    }
    let v_state : @bridge.V = @bridge.object([
      ("comparison", v_comparison),
      ("timer", @bridge.null_value),
    ])
    @bridge.call(v_comparisons.val, "set", [v_panel, v_state]) |> ignore
    v_tick.val = @bridge.value(() => {
      @bridge.promise(() => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_panel, "isConnected"))),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.checked_call(v_comparisons.val, "get", [v_panel]),
                    v_state,
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.environment(bindings, "document"),
                  "visibilityState",
                ),
                @bridge.value("hidden"),
              ),
            ),
          ) {
          let v_sessions : Ref[@bridge.V] = Ref(@bridge.missing)
          v_sessions.val = @bridge.resolve(
            @bridge.checked_invoke(v_refresh_comparison_sessions.val, [
              @bridge.get(v_comparison, "sessions"),
            ]),
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.checked_call(v_comparisons.val, "get", [v_panel]),
                    v_state,
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_panel, "isConnected")),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.checked_call(
                    @bridge.environment(bindings, "JSON"),
                    "stringify",
                    [v_sessions.val],
                  ),
                  @bridge.checked_call(
                    @bridge.environment(bindings, "JSON"),
                    "stringify",
                    [@bridge.get(v_comparison, "sessions")],
                  ),
                ),
              ),
            ) {
            @bridge.put(v_comparison, "sessions", v_sessions.val) |> ignore
            @bridge.put(
              v_comparison,
              "updated_at",
              @bridge.checked_call(
                @bridge.checked_construct(
                  @bridge.environment(bindings, "Date"),
                  [],
                ),
                "toISOString",
                [],
              ),
            )
            |> ignore
            let group_4028 : @bridge.V = @bridge.resolve(
              @bridge.invoke(
                @bridge.get(
                  bindings, "load:./mooncode-compare-evidence-runtime.js",
                ),
                [],
              ),
            )
            let v_save_comparison : @bridge.V = @bridge.get(
              group_4028, "saveComparison",
            )
            @bridge.checked_call(
              @bridge.environment(bindings, "Object"),
              "assign",
              [
                v_comparison,
                @bridge.resolve(
                  @bridge.checked_invoke(v_save_comparison, [
                    v_root, v_comparison,
                  ]),
                ),
              ],
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_render_comparison_sessions.val, [
                v_panel, v_root, v_comparison,
              ]),
            )
            |> ignore
          }
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.checked_call(v_comparisons.val, "get", [v_panel]),
                    v_state,
                  ),
                ),
                () => @bridge.get(v_panel, "isConnected"),
              ),
              () => {
                @bridge.checked_invoke(v_comparison_needs_refresh.val, [
                  @bridge.get(v_comparison, "sessions"),
                ])
              },
            ),
          ) {
          @bridge.put(
            v_state,
            "timer",
            @bridge.checked_invoke(
              @bridge.environment(bindings, "setTimeout"),
              [v_tick.val, @bridge.value(4000)],
            ),
          )
          |> ignore
        }
        @bridge.missing
      })
    })
    @bridge.put(
      v_state,
      "timer",
      @bridge.invoke(@bridge.environment(bindings, "setTimeout"), [
        v_tick.val,
        @bridge.value(1500),
      ]),
    )
    |> ignore
    @bridge.missing
  })
  v_open_comparison_session.val = @bridge.value((v_session : @bridge.V) => {
    @bridge.call(@bridge.environment(bindings, "window"), "dispatchEvent", [
      @bridge.construct(@bridge.environment(bindings, "CustomEvent"), [
        @bridge.value("moondesk:open-code-session"),
        @bridge.object([
          (
            "detail",
            @bridge.object([("sessionId", @bridge.get(v_session, "id"))]),
          ),
        ]),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  v_open_moon_code_compare_from.val = @bridge.value((
    v_root : @bridge.V,
    v_action : @bridge.V,
  ) => {
    let v_messages : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "Array"),
      "from",
      [
        @bridge.call(
          @bridge.environment(bindings, "document"),
          "querySelectorAll",
          [@bridge.value("[data-testid=\"mooncode-message\"]")],
        ),
      ],
    )
    let v_current_index : @bridge.V = @bridge.call(v_messages, "indexOf", [
      @bridge.call(v_action, "closest", [
        @bridge.value("[data-testid=\"mooncode-message\"]"),
      ]),
    ])
    let v_prior : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.call(v_messages, "slice", [
          @bridge.value(0),
          @bridge.call(@bridge.environment(bindings, "Math"), "max", [
            @bridge.value(0),
            v_current_index,
          ]),
        ]),
        "reverse",
        [],
      ),
      "find",
      [
        @bridge.value((v_message : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_message, "dataset"), "role"),
              @bridge.value("user"),
            ),
          )
        }),
      ],
    )
    let v_goal : @bridge.V = @bridge.alternative(
      @bridge.method_if(
        @bridge.get(
          @bridge.method_if(v_prior, "querySelector", [
            @bridge.value(".mooncode-message-body"),
          ]),
          "textContent",
        ),
        "trim",
        [],
      ),
      () => {
        @bridge.value(
          "Try a materially different implementation for the current result.",
        )
      },
    )
    @bridge.put(v_root, "open", @bridge.value(true)) |> ignore
    @bridge.method_if(
      @bridge.method_if(
        @bridge.call(v_root, "closest", [
          @bridge.value("[data-testid=\"mooncode-center\"]"),
        ]),
        "querySelector",
        [@bridge.value("button[data-workbench-view=\"compare\"]")],
      ),
      "click",
      [],
    )
    |> ignore
    @bridge.method_if(
      @bridge.call(v_root, "querySelector", [
        @bridge.value("[data-developer-tool-tab=\"compare\"]"),
      ]),
      "click",
      [],
    )
    |> ignore
    let v_field : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-developer-compare-goal]"),
    ])
    if @bridge.truth(
        @bridge.call(
          @bridge.get(
            @bridge.environment(bindings, "HTMLTextAreaElement"),
            "prototype",
          ),
          "isPrototypeOf",
          [v_field],
        ),
      ) {
      @bridge.put(v_field, "value", v_goal) |> ignore
      @bridge.call(v_field, "dispatchEvent", [
        @bridge.construct(@bridge.environment(bindings, "Event"), [
          @bridge.value("input"),
          @bridge.object([("bubbles", @bridge.value(true))]),
        ]),
      ])
      |> ignore
      @bridge.call(v_field, "focus", []) |> ignore
    } else {
      @bridge.put(v_root, "__mooncodeCompareDraft", v_goal) |> ignore
    }
    @bridge.missing
  })
  v_render_comparison_sessions.val = @bridge.value((
    v_panel : @bridge.V,
    v_root : @bridge.V,
    v_comparison : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let group_5680 : @bridge.V = @bridge.resolve(
        @bridge.invoke(
          @bridge.get(bindings, "load:./mooncode-compare-evidence-runtime.js"),
          [],
        ),
      )
      let v_save_comparison : @bridge.V = @bridge.get(
        group_5680, "saveComparison",
      )
      let v_host : @bridge.V = @bridge.alternative(
        @bridge.checked_call(v_panel, "querySelector", [
          @bridge.value("[data-developer-compare-results-host]"),
        ]),
        () => v_panel,
      )
      @bridge.checked_call(v_host, "replaceChildren", []) |> ignore
      let v_results : @bridge.V = @bridge.checked_call(
        @bridge.environment(bindings, "document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.put(
        v_results,
        "className",
        @bridge.value("mooncode-compare-results"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_results, "dataset"),
        "developerCompareResults",
        @bridge.value("true"),
      )
      |> ignore
      let v_heading : @bridge.V = @bridge.checked_call(
        @bridge.environment(bindings, "document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.put(
        v_heading,
        "className",
        @bridge.value("mooncode-compare-run-heading"),
      )
      |> ignore
      @bridge.put(
        v_heading,
        "innerHTML",
        @bridge.value("<strong></strong><small></small>"),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_call(v_heading, "querySelector", [
          @bridge.value("strong"),
        ]),
        "textContent",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_comparison, "mode"),
                @bridge.value("models"),
              ),
            ),
          ) {
          @bridge.value("Compare model answers")
        } else {
          @bridge.value("Compare approaches")
        },
      )
      |> ignore
      @bridge.put(
        @bridge.checked_call(v_heading, "querySelector", [
          @bridge.value("small"),
        ]),
        "textContent",
        @bridge.get(v_comparison, "goal"),
      )
      |> ignore
      @bridge.checked_call(v_results, "append", [v_heading]) |> ignore
      for item_6389 in @bridge.entries(@bridge.get(v_comparison, "sessions")) {
        let v_session : @bridge.V = item_6389
        let v_card : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("article")],
        )
        @bridge.put(
          v_card,
          "className",
          @bridge.value("mooncode-compare-result"),
        )
        |> ignore
        let v_title : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("strong")],
        )
        @bridge.put(
          v_title,
          "textContent",
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_session, "label")) +
            " · " +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_session, "model"), () => {
                @bridge.value("Default model")
              }),
            ) +
            "",
          ),
        )
        |> ignore
        let v_detail : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("small")],
        )
        @bridge.put(
          v_detail,
          "textContent",
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_session, "status")) +
            " · " +
            @bridge.text(
              @bridge.alternative(
                @bridge.get(v_session, "verified_test_count"),
                () => @bridge.value(0),
              ),
            ) +
            " checks · " +
            @bridge.text(
              @bridge.alternative(
                @bridge.get(v_session, "pending_diff_count"),
                () => @bridge.value(0),
              ),
            ) +
            " changes",
          ),
        )
        |> ignore
        let v_answer : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("pre")],
        )
        @bridge.put(
          v_answer,
          "className",
          @bridge.value("mooncode-comparison-answer"),
        )
        |> ignore
        @bridge.put(
          v_answer,
          "textContent",
          @bridge.alternative(@bridge.get(v_session, "answer"), () => {
            @bridge.value(
              "The answer will appear here as this task progresses.",
            )
          }),
        )
        |> ignore
        let v_usage : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("small")],
        )
        @bridge.put(
          v_usage,
          "textContent",
          if @bridge.truth(@bridge.get(v_session, "usage_measured")) {
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.checked_call(
                  @bridge.get(v_session, "input_tokens"),
                  "toLocaleString",
                  [],
                ),
              ) +
              " input · " +
              @bridge.text(
                @bridge.checked_call(
                  @bridge.get(v_session, "output_tokens"),
                  "toLocaleString",
                  [],
                ),
              ) +
              " output tokens",
            )
          } else {
            @bridge.value("Usage has not been reported by the provider.")
          },
        )
        |> ignore
        let v_open : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_open, "type", @bridge.value("button")) |> ignore
        @bridge.put(
          v_open,
          "className",
          @bridge.value("mooncode-developer-terminal-submit"),
        )
        |> ignore
        @bridge.put(v_open, "textContent", @bridge.value("Open conversation"))
        |> ignore
        @bridge.checked_call(v_open, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_open_comparison_session.val, [v_session])
          }),
        ])
        |> ignore
        let v_choose : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_choose, "type", @bridge.value("button")) |> ignore
        @bridge.put(
          v_choose,
          "className",
          @bridge.value("mooncode-developer-terminal-submit"),
        )
        |> ignore
        @bridge.put(
          v_choose,
          "textContent",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_comparison, "selected_branch"),
                  @bridge.get(v_session, "label"),
                ),
              ),
            ) {
            @bridge.value("Chosen approach")
          } else {
            @bridge.value("Continue with this")
          },
        )
        |> ignore
        @bridge.put(
          v_choose,
          "disabled",
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_comparison, "selected_branch"),
              @bridge.get(v_session, "label"),
            ),
          ),
        )
        |> ignore
        @bridge.checked_call(v_choose, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.put(v_choose, "disabled", @bridge.value(true)) |> ignore
              @bridge.put(
                v_comparison,
                "selected_branch",
                @bridge.get(v_session, "label"),
              )
              |> ignore
              @bridge.put(
                v_comparison,
                "selected_at",
                @bridge.checked_call(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Date"),
                    [],
                  ),
                  "toISOString",
                  [],
                ),
              )
              |> ignore
              let v_persisted : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_save_comparison, [v_root, v_comparison]),
              )
              @bridge.checked_call(
                @bridge.environment(bindings, "Object"),
                "assign",
                [v_comparison, v_persisted],
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_render_comparison_sessions.val, [
                  v_panel, v_root, v_comparison,
                ]),
              )
              |> ignore
              @bridge.checked_invoke(v_open_comparison_session.val, [v_session])
              |> ignore
              @bridge.missing
            })
          }),
        ])
        |> ignore
        @bridge.checked_call(v_card, "append", [
          v_title, v_detail, v_answer, v_usage, v_open, v_choose,
        ])
        |> ignore
        if @bridge.truth(@bridge.get(v_session, "refresh_error")) {
          let v_warning : @bridge.V = @bridge.checked_call(
            @bridge.environment(bindings, "document"),
            "createElement",
            [@bridge.value("p")],
          )
          @bridge.put(
            v_warning,
            "textContent",
            @bridge.get(v_session, "refresh_error"),
          )
          |> ignore
          @bridge.checked_call(v_card, "append", [v_warning]) |> ignore
        }
        @bridge.checked_call(v_results, "append", [v_card]) |> ignore
      }
      for
        item_8518 in @bridge.entries(
          @bridge.alternative(@bridge.get(v_comparison, "failed_branches"), () => {
            @bridge.list([])
          }),
        ) {
        let v_failed : @bridge.V = item_8518
        let v_card : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("article")],
        )
        @bridge.put(
          v_card,
          "className",
          @bridge.value("mooncode-compare-result"),
        )
        |> ignore
        let v_title : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("strong")],
        )
        @bridge.put(
          v_title,
          "textContent",
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_failed, "label")) +
            " · Not started",
          ),
        )
        |> ignore
        let v_problem : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("p")],
        )
        @bridge.put(
          v_problem,
          "textContent",
          @bridge.alternative(@bridge.get(v_failed, "error"), () => {
            @bridge.value("This branch has not started.")
          }),
        )
        |> ignore
        let v_retry : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("button")],
        )
        @bridge.put(v_retry, "type", @bridge.value("button")) |> ignore
        @bridge.put(v_retry, "className", @bridge.value("secondary-button"))
        |> ignore
        @bridge.put(
          v_retry,
          "textContent",
          @bridge.value(
            "Retry " + @bridge.text(@bridge.get(v_failed, "label")) + " only",
          ),
        )
        |> ignore
        @bridge.checked_call(v_retry, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.put(v_retry, "disabled", @bridge.value(true)) |> ignore
              match
                @bridge.attempt_async(() => {
                  let v_session : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_create_comparison_session.val, [
                      v_root, v_failed,
                    ]),
                  )
                  @bridge.checked_call(
                    @bridge.get(v_comparison, "sessions"),
                    "push",
                    [v_session],
                  )
                  |> ignore
                  @bridge.checked_call(
                    @bridge.get(v_comparison, "sessions"),
                    "sort",
                    [
                      @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                        @bridge.call(
                          @bridge.get(v_a, "label"),
                          "localeCompare",
                          [@bridge.get(v_b, "label")],
                        )
                      }),
                    ],
                  )
                  |> ignore
                  @bridge.put(
                    v_comparison,
                    "failed_branches",
                    @bridge.checked_call(
                      @bridge.get(v_comparison, "failed_branches"),
                      "filter",
                      [
                        @bridge.value((v_branch : @bridge.V) => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_branch, "label"),
                              @bridge.get(v_failed, "label"),
                            ),
                          )
                        }),
                      ],
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    v_comparison,
                    "updated_at",
                    @bridge.checked_call(
                      @bridge.checked_construct(
                        @bridge.environment(bindings, "Date"),
                        [],
                      ),
                      "toISOString",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.checked_call(
                    @bridge.environment(bindings, "Object"),
                    "assign",
                    [
                      v_comparison,
                      @bridge.resolve(
                        @bridge.checked_invoke(v_save_comparison, [
                          v_root, v_comparison,
                        ]),
                      ),
                    ],
                  )
                  |> ignore
                  @bridge.resolve(
                    @bridge.checked_invoke(v_render_comparison_sessions.val, [
                      v_panel, v_root, v_comparison,
                    ]),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_watch_comparison.val, [
                    v_panel, v_root, v_comparison,
                  ])
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  @bridge.put(
                    v_failed,
                    "error",
                    @bridge.get(v_error, "message"),
                  )
                  |> ignore
                  @bridge.put(
                    v_problem,
                    "textContent",
                    @bridge.get(v_error, "message"),
                  )
                  |> ignore
                  @bridge.put(v_retry, "disabled", @bridge.value(false))
                  |> ignore
                  @bridge.put(
                    v_comparison,
                    "updated_at",
                    @bridge.checked_call(
                      @bridge.checked_construct(
                        @bridge.environment(bindings, "Date"),
                        [],
                      ),
                      "toISOString",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.checked_call(
                    @bridge.environment(bindings, "Object"),
                    "assign",
                    [
                      v_comparison,
                      @bridge.resolve(
                        @bridge.checked_invoke(v_save_comparison, [
                          v_root, v_comparison,
                        ]),
                      ),
                    ],
                  )
                  |> ignore
                }
              }
              @bridge.missing
            })
          }),
        ])
        |> ignore
        @bridge.checked_call(v_card, "append", [v_title, v_problem, v_retry])
        |> ignore
        @bridge.checked_call(v_results, "append", [v_card]) |> ignore
      }
      let v_refresh : @bridge.V = @bridge.checked_call(
        @bridge.environment(bindings, "document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_refresh, "type", @bridge.value("button")) |> ignore
      @bridge.put(
        v_refresh,
        "className",
        @bridge.value("secondary-button mooncode-compare-refresh"),
      )
      |> ignore
      @bridge.put(
        v_refresh,
        "textContent",
        @bridge.value("Refresh branch evidence"),
      )
      |> ignore
      @bridge.checked_call(v_refresh, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.put(v_refresh, "disabled", @bridge.value(true)) |> ignore
            @bridge.put(
              v_comparison,
              "sessions",
              @bridge.resolve(
                @bridge.checked_invoke(v_refresh_comparison_sessions.val, [
                  @bridge.get(v_comparison, "sessions"),
                ]),
              ),
            )
            |> ignore
            @bridge.put(
              v_comparison,
              "updated_at",
              @bridge.checked_call(
                @bridge.checked_construct(
                  @bridge.environment(bindings, "Date"),
                  [],
                ),
                "toISOString",
                [],
              ),
            )
            |> ignore
            let v_persisted : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_save_comparison, [v_root, v_comparison]),
            )
            @bridge.checked_call(
              @bridge.environment(bindings, "Object"),
              "assign",
              [v_comparison, v_persisted],
            )
            |> ignore
            @bridge.checked_invoke(v_render_comparison_sessions.val, [
              v_panel, v_root, v_comparison,
            ])
            |> ignore
            @bridge.missing
          })
        }),
      ])
      |> ignore
      @bridge.checked_call(v_results, "append", [v_refresh]) |> ignore
      @bridge.checked_call(v_host, "append", [v_results]) |> ignore
      @bridge.missing
    })
  })
  v_install_moon_code_compare.val = @bridge.value((v_root : @bridge.V) => {
    let v_observer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_panel : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-developer-tool-panel=\"compare\"]"),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_panel],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(v_panel, "dataset"),
              "comparisonRuntimeInstalled",
            ),
            @bridge.value("true"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.get(v_panel, "dataset"),
      "comparisonRuntimeInstalled",
      @bridge.value("true"),
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_panel, "querySelector", [
              @bridge.value("[data-developer-compare-form]"),
            ]),
          ),
        ),
      ) {
      @bridge.put(
        v_panel,
        "innerHTML",
        @bridge.value(
          "\n    <form class=\"mooncode-compare-form\" data-developer-compare-form=\"true\">\n      <label>Goal<textarea data-developer-compare-goal required placeholder=\"What should both approaches accomplish?\"></textarea></label>\n      <div class=\"mooncode-compare-branches\">\n        <label>Approach A<textarea data-developer-compare-a placeholder=\"Direct implementation, library choice, or route A\"></textarea></label>\n        <label>Approach B<textarea data-developer-compare-b placeholder=\"Alternative implementation, library choice, or route B\"></textarea></label>\n      </div>\n      <button class=\"mooncode-developer-terminal-submit\" type=\"submit\">Run isolated comparison</button>\n      <p class=\"mooncode-developer-tool-footnote\" data-testid=\"mooncode-developer-compare-status\" role=\"status\" aria-live=\"polite\"></p>\n    </form><div class=\"mooncode-compare-results-host\" data-developer-compare-results-host=\"true\"></div>",
        ),
      )
      |> ignore
    }
    let v_form : @bridge.V = @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-developer-compare-form]"),
    ])
    let v_goal : @bridge.V = @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-developer-compare-goal]"),
    ])
    let v_approach_a : @bridge.V = @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-developer-compare-a]"),
    ])
    let v_approach_b : @bridge.V = @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-developer-compare-b]"),
    ])
    let v_status : @bridge.V = @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-compare-status\"]"),
    ])
    let v_submit : @bridge.V = @bridge.method_if(v_form, "querySelector", [
      @bridge.value(
        "[data-testid=\"mooncode-developer-compare-submit\"], button[type=\"submit\"]",
      ),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(
                        @bridge.environment(bindings, "HTMLFormElement"),
                        "prototype",
                      ),
                      "isPrototypeOf",
                      [v_form],
                    ),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.get(
                          @bridge.environment(bindings, "HTMLTextAreaElement"),
                          "prototype",
                        ),
                        "isPrototypeOf",
                        [v_goal],
                      ),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(
                        @bridge.environment(bindings, "HTMLTextAreaElement"),
                        "prototype",
                      ),
                      "isPrototypeOf",
                      [v_approach_a],
                    ),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(
                      @bridge.environment(bindings, "HTMLTextAreaElement"),
                      "prototype",
                    ),
                    "isPrototypeOf",
                    [v_approach_b],
                  ),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "HTMLButtonElement"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [v_submit],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_options : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(
      v_options,
      "className",
      @bridge.value("mooncode-comparison-options"),
    )
    |> ignore
    let v_labeled_select : @bridge.V = @bridge.value((
      v_label : @bridge.V,
      v_entries : @bridge.V,
    ) => {
      let v_wrap : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "document"),
        "createElement",
        [@bridge.value("label")],
      )
      @bridge.put(v_wrap, "textContent", v_label) |> ignore
      let v_select : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "document"),
        "createElement",
        [@bridge.value("select")],
      )
      for item_12895 in @bridge.entries(v_entries) {
        let group_12906 : @bridge.V = item_12895
        let v_value : @bridge.V = @bridge.get(group_12906, "0")
        let v_title : @bridge.V = @bridge.get(group_12906, "1")
        @bridge.call(v_select, "add", [
          @bridge.construct(@bridge.environment(bindings, "Option"), [
            v_title, v_value,
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_wrap, "append", [v_select]) |> ignore
      @bridge.call(v_options, "append", [v_wrap]) |> ignore
      return v_select
    })
    let v_mode : @bridge.V = @bridge.invoke(v_labeled_select, [
      @bridge.value("Compare"),
      @bridge.list([
        @bridge.list([
          @bridge.value("approaches"),
          @bridge.value("Implementation approaches"),
        ]),
        @bridge.list([
          @bridge.value("models"),
          @bridge.value("Model answers · read only"),
        ]),
      ]),
    ])
    @bridge.call(
      @bridge.get(@bridge.get(v_mode, "parentElement"), "classList"),
      "add",
      [@bridge.value("mooncode-comparison-mode")],
    )
    |> ignore
    let v_model_source : @bridge.V = @bridge.alternative(
      @bridge.method_if(
        @bridge.call(v_root, "closest", [
          @bridge.value("[data-testid=\"mooncode-center\"]"),
        ]),
        "querySelector",
        [@bridge.value("[data-models]")],
      ),
      () => {
        @bridge.call(
          @bridge.environment(bindings, "document"),
          "querySelector",
          [@bridge.value("[data-models]")],
        )
      },
    )
    let v_available : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(
            @bridge.alternative(
              @bridge.get(@bridge.get(v_root, "dataset"), "models"),
              () => {
                @bridge.get(@bridge.get(v_model_source, "dataset"), "models")
              },
            ),
            () => @bridge.value(""),
          ),
        ]),
        "split",
        [@bridge.value("\n")],
      ),
      "filter",
      [@bridge.environment(bindings, "Boolean")],
    )
    let v_model_entries : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.list([
          @bridge.list([@bridge.value(""), @bridge.value("Default model")]),
        ]),
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.call(v_available, "map", [
            @bridge.value((v_value : @bridge.V) => {
              @bridge.list([v_value, v_value])
            }),
          ]),
        ]),
      ]),
    )
    let v_model_a : @bridge.V = @bridge.invoke(v_labeled_select, [
      @bridge.value("Model A"),
      v_model_entries,
    ])
    let v_model_b : @bridge.V = @bridge.invoke(v_labeled_select, [
      @bridge.value("Model B"),
      v_model_entries,
    ])
    @bridge.put(
      v_model_a,
      "value",
      @bridge.alternative(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_model_source, "dataset"), "selectedModel"),
          () => @bridge.get(v_available, @bridge.text(@bridge.value(0))),
        ),
        () => @bridge.value(""),
      ),
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_available, "length"),
            @bridge.value(1),
            ">",
          ),
        ),
      ) {
      @bridge.put(
        v_model_b,
        "value",
        @bridge.get(v_available, @bridge.text(@bridge.value(1))),
      )
      |> ignore
    }
    let v_draft_key : @bridge.V = @bridge.value(() => {
      @bridge.value(
        "moondesk.compare.draft:" +
        @bridge.text(
          @bridge.alternative(
            @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
            () => @bridge.value("general"),
          ),
        ) +
        "",
      )
    })
    let v_live_drafts : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "Map"),
      [],
    )
    let mut v_busy : @bridge.V = @bridge.value(false)
    let v_sync_submit : @bridge.V = @bridge.value(() => {
      @bridge.put(
        v_submit,
        "disabled",
        @bridge.alternative(v_busy, () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_goal, "value"), "trim", []),
            ),
          )
        }),
      )
      |> ignore
      @bridge.missing
    })
    let v_save_draft : @bridge.V = @bridge.value(() => {
      let v_draft : @bridge.V = @bridge.object([
        ("goal", @bridge.get(v_goal, "value")),
        ("a", @bridge.get(v_approach_a, "value")),
        ("b", @bridge.get(v_approach_b, "value")),
        ("mode", @bridge.get(v_mode, "value")),
        ("modelA", @bridge.get(v_model_a, "value")),
        ("modelB", @bridge.get(v_model_b, "value")),
      ])
      @bridge.call(v_live_drafts, "set", [
        @bridge.invoke(v_draft_key, []),
        v_draft,
      ])
      |> ignore
      match
        @bridge.attempt(() => {
          @bridge.call(
            @bridge.environment(bindings, "localStorage"),
            "setItem",
            [
              @bridge.invoke(v_draft_key, []),
              @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
                v_draft,
              ]),
            ],
          )
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      @bridge.invoke(v_sync_submit, []) |> ignore
      @bridge.missing
    })
    let v_restore_draft : @bridge.V = @bridge.value(() => {
      let mut v_draft : @bridge.V = @bridge.alternative(
        @bridge.call(v_live_drafts, "get", [@bridge.invoke(v_draft_key, [])]),
        () => @bridge.object([]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_live_drafts, "has", [
                @bridge.invoke(v_draft_key, []),
              ]),
            ),
          ),
        ) {
        match
          @bridge.attempt(() => {
            ({
              v_draft = @bridge.call(
                @bridge.environment(bindings, "JSON"),
                "parse",
                [
                  @bridge.alternative(
                    @bridge.call(
                      @bridge.environment(bindings, "localStorage"),
                      "getItem",
                      [@bridge.invoke(v_draft_key, [])],
                    ),
                    () => @bridge.value("{}"),
                  ),
                ],
              )
              v_draft
            })
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      @bridge.put(
        v_goal,
        "value",
        @bridge.alternative(@bridge.get(v_draft, "goal"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      @bridge.put(
        v_approach_a,
        "value",
        @bridge.alternative(@bridge.get(v_draft, "a"), () => @bridge.value("")),
      )
      |> ignore
      @bridge.put(
        v_approach_b,
        "value",
        @bridge.alternative(@bridge.get(v_draft, "b"), () => @bridge.value("")),
      )
      |> ignore
      @bridge.put(
        v_mode,
        "value",
        @bridge.alternative(@bridge.get(v_draft, "mode"), () => {
          @bridge.value("approaches")
        }),
      )
      |> ignore
      for
        item_14735 in @bridge.entries(
          @bridge.list([
            @bridge.list([v_model_a, @bridge.get(v_draft, "modelA")]),
            @bridge.list([v_model_b, @bridge.get(v_draft, "modelB")]),
          ]),
        ) {
        let group_14746 : @bridge.V = item_14735
        let v_select : @bridge.V = @bridge.get(group_14746, "0")
        let v_selected : @bridge.V = @bridge.get(group_14746, "1")
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_selected, @bridge.missing)),
          ) {
          continue
        }
        if @bridge.truth(
            @bridge.and_then(v_selected, () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.call(
                      @bridge.environment(bindings, "Array"),
                      "from",
                      [@bridge.get(v_select, "options")],
                    ),
                    "some",
                    [
                      @bridge.value((v_option : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_option, "value"),
                            v_selected,
                          ),
                        )
                      }),
                    ],
                  ),
                ),
              )
            }),
          ) {
          @bridge.call(v_select, "add", [
            @bridge.construct(@bridge.environment(bindings, "Option"), [
              @bridge.value(
                "" + @bridge.text(v_selected) + " (saved selection)",
              ),
              v_selected,
            ]),
          ])
          |> ignore
        }
        @bridge.put(v_select, "value", v_selected) |> ignore
      }
      @bridge.put(
        v_approach_a,
        "disabled",
        @bridge.value(
          @bridge.equal(@bridge.get(v_mode, "value"), @bridge.value("models")),
        ),
      )
      |> ignore
      @bridge.put(
        v_approach_b,
        "disabled",
        @bridge.value(
          @bridge.equal(@bridge.get(v_mode, "value"), @bridge.value("models")),
        ),
      )
      |> ignore
      @bridge.put(
        v_submit,
        "textContent",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_mode, "value"),
                @bridge.value("models"),
              ),
            ),
          ) {
          @bridge.value("Compare model answers")
        } else {
          @bridge.value("Run isolated comparison")
        },
      )
      |> ignore
      @bridge.invoke(v_sync_submit, []) |> ignore
      @bridge.missing
    })
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("input"),
      v_save_draft,
    ])
    |> ignore
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("change"),
      v_save_draft,
    ])
    |> ignore
    @bridge.call(v_mode, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        @bridge.put(
          v_approach_a,
          "disabled",
          @bridge.value(
            @bridge.equal(@bridge.get(v_mode, "value"), @bridge.value("models")),
          ),
        )
        |> ignore
        @bridge.put(
          v_approach_b,
          "disabled",
          @bridge.value(
            @bridge.equal(@bridge.get(v_mode, "value"), @bridge.value("models")),
          ),
        )
        |> ignore
        @bridge.put(
          v_submit,
          "textContent",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_mode, "value"),
                  @bridge.value("models"),
                ),
              ),
            ) {
            @bridge.value("Compare model answers")
          } else {
            @bridge.value("Run isolated comparison")
          },
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_form, "prepend", [v_options]) |> ignore
    @bridge.invoke(v_restore_draft, []) |> ignore
    @bridge.put(
      @bridge.get(v_submit, "dataset"),
      "compareReady",
      @bridge.value("true"),
    )
    |> ignore
    let mut v_scope : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
      () => @bridge.value(""),
    )
    let mut v_restore_epoch : @bridge.V = @bridge.value(0)
    let v_restore_comparison : @bridge.V = @bridge.value(() => {
      @bridge.promise(() => {
        let v_epoch : @bridge.V = {
          v_restore_epoch = @bridge.add(v_restore_epoch, @bridge.value(1))
          v_restore_epoch
        }
        let group_15846 : @bridge.V = @bridge.resolve(
          @bridge.invoke(
            @bridge.get(bindings, "load:./mooncode-compare-evidence-runtime.js"),
            [],
          ),
        )
        let v_load_comparison : @bridge.V = @bridge.get(
          group_15846, "loadComparison",
        )
        let v_origin : @bridge.V = @bridge.object([
          (
            "dataset",
            @bridge.object([
              (
                "workspaceId",
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
                  () => @bridge.value(""),
                ),
              ),
              (
                "contextPath",
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_root, "dataset"), "contextPath"),
                  () => @bridge.value(""),
                ),
              ),
            ]),
          ),
        ])
        let v_saved : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_load_comparison, [v_origin]),
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(!@bridge.equal(v_epoch, v_restore_epoch)),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.alternative(
                        @bridge.get(
                          @bridge.get(v_root, "dataset"),
                          "workspaceId",
                        ),
                        () => @bridge.value(""),
                      ),
                      @bridge.get(
                        @bridge.get(v_origin, "dataset"),
                        "workspaceId",
                      ),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_panel, "isConnected")),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_saved, "id"), () => {
              @bridge.checked_call(
                @bridge.environment(bindings, "Array"),
                "isArray",
                [@bridge.get(v_saved, "sessions")],
              )
            }),
          ) {
          @bridge.resolve(
            @bridge.checked_invoke(v_render_comparison_sessions.val, [
              v_panel, v_origin, v_saved,
            ]),
          )
          |> ignore
          @bridge.checked_invoke(v_watch_comparison.val, [
            v_panel, v_origin, v_saved,
          ])
          |> ignore
          if @bridge.truth(v_status) {
            @bridge.put(
              v_status,
              "textContent",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_saved, "persistence"),
                      @bridge.value("durable"),
                    ),
                  ),
                ) {
                @bridge.value(
                  "Restored durable comparison and branch evidence.",
                )
              } else {
                @bridge.value(
                  "Restored a local recovery copy; the service receipt is unavailable.",
                )
              },
            )
            |> ignore
          }
        }
        @bridge.missing
      })
    })
    ({
      @bridge.invoke(v_restore_comparison, []) |> ignore
      @bridge.missing
    })
    |> ignore
    let mut v_model_signature : @bridge.V = @bridge.call(v_available, "join", [
      @bridge.value("\n"),
    ])
    v_observer.val = @bridge.construct(
      @bridge.environment(bindings, "MutationObserver"),
      [
        @bridge.value(() => {
          let v_models : Ref[@bridge.V] = Ref(@bridge.missing)
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_root, "isConnected"))),
            ) {
            @bridge.call(v_observer.val, "disconnect", []) |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
                    () => @bridge.value(""),
                  ),
                  v_scope,
                ),
              ),
            ) {
            ({
              v_scope = @bridge.alternative(
                @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
                () => @bridge.value(""),
              )
              v_scope
            })
            |> ignore
            let v_previous : @bridge.V = @bridge.call(
              v_comparisons.val,
              "get",
              [v_panel],
            )
            if @bridge.truth(@bridge.get(v_previous, "timer")) {
              @bridge.invoke(@bridge.environment(bindings, "clearTimeout"), [
                @bridge.get(v_previous, "timer"),
              ])
              |> ignore
            }
            @bridge.call(v_comparisons.val, "delete", [v_panel]) |> ignore
            @bridge.method_if(
              @bridge.call(v_panel, "querySelector", [
                @bridge.value("[data-developer-compare-results-host]"),
              ]),
              "replaceChildren",
              [],
            )
            |> ignore
            @bridge.invoke(v_restore_draft, []) |> ignore
            ({
              @bridge.invoke(v_restore_comparison, []) |> ignore
              @bridge.missing
            })
            |> ignore
          }
          let v_source : @bridge.V = @bridge.method_if(
            @bridge.call(v_root, "closest", [
              @bridge.value("[data-testid=\"mooncode-center\"]"),
            ]),
            "querySelector",
            [@bridge.value("[data-models]")],
          )
          v_models.val = @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.environment(bindings, "String"), [
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_root, "dataset"), "models"),
                    () => {
                      @bridge.get(@bridge.get(v_source, "dataset"), "models")
                    },
                  ),
                  () => @bridge.value(""),
                ),
              ]),
              "split",
              [@bridge.value("\n")],
            ),
            "filter",
            [@bridge.environment(bindings, "Boolean")],
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(v_models.val, "join", [@bridge.value("\n")]),
                  v_model_signature,
                ),
              ),
            ) {
            ({
              v_model_signature = @bridge.call(v_models.val, "join", [
                @bridge.value("\n"),
              ])
              v_model_signature
            })
            |> ignore
            for
              item_17444 in @bridge.entries(
                @bridge.list([v_model_a, v_model_b]),
              ) {
              let v_select : @bridge.V = item_17444
              let v_selected : @bridge.V = @bridge.get(v_select, "value")
              @bridge.call(
                v_select,
                "replaceChildren",
                @bridge.spread([
                  @bridge.list([
                    @bridge.construct(@bridge.environment(bindings, "Option"), [
                      @bridge.value("Default model"),
                      @bridge.value(""),
                    ]),
                  ]),
                  @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                    @bridge.call(v_models.val, "map", [
                      @bridge.value((v_model : @bridge.V) => {
                        @bridge.construct(
                          @bridge.environment(bindings, "Option"),
                          [v_model, v_model],
                        )
                      }),
                    ]),
                  ]),
                ]),
              )
              |> ignore
              @bridge.put(
                v_select,
                "value",
                if @bridge.truth(
                    @bridge.call(v_models.val, "includes", [v_selected]),
                  ) {
                  v_selected
                } else {
                  @bridge.value("")
                },
              )
              |> ignore
            }
            @bridge.invoke(v_restore_draft, []) |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    @bridge.call(v_observer.val, "observe", [
      @bridge.alternative(
        @bridge.call(v_root, "closest", [
          @bridge.value("[data-testid=\"mooncode-center\"]"),
        ]),
        () => v_root,
      ),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        (
          "attributeFilter",
          @bridge.list([
            @bridge.value("data-models"),
            @bridge.value("data-workspace-id"),
          ]),
        ),
      ]),
    ])
    |> ignore
    if @bridge.truth(@bridge.get(v_root, "__mooncodeCompareDraft")) {
      @bridge.put(
        v_goal,
        "value",
        @bridge.get(v_root, "__mooncodeCompareDraft"),
      )
      |> ignore
      @bridge.put(
        v_approach_a,
        "value",
        @bridge.value(
          "Improve the current result with the smallest safe change.",
        ),
      )
      |> ignore
      @bridge.put(
        v_approach_b,
        "value",
        @bridge.value("Use a materially different implementation strategy."),
      )
      |> ignore
      @bridge.put(v_root, "__mooncodeCompareDraft", @bridge.value("")) |> ignore
      @bridge.invoke(v_save_draft, []) |> ignore
    }
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(
              @bridge.alternative(v_busy, () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(@bridge.get(v_goal, "value"), "trim", []),
                  ),
                )
              }),
            ) {
            return @bridge.missing
          }
          ({
            v_busy = @bridge.value(true)
            v_busy
          })
          |> ignore
          @bridge.checked_invoke(v_sync_submit, []) |> ignore
          ({
            let prior = v_restore_epoch
            ({
              v_restore_epoch = @bridge.add(v_restore_epoch, @bridge.value(1))
              v_restore_epoch
            })
            |> ignore
            prior
          })
          |> ignore
          {
            defer {
              ({
                v_busy = @bridge.value(false)
                v_busy
              })
              |> ignore
              @bridge.checked_invoke(v_sync_submit, []) |> ignore
            }
            match
              @bridge.attempt_async(() => {
                let group_18414 : @bridge.V = @bridge.resolve(
                  @bridge.invoke(
                    @bridge.get(
                      bindings, "load:./mooncode-compare-evidence-runtime.js",
                    ),
                    [],
                  ),
                )
                let v_comparison_request_identity : @bridge.V = @bridge.get(
                  group_18414, "comparisonRequestIdentity",
                )
                let v_moon_code_comparison_branches : @bridge.V = @bridge.get(
                  group_18414, "moonCodeComparisonBranches",
                )
                let v_configure_comparison_branches : @bridge.V = @bridge.get(
                  group_18414, "configureComparisonBranches",
                )
                let v_save_comparison : @bridge.V = @bridge.get(
                  group_18414, "saveComparison",
                )
                let v_origin : @bridge.V = @bridge.object([
                  (
                    "dataset",
                    @bridge.object([
                      (
                        "workspaceId",
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.get(v_root, "dataset"),
                            "workspaceId",
                          ),
                          () => @bridge.value(""),
                        ),
                      ),
                      (
                        "contextPath",
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.get(v_root, "dataset"),
                            "contextPath",
                          ),
                          () => @bridge.value(""),
                        ),
                      ),
                    ]),
                  ),
                ])
                let v_identity : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_comparison_request_identity, [
                    v_origin,
                    @bridge.get(v_goal, "value"),
                  ]),
                )
                let v_branches : @bridge.V = @bridge.checked_call(
                  @bridge.checked_invoke(v_configure_comparison_branches, [
                    @bridge.checked_invoke(v_moon_code_comparison_branches, [
                      @bridge.get(v_goal, "value"),
                      @bridge.get(v_approach_a, "value"),
                      @bridge.get(v_approach_b, "value"),
                      v_identity,
                    ]),
                    @bridge.get(v_mode, "value"),
                    @bridge.list([
                      @bridge.get(v_model_a, "value"),
                      @bridge.get(v_model_b, "value"),
                    ]),
                    @bridge.get(v_goal, "value"),
                  ]),
                  "map",
                  [
                    @bridge.value((v_branch : @bridge.V) => {
                      let object_19003 = @bridge.object([])
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_19003, v_branch],
                      )
                      |> ignore
                      @bridge.put(
                        object_19003,
                        "client_turn_id",
                        @bridge.value(
                          "compare-" +
                          @bridge.text(
                            @bridge.call(
                              @bridge.get(v_branch, "label"),
                              "toLowerCase",
                              [],
                            ),
                          ) +
                          "-" +
                          @bridge.text(
                            @bridge.alternative(
                              @bridge.method_if(
                                @bridge.get(
                                  @bridge.environment(bindings, "globalThis"),
                                  "crypto",
                                ),
                                "randomUUID",
                                [],
                              ),
                              () => {
                                @bridge.call(
                                  @bridge.environment(bindings, "Date"),
                                  "now",
                                  [],
                                )
                              },
                            ),
                          ) +
                          "",
                        ),
                      )
                      |> ignore
                      object_19003
                    }),
                  ],
                )
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_branches, "length")),
                    ),
                  ) {
                  return Some(@bridge.missing)
                }
                @bridge.put(
                  v_status,
                  "textContent",
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_mode, "value"),
                          @bridge.value("models"),
                        ),
                      ),
                    ) {
                    @bridge.value("Asking both models…")
                  } else {
                    @bridge.value("Starting two isolated MoonCode branches…")
                  },
                )
                |> ignore
                let mut v_comparison : @bridge.V = {
                  let object_19301 = @bridge.object([])
                  @bridge.put(
                    object_19301,
                    "contract",
                    @bridge.value("moondesk.mooncode_comparison.v1"),
                  )
                  |> ignore
                  @bridge.call(
                    @bridge.environment(bindings, "Object"),
                    "assign",
                    [object_19301, v_identity],
                  )
                  |> ignore
                  @bridge.put(
                    object_19301,
                    "goal",
                    @bridge.checked_call(@bridge.get(v_goal, "value"), "trim", []),
                  )
                  |> ignore
                  @bridge.put(
                    object_19301,
                    "mode",
                    @bridge.get(v_mode, "value"),
                  )
                  |> ignore
                  @bridge.put(object_19301, "sessions", @bridge.list([]))
                  |> ignore
                  @bridge.put(
                    object_19301,
                    "failed_branches",
                    @bridge.checked_call(v_branches, "map", [
                      @bridge.value((v_branch : @bridge.V) => {
                        let object_19507 = @bridge.object([])
                        @bridge.call(
                          @bridge.environment(bindings, "Object"),
                          "assign",
                          [object_19507, v_branch],
                        )
                        |> ignore
                        @bridge.put(
                          object_19507,
                          "error",
                          @bridge.value("Not started yet"),
                        )
                        |> ignore
                        object_19507
                      }),
                    ]),
                  )
                  |> ignore
                  @bridge.put(
                    object_19301,
                    "selected_branch",
                    @bridge.value(""),
                  )
                  |> ignore
                  @bridge.put(
                    object_19301,
                    "created_at",
                    @bridge.checked_call(
                      @bridge.checked_construct(
                        @bridge.environment(bindings, "Date"),
                        [],
                      ),
                      "toISOString",
                      [],
                    ),
                  )
                  |> ignore
                  object_19301
                }
                ({
                  v_comparison = @bridge.resolve(
                    @bridge.checked_invoke(v_save_comparison, [
                      v_origin, v_comparison,
                    ]),
                  )
                  v_comparison
                })
                |> ignore
                let v_started : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_start_comparison_branches.val, [
                    v_branches,
                    @bridge.value((v_branch : @bridge.V) => {
                      @bridge.invoke(v_create_comparison_session.val, [
                        v_origin, v_branch,
                      ])
                    }),
                    @bridge.value((v_progress : @bridge.V) => {
                      @bridge.promise(() => {
                        @bridge.put(
                          v_comparison,
                          "sessions",
                          @bridge.get(v_progress, "sessions"),
                        )
                        |> ignore
                        @bridge.put(
                          v_comparison,
                          "failed_branches",
                          @bridge.checked_call(
                            @bridge.checked_call(v_branches, "filter", [
                              @bridge.value((v_branch : @bridge.V) => {
                                @bridge.value(
                                  !@bridge.truth(
                                    @bridge.call(
                                      @bridge.get(v_progress, "sessions"),
                                      "some",
                                      [
                                        @bridge.value((v_session : @bridge.V) => {
                                          @bridge.value(
                                            @bridge.equal(
                                              @bridge.get(v_session, "label"),
                                              @bridge.get(v_branch, "label"),
                                            ),
                                          )
                                        }),
                                      ],
                                    ),
                                  ),
                                )
                              }),
                            ]),
                            "map",
                            [
                              @bridge.value((v_branch : @bridge.V) => {
                                @bridge.alternative(
                                  @bridge.call(
                                    @bridge.get(v_progress, "failed_branches"),
                                    "find",
                                    [
                                      @bridge.value((v_failed : @bridge.V) => {
                                        @bridge.value(
                                          @bridge.equal(
                                            @bridge.get(v_failed, "label"),
                                            @bridge.get(v_branch, "label"),
                                          ),
                                        )
                                      }),
                                    ],
                                  ),
                                  () => {
                                    let object_20170 = @bridge.object([])
                                    @bridge.call(
                                      @bridge.environment(bindings, "Object"),
                                      "assign",
                                      [object_20170, v_branch],
                                    )
                                    |> ignore
                                    @bridge.put(
                                      object_20170,
                                      "error",
                                      @bridge.value(
                                        "Waiting for start response…",
                                      ),
                                    )
                                    |> ignore
                                    object_20170
                                  },
                                )
                              }),
                            ],
                          ),
                        )
                        |> ignore
                        @bridge.put(
                          v_comparison,
                          "updated_at",
                          @bridge.checked_call(
                            @bridge.checked_construct(
                              @bridge.environment(bindings, "Date"),
                              [],
                            ),
                            "toISOString",
                            [],
                          ),
                        )
                        |> ignore
                        ({
                          v_comparison = @bridge.resolve(
                            @bridge.checked_invoke(v_save_comparison, [
                              v_origin, v_comparison,
                            ]),
                          )
                          v_comparison
                        })
                        |> ignore
                        @bridge.missing
                      })
                    }),
                  ]),
                )
                @bridge.checked_call(
                  @bridge.environment(bindings, "Object"),
                  "assign",
                  [v_comparison, v_started],
                )
                |> ignore
                @bridge.put(
                  v_comparison,
                  "updated_at",
                  @bridge.checked_call(
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Date"),
                      [],
                    ),
                    "toISOString",
                    [],
                  ),
                )
                |> ignore
                ({
                  v_comparison = @bridge.resolve(
                    @bridge.checked_invoke(v_save_comparison, [
                      v_origin, v_comparison,
                    ]),
                  )
                  v_comparison
                })
                |> ignore
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.get(v_root, "dataset"),
                            "workspaceId",
                          ),
                          () => @bridge.value(""),
                        ),
                        @bridge.get(
                          @bridge.get(v_origin, "dataset"),
                          "workspaceId",
                        ),
                      ),
                    ),
                  ) {
                  return Some(@bridge.missing)
                }
                @bridge.resolve(
                  @bridge.checked_invoke(v_render_comparison_sessions.val, [
                    v_panel, v_origin, v_comparison,
                  ]),
                )
                |> ignore
                @bridge.checked_invoke(v_watch_comparison.val, [
                  v_panel, v_origin, v_comparison,
                ])
                |> ignore
                @bridge.put(
                  v_status,
                  "textContent",
                  if @bridge.truth(
                      @bridge.get(
                        @bridge.get(v_comparison, "failed_branches"),
                        "length",
                      ),
                    ) {
                    @bridge.value(
                      "" +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_comparison, "sessions"),
                          "length",
                        ),
                      ) +
                      " of 2 conversations started. Accepted conversations are preserved; retry only the failed branch below.",
                    )
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_comparison, "persistence"),
                          @bridge.value("durable"),
                        ),
                      ),
                    ) {
                    @bridge.value(
                      "Both conversations are saved. Answers update automatically; continue with your choice when ready.",
                    )
                  } else {
                    @bridge.value(
                      "Both branches started, but only a local recovery copy was saved: " +
                      @bridge.text(
                        @bridge.alternative(
                          @bridge.get(v_comparison, "persistence_error"),
                          () => @bridge.value("service unavailable"),
                        ),
                      ) +
                      "",
                    )
                  },
                )
                |> ignore
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.get(v_comparison, "failed_branches"),
                          "length",
                        ),
                      ),
                    ),
                  ) {
                  @bridge.put(v_goal, "value", @bridge.value("")) |> ignore
                  @bridge.put(v_approach_a, "value", @bridge.value(""))
                  |> ignore
                  @bridge.put(v_approach_b, "value", @bridge.value(""))
                  |> ignore
                  @bridge.checked_invoke(v_save_draft, []) |> ignore
                }
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.put(
                  v_status,
                  "textContent",
                  @bridge.value(
                    "Comparison could not start: " +
                    @bridge.text(
                      @bridge.alternative(@bridge.get(v_error, "message"), () =>
                        v_error),
                    ) +
                    "",
                  ),
                )
                |> ignore
              }
            }
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_comparisons.val = @bridge.construct(
    @bridge.environment(bindings, "WeakMap"),
    [],
  )
  @bridge.object([
    ("startComparisonBranches", v_start_comparison_branches.val),
    ("comparisonNeedsRefresh", v_comparison_needs_refresh.val),
    ("openMoonCodeCompareFrom", v_open_moon_code_compare_from.val),
    ("installMoonCodeCompare", v_install_moon_code_compare.val),
  ])
}
