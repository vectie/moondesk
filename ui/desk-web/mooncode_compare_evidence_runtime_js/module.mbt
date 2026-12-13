///|
/// ui/rabbita-desk/mooncode-compare-evidence-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_moon_code_comparison_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_moon_code_comparison_branches : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_comparison_request_identity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_comparison_session_projection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_comparison_answer_projection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_configure_comparison_branches : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_comparison_storage_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_recovery_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_recovery_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_comparison : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_comparison : Ref[@bridge.V] = Ref(@bridge.missing)
  v_moon_code_comparison_request.val = @bridge.value((
    v_goal : @bridge.V,
    v_approach_a : @bridge.V,
    v_approach_b : @bridge.V,
  ) => {
    let v_task : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(v_goal, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_task))) {
      return @bridge.value("")
    }
    return @bridge.value(
      "Compare two approaches from the same current workspace baseline. Keep both trials isolated in MoonFort until I choose a winner.\n\nGoal:\n" +
      @bridge.text(v_task) +
      "\n\nApproach A:\n" +
      @bridge.text(
        @bridge.alternative(
          @bridge.call(
            @bridge.invoke(@bridge.global("String"), [
              @bridge.alternative(v_approach_a, () => @bridge.value("")),
            ]),
            "trim",
            [],
          ),
          () => @bridge.value("Choose the most direct safe approach."),
        ),
      ) +
      "\n\nApproach B:\n" +
      @bridge.text(
        @bridge.alternative(
          @bridge.call(
            @bridge.invoke(@bridge.global("String"), [
              @bridge.alternative(v_approach_b, () => @bridge.value("")),
            ]),
            "trim",
            [],
          ),
          () => @bridge.value("Choose a materially different safe approach."),
        ),
      ) +
      "\n\nFor each branch report the output, diff, checks, warnings, latency, token usage, and estimated cost. Recommend a winner, but do not promote either branch without my explicit choice.",
    )
  })
  v_moon_code_comparison_branches.val = @bridge.value((
    v_goal : @bridge.V,
    v_approach_a : @bridge.V,
    v_approach_b : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_comparison : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.object([])
    })
    let v_task : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(v_goal, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_task))) {
      return @bridge.list([])
    }
    let v_comparison_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(@bridge.get(v_comparison, "id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    let v_baseline_digest : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(
          @bridge.get(v_comparison, "baseline_request_digest"),
          () => @bridge.value(""),
        ),
      ]),
      "trim",
      [],
    )
    return @bridge.call(
      @bridge.list([
        @bridge.list([
          @bridge.value("A"),
          @bridge.alternative(
            @bridge.call(
              @bridge.invoke(@bridge.global("String"), [
                @bridge.alternative(v_approach_a, () => @bridge.value("")),
              ]),
              "trim",
              [],
            ),
            () => @bridge.value("Choose the most direct safe approach."),
          ),
        ]),
        @bridge.list([
          @bridge.value("B"),
          @bridge.alternative(
            @bridge.call(
              @bridge.invoke(@bridge.global("String"), [
                @bridge.alternative(v_approach_b, () => @bridge.value("")),
              ]),
              "trim",
              [],
            ),
            () => @bridge.value("Choose a materially different safe approach."),
          ),
        ]),
      ]),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_1166 : @bridge.V = arg_0
          let v_label : @bridge.V = @bridge.get(group_1166, "0")
          let v_approach : @bridge.V = @bridge.get(group_1166, "1")
          @bridge.object([
            ("label", v_label),
            (
              "title",
              @bridge.call(
                @bridge.value(
                  "Compare " +
                  @bridge.text(v_label) +
                  ": " +
                  @bridge.text(v_task) +
                  "",
                ),
                "slice",
                [@bridge.value(0), @bridge.value(96)],
              ),
            ),
            ("comparison_id", v_comparison_id),
            ("baseline_request_digest", v_baseline_digest),
            (
              "prompt",
              @bridge.value(
                "Run branch " +
                @bridge.text(v_label) +
                " of an explicit comparison from one shared workspace baseline. Use a MoonFort fork child and do not promote its changes.\n\nComparison ID:\n" +
                @bridge.text(
                  @bridge.alternative(v_comparison_id, () => {
                    @bridge.value("not supplied")
                  }),
                ) +
                "\n\nShared baseline request digest:\n" +
                @bridge.text(
                  @bridge.alternative(v_baseline_digest, () => {
                    @bridge.value("not supplied")
                  }),
                ) +
                "\n\nGoal:\n" +
                @bridge.text(v_task) +
                "\n\nApproach:\n" +
                @bridge.text(v_approach) +
                "\n\nBefore changing files, require a MoonFort snapshot/fork receipt bound to the comparison ID and shared baseline request digest. Refuse the comparison branch if that binding is unavailable. Return typed output, diff, checks, warnings, latency, token usage, estimated cost, sandbox receipt, parent snapshot ID, and promotion evidence.",
              ),
            ),
          ])
        }),
      ],
    )
  })
  v_comparison_request_identity.val = @bridge.value((
    v_root : @bridge.V,
    v_goal : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_id : @bridge.V = @bridge.value(
        "comparison-" +
        @bridge.text(
          @bridge.alternative(
            @bridge.checked_method_if(
              @bridge.get(@bridge.global("globalThis"), "crypto"),
              "randomUUID",
              [],
            ),
            () => {
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.checked_call(@bridge.global("Date"), "now", []),
                ) +
                "-" +
                @bridge.text(
                  @bridge.checked_call(
                    @bridge.checked_call(
                      @bridge.checked_call(@bridge.global("Math"), "random", []),
                      "toString",
                      [@bridge.value(36)],
                    ),
                    "slice",
                    [@bridge.value(2)],
                  ),
                ) +
                "",
              )
            },
          ),
        ) +
        "",
      )
      let v_text : @bridge.V = @bridge.checked_call(
        @bridge.global("JSON"),
        "stringify",
        [
          @bridge.object([
            ("contract", @bridge.value("moondesk.mooncode_comparison.v1")),
            ("id", v_id),
            (
              "workspace_id",
              @bridge.alternative(
                @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
                () => @bridge.value(""),
              ),
            ),
            (
              "context_path",
              @bridge.alternative(
                @bridge.get(@bridge.get(v_root, "dataset"), "contextPath"),
                () => @bridge.value(""),
              ),
            ),
            (
              "goal",
              @bridge.checked_call(
                @bridge.checked_invoke(@bridge.global("String"), [
                  @bridge.alternative(v_goal, () => @bridge.value("")),
                ]),
                "trim",
                [],
              ),
            ),
          ]),
        ],
      )
      if @bridge.truth(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "crypto"),
            "subtle",
          ),
        ) {
        let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_bytes : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(@bridge.global("globalThis"), "crypto"),
              "subtle",
            ),
            "digest",
            [
              @bridge.value("SHA-256"),
              @bridge.checked_call(
                @bridge.checked_construct(@bridge.global("TextEncoder"), []),
                "encode",
                [v_text],
              ),
            ],
          ),
        )
        v_digest.val = @bridge.checked_call(
          @bridge.checked_call(@bridge.global("Array"), "from", [
            @bridge.checked_construct(@bridge.global("Uint8Array"), [v_bytes]),
            @bridge.value((v_value : @bridge.V) => {
              @bridge.call(
                @bridge.call(v_value, "toString", [@bridge.value(16)]),
                "padStart",
                [@bridge.value(2), @bridge.value("0")],
              )
            }),
          ]),
          "join",
          [@bridge.value("")],
        )
        return @bridge.object([
          ("id", v_id),
          (
            "baseline_request_digest",
            @bridge.value("sha256:" + @bridge.text(v_digest.val) + ""),
          ),
        ])
      }
      return @bridge.object([
        ("id", v_id),
        (
          "baseline_request_digest",
          @bridge.value(
            "request:" +
            @bridge.text(
              @bridge.checked_call(
                @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                  v_text,
                ]),
                "slice",
                [@bridge.value(0), @bridge.value(120)],
              ),
            ) +
            "",
          ),
        ),
      ])
    })
  })
  v_comparison_session_projection.val = @bridge.value((v_session : @bridge.V) => {
    let v_summary : @bridge.V = @bridge.alternative(
      @bridge.get(v_session, "mooncode_summary"),
      () => @bridge.object([]),
    )
    return @bridge.object([
      (
        "id",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(@bridge.get(v_session, "id"), () => {
            @bridge.value("")
          }),
        ]),
      ),
      (
        "status",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(@bridge.get(v_session, "status"), () => {
            @bridge.value("unknown")
          }),
        ]),
      ),
      (
        "event_count",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.alternative(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_summary, "event_count"),
            ]),
            () => @bridge.value(0),
          ),
        ]),
      ),
      (
        "verified_test_count",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.alternative(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_summary, "verified_test_count"),
            ]),
            () => @bridge.value(0),
          ),
        ]),
      ),
      (
        "pending_diff_count",
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.alternative(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_summary, "pending_diff_count"),
            ]),
            () => @bridge.value(0),
          ),
        ]),
      ),
    ])
  })
  v_comparison_answer_projection.val = @bridge.value((v_task : @bridge.V) => {
    let v_measured : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_turns : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_task, "context"), "conversation"),
      () => @bridge.list([]),
    )
    let v_last : @bridge.V = @bridge.alternative(
      @bridge.call(v_turns, "at", [
        @bridge.value(-@bridge.number(@bridge.value(1))),
      ]),
      () => @bridge.object([]),
    )
    let v_answer : @bridge.V = @bridge.alternative(
      @bridge.alternative(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_last, "assistant"), "content"),
          () => @bridge.get(@bridge.get(v_last, "assistant"), "message"),
        ),
        () => @bridge.get(@bridge.get(v_last, "assistant"), "text"),
      ),
      () => @bridge.value(""),
    )
    v_measured.val = @bridge.call(
      @bridge.call(v_turns, "map", [
        @bridge.value((v_turn : @bridge.V) => @bridge.get(v_turn, "usage")),
      ]),
      "filter",
      [@bridge.value((v_usage : @bridge.V) => @bridge.get(v_usage, "measured"))],
    )
    return @bridge.object([
      (
        "answer",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(v_answer)),
                @bridge.value("string"),
              ),
            ),
          ) {
          v_answer
        } else {
          @bridge.value("")
        },
      ),
      (
        "model",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_task, "context"), "model"),
          () => @bridge.value(""),
        ),
      ),
      (
        "turn_status",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(@bridge.get(v_last, "status"))),
                @bridge.value("string"),
              ),
            ),
          ) {
          @bridge.get(v_last, "status")
        } else {
          @bridge.value("")
        },
      ),
      (
        "input_tokens",
        @bridge.call(v_measured.val, "reduce", [
          @bridge.value((v_sum : @bridge.V, v_usage : @bridge.V) => {
            @bridge.add(
              v_sum,
              @bridge.alternative(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_usage, "input_tokens"),
                ]),
                () => @bridge.value(0),
              ),
            )
          }),
          @bridge.value(0),
        ]),
      ),
      (
        "output_tokens",
        @bridge.call(v_measured.val, "reduce", [
          @bridge.value((v_sum : @bridge.V, v_usage : @bridge.V) => {
            @bridge.add(
              v_sum,
              @bridge.alternative(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_usage, "output_tokens"),
                ]),
                () => @bridge.value(0),
              ),
            )
          }),
          @bridge.value(0),
        ]),
      ),
      (
        "usage_measured",
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_measured.val, "length"),
            @bridge.value(0),
            ">",
          ),
        ),
      ),
    ])
  })
  v_configure_comparison_branches.val = @bridge.value((
    v_branches : @bridge.V,
    v_mode : @bridge.V,
    v_models : @bridge.V,
    v_goal : @bridge.V,
  ) => {
    return @bridge.call(v_branches, "map", [
      @bridge.value((v_branch : @bridge.V, v_index : @bridge.V) => {
        let object_4101 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_4101, v_branch])
        |> ignore
        @bridge.put(
          object_4101,
          "model",
          @bridge.alternative(@bridge.get(v_models, @bridge.text(v_index)), () => {
            @bridge.value("")
          }),
        )
        |> ignore
        @bridge.put(object_4101, "mode", v_mode) |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [
          object_4101,
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_mode, @bridge.value("models"))),
            ) {
            @bridge.object([
              (
                "title",
                @bridge.call(
                  @bridge.value(
                    "Answer " +
                    @bridge.text(@bridge.get(v_branch, "label")) +
                    ": " +
                    @bridge.text(v_goal) +
                    "",
                  ),
                  "slice",
                  [@bridge.value(0), @bridge.value(96)],
                ),
              ),
              (
                "prompt",
                @bridge.value(
                  "Answer this request using the current book as context. This is a read-only comparison: explain your proposed approach and tradeoffs without modifying files.\n\n" +
                  @bridge.text(@bridge.call(v_goal, "trim", [])) +
                  "",
                ),
              ),
              ("task_intent", @bridge.value("read_only")),
            ])
          } else {
            @bridge.object([])
          },
        ])
        |> ignore
        object_4101
      }),
    ])
  })
  v_comparison_storage_key.val = @bridge.value((v_root : @bridge.V) => {
    return @bridge.value(
      "moondesk.mooncode.comparisons.v1:" +
      @bridge.text(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
          () => @bridge.value("general"),
        ),
      ) +
      "",
    )
  })
  v_save_recovery_copy.val = @bridge.value((
    v_root : @bridge.V,
    v_comparison : @bridge.V,
  ) => {
    match
      @bridge.attempt(() => {
        @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "localStorage"),
          "setItem",
          [
            @bridge.invoke(v_comparison_storage_key.val, [v_root]),
            @bridge.call(@bridge.global("JSON"), "stringify", [v_comparison]),
          ],
        )
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    @bridge.missing
  })
  v_load_recovery_copy.val = @bridge.value((v_root : @bridge.V) => {
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.alternative(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "localStorage"),
                "getItem",
                [@bridge.invoke(v_comparison_storage_key.val, [v_root])],
              ),
              () => @bridge.value("null"),
            ),
          ]),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    @bridge.missing
  })
  v_save_comparison.val = @bridge.value((
    v_root : @bridge.V,
    v_comparison : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_candidate : @bridge.V = {
        let object_5016 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_5016, v_comparison,
        ])
        |> ignore
        @bridge.put(
          object_5016,
          "contract",
          @bridge.value("moondesk.mooncode_comparison.v1"),
        )
        |> ignore
        @bridge.put(
          object_5016,
          "workspace_id",
          @bridge.alternative(
            @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
            () => @bridge.value(""),
          ),
        )
        |> ignore
        @bridge.put(
          object_5016,
          "context_path",
          @bridge.alternative(
            @bridge.get(@bridge.get(v_root, "dataset"), "contextPath"),
            () => @bridge.value(""),
          ),
        )
        |> ignore
        object_5016
      }
      match
        @bridge.attempt_async(() => {
          let v_response : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.global("fetch"), [
              @bridge.value("/api/mooncode/comparisons"),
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
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    v_candidate,
                  ]),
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
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_payload, "contract"),
                      @bridge.value("moondesk.mooncode_comparison.v1"),
                    ),
                  )
                },
              ),
            ) {
            return Some(
              @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.alternative(@bridge.get(v_payload, "message"), () => {
                    @bridge.value(
                      "HTTP " +
                      @bridge.text(@bridge.get(v_response, "status")) +
                      "",
                    )
                  }),
                ]),
              ),
            )
          }
          let v_durable : @bridge.V = {
            let object_5621 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_5621, v_payload,
            ])
            |> ignore
            @bridge.put(object_5621, "persistence", @bridge.value("durable"))
            |> ignore
            object_5621
          }
          @bridge.checked_invoke(v_save_recovery_copy.val, [v_root, v_durable])
          |> ignore
          return Some(v_durable)
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          let v_recovery : @bridge.V = {
            let object_5756 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_5756, v_candidate,
            ])
            |> ignore
            @bridge.put(
              object_5756,
              "persistence",
              @bridge.value("local-recovery"),
            )
            |> ignore
            @bridge.put(
              object_5756,
              "persistence_error",
              @bridge.checked_invoke(@bridge.global("String"), [
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_error, "message"), () =>
                    v_error),
                  () => @bridge.value("comparison persistence failed"),
                ),
              ]),
            )
            |> ignore
            object_5756
          }
          @bridge.checked_invoke(v_save_recovery_copy.val, [v_root, v_recovery])
          |> ignore
          return v_recovery
        }
      }
      @bridge.missing
    })
  })
  v_load_comparison.val = @bridge.value((v_root : @bridge.V) => {
    @bridge.promise(() => {
      let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_workspace_id.val = @bridge.alternative(
        @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
        () => @bridge.value(""),
      )
      let v_recovery : @bridge.V = @bridge.checked_invoke(
        v_load_recovery_copy.val,
        [v_root],
      )
      if @bridge.truth(v_workspace_id.val) {
        match
          @bridge.attempt_async(() => {
            let v_comparisons : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value(
                  "/api/mooncode/comparisons?workspace_id=" +
                  @bridge.text(
                    @bridge.checked_invoke(
                      @bridge.global("encodeURIComponent"),
                      [v_workspace_id.val],
                    ),
                  ) +
                  "",
                ),
              ]),
            )
            let v_payload : @bridge.V = @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_response, "json", []),
                "catch",
                [@bridge.value(() => @bridge.object([]))],
              ),
            )
            v_comparisons.val = if @bridge.truth(
                @bridge.checked_call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_payload, "comparisons"),
                ]),
              ) {
              @bridge.get(v_payload, "comparisons")
            } else {
              @bridge.list([])
            }
            if @bridge.truth(
                @bridge.and_then(@bridge.get(v_response, "ok"), () => {
                  @bridge.get(
                    @bridge.get(
                      v_comparisons.val,
                      @bridge.text(@bridge.value(0)),
                    ),
                    "id",
                  )
                }),
              ) {
              let v_durable : @bridge.V = {
                let object_6482 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_6482,
                  @bridge.get(v_comparisons.val, @bridge.text(@bridge.value(0))),
                ])
                |> ignore
                @bridge.put(
                  object_6482,
                  "persistence",
                  @bridge.value("durable"),
                )
                |> ignore
                object_6482
              }
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(@bridge.get(v_recovery, "id"), () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_recovery, "persistence"),
                          @bridge.value("local-recovery"),
                        ),
                      )
                    }),
                    () => {
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_recovery, "id"),
                            @bridge.get(v_durable, "id"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.checked_invoke(@bridge.global("Number"), [
                                @bridge.alternative(
                                  @bridge.get(v_recovery, "revision"),
                                  () => @bridge.value(0),
                                ),
                              ]),
                              @bridge.checked_invoke(@bridge.global("Number"), [
                                @bridge.alternative(
                                  @bridge.get(v_durable, "revision"),
                                  () => @bridge.value(0),
                                ),
                              ]),
                              ">=",
                            ),
                          )
                        },
                      )
                    },
                  ),
                ) {
                return Some(v_recovery)
              }
              if @bridge.truth(
                  @bridge.and_then(@bridge.get(v_recovery, "id"), () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(@bridge.global("Date"), "parse", [
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.get(v_recovery, "updated_at"),
                              () => @bridge.get(v_recovery, "created_at"),
                            ),
                            () => @bridge.value(""),
                          ),
                        ]),
                        @bridge.checked_call(@bridge.global("Date"), "parse", [
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.get(v_durable, "updated_at"),
                              () => @bridge.get(v_durable, "created_at"),
                            ),
                            () => @bridge.value(""),
                          ),
                        ]),
                        ">",
                      ),
                    )
                  }),
                ) {
                return Some(v_recovery)
              }
              @bridge.checked_invoke(v_save_recovery_copy.val, [
                v_root, v_durable,
              ])
              |> ignore
              return Some(v_durable)
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      return v_recovery
    })
  })
  @bridge.object([
    ("moonCodeComparisonRequest", v_moon_code_comparison_request.val),
    ("moonCodeComparisonBranches", v_moon_code_comparison_branches.val),
    ("comparisonRequestIdentity", v_comparison_request_identity.val),
    ("comparisonSessionProjection", v_comparison_session_projection.val),
    ("comparisonAnswerProjection", v_comparison_answer_projection.val),
    ("configureComparisonBranches", v_configure_comparison_branches.val),
    ("saveComparison", v_save_comparison.val),
    ("loadComparison", v_load_comparison.val),
  ])
}
