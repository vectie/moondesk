///|
/// ui/rabbita-desk/specialist-task-results.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_agent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_preset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_record : Ref[@bridge.V] = Ref(@bridge.missing)
  v_harness.val = @bridge.value((arg_0 : @bridge.V) => {
    @bridge.promise(() => {
      let v_source : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.value(
          "Topic,Audience\nNightly exports,Founder\nPilot expansion,Support lead",
        )
      })
      let v_raw : @bridge.V = @bridge.checked_call(
        @bridge.global("JSON"),
        "stringify",
        [
          @bridge.object([
            ("contract", @bridge.value("moondesk.specialist-library.v1")),
            ("records", @bridge.list([v_preset.val])),
          ]),
        ],
      )
      let v_dispatches : @bridge.V = @bridge.list([])
      let v_c : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "createSpecialistController"),
        [
          @bridge.object([
            ("scope", @bridge.value("results")),
            (
              "storage",
              @bridge.object([
                ("getItem", @bridge.value(() => { return v_raw })),
              ]),
            ),
            (
              "dispatch",
              @bridge.variadic(
                @bridge.value((v_args : @bridge.V) => {
                  @bridge.call(v_dispatches, "push", [v_args])
                }),
              ),
            ),
            (
              "fetch",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "json",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          @bridge.object([
                            (
                              "contract_id",
                              @bridge.value("moonsuite.agent-catalog.v1"),
                            ),
                            ("ok", @bridge.value(true)),
                            ("agents", @bridge.list([v_agent.val])),
                          ])
                        })
                      }),
                    ),
                  ])
                })
              }),
            ),
          ]),
        ],
      )
      @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
      @bridge.checked_call(v_c, "reopen", [@bridge.get(v_preset.val, "id")])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_c, "importTaskCsv", [
            @bridge.checked_invoke(v_file.val, [v_source]),
          ]),
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(v_c, "mapTaskCsv", [
        @bridge.value("topic"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.checked_call(v_c, "mapTaskCsv", [
        @bridge.value("audience"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
      @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
      |> ignore
      return @bridge.object([
        ("c", v_c),
        ("raw", v_raw),
        ("dispatches", v_dispatches),
      ])
    })
  })
  v_record.val = @bridge.value((
    v_c : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_output : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(
        "Source: operating guide. Exports run nightly; the exact completion time is not stated.",
      )
    })
    let v_notes : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("Ask the owner for a measured completion window.")
    })
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.call(v_c, "beginTaskObservation", [
        @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
      ]),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.call(v_c, "editTaskObservation", [
        @bridge.value("output"),
        v_output,
      ]),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.call(v_c, "editTaskObservation", [@bridge.value("notes"), v_notes]),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.call(v_c, "saveTaskObservation", []),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.missing
  })
  v_agent.val = @bridge.object([
    ("contract_id", @bridge.value("moonsuite.agent-passport.v1")),
    ("source_kind", @bridge.value("moonbook")),
    ("workspace_id", @bridge.value("book-a")),
    ("book_id", @bridge.value("source-book")),
    ("name", @bridge.value("Source Book")),
    ("version", @bridge.value("1.0.0")),
    ("status", @bridge.value("ready")),
    ("capabilities", @bridge.list([@bridge.value("Evidence")])),
  ])
  v_preset.val = @bridge.object([
    ("contract", @bridge.value("moondesk.specialist-preset.v1")),
    ("id", @bridge.value("research-writer")),
    ("revision", @bridge.value(2)),
    ("name", @bridge.value("Research writer")),
    ("purpose", @bridge.value("Explain retained sources to a chosen reader")),
    ("example", @bridge.value("Explain the operating guide to a founder")),
    (
      "book",
      @bridge.object([
        ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
        ("book_id", @bridge.get(v_agent.val, "book_id")),
        ("name", @bridge.get(v_agent.val, "name")),
        ("version", @bridge.get(v_agent.val, "version")),
      ]),
    ),
    ("capabilities", @bridge.list([])),
    ("knowledge_paths", @bridge.list([@bridge.value("wiki/reference.md")])),
    (
      "task_form",
      @bridge.object([
        ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
        (
          "template",
          @bridge.value(
            "Explain {{topic}} for {{audience}}. Cite the available source and name missing evidence.",
          ),
        ),
      ]),
    ),
  ])
  v_file.val = @bridge.value((v_source : @bridge.V, arg_1 : @bridge.V) => {
    let v_name : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("tasks.csv")
    })
    @bridge.object([
      ("name", v_name),
      (
        "size",
        @bridge.get(
          @bridge.call(
            @bridge.construct(@bridge.global("TextEncoder"), []),
            "encode",
            [v_source],
          ),
          "length",
        ),
      ),
      (
        "arrayBuffer",
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.get(
              @bridge.checked_call(
                @bridge.checked_construct(@bridge.global("TextEncoder"), []),
                "encode",
                [v_source],
              ),
              "buffer",
            )
          })
        }),
      ),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "real creator controller collects selected row responses and exports exact downstream records without dispatch",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_2553 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_2553, "c")
        let v_raw : @bridge.V = @bridge.get(group_2553, "raw")
        let v_dispatches : @bridge.V = @bridge.get(group_2553, "dispatches")
        @bridge.checked_invoke(v_record.val, [v_c]) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)])
        |> ignore
        @bridge.checked_invoke(v_record.val, [
          v_c,
          @bridge.value(
            "Measure support demand before increasing the pilot size.",
          ),
          @bridge.value("Capacity evidence is still missing."),
        ])
        |> ignore
        let v_packet : @bridge.V = @bridge.checked_call(
          v_c,
          "exportTaskResults",
          [@bridge.value("json")],
        )
        let v_data : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [@bridge.get(v_packet, "content")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_data, "contract"),
          @bridge.value("moondesk.creator-task-results.v1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_data, "observations"), "length"),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_data, "creator"),
          v_preset.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_data, "observations"),
              @bridge.text(@bridge.value(0)),
            ),
            "inputs",
          ),
          @bridge.object([
            ("topic", @bridge.value("Nightly exports")),
            ("audience", @bridge.value("Founder")),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_data, "observations"),
              @bridge.text(@bridge.value(1)),
            ),
            "row_number",
          ),
          @bridge.value(3),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_data, "observations"), "every", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.get(v_item, "matches_current_task")
            }),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_dispatches,
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", @bridge.get(@bridge.get(v_c, "state"), "records")),
            ]),
          ]),
          v_raw,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_data, "provenance"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("operator-entered"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("Object"), "hasOwn", [
            v_data,
            @bridge.value("completed"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "multiple observations preserve earlier responses and input edits flag historical bindings",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_3573 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_3573, "c")
        @bridge.checked_invoke(v_record.val, [
          v_c,
          @bridge.value("First response"),
        ])
        |> ignore
        @bridge.checked_invoke(v_record.val, [
          v_c,
          @bridge.value("Response after feedback"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Changed source"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(v_c, "taskObservationStatuses", []),
          @bridge.list([@bridge.value(false), @bridge.value(false)]),
        ])
        |> ignore
        let v_data : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.checked_call(v_c, "exportTaskResults", [
                @bridge.value("json"),
              ]),
              "content",
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.get(v_data, "observations"), "map", [
            @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "output")),
          ]),
          @bridge.list([
            @bridge.value("First response"),
            @bridge.value("Response after feedback"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_data, "observations"),
                @bridge.text(@bridge.value(0)),
              ),
              "inputs",
            ),
            "topic",
          ),
          @bridge.value("Nightly exports"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_invoke(v_record.val, [
          v_c,
          @bridge.value("New task response"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(v_c, "taskObservationStatuses", []),
          @bridge.list([
            @bridge.value(false),
            @bridge.value(false),
            @bridge.value(true),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "resetTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(v_c, "taskObservationStatuses", []),
          @bridge.list([
            @bridge.value(true),
            @bridge.value(true),
            @bridge.value(false),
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
      "task changes during editing retain unsaved response and refuse to misbind it",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_4419 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_4419, "c")
        @bridge.checked_call(v_c, "beginTaskObservation", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskObservation", [
          @bridge.value("output"),
          @bridge.value("Pending result"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Different"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "saveTaskObservation", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("task changed"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "resultEditor",
            ),
            "output",
          ),
          @bridge.value("Pending result"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
            "observations",
          ),
          @bridge.missing,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "exportTaskResults", [@bridge.value("json")]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "cancelTaskObservation", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_invoke(v_record.val, [v_c]) |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "selected task-file bytes enter captured brief explicitly and changes retain historical responses",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_5072 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_5072, "c")
        @bridge.resolve(
          @bridge.checked_call(v_c, "addTaskFile", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.value("Private selected evidence"),
              @bridge.value("evidence.txt"),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_invoke(v_record.val, [v_c]) |> ignore
        let v_result : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.checked_call(v_c, "exportTaskResults", [
                @bridge.value("json"),
              ]),
              "content",
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_result, "observations"),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Private selected evidence"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "removeTaskFile", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(v_c, "taskObservationStatuses", []),
          @bridge.list([@bridge.value(false)]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.checked_call(v_c, "exportTaskResults", [
              @bridge.value("markdown"),
            ]),
            "content",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Historical observation"),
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
      "invalid mappings and incomplete rows remain errors and never gain observed-success labels",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_5645 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, [
            @bridge.value(
              "Topic,Audience\nNightly exports,Founder\nMissing\n,Reader",
            ),
          ]),
        )
        let v_c : @bridge.V = @bridge.get(group_5645, "c")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "beginTaskObservation", [@bridge.value(1)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "beginTaskObservation", [@bridge.value(2)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_invoke(v_record.val, [v_c]) |> ignore
        @bridge.checked_call(v_c, "mapTaskCsv", [
          @bridge.value("topic"),
          @bridge.null_value,
        ])
        |> ignore
        let v_data : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.checked_call(v_c, "exportTaskResults", [
                @bridge.value("json"),
              ]),
              "content",
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_data, "observations"),
              @bridge.text(@bridge.value(0)),
            ),
            "matches_current_task",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_data, "observations"),
                @bridge.text(@bridge.value(0)),
              ),
              "current_input_errors",
            ),
            "join",
            [@bridge.value(" ")],
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Map topic"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_data, "observations"),
                @bridge.text(@bridge.value(0)),
              ),
              "output",
            ),
            "startsWith",
            [@bridge.value("Source:")],
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "spreadsheet-safe CSV encodes formula-looking, multiline and Unicode strings losslessly",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_6267 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_6267, "c")
        let v_output : @bridge.V = @bridge.value(
          "=HYPERLINK(\"https://example.invalid\")\r\n +CMD 海😀",
        )
        let v_notes : @bridge.V = @bridge.value("\t@SUM(1,2)\n\"quoted\"")
        @bridge.checked_invoke(v_record.val, [v_c, v_output, v_notes]) |> ignore
        let v_csv : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "parseTaskCsv"),
          [
            @bridge.get(
              @bridge.checked_call(v_c, "exportTaskResults", [
                @bridge.value("csv"),
              ]),
              "content",
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_csv, "rows"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_csv, "rows"),
                  @bridge.text(@bridge.value(0)),
                ),
                "cells",
              ),
              @bridge.text(@bridge.value(5)),
            ),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.value("\""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_csv, "rows"),
                  @bridge.text(@bridge.value(0)),
                ),
                "cells",
              ),
              @bridge.text(@bridge.value(5)),
            ),
          ]),
          v_output,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_csv, "rows"),
                  @bridge.text(@bridge.value(0)),
                ),
                "cells",
              ),
              @bridge.text(@bridge.value(6)),
            ),
          ]),
          v_notes,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_csv, "rows"),
                  @bridge.text(@bridge.value(0)),
                ),
                "cells",
              ),
              @bridge.text(@bridge.value(3)),
            ),
          ]),
          @bridge.object([
            ("topic", @bridge.value("Nightly exports")),
            ("audience", @bridge.value("Founder")),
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
      "Markdown uses literal fences and preserves exact observed markup without evaluating it",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_6900 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_6900, "c")
        let v_output : @bridge.V = @bridge.value(
          "<script>unsafe()</script>\r\n```````\n# fake heading",
        )
        @bridge.checked_invoke(v_record.val, [v_c, v_output]) |> ignore
        let v_packet : @bridge.V = @bridge.checked_call(
          v_c,
          "exportTaskResults",
          [@bridge.value("markdown")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_packet, "content"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("````````text"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(@bridge.get(v_packet, "content"), "includes", [
            v_output,
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_packet, "content"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("not provider receipts"),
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
      "blank, invalid Unicode, NUL, oversize and excess observations preserve current work",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_7327 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_7327, "c")
        @bridge.checked_call(v_c, "beginTaskObservation", [@bridge.value(0)])
        |> ignore
        for
          item_7380 in @bridge.entries(
            @bridge.list([
              @bridge.value(""),
              @bridge.value(" "),
              @bridge.call(@bridge.global("String"), "fromCharCode", [
                @bridge.value(55296),
              ]),
              @bridge.value("bad\u{0000}text"),
            ]),
          ) {
          let v_output : @bridge.V = item_7380
          @bridge.checked_call(v_c, "editTaskObservation", [
            @bridge.value("output"),
            v_output,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "saveTaskObservation", []),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "observations",
            ),
            @bridge.missing,
          ])
          |> ignore
        }
        @bridge.checked_call(v_c, "editTaskObservation", [
          @bridge.value("output"),
          @bridge.value("Kept"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "editTaskObservation", [
            @bridge.value("output"),
            @bridge.checked_call(@bridge.value("x"), "repeat", [
              @bridge.value(16385),
            ]),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "resultEditor",
            ),
            "output",
          ),
          @bridge.value("Kept"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "saveTaskObservation", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_one : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
            "observations",
          ),
          @bridge.text(@bridge.value(0)),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "appendTaskObservation"), [
              {
                let object_7884 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_7884,
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
                ])
                |> ignore
                @bridge.put(
                  object_7884,
                  "observations",
                  @bridge.call(
                    @bridge.invoke(@bridge.global("Array"), [@bridge.value(100)]),
                    "fill",
                    [v_one],
                  ),
                )
                |> ignore
                object_7884
              },
              v_one,
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("100 observations"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "appendTaskObservation"), [
              {
                let object_8010 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_8010,
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
                ])
                |> ignore
                @bridge.put(
                  object_8010,
                  "observations",
                  @bridge.call(
                    @bridge.invoke(@bridge.global("Array"), [@bridge.value(99)]),
                    "fill",
                    [
                      {
                        let object_8057 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_8057, v_one,
                        ])
                        |> ignore
                        @bridge.put(
                          object_8057,
                          "brief",
                          @bridge.call(@bridge.value("x"), "repeat", [
                            @bridge.value(48000),
                          ]),
                        )
                        |> ignore
                        object_8057
                      },
                    ],
                  ),
                )
                |> ignore
                object_8010
              },
              v_one,
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("4 MiB"),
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
      "checkpoint remains input-only and failed downloads preserve exact observations",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_8226 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_8226, "c")
        @bridge.checked_invoke(v_record.val, [v_c]) |> ignore
        let v_before : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "observations",
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "exportTaskResults", [
            @bridge.value("json"),
            @bridge.value(() => {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value("Download denied"),
                ]),
              )
            }),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Download denied"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "observations",
            ),
          ]),
          v_before,
        ])
        |> ignore
        let v_checkpoint : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.checked_call(v_c, "exportTaskCheckpoint", []),
              "content",
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("Object"), "hasOwn", [
            v_checkpoint,
            @bridge.value("observations"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "exportTaskResults", [
            @bridge.value("unknown"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "close", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "saveTaskObservation", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "exportTaskResults", [@bridge.value("json")]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "observations",
            ),
          ]),
          v_before,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "sample journey exports practical two-row creator outputs through production entry",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_9020 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_9020, "c")
        @bridge.checked_invoke(v_record.val, [v_c]) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)])
        |> ignore
        @bridge.checked_invoke(v_record.val, [
          v_c,
          @bridge.value(
            "Measure support demand and staffing before expanding to twelve teams.",
          ),
          @bridge.value(
            "Review the observed capacity before proposing a creator revision.",
          ),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "env"),
                  "MOONDESK_RESULTS_SAMPLE",
                ),
                @bridge.value("1"),
              ),
            ),
          ) {
          @bridge.checked_call(@bridge.global("console"), "log", [
            @bridge.add(
              @bridge.value("TASK_RESULTS_SAMPLE="),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  (
                    "json",
                    @bridge.checked_call(@bridge.global("JSON"), "parse", [
                      @bridge.get(
                        @bridge.checked_call(v_c, "exportTaskResults", [
                          @bridge.value("json"),
                        ]),
                        "content",
                      ),
                    ]),
                  ),
                  (
                    "csv",
                    @bridge.get(
                      @bridge.checked_call(v_c, "exportTaskResults", [
                        @bridge.value("csv"),
                      ]),
                      "content",
                    ),
                  ),
                  (
                    "markdown",
                    @bridge.get(
                      @bridge.checked_call(v_c, "exportTaskResults", [
                        @bridge.value("markdown"),
                      ]),
                      "content",
                    ),
                  ),
                ]),
              ]),
            ),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "production result downloads preserve actual Blob text, correct MIME and cleanup across formats",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_9616 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_9616, "c")
        @bridge.checked_invoke(v_record.val, [v_c]) |> ignore
        for
          item_9653 in @bridge.entries(
            @bridge.list([
              @bridge.value("json"),
              @bridge.value("csv"),
              @bridge.value("markdown"),
            ]),
          ) {
          let v_format : @bridge.V = item_9653
          let v_packet : @bridge.V = @bridge.checked_call(
            v_c,
            "exportTaskResults",
            [v_format],
          )
          let mut v_blob : @bridge.V = @bridge.missing
          let mut v_clicked : @bridge.V = @bridge.value(false)
          let mut v_removed : @bridge.V = @bridge.value(false)
          let mut v_revoked : @bridge.V = @bridge.value(false)
          let v_link : @bridge.V = @bridge.object([
            (
              "click",
              @bridge.value(() => {
                ({
                  v_clicked = @bridge.value(true)
                  v_clicked
                })
                |> ignore
                @bridge.missing
              }),
            ),
            (
              "remove",
              @bridge.value(() => {
                ({
                  v_removed = @bridge.value(true)
                  v_removed
                })
                |> ignore
                @bridge.missing
              }),
            ),
          ])
          @bridge.checked_invoke(@bridge.get(bindings, "downloadCreator"), [
            v_packet,
            @bridge.object([
              (
                "document",
                @bridge.object([
                  (
                    "body",
                    @bridge.object([
                      (
                        "append",
                        @bridge.value((v_node : @bridge.V) => {
                          @bridge.call(
                            @bridge.get(bindings, "assert"),
                            "equal",
                            [v_node, v_link],
                          )
                          |> ignore
                          @bridge.missing
                        }),
                      ),
                    ]),
                  ),
                  ("createElement", @bridge.value(() => { return v_link })),
                ]),
              ),
              (
                "URL",
                @bridge.object([
                  (
                    "createObjectURL",
                    @bridge.value((v_value : @bridge.V) => {
                      ({
                        v_blob = v_value
                        v_blob
                      })
                      |> ignore
                      return @bridge.value("blob:fixture")
                    }),
                  ),
                  (
                    "revokeObjectURL",
                    @bridge.value((v_url : @bridge.V) => {
                      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                        v_url,
                        @bridge.value("blob:fixture"),
                      ])
                      |> ignore
                      ({
                        v_revoked = @bridge.value(true)
                        v_revoked
                      })
                      |> ignore
                      @bridge.missing
                    }),
                  ),
                ]),
              ),
              ("Blob", @bridge.global("Blob")),
              (
                "later",
                @bridge.value((v_fn : @bridge.V) => @bridge.invoke(v_fn, [])),
              ),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(@bridge.checked_call(v_blob, "text", [])),
            @bridge.get(v_packet, "content"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_blob, "type"),
            @bridge.get(v_packet, "mime"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_link, "download"),
            @bridge.get(v_packet, "filename"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.and_then(@bridge.and_then(v_clicked, () => v_removed), () =>
              v_revoked),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "legacy malformed task Unicode cannot silently change in Markdown while exact JSON preserves it",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_10513 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_10513, "c")
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.call(@bridge.global("String"), "fromCharCode", [
            @bridge.value(111),
            @bridge.value(108),
            @bridge.value(100),
            @bridge.value(55296),
            @bridge.value(116),
            @bridge.value(97),
            @bridge.value(115),
            @bridge.value(107),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_invoke(v_record.val, [v_c]) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.checked_call(v_c, "exportTaskResults", [
                        @bridge.value("json"),
                      ]),
                      "content",
                    ),
                  ]),
                  "observations",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "inputs",
            ),
            "topic",
          ),
          @bridge.call(@bridge.global("String"), "fromCharCode", [
            @bridge.value(111),
            @bridge.value(108),
            @bridge.value(100),
            @bridge.value(55296),
            @bridge.value(116),
            @bridge.value(97),
            @bridge.value(115),
            @bridge.value(107),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "exportTaskResults", [
            @bridge.value("markdown"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("unsupported Unicode"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
