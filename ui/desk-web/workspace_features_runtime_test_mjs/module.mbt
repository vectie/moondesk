///|
/// ui/rabbita-desk/workspace-features-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_learning_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_learning_for_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__fake_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rendered_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_accepted : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__runtime_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_settle_learning : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_all_nodes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_canonical_binding : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_canonical_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_captured_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_empty_journal : Ref[@bridge.V] = Ref(@bridge.missing)
  v_render_learning_for_review.val = @bridge.value((v_records : @bridge.V) => {
    @bridge.call(v_learning_view.val, "set_serverState", [
      @bridge.object([("workspace_id", @bridge.value("suite-review"))]),
    ])
    |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      @bridge.get(v_learning_view.val, "featureState"),
      @bridge.object([
        ("learning_proposals", v_records),
        ("learning_loaded_for", @bridge.value("suite-review")),
        ("learning_draft", @bridge.null_value),
        ("learning_status", @bridge.value("")),
      ]),
    ])
    |> ignore
    return @bridge.call(v_learning_view.val, "renderLearningTab", [])
  })
  v_rendered_text.val = @bridge.value((v_record : @bridge.V) => {
    let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_prior : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "document",
    )
    @bridge.put(
      @bridge.global("globalThis"),
      "document",
      @bridge.object([
        (
          "createElement",
          @bridge.value((v_tag : @bridge.V) => {
            @bridge.construct(v__fake_element.val, [v_tag])
          }),
        ),
      ]),
    )
    |> ignore
    v_text.val = @bridge.value((v_node : @bridge.V) => {
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.list([@bridge.get(v_node, "textContent")]),
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(@bridge.get(v_node, "children"), "map", [v_text.val]),
            ]),
          ]),
        ),
        "join",
        [@bridge.value("\n")],
      )
    })
    {
      let outcome = @bridge.attempt(() => {
        return Some(
          @bridge.invoke(v_text.val, [
            @bridge.invoke(v_render_learning_for_review.val, [
              @bridge.list([v_record]),
            ]),
          ]),
        )
      })
      if @bridge.truth(@bridge.value(@bridge.equal(v_prior, @bridge.missing))) {
        @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
      } else {
        @bridge.put(@bridge.global("globalThis"), "document", v_prior) |> ignore
      }
      match outcome {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => return @bridge.throw_error(failure)
      }
    }
    @bridge.missing
  })
  v_captured_harness.val = @bridge.value((arg_0 : @bridge.V) => {
    @bridge.promise(() => {
      let v_initial : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.checked_invoke(v_canonical_binding.val, [])
      })
      let v_globals : @bridge.V = @bridge.list([
        @bridge.value("document"),
        @bridge.value("HTMLElement"),
        @bridge.value("Element"),
        @bridge.value("location"),
        @bridge.value("fetch"),
        @bridge.value("addEventListener"),
        @bridge.value("localStorage"),
        @bridge.value("__moondeskWorkspaceFeatureSignal"),
        @bridge.value("__moondeskPendingWorkspaceFeatureSignals"),
        @bridge.value("__moondeskDownloadWorkPackage"),
        @bridge.value("__moondeskCapturedFilesReady"),
      ])
      let v_prior : @bridge.V = @bridge.checked_construct(
        @bridge.global("Map"),
        [
          @bridge.checked_call(v_globals, "map", [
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
          ]),
        ],
      )
      let v_root : @bridge.V = @bridge.checked_construct(
        v__runtime_element.val,
        [@bridge.value("root")],
      )
      let v_document_events : @bridge.V = @bridge.checked_construct(
        v__runtime_element.val,
        [@bridge.value("document")],
      )
      let v_window_events : @bridge.V = @bridge.checked_construct(
        v__runtime_element.val,
        [@bridge.value("window")],
      )
      let v_requests : @bridge.V = @bridge.list([])
      let v_storage_writes : @bridge.V = @bridge.list([])
      let v_ambient : @bridge.V = @bridge.object([
        ("workspace_id", @bridge.value("ordinary-browse-workspace")),
        ("selected_document", @bridge.value("")),
        ("task_id", @bridge.value("")),
        ("chat_count", @bridge.value(0)),
      ])
      let v_project : @bridge.V = @bridge.value((v_binding : @bridge.V) => {
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "state",
          @bridge.call(@bridge.global("JSON"), "stringify", [
            {
              let object_15737 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_15737, v_ambient,
              ])
              |> ignore
              @bridge.put(object_15737, "captured_work", v_binding) |> ignore
              object_15737
            },
          ]),
        )
        |> ignore
        @bridge.missing
      })
      let v_navigate : @bridge.V = @bridge.value((v_binding : @bridge.V) => {
        let v_query : @bridge.V = @bridge.construct(
          @bridge.global("URLSearchParams"),
          [@bridge.get(v_binding, "target_query")],
        )
        for
          item_15875 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("work_output_command"),
                @bridge.value("command_id"),
              ]),
              @bridge.list([
                @bridge.value("work_output_path"),
                @bridge.value("path"),
              ]),
              @bridge.list([
                @bridge.value("work_output_evidence"),
                @bridge.value("evidence_id"),
              ]),
            ]),
          ) {
          let group_15886 : @bridge.V = item_15875
          let v_key : @bridge.V = @bridge.get(group_15886, "0")
          let v_field : @bridge.V = @bridge.get(group_15886, "1")
          if @bridge.truth(
              @bridge.get(
                @bridge.get(v_binding, "output_hint"),
                @bridge.text(v_field),
              ),
            ) {
            @bridge.call(v_query, "set", [
              v_key,
              @bridge.get(
                @bridge.get(v_binding, "output_hint"),
                @bridge.text(v_field),
              ),
            ])
            |> ignore
          }
        }
        @bridge.put(
          @bridge.global("globalThis"),
          "location",
          @bridge.object([
            ("search", @bridge.value("?" + @bridge.text(v_query) + "")),
            (
              "href",
              @bridge.value(
                "https://desk.invalid/?" + @bridge.text(v_query) + "",
              ),
            ),
          ]),
        )
        |> ignore
        @bridge.missing
      })
      @bridge.checked_invoke(v_project, [v_initial]) |> ignore
      @bridge.checked_invoke(v_navigate, [v_initial]) |> ignore
      @bridge.checked_call(@bridge.global("Object"), "assign", [
        @bridge.global("globalThis"),
        @bridge.object([
          ("HTMLElement", v__runtime_element.val),
          ("Element", v__runtime_element.val),
          (
            "document",
            @bridge.object([
              ("readyState", @bridge.value("loading")),
              (
                "documentElement",
                @bridge.checked_construct(v__runtime_element.val, [
                  @bridge.value("html"),
                ]),
              ),
              (
                "createElement",
                @bridge.value((v_tag : @bridge.V) => {
                  @bridge.construct(v__runtime_element.val, [v_tag])
                }),
              ),
              (
                "querySelector",
                @bridge.value((v_selector : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          v_selector,
                          @bridge.value(
                            "[data-testid=\"workspace-feature-overlays\"]",
                          ),
                        ),
                      ),
                    ) {
                    v_root
                  } else {
                    @bridge.null_value
                  }
                }),
              ),
              ("querySelectorAll", @bridge.value(() => @bridge.list([]))),
              (
                "addEventListener",
                @bridge.variadic(
                  @bridge.value((v_args : @bridge.V) => {
                    @bridge.call(
                      v_document_events,
                      "addEventListener",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_args]),
                      ]),
                    )
                  }),
                ),
              ),
            ]),
          ),
          (
            "addEventListener",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(
                  v_window_events,
                  "addEventListener",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_args]),
                  ]),
                )
              }),
            ),
          ),
          (
            "localStorage",
            @bridge.object([
              ("getItem", @bridge.value(() => @bridge.null_value)),
              (
                "setItem",
                @bridge.variadic(
                  @bridge.value((v_args : @bridge.V) => {
                    @bridge.call(v_storage_writes, "push", [v_args])
                  }),
                ),
              ),
            ]),
          ),
          (
            "fetch",
            @bridge.value((v_url : @bridge.V, arg_1 : @bridge.V) => {
              let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
                @bridge.object([])
              })
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_url, "startsWith", [
                        @bridge.value("/api/learning-proposals"),
                      ]),
                    ),
                  ),
                ) {
                return @bridge.call(@bridge.global("Promise"), "resolve", [
                  @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "json",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          @bridge.object([("conversations", @bridge.list([]))])
                        })
                      }),
                    ),
                  ]),
                ])
              }
              return @bridge.construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
                  @bridge.call(v_requests, "push", [
                    @bridge.object([
                      ("url", v_url),
                      ("options", v_options),
                      (
                        "body",
                        @bridge.and_then(@bridge.get(v_options, "body"), () => {
                          @bridge.call(@bridge.global("JSON"), "parse", [
                            @bridge.get(v_options, "body"),
                          ])
                        }),
                      ),
                      (
                        "succeed",
                        @bridge.value((v_payload : @bridge.V) => {
                          @bridge.invoke(v_resolve, [
                            @bridge.object([
                              ("ok", @bridge.value(true)),
                              (
                                "json",
                                @bridge.value(() => {
                                  @bridge.promise(() => { return v_payload })
                                }),
                              ),
                            ]),
                          ])
                        }),
                      ),
                      (
                        "fail",
                        @bridge.value(() => {
                          @bridge.invoke(v_reject, [
                            @bridge.construct(@bridge.global("Error"), [
                              @bridge.value("uncertain transport"),
                            ]),
                          ])
                        }),
                      ),
                    ]),
                  ])
                }),
              ])
            }),
          ),
        ]),
      ])
      |> ignore
      let v_instance : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "instantiate"),
        [
          @bridge.value("./workspace-features-runtime.js"),
          @bridge.global("globalThis"),
          @bridge.object([("defer_start", @bridge.value(false))]),
        ],
      )
      let v_imported : @bridge.V = @bridge.object([
        ("emitForTest", @bridge.get(v_instance, "emit")),
        ("renderForTest", @bridge.get(v_instance, "render")),
        ("installForTest", @bridge.get(v_instance, "install")),
        ("restoreForTest", @bridge.get(v_instance, "restoreTask")),
        (
          "restoreStateForTest",
          @bridge.value(() => {
            @bridge.object([
              (
                "pending",
                @bridge.call(v_instance, "get_pendingTaskTransition", []),
              ),
              ("scroll", @bridge.call(v_instance, "get_pendingTaskScroll", [])),
            ])
          }),
        ),
        ("ordinaryForTest", @bridge.get(v_instance, "featureState")),
        ("capturedForTest", @bridge.get(v_instance, "get_capturedLearning")),
      ])
      let v_signal : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moondeskWorkspaceFeatureSignal",
      )
      @bridge.checked_call(v_imported, "installForTest", []) |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
      |> ignore
      return {
        let object_17901 = @bridge.object([])
        @bridge.put(object_17901, "root", v_root) |> ignore
        @bridge.put(object_17901, "requests", v_requests) |> ignore
        @bridge.put(object_17901, "storageWrites", v_storage_writes) |> ignore
        @bridge.put(object_17901, "project", v_project) |> ignore
        @bridge.put(object_17901, "navigate", v_navigate) |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [
          object_17901, v_imported,
        ])
        |> ignore
        @bridge.put(
          object_17901,
          "signal",
          @bridge.value((v_action : @bridge.V, v_payload : @bridge.V) => {
            @bridge.invoke(v_signal, [
              v_action,
              @bridge.call(@bridge.global("JSON"), "stringify", [v_payload]),
            ])
          }),
        )
        |> ignore
        @bridge.put(
          object_17901,
          "teach",
          @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
            let v_binding : @bridge.V = @bridge.defaulted(arg_0, () => v_initial)
            let v_answer : @bridge.V = @bridge.defaulted(arg_1, () => {
              v_canonical_source.val
            })
            @bridge.invoke(v_signal, [
              @bridge.value("teach-captured-work"),
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.object([("binding", v_binding), ("source", v_answer)]),
              ]),
            ])
          }),
        )
        |> ignore
        @bridge.put(
          object_17901,
          "review",
          @bridge.value((arg_0 : @bridge.V) => {
            let v_binding : @bridge.V = @bridge.defaulted(arg_0, () => v_initial)
            @bridge.invoke(v_signal, [
              @bridge.value("review-captured-learning"),
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.object([("binding", v_binding)]),
              ]),
            ])
          }),
        )
        |> ignore
        @bridge.put(
          object_17901,
          "find",
          @bridge.value((v_tag : @bridge.V, v_text : @bridge.V) => {
            @bridge.call(@bridge.invoke(v_all_nodes.val, [v_root]), "find", [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_node, "tagName"), v_tag),
                  ),
                  () => {
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(@bridge.equal(v_text, @bridge.missing)),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_node, "textContent"),
                              v_text,
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_node, "attributes"),
                              @bridge.text(@bridge.value("aria-label")),
                            ),
                            v_text,
                          ),
                        )
                      },
                    )
                  },
                )
              }),
            ])
          }),
        )
        |> ignore
        @bridge.put(
          object_17901,
          "click",
          @bridge.value((v_text : @bridge.V) => {
            let v_node : @bridge.V = @bridge.call(object_17901, "find", [
              @bridge.value("button"),
              v_text,
            ])
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              v_node,
              @bridge.value("button exists: " + @bridge.text(v_text) + ""),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.invoke(@bridge.global("Boolean"), [
                @bridge.get(v_node, "disabled"),
              ]),
              @bridge.value(false),
              @bridge.value("button enabled: " + @bridge.text(v_text) + ""),
            ])
            |> ignore
            @bridge.call(v_node, "fire", [@bridge.value("click")]) |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          object_17901,
          "edit",
          @bridge.value((v_text : @bridge.V, arg_1 : @bridge.V) => {
            let v_kind : @bridge.V = @bridge.defaulted(arg_1, () => {
              @bridge.value("knowledge")
            })
            let v_detail : @bridge.V = @bridge.call(object_17901, "find", [
              @bridge.value("textarea"),
            ])
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_detail])
            |> ignore
            @bridge.put(v_detail, "value", v_text) |> ignore
            @bridge.call(v_detail, "fire", [@bridge.value("input")]) |> ignore
            let v_select : @bridge.V = @bridge.call(object_17901, "find", [
              @bridge.value("select"),
            ])
            @bridge.put(v_select, "value", v_kind) |> ignore
            @bridge.call(v_select, "fire", [@bridge.value("change")]) |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          object_17901,
          "escape",
          @bridge.value(() => {
            @bridge.call(v_document_events, "fire", [
              @bridge.value("keydown"),
              @bridge.object([("key", @bridge.value("Escape"))]),
            ])
          }),
        )
        |> ignore
        @bridge.put(
          object_17901,
          "popstate",
          @bridge.value(() => {
            @bridge.call(v_window_events, "fire", [@bridge.value("popstate")])
          }),
        )
        |> ignore
        @bridge.put(
          object_17901,
          "close",
          @bridge.value(() => {
            for item_19071 in @bridge.entries(v_prior) {
              let group_19082 : @bridge.V = item_19071
              let v_key : @bridge.V = @bridge.get(group_19082, "0")
              let v_descriptor : @bridge.V = @bridge.get(group_19082, "1")
              if @bridge.truth(v_descriptor) {
                @bridge.call(@bridge.global("Object"), "defineProperty", [
                  @bridge.global("globalThis"),
                  v_key,
                  v_descriptor,
                ])
                |> ignore
              } else {
                @bridge.remove(
                  @bridge.global("globalThis"),
                  @bridge.text(v_key),
                )
                |> ignore
              }
            }
            @bridge.missing
          }),
        )
        |> ignore
        object_17901
      }
    })
  })
  v_empty_journal.val = @bridge.value((
    v_harness : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_index : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(0))
      let v_workspace : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value("book-A")
      })
      @bridge.checked_call(
        @bridge.get(@bridge.get(v_harness, "requests"), @bridge.text(v_index)),
        "succeed",
        [
          @bridge.object([
            ("workspace_id", v_workspace),
            ("proposals", @bridge.list([])),
          ]),
        ],
      )
      |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
      |> ignore
      @bridge.missing
    })
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Learning Review transitions are immutable and preserve decision counts",
    ),
    @bridge.value(() => {
      let v_current : @bridge.V = @bridge.list([
        @bridge.object([
          ("id", @bridge.value("one")),
          ("status", @bridge.value("proposed")),
          ("detail", @bridge.value("First")),
        ]),
        @bridge.object([
          ("id", @bridge.value("two")),
          ("status", @bridge.value("accepted")),
          ("detail", @bridge.value("Second")),
        ]),
      ])
      let v_next : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "learningProposalTransition"),
        [
          v_current,
          @bridge.object([
            ("id", @bridge.value("one")),
            ("status", @bridge.value("accepted")),
            ("detail", @bridge.value("First")),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_next, "map", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
        ]),
        @bridge.list([@bridge.value("one"), @bridge.value("two")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "learningProposalCounts"), [v_next]),
        @bridge.object([
          ("proposed", @bridge.value(0)),
          ("accepted", @bridge.value(2)),
          ("rejected", @bridge.value(0)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_current, @bridge.text(@bridge.value(0))),
          "status",
        ),
        @bridge.value("proposed"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Book learning distinguishes persistence, per-item legacy migration, and failed saves",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "learningBookState"), [
            @bridge.object([("status", @bridge.value("accepted"))]),
          ]),
          "action",
        ),
        @bridge.value("Save to book"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "learningBookState"), [
            @bridge.object([("status", @bridge.value("proposed"))]),
          ]),
          "action",
        ),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "learningBookState"), [
            @bridge.object([("status", @bridge.value("rejected"))]),
          ]),
          "action",
        ),
        @bridge.value(""),
      ])
      |> ignore
      let v_local : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "learningBookState"),
        [
          @bridge.object([
            ("status", @bridge.value("accepted")),
            (
              "book_learning",
              @bridge.object([("status", @bridge.value("unsupported"))]),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_local, "label"),
        @bridge.value("Desk only"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_local, "action"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_local, "message"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("not saved to a Book"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      for
        item_1742 in @bridge.entries(
          @bridge.list([@bridge.value("pending"), @bridge.value("failed")]),
        ) {
        let v_status : @bridge.V = item_1742
        let v_state : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "learningBookState"),
          [
            @bridge.object([
              ("status", @bridge.value("accepted")),
              ("book_learning", @bridge.object([("status", v_status)])),
            ]),
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_state, "action"),
          @bridge.value("Retry book save"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_state, "message"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("not yet saved"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "learningBookState"), [
            @bridge.object([
              ("status", @bridge.value("accepted")),
              (
                "book_learning",
                @bridge.object([
                  ("status", @bridge.value("failed")),
                  ("error", @bridge.value("learning_book_content_conflict")),
                ]),
              ),
            ]),
          ]),
          "message",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Nothing was overwritten"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_saved : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "learningBookState"),
        [
          @bridge.object([
            ("status", @bridge.value("accepted")),
            (
              "book_learning",
              @bridge.object([("status", @bridge.value("persisted"))]),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_saved, "action"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_saved, "message"),
        @bridge.value("Saved to this book’s portable learning"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Learning read and save completions stay with the captured workspace and latest request",
    ),
    @bridge.value(() => {
      let v_old_read_a : @bridge.V = @bridge.object([
        ("workspaceId", @bridge.value("A")),
        ("generation", @bridge.value(1)),
      ])
      let v_read_b : @bridge.V = @bridge.object([
        ("workspaceId", @bridge.value("B")),
        ("generation", @bridge.value(2)),
      ])
      let v_latest_read_a : @bridge.V = @bridge.object([
        ("workspaceId", @bridge.value("A")),
        ("generation", @bridge.value(3)),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "learningRequestMatches"), [
          v_old_read_a,
          @bridge.value("B"),
          @bridge.value(2),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "learningRequestMatches"), [
          v_old_read_a,
          @bridge.value("A"),
          @bridge.value(3),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "learningRequestMatches"), [
          v_read_b,
          @bridge.value("A"),
          @bridge.value(3),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "learningRequestMatches"), [
          v_latest_read_a,
          @bridge.value("A"),
          @bridge.value(3),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      let v_save_a : @bridge.V = @bridge.object([
        ("workspaceId", @bridge.value("A")),
        ("generation", @bridge.value(4)),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "learningRequestMatches"), [
          v_latest_read_a,
          @bridge.value("A"),
          @bridge.value(4),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "learningRequestMatches"), [
          v_save_a,
          @bridge.value("A"),
          @bridge.value(4),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "learningRequestMatches"), [
          v_save_a,
          @bridge.value("B"),
          @bridge.value(5),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "learningRequestMatches"), [
          v_save_a,
          @bridge.value("A"),
          @bridge.value(6),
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
      "Task recipe validation reports only missing required decisions",
    ),
    @bridge.value(() => {
      let v_recipe : @bridge.V = @bridge.object([
        (
          "fields",
          @bridge.list([
            @bridge.object([
              ("key", @bridge.value("audience")),
              ("required", @bridge.value(true)),
            ]),
            @bridge.object([
              ("key", @bridge.value("tone")),
              ("required", @bridge.value(false)),
            ]),
            @bridge.object([
              ("key", @bridge.value("period")),
              ("required", @bridge.value(true)),
            ]),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "taskRecipeMissingFields"), [
          v_recipe,
          @bridge.object([
            ("audience", @bridge.value("Board")),
            ("tone", @bridge.value("")),
          ]),
        ]),
        @bridge.list([@bridge.value("period")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "taskRecipeMissingFields"), [
          v_recipe,
          @bridge.object([
            ("audience", @bridge.value("Board")),
            ("period", @bridge.value("Q3")),
          ]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Source subscription transitions are immutable and preserve setup state",
    ),
    @bridge.value(() => {
      let v_pending : @bridge.V = @bridge.object([
        ("id", @bridge.value("source-one")),
        ("status", @bridge.value("needs_setup")),
        ("title", @bridge.value("Reports")),
      ])
      let v_current : @bridge.V = @bridge.list([
        v_pending,
        @bridge.object([
          ("id", @bridge.value("source-two")),
          ("status", @bridge.value("active")),
          ("title", @bridge.value("Feed")),
        ]),
      ])
      let v_next : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "sourceSubscriptionTransition"),
        [
          v_current,
          {
            let object_3939 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_3939, v_pending,
            ])
            |> ignore
            @bridge.put(object_3939, "status", @bridge.value("active"))
            |> ignore
            @bridge.put(
              object_3939,
              "standing_goal_id",
              @bridge.value("goal-one"),
            )
            |> ignore
            object_3939
          },
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_next, "map", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
        ]),
        @bridge.list([@bridge.value("source-one"), @bridge.value("source-two")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "sourceSubscriptionCounts"), [
          v_next,
        ]),
        @bridge.object([
          ("active", @bridge.value(2)),
          ("needs_setup", @bridge.value(0)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_current, @bridge.text(@bridge.value(0))),
          "status",
        ),
        @bridge.value("needs_setup"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Review room projection pins decisions first and deduplicates participants",
    ),
    @bridge.value(() => {
      let v_records : @bridge.V = @bridge.list([
        @bridge.object([
          ("id", @bridge.value("open")),
          ("kind", @bridge.value("thread")),
          ("author", @bridge.value("You")),
          ("assigned_to", @bridge.value("Alex")),
          ("pinned", @bridge.value(false)),
        ]),
        @bridge.object([
          ("id", @bridge.value("reply")),
          ("kind", @bridge.value("reply")),
          ("author", @bridge.value("Agent")),
          ("assigned_to", @bridge.value("")),
        ]),
        @bridge.object([
          ("id", @bridge.value("pinned")),
          ("kind", @bridge.value("thread")),
          ("author", @bridge.value("Alex")),
          ("assigned_to", @bridge.value("Agent")),
          ("pinned", @bridge.value(true)),
        ]),
      ])
      let v_room : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "reviewRoomProjection"),
        [v_records, @bridge.list([@bridge.value("You")])],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_room, "threads"), "map", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
        ]),
        @bridge.list([@bridge.value("pinned"), @bridge.value("open")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_room, "participants"),
        @bridge.list([
          @bridge.value("You"),
          @bridge.value("Alex"),
          @bridge.value("Agent"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_records, "map", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
        ]),
        @bridge.list([
          @bridge.value("open"),
          @bridge.value("reply"),
          @bridge.value("pinned"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("Review packages are bounded, grouped, and HTML escaped"),
    @bridge.value(() => {
      let v_package_data : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "reviewPackageFromState"),
        [
          @bridge.object([
            ("workspace", @bridge.value("Board <Book>")),
            ("selected_document", @bridge.value("documents/brief.docx")),
            (
              "chat",
              @bridge.list([
                @bridge.object([
                  ("role", @bridge.value("tool")),
                  ("content", @bridge.value("hidden")),
                ]),
                @bridge.object([
                  ("role", @bridge.value("user")),
                  ("content", @bridge.value("Check <script>alert(1)</script>")),
                ]),
              ]),
            ),
          ]),
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("decision")),
              ("kind", @bridge.value("thread")),
              ("detail", @bridge.value("Approve")),
              ("pinned", @bridge.value(true)),
            ]),
            @bridge.object([
              ("id", @bridge.value("reply")),
              ("kind", @bridge.value("reply")),
              ("thread_id", @bridge.value("decision")),
              ("author", @bridge.value("Alex")),
              ("detail", @bridge.value("Agreed")),
            ]),
          ]),
          @bridge.list([
            @bridge.object([
              ("label", @bridge.value("Forecast")),
              ("type", @bridge.value("workspace")),
              ("value", @bridge.value("data/forecast.xlsx")),
            ]),
          ]),
          @bridge.value("2026-09-04T15:00:00Z"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_package_data, "contract"),
        @bridge.value("moondesk.review-package.v1"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_package_data, "conversation"), "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_package_data, "discussions"),
                @bridge.text(@bridge.value(0)),
              ),
              "replies",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "author",
        ),
        @bridge.value("Alex"),
      ])
      |> ignore
      let v_html : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "reviewPackageHtml"),
        [v_package_data],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_html, "includes", [
          @bridge.value("moondesk.review-package.v1"),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_html, "includes", [
          @bridge.value("<script>alert(1)</script>"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_html, "includes", [
          @bridge.value("&lt;script&gt;alert(1)&lt;/script&gt;"),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_html, "includes", [@bridge.value("Pinned decisions")]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "chat projection fingerprint is constant-size and changes with streamed tails",
    ),
    @bridge.value(() => {
      let v_first : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "chatProjectionFingerprint"),
        [
          @bridge.object([
            ("task_id", @bridge.value("task-1")),
            ("chat_count", @bridge.value(240)),
            ("chat_revision", @bridge.value("100")),
            ("chat_tail_role", @bridge.value("assistant-stream")),
            (
              "chat_tail_bytes",
              @bridge.value(
                @bridge.number(@bridge.value(1024)) *
                @bridge.number(@bridge.value(1024)),
              ),
            ),
          ]),
        ],
      )
      let v_next : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "chatProjectionFingerprint"),
        [
          @bridge.object([
            ("task_id", @bridge.value("task-1")),
            ("chat_count", @bridge.value(240)),
            ("chat_revision", @bridge.value("101")),
            ("chat_tail_role", @bridge.value("assistant-stream")),
            (
              "chat_tail_bytes",
              @bridge.add(
                @bridge.value(
                  @bridge.number(@bridge.value(1024)) *
                  @bridge.number(@bridge.value(1024)),
                ),
                @bridge.value(64),
              ),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_first, "length"),
            @bridge.value(64),
            "<",
          ),
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
        v_first, v_next,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("Find and Add exposes distinct user-facing providers"),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.list([
            @bridge.value("files"),
            @bridge.value("semantic"),
            @bridge.value("structure"),
            @bridge.value("code"),
            @bridge.value("issues"),
            @bridge.value("work"),
          ]),
          "map",
          [@bridge.get(bindings, "modeLabel")],
        ),
        @bridge.list([
          @bridge.value("Exact"),
          @bridge.value("Meaning"),
          @bridge.value("Structure"),
          @bridge.value("Code"),
          @bridge.value("Issues"),
          @bridge.value("Work"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("Typed document locations have stable human labels"),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "typedLocationLabel"), [
          @bridge.object([
            ("sheet", @bridge.value("Revenue")),
            ("cell_range", @bridge.value("B12:D12")),
          ]),
        ]),
        @bridge.value("Revenue · B12:D12"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "typedLocationLabel"), [
          @bridge.object([("slide", @bridge.value(4))]),
        ]),
        @bridge.value("slide 4"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "typedLocationLabel"), [
          @bridge.object([
            ("page", @bridge.value(2)),
            ("section", @bridge.value("Risks")),
          ]),
        ]),
        @bridge.value("page 2 · Risks"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Office review categorizes content, formula, formatting, and layout",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "changeCategory"), [
          @bridge.object([("text", @bridge.value("A"))]),
          @bridge.object([("text", @bridge.value("B"))]),
        ]),
        @bridge.value("content"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "changeCategory"), [
          @bridge.object([("formula", @bridge.value("=A1"))]),
          @bridge.object([("formula", @bridge.value("=A2"))]),
        ]),
        @bridge.value("formula"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "changeCategory"), [
          @bridge.object([
            ("text", @bridge.value("A")),
            ("bold", @bridge.value(false)),
          ]),
          @bridge.object([
            ("text", @bridge.value("A")),
            ("bold", @bridge.value(true)),
          ]),
        ]),
        @bridge.value("formatting"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "changeCategory"), [
          @bridge.object([("text", @bridge.value("A")), ("x", @bridge.value(1))]),
          @bridge.object([("text", @bridge.value("A")), ("x", @bridge.value(2))]),
        ]),
        @bridge.value("layout"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "officeReviewChanges"), [
          @bridge.object([
            ("kind", @bridge.value("pptx")),
            (
              "before",
              @bridge.object([
                ("text", @bridge.value("A")),
                ("x", @bridge.value(1)),
                ("y", @bridge.value(2)),
                ("width", @bridge.value(3)),
                ("height", @bridge.value(4)),
              ]),
            ),
            (
              "after",
              @bridge.object([
                ("text", @bridge.value("B")),
                ("x", @bridge.value(2)),
                ("y", @bridge.value(2)),
                ("width", @bridge.value(4)),
                ("height", @bridge.value(4)),
              ]),
            ),
          ]),
        ]),
        @bridge.list([
          @bridge.value("Text changed"),
          @bridge.value("Position changed"),
          @bridge.value("Size changed"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("History compare filters semantic change categories"),
    @bridge.value(() => {
      let v_left : @bridge.V = @bridge.object([
        (
          "items",
          @bridge.list([
            @bridge.object([
              ("reference", @bridge.value("A1")),
              ("text", @bridge.value("1")),
              ("formula", @bridge.value("=1")),
            ]),
            @bridge.object([
              ("reference", @bridge.value("A2")),
              ("text", @bridge.value("Draft")),
              ("bold", @bridge.value(false)),
            ]),
          ]),
        ),
      ])
      let v_right : @bridge.V = @bridge.object([
        (
          "items",
          @bridge.list([
            @bridge.object([
              ("reference", @bridge.value("A1")),
              ("text", @bridge.value("2")),
              ("formula", @bridge.value("=2")),
            ]),
            @bridge.object([
              ("reference", @bridge.value("A2")),
              ("text", @bridge.value("Draft")),
              ("bold", @bridge.value(true)),
            ]),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "historyChanges"), [
            v_left,
            v_right,
            @bridge.value("all"),
          ]),
          "length",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "historyChanges"), [
            v_left,
            v_right,
            @bridge.value("formula"),
          ]),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "historyChanges"), [
            v_left,
            v_right,
            @bridge.value("formatting"),
          ]),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "historyChanges"), [
            v_left,
            v_right,
            @bridge.value("content"),
          ]),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Persisted visible text is bounded before it enters local UI archives",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "boundedText"), [
          @bridge.value("  hello   world  "),
        ]),
        @bridge.value("hello world"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "boundedText"), [
          @bridge.value("abcdef"),
          @bridge.value(5),
        ]),
        @bridge.value("abcd…"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("Concurrent follow-up drafts merge by stable turn identity"),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "mergeFollowupQueues"), [
            @bridge.list([
              @bridge.object([
                ("id", @bridge.value("remote")),
                ("text", @bridge.value("remote turn")),
                ("state", @bridge.value("draft")),
              ]),
              @bridge.object([
                ("id", @bridge.value("shared")),
                ("text", @bridge.value("older text")),
                ("state", @bridge.value("draft")),
              ]),
            ]),
            @bridge.list([
              @bridge.object([
                ("id", @bridge.value("shared")),
                ("text", @bridge.value("edited locally")),
                ("state", @bridge.value("draft")),
              ]),
              @bridge.object([
                ("id", @bridge.value("local")),
                ("text", @bridge.value("local turn")),
                ("state", @bridge.value("draft")),
              ]),
            ]),
          ]),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.list([
                @bridge.get(v_item, "id"),
                @bridge.get(v_item, "text"),
              ])
            }),
          ],
        ),
        @bridge.list([
          @bridge.list([@bridge.value("remote"), @bridge.value("remote turn")]),
          @bridge.list([
            @bridge.value("shared"),
            @bridge.value("edited locally"),
          ]),
          @bridge.list([@bridge.value("local"), @bridge.value("local turn")]),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "follow-ups advance only after a real busy-to-idle transition",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldAutoSendFollowup"), [
          @bridge.null_value,
          @bridge.value(false),
          @bridge.value(false),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldAutoSendFollowup"), [
          @bridge.value(false),
          @bridge.value(false),
          @bridge.value(false),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldAutoSendFollowup"), [
          @bridge.value(true),
          @bridge.value(true),
          @bridge.value(false),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldAutoSendFollowup"), [
          @bridge.value(true),
          @bridge.value(false),
          @bridge.value(false),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldAutoSendFollowup"), [
          @bridge.value(true),
          @bridge.value(false),
          @bridge.value(true),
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
      "explicit new conversations cannot be auto-restored over by document history",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldRestoreDocumentThread"), [
          @bridge.value(""),
          @bridge.value(0),
          @bridge.value(false),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldRestoreDocumentThread"), [
          @bridge.value(""),
          @bridge.value(0),
          @bridge.value(true),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldRestoreDocumentThread"), [
          @bridge.value("task-one"),
          @bridge.value(0),
          @bridge.value(false),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldRestoreDocumentThread"), [
          @bridge.value(""),
          @bridge.value(2),
          @bridge.value(false),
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
      "continuation inspection anchors explicitly bypass client route interception",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_view : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("./main/work_continuation_outputs.mbt"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_view,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("a\\(\\s*href=url,\\s*target=Blank,\\s*escape=true,"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_view,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("rel\\(\"noopener noreferrer\"\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_view, "includes", [@bridge.value("on_click=")]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  v_learning_view.val = @bridge.invoke(@bridge.get(bindings, "instantiate"), [
    @bridge.value("./workspace-features-runtime.js"),
    @bridge.global("globalThis"),
  ])
  v__fake_element.val = @bridge.factory(arguments => {
    let instance_10750 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_10750,
      "append",
      @bridge.variadic(
        @bridge.value((v_children : @bridge.V) => {
          @bridge.call(
            @bridge.get(instance_10750, "children"),
            "push",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_children]),
            ]),
          )
          |> ignore
          @bridge.missing
        }),
      ),
    )
    |> ignore
    @bridge.put(
      instance_10750,
      "setAttribute",
      @bridge.value(() => @bridge.missing),
    )
    |> ignore
    @bridge.put(
      instance_10750,
      "addEventListener",
      @bridge.value(() => @bridge.missing),
    )
    |> ignore
    @bridge.invoke(
      @bridge.value((v_tag : @bridge.V) => {
        @bridge.put(instance_10750, "tagName", v_tag) |> ignore
        @bridge.put(instance_10750, "children", @bridge.list([])) |> ignore
        @bridge.put(instance_10750, "textContent", @bridge.value("")) |> ignore
        @bridge.missing
      }),
      arguments,
    )
    |> ignore
    instance_10750
  })
  let v_path : @bridge.V = @bridge.value(
    "memory/beliefs/desk-not-a-real-file.md",
  )
  v_accepted.val = @bridge.object([
    ("id", @bridge.value("lesson")),
    ("kind", @bridge.value("preference")),
    ("detail", @bridge.value("Keep guidance")),
    ("status", @bridge.value("accepted")),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "unsupported SuiteRoot row explains the destination and never displays an unwritten Book path",
    ),
    @bridge.value(() => {
      let v_output : @bridge.V = @bridge.invoke(v_rendered_text.val, [
        {
          let object_11640 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_11640,
            v_accepted.val,
          ])
          |> ignore
          @bridge.put(
            object_11640,
            "book_learning",
            @bridge.object([
              ("status", @bridge.value("unsupported")),
              ("path", v_path),
              ("error", @bridge.value("learning_requires_moonbook")),
            ]),
          )
          |> ignore
          object_11640
        },
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_output,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Desk only"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_output,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Accepted for Desk guidance, but not saved to a Book"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_output,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Select a MoonBook workspace"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_output, "includes", [v_path]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_output, "includes", [@bridge.value("Retry book save")]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "persisted row retains its actual Book path and success label",
    ),
    @bridge.value(() => {
      let v_output : @bridge.V = @bridge.invoke(v_rendered_text.val, [
        {
          let object_12124 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_12124,
            v_accepted.val,
          ])
          |> ignore
          @bridge.put(
            object_12124,
            "book_learning",
            @bridge.object([
              ("status", @bridge.value("persisted")),
              ("path", v_path),
            ]),
          )
          |> ignore
          object_12124
        },
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_output,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Saved to book"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_output, "includes", [v_path]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "failed Book row preserves explicit retry and failure wording",
    ),
    @bridge.value(() => {
      let v_output : @bridge.V = @bridge.invoke(v_rendered_text.val, [
        {
          let object_12382 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_12382,
            v_accepted.val,
          ])
          |> ignore
          @bridge.put(
            object_12382,
            "book_learning",
            @bridge.object([
              ("status", @bridge.value("failed")),
              ("path", v_path),
              ("error", @bridge.value("learning_book_write_failed")),
            ]),
          )
          |> ignore
          object_12382
        },
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_output,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Retry book save"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_output,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("not yet saved to the book"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_output, "includes", [v_path]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("historical Desk-only row retains per-item Save to book"),
    @bridge.value(() => {
      let v_output : @bridge.V = @bridge.invoke(v_rendered_text.val, [
        v_accepted.val,
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_output,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Desk only"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_output,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Save to book"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_output,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Save this lesson to the book to make it portable"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  v__runtime_element.val = @bridge.factory(
    arguments => {
      let instance_13040 = @bridge.inherit_instance(
        v__fake_element.val,
        @bridge.invoke(
          @bridge.value((v_tag : @bridge.V) => @bridge.list([v_tag])),
          arguments,
        ),
      )
      @bridge.put(
        instance_13040,
        "setAttribute",
        @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
          @bridge.put(
            @bridge.get(instance_13040, "attributes"),
            @bridge.text(v_key),
            v_value,
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_13040,
        "addEventListener",
        @bridge.value((v_name : @bridge.V, v_callback : @bridge.V) => {
          @bridge.call(@bridge.get(instance_13040, "listeners"), "set", [
            v_name,
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.alternative(
                    @bridge.call(
                      @bridge.get(instance_13040, "listeners"),
                      "get",
                      [v_name],
                    ),
                    () => @bridge.list([]),
                  ),
                ]),
                @bridge.list([v_callback]),
              ]),
            ),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        instance_13040,
        "replaceChildren",
        @bridge.variadic(
          @bridge.value((v_children : @bridge.V) => {
            @bridge.put(instance_13040, "children", v_children) |> ignore
            @bridge.missing
          }),
        ),
      )
      |> ignore
      @bridge.put(
        instance_13040,
        "querySelector",
        @bridge.value(() => { return @bridge.null_value }),
      )
      |> ignore
      @bridge.put(
        instance_13040,
        "querySelectorAll",
        @bridge.value(() => { return @bridge.list([]) }),
      )
      |> ignore
      @bridge.put(
        instance_13040,
        "fire",
        @bridge.value((v_name : @bridge.V, arg_1 : @bridge.V) => {
          let v_detail : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.object([])
          })
          for
            item_13653 in @bridge.entries(
              @bridge.alternative(
                @bridge.call(@bridge.get(instance_13040, "listeners"), "get", [
                  v_name,
                ]),
                () => @bridge.list([]),
              ),
            ) {
            let v_callback : @bridge.V = item_13653
            @bridge.invoke(v_callback, [
              {
                let object_13725 = @bridge.object([])
                @bridge.put(
                  object_13725,
                  "preventDefault",
                  @bridge.value(() => @bridge.missing),
                )
                |> ignore
                @bridge.put(
                  object_13725,
                  "stopPropagation",
                  @bridge.value(() => @bridge.missing),
                )
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_13725, v_detail,
                ])
                |> ignore
                object_13725
              },
            ])
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.invoke(
        @bridge.value((_v_tag : @bridge.V) => {
          @bridge.put(instance_13040, "dataset", @bridge.object([])) |> ignore
          @bridge.put(instance_13040, "style", @bridge.object([])) |> ignore
          @bridge.put(instance_13040, "attributes", @bridge.object([]))
          |> ignore
          @bridge.put(
            instance_13040,
            "listeners",
            @bridge.construct(@bridge.global("Map"), []),
          )
          |> ignore
          @bridge.put(
            instance_13040,
            "classList",
            @bridge.object([
              (
                "contains",
                @bridge.value((v_name : @bridge.V) => {
                  @bridge.call(
                    @bridge.call(
                      @bridge.alternative(
                        @bridge.get(instance_13040, "className"),
                        () => @bridge.value(""),
                      ),
                      "split",
                      [@bridge.value(" ")],
                    ),
                    "includes",
                    [v_name],
                  )
                }),
              ),
            ]),
          )
          |> ignore
          @bridge.missing
        }),
        arguments,
      )
      |> ignore
      instance_13040
    },
    base=v__fake_element.val,
  )
  v_settle_learning.val = @bridge.value(() => {
    @bridge.promise(() => {
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(@bridge.compare(v_i, @bridge.value(12), "<")),
              ) {
          @bridge.resolve(
            @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
          )
          |> ignore
          ({
            v_i = @bridge.add(v_i, @bridge.value(1))
            v_i
          })
          |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_all_nodes.val = @bridge.value((v_root : @bridge.V) => {
    @bridge.list(
      @bridge.spread([
        @bridge.list([v_root]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(@bridge.get(v_root, "children"), "flatMap", [
            v_all_nodes.val,
          ]),
        ]),
      ]),
    )
  })
  let v_runtime_text : @bridge.V = @bridge.value((v_root : @bridge.V) => {
    @bridge.call(
      @bridge.call(@bridge.invoke(v_all_nodes.val, [v_root]), "map", [
        @bridge.value((v_node : @bridge.V) => @bridge.get(v_node, "textContent")),
      ]),
      "join",
      [@bridge.value("\n")],
    )
  })
  v_canonical_binding.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_suffix : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.value("A"))
    let v_generation : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(1)
    })
    @bridge.object([
      ("active", @bridge.value(true)),
      ("phase", @bridge.value("ready")),
      ("generation", v_generation),
      (
        "binding_key",
        @bridge.value(
          "canonical-" +
          @bridge.text(v_suffix) +
          "-" +
          @bridge.text(v_generation) +
          "",
        ),
      ),
      ("workspace_id", @bridge.value("book-" + @bridge.text(v_suffix) + "")),
      ("book_root", @bridge.value("/books/" + @bridge.text(v_suffix) + "")),
      ("session_id", @bridge.value("session-" + @bridge.text(v_suffix) + "")),
      (
        "original_command_id",
        @bridge.value("command-" + @bridge.text(v_suffix) + ""),
      ),
      ("task_id", @bridge.value("task-" + @bridge.text(v_suffix) + "")),
      ("run_id", @bridge.value("run-" + @bridge.text(v_suffix) + "")),
      (
        "target_query",
        @bridge.call(
          @bridge.construct(@bridge.global("URLSearchParams"), [
            @bridge.object([
              (
                "work_task",
                @bridge.value("task-" + @bridge.text(v_suffix) + ""),
              ),
              ("work_run", @bridge.value("run-" + @bridge.text(v_suffix) + "")),
              (
                "session",
                @bridge.value("session-" + @bridge.text(v_suffix) + ""),
              ),
              (
                "command",
                @bridge.value("command-" + @bridge.text(v_suffix) + ""),
              ),
              (
                "book_root",
                @bridge.value("/books/" + @bridge.text(v_suffix) + ""),
              ),
              ("return_to", @bridge.value("/project?task=one")),
            ]),
          ]),
          "toString",
          [],
        ),
      ),
      (
        "output_hint",
        @bridge.object([
          ("command_id", @bridge.value("")),
          ("path", @bridge.value("")),
          ("evidence_id", @bridge.value("")),
        ]),
      ),
    ])
  })
  v_canonical_source.val = @bridge.object([
    ("command_id", @bridge.value("command-A")),
    ("turn_id", @bridge.value("turn-1")),
    ("item_id", @bridge.value("item-1")),
    ("client_turn_id", @bridge.value("client-1")),
    ("content", @bridge.value("The saved answer\nwith original formatting.")),
    ("conversation_revision", @bridge.value(7)),
    ("continuation_id", @bridge.value("")),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "captured Teach uses canonical destination and real learning-only form without touching ordinary draft",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            let v_ordinary_draft : @bridge.V = @bridge.object([
              ("kind", @bridge.value("preference")),
              ("detail", @bridge.value("ordinary draft")),
              ("source", @bridge.value("")),
            ])
            @bridge.put(
              @bridge.get(v_h, "ordinaryForTest"),
              "learning_draft",
              v_ordinary_draft,
            )
            |> ignore
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_h, "requests"),
                  @bridge.text(@bridge.value(0)),
                ),
                "url",
              ),
              @bridge.value("/api/learning-proposals?workspace_id=book-A"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Learning destination: book-A · \\/books\\/A"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("full-page reload.*discards unsaved drafts"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Refresh exact work.*discards unsaved drafts"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("starting a follow-up.*discards unsaved drafts"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.checked_invoke(v_all_nodes.val, [
                  @bridge.get(v_h, "root"),
                ]),
                "some",
                [
                  @bridge.value((v_node : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_node, "attributes"), "role"),
                        @bridge.value("tablist"),
                      ),
                    )
                  }),
                ],
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.checked_invoke(v_runtime_text, [
                  @bridge.get(v_h, "root"),
                ]),
                "includes",
                [@bridge.value("Document tools")],
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_empty_journal.val, [v_h]))
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("Keep the exact guidance"),
              @bridge.value("procedure"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              "fire",
              [@bridge.value("submit")],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_h, "requests"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "body",
                ),
                "workspace_id",
              ),
              @bridge.value("book-A"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_h, "requests"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "body",
                ),
                "action",
              ),
              @bridge.value("propose"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_h, "requests"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "body",
                ),
                "kind",
              ),
              @bridge.value("procedure"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_h, "requests"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "body",
                ),
                "detail",
              ),
              @bridge.value("Keep the exact guidance"),
            ])
            |> ignore
            for
              item_20675 in @bridge.entries(
                @bridge.list([
                  @bridge.value("book-A"),
                  @bridge.value("/books/A"),
                  @bridge.value("session-A"),
                  @bridge.value("command-A"),
                  @bridge.value("turn-1"),
                  @bridge.value("item-1"),
                  @bridge.value("client-1"),
                ]),
              ) {
              let v_value : @bridge.V = item_20675
              @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_h, "requests"),
                        @bridge.text(@bridge.value(1)),
                      ),
                      "body",
                    ),
                    "source",
                  ),
                  "includes",
                  [v_value],
                ),
              ])
              |> ignore
            }
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_h, "requests"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "body",
                ),
                "source",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Conversation revision: 7"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_h, "requests"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "body",
                ),
                "source",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("The saved answer\\nwith original formatting\\."),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "ordinaryForTest"), "learning_draft"),
              v_ordinary_draft,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(v_h, "storageWrites"),
              @bridge.list([]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.checked_invoke(v_all_nodes.val, [
                  @bridge.get(v_h, "root"),
                ]),
                "some",
                [
                  @bridge.value((v_node : @bridge.V) => {
                    @bridge.call(
                      @bridge.call(@bridge.global("Object"), "values", [
                        @bridge.get(v_node, "attributes"),
                      ]),
                      "some",
                      [
                        @bridge.value((v_value : @bridge.V) => {
                          @bridge.call(
                            @bridge.invoke(@bridge.global("String"), [v_value]),
                            "includes",
                            [@bridge.value("The saved answer")],
                          )
                        }),
                      ],
                    )
                  }),
                ],
              ),
              @bridge.value(false),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "typed captured drafts survive renderer updates, Close, Escape, and source switches; Cancel clears only current source",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_empty_journal.val, [v_h]))
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("Typed before repaint"),
              @bridge.value("capability"),
            ])
            |> ignore
            @bridge.checked_call(v_h, "renderForTest", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value("Typed before repaint"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("select")]),
                "value",
              ),
              @bridge.value("capability"),
            ])
            |> ignore
            @bridge.checked_call(v_h, "click", [@bridge.value("×")]) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value("Typed before repaint"),
            ])
            |> ignore
            @bridge.checked_call(v_h, "escape", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value("Typed before repaint"),
            ])
            |> ignore
            @bridge.checked_call(v_h, "teach", [
              @bridge.checked_invoke(v_canonical_binding.val, []),
              {
                let object_22022 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_22022,
                  v_canonical_source.val,
                ])
                |> ignore
                @bridge.put(object_22022, "item_id", @bridge.value("item-2"))
                |> ignore
                @bridge.put(
                  object_22022,
                  "content",
                  @bridge.value("Different saved answer"),
                )
                |> ignore
                object_22022
              },
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(v_h, "edit", [@bridge.value("Second lesson")])
            |> ignore
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value("Typed before repaint"),
            ])
            |> ignore
            @bridge.checked_call(v_h, "click", [@bridge.value("Cancel")])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(v_h, "teach", [
              @bridge.checked_invoke(v_canonical_binding.val, []),
              {
                let object_22415 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_22415,
                  v_canonical_source.val,
                ])
                |> ignore
                @bridge.put(object_22415, "item_id", @bridge.value("item-2"))
                |> ignore
                @bridge.put(
                  object_22415,
                  "content",
                  @bridge.value("Different saved answer"),
                )
                |> ignore
                object_22415
              },
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value("Second lesson"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(1),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "captured saves are single-flight and an uncertain save only reconciles by explicit Reload",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.checked_call(v_h, "emitForTest", [
              @bridge.value("captured-learning-reload"),
              @bridge.value("canonical-A-1"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_empty_journal.val, [v_h]))
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("A lesson that may already be saved"),
            ])
            |> ignore
            let v_form : @bridge.V = @bridge.checked_call(v_h, "find", [
              @bridge.value("form"),
            ])
            @bridge.checked_call(v_form, "fire", [@bridge.value("submit")])
            |> ignore
            let v_submitted : @bridge.V = @bridge.get(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "body",
            )
            @bridge.checked_call(v_form, "fire", [@bridge.value("submit")])
            |> ignore
            @bridge.checked_call(v_h, "emitForTest", [
              @bridge.value("captured-learning-reload"),
              @bridge.value("canonical-A-1"),
            ])
            |> ignore
            @bridge.checked_call(v_h, "teach", [
              @bridge.checked_invoke(v_canonical_binding.val, []),
              {
                let object_23185 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_23185,
                  v_canonical_source.val,
                ])
                |> ignore
                @bridge.put(object_23185, "item_id", @bridge.value("other"))
                |> ignore
                @bridge.put(object_23185, "content", @bridge.value("Other"))
                |> ignore
                object_23185
              },
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "fail",
              [],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.get(v_submitted, "detail"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("nothing is automatically resubmitted"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_form, "fire", [@bridge.value("submit")])
            |> ignore
            @bridge.checked_call(v_h, "renderForTest", []) |> ignore
            @bridge.checked_call(v_h, "escape", []) |> ignore
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [
                  @bridge.value("button"),
                  @bridge.value("Save for review"),
                ]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(v_h, "click", [@bridge.value("Reload")])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(3),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(2)),
              ),
              "succeed",
              [
                @bridge.object([
                  ("workspace_id", @bridge.value("book-A")),
                  (
                    "proposals",
                    @bridge.list([
                      {
                        let object_23783 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_23783, v_submitted,
                        ])
                        |> ignore
                        @bridge.put(
                          object_23783,
                          "id",
                          @bridge.value("saved-on-server"),
                        )
                        |> ignore
                        @bridge.put(
                          object_23783,
                          "status",
                          @bridge.value("proposed"),
                        )
                        |> ignore
                        object_23783
                      },
                    ]),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("previously submitted proposal is saved"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(@bridge.get(v_h, "requests"), "filter", [
                  @bridge.value((v_request : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_request, "options"), "method"),
                        @bridge.value("POST"),
                      ),
                    )
                  }),
                ]),
                "length",
              ),
              @bridge.value(1),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "captured request callbacks and old DOM submits fail closed on generation, navigation, output, or exit changes",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_24254 in @bridge.entries(
            @bridge.list([
              @bridge.value("generation"),
              @bridge.value("navigation"),
              @bridge.value("output"),
              @bridge.value("exit"),
            ]),
          ) {
          let v_change : @bridge.V = item_24254
          let v_h : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_captured_harness.val, []),
          )
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_empty_journal.val, [v_h]))
            |> ignore
            @bridge.checked_call(v_h, "edit", [@bridge.value("A bound lesson")])
            |> ignore
            let v_form : @bridge.V = @bridge.checked_call(v_h, "find", [
              @bridge.value("form"),
            ])
            @bridge.checked_call(v_form, "fire", [@bridge.value("submit")])
            |> ignore
            let v_saved : @bridge.V = {
              let object_24528 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_24528,
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_h, "requests"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "body",
                ),
              ])
              |> ignore
              @bridge.put(object_24528, "id", @bridge.value("stale-save"))
              |> ignore
              @bridge.put(object_24528, "status", @bridge.value("proposed"))
              |> ignore
              object_24528
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_change, @bridge.value("generation")),
                ),
              ) {
              @bridge.checked_call(v_h, "project", [
                @bridge.checked_invoke(v_canonical_binding.val, [
                  @bridge.value("A"),
                  @bridge.value(2),
                ]),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_change, @bridge.value("navigation")),
                ),
              ) {
              @bridge.put(
                @bridge.get(@bridge.global("globalThis"), "location"),
                "search",
                @bridge.checked_call(
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "location"),
                    "search",
                  ),
                  "replace",
                  [
                    @bridge.value("work_run=run-A"),
                    @bridge.value("work_run=newer-run"),
                  ],
                ),
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_change, @bridge.value("output"))),
              ) {
              @bridge.put(
                @bridge.get(@bridge.global("globalThis"), "location"),
                "search",
                @bridge.add(
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "location"),
                    "search",
                  ),
                  @bridge.value("&work_output_command=other-command"),
                ),
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_change, @bridge.value("exit"))),
              ) {
              @bridge.checked_call(v_h, "project", [
                @bridge.object([
                  ("active", @bridge.value(false)),
                  ("phase", @bridge.value("inactive")),
                  ("generation", @bridge.value(2)),
                ]),
              ])
              |> ignore
            }
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "succeed",
              [v_saved],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(v_form, "fire", [@bridge.value("submit")])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(2),
              v_change,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_call(v_h, "capturedForTest", []),
                  "learning_proposals",
                ),
                "length",
              ),
              @bridge.value(0),
              v_change,
            ])
            |> ignore
            @bridge.checked_call(v_h, "renderForTest", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "capturedForTest", []),
              @bridge.null_value,
              v_change,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
              v_change,
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "stale reads cannot overwrite a new captured workspace and back/forward cannot restore an old draft",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", []) |> ignore
            let v_next : @bridge.V = @bridge.checked_invoke(
              v_canonical_binding.val,
              [@bridge.value("B"), @bridge.value(2)],
            )
            @bridge.checked_call(v_h, "project", [v_next]) |> ignore
            @bridge.checked_call(v_h, "navigate", [v_next]) |> ignore
            @bridge.checked_call(v_h, "review", [v_next]) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_h, "requests"),
                  @bridge.text(@bridge.value(1)),
                ),
                "url",
              ),
              @bridge.value("/api/learning-proposals?workspace_id=book-B"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "succeed",
              [
                @bridge.object([
                  ("workspace_id", @bridge.value("book-A")),
                  (
                    "proposals",
                    @bridge.list([
                      @bridge.object([
                        ("workspace_id", @bridge.value("book-A")),
                        ("id", @bridge.value("late")),
                        ("status", @bridge.value("proposed")),
                      ]),
                    ]),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_empty_journal.val, [
                v_h,
                @bridge.value(1),
                @bridge.value("book-B"),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.checked_call(v_h, "capturedForTest", []),
                "learning_proposals",
              ),
              @bridge.list([]),
            ])
            |> ignore
            @bridge.checked_call(v_h, "project", [
              @bridge.checked_invoke(v_canonical_binding.val, []),
            ])
            |> ignore
            @bridge.checked_call(v_h, "navigate", [
              @bridge.checked_invoke(v_canonical_binding.val, []),
            ])
            |> ignore
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_empty_journal.val, [
                v_h,
                @bridge.value(2),
              ]),
            )
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("Do not revive after departure"),
            ])
            |> ignore
            @bridge.put(
              @bridge.get(@bridge.global("globalThis"), "location"),
              "search",
              @bridge.value(""),
            )
            |> ignore
            @bridge.checked_call(v_h, "popstate", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "capturedForTest", []),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(v_h, "navigate", [
              @bridge.checked_invoke(v_canonical_binding.val, []),
            ])
            |> ignore
            @bridge.checked_call(v_h, "popstate", []) |> ignore
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value(""),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "captured signals reject stale or tampered bindings and invalid sources before requests",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt(() => {
            for
              item_26524 in @bridge.entries(
                @bridge.list([
                  @bridge.object([("workspace_id", @bridge.value("other"))]),
                  @bridge.object([("generation", @bridge.value(9))]),
                  @bridge.object([("binding_key", @bridge.value("old"))]),
                  @bridge.object([("book_root", @bridge.value("/other"))]),
                  @bridge.object([("session_id", @bridge.value("other"))]),
                  @bridge.object([
                    ("original_command_id", @bridge.value("other")),
                  ]),
                  @bridge.object([
                    (
                      "output_hint",
                      @bridge.object([("command_id", @bridge.value("other"))]),
                    ),
                  ]),
                ]),
              ) {
              let v_changed : @bridge.V = item_26524
              @bridge.call(v_h, "teach", [
                {
                  let object_26777 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_26777,
                    @bridge.invoke(v_canonical_binding.val, []),
                  ])
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_26777, v_changed,
                  ])
                  |> ignore
                  object_26777
                },
              ])
              |> ignore
            }
            for
              item_26820 in @bridge.entries(
                @bridge.list([
                  @bridge.object([("turn_id", @bridge.value(""))]),
                  @bridge.object([("command_id", @bridge.value(""))]),
                  @bridge.object([("content", @bridge.value("   "))]),
                  @bridge.object([("content", @bridge.null_value)]),
                ]),
              ) {
              let v_changed : @bridge.V = item_26820
              @bridge.call(v_h, "teach", [
                @bridge.invoke(v_canonical_binding.val, []),
                {
                  let object_26956 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_26956,
                    v_canonical_source.val,
                  ])
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_26956, v_changed,
                  ])
                  |> ignore
                  object_26956
                },
              ])
              |> ignore
            }
            @bridge.call(v_h, "signal", [
              @bridge.value("teach-captured-work"),
              @bridge.object([
                ("binding", @bridge.invoke(v_canonical_binding.val, [])),
                ("source", @bridge.null_value),
              ]),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "captured provenance keeps full identity and visibly truncates only the answer excerpt",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", [
              @bridge.checked_invoke(v_canonical_binding.val, []),
              {
                let object_27378 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_27378,
                  v_canonical_source.val,
                ])
                |> ignore
                @bridge.put(object_27378, "item_id", @bridge.value(""))
                |> ignore
                @bridge.put(
                  object_27378,
                  "command_id",
                  @bridge.value("follow-up-9"),
                )
                |> ignore
                @bridge.put(
                  object_27378,
                  "continuation_id",
                  @bridge.value("continuation-9"),
                )
                |> ignore
                @bridge.put(
                  object_27378,
                  "content",
                  @bridge.checked_call(@bridge.value("🌙"), "repeat", [
                    @bridge.value(9000),
                  ]),
                )
                |> ignore
                object_27378
              },
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_empty_journal.val, [v_h]))
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("Long answer lesson"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              "fire",
              [@bridge.value("submit")],
            )
            |> ignore
            let v_provenance : @bridge.V = @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_h, "requests"),
                  @bridge.text(@bridge.value(1)),
                ),
                "body",
              ),
              "source",
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_provenance, "length"),
                  @bridge.value(8000),
                  "<=",
                ),
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              v_provenance,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Source command: \"follow-up-9\""),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              v_provenance,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Continuation: \"continuation-9\""),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              v_provenance,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value(
                  "Answer excerpt truncated; source identity retained",
                ),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("[\\uD800-\\uDBFF]\\n\\[Answer excerpt"),
                  @bridge.value(""),
                ]),
                "test",
                [v_provenance],
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_h, "requests"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "body",
                ),
                "workspace_id",
              ),
              @bridge.value("book-A"),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "persisted captured proposals reopen with existing book states and decisions use captured workspace",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "review", []) |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "succeed",
              [
                @bridge.object([
                  ("workspace_id", @bridge.value("book-A")),
                  (
                    "proposals",
                    @bridge.list([
                      {
                        let object_28315 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_28315,
                          v_accepted.val,
                        ])
                        |> ignore
                        @bridge.put(
                          object_28315,
                          "workspace_id",
                          @bridge.value("book-A"),
                        )
                        |> ignore
                        @bridge.put(
                          object_28315,
                          "id",
                          @bridge.value("persisted"),
                        )
                        |> ignore
                        @bridge.put(
                          object_28315,
                          "book_learning",
                          @bridge.object([
                            ("status", @bridge.value("persisted")),
                            ("path", @bridge.value("memory/saved.md")),
                          ]),
                        )
                        |> ignore
                        object_28315
                      },
                      {
                        let object_28444 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_28444,
                          v_accepted.val,
                        ])
                        |> ignore
                        @bridge.put(
                          object_28444,
                          "workspace_id",
                          @bridge.value("book-A"),
                        )
                        |> ignore
                        @bridge.put(
                          object_28444,
                          "id",
                          @bridge.value("unsupported"),
                        )
                        |> ignore
                        @bridge.put(
                          object_28444,
                          "book_learning",
                          @bridge.object([
                            ("status", @bridge.value("unsupported")),
                            ("path", @bridge.value("must-not-show.md")),
                          ]),
                        )
                        |> ignore
                        object_28444
                      },
                      {
                        let object_28578 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_28578,
                          v_accepted.val,
                        ])
                        |> ignore
                        @bridge.put(
                          object_28578,
                          "workspace_id",
                          @bridge.value("book-A"),
                        )
                        |> ignore
                        @bridge.put(object_28578, "id", @bridge.value("failed"))
                        |> ignore
                        @bridge.put(
                          object_28578,
                          "book_learning",
                          @bridge.object([("status", @bridge.value("failed"))]),
                        )
                        |> ignore
                        object_28578
                      },
                      {
                        let object_28676 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_28676,
                          v_accepted.val,
                        ])
                        |> ignore
                        @bridge.put(
                          object_28676,
                          "workspace_id",
                          @bridge.value("book-A"),
                        )
                        |> ignore
                        @bridge.put(object_28676, "id", @bridge.value("legacy"))
                        |> ignore
                        object_28676
                      },
                      {
                        let object_28737 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_28737,
                          v_accepted.val,
                        ])
                        |> ignore
                        @bridge.put(
                          object_28737,
                          "workspace_id",
                          @bridge.value("book-A"),
                        )
                        |> ignore
                        @bridge.put(
                          object_28737,
                          "id",
                          @bridge.value("pending"),
                        )
                        |> ignore
                        @bridge.put(
                          object_28737,
                          "status",
                          @bridge.value("proposed"),
                        )
                        |> ignore
                        object_28737
                      },
                    ]),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            let v_text : @bridge.V = @bridge.checked_invoke(v_runtime_text, [
              @bridge.get(v_h, "root"),
            ])
            for
              item_28890 in @bridge.entries(
                @bridge.list([
                  @bridge.value("Saved to book"),
                  @bridge.value("Desk only"),
                  @bridge.value("Book save incomplete"),
                  @bridge.value("Retry book save"),
                  @bridge.value("Save to book"),
                  @bridge.value("Accept learning"),
                ]),
              ) {
              let v_label : @bridge.V = item_28890
              @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
                @bridge.checked_call(v_text, "includes", [v_label]),
                v_label,
              ])
              |> ignore
            }
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_text, "includes", [
                @bridge.value("must-not-show.md"),
              ]),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(v_h, "click", [
              @bridge.value("Accept learning"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_h, "requests"),
                  @bridge.text(@bridge.value(1)),
                ),
                "body",
              ),
              @bridge.object([
                ("action", @bridge.value("accept")),
                ("id", @bridge.value("pending")),
                ("workspace_id", @bridge.value("book-A")),
              ]),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "succeed",
              [
                {
                  let object_29321 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_29321,
                    v_accepted.val,
                  ])
                  |> ignore
                  @bridge.put(
                    object_29321,
                    "workspace_id",
                    @bridge.value("book-A"),
                  )
                  |> ignore
                  @bridge.put(object_29321, "id", @bridge.value("pending"))
                  |> ignore
                  @bridge.put(
                    object_29321,
                    "book_learning",
                    @bridge.object([
                      ("status", @bridge.value("persisted")),
                      ("path", @bridge.value("memory/new.md")),
                    ]),
                  )
                  |> ignore
                  object_29321
                },
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(v_h, "click", [@bridge.value("×")]) |> ignore
            @bridge.checked_call(v_h, "review", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("memory\\/new.md"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_h, "click", [
              @bridge.value("Retry book save"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_h, "requests"),
                  @bridge.text(@bridge.value(2)),
                ),
                "body",
              ),
              @bridge.object([
                ("action", @bridge.value("persist")),
                ("id", @bridge.value("failed")),
                ("workspace_id", @bridge.value("book-A")),
              ]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "fresh runtime intentionally drops ephemeral drafts while Review reloads saved proposals",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_empty_journal.val, [v_h]))
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("Unsaved before full page reload"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(v_h, "storageWrites"),
              @bridge.list([]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        ({
          v_h = @bridge.resolve(
            @bridge.checked_invoke(v_captured_harness.val, []),
          )
          v_h
        })
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "review", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "succeed",
              [
                @bridge.object([
                  ("workspace_id", @bridge.value("book-A")),
                  (
                    "proposals",
                    @bridge.list([
                      {
                        let object_30224 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_30224,
                          v_accepted.val,
                        ])
                        |> ignore
                        @bridge.put(
                          object_30224,
                          "workspace_id",
                          @bridge.value("book-A"),
                        )
                        |> ignore
                        @bridge.put(
                          object_30224,
                          "book_learning",
                          @bridge.object([
                            ("status", @bridge.value("persisted")),
                            ("path", @bridge.value("memory/durable.md")),
                          ]),
                        )
                        |> ignore
                        object_30224
                      },
                    ]),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Saved to book"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("memory\\/durable.md"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.checked_invoke(v_runtime_text, [
                  @bridge.get(v_h, "root"),
                ]),
                "includes",
                [@bridge.value("Unsaved before full page reload")],
              ),
              @bridge.value(false),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "portable next-step guidance appears only after an accepted lesson is saved in the captured Book",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_30716 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("proposed"),
                @bridge.value("persisted"),
                @bridge.value(false),
              ]),
              @bridge.list([
                @bridge.value("rejected"),
                @bridge.value("persisted"),
                @bridge.value(false),
              ]),
              @bridge.list([
                @bridge.value("accepted"),
                @bridge.value("unsupported"),
                @bridge.value(false),
              ]),
              @bridge.list([
                @bridge.value("accepted"),
                @bridge.value("failed"),
                @bridge.value(false),
              ]),
              @bridge.list([
                @bridge.value("accepted"),
                @bridge.missing,
                @bridge.value(false),
              ]),
              @bridge.list([
                @bridge.value("accepted"),
                @bridge.value("persisted"),
                @bridge.value(true),
              ]),
            ]),
          ) {
          let group_30727 : @bridge.V = item_30716
          let v_status : @bridge.V = @bridge.get(group_30727, "0")
          let v_persistence : @bridge.V = @bridge.get(group_30727, "1")
          let v_shown : @bridge.V = @bridge.get(group_30727, "2")
          let v_h : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_captured_harness.val, []),
          )
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "review", []) |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "succeed",
              [
                @bridge.object([
                  ("workspace_id", @bridge.value("book-A")),
                  (
                    "proposals",
                    @bridge.list([
                      {
                        let object_31111 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_31111,
                          v_accepted.val,
                        ])
                        |> ignore
                        @bridge.put(
                          object_31111,
                          "workspace_id",
                          @bridge.value("book-A"),
                        )
                        |> ignore
                        @bridge.put(object_31111, "status", v_status) |> ignore
                        @bridge.put(
                          object_31111,
                          "book_learning",
                          if @bridge.truth(v_persistence) {
                            @bridge.object([
                              ("status", v_persistence),
                              ("path", @bridge.value("memory/saved.md")),
                            ])
                          } else {
                            @bridge.missing
                          },
                        )
                        |> ignore
                        object_31111
                      },
                    ]),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            let v_copy : @bridge.V = @bridge.checked_invoke(v_runtime_text, [
              @bridge.get(v_h, "root"),
            ])
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_copy, "includes", [
                @bridge.value("Optional next step:"),
              ]),
              v_shown,
            ])
            |> ignore
            if @bridge.truth(v_shown) {
              @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
                v_copy,
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value(
                    "close Learning Review, then choose Exit inspection",
                  ),
                  @bridge.value(""),
                ]),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
                v_copy,
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value(
                    "Keep this same Book selected \\(book-A · \\/books\\/A\\)",
                  ),
                  @bridge.value(""),
                ]),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
                v_copy,
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("Publish → Experienced Book package"),
                  @bridge.value(""),
                ]),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
                v_copy,
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value(
                    "Nothing is packaged or transferred to Town automatically",
                  ),
                  @bridge.value(""),
                ]),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.checked_call(
                  @bridge.checked_invoke(v_all_nodes.val, [
                    @bridge.get(v_h, "root"),
                  ]),
                  "some",
                  [
                    @bridge.value((v_node : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.call(
                          @bridge.list([
                            @bridge.value("button"),
                            @bridge.value("a"),
                            @bridge.value("form"),
                          ]),
                          "includes",
                          [@bridge.get(v_node, "tagName")],
                        ),
                        () => {
                          @bridge.call(
                            @bridge.construct(@bridge.global("RegExp"), [
                              @bridge.value("Publish|package|Town"),
                              @bridge.value(""),
                            ]),
                            "test",
                            [@bridge.get(v_node, "textContent")],
                          )
                        },
                      )
                    }),
                  ],
                ),
                @bridge.value(false),
              ])
              |> ignore
              @bridge.checked_call(v_h, "click", [@bridge.value("×")])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(@bridge.get(v_h, "requests"), "length"),
                @bridge.value(1),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.checked_call(v_h, "find", [@bridge.value("aside")]),
                @bridge.missing,
              ])
              |> ignore
            }
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(v_h, "storageWrites"),
              @bridge.list([]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "an uncertain save stays locked through failed Reload and retries only after an explicit reconciled submit",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_empty_journal.val, [v_h]))
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("Retain this after uncertain save"),
              @bridge.value("preference"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              "fire",
              [@bridge.value("submit")],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "fail",
              [],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(v_h, "click", [@bridge.value("Reload")])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(2)),
              ),
              "fail",
              [],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Save is still unconfirmed"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [
                  @bridge.value("button"),
                  @bridge.value("Save for review"),
                ]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              "fire",
              [@bridge.value("submit")],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(3),
            ])
            |> ignore
            @bridge.checked_call(v_h, "click", [@bridge.value("Reload")])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_empty_journal.val, [
                v_h,
                @bridge.value(3),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value("Retain this after uncertain save"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("select")]),
                "value",
              ),
              @bridge.value("preference"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [
                  @bridge.value("button"),
                  @bridge.value("Save for review"),
                ]),
                "disabled",
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(4),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              "fire",
              [@bridge.value("submit")],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(5),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_h, "requests"),
                  @bridge.text(@bridge.value(4)),
                ),
                "body",
              ),
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_h, "requests"),
                  @bridge.text(@bridge.value(1)),
                ),
                "body",
              ),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "closing during a captured save preserves its binding and successful completion without reopening the panel",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_empty_journal.val, [v_h]))
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("Saved after Close"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              "fire",
              [@bridge.value("submit")],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [
                  @bridge.value("button"),
                  @bridge.value("Cancel"),
                ]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(v_h, "click", [@bridge.value("×")]) |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "succeed",
              [
                {
                  let object_33624 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_33624,
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_h, "requests"),
                        @bridge.text(@bridge.value(1)),
                      ),
                      "body",
                    ),
                  ])
                  |> ignore
                  @bridge.put(
                    object_33624,
                    "id",
                    @bridge.value("saved-after-close"),
                  )
                  |> ignore
                  @bridge.put(object_33624, "status", @bridge.value("proposed"))
                  |> ignore
                  object_33624
                },
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "capturedForTest", []),
                "open",
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(v_h, "review", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Saved after Close"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(2),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "captured journal responses cannot cross destinations and malformed save acknowledgments remain uncertain",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "succeed",
              [
                @bridge.object([
                  ("workspace_id", @bridge.value("wrong-book")),
                  (
                    "proposals",
                    @bridge.list([
                      {
                        let object_34257 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_34257,
                          v_accepted.val,
                        ])
                        |> ignore
                        @bridge.put(
                          object_34257,
                          "workspace_id",
                          @bridge.value("wrong-book"),
                        )
                        |> ignore
                        object_34257
                      },
                    ]),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.checked_call(v_h, "capturedForTest", []),
                "learning_proposals",
              ),
              @bridge.list([]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("could not be loaded"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_h, "click", [@bridge.value("Reload")])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(v_empty_journal.val, [
                v_h,
                @bridge.value(1),
              ]),
            )
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("Keep unconfirmed detail"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              "fire",
              [@bridge.value("submit")],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(2)),
              ),
              "succeed",
              [
                {
                  let object_34607 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_34607,
                    v_accepted.val,
                  ])
                  |> ignore
                  @bridge.put(
                    object_34607,
                    "workspace_id",
                    @bridge.value("wrong-book"),
                  )
                  |> ignore
                  object_34607
                },
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value("Keep unconfirmed detail"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Save could not be confirmed"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "capturedForTest", []),
                "save_uncertain",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.checked_call(v_h, "capturedForTest", []),
                "learning_proposals",
              ),
              @bridge.list([]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "same-workspace proposal acknowledgments must match submitted kind, detail, source, and proposed status",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_35099 in @bridge.entries(
            @bridge.list([
              @bridge.object([
                ("source", @bridge.value("Source from another saved answer")),
              ]),
              @bridge.object([
                (
                  "detail",
                  @bridge.value("Another proposal in the same workspace"),
                ),
              ]),
              @bridge.object([("kind", @bridge.value("procedure"))]),
              @bridge.object([
                ("status", @bridge.value("accepted")),
                (
                  "book_learning",
                  @bridge.object([("status", @bridge.value("persisted"))]),
                ),
              ]),
              @bridge.object([("id", @bridge.value("   "))]),
            ]),
          ) {
          let v_mismatch : @bridge.V = item_35099
          let v_h : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_captured_harness.val, []),
          )
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", []) |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_empty_journal.val, [v_h]))
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("Keep this exact proposal"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              "fire",
              [@bridge.value("submit")],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "succeed",
              [
                {
                  let object_35552 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_35552,
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_h, "requests"),
                        @bridge.text(@bridge.value(1)),
                      ),
                      "body",
                    ),
                  ])
                  |> ignore
                  @bridge.put(
                    object_35552,
                    "id",
                    @bridge.value("proposal-reply"),
                  )
                  |> ignore
                  @bridge.put(object_35552, "status", @bridge.value("proposed"))
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_35552, v_mismatch,
                  ])
                  |> ignore
                  object_35552
                },
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "capturedForTest", []),
                "save_uncertain",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "capturedForTest", []),
                "save_inflight",
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "find", [@bridge.value("textarea")]),
                "value",
              ),
              @bridge.value("Keep this exact proposal"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.checked_call(v_h, "capturedForTest", []),
                "learning_proposals",
              ),
              @bridge.list([]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Save could not be confirmed"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.checked_invoke(v_runtime_text, [
                  @bridge.get(v_h, "root"),
                ]),
                "includes",
                [@bridge.value("Saved to this book’s portable learning")],
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              "fire",
              [@bridge.value("submit")],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(2),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "same-workspace decision acknowledgments require the requested record and resulting status",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_36321 in @bridge.entries(
            @bridge.list([
              @bridge.value("accept"),
              @bridge.value("reject"),
              @bridge.value("persist"),
            ]),
          ) {
          let v_action : @bridge.V = item_36321
          for
            item_36381 in @bridge.entries(
              @bridge.list([@bridge.value("id"), @bridge.value("status")]),
            ) {
            let v_mismatch : @bridge.V = item_36381
            let v_h : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_captured_harness.val, []),
            )
            let outcome = @bridge.attempt_async(() => {
              @bridge.checked_call(v_h, "review", []) |> ignore
              let v_existing : @bridge.V = {
                let object_36520 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_36520,
                  v_accepted.val,
                ])
                |> ignore
                @bridge.put(
                  object_36520,
                  "workspace_id",
                  @bridge.value("book-A"),
                )
                |> ignore
                @bridge.put(
                  object_36520,
                  "id",
                  @bridge.value("requested-lesson"),
                )
                |> ignore
                @bridge.put(
                  object_36520,
                  "status",
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_action, @bridge.value("persist")),
                      ),
                    ) {
                    @bridge.value("accepted")
                  } else {
                    @bridge.value("proposed")
                  },
                )
                |> ignore
                object_36520
              }
              @bridge.checked_call(
                @bridge.get(
                  @bridge.get(v_h, "requests"),
                  @bridge.text(@bridge.value(0)),
                ),
                "succeed",
                [
                  @bridge.object([
                    ("workspace_id", @bridge.value("book-A")),
                    ("proposals", @bridge.list([v_existing])),
                  ]),
                ],
              )
              |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
              |> ignore
              @bridge.checked_call(v_h, "click", [
                @bridge.get(
                  @bridge.object([
                    ("accept", @bridge.value("Accept learning")),
                    ("reject", @bridge.value("Dismiss")),
                    ("persist", @bridge.value("Save to book")),
                  ]),
                  @bridge.text(v_action),
                ),
              ])
              |> ignore
              @bridge.checked_call(
                @bridge.get(bindings, "assert"),
                "deepEqual",
                [
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_h, "requests"),
                      @bridge.text(@bridge.value(1)),
                    ),
                    "body",
                  ),
                  @bridge.object([
                    ("action", v_action),
                    ("id", @bridge.value("requested-lesson")),
                    ("workspace_id", @bridge.value("book-A")),
                  ]),
                ],
              )
              |> ignore
              let v_expected_status : @bridge.V = if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_action, @bridge.value("reject")),
                  ),
                ) {
                @bridge.value("rejected")
              } else {
                @bridge.value("accepted")
              }
              @bridge.checked_call(
                @bridge.get(
                  @bridge.get(v_h, "requests"),
                  @bridge.text(@bridge.value(1)),
                ),
                "succeed",
                [
                  {
                    let object_37073 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_37073, v_existing,
                    ])
                    |> ignore
                    @bridge.put(
                      object_37073,
                      "id",
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_mismatch, @bridge.value("id")),
                          ),
                        ) {
                        @bridge.value("another-lesson")
                      } else {
                        @bridge.value("requested-lesson")
                      },
                    )
                    |> ignore
                    @bridge.put(
                      object_37073,
                      "status",
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_mismatch, @bridge.value("status")),
                          ),
                        ) {
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(v_action, @bridge.value("reject")),
                            ),
                          ) {
                          @bridge.value("accepted")
                        } else {
                          @bridge.value("proposed")
                        }
                      } else {
                        v_expected_status
                      },
                    )
                    |> ignore
                    @bridge.put(
                      object_37073,
                      "book_learning",
                      @bridge.object([("status", @bridge.value("persisted"))]),
                    )
                    |> ignore
                    object_37073
                  },
                ],
              )
              |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(
                  @bridge.checked_call(v_h, "capturedForTest", []),
                  "save_uncertain",
                ),
                @bridge.value(true),
                @bridge.value(
                  "" +
                  @bridge.text(v_action) +
                  "/" +
                  @bridge.text(v_mismatch) +
                  "",
                ),
              ])
              |> ignore
              @bridge.checked_call(
                @bridge.get(bindings, "assert"),
                "deepEqual",
                [
                  @bridge.get(
                    @bridge.checked_call(v_h, "capturedForTest", []),
                    "learning_proposals",
                  ),
                  @bridge.list([v_existing]),
                  @bridge.value(
                    "" +
                    @bridge.text(v_action) +
                    "/" +
                    @bridge.text(v_mismatch) +
                    "",
                  ),
                ],
              )
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
                @bridge.checked_invoke(v_runtime_text, [
                  @bridge.get(v_h, "root"),
                ]),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("Save could not be confirmed"),
                  @bridge.value(""),
                ]),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.checked_call(
                  @bridge.checked_invoke(v_runtime_text, [
                    @bridge.get(v_h, "root"),
                  ]),
                  "includes",
                  [@bridge.value("Saved to book")],
                ),
                @bridge.value(false),
              ])
              |> ignore
              @bridge.checked_call(v_h, "emitForTest", [
                @bridge.value(
                  "captured-learning-" + @bridge.text(v_action) + "",
                ),
                @bridge.value("canonical-A-1"),
                @bridge.value("requested-lesson"),
              ])
              |> ignore
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(@bridge.get(v_h, "requests"), "length"),
                @bridge.value(2),
              ])
              |> ignore
              None
            })
            @bridge.checked_call(v_h, "close", []) |> ignore
            match outcome {
              Ok(_) => ()
              Err(cause) => @bridge.throw_error(cause) |> ignore
            }
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a matching proposal acknowledgment accepts the backend-normalized source and clears only the submitted draft",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(v_h, "teach", [
              @bridge.checked_invoke(v_canonical_binding.val, []),
              {
                let object_38083 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_38083,
                  v_canonical_source.val,
                ])
                |> ignore
                @bridge.put(
                  object_38083,
                  "content",
                  @bridge.value("Saved answer with trailing whitespace\n\n"),
                )
                |> ignore
                object_38083
              },
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_empty_journal.val, [v_h]))
            |> ignore
            @bridge.checked_call(v_h, "edit", [
              @bridge.value("Exact successful proposal"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              "fire",
              [@bridge.value("submit")],
            )
            |> ignore
            let v_submitted : @bridge.V = @bridge.get(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "body",
            )
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "succeed",
              [
                {
                  let object_38328 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_38328, v_submitted,
                  ])
                  |> ignore
                  @bridge.put(
                    object_38328,
                    "source",
                    @bridge.checked_call(
                      @bridge.get(v_submitted, "source"),
                      "trim",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    object_38328,
                    "id",
                    @bridge.value("confirmed-lesson"),
                  )
                  |> ignore
                  @bridge.put(object_38328, "status", @bridge.value("proposed"))
                  |> ignore
                  object_38328
                },
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_settle_learning.val, []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_h, "capturedForTest", []),
                "save_uncertain",
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_h, "find", [@bridge.value("form")]),
              @bridge.missing,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.checked_call(v_h, "capturedForTest", []),
                    "learning_proposals",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "id",
              ),
              @bridge.value("confirmed-lesson"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.checked_invoke(v_runtime_text, [@bridge.get(v_h, "root")]),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Waiting for your review"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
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
      "prepared specialist text or selected knowledge prevents automatic history restoration",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldRestoreDocumentThread"), [
          @bridge.value(""),
          @bridge.value(0),
          @bridge.value(false),
          @bridge.value("Exact specialist example"),
          @bridge.value(true),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldRestoreDocumentThread"), [
          @bridge.value(""),
          @bridge.value(0),
          @bridge.value(false),
          @bridge.value("Exact specialist example"),
          @bridge.value(false),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldRestoreDocumentThread"), [
          @bridge.value(""),
          @bridge.value(0),
          @bridge.value(false),
          @bridge.value(""),
          @bridge.value(true),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldRestoreDocumentThread"), [
          @bridge.value(""),
          @bridge.value(0),
          @bridge.value(false),
          @bridge.value("Exact specialist example"),
          @bridge.value(true),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "shouldRestoreDocumentThread"), [
          @bridge.value(""),
          @bridge.value(0),
          @bridge.value(false),
          @bridge.value(""),
          @bridge.value(false),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "automatic restore carries saved positions and releases rejected transitions without changing the panel",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_captured_harness.val, []),
        )
        let v_previous : @bridge.V = @bridge.checked_call(
          @bridge.global("Object"),
          "getOwnPropertyDescriptor",
          [
            @bridge.global("globalThis"),
            @bridge.value("__moondeskWorkspaceFeaturesDispatch"),
          ],
        )
        let v_calls : @bridge.V = @bridge.list([])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moondeskWorkspaceFeaturesDispatch",
          @bridge.variadic(
            @bridge.value((v_args : @bridge.V) => {
              @bridge.call(v_calls, "push", [v_args])
            }),
          ),
        )
        |> ignore
        let v_project : @bridge.V = @bridge.value((v_extra : @bridge.V) => {
          @bridge.put(
            @bridge.get(@bridge.get(v_h, "root"), "dataset"),
            "state",
            @bridge.call(@bridge.global("JSON"), "stringify", [
              {
                let object_39805 = @bridge.object([])
                @bridge.put(
                  object_39805,
                  "workspace_id",
                  @bridge.value("restore-book"),
                )
                |> ignore
                @bridge.put(
                  object_39805,
                  "workspace_mode",
                  @bridge.value("Wiki"),
                )
                |> ignore
                @bridge.put(object_39805, "task_id", @bridge.value(""))
                |> ignore
                @bridge.put(
                  object_39805,
                  "selected_document",
                  @bridge.value(""),
                )
                |> ignore
                @bridge.put(object_39805, "request_prompt", @bridge.value(""))
                |> ignore
                @bridge.put(object_39805, "chat_count", @bridge.value(0))
                |> ignore
                @bridge.put(
                  object_39805,
                  "chat_draft_has_context",
                  @bridge.value(false),
                )
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_39805, v_extra,
                ])
                |> ignore
                object_39805
              },
            ]),
          )
          |> ignore
          @bridge.call(v_h, "renderForTest", []) |> ignore
          @bridge.missing
        })
        let v_saved : @bridge.V = @bridge.object([
          ("id", @bridge.value("saved-task")),
          ("title", @bridge.value("Saved title")),
          ("document", @bridge.value("")),
          (
            "chat",
            @bridge.list([
              @bridge.object([
                ("role", @bridge.value("user")),
                ("content", @bridge.value("Saved conversation")),
              ]),
            ]),
          ),
          (
            "position",
            @bridge.object([
              ("prompt", @bridge.value("Saved draft")),
              ("files", @bridge.list([@bridge.value("saved.md")])),
              ("directory", @bridge.value("notes")),
              ("chat_scroll", @bridge.value(120)),
              (
                "panel",
                @bridge.object([
                  ("open", @bridge.value(true)),
                  ("tab", @bridge.value("results")),
                ]),
              ),
            ]),
          ),
        ])
        {
          let outcome = @bridge.attempt(() => {
            @bridge.invoke(v_project, [@bridge.object([])]) |> ignore
            @bridge.call(v_h, "restoreForTest", [
              v_saved,
              @bridge.missing,
              @bridge.value(true),
            ])
            |> ignore
            let v_automatic : @bridge.V = @bridge.call(v_calls, "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ])
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_automatic, @bridge.text(@bridge.value(0))),
              @bridge.value("restore-thread"),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_automatic, @bridge.text(@bridge.value(1))),
              @bridge.value("saved-task"),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.call(@bridge.global("JSON"), "parse", [
                @bridge.get(v_automatic, @bridge.text(@bridge.value(4))),
              ]),
              {
                let object_40555 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_40555,
                  @bridge.get(v_saved, "position"),
                ])
                |> ignore
                @bridge.put(
                  object_40555,
                  "title",
                  @bridge.get(v_saved, "title"),
                )
                |> ignore
                @bridge.put(
                  object_40555,
                  "restore_kind",
                  @bridge.value("automatic"),
                )
                |> ignore
                object_40555
              },
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.call(v_h, "restoreStateForTest", []),
                  "pending",
                ),
                "automaticRestore",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "ordinaryForTest"), "toolbox_open"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.invoke(v_project, [
              @bridge.object([
                ("request_prompt", @bridge.value("New specialist draft")),
                ("chat_draft_has_context", @bridge.value(true)),
              ]),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.call(v_h, "restoreStateForTest", []),
                "pending",
              ),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.call(v_h, "restoreStateForTest", []),
                "scroll",
              ),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "ordinaryForTest"), "toolbox_open"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.call(v_h, "restoreForTest", [v_saved]) |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.call(@bridge.global("JSON"), "parse", [
                  @bridge.get(
                    @bridge.call(v_calls, "at", [
                      @bridge.value(-@bridge.number(@bridge.value(1))),
                    ]),
                    @bridge.text(@bridge.value(4)),
                  ),
                ]),
                "restore_kind",
              ),
              @bridge.value("explicit"),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.call(@bridge.global("JSON"), "parse", [
                  @bridge.get(
                    @bridge.call(v_calls, "at", [
                      @bridge.value(-@bridge.number(@bridge.value(1))),
                    ]),
                    @bridge.text(@bridge.value(4)),
                  ),
                ]),
                "files",
              ),
              @bridge.list([@bridge.value("saved.md")]),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "ordinaryForTest"), "toolbox_open"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "ordinaryForTest"), "toolbox_tab"),
              @bridge.value("results"),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(v_h, "close", []) |> ignore
          if @bridge.truth(v_previous) {
            @bridge.checked_call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              @bridge.value("__moondeskWorkspaceFeaturesDispatch"),
              v_previous,
            ])
            |> ignore
          } else {
            @bridge.remove(
              @bridge.global("globalThis"),
              "__moondeskWorkspaceFeaturesDispatch",
            )
            |> ignore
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
