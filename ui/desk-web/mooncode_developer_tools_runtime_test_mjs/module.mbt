///|
/// ui/rabbita-desk/mooncode-developer-tools-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "composer settings retain nested select controls and update the typed sync inputs",
    ),
    @bridge.value(() => {
      let v__node : Ref[@bridge.V] = Ref(@bridge.missing)
      let v__select : Ref[@bridge.V] = Ref(@bridge.missing)
      let v__input : Ref[@bridge.V] = Ref(@bridge.missing)
      v__node.val = @bridge.factory(arguments => {
        let instance_703 = @bridge.call(@bridge.global("Object"), "create", [
          @bridge.get(@bridge.global("Object"), "prototype"),
        ])
        @bridge.put(
          instance_703,
          "append",
          @bridge.variadic(
            @bridge.value((v_nodes : @bridge.V) => {
              for item_897 in @bridge.entries(v_nodes) {
                let v_node : @bridge.V = item_897
                @bridge.put(v_node, "parentElement", instance_703) |> ignore
                @bridge.call(@bridge.get(instance_703, "children"), "push", [
                  v_node,
                ])
                |> ignore
              }
              @bridge.missing
            }),
          ),
        )
        |> ignore
        @bridge.put(
          instance_703,
          "prepend",
          @bridge.variadic(
            @bridge.value((v_nodes : @bridge.V) => {
              for item_1005 in @bridge.entries(v_nodes) {
                let v_node : @bridge.V = item_1005
                @bridge.put(v_node, "parentElement", instance_703) |> ignore
              }
              @bridge.call(
                @bridge.get(instance_703, "children"),
                "unshift",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_nodes]),
                ]),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        )
        |> ignore
        @bridge.put(
          instance_703,
          "replaceChildren",
          @bridge.variadic(
            @bridge.value((v_nodes : @bridge.V) => {
              @bridge.put(instance_703, "children", @bridge.list([])) |> ignore
              @bridge.call(
                instance_703,
                "append",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_nodes]),
                ]),
              )
              |> ignore
              @bridge.missing
            }),
          ),
        )
        |> ignore
        @bridge.put(
          instance_703,
          "setAttribute",
          @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
            @bridge.put(
              @bridge.get(instance_703, "attributes"),
              @bridge.text(v_name),
              v_value,
            )
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          instance_703,
          "getAttribute",
          @bridge.value((v_name : @bridge.V) => {
            return @bridge.get(
              @bridge.get(instance_703, "attributes"),
              @bridge.text(v_name),
            )
          }),
        )
        |> ignore
        @bridge.put(
          instance_703,
          "addEventListener",
          @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
            @bridge.put(
              @bridge.get(instance_703, "listeners"),
              @bridge.text(v_name),
              v_callback,
            )
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          instance_703,
          "dispatchEvent",
          @bridge.value((v_event : @bridge.V) => {
            @bridge.method_if(
              @bridge.get(instance_703, "listeners"),
              @bridge.text(@bridge.get(v_event, "type")),
              [v_event],
            )
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          instance_703,
          @bridge.value("options"),
          @bridge.object([
            (
              "get",
              @bridge.value(() => {
                return @bridge.get(instance_703, "children")
              }),
            ),
            ("set", @bridge.missing),
          ]),
        ])
        |> ignore
        @bridge.put(
          instance_703,
          "closest",
          @bridge.value(() => {
            return if @bridge.truth(
                @bridge.get(@bridge.get(instance_703, "dataset"), "runtime"),
              ) {
              instance_703
            } else {
              @bridge.method_if(
                @bridge.get(instance_703, "parentElement"),
                "closest",
                [],
              )
            }
          }),
        )
        |> ignore
        @bridge.put(
          instance_703,
          "querySelector",
          @bridge.value((v_selector : @bridge.V) => {
            let v_testid : @bridge.V = @bridge.get(
              @bridge.call(v_selector, "match", [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("data-testid=\"([^\"]+)\""),
                  @bridge.value(""),
                ]),
              ]),
              @bridge.text(@bridge.value(1)),
            )
            let v_sync : @bridge.V = @bridge.get(
              @bridge.call(v_selector, "match", [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("data-mooncode-control-sync=\"([^\"]+)\""),
                  @bridge.value(""),
                ]),
              ]),
              @bridge.text(@bridge.value(1)),
            )
            for
              item_1735 in @bridge.entries(
                @bridge.get(instance_703, "children"),
              ) {
              let v_node : @bridge.V = item_1735
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.and_then(v_testid, () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_node, "dataset"),
                              "testid",
                            ),
                            v_testid,
                          ),
                        )
                      }),
                      () => {
                        @bridge.and_then(v_sync, () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(
                                @bridge.get(v_node, "dataset"),
                                "mooncodeControlSync",
                              ),
                              v_sync,
                            ),
                          )
                        })
                      },
                    ),
                    () => {
                      @bridge.and_then(
                        @bridge.call(v_selector, "includes", [
                          @bridge.value("> summary"),
                        ]),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_node, "tag"),
                              @bridge.value("summary"),
                            ),
                          )
                        },
                      )
                    },
                  ),
                ) {
                return v_node
              }
              let v_child : @bridge.V = @bridge.call(v_node, "querySelector", [
                v_selector,
              ])
              if @bridge.truth(v_child) {
                return v_child
              }
            }
            return @bridge.null_value
          }),
        )
        |> ignore
        @bridge.invoke(
          @bridge.value((v_tag : @bridge.V) => {
            @bridge.put(instance_703, "tag", v_tag) |> ignore
            @bridge.put(instance_703, "children", @bridge.list([])) |> ignore
            @bridge.put(instance_703, "dataset", @bridge.object([])) |> ignore
            @bridge.put(instance_703, "listeners", @bridge.object([])) |> ignore
            @bridge.put(instance_703, "attributes", @bridge.object([]))
            |> ignore
            @bridge.put(instance_703, "value", @bridge.value("")) |> ignore
            @bridge.put(instance_703, "open", @bridge.value(false)) |> ignore
            @bridge.missing
          }),
          arguments,
        )
        |> ignore
        instance_703
      })
      v__select.val = @bridge.factory(
        arguments => {
          let instance_2071 = @bridge.construct(v__node.val, arguments)
          instance_2071
        },
        base=v__node.val,
      )
      v__input.val = @bridge.factory(
        arguments => {
          let instance_2102 = @bridge.construct(v__node.val, arguments)
          instance_2102
        },
        base=v__node.val,
      )
      let v_previous : @bridge.V = @bridge.call(
        @bridge.global("Object"),
        "fromEntries",
        [
          @bridge.call(
            @bridge.list([
              @bridge.value("document"),
              @bridge.value("HTMLElement"),
              @bridge.value("HTMLSelectElement"),
              @bridge.value("HTMLInputElement"),
              @bridge.value("InputEvent"),
            ]),
            "map",
            [
              @bridge.value((v_key : @bridge.V) => {
                @bridge.list([
                  v_key,
                  @bridge.get(@bridge.global("globalThis"), @bridge.text(v_key)),
                ])
              }),
            ],
          ),
        ],
      )
      {
        let outcome = @bridge.attempt(() => {
          let v_reasoning : Ref[@bridge.V] = Ref(@bridge.missing)
          @bridge.call(@bridge.global("Object"), "assign", [
            @bridge.global("globalThis"),
            @bridge.object([
              ("HTMLElement", v__node.val),
              ("HTMLSelectElement", v__select.val),
              ("HTMLInputElement", v__input.val),
              (
                "InputEvent",
                @bridge.factory(arguments => {
                  let instance_2410 = @bridge.call(
                    @bridge.global("Object"),
                    "create",
                    [@bridge.get(@bridge.global("Object"), "prototype")],
                  )
                  @bridge.invoke(
                    @bridge.value((v_type : @bridge.V, v_options : @bridge.V) => {
                      @bridge.put(instance_2410, "type", v_type) |> ignore
                      @bridge.call(@bridge.global("Object"), "assign", [
                        instance_2410, v_options,
                      ])
                      |> ignore
                      @bridge.missing
                    }),
                    arguments,
                  )
                  |> ignore
                  instance_2410
                }),
              ),
              (
                "document",
                @bridge.object([
                  (
                    "createElement",
                    @bridge.value((v_tag : @bridge.V) => {
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_tag, @bridge.value("select")),
                          ),
                        ) {
                        @bridge.construct(v__select.val, [v_tag])
                      } else {
                        @bridge.construct(v__node.val, [v_tag])
                      }
                    }),
                  ),
                ]),
              ),
            ]),
          ])
          |> ignore
          let v_root : @bridge.V = @bridge.construct(v__node.val, [
            @bridge.value("div"),
          ])
          @bridge.put(
            v_root,
            "dataset",
            @bridge.object([
              ("runtime", @bridge.value("mooncode-composer-controls-v1")),
              ("models", @bridge.value("moongate/test-model")),
              ("selectedModel", @bridge.value("moongate/test-model")),
              ("reasoning", @bridge.value("high")),
              ("taskIntent", @bridge.value("read_only")),
            ]),
          )
          |> ignore
          let v_updates : @bridge.V = @bridge.list([])
          for
            item_2826 in @bridge.entries(
              @bridge.list([
                @bridge.value("model"),
                @bridge.value("reasoning"),
                @bridge.value("task-intent"),
              ]),
            ) {
            let v_kind : @bridge.V = item_2826
            let v_input : @bridge.V = @bridge.construct(v__input.val, [
              @bridge.value("input"),
            ])
            @bridge.put(
              @bridge.get(v_input, "dataset"),
              "mooncodeControlSync",
              v_kind,
            )
            |> ignore
            @bridge.call(v_input, "addEventListener", [
              @bridge.value("input"),
              @bridge.value(() => {
                @bridge.call(v_updates, "push", [
                  @bridge.list([v_kind, @bridge.get(v_input, "value")]),
                ])
                |> ignore
                @bridge.put(
                  @bridge.get(v_root, "dataset"),
                  @bridge.text(
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_kind, @bridge.value("task-intent")),
                        ),
                      ) {
                      @bridge.value("taskIntent")
                    } else if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_kind, @bridge.value("model")),
                        ),
                      ) {
                      @bridge.value("selectedModel")
                    } else {
                      v_kind
                    },
                  ),
                  @bridge.get(v_input, "value"),
                )
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.call(v_root, "append", [v_input]) |> ignore
          }
          @bridge.invoke(@bridge.get(bindings, "installComposerControls"), [
            v_root,
          ])
          |> ignore
          let v_settings : @bridge.V = @bridge.call(
            @bridge.get(v_root, "children"),
            "find",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_node, "tag"),
                    @bridge.value("details"),
                  ),
                )
              }),
            ],
          )
          v_reasoning.val = @bridge.call(v_root, "querySelector", [
            @bridge.value("[data-testid=\"mooncode-reasoning-select\"]"),
          ])
          @bridge.put(v_reasoning.val, "value", @bridge.value("medium"))
          |> ignore
          @bridge.call(v_reasoning.val, "dispatchEvent", [
            @bridge.object([("type", @bridge.value("change"))]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            v_updates,
            @bridge.list([
              @bridge.list([@bridge.value("reasoning"), @bridge.value("medium")]),
            ]),
          ])
          |> ignore
          @bridge.put(v_settings, "open", @bridge.value(true)) |> ignore
          @bridge.put(v_settings, "open", @bridge.value(false)) |> ignore
          @bridge.invoke(@bridge.get(bindings, "installComposerControls"), [
            v_root,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_root, "querySelector", [
              @bridge.value("[data-testid=\"mooncode-reasoning-select\"]"),
            ]),
            v_reasoning.val,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_reasoning.val, "value"),
            @bridge.value("medium"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-testid=\"mooncode-task-intent-select\"]"),
              ]),
              "value",
            ),
            @bridge.value("read_only"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_settings, "children"),
                  @bridge.text(@bridge.value(0)),
                ),
                "dataset",
              ),
              "custom",
            ),
            @bridge.value("true"),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "reasoning",
            @bridge.value("none"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "taskIntent",
            @bridge.value("auto"),
          )
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "installComposerControls"), [
            v_root,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_settings, "children"),
                  @bridge.text(@bridge.value(0)),
                ),
                "dataset",
              ),
              "custom",
            ),
            @bridge.value("false"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "composerSettingsSummary"), [
                @bridge.value("high"),
                @bridge.value("read_only"),
              ]),
              "label",
            ),
            @bridge.value(
              "Response settings. Reasoning: High. Task purpose: Review only",
            ),
          ])
          |> ignore
          None
        })
        for
          item_4225 in @bridge.entries(
            @bridge.call(@bridge.global("Object"), "entries", [v_previous]),
          ) {
          let group_4236 : @bridge.V = item_4225
          let v_key : @bridge.V = @bridge.get(group_4236, "0")
          let v_value : @bridge.V = @bridge.get(group_4236, "1")
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_value, @bridge.missing)),
            ) {
            @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_key))
            |> ignore
          } else {
            @bridge.put(
              @bridge.global("globalThis"),
              @bridge.text(v_key),
              v_value,
            )
            |> ignore
          }
        }
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "composer settings translates both the summary and its current option values",
    ),
    @bridge.value(() => {
      let v_i18n : @bridge.V = @bridge.object([
        (
          "message",
          @bridge.value((v_key : @bridge.V, v_params : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    v_key,
                    @bridge.value("code.response_settings_summary"),
                  ),
                ),
              ) {
              return @bridge.value(
                "回复设置。推理强度：" +
                @bridge.text(@bridge.get(v_params, "reasoning")) +
                "。任务目的：" +
                @bridge.text(@bridge.get(v_params, "task")) +
                "",
              )
            }
            return @bridge.get(
              @bridge.object([
                ("code.reasoning_high", @bridge.value("高")),
                ("code.task_read_only", @bridge.value("提问 / 审阅")),
              ]),
              @bridge.text(v_key),
            )
          }),
        ),
      ])
      let v_summary : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "composerSettingsSummary"),
        [@bridge.value("high"), @bridge.value("read_only"), v_i18n],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_summary, "label"),
        @bridge.value(
          "回复设置。推理强度：高。任务目的：提问 / 审阅",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_summary, "params"),
        @bridge.object([
          ("reasoning", @bridge.value("高")),
          ("task", @bridge.value("提问 / 审阅")),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "developer browser accepts isolated HTTP previews and rejects active schemes",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "normalizeDeveloperBrowserUrl"), [
          @bridge.value("localhost:4173/demo"),
        ]),
        @bridge.value("http://localhost:4173/demo"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "normalizeDeveloperBrowserUrl"), [
          @bridge.value("/api/workspaces/book/site"),
          @bridge.value("http://127.0.0.1:5188/"),
        ]),
        @bridge.value("http://127.0.0.1:5188/api/workspaces/book/site"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "normalizeDeveloperBrowserUrl"), [
          @bridge.value("javascript:alert(1)"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "normalizeDeveloperBrowserUrl"), [
          @bridge.value("file:///tmp/private"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "normalizeDeveloperBrowserUrl"), [
          @bridge.value("about:blank"),
        ]),
        @bridge.value("about:blank"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "terminal text is explicitly framed as a MoonCode command request",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "moonCodeCommandRequest"), [
          @bridge.value(""),
        ]),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "moonCodeCommandRequest"), [
          @bridge.value("moon test"),
        ]),
        @bridge.value(
          "Run this command and report the complete command evidence:\n\nmoon test",
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "tool detail disclosure opens active and exceptional states only",
    ),
    @bridge.value(() => {
      for
        item_5846 in @bridge.entries(
          @bridge.list([
            @bridge.value("running"),
            @bridge.value("queued"),
            @bridge.value("pending"),
            @bridge.value("failed"),
            @bridge.value("cancelled"),
            @bridge.value("rejected"),
            @bridge.value("reverted"),
            @bridge.value("stale"),
          ]),
        ) {
        let v_state : @bridge.V = item_5846
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(@bridge.get(bindings, "moonCodeToolStateOpens"), [
            v_state,
          ]),
          @bridge.value(true),
        ])
        |> ignore
      }
      for
        item_6018 in @bridge.entries(
          @bridge.list([
            @bridge.value("passed"),
            @bridge.value("applied"),
            @bridge.value("done"),
            @bridge.value("recorded"),
          ]),
        ) {
        let v_state : @bridge.V = item_6018
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(@bridge.get(bindings, "moonCodeToolStateOpens"), [
            v_state,
          ]),
          @bridge.value(false),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "fork comparison preserves one baseline and requires explicit promotion",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "moonCodeComparisonRequest"), [
          @bridge.value(""),
          @bridge.value("A"),
          @bridge.value("B"),
        ]),
        @bridge.value(""),
      ])
      |> ignore
      let v_prompt : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "moonCodeComparisonRequest"),
        [
          @bridge.value("Improve startup"),
          @bridge.value("Reduce eager work"),
          @bridge.value("Cache discovery"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_prompt,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("same current workspace baseline"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_prompt,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("MoonFort"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_prompt,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Approach A:[\\s\\S]*Reduce eager work"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_prompt,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Approach B:[\\s\\S]*Cache discovery"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_prompt,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("do not promote either branch"),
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
      "fork comparison creates two distinct evidence-bound branch turns",
    ),
    @bridge.value(() => {
      let v_branches : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "moonCodeComparisonBranches"),
        [
          @bridge.value("Improve startup"),
          @bridge.value("Reduce eager work"),
          @bridge.value("Cache discovery"),
          @bridge.object([
            ("id", @bridge.value("comparison-1")),
            (
              "baseline_request_digest",
              @bridge.value(
                "sha256:" +
                @bridge.text(
                  @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
                ) +
                "",
              ),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_branches, "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_branches, "map", [
          @bridge.value((v_branch : @bridge.V) => @bridge.get(v_branch, "label")),
        ]),
        @bridge.list([@bridge.value("A"), @bridge.value("B")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
        @bridge.get(
          @bridge.get(v_branches, @bridge.text(@bridge.value(0))),
          "prompt",
        ),
        @bridge.get(
          @bridge.get(v_branches, @bridge.text(@bridge.value(1))),
          "prompt",
        ),
      ])
      |> ignore
      for item_7134 in @bridge.entries(v_branches) {
        let v_branch : @bridge.V = item_7134
        @bridge.call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_branch, "prompt"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("MoonFort fork child"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_branch, "prompt"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("do not promote"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_branch, "prompt"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("sandbox receipt"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_branch, "prompt"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("comparison-1"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_branch, "prompt"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("sha256:a{64}"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "comparison identity binds workspace, context, and goal into one digest",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_identity : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(
            @bridge.get(bindings, "comparisonRequestIdentity"),
            [
              @bridge.object([
                (
                  "dataset",
                  @bridge.object([
                    ("workspaceId", @bridge.value("book-one")),
                    ("contextPath", @bridge.value("src/main.mbt")),
                  ]),
                ),
              ]),
              @bridge.value("Improve startup"),
            ],
          ),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_identity, "id"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^comparison-"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_identity, "baseline_request_digest"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^sha256:[a-f0-9]{64}$"),
            @bridge.value(""),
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
      "comparison session projection keeps only typed status and evidence counts",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "comparisonSessionProjection"), [
          @bridge.object([
            ("id", @bridge.value("session-a")),
            ("status", @bridge.value("done")),
            (
              "mooncode_summary",
              @bridge.object([
                ("event_count", @bridge.value(12)),
                ("verified_test_count", @bridge.value(3)),
                ("pending_diff_count", @bridge.value(1)),
              ]),
            ),
            ("hidden", @bridge.value("ignored")),
          ]),
        ]),
        @bridge.object([
          ("id", @bridge.value("session-a")),
          ("status", @bridge.value("done")),
          ("event_count", @bridge.value(12)),
          ("verified_test_count", @bridge.value(3)),
          ("pending_diff_count", @bridge.value(1)),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "comparison coordinator saves to and restores from the durable service",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_original_fetch : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        let v_root : @bridge.V = @bridge.object([
          (
            "dataset",
            @bridge.object([
              ("workspaceId", @bridge.value("book-one")),
              ("contextPath", @bridge.value("src/main.mbt")),
            ]),
          ),
        ])
        let v_durable : @bridge.V = @bridge.object([
          ("contract", @bridge.value("moondesk.mooncode_comparison.v1")),
          ("id", @bridge.value("comparison-one")),
          ("workspace_id", @bridge.value("book-one")),
          ("context_path", @bridge.value("src/main.mbt")),
          (
            "baseline_request_digest",
            @bridge.value(
              "sha256:" +
              @bridge.text(
                @bridge.checked_call(@bridge.value("a"), "repeat", [
                  @bridge.value(64),
                ]),
              ) +
              "",
            ),
          ),
          ("goal", @bridge.value("Improve startup")),
          (
            "sessions",
            @bridge.list([
              @bridge.object([
                ("label", @bridge.value("A")),
                ("id", @bridge.value("session-a")),
                ("status", @bridge.value("running")),
              ]),
              @bridge.object([
                ("label", @bridge.value("B")),
                ("id", @bridge.value("session-b")),
                ("status", @bridge.value("queued")),
              ]),
            ]),
          ),
          ("selected_branch", @bridge.value("")),
          ("revision", @bridge.value(1)),
        ])
        let v_calls : @bridge.V = @bridge.list([])
        @bridge.put(
          @bridge.global("globalThis"),
          "fetch",
          @bridge.value((v_url : @bridge.V, arg_1 : @bridge.V) => {
            @bridge.promise(() => {
              let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
                @bridge.object([])
              })
              @bridge.checked_call(v_calls, "push", [
                @bridge.object([
                  (
                    "url",
                    @bridge.checked_invoke(@bridge.global("String"), [v_url]),
                  ),
                  (
                    "method",
                    @bridge.alternative(@bridge.get(v_options, "method"), () => {
                      @bridge.value("GET")
                    }),
                  ),
                ]),
              ])
              |> ignore
              return @bridge.checked_construct(@bridge.global("Response"), [
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_options, "method"),
                          @bridge.value("POST"),
                        ),
                      ),
                    ) {
                    v_durable
                  } else {
                    @bridge.object([
                      (
                        "contract",
                        @bridge.value("moondesk.mooncode_comparisons.v1"),
                      ),
                      ("comparisons", @bridge.list([v_durable])),
                    ])
                  },
                ]),
                @bridge.object([
                  ("status", @bridge.value(200)),
                  (
                    "headers",
                    @bridge.object([
                      ("content-type", @bridge.value("application/json")),
                    ]),
                  ),
                ]),
              ])
            })
          }),
        )
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            let v_saved : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "saveComparison"), [
                v_root, v_durable,
              ]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_saved, "persistence"),
              @bridge.value("durable"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_saved, "revision"),
              @bridge.value(1),
            ])
            |> ignore
            let v_loaded : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "loadComparison"), [
                v_root,
              ]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_loaded, "persistence"),
              @bridge.value("durable"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_loaded, "id"),
              @bridge.value("comparison-one"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_calls,
              @bridge.list([
                @bridge.object([
                  ("url", @bridge.value("/api/mooncode/comparisons")),
                  ("method", @bridge.value("POST")),
                ]),
                @bridge.object([
                  (
                    "url",
                    @bridge.value(
                      "/api/mooncode/comparisons?workspace_id=book-one",
                    ),
                  ),
                  ("method", @bridge.value("GET")),
                ]),
              ]),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_original_fetch)
          |> ignore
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
      "developer browser evidence is bound to a workspace source and request",
    ),
    @bridge.value(() => {
      let v_root : @bridge.V = @bridge.object([
        (
          "dataset",
          @bridge.object([
            ("evidenceRequestId", @bridge.value("evidence-1")),
            ("sourcePath", @bridge.value("book/site/generated/index.html")),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(
          @bridge.get(bindings, "moonCodeBrowserEvidencePayload"),
          [
            v_root,
            @bridge.object([
              ("accessibility", @bridge.value("main: Generated site")),
              (
                "resources",
                @bridge.list([
                  @bridge.value("/assets/site.css"),
                  @bridge.value(7),
                ]),
              ),
            ]),
            @bridge.value("no console errors"),
            @bridge.value("no runtime errors"),
          ],
        ),
        @bridge.object([
          ("protocol", @bridge.value("moondesk-preview-evidence-v1")),
          ("request_id", @bridge.value("evidence-1")),
          ("source_path", @bridge.value("book/site/generated/index.html")),
          ("accessibility", @bridge.value("main: Generated site")),
          (
            "resources",
            @bridge.list([@bridge.value("/assets/site.css"), @bridge.value("7")]),
          ),
          ("console", @bridge.value("no console errors")),
          ("runtime", @bridge.value("no runtime errors")),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
        @bridge.invoke(
          @bridge.get(bindings, "moonCodeBrowserEvidenceRequestId"),
          [],
        ),
        @bridge.invoke(
          @bridge.get(bindings, "moonCodeBrowserEvidenceRequestId"),
          [],
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
