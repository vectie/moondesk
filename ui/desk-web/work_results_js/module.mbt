///|
/// ui/rabbita-desk/work-results.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_result_timestamp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_has_conversation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_add : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_unique : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_file_at : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_needs_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_runtime_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_result_bundles : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending_results : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_filter_result_bundles : Ref[@bridge.V] = Ref(@bridge.missing)
  // or a unique legacy match may associate them.
  v_result_timestamp.val = @bridge.value((v_value : @bridge.V) => {
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^\\d+$"),
            @bridge.value(""),
          ]),
          "test",
          [
            @bridge.invoke(@bridge.global("String"), [
              @bridge.alternative(v_value, () => @bridge.value("")),
            ]),
          ],
        ),
      ) {
      let v_number : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
        v_value,
      ])
      return if @bridge.truth(
          @bridge.value(
            @bridge.compare(v_number, @bridge.value(100000000000.0), "<"),
          ),
        ) {
        @bridge.value(
          @bridge.number(v_number) * @bridge.number(@bridge.value(1000)),
        )
      } else {
        v_number
      }
    }
    return @bridge.alternative(
      @bridge.call(@bridge.global("Date"), "parse", [
        @bridge.alternative(v_value, () => @bridge.value("")),
      ]),
      () => @bridge.value(0),
    )
  })
  v_has_conversation.val = @bridge.value((
    v_bundle : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_threads : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.list([]))
    return @bridge.and_then(
      @bridge.value(
        !@bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.get(v_bundle, "conversation_id")),
          ),
        ),
      ),
      () => {
        @bridge.alternative(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_bundle, "conversation_kind"),
              @bridge.value("code"),
            ),
          ),
          () => {
            @bridge.call(v_threads, "some", [
              @bridge.value((v_thread : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_thread, "id"),
                    @bridge.get(v_bundle, "conversation_id"),
                  ),
                )
              }),
            ])
          },
        )
      },
    )
  })
  v_add.val = @bridge.value((
    v_index : @bridge.V,
    v_key : @bridge.V,
    v_value : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.call(v_index, "has", [v_key]))),
      ) {
      @bridge.call(v_index, "set", [
        v_key,
        @bridge.construct(@bridge.global("Set"), []),
      ])
      |> ignore
    }
    @bridge.call(@bridge.call(v_index, "get", [v_key]), "add", [v_value])
    |> ignore
    @bridge.missing
  })
  v_unique.val = @bridge.value((v_set : @bridge.V) => {
    return if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_set, "size"), @bridge.value(1)),
        ),
      ) {
      @bridge.get(
        @bridge.call(@bridge.call(v_set, "values", []), "next", []),
        "value",
      )
    } else {
      @bridge.value("")
    }
  })
  v_file_at.val = @bridge.value((v_path : @bridge.V, v_title : @bridge.V) => {
    return @bridge.object([
      ("path", v_path),
      (
        "title",
        @bridge.alternative(v_title, () => {
          @bridge.call(
            @bridge.call(v_path, "split", [@bridge.value("/")]),
            "pop",
            [],
          )
        }),
      ),
    ])
  })
  v_result_bundles.val = @bridge.value((
    arg_0 : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_state : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.object([]))
    let v_threads : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.list([]))
    let v_background : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.list([])
    })
    let v_code_schedules : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.list([])
    })
    let v_work : Ref[@bridge.V] = Ref(@bridge.missing)
    v_work.val = if @bridge.truth(
        @bridge.call(@bridge.global("Array"), "isArray", [
          @bridge.get(v_state, "work"),
        ]),
      ) {
      @bridge.get(v_state, "work")
    } else {
      @bridge.list([])
    }
    let v_bundles : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_run_files : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_run_paths : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_owners : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_references : @bridge.V = @bridge.list([])
    let v_thread_paths : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_results : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [v_background]),
      ]),
    )
    let v_in_book : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      @bridge.alternative(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_value, "workspace_id"))),
          () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_state, "workspace_id")))
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_value, "workspace_id"),
              @bridge.get(v_state, "workspace_id"),
            ),
          )
        },
      )
    })
    for item_1503 in @bridge.entries(v_work.val) {
      let v_item : @bridge.V = item_1503
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_item, "type"),
                @bridge.value("artifact"),
              ),
            ),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_item, "path"))),
          ),
        ) {
        continue
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_run_files, "has", [@bridge.get(v_item, "run_id")]),
            ),
          ),
        ) {
        @bridge.call(v_run_files, "set", [
          @bridge.get(v_item, "run_id"),
          @bridge.construct(@bridge.global("Map"), []),
        ])
        |> ignore
      }
      @bridge.call(
        @bridge.call(v_run_files, "get", [@bridge.get(v_item, "run_id")]),
        "set",
        [
          @bridge.get(v_item, "path"),
          @bridge.invoke(v_file_at.val, [
            @bridge.get(v_item, "path"),
            @bridge.get(v_item, "title"),
          ]),
        ],
      )
      |> ignore
      @bridge.invoke(v_add.val, [
        v_run_paths,
        @bridge.get(v_item, "path"),
        @bridge.get(v_item, "run_id"),
      ])
      |> ignore
    }
    for item_1784 in @bridge.entries(v_work.val) {
      let v_run : @bridge.V = item_1784
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_run, "type"), @bridge.value("run")),
            ),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_run, "run_id"))),
          ),
        ) {
        continue
      }
      let v_id : @bridge.V = @bridge.add(
        @bridge.value("run:"),
        @bridge.get(v_run, "run_id"),
      )
      let v_artifacts : @bridge.V = @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.alternative(
              @bridge.method_if(
                @bridge.call(v_run_files, "get", [@bridge.get(v_run, "run_id")]),
                "values",
                [],
              ),
              () => @bridge.list([]),
            ),
          ]),
        ]),
      )
      @bridge.call(v_bundles, "set", [
        v_id,
        @bridge.object([
          ("id", v_id),
          ("run_id", @bridge.get(v_run, "run_id")),
          (
            "title",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_run, "title"), () => {
                @bridge.get(
                  @bridge.call(v_artifacts, "find", [
                    @bridge.value((v_file : @bridge.V) => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.invoke(v_runtime_file.val, [v_file]),
                        ),
                      )
                    }),
                  ]),
                  "title",
                )
              }),
              () => @bridge.get(v_run, "run_id"),
            ),
          ),
          (
            "workspace_id",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_run, "workspace_id"), () => {
                @bridge.get(v_state, "workspace_id")
              }),
              () => @bridge.value(""),
            ),
          ),
          ("goal_id", @bridge.get(v_run, "goal_id")),
          (
            "summary",
            @bridge.alternative(@bridge.get(v_run, "detail"), () => {
              @bridge.value("")
            }),
          ),
          (
            "status",
            @bridge.alternative(@bridge.get(v_run, "status"), () => {
              @bridge.value("unknown")
            }),
          ),
          (
            "phase",
            @bridge.alternative(@bridge.get(v_run, "phase"), () => {
              @bridge.value("")
            }),
          ),
          ("artifacts", v_artifacts),
          ("conversation_id", @bridge.value("")),
          (
            "created_at",
            @bridge.alternative(@bridge.get(v_run, "created_at"), () => {
              @bridge.value("")
            }),
          ),
          (
            "attention",
            @bridge.invoke(v_needs_action.val, [@bridge.get(v_run, "status")]),
          ),
        ]),
      ])
      |> ignore
    }
    for
      item_2403 in @bridge.entries(
        @bridge.call(v_threads, "filter", [v_in_book]),
      ) {
      let v_thread : @bridge.V = item_2403
      for
        item_2454 in @bridge.entries(
          @bridge.alternative(@bridge.get(v_thread, "chat"), () => {
            @bridge.list([])
          }),
        ) {
        let v_entry : @bridge.V = item_2454
        let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("background_result"),
                    @bridge.value("artifact_ref"),
                  ]),
                  "includes",
                  [@bridge.get(v_entry, "role")],
                ),
              ),
            ),
          ) {
          continue
        }
        let mut v_value : @bridge.V = @bridge.missing
        match
          @bridge.attempt(() => {
            ({
              v_value = @bridge.call(@bridge.global("JSON"), "parse", [
                @bridge.get(v_entry, "content"),
              ])
              v_value
            })
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => continue
        }
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_value)), () => {
              @bridge.value(
                !@bridge.truth(@bridge.invoke(v_in_book, [v_value])),
              )
            }),
          ) {
          continue
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_entry, "role"),
                @bridge.value("background_result"),
              ),
            ),
          ) {
          @bridge.call(v_results, "push", [
            {
              let object_2772 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_2772, v_value,
              ])
              |> ignore
              @bridge.put(
                object_2772,
                "conversation_id",
                @bridge.get(v_thread, "id"),
              )
              |> ignore
              object_2772
            },
          ])
          |> ignore
          continue
        }
        v_path.val = @bridge.alternative(
          @bridge.get(v_value, "workspace_path"),
          () => @bridge.get(v_value, "path"),
        )
        let v_paths : @bridge.V = @bridge.construct(@bridge.global("Set"), [
          @bridge.list(
            @bridge.spread([
              @bridge.list([v_path.val]),
              @bridge.call(@bridge.global("Array"), "from", [
                if @bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_value, "output_paths"),
                    ]),
                  ) {
                  @bridge.get(v_value, "output_paths")
                } else {
                  @bridge.list([])
                },
              ]),
            ]),
          ),
        ])
        for item_3001 in @bridge.entries(v_paths) {
          let v_item : @bridge.V = item_3001
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(@bridge.kind(v_item)),
                    @bridge.value("string"),
                  ),
                ),
                () => @bridge.value(!@bridge.truth(v_item)),
              ),
            ) {
            continue
          }
          @bridge.invoke(v_add.val, [
            v_thread_paths,
            v_item,
            @bridge.get(v_thread, "id"),
          ])
          |> ignore
          @bridge.call(v_references, "push", [
            @bridge.object([
              ("thread", v_thread),
              (
                "file",
                @bridge.invoke(v_file_at.val, [
                  v_item,
                  @bridge.and_then(
                    @bridge.value(@bridge.equal(v_item, v_path.val)),
                    () => {
                      @bridge.alternative(@bridge.get(v_value, "label"), () => {
                        @bridge.get(v_value, "title")
                      })
                    },
                  ),
                ]),
              ),
              (
                "run",
                @bridge.alternative(@bridge.get(v_value, "run_id"), () => {
                  @bridge.get(v_entry, "run_id")
                }),
              ),
            ]),
          ])
          |> ignore
        }
      }
    }
    for item_3285 in @bridge.entries(v_references) {
      let group_3296 : @bridge.V = item_3285
      let v_thread : @bridge.V = @bridge.get(group_3296, "thread")
      let v_file : @bridge.V = @bridge.get(group_3296, "file")
      let v_run : @bridge.V = @bridge.get(group_3296, "run")
      let v_linked : @bridge.V = @bridge.alternative(v_run, () => {
        @bridge.and_then(
          @bridge.invoke(v_unique.val, [
            @bridge.call(v_thread_paths, "get", [@bridge.get(v_file, "path")]),
          ]),
          () => {
            @bridge.invoke(v_unique.val, [
              @bridge.call(v_run_paths, "get", [@bridge.get(v_file, "path")]),
            ])
          },
        )
      })
      let v_key : @bridge.V = if @bridge.truth(v_linked) {
        @bridge.add(@bridge.value("run:"), v_linked)
      } else {
        @bridge.add(@bridge.value("task:"), @bridge.get(v_thread, "id"))
      }
      let mut v_bundle : @bridge.V = @bridge.call(v_bundles, "get", [v_key])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_bundle))) {
        ({
          v_bundle = @bridge.object([
            ("id", v_key),
            ("run_id", @bridge.alternative(v_linked, () => @bridge.value(""))),
            (
              "title",
              @bridge.alternative(@bridge.get(v_thread, "title"), () => {
                @bridge.get(v_file, "title")
              }),
            ),
            ("summary", @bridge.value("")),
            ("artifacts", @bridge.list([])),
            ("created_at", @bridge.get(v_thread, "updated_at")),
            ("status", @bridge.value("Ready")),
            ("attention", @bridge.value(false)),
          ])
          v_bundle
        })
        |> ignore
        @bridge.call(v_bundles, "set", [v_key, v_bundle]) |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_bundle, "artifacts"), "some", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "path"),
                      @bridge.get(v_file, "path"),
                    ),
                  )
                }),
              ]),
            ),
          ),
        ) {
        @bridge.call(@bridge.get(v_bundle, "artifacts"), "push", [v_file])
        |> ignore
      }
      @bridge.invoke(v_add.val, [v_owners, v_key, @bridge.get(v_thread, "id")])
      |> ignore
    }
    for
      item_3903 in @bridge.entries(
        @bridge.call(@bridge.call(v_results, "filter", [v_in_book]), "sort", [
          @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
            @bridge.value(
              @bridge.number(
                @bridge.invoke(v_result_timestamp.val, [
                  @bridge.get(v_a, "created_at"),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(v_result_timestamp.val, [
                  @bridge.get(v_b, "created_at"),
                ]),
              ),
            )
          }),
        ]),
      ) {
      let v_result : @bridge.V = item_3903
      let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_key : @bridge.V = if @bridge.truth(@bridge.get(v_result, "run_id")) {
        @bridge.add(@bridge.value("run:"), @bridge.get(v_result, "run_id"))
      } else {
        @bridge.add(@bridge.value("background:"), @bridge.get(v_result, "id"))
      }
      let v_previous : @bridge.V = @bridge.call(v_bundles, "get", [v_key])
      let v_paths : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(
          @bridge.alternative(@bridge.get(v_previous, "artifacts"), () => {
            @bridge.list([])
          }),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.list([@bridge.get(v_item, "path"), v_item])
            }),
          ],
        ),
      ])
      for
        item_4238 in @bridge.entries(
          @bridge.list(
            @bridge.spread([
              @bridge.list([@bridge.get(v_result, "path")]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.alternative(@bridge.get(v_result, "output_paths"), () => {
                  @bridge.list([])
                }),
              ]),
            ]),
          ),
        ) {
        let v_path : @bridge.V = item_4238
        if @bridge.truth(
            @bridge.and_then(v_path, () => {
              @bridge.value(
                !@bridge.truth(@bridge.call(v_paths, "has", [v_path])),
              )
            }),
          ) {
          @bridge.call(v_paths, "set", [
            v_path,
            @bridge.invoke(v_file_at.val, [v_path]),
          ])
          |> ignore
        }
      }
      if @bridge.truth(@bridge.get(v_result, "conversation_id")) {
        @bridge.invoke(v_add.val, [
          v_owners,
          v_key,
          @bridge.get(v_result, "conversation_id"),
        ])
        |> ignore
      }
      v_status.val = @bridge.alternative(
        @bridge.alternative(@bridge.get(v_result, "decision"), () => {
          @bridge.get(v_previous, "status")
        }),
        () => @bridge.value("Completed"),
      )
      @bridge.call(v_bundles, "set", [
        v_key,
        {
          let object_4542 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_4542, v_previous,
          ])
          |> ignore
          @bridge.put(object_4542, "id", v_key) |> ignore
          @bridge.put(
            object_4542,
            "run_id",
            @bridge.alternative(@bridge.get(v_result, "run_id"), () => {
              @bridge.value("")
            }),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "goal_id",
            @bridge.alternative(@bridge.get(v_result, "goal_id"), () => {
              @bridge.get(v_previous, "goal_id")
            }),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "title",
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.get(v_previous, "title"), () => {
                  @bridge.get(v_result, "title")
                }),
                () => @bridge.get(v_result, "summary"),
              ),
              () => @bridge.value("Scheduled work"),
            ),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "summary",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_result, "summary"), () => {
                @bridge.get(v_previous, "summary")
              }),
              () => @bridge.value(""),
            ),
          )
          |> ignore
          @bridge.put(object_4542, "status", v_status.val) |> ignore
          @bridge.put(
            object_4542,
            "code_session_id",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_result, "code_session_id"), () => {
                @bridge.get(v_previous, "code_session_id")
              }),
              () => @bridge.value(""),
            ),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "conversation_kind",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_result, "conversation_kind"), () => {
                @bridge.get(v_previous, "conversation_kind")
              }),
              () => @bridge.value(""),
            ),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "versions",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_result, "versions"), () => {
                @bridge.get(v_previous, "versions")
              }),
              () => @bridge.list([]),
            ),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "source_paths",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_result, "source_paths"), () => {
                @bridge.get(v_previous, "source_paths")
              }),
              () => @bridge.list([]),
            ),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "time_kind",
            @bridge.alternative(@bridge.get(v_result, "time_kind"), () => {
              @bridge.get(v_previous, "time_kind")
            }),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "document_path",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_result, "document_path"), () => {
                @bridge.get(v_previous, "document_path")
              }),
              () => @bridge.value(""),
            ),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "artifacts",
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_paths, "values", []),
                ]),
              ]),
            ),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "created_at",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_result, "created_at"), () => {
                @bridge.get(v_previous, "created_at")
              }),
              () => @bridge.value(""),
            ),
          )
          |> ignore
          @bridge.put(
            object_4542,
            "attention",
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.alternative(@bridge.get(v_result, "warning"), () => {
                @bridge.invoke(v_needs_action.val, [v_status.val])
              }),
            ]),
          )
          |> ignore
          object_4542
        },
      ])
      |> ignore
    }
    for item_5412 in @bridge.entries(v_owners) {
      let group_5423 : @bridge.V = item_5412
      let v_key : @bridge.V = @bridge.get(group_5423, "0")
      let v_ids : @bridge.V = @bridge.get(group_5423, "1")
      @bridge.put(
        @bridge.call(v_bundles, "get", [v_key]),
        "conversation_id",
        @bridge.invoke(v_unique.val, [v_ids]),
      )
      |> ignore
    }
    for item_5494 in @bridge.entries(v_code_schedules) {
      let v_schedule : @bridge.V = item_5494
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("done"),
                      @bridge.value("failed"),
                      @bridge.value("cancelled"),
                    ]),
                    "includes",
                    [@bridge.get(v_schedule, "last_status")],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(v_schedule, "last_finished_at"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.and_then(@bridge.get(v_state, "workspace_id"), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_schedule, "book_id"),
                    @bridge.get(v_state, "workspace_id"),
                  ),
                )
              })
            },
          ),
        ) {
        continue
      }
      if @bridge.truth(
          @bridge.call(v_results, "some", [
            @bridge.value((v_result : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_result, "goal_id"),
                    @bridge.get(v_schedule, "id"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_result, "run_id"),
                      @bridge.get(v_schedule, "last_command_id"),
                    ),
                  )
                },
              )
            }),
          ]),
        ) {
        continue
      }
      let v_key : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.add(@bridge.value("code:"), @bridge.get(v_schedule, "id")),
          @bridge.value(":"),
        ),
        @bridge.get(v_schedule, "last_command_id"),
      )
      @bridge.call(v_bundles, "set", [
        v_key,
        @bridge.object([
          ("id", v_key),
          ("run_id", @bridge.get(v_schedule, "last_command_id")),
          ("goal_id", @bridge.get(v_schedule, "id")),
          (
            "title",
            @bridge.alternative(@bridge.get(v_schedule, "title"), () => {
              @bridge.get(v_schedule, "id")
            }),
          ),
          ("summary", @bridge.get(v_schedule, "prompt")),
          ("status", @bridge.get(v_schedule, "last_status")),
          ("artifacts", @bridge.list([])),
          ("conversation_id", @bridge.get(v_schedule, "session_id")),
          ("conversation_kind", @bridge.value("code")),
          (
            "created_at",
            @bridge.call(
              @bridge.construct(@bridge.global("Date"), [
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(v_schedule, "last_finished_at"),
                    ]),
                  ) *
                  @bridge.number(@bridge.value(1000)),
                ),
              ]),
              "toISOString",
              [],
            ),
          ),
          (
            "attention",
            @bridge.invoke(v_needs_action.val, [
              @bridge.get(v_schedule, "last_status"),
            ]),
          ),
        ]),
      ])
      |> ignore
    }
    let v_by_goal : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for item_6365 in @bridge.entries(@bridge.call(v_bundles, "values", [])) {
      let v_item : @bridge.V = item_6365
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_item, "goal_id"))),
        ) {
        continue
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_by_goal, "has", [@bridge.get(v_item, "goal_id")]),
            ),
          ),
        ) {
        @bridge.call(v_by_goal, "set", [
          @bridge.get(v_item, "goal_id"),
          @bridge.list([]),
        ])
        |> ignore
      }
      @bridge.call(
        @bridge.call(v_by_goal, "get", [@bridge.get(v_item, "goal_id")]),
        "push",
        [v_item],
      )
      |> ignore
    }
    for item_6546 in @bridge.entries(@bridge.call(v_by_goal, "values", [])) {
      let v_history : @bridge.V = item_6546
      @bridge.call(v_history, "sort", [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              @bridge.invoke(v_result_timestamp.val, [
                @bridge.get(v_b, "created_at"),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_result_timestamp.val, [
                @bridge.get(v_a, "created_at"),
              ]),
            ),
          )
        }),
      ])
      |> ignore
      let v_latest : @bridge.V = @bridge.get(
        v_history,
        @bridge.text(@bridge.value(0)),
      )
      @bridge.put(
        v_latest,
        "previous_output",
        @bridge.call(v_history, "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(!@bridge.equal(v_item, v_latest)),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_item, "attention")),
                    )
                  },
                ),
                () => {
                  @bridge.call(@bridge.get(v_item, "artifacts"), "some", [
                    @bridge.value((v_file : @bridge.V) => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.invoke(v_runtime_file.val, [v_file]),
                        ),
                      )
                    }),
                  ])
                },
              ),
              () => {
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("done|complete|success|ready"),
                    @bridge.value("i"),
                  ]),
                  "test",
                  [@bridge.get(v_item, "status")],
                )
              },
            )
          }),
        ]),
      )
      |> ignore
      @bridge.put(v_latest, "attempts", @bridge.get(v_history, "length"))
      |> ignore
      let v_schedule : @bridge.V = @bridge.call(v_code_schedules, "find", [
        @bridge.value((v_s : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_s, "id"),
                @bridge.get(v_latest, "goal_id"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_s, "book_id"),
                  @bridge.get(v_state, "workspace_id"),
                ),
              )
            },
          )
        }),
      ])
      let v_failed : @bridge.V = @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_schedule, "last_status"),
            @bridge.value("failed"),
          ),
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_schedule, "last_command_id"),
              @bridge.get(v_latest, "run_id"),
            ),
          )
        },
      )
      @bridge.put(
        v_latest,
        "retry_queued",
        @bridge.and_then(v_failed, () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.alternative(
                    @bridge.get(v_schedule, "pending_command_id"),
                    () => {
                      @bridge.and_then(
                        @bridge.and_then(@bridge.get(v_schedule, "enabled"), () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.invoke(@bridge.global("Number"), [
                                @bridge.get(v_schedule, "next_due_at"),
                              ]),
                              @bridge.value(0),
                              ">",
                            ),
                          )
                        }),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.invoke(@bridge.global("Number"), [
                                    @bridge.get(v_schedule, "next_due_at"),
                                  ]),
                                ) *
                                @bridge.number(@bridge.value(1000)),
                              ),
                              @bridge.call(@bridge.global("Date"), "now", []),
                              "<=",
                            ),
                          )
                        },
                      )
                    },
                  ),
                ),
              ),
            ),
          )
        }),
      )
      |> ignore
      @bridge.put(
        v_latest,
        "can_retry",
        @bridge.and_then(v_failed, () => {
          @bridge.value(!@bridge.truth(@bridge.get(v_latest, "retry_queued")))
        }),
      )
      |> ignore
      @bridge.put(
        v_latest,
        "retry_resumes",
        @bridge.and_then(@bridge.get(v_latest, "can_retry"), () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_schedule, "enabled"),
              @bridge.value(false),
            ),
          )
        }),
      )
      |> ignore
    }
    return @bridge.call(
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_bundles, "values", []),
            ]),
          ]),
        ),
        "map",
        [
          @bridge.value((v_bundle : @bridge.V) => {
            let object_7501 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_7501, v_bundle,
            ])
            |> ignore
            @bridge.put(
              object_7501,
              "revision",
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.list([
                  @bridge.get(v_bundle, "status"),
                  @bridge.get(v_bundle, "summary"),
                  @bridge.get(v_bundle, "artifacts"),
                  @bridge.get(v_bundle, "created_at"),
                ]),
              ]),
            )
            |> ignore
            object_7501
          }),
        ],
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              @bridge.invoke(v_result_timestamp.val, [
                @bridge.get(v_b, "created_at"),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(v_result_timestamp.val, [
                @bridge.get(v_a, "created_at"),
              ]),
            ),
          )
        }),
      ],
    )
  })
  // the attention queue. A more recent success clears the old failure.
  v_pending_results.val = @bridge.value((v_bundles : @bridge.V) => {
    let v_latest : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for item_7922 in @bridge.entries(v_bundles) {
      let v_item : @bridge.V = item_7922
      let v_key : @bridge.V = if @bridge.truth(@bridge.get(v_item, "goal_id")) {
        @bridge.add(@bridge.value("goal:"), @bridge.get(v_item, "goal_id"))
      } else {
        @bridge.get(v_item, "id")
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_latest, "has", [v_key])),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.invoke(v_result_timestamp.val, [
                    @bridge.get(v_item, "created_at"),
                  ]),
                  @bridge.invoke(v_result_timestamp.val, [
                    @bridge.get(
                      @bridge.call(v_latest, "get", [v_key]),
                      "created_at",
                    ),
                  ]),
                  ">",
                ),
              )
            },
          ),
        ) {
        @bridge.call(v_latest, "set", [v_key, v_item]) |> ignore
      }
    }
    return @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_latest, "values", []),
          ]),
        ]),
      ),
      "filter",
      [@bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "attention"))],
    )
  })
  v_filter_result_bundles.val = @bridge.value((
    v_bundles : @bridge.V,
    v_filter : @bridge.V,
    v_query : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_receipts : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.object([])
    })
    let v_needle : @bridge.V = @bridge.call(
      @bridge.call(v_query, "toLocaleLowerCase", []),
      "trim",
      [],
    )
    return @bridge.call(
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_filter, @bridge.value("attention"))),
        ) {
        @bridge.invoke(v_pending_results.val, [v_bundles])
      } else {
        v_bundles
      },
      "filter",
      [
        @bridge.value((v_bundle : @bridge.V) => {
          @bridge.and_then(
            @bridge.alternative(
              @bridge.value(!@bridge.equal(v_filter, @bridge.value("unread"))),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      v_receipts,
                      @bridge.text(@bridge.get(v_bundle, "id")),
                    ),
                    @bridge.get(v_bundle, "revision"),
                  ),
                )
              },
            ),
            () => {
              @bridge.alternative(@bridge.value(!@bridge.truth(v_needle)), () => {
                @bridge.call(
                  @bridge.call(
                    @bridge.call(
                      @bridge.list(
                        @bridge.spread([
                          @bridge.list([@bridge.get(v_bundle, "title")]),
                          @bridge.list([@bridge.get(v_bundle, "summary")]),
                          @bridge.list([@bridge.get(v_bundle, "workspace_id")]),
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(
                              @bridge.get(v_bundle, "artifacts"),
                              "map",
                              [
                                @bridge.value((v_item : @bridge.V) => {
                                  @bridge.get(v_item, "path")
                                }),
                              ],
                            ),
                          ]),
                        ]),
                      ),
                      "join",
                      [@bridge.value(" ")],
                    ),
                    "toLocaleLowerCase",
                    [],
                  ),
                  "includes",
                  [v_needle],
                )
              })
            },
          )
        }),
      ],
    )
  })
  v_needs_action.val = @bridge.value((v_status : @bridge.V) => {
    @bridge.call(
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("fail|error|review|blocked|needs.input|rejected"),
        @bridge.value("i"),
      ]),
      "test",
      [@bridge.alternative(v_status, () => @bridge.value(""))],
    )
  })
  v_runtime_file.val = @bridge.value((v_file : @bridge.V) => {
    @bridge.call(
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value(
          "(?:^|\\/)moonclaw\\/jobs\\/[^/]+\\/(?:result\\.json|events\\.jsonl|run\\.json)$",
        ),
        @bridge.value(""),
      ]),
      "test",
      [@bridge.get(v_file, "path")],
    )
  })
  @bridge.object([
    ("resultTimestamp", v_result_timestamp.val),
    ("hasConversation", v_has_conversation.val),
    ("runtimeFile", v_runtime_file.val),
    ("resultBundles", v_result_bundles.val),
    ("pendingResults", v_pending_results.val),
    ("filterResultBundles", v_filter_result_bundles.val),
  ])
}
