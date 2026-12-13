///|
/// ui/rabbita-desk/specialist-task-batch.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_creator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_agent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_setup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_batch : Ref[@bridge.V] = Ref(@bridge.missing)
  v_setup.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_records : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.list([v_creator.val])
    })
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_storage : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_key : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "specialistStorageKeyFor"),
      [@bridge.value("batch-library")],
    )
    let v_values : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.list([
        @bridge.list([
          v_key,
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", v_records),
            ]),
          ]),
        ]),
      ]),
    ])
    let v_writes : @bridge.V = @bridge.list([])
    let v_dispatches : @bridge.V = @bridge.list([])
    let v_requests : @bridge.V = @bridge.list([])
    v_storage.val = @bridge.alternative(@bridge.get(v_options, "storage"), () => {
      @bridge.object([
        (
          "getItem",
          @bridge.value((v_key : @bridge.V) => {
            @bridge.or_else(@bridge.call(v_values, "get", [v_key]), () => {
              @bridge.null_value
            })
          }),
        ),
        (
          "setItem",
          @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
            @bridge.call(v_writes, "push", [v_key]) |> ignore
            @bridge.call(v_values, "set", [v_key, v_value]) |> ignore
            @bridge.missing
          }),
        ),
      ])
    })
    let mut v_serial : @bridge.V = @bridge.value(0)
    let v_c : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "createSpecialistController"),
      [
        {
          let object_1833 = @bridge.object([])
          @bridge.put(object_1833, "scope", @bridge.value("batch-library"))
          |> ignore
          @bridge.put(object_1833, "storage", v_storage.val) |> ignore
          @bridge.put(
            object_1833,
            "id",
            @bridge.value(() => {
              @bridge.add(
                @bridge.value("batch-"),
                {
                  v_serial = @bridge.add(v_serial, @bridge.value(1))
                  v_serial
                },
              )
            }),
          )
          |> ignore
          @bridge.put(
            object_1833,
            "fetch",
            @bridge.value((v_url : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.checked_call(v_requests, "push", [v_url]) |> ignore
                return @bridge.object([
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
          )
          |> ignore
          @bridge.put(
            object_1833,
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1833, v_options,
          ])
          |> ignore
          object_1833
        },
      ],
    )
    return @bridge.object([
      ("c", v_c),
      ("storage", v_storage.val),
      ("key", v_key),
      ("writes", v_writes),
      ("dispatches", v_dispatches),
      ("requests", v_requests),
    ])
  })
  v_open.val = @bridge.value((v_h : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_id : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.get(v_creator.val, "id")
      })
      @bridge.resolve(@bridge.checked_call(@bridge.get(v_h, "c"), "open", []))
      |> ignore
      @bridge.checked_call(@bridge.get(v_h, "c"), "reopen", [v_id]) |> ignore
      return @bridge.get(v_h, "c")
    })
  })
  v_batch.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_h : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.checked_invoke(v_setup.val, [])
      })
      let v_source : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(
          "﻿Reader,Subject,Unused\r\nFounder,,private original column\r\nAnalyst,\"001.00, quoted\",=1+2\r\nwrong-width",
        )
      })
      let v_c : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_open.val, [v_h]),
      )
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_c, "importTaskCsv", [
            @bridge.checked_invoke(v_file.val, [
              v_source,
              @bridge.value("original.csv"),
            ]),
          ]),
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(v_c, "mapTaskCsv", [
        @bridge.value("topic"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.checked_call(v_c, "mapTaskCsv", [
        @bridge.value("audience"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
      @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
      |> ignore
      @bridge.checked_call(v_c, "editTaskCsvRowInput", [
        @bridge.value("topic"),
        @bridge.value("<b>literal</b> $& {{audience}}"),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []),
        @bridge.value(true),
      ])
      |> ignore
      return v_h
    })
  })
  let v_copy : @bridge.V = @bridge.value((v_value : @bridge.V) => {
    @bridge.invoke(@bridge.global("structuredClone"), [v_value])
  })
  v_creator.val = @bridge.object([
    ("contract", @bridge.value("moondesk.specialist-preset.v1")),
    ("id", @bridge.value("analyst")),
    ("revision", @bridge.value(4)),
    ("name", @bridge.value("Analyst")),
    ("purpose", @bridge.value("Compare evidence")),
    ("example", @bridge.value("Compare Q3")),
    (
      "book",
      @bridge.object([
        ("workspace_id", @bridge.value("book-a")),
        ("book_id", @bridge.value("source-book")),
        ("name", @bridge.value("Source Book")),
        ("version", @bridge.value("1.0.0")),
      ]),
    ),
    ("capabilities", @bridge.list([@bridge.value("Evidence")])),
    ("knowledge_paths", @bridge.list([@bridge.value("raw/report.md")])),
    (
      "task_form",
      @bridge.object([
        ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
        ("template", @bridge.value("Compare {{topic}} for {{audience}}.")),
      ]),
    ),
  ])
  v_agent.val = {
    let object_779 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [
      object_779,
      @bridge.get(v_creator.val, "book"),
    ])
    |> ignore
    @bridge.put(
      object_779,
      "contract_id",
      @bridge.value("moonsuite.agent-passport.v1"),
    )
    |> ignore
    @bridge.put(object_779, "source_kind", @bridge.value("moonbook")) |> ignore
    @bridge.put(object_779, "status", @bridge.value("ready")) |> ignore
    @bridge.put(
      object_779,
      "capabilities",
      @bridge.list([@bridge.value("Evidence")]),
    )
    |> ignore
    object_779
  }
  v_file.val = @bridge.value((v_content : @bridge.V, arg_1 : @bridge.V) => {
    let v_name : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("tasks.creator-tasks.json")
    })
    let v_bytes : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(v_content)),
            @bridge.value("string"),
          ),
        ),
      ) {
      @bridge.call(
        @bridge.construct(@bridge.global("TextEncoder"), []),
        "encode",
        [v_content],
      )
    } else {
      v_content
    }
    return @bridge.object([
      ("name", v_name),
      ("size", @bridge.get(v_bytes, "byteLength")),
      (
        "arrayBuffer",
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.checked_call(@bridge.get(v_bytes, "buffer"), "slice", [
              @bridge.get(v_bytes, "byteOffset"),
              @bridge.add(
                @bridge.get(v_bytes, "byteOffset"),
                @bridge.get(v_bytes, "byteLength"),
              ),
            ])
          })
        }),
      ),
    ])
  })
  let v_deferred : @bridge.V = @bridge.value(() => {
    let mut v_resolve : @bridge.V = @bridge.missing
    let mut v_reject : @bridge.V = @bridge.missing
    let v_promise : @bridge.V = @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_yes : @bridge.V, v_no : @bridge.V) => {
        ({
          v_resolve = v_yes
          v_resolve
        })
        |> ignore
        ({
          v_reject = v_no
          v_reject
        })
        |> ignore
        @bridge.missing
      }),
    ])
    return @bridge.object([
      ("promise", v_promise),
      ("resolve", v_resolve),
      ("reject", v_reject),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "checkpoint survives a fresh controller and restores exact cells, mapped corrections and a freshly reviewed one-row brief",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, []),
        )
        v_c.val = @bridge.get(v_h, "c")
        let v_original : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
        ])
        @bridge.checked_call(v_c.val, "editTaskInput", [
          @bridge.value("topic"),
          @bridge.value("manual-private"),
        ])
        |> ignore
        @bridge.checked_call(v_c.val, "editTaskInput", [
          @bridge.value("audience"),
          @bridge.value("manual-reader"),
        ])
        |> ignore
        @bridge.checked_call(v_c.val, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        let v_expected : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
              "inspected",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "brief",
        )
        let v_packet : @bridge.V = @bridge.checked_call(
          v_c.val,
          "exportTaskCheckpoint",
          [],
        )
        let v_data : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [@bridge.get(v_packet, "content")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_data, "contract"),
          @bridge.get(bindings, "taskBatchContract"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_packet, "filename"),
          @bridge.value("Analyst-r4.creator-tasks.json"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_data, "csv"), "source"),
          @bridge.get(v_original, "source"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_data, "mapping"),
          @bridge.object([
            ("topic", @bridge.value(1)),
            ("audience", @bridge.value(0)),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_data, "corrections"),
          @bridge.get(v_original, "corrections"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_data, "creator"),
          v_creator.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(v_packet, "content"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "manual-private|manual-reader|inspected|selected|pending|prepared|batch-library",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_fresh : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([]),
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        let v_resumed : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_open.val, [v_fresh]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_resumed, "importTaskCheckpoint", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.get(v_packet, "content"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_resumed, "state"), "csv"),
            "rows",
          ),
          @bridge.get(v_original, "rows"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_resumed, "state"), "csv"),
            "headers",
          ),
          @bridge.get(v_original, "headers"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_resumed, "state"), "csv"),
            "inspected",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_resumed, "state"), "csv"),
            "selected",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_resumed, "prepareTaskCsvRow", []),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_resumed, "inspectTaskCsv", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_resumed, "state"), "csv"),
                  "inspected",
                ),
                @bridge.text(@bridge.value(2)),
              ),
              "errors",
            ),
            "join",
            [@bridge.value(" ")],
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Expected 3 cells"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_resumed, "state"), "csv"),
                  "inspected",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "originalValues",
            ),
            "topic",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(v_resumed, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_resumed, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          v_expected,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_resumed, "prepareTaskCsvRow", []),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_fresh, "dispatches"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_fresh, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.value("prepare-specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_fresh, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          v_expected,
        ])
        |> ignore
        @bridge.checked_call(v_resumed, "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "request_id",
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_fresh, "dispatches"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      @bridge.text(@bridge.value(3)),
                    ),
                  ]),
                  "request_id",
                ),
              ),
              ("message", @bridge.value("Finish unsent Code work first.")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_resumed, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("unsent Code"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_resumed, "state"), "csv"),
            "corrections",
          ),
          @bridge.get(v_original, "corrections"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "writes"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_fresh, "writes"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "dispatches"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "partial column mapping and original invalid values can be checkpointed without inventing readiness",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_open.val, [v_h]),
        )
        @bridge.resolve(
          @bridge.checked_call(v_c, "importTaskCsv", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.add(
                @bridge.add(
                  @bridge.value("A,B\n,\n"),
                  @bridge.checked_call(@bridge.value("x"), "repeat", [
                    @bridge.value(4001),
                  ]),
                ),
                @bridge.value(",reader"),
              ),
              @bridge.value("unfinished.csv"),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_c, "mapTaskCsv", [
          @bridge.value("topic"),
          @bridge.value(0),
        ])
        |> ignore
        let v_packet : @bridge.V = @bridge.checked_call(
          v_c,
          "exportTaskCheckpoint",
          [],
        )
        @bridge.checked_call(v_c, "clearTaskCsv", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "importTaskCheckpoint", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.get(v_packet, "content"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "mapping"),
          @bridge.object([("topic", @bridge.value(0))]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "inspectTaskCsv", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "mapTaskCsv", [
          @bridge.value("audience"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "inspectTaskCsv", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "inspected",
            ),
            "every",
            [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_row, "errors"), "length"),
                    @bridge.value(0),
                    ">",
                  ),
                )
              }),
            ],
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "dispatches"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "save blocks pending edits and download failures without discarding corrections or claiming a disk write",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, []),
        )
        v_c.val = @bridge.get(v_h, "c")
        let v_before : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
        ])
        @bridge.checked_call(v_c.val, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c.val, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("not applied"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c.val, "exportTaskCheckpoint", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Apply or cancel"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c.val, "cancelTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
            "corrections",
          ),
          @bridge.get(v_before, "corrections"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c.val, "exportTaskCheckpoint", [
            @bridge.value(() => {
              return @bridge.throw_error(
                @bridge.invoke(@bridge.global("Error"), [
                  @bridge.value("Download unavailable"),
                ]),
              )
            }),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Download unavailable"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
            "corrections",
          ),
          @bridge.get(v_before, "corrections"),
        ])
        |> ignore
        let v_packets : @bridge.V = @bridge.list([])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_c.val, "exportTaskCheckpoint", [
            @bridge.value((v_packet : @bridge.V) => {
              @bridge.call(v_packets, "push", [v_packet])
            }),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_packets, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("download requested"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("saved to disk"),
            @bridge.value("i"),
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
      "task-only files and unrelated legacy state never leave through checkpoint export and cannot silently enter restore",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_record : @bridge.V = {
          let object_6778 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_6778,
            @bridge.checked_invoke(v_copy, [v_creator.val]),
          ])
          |> ignore
          @bridge.put(
            object_6778,
            "ignored_legacy",
            @bridge.object([("token", @bridge.value("legacy-private-token"))]),
          )
          |> ignore
          object_6778
        }
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, [
            @bridge.checked_invoke(v_setup.val, [@bridge.list([v_record])]),
          ]),
        )
        v_c.val = @bridge.get(v_h, "c")
        @bridge.resolve(
          @bridge.checked_call(v_c.val, "addTaskFile", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.value("task-only-private-text"),
              @bridge.value("private.txt"),
            ]),
          ]),
        )
        |> ignore
        let v_packet : @bridge.V = @bridge.checked_call(
          v_c.val,
          "exportTaskCheckpoint",
          [],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(v_packet, "content"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "legacy-private-token|task-only-private-text|private.txt",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        let v_prior : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
        ])
        let v_files : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c.val, "state"), "taskFiles"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c.val, "importTaskCheckpoint", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.get(v_packet, "content"),
              ]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Clear task-only files"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
          v_prior,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c.val, "state"), "taskFiles"),
          v_files,
        ])
        |> ignore
        @bridge.checked_call(v_c.val, "clearTaskFiles", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c.val, "importTaskCheckpoint", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.get(v_packet, "content"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c.val, "state"), "taskFiles"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c.val, "state"), "created"),
          v_record,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "every creator identity, template and composition snapshot must match instead of being adopted from a checkpoint",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_stage : @bridge.V = @bridge.value((v_id : @bridge.V) => {
          let object_7726 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_7726,
            @bridge.invoke(v_copy, [v_creator.val]),
          ])
          |> ignore
          @bridge.put(object_7726, "id", v_id) |> ignore
          @bridge.put(object_7726, "name", v_id) |> ignore
          object_7726
        })
        let v_record : @bridge.V = {
          let object_7779 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_7779,
            @bridge.checked_invoke(v_copy, [v_creator.val]),
          ])
          |> ignore
          @bridge.put(
            object_7779,
            "composition",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-composition.v1")),
              (
                "stages",
                @bridge.list([
                  @bridge.object([
                    (
                      "source",
                      @bridge.checked_invoke(v_stage, [@bridge.value("one")]),
                    ),
                    ("handoff", @bridge.value("Cite evidence")),
                  ]),
                  @bridge.object([
                    (
                      "source",
                      @bridge.checked_invoke(v_stage, [@bridge.value("two")]),
                    ),
                    ("handoff", @bridge.value("Review claims")),
                  ]),
                ]),
              ),
            ]),
          )
          |> ignore
          object_7779
        }
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, [
            @bridge.checked_invoke(v_setup.val, [@bridge.list([v_record])]),
          ]),
        )
        v_c.val = @bridge.get(v_h, "c")
        let v_packet : @bridge.V = @bridge.checked_call(
          v_c.val,
          "exportTaskCheckpoint",
          [],
        )
        let v_before : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
        ])
        for
          item_8094 in @bridge.entries(
            @bridge.list([
              @bridge.value((v_r : @bridge.V) => {
                @bridge.put(v_r, "id", @bridge.value("other"))
              }),
              @bridge.value((v_r : @bridge.V) => {
                let prior = @bridge.get(v_r, "revision")
                @bridge.put(
                  v_r,
                  "revision",
                  @bridge.add(@bridge.get(v_r, "revision"), @bridge.value(1)),
                )
                |> ignore
                prior
              }),
              @bridge.value((v_r : @bridge.V) => {
                @bridge.put(
                  @bridge.get(v_r, "book"),
                  "version",
                  @bridge.value("2.0.0"),
                )
              }),
              @bridge.value((v_r : @bridge.V) => {
                @bridge.put(
                  @bridge.get(v_r, "task_form"),
                  "template",
                  @bridge.add(
                    @bridge.get(@bridge.get(v_r, "task_form"), "template"),
                    @bridge.value(" revised"),
                  ),
                )
              }),
              @bridge.value((v_r : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_r, "composition"), "stages"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "source",
                  ),
                  "purpose",
                  @bridge.value("Changed source"),
                )
              }),
              @bridge.value((v_r : @bridge.V) => {
                @bridge.call(
                  @bridge.get(@bridge.get(v_r, "composition"), "stages"),
                  "reverse",
                  [],
                )
              }),
              @bridge.value((v_r : @bridge.V) => {
                @bridge.put(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_r, "composition"), "stages"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "handoff",
                  @bridge.value("New handoff"),
                )
              }),
            ]),
          ) {
          let v_mutate : @bridge.V = item_8094
          let v_data : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "parse",
            [@bridge.get(v_packet, "content")],
          )
          @bridge.checked_invoke(v_mutate, [@bridge.get(v_data, "creator")])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_c.val, "importTaskCheckpoint", [
                @bridge.checked_invoke(v_file.val, [
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    v_data,
                  ]),
                ]),
              ]),
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(@bridge.get(v_c.val, "state"), "status"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("exact saved creator|invalid creator definition"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
            v_before,
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c.val, "importTaskCheckpoint", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.get(v_packet, "content"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
              "creator",
            ),
            "composition",
          ),
          @bridge.get(v_record, "composition"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c.val, "state"), "records"),
          @bridge.list([v_record]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "writes"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "unknown fields, authority hints, malformed mappings and out-of-range or invalid corrections are rejected atomically",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, []),
        )
        v_c.val = @bridge.get(v_h, "c")
        let v_packet : @bridge.V = @bridge.checked_call(
          v_c.val,
          "exportTaskCheckpoint",
          [],
        )
        let v_before : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
        ])
        let v_mutations : @bridge.V = @bridge.list([
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(v_d, "contract", @bridge.value("other"))
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(v_d, "prepared", @bridge.value(true))
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_d, "creator"),
              "authority",
              @bridge.value("grant"),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_d, "csv"),
              "filename",
              @bridge.value("extra"),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(@bridge.get(v_d, "csv"), "source", @bridge.value("bad"))
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_d, "mapping"),
              "unknown",
              @bridge.value(0),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_d, "mapping"),
              "topic",
              @bridge.value("1"),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(@bridge.get(v_d, "mapping"), "topic", @bridge.value(3))
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.remove(@bridge.get(v_d, "mapping"), "topic")
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_d, "corrections"),
              @bridge.text(@bridge.value("99")),
              @bridge.get(
                @bridge.get(v_d, "corrections"),
                @bridge.text(@bridge.value("0")),
              ),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_d, "corrections"),
              @bridge.text(@bridge.value("00")),
              @bridge.get(
                @bridge.get(v_d, "corrections"),
                @bridge.text(@bridge.value("0")),
              ),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_d, "corrections"),
              @bridge.text(@bridge.value("2")),
              @bridge.get(
                @bridge.get(v_d, "corrections"),
                @bridge.text(@bridge.value("0")),
              ),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(v_d, "corrections"),
                @bridge.text(@bridge.value("0")),
              ),
              "unknown",
              @bridge.value("bad"),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(v_d, "corrections"),
                @bridge.text(@bridge.value("0")),
              ),
              "topic",
              @bridge.value(""),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(v_d, "corrections"),
                @bridge.text(@bridge.value("0")),
              ),
              "topic",
              @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(4001)]),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(
                @bridge.get(v_d, "corrections"),
                @bridge.text(@bridge.value("0")),
              ),
              "topic",
              @bridge.value("\u{0000}"),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_d, "corrections"),
              @bridge.text(@bridge.value("0")),
              @bridge.list([]),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_d, "corrections"),
              @bridge.text(@bridge.value("0")),
              @bridge.object([("topic", @bridge.value("value"))]),
            )
          }),
          @bridge.value((v_d : @bridge.V) => {
            @bridge.put(
              v_d,
              "corrections",
              @bridge.call(@bridge.global("JSON"), "parse", [
                @bridge.value(
                  "{\"__proto__\":{\"topic\":\"evil\",\"audience\":\"reader\"}}",
                ),
              ]),
            )
          }),
        ])
        for item_9890 in @bridge.entries(v_mutations) {
          let v_mutate : @bridge.V = item_9890
          let v_data : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "parse",
            [@bridge.get(v_packet, "content")],
          )
          @bridge.checked_invoke(v_mutate, [v_data]) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_c.val, "importTaskCheckpoint", [
                @bridge.checked_invoke(v_file.val, [
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    v_data,
                  ]),
                ]),
              ]),
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
            v_before,
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "writes"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "dispatches"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "strict UTF-8, real read size, JSON and file failures retain existing work and report the error",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, []),
        )
        v_c.val = @bridge.get(v_h, "c")
        let v_before : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
        ])
        for
          item_10365 in @bridge.entries(
            @bridge.list([
              @bridge.checked_invoke(v_file.val, [
                @bridge.checked_construct(@bridge.global("Uint8Array"), [
                  @bridge.list([@bridge.value(192), @bridge.value(128)]),
                ]),
              ]),
              @bridge.checked_invoke(v_file.val, [@bridge.value("{bad")]),
              @bridge.object([
                (
                  "size",
                  @bridge.add(
                    @bridge.get(bindings, "taskBatchByteLimit"),
                    @bridge.value(1),
                  ),
                ),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    return @bridge.throw_error(
                      @bridge.invoke(@bridge.global("Error"), [
                        @bridge.value("must not read"),
                      ]),
                    )
                  }),
                ),
              ]),
              @bridge.object([
                ("size", @bridge.value(0)),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      @bridge.get(
                        @bridge.checked_construct(
                          @bridge.global("Uint8Array"),
                          [
                            @bridge.add(
                              @bridge.get(bindings, "taskBatchByteLimit"),
                              @bridge.value(1),
                            ),
                          ],
                        ),
                        "buffer",
                      )
                    })
                  }),
                ),
              ]),
              @bridge.object([
                ("size", @bridge.value(1)),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      return @bridge.invalid(
                        @bridge.checked_invoke(@bridge.global("Error"), [
                          @bridge.value("read failed"),
                        ]),
                      )
                    })
                  }),
                ),
              ]),
            ]),
          ) {
          let v_input : @bridge.V = item_10365
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_c.val, "importTaskCheckpoint", [v_input]),
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
            v_before,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_c.val, "state"), "csvLoading"),
            @bridge.value(false),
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
      "cross-window creator changes before or during read block restoration without overwriting the working batch",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, []),
        )
        v_c.val = @bridge.get(v_h, "c")
        let v_packet : @bridge.V = @bridge.checked_call(
          v_c.val,
          "exportTaskCheckpoint",
          [],
        )
        let v_before : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
        ])
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "storage"),
          "getItem",
          [@bridge.get(v_h, "key")],
        )
        @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
          @bridge.get(v_h, "key"),
          @bridge.add(v_raw, @bridge.value(" ")),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c.val, "importTaskCheckpoint", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.get(v_packet, "content"),
              ]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("changed"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
          @bridge.get(v_h, "key"),
          v_raw,
        ])
        |> ignore
        let v_slow : @bridge.V = @bridge.checked_invoke(v_deferred, [])
        let v_pending : @bridge.V = @bridge.checked_call(
          v_c.val,
          "importTaskCheckpoint",
          [
            @bridge.object([
              ("size", @bridge.value(1)),
              (
                "arrayBuffer",
                @bridge.value(() => @bridge.get(v_slow, "promise")),
              ),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
          @bridge.get(v_h, "key"),
          @bridge.add(v_raw, @bridge.value(" ")),
        ])
        |> ignore
        @bridge.checked_call(v_slow, "resolve", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_construct(@bridge.global("TextEncoder"), []),
              "encode",
              [@bridge.get(v_packet, "content")],
            ),
            "buffer",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(v_pending),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("changed"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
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
      "latest checkpoint or CSV read wins and stale failures cannot replace new data or status",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, []),
        )
        v_c.val = @bridge.get(v_h, "c")
        let v_packet : @bridge.V = @bridge.checked_call(
          v_c.val,
          "exportTaskCheckpoint",
          [],
        )
        let v_slow : @bridge.V = @bridge.checked_invoke(v_deferred, [])
        let v_pending : @bridge.V = @bridge.checked_call(
          v_c.val,
          "importTaskCheckpoint",
          [
            @bridge.object([
              ("size", @bridge.value(1)),
              (
                "arrayBuffer",
                @bridge.value(() => @bridge.get(v_slow, "promise")),
              ),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c.val, "importTaskCsv", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.value("A,B\nNew,Data"),
                @bridge.value("new.csv"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        let v_before : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
        ])
        v_status.val = @bridge.get(@bridge.get(v_c.val, "state"), "status")
        @bridge.checked_call(v_slow, "reject", [
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value("old failure"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(v_pending),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
          v_before,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          v_status.val,
        ])
        |> ignore
        let v_slow_csv : @bridge.V = @bridge.checked_invoke(v_deferred, [])
        let v_csv_pending : @bridge.V = @bridge.checked_call(
          v_c.val,
          "importTaskCsv",
          [
            @bridge.object([
              ("size", @bridge.value(1)),
              (
                "arrayBuffer",
                @bridge.value(() => @bridge.get(v_slow_csv, "promise")),
              ),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c.val, "importTaskCheckpoint", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.get(v_packet, "content"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(v_slow_csv, "resolve", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_construct(@bridge.global("TextEncoder"), []),
              "encode",
              [@bridge.value("A\nlate")],
            ),
            "buffer",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(v_csv_pending),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c.val, "state"), "csv"), "name"),
          @bridge.value("original.csv"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Close, Clear, creator revision and switching cancel pending restores",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_12603 in @bridge.entries(
            @bridge.list([
              @bridge.value("close"),
              @bridge.value("clearTaskCsv"),
              @bridge.value("revise"),
              @bridge.value("reopen"),
              @bridge.value("newDraft"),
            ]),
          ) {
          let v_action : @bridge.V = item_12603
          let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_h : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_batch.val, []),
          )
          v_c.val = @bridge.get(v_h, "c")
          let v_packet : @bridge.V = @bridge.checked_call(
            v_c.val,
            "exportTaskCheckpoint",
            [],
          )
          let v_slow : @bridge.V = @bridge.checked_invoke(v_deferred, [])
          let v_pending : @bridge.V = @bridge.checked_call(
            v_c.val,
            "importTaskCheckpoint",
            [
              @bridge.object([
                ("size", @bridge.value(1)),
                (
                  "arrayBuffer",
                  @bridge.value(() => @bridge.get(v_slow, "promise")),
                ),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_action, @bridge.value("reopen"))),
            ) {
            @bridge.checked_call(v_c.val, "reopen", [
              @bridge.get(v_creator.val, "id"),
            ])
            |> ignore
          } else {
            @bridge.checked_call(v_c.val, @bridge.text(v_action), []) |> ignore
          }
          let v_before : @bridge.V = @bridge.checked_invoke(v_copy, [
            @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
          ])
          v_status.val = @bridge.get(@bridge.get(v_c.val, "state"), "status")
          @bridge.checked_call(v_slow, "resolve", [
            @bridge.get(
              @bridge.checked_call(
                @bridge.checked_construct(@bridge.global("TextEncoder"), []),
                "encode",
                [@bridge.get(v_packet, "content")],
              ),
              "buffer",
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(v_pending),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
            v_before,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_c.val, "state"), "status"),
            v_status.val,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_c.val, "state"), "csvLoading"),
            @bridge.value(false),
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
      "task-file reads appearing during restore keep both existing batch and newly selected file",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, []),
        )
        v_c.val = @bridge.get(v_h, "c")
        let v_packet : @bridge.V = @bridge.checked_call(
          v_c.val,
          "exportTaskCheckpoint",
          [],
        )
        let v_before : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
        ])
        let v_slow : @bridge.V = @bridge.checked_invoke(v_deferred, [])
        let v_pending : @bridge.V = @bridge.checked_call(
          v_c.val,
          "importTaskCheckpoint",
          [
            @bridge.object([
              ("size", @bridge.value(1)),
              (
                "arrayBuffer",
                @bridge.value(() => @bridge.get(v_slow, "promise")),
              ),
            ]),
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(v_c.val, "addTaskFile", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.value("selected while restoring"),
              @bridge.value("new.txt"),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_slow, "resolve", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_construct(@bridge.global("TextEncoder"), []),
              "encode",
              [@bridge.get(v_packet, "content")],
            ),
            "buffer",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(v_pending),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Task-only files changed"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(@bridge.get(v_c.val, "state"), "csv"), "rows"),
          @bridge.get(v_before, "rows"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c.val, "state"), "csv"),
            "corrections",
          ),
          @bridge.get(v_before, "corrections"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c.val, "state"), "taskFiles"),
              @bridge.text(@bridge.value(0)),
            ),
            "content",
          ),
          @bridge.value("selected while restoring"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "resumed tasks retain Book/version gates and single-flight preparation without reporting run completion",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, []),
        )
        let v_packet : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "c"),
          "exportTaskCheckpoint",
          [],
        )
        let v_fresh : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([v_creator.val]),
          @bridge.object([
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
                            (
                              "agents",
                              @bridge.list([
                                {
                                  let object_14295 = @bridge.object([])
                                  @bridge.call(
                                    @bridge.global("Object"),
                                    "assign",
                                    [object_14295, v_agent.val],
                                  )
                                  |> ignore
                                  @bridge.put(
                                    object_14295,
                                    "version",
                                    @bridge.value("2.0.0"),
                                  )
                                  |> ignore
                                  object_14295
                                },
                              ]),
                            ),
                          ])
                        })
                      }),
                    ),
                  ])
                })
              }),
            ),
          ]),
        ])
        v_c.val = @bridge.resolve(@bridge.checked_invoke(v_open.val, [v_fresh]))
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c.val, "importTaskCheckpoint", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.get(v_packet, "content"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(v_c.val, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(v_c.val, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c.val, "prepareTaskCsvRow", []),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("version changed"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_fresh, "dispatches"),
          @bridge.list([]),
        ])
        |> ignore
        let v_good : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        let v_ready : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_open.val, [v_good]),
        )
        @bridge.resolve(
          @bridge.checked_call(v_ready, "importTaskCheckpoint", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.get(v_packet, "content"),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_ready, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(v_ready, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_ready, "prepareTaskCsvRow", []),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_ready, "prepareTaskCsvRow", []),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_ready, "exportTaskCheckpoint", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_ready, "importTaskCheckpoint", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.get(v_packet, "content"),
              ]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_good, "dispatches"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(v_ready, "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "request_id",
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_good, "dispatches"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      @bridge.text(@bridge.value(3)),
                    ),
                  ]),
                  "request_id",
                ),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_ready, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Click Send"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_ready, "state"), "open"),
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
      "portable sample exercises real CSV mapping, correction, checkpoint and reinspection",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_sample : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "readFileSync"),
          [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value(
                "../../docs/samples/creator-task-checkpoint/tasks.csv",
              ),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ],
        )
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_batch.val, [
            @bridge.checked_invoke(v_setup.val, []),
            v_sample,
          ]),
        )
        let v_packet : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "c"),
          "exportTaskCheckpoint",
          [],
        )
        @bridge.checked_call(@bridge.get(v_h, "c"), "clearTaskCsv", [])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_h, "c"),
              "importTaskCheckpoint",
              [
                @bridge.checked_invoke(v_file.val, [
                  @bridge.get(v_packet, "content"),
                ]),
              ],
            ),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "inspectTaskCsv", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_h, "c"), "state"),
                    "csv",
                  ),
                  "inspected",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "errors",
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_h, "c"), "state"),
                    "csv",
                  ),
                  "inspected",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "originalValues",
            ),
            "topic",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
