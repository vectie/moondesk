///|
/// ui/rabbita-desk/specialist-task-csv.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_agent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_preset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_csv_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_imported : Ref[@bridge.V] = Ref(@bridge.missing)
  v_harness.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_records : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.list([v_preset.val])
    })
    let v_extra : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    let v_values : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.list([
        @bridge.list([
          @bridge.invoke(@bridge.get(bindings, "specialistStorageKeyFor"), [
            @bridge.value("csv-library"),
          ]),
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", v_records),
            ]),
          ]),
        ]),
      ]),
    ])
    let v_storage : @bridge.V = @bridge.object([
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
          @bridge.call(v_values, "set", [v_key, v_value])
        }),
      ),
    ])
    let mut v_agents : @bridge.V = @bridge.list([v_agent.val])
    let mut v_serial : @bridge.V = @bridge.value(0)
    let v_dispatches : @bridge.V = @bridge.list([])
    let v_requests : @bridge.V = @bridge.list([])
    let v_controller : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "createSpecialistController"),
      [
        {
          let object_1827 = @bridge.object([])
          @bridge.put(object_1827, "scope", @bridge.value("csv-library"))
          |> ignore
          @bridge.put(object_1827, "storage", v_storage) |> ignore
          @bridge.put(
            object_1827,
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
                          ("agents", v_agents),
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
            object_1827,
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          )
          |> ignore
          @bridge.put(
            object_1827,
            "id",
            @bridge.value(() => {
              @bridge.value(
                "csv-" +
                @bridge.text(
                  {
                    v_serial = @bridge.add(v_serial, @bridge.value(1))
                    v_serial
                  },
                ) +
                "",
              )
            }),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1827, v_extra,
          ])
          |> ignore
          object_1827
        },
      ],
    )
    return @bridge.object([
      ("controller", v_controller),
      ("storage", v_storage),
      ("dispatches", v_dispatches),
      ("requests", v_requests),
      (
        "setAgents",
        @bridge.value((v_next : @bridge.V) => {
          ({
            v_agents = v_next
            v_agents
          })
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_imported.val = @bridge.value((v_h : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_source : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value("Subject,Reader\n001.00,Founder\n2026-10-12,Analyst")
      })
      let v_c : @bridge.V = @bridge.get(v_h, "controller")
      @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
      @bridge.checked_call(v_c, "reopen", [@bridge.get(v_preset.val, "id")])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_c, "importTaskCsv", [
            @bridge.checked_invoke(v_csv_file.val, [v_source]),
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
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(v_c, "inspectTaskCsv", []),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)]),
        @bridge.value(true),
      ])
      |> ignore
      return v_c
    })
  })
  let v_form : @bridge.V = @bridge.object([
    ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
    (
      "template",
      @bridge.value("Compare {{topic}} for {{audience}}. Repeat {{topic}}."),
    ),
  ])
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
  let v_book : @bridge.V = @bridge.object([
    ("workspace_id", @bridge.get(v_agent.val, "workspace_id")),
    ("book_id", @bridge.get(v_agent.val, "book_id")),
    ("name", @bridge.get(v_agent.val, "name")),
    ("version", @bridge.get(v_agent.val, "version")),
  ])
  v_preset.val = @bridge.object([
    ("contract", @bridge.value("moondesk.specialist-preset.v1")),
    ("id", @bridge.value("analyst")),
    ("revision", @bridge.value(4)),
    ("name", @bridge.value("Analyst")),
    ("purpose", @bridge.value("Compare evidence")),
    ("example", @bridge.value("Compare Q3")),
    ("book", v_book),
    ("capabilities", @bridge.list([@bridge.value("Evidence")])),
    ("knowledge_paths", @bridge.list([@bridge.value("raw/report.md")])),
    ("task_form", v_form),
  ])
  let v_copy : @bridge.V = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
    ])
  })
  v_csv_file.val = @bridge.value((v_source : @bridge.V, arg_1 : @bridge.V) => {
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
      "JSONL controller rejects failed imports atomically and ignores late reads after switching creator",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        let v_before : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [@bridge.get(@bridge.get(v_c, "state"), "csv")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "importTaskJsonl", [
              @bridge.checked_invoke(v_csv_file.val, [
                @bridge.value("{\"topic\":12}"),
                @bridge.value("bad.jsonl"),
              ]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
          ]),
          v_before,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        let v_wait : @bridge.V = @bridge.checked_invoke(v_deferred, [])
        let v_source : @bridge.V = @bridge.value(
          "{\"topic\":\"fresh\",\"audience\":\"reader\"}",
        )
        let v_pending : @bridge.V = @bridge.checked_call(
          v_c,
          "importTaskJsonl",
          [
            @bridge.object([
              ("name", @bridge.value("late.jsonl")),
              ("size", @bridge.get(v_source, "length")),
              (
                "arrayBuffer",
                @bridge.value(() => @bridge.get(v_wait, "promise")),
              ),
            ]),
          ],
        )
        @bridge.checked_call(v_c, "newDraft", []) |> ignore
        @bridge.checked_call(v_wait, "resolve", [
          @bridge.get(
            @bridge.checked_call(
              @bridge.checked_construct(@bridge.global("TextEncoder"), []),
              "encode",
              [v_source],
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "csv"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(v_c, "reopen", [@bridge.get(v_preset.val, "id")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "importTaskJsonl", [
              @bridge.object([
                ("name", @bridge.value("invalid.jsonl")),
                ("size", @bridge.value(1)),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      @bridge.get(
                        @bridge.checked_construct(
                          @bridge.global("Uint8Array"),
                          [@bridge.list([@bridge.value(255)])],
                        ),
                        "buffer",
                      )
                    })
                  }),
                ),
              ]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("JSONL must be valid UTF-8"),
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
      "CSV parser preserves lexical strings, CRLF, BOM, multiline quoting, commas, escapes and literal formulas",
    ),
    @bridge.value(() => {
      let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_csv : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseTaskCsv"),
        [
          @bridge.value(
            "﻿ID,Topic,Audience\r\n00123,\"00.050, \"\"quoted\"\"\r\nline\",  Founder  \r\n=1+2,$& {{other}},FALSE\r\n",
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_csv, "headers"),
        @bridge.list([
          @bridge.value("ID"),
          @bridge.value("Topic"),
          @bridge.value("Audience"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_csv, "rows"),
        @bridge.list([
          @bridge.object([
            ("number", @bridge.value(2)),
            (
              "cells",
              @bridge.list([
                @bridge.value("00123"),
                @bridge.value("00.050, \"quoted\"\r\nline"),
                @bridge.value("  Founder  "),
              ]),
            ),
          ]),
          @bridge.object([
            ("number", @bridge.value(3)),
            (
              "cells",
              @bridge.list([
                @bridge.value("=1+2"),
                @bridge.value("$& {{other}}"),
                @bridge.value("FALSE"),
              ]),
            ),
          ]),
        ]),
      ])
      |> ignore
      v_rows.val = @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
        v_form,
        v_csv,
        @bridge.object([
          ("topic", @bridge.value(1)),
          ("audience", @bridge.value(2)),
        ]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_rows.val, @bridge.text(@bridge.value(0))),
          "task",
        ),
        @bridge.value(
          "Compare 00.050, \"quoted\"\r\nline for   Founder  . Repeat 00.050, \"quoted\"\r\nline.",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_rows.val, @bridge.text(@bridge.value(1))),
          "task",
        ),
        @bridge.value("Compare $& {{other}} for FALSE. Repeat $& {{other}}."),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
                @bridge.value("h\rvalue\r"),
              ]),
              "rows",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "cells",
        ),
        @bridge.list([@bridge.value("value")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
                @bridge.value("a,b\n\"\","),
              ]),
              "rows",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "cells",
        ),
        @bridge.list([@bridge.value(""), @bridge.value("")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "malformed CSV, blank or duplicate headers, quote ambiguity and bounds fail explicitly",
    ),
    @bridge.value(() => {
      for
        item_4514 in @bridge.entries(
          @bridge.list([
            @bridge.value(""),
            @bridge.value("\n"),
            @bridge.value("Only a header"),
            @bridge.value("a,a\nx,y"),
            @bridge.value(" a ,a\nx,y"),
            @bridge.value("a, \nx,y"),
            @bridge.add(
              @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(201)]),
              @bridge.value("\ny"),
            ),
            @bridge.value("a\n\"unfinished"),
            @bridge.value("a\nno\"quote"),
            @bridge.value("a\n\"yes\" trailing"),
            @bridge.value("a\n\u{0000}"),
          ]),
        ) {
        let v_source : @bridge.V = item_4514
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [v_source])
          }),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
            @bridge.add(
              @bridge.value("a\n"),
              @bridge.call(@bridge.value("x"), "repeat", [
                @bridge.get(@bridge.get(bindings, "taskCsvLimits"), "bytes"),
              ]),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("512 KiB"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
            @bridge.add(
              @bridge.value("a\n"),
              @bridge.call(@bridge.value("é"), "repeat", [
                @bridge.value(
                  @bridge.number(
                    @bridge.get(@bridge.get(bindings, "taskCsvLimits"), "bytes"),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ]),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("512 KiB"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
            @bridge.add(
              @bridge.call(
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.object([("length", @bridge.value(33))]),
                  @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                    @bridge.add(@bridge.value("h"), v_i)
                  }),
                ]),
                "join",
                [@bridge.value(",")],
              ),
              @bridge.value("\nx"),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("32 columns"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
            @bridge.add(
              @bridge.value("a\n"),
              @bridge.call(
                @bridge.call(
                  @bridge.invoke(@bridge.global("Array"), [@bridge.value(101)]),
                  "fill",
                  [@bridge.value("x")],
                ),
                "join",
                [@bridge.value("\n")],
              ),
            ),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("100 task rows"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
              @bridge.add(
                @bridge.value("a\n"),
                @bridge.call(
                  @bridge.call(
                    @bridge.invoke(@bridge.global("Array"), [@bridge.value(100)]),
                    "fill",
                    [@bridge.value("x")],
                  ),
                  "join",
                  [@bridge.value("\n")],
                ),
              ),
            ]),
            "rows",
          ),
          "length",
        ),
        @bridge.value(100),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "mapping is explicit, supports reordered columns and reports per-row blank, width and length errors",
    ),
    @bridge.value(() => {
      let v_csv : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseTaskCsv"),
        [
          @bridge.add(
            @bridge.value(
              "Reader,Subject\nFounder,001\n,\nOnly one\nA,B,extra\nA,",
            ),
            @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(4001)]),
          ),
        ],
      )
      for
        item_5434 in @bridge.entries(
          @bridge.list([
            @bridge.object([]),
            @bridge.object([("topic", @bridge.value(0))]),
            @bridge.object([
              ("topic", @bridge.value("1")),
              ("audience", @bridge.value(0)),
            ]),
            @bridge.object([
              ("topic", @bridge.value(1)),
              ("audience", @bridge.value(-@bridge.number(@bridge.value(1)))),
            ]),
            @bridge.call(@bridge.global("Object"), "create", [
              @bridge.object([
                ("topic", @bridge.value(1)),
                ("audience", @bridge.value(0)),
              ]),
            ]),
          ]),
        ) {
        let v_mapping : @bridge.V = item_5434
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
              v_form, v_csv, v_mapping,
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Map"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      let v_rows : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "inspectTaskCsv"),
        [
          v_form,
          v_csv,
          @bridge.object([
            ("topic", @bridge.value(1)),
            ("audience", @bridge.value(0)),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_rows, @bridge.text(@bridge.value(0))), "task"),
        @bridge.value("Compare 001 for Founder. Repeat 001."),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_rows, @bridge.text(@bridge.value(1))),
            "errors",
          ),
          "length",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.call(
          @bridge.get(
            @bridge.get(v_rows, @bridge.text(@bridge.value(2))),
            "errors",
          ),
          "join",
          [@bridge.value(" ")],
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Expected 2 cells; found 1"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.call(
          @bridge.get(
            @bridge.get(v_rows, @bridge.text(@bridge.value(3))),
            "errors",
          ),
          "join",
          [@bridge.value(" ")],
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Expected 2 cells; found 3"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.call(
          @bridge.get(
            @bridge.get(v_rows, @bridge.text(@bridge.value(4))),
            "errors",
          ),
          "join",
          [@bridge.value(" ")],
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("4,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.call(v_rows, "slice", [@bridge.value(1)]),
          "every",
          [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_row, "task"), @bridge.value("")),
              )
            }),
          ],
        ),
        @bridge.value(true),
      ])
      |> ignore
      let v_repeated : @bridge.V = {
        let object_6091 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_6091, v_form])
        |> ignore
        @bridge.put(
          object_6091,
          "template",
          @bridge.value("{{topic}}{{topic}}{{topic}}"),
        )
        |> ignore
        object_6091
      }
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
                v_repeated,
                @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
                  @bridge.add(
                    @bridge.value("Topic\n"),
                    @bridge.call(@bridge.value("x"), "repeat", [
                      @bridge.value(3000),
                    ]),
                  ),
                ]),
                @bridge.object([("topic", @bridge.value(0))]),
              ]),
              @bridge.text(@bridge.value(0)),
            ),
            "errors",
          ),
          @bridge.text(@bridge.value(0)),
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("8,000"),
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
      "saved CSV creator prepares one exact selected row and returns for another without saved changes or sending",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "storage"),
          "getItem",
          [
            @bridge.checked_invoke(
              @bridge.get(bindings, "specialistStorageKeyFor"),
              [@bridge.value("csv-library")],
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "creator",
            ),
            "revision",
          ),
          @bridge.value(4),
        ])
        |> ignore
        for
          item_6597 in @bridge.entries(
            @bridge.list([@bridge.value(0), @bridge.value(1)]),
          ) {
          let v_index : @bridge.V = item_6597
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "selectTaskCsvRow", [v_index]),
            @bridge.value(true),
          ])
          |> ignore
          let v_row : @bridge.V = @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "inspected",
            ),
            @bridge.text(v_index),
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
            @bridge.value(false),
          ])
          |> ignore
          let v_call : @bridge.V = @bridge.checked_call(
            @bridge.get(v_h, "dispatches"),
            "at",
            [@bridge.value(-@bridge.number(@bridge.value(1)))],
          )
          let v_binding : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "parse",
            [@bridge.get(v_call, @bridge.text(@bridge.value(3)))],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_call, @bridge.text(@bridge.value(0))),
            @bridge.value("prepare-specialist"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_call, @bridge.text(@bridge.value(1))),
            @bridge.get(v_agent.val, "workspace_id"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_call, @bridge.text(@bridge.value(2))),
            @bridge.get(v_row, "brief"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_call, @bridge.text(@bridge.value(2))),
            @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
              v_preset.val,
              @bridge.get(v_row, "task"),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(v_binding, "knowledge_paths"),
            @bridge.list([@bridge.value("raw/report.md")]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_binding, "library_scope"),
            @bridge.value("csv-library"),
          ])
          |> ignore
          @bridge.checked_call(v_c, "receive", [
            @bridge.value("specialist-prepared"),
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("request_id", @bridge.get(v_binding, "request_id")),
              ]),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_c, "state"), "open"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(@bridge.get(v_c, "state"), "status"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("Click Send"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "requests"),
          @bridge.checked_call(
            @bridge.checked_invoke(@bridge.global("Array"), [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
            ]),
            "fill",
            [@bridge.value("/api/desktop/agents")],
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            @bridge.checked_invoke(
              @bridge.get(bindings, "specialistStorageKeyFor"),
              [@bridge.value("csv-library")],
            ),
          ]),
          v_raw,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "created"),
            "revision",
          ),
          @bridge.value(4),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "taskValues"),
          @bridge.object([]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "saved composed snapshots and variant lineage stay pinned when sources and saved definition change",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_one : @bridge.V = {
          let object_7818 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_7818,
            @bridge.checked_invoke(v_copy, [v_preset.val]),
          ])
          |> ignore
          @bridge.put(object_7818, "id", @bridge.value("one")) |> ignore
          @bridge.put(object_7818, "name", @bridge.value("One")) |> ignore
          @bridge.put(object_7818, "revision", @bridge.value(2)) |> ignore
          object_7818
        }
        let v_two : @bridge.V = {
          let object_7882 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_7882,
            @bridge.checked_invoke(v_copy, [v_preset.val]),
          ])
          |> ignore
          @bridge.put(object_7882, "id", @bridge.value("two")) |> ignore
          @bridge.put(object_7882, "name", @bridge.value("Two")) |> ignore
          @bridge.put(object_7882, "revision", @bridge.value(3)) |> ignore
          object_7882
        }
        let v_composed : @bridge.V = {
          let object_7958 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_7958,
            @bridge.checked_invoke(v_copy, [v_preset.val]),
          ])
          |> ignore
          @bridge.put(object_7958, "revision", @bridge.value(8)) |> ignore
          @bridge.put(
            object_7958,
            "variant",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-variant.v1")),
              ("source_id", @bridge.value("origin")),
              ("source_name", @bridge.value("Origin")),
              ("source_revision", @bridge.value(6)),
            ]),
          )
          |> ignore
          @bridge.put(
            object_7958,
            "composition",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-composition.v1")),
              (
                "stages",
                @bridge.list([
                  @bridge.object([
                    ("source", v_one),
                    ("handoff", @bridge.value("Cite findings")),
                  ]),
                  @bridge.object([
                    ("source", v_two),
                    ("handoff", @bridge.value("Review claims")),
                  ]),
                ]),
              ),
            ]),
          )
          |> ignore
          object_7958
        }
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([v_composed, v_one, v_two]),
        ])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        @bridge.checked_call(v_c, "close", []) |> ignore
        let v_newer : @bridge.V = @bridge.checked_invoke(v_copy, [v_composed])
        @bridge.put(v_newer, "revision", @bridge.value(9)) |> ignore
        @bridge.put(v_newer, "purpose", @bridge.value("New purpose")) |> ignore
        @bridge.checked_call(
          @bridge.get(@bridge.get(v_newer, "composition"), "stages"),
          "reverse",
          [],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
          @bridge.checked_invoke(
            @bridge.get(bindings, "specialistStorageKeyFor"),
            [@bridge.value("csv-library")],
          ),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", @bridge.list([v_newer])),
            ]),
          ]),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("revision 8"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Variant source: Origin"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.checked_call(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_h, "dispatches"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  @bridge.text(@bridge.value(2)),
                ),
                "indexOf",
                [@bridge.value("Stage 1: One")],
              ),
              @bridge.checked_call(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_h, "dispatches"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  @bridge.text(@bridge.value(2)),
                ),
                "indexOf",
                [@bridge.value("Stage 2: Two")],
              ),
              "<",
            ),
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_c, "state"), "csv"),
                      "creator",
                    ),
                    "composition",
                  ),
                  "stages",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "source",
            ),
            "revision",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "incomplete mapping, invalid row and changed mapping cannot prepare a stale selected brief",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [
            v_h,
            @bridge.value("Subject,Reader\n001,Founder\n,"),
          ]),
        )
        @bridge.checked_call(v_c, "mapTaskCsv", [
          @bridge.value("audience"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "inspected",
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "inspectTaskCsv", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "mapTaskCsv", [
          @bridge.value("audience"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "inspected",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "brief",
          @bridge.value("stale tampered preview"),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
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
      "imports require a saved exact task-form creator and preserve an existing batch after invalid input",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        let v_prior : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c, "state"), "csv"),
        ])
        for
          item_9893 in @bridge.entries(
            @bridge.list([
              @bridge.checked_invoke(v_csv_file.val, [@bridge.value("bad")]),
              @bridge.object([
                ("size", @bridge.value(4)),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      @bridge.get(
                        @bridge.checked_construct(
                          @bridge.global("Uint8Array"),
                          [
                            @bridge.list([
                              @bridge.value(97),
                              @bridge.value(10),
                              @bridge.value(192),
                              @bridge.value(128),
                            ]),
                          ],
                        ),
                        "buffer",
                      )
                    })
                  }),
                ),
              ]),
              @bridge.object([
                (
                  "size",
                  @bridge.add(
                    @bridge.get(@bridge.get(bindings, "taskCsvLimits"), "bytes"),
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
                ("size", @bridge.value(1)),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      return @bridge.invalid(
                        @bridge.checked_invoke(@bridge.global("Error"), [
                          @bridge.value("Read failed"),
                        ]),
                      )
                    })
                  }),
                ),
              ]),
            ]),
          ) {
          let v_file : @bridge.V = item_9893
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(
              @bridge.checked_call(v_c, "importTaskCsv", [v_file]),
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
            v_prior,
          ])
          |> ignore
        }
        @bridge.checked_call(v_c, "revise", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "importTaskCsv", [
              @bridge.checked_invoke(v_csv_file.val, [@bridge.value("a\nx")]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "edit", [
          @bridge.value("purpose"),
          @bridge.value("Edited"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "create", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "importTaskCsv", [
              @bridge.checked_invoke(v_csv_file.val, [@bridge.value("a\nx")]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("save this revision"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "save", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "importTaskCsv", [
              @bridge.checked_invoke(v_csv_file.val, [@bridge.value("a\nx")]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        let v_no_form : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([
            {
              let object_10588 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_10588,
                v_preset.val,
              ])
              |> ignore
              @bridge.put(object_10588, "task_form", @bridge.missing) |> ignore
              object_10588
            },
          ]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_no_form, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_no_form, "controller"), "reopen", [
          @bridge.get(v_preset.val, "id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_no_form, "controller"),
              "importTaskCsv",
              [@bridge.checked_invoke(v_csv_file.val, [@bridge.value("a\nx")])],
            ),
          ),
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
      "latest file read owns the batch and stale failures cannot erase newer status or data",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        let v_slow : @bridge.V = @bridge.checked_invoke(v_deferred, [])
        let v_pending : @bridge.V = @bridge.checked_call(v_c, "importTaskCsv", [
          @bridge.object([
            ("name", @bridge.value("older.csv")),
            ("size", @bridge.value(10)),
            (
              "arrayBuffer",
              @bridge.value(() => {
                @bridge.call(@bridge.get(v_slow, "promise"), "then", [
                  @bridge.value((v_value : @bridge.V) => {
                    @bridge.get(
                      @bridge.call(
                        @bridge.construct(@bridge.global("TextEncoder"), []),
                        "encode",
                        [v_value],
                      ),
                      "buffer",
                    )
                  }),
                ])
              }),
            ),
          ]),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "importTaskCsv", [
              @bridge.checked_invoke(v_csv_file.val, [
                @bridge.value("Subject,Reader\nNew,Owner"),
                @bridge.value("new.csv"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        let v_current : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c, "state"), "csv"),
        ])
        v_status.val = @bridge.get(@bridge.get(v_c, "state"), "status")
        @bridge.checked_call(v_slow, "reject", [
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value("Old failure"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(v_pending),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "csv"),
          v_current,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          v_status.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "csvLoading"),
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
      "Close, switching, revision and clearing cancel late imports while preserving intended recovery",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_11571 in @bridge.entries(
            @bridge.list([
              @bridge.value("close"),
              @bridge.value("reopen"),
              @bridge.value("revise"),
              @bridge.value("newDraft"),
              @bridge.value("clearTaskCsv"),
            ]),
          ) {
          let v_action : @bridge.V = item_11571
          let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
          let v_c : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_imported.val, [v_h]),
          )
          let v_before : @bridge.V = @bridge.checked_invoke(v_copy, [
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
          ])
          let v_slow : @bridge.V = @bridge.checked_invoke(v_deferred, [])
          let v_pending : @bridge.V = @bridge.checked_call(
            v_c,
            "importTaskCsv",
            [
              @bridge.object([
                ("name", @bridge.value("late.csv")),
                ("size", @bridge.value(10)),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.call(@bridge.get(v_slow, "promise"), "then", [
                      @bridge.value((v_value : @bridge.V) => {
                        @bridge.get(
                          @bridge.call(
                            @bridge.construct(@bridge.global("TextEncoder"), []),
                            "encode",
                            [v_value],
                          ),
                          "buffer",
                        )
                      }),
                    ])
                  }),
                ),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_action, @bridge.value("reopen"))),
            ) {
            @bridge.checked_call(v_c, "reopen", [
              @bridge.get(v_preset.val, "id"),
            ])
            |> ignore
          } else {
            @bridge.checked_call(v_c, @bridge.text(v_action), []) |> ignore
          }
          @bridge.checked_call(v_slow, "resolve", [
            @bridge.value("Subject,Reader\nLate,Owner"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(v_pending),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_c, "state"), "csvLoading"),
            @bridge.value(false),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_action, @bridge.value("close"))),
            ) {
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              v_before,
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              v_before,
            ])
            |> ignore
          } else {
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              @bridge.null_value,
            ])
            |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Book drift and ordinary bridge unsent-work rejection keep selected rows recoverable for retry",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_brief : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        v_brief.val = @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "inspected",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "brief",
        )
        @bridge.checked_call(v_h, "setAgents", [
          @bridge.list([
            {
              let object_12486 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_12486,
                v_agent.val,
              ])
              |> ignore
              @bridge.put(object_12486, "version", @bridge.value("2.0.0"))
              |> ignore
              object_12486
            },
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          v_brief.val,
        ])
        |> ignore
        @bridge.checked_call(v_h, "setAgents", [@bridge.list([v_agent.val])])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(true),
        ])
        |> ignore
        let v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.get(
              @bridge.get(
                @bridge.get(v_h, "dispatches"),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.text(@bridge.value(3)),
            ),
          ],
        )
        @bridge.checked_call(v_c, "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.value("unrelated")),
              ("message", @bridge.value("Wrong request")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "preparing"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(v_c, "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
              (
                "message",
                @bridge.value(
                  "Send or clear your current chat draft before preparing this example.",
                ),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("current chat draft"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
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
      "preparation locks rows and imports, and Close cancels delayed catalog ownership",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_deferred_catalog : @bridge.V = @bridge.checked_invoke(
          v_deferred,
          [],
        )
        let mut v_catalog_wait : @bridge.V = @bridge.value(false)
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([v_preset.val]),
          @bridge.object([
            (
              "fetch",
              @bridge.value(() => {
                @bridge.promise(() => {
                  if @bridge.truth(v_catalog_wait) {
                    @bridge.get(v_deferred_catalog, "promise")
                  } else {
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
                  }
                })
              }),
            ),
          ]),
        ])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        ({
          v_catalog_wait = @bridge.value(true)
          v_catalog_wait
        })
        |> ignore
        let v_pending : @bridge.V = @bridge.checked_call(
          v_c,
          "prepareTaskCsvRow",
          [],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "mapTaskCsv", [
            @bridge.value("topic"),
            @bridge.value(1),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "importTaskCsv", [
              @bridge.checked_invoke(v_csv_file.val, [@bridge.value("a\nx")]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "clearTaskCsv", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "close", []) |> ignore
        @bridge.checked_call(v_deferred_catalog, "resolve", [
          @bridge.object([
            ("ok", @bridge.value(true)),
            (
              "json",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.object([
                    ("contract_id", @bridge.value("moonsuite.agent-catalog.v1")),
                    ("ok", @bridge.value(true)),
                    ("agents", @bridge.list([v_agent.val])),
                  ])
                })
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(v_pending),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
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
      "reload has no imported task data and manual invocation values remain independent",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        @bridge.checked_call(v_c, "editTaskInput", [
          @bridge.value("topic"),
          @bridge.value("Manual"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editTaskInput", [
          @bridge.value("audience"),
          @bridge.value("Reader"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "previewTask", []) |> ignore
        let v_preview : @bridge.V = @bridge.get(
          @bridge.get(v_c, "state"),
          "taskPreview",
        )
        @bridge.checked_call(v_c, "mapTaskCsv", [
          @bridge.value("topic"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "taskPreview"),
          v_preview,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "taskValues"),
            "topic",
          ),
          @bridge.value("Manual"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "clearTaskCsv", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "taskPreview"),
          v_preview,
        ])
        |> ignore
        let v_next : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([v_preset.val]),
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_next, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_next, "controller"), "reopen", [
          @bridge.get(v_preset.val, "id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_next, "controller"), "state"),
            "csv",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_next, "controller"), "state"),
            "taskValues",
          ),
          @bridge.object([]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "production bridge retains all ordinary unsent-work guards and has no implicit Send",
    ),
    @bridge.value(() => {
      let v_native : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("./main/specialist_builder.mbt"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      for
        item_15085 in @bridge.entries(
          @bridge.list([
            @bridge.value("model.request_prompt"),
            @bridge.value("model.mooncode_prompt"),
            @bridge.value("model.mooncode_images"),
            @bridge.value("model.mooncode_task_intent_submit_pending"),
            @bridge.value("markdown_navigation_needs_confirmation"),
            @bridge.value("office_editor_dirty"),
            @bridge.value("source_pane_dirty"),
            @bridge.value("model.git_review_note"),
          ]),
        ) {
        let v_guard : @bridge.V = item_15085
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(v_native, "includes", [v_guard]),
          v_guard,
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_native,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("SubmitWikiChat"),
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
      "row-level complete brief limits are visible even when each mapped input and filled task fits",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_stages : @bridge.V = @bridge.checked_call(
          @bridge.global("Array"),
          "from",
          [
            @bridge.object([("length", @bridge.value(4))]),
            @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
              let object_15603 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_15603,
                @bridge.invoke(v_copy, [v_preset.val]),
              ])
              |> ignore
              @bridge.put(
                object_15603,
                "id",
                @bridge.value("stage-" + @bridge.text(v_index) + ""),
              )
              |> ignore
              @bridge.put(
                object_15603,
                "name",
                @bridge.value("Stage " + @bridge.text(v_index) + ""),
              )
              |> ignore
              @bridge.put(
                object_15603,
                "purpose",
                @bridge.call(@bridge.value("p"), "repeat", [@bridge.value(4000)]),
              )
              |> ignore
              @bridge.put(
                object_15603,
                "example",
                @bridge.call(@bridge.value("e"), "repeat", [@bridge.value(7000)]),
              )
              |> ignore
              object_15603
            }),
          ],
        )
        let v_large : @bridge.V = {
          let object_15741 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_15741,
            @bridge.checked_invoke(v_copy, [v_preset.val]),
          ])
          |> ignore
          @bridge.put(
            object_15741,
            "purpose",
            @bridge.checked_call(@bridge.value("p"), "repeat", [
              @bridge.value(1000),
            ]),
          )
          |> ignore
          @bridge.put(
            object_15741,
            "task_form",
            {
              let object_15798 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_15798, v_form,
              ])
              |> ignore
              @bridge.put(object_15798, "template", @bridge.value("{{topic}}"))
              |> ignore
              object_15798
            },
          )
          |> ignore
          @bridge.put(
            object_15741,
            "composition",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-composition.v1")),
              (
                "stages",
                @bridge.checked_call(v_stages, "map", [
                  @bridge.value((v_source : @bridge.V) => {
                    @bridge.object([
                      ("source", v_source),
                      ("handoff", @bridge.value("Continue")),
                    ])
                  }),
                ]),
              ),
            ]),
          )
          |> ignore
          object_15741
        }
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([v_large]),
        ])
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "reopen", [@bridge.get(v_preset.val, "id")])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.checked_invoke(
                  @bridge.get(bindings, "specialistBrief"),
                  [v_large],
                ),
                "length",
              ),
              @bridge.value(48000),
              "<",
            ),
          ),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_c, "importTaskCsv", [
            @bridge.checked_invoke(v_csv_file.val, [
              @bridge.add(
                @bridge.value("Topic\nShort\n"),
                @bridge.checked_call(@bridge.value("x"), "repeat", [
                  @bridge.value(4000),
                ]),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_c, "mapTaskCsv", [
          @bridge.value("topic"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
                  "inspected",
                ),
                @bridge.text(@bridge.value(1)),
              ),
              "errors",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("48,000"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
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
      "missing Books, capability drift, catalog failures and oversized actual file bytes do not dispatch or erase rows",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        let v_previous : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c, "state"), "csv"),
        ])
        for
          item_16639 in @bridge.entries(
            @bridge.list([
              @bridge.list([]),
              @bridge.list([
                {
                  let object_16666 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_16666,
                    v_agent.val,
                  ])
                  |> ignore
                  @bridge.put(
                    object_16666,
                    "status",
                    @bridge.value("unavailable"),
                  )
                  |> ignore
                  object_16666
                },
              ]),
              @bridge.list([
                {
                  let object_16705 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_16705,
                    v_agent.val,
                  ])
                  |> ignore
                  @bridge.put(object_16705, "capabilities", @bridge.list([]))
                  |> ignore
                  object_16705
                },
              ]),
            ]),
          ) {
          let v_agents : @bridge.V = item_16639
          @bridge.checked_call(v_h, "setAgents", [v_agents]) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
            v_previous,
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "importTaskCsv", [
              @bridge.object([
                ("size", @bridge.value(1)),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      @bridge.checked_construct(@bridge.global("ArrayBuffer"), [
                        @bridge.add(
                          @bridge.get(
                            @bridge.get(bindings, "taskCsvLimits"),
                            "bytes",
                          ),
                          @bridge.value(1),
                        ),
                      ])
                    })
                  }),
                ),
              ]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "csv"),
          v_previous,
        ])
        |> ignore
        let mut v_fail_catalog : @bridge.V = @bridge.value(false)
        let v_next : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([v_preset.val]),
          @bridge.object([
            (
              "fetch",
              @bridge.value(() => {
                @bridge.promise(() => {
                  if @bridge.truth(v_fail_catalog) {
                    return @bridge.invalid(
                      @bridge.checked_invoke(@bridge.global("Error"), [
                        @bridge.value("Catalog offline"),
                      ]),
                    )
                  }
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
            ),
          ]),
        ])
        @bridge.resolve(@bridge.checked_invoke(v_imported.val, [v_next]))
        |> ignore
        ({
          v_fail_catalog = @bridge.value(true)
          v_fail_catalog
        })
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(v_next, "controller"),
              "prepareTaskCsvRow",
              [],
            ),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_next, "controller"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Catalog offline"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_next, "controller"), "state"),
              "csv",
            ),
            "selected",
          ),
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
      "row corrections preserve original cells and literal mapped inputs, including two inputs mapped to one column",
    ),
    @bridge.value(() => {
      let v_csv : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseTaskCsv"),
        [@bridge.value("Text\n001.00")],
      )
      let v_original : @bridge.V = @bridge.invoke(v_copy, [v_csv])
      let v_corrections : @bridge.V = @bridge.object([
        (
          "0",
          @bridge.object([
            ("topic", @bridge.value("$& {{audience}}\n<script>x</script>")),
            ("audience", @bridge.value("=1+2")),
          ]),
        ),
      ])
      let v_row : @bridge.V = @bridge.get(
        @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
          v_form,
          v_csv,
          @bridge.object([
            ("topic", @bridge.value(0)),
            ("audience", @bridge.value(0)),
          ]),
          v_corrections,
        ]),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_csv, v_original,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_row, "originalValues"),
        @bridge.object([
          ("topic", @bridge.value("001.00")),
          ("audience", @bridge.value("001.00")),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_row, "corrected"),
        @bridge.list([@bridge.value("topic"), @bridge.value("audience")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_row, "task"),
        @bridge.value(
          "Compare $& {{audience}}\n<script>x</script> for =1+2. Repeat $& {{audience}}\n<script>x</script>.",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
            v_form,
            v_csv,
            @bridge.object([
              ("topic", @bridge.value(0)),
              ("audience", @bridge.value(0)),
            ]),
            @bridge.object([
              ("0", @bridge.object([("unrecognized", @bridge.value("value"))])),
            ]),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("unknown task input"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.call(
          @bridge.get(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
                v_form,
                v_csv,
                @bridge.object([
                  ("topic", @bridge.value(0)),
                  ("audience", @bridge.value(0)),
                ]),
                @bridge.object([
                  ("0", @bridge.object([("topic", @bridge.value("\u{0000}"))])),
                ]),
              ]),
              @bridge.text(@bridge.value(0)),
            ),
            "errors",
          ),
          "join",
          [@bridge.value(" ")],
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Enter topic"),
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
      "invalid imported row is corrected, explicitly selected and prepared exactly once without changing the CSV or saved creator",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [
            v_h,
            @bridge.value("Subject,Reader\nGood,Owner\n,Founder"),
          ]),
        )
        let v_raw : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "storage"),
          "getItem",
          [
            @bridge.checked_invoke(
              @bridge.get(bindings, "specialistStorageKeyFor"),
              [@bridge.value("csv-library")],
            ),
          ],
        )
        let v_originals : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "rows"),
        ])
        let v_creator : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(1)]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "editTaskCsvRowInput", [
            @bridge.value("topic"),
            @bridge.value("Corrected 001.00"),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
          @bridge.null_value,
        ])
        |> ignore
        let v_row : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
            "inspected",
          ),
          @bridge.text(@bridge.value(1)),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_row, "errors"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_row, "corrected"),
          @bridge.list([@bridge.value("topic")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_row, "originalValues"), "topic"),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(v_row, "brief"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Compare Corrected 001.00 for Founder"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.get(v_row, "brief"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "rows"),
          v_originals,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
          v_creator,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            @bridge.checked_invoke(
              @bridge.get(bindings, "specialistStorageKeyFor"),
              [@bridge.value("csv-library")],
            ),
          ]),
          v_raw,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "editTaskCsvRowInput", [
            @bridge.value("topic"),
            @bridge.value("Racing change"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "resetTaskCsvRow", [@bridge.value(1)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "request_id",
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_h, "dispatches"),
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
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
                  "inspected",
                ),
                @bridge.text(@bridge.value(1)),
              ),
              "values",
            ),
            "topic",
          ),
          @bridge.value("Corrected 001.00"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "save", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            @bridge.checked_invoke(
              @bridge.get(bindings, "specialistStorageKeyFor"),
              [@bridge.value("csv-library")],
            ),
          ]),
          v_raw,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(
            @bridge.checked_call(v_c, "exportSaved", [
              @bridge.get(v_preset.val, "id"),
            ]),
            "content",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Corrected 001\\.00"),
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
      "edit and reset invalidate the selected brief; cancelled edits retain only previously applied corrections",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("First correction"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        let v_corrected : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "inspected",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "brief",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Unapplied change"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "inspectTaskCsv", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "cancelTaskCsvRowEdit", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          v_corrected,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "resetTaskCsvRow", [@bridge.value(0)]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "inspected",
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
                  "inspected",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "values",
            ),
            "topic",
          ),
          @bridge.value("001.00"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          v_corrected,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("correction|Unapplied"),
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
      "invalid corrections keep editor and original data; row-width errors cannot silently discard or guess cells",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [
            v_h,
            @bridge.value(
              "Subject,Reader\nGood,Owner\n,Founder\nExtra,Reader,secret\nMissing",
            ),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(2)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("different number of cells"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(3)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(1)]),
          @bridge.value(true),
        ])
        |> ignore
        for
          item_22107 in @bridge.entries(
            @bridge.list([@bridge.value(" "), @bridge.value("\u{0000}")]),
          ) {
          let v_value : @bridge.V = item_22107
          @bridge.checked_call(v_c, "editTaskCsvRowInput", [
            @bridge.value("topic"),
            v_value,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
                  "editor",
                ),
                "values",
              ),
              "topic",
            ),
            v_value,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "corrections",
            ),
            @bridge.object([]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_c, "state"), "csv"),
                    "rows",
                  ),
                  @bridge.text(@bridge.value(1)),
                ),
                "cells",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value(""),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
            @bridge.value(false),
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "editTaskCsvRowInput", [
            @bridge.value("topic"),
            @bridge.checked_call(@bridge.value("x"), "repeat", [
              @bridge.value(4001),
            ]),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "editTaskCsvRowInput", [
            @bridge.value("constructor"),
            @bridge.value("bad"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Recovered"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(v_c, "resetTaskCsvRow", [@bridge.value(1)])
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
                  "inspected",
                ),
                @bridge.text(@bridge.value(1)),
              ),
              "errors",
            ),
            "join",
            [@bridge.value(" ")],
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Enter topic"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "rows"),
              @bridge.text(@bridge.value(2)),
            ),
            "cells",
          ),
          @bridge.list([
            @bridge.value("Extra"),
            @bridge.value("Reader"),
            @bridge.value("secret"),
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
      "row corrections stay separate from other rows and manual forms; mapping requires an explicit correction reset",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        @bridge.checked_call(v_c, "editTaskInput", [
          @bridge.value("topic"),
          @bridge.value("Manual"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editTaskInput", [
          @bridge.value("audience"),
          @bridge.value("Reader"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "previewTask", []) |> ignore
        let v_manual : @bridge.V = @bridge.get(
          @bridge.get(v_c, "state"),
          "taskPreview",
        )
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Edited row"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        let v_rows : @bridge.V = @bridge.checked_invoke(v_copy, [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
            "inspected",
          ),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "mapTaskCsv", [
            @bridge.value("topic"),
            @bridge.value(1),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "mapping",
            ),
            "topic",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
            "inspected",
          ),
          v_rows,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("reset row corrections"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(1)),
            ),
            "brief",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Edited row"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Edited row"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "taskPreview"),
          v_manual,
        ])
        |> ignore
        @bridge.checked_call(v_c, "resetTaskCsvCorrections", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "inspected",
            ),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "mapTaskCsv", [
            @bridge.value("topic"),
            @bridge.value(1),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
                  "inspected",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "values",
            ),
            "topic",
          ),
          @bridge.value("Founder"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "corrected",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "taskPreview"),
          v_manual,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Close preserves pending edits and applied corrections, while explicit replacement, revision and reload clear them",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Applied"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(1)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Pending"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "close", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "editTaskCsvRowInput", [
            @bridge.value("topic"),
            @bridge.value("Closed"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "editor",
              ),
              "values",
            ),
            "topic",
          ),
          @bridge.value("Pending"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "corrections",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "topic",
          ),
          @bridge.value("Applied"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "importTaskCsv", [
              @bridge.checked_invoke(v_csv_file.val, [@bridge.value("invalid")]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "editor",
              ),
              "values",
            ),
            "topic",
          ),
          @bridge.value("Pending"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "cancelTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("001.00"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
            "corrections",
          ),
          @bridge.object([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "corrected",
          ),
          @bridge.list([]),
        ])
        |> ignore
        for
          item_25036 in @bridge.entries(
            @bridge.list([
              @bridge.value("reopen"),
              @bridge.value("revise"),
              @bridge.value("newDraft"),
              @bridge.value("clearTaskCsv"),
              @bridge.value("importTaskCsv"),
            ]),
          ) {
          let v_action : @bridge.V = item_25036
          let v_next : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
          let v_d : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_imported.val, [v_next]),
          )
          @bridge.checked_call(v_d, "beginTaskCsvRowEdit", [@bridge.value(0)])
          |> ignore
          @bridge.checked_call(v_d, "editTaskCsvRowInput", [
            @bridge.value("topic"),
            @bridge.value("Unsaved"),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_action, @bridge.value("reopen"))),
            ) {
            @bridge.checked_call(v_d, "reopen", [
              @bridge.get(v_preset.val, "id"),
            ])
            |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_action, @bridge.value("importTaskCsv")),
              ),
            ) {
            @bridge.resolve(
              @bridge.checked_call(v_d, "importTaskCsv", [
                @bridge.checked_invoke(v_csv_file.val, [
                  @bridge.value("Subject,Reader\nFresh,Owner"),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.get(@bridge.get(v_d, "state"), "csv"),
                "corrections",
              ),
              @bridge.object([]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(@bridge.get(v_d, "state"), "csv"),
                "editor",
              ),
              @bridge.null_value,
            ])
            |> ignore
            continue
          } else {
            @bridge.checked_call(v_d, @bridge.text(v_action), []) |> ignore
          }
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_d, "state"), "csv"),
            @bridge.null_value,
          ])
          |> ignore
        }
        let v_reload : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([v_preset.val]),
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_reload, "controller"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_reload, "controller"), "reopen", [
          @bridge.get(v_preset.val, "id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_reload, "controller"), "state"),
            "csv",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "task-only files and composition snapshots survive corrections; edits cannot leak to exported creator definitions",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_stages : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_composed : @bridge.V = {
          let object_25901 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_25901,
            @bridge.checked_invoke(v_copy, [v_preset.val]),
          ])
          |> ignore
          @bridge.put(
            object_25901,
            "composition",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-composition.v1")),
              (
                "stages",
                @bridge.list([
                  @bridge.object([
                    (
                      "source",
                      {
                        let object_26007 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_26007,
                          @bridge.checked_invoke(v_copy, [v_preset.val]),
                        ])
                        |> ignore
                        @bridge.put(object_26007, "id", @bridge.value("first"))
                        |> ignore
                        @bridge.put(
                          object_26007,
                          "name",
                          @bridge.value("First"),
                        )
                        |> ignore
                        object_26007
                      },
                    ),
                    ("handoff", @bridge.value("Cited findings")),
                  ]),
                  @bridge.object([
                    (
                      "source",
                      {
                        let object_26099 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_26099,
                          @bridge.checked_invoke(v_copy, [v_preset.val]),
                        ])
                        |> ignore
                        @bridge.put(object_26099, "id", @bridge.value("second"))
                        |> ignore
                        @bridge.put(
                          object_26099,
                          "name",
                          @bridge.value("Second"),
                        )
                        |> ignore
                        object_26099
                      },
                    ),
                    ("handoff", @bridge.value("Final review")),
                  ]),
                ]),
              ),
            ]),
          )
          |> ignore
          object_25901
        }
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([v_composed]),
        ])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        v_stages.val = @bridge.checked_invoke(v_copy, [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "created"),
            "composition",
          ),
        ])
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Corrected task"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "addTaskFile", [
              @bridge.checked_invoke(v_csv_file.val, [
                @bridge.value("Private task snapshot"),
                @bridge.value("notes.txt"),
              ]),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "inspected",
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
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "editor",
              ),
              "values",
            ),
            "topic",
          ),
          @bridge.value("Corrected task"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Private task snapshot"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 1: First"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "created"),
            "composition",
          ),
          v_stages.val,
        ])
        |> ignore
        let v_packet : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.checked_call(v_c, "exportSaved", [
              @bridge.get(v_preset.val, "id"),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_packet,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Private task snapshot|Corrected task"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", []))
        |> ignore
        @bridge.checked_call(v_c, "receive", [
          @bridge.value("specialist-prepared"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "request_id",
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_h, "dispatches"),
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
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "inspected",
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
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "corrections",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "topic",
          ),
          @bridge.value("Corrected task"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "inspected",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "brief",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Private task snapshot"),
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
      "corrected tasks retain Book checks, recover from bridge rejection and reject late mutation of reviewed corrections",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [v_h]),
        )
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Reviewed"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "csv"),
              "corrections",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "topic",
          @bridge.value("Not reviewed"),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_h, "setAgents", [
          @bridge.list([
            {
              let object_27849 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_27849,
                v_agent.val,
              ])
              |> ignore
              @bridge.put(object_27849, "version", @bridge.value("2.0.0"))
              |> ignore
              object_27849
            },
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "corrections",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "topic",
          ),
          @bridge.value("Not reviewed"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(v_h, "setAgents", [@bridge.list([v_agent.val])])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", []))
        |> ignore
        @bridge.checked_call(v_c, "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "request_id",
                @bridge.get(
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_h, "dispatches"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      @bridge.text(@bridge.value(3)),
                    ),
                  ]),
                  "request_id",
                ),
              ),
              ("message", @bridge.value("Unsent draft exists.")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Unsent draft"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Revised after rejection"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", []))
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(1)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Revised after rejection"),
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
      "corrected row validation still enforces filled task and complete brief limits",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_repeated : @bridge.V = {
          let object_28661 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_28661,
            @bridge.checked_invoke(v_copy, [v_preset.val]),
          ])
          |> ignore
          @bridge.put(
            object_28661,
            "task_form",
            {
              let object_28691 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_28691, v_form,
              ])
              |> ignore
              @bridge.put(
                object_28691,
                "template",
                @bridge.value("{{topic}}{{topic}}{{topic}}"),
              )
              |> ignore
              object_28691
            },
          )
          |> ignore
          object_28661
        }
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([v_repeated]),
        ])
        let v_c : @bridge.V = @bridge.get(v_h, "controller")
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "reopen", [@bridge.get(v_preset.val, "id")])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_c, "importTaskCsv", [
            @bridge.checked_invoke(v_csv_file.val, [
              @bridge.value("Subject\nShort"),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_c, "mapTaskCsv", [
          @bridge.value("topic"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.checked_call(@bridge.value("x"), "repeat", [
            @bridge.value(3000),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_c, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("8,000"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "csv"),
            "corrections",
          ),
          @bridge.object([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
                  "editor",
                ),
                "values",
              ),
              "topic",
            ),
            "length",
          ),
          @bridge.value(3000),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Fixed"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_stages : @bridge.V = @bridge.checked_call(
          @bridge.global("Array"),
          "from",
          [
            @bridge.object([("length", @bridge.value(4))]),
            @bridge.value((_v__ : @bridge.V, v_index : @bridge.V) => {
              let object_29346 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_29346,
                @bridge.invoke(v_copy, [v_preset.val]),
              ])
              |> ignore
              @bridge.put(
                object_29346,
                "id",
                @bridge.value("stage-" + @bridge.text(v_index) + ""),
              )
              |> ignore
              @bridge.put(
                object_29346,
                "name",
                @bridge.value("Stage " + @bridge.text(v_index) + ""),
              )
              |> ignore
              @bridge.put(
                object_29346,
                "purpose",
                @bridge.call(@bridge.value("p"), "repeat", [@bridge.value(4000)]),
              )
              |> ignore
              @bridge.put(
                object_29346,
                "example",
                @bridge.call(@bridge.value("e"), "repeat", [@bridge.value(7000)]),
              )
              |> ignore
              object_29346
            }),
          ],
        )
        let v_large : @bridge.V = {
          let object_29484 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_29484,
            @bridge.checked_invoke(v_copy, [v_preset.val]),
          ])
          |> ignore
          @bridge.put(
            object_29484,
            "purpose",
            @bridge.checked_call(@bridge.value("p"), "repeat", [
              @bridge.value(1000),
            ]),
          )
          |> ignore
          @bridge.put(
            object_29484,
            "task_form",
            {
              let object_29541 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_29541, v_form,
              ])
              |> ignore
              @bridge.put(object_29541, "template", @bridge.value("{{topic}}"))
              |> ignore
              object_29541
            },
          )
          |> ignore
          @bridge.put(
            object_29484,
            "composition",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-composition.v1")),
              (
                "stages",
                @bridge.checked_call(v_stages, "map", [
                  @bridge.value((v_source : @bridge.V) => {
                    @bridge.object([
                      ("source", v_source),
                      ("handoff", @bridge.value("Continue")),
                    ])
                  }),
                ]),
              ),
            ]),
          )
          |> ignore
          object_29484
        }
        let v_full : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([v_large]),
        ])
        let v_d : @bridge.V = @bridge.get(v_full, "controller")
        @bridge.resolve(@bridge.checked_call(v_d, "open", [])) |> ignore
        @bridge.checked_call(v_d, "reopen", [@bridge.get(v_preset.val, "id")])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_d, "importTaskCsv", [
            @bridge.checked_invoke(v_csv_file.val, [
              @bridge.value("Subject\nShort"),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_d, "mapTaskCsv", [
          @bridge.value("topic"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(v_d, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(v_d, "beginTaskCsvRowEdit", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_d, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.checked_call(@bridge.value("x"), "repeat", [
            @bridge.value(4000),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_d, "applyTaskCsvRowEdit", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(v_d, "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("48,000"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_d, "state"), "csv"),
            "corrections",
          ),
          @bridge.object([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_d, "state"), "csv"),
                  "inspected",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "values",
            ),
            "topic",
          ),
          @bridge.value("Short"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_full, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(v_d, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Recovered"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_d, "applyTaskCsvRowEdit", []),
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
      "overlong imported field can be shortened, while pending catalog preparation locks row correction actions",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_wait : @bridge.V = @bridge.checked_invoke(v_deferred, [])
        let mut v_waiting : @bridge.V = @bridge.value(false)
        let v_h : @bridge.V = @bridge.checked_invoke(v_harness.val, [
          @bridge.list([v_preset.val]),
          @bridge.object([
            (
              "fetch",
              @bridge.value(() => {
                @bridge.promise(() => {
                  if @bridge.truth(v_waiting) {
                    @bridge.get(v_wait, "promise")
                  } else {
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
                  }
                })
              }),
            ),
          ]),
        ])
        let v_c : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_imported.val, [
            v_h,
            @bridge.add(
              @bridge.add(
                @bridge.value("Subject,Reader\nGood,Owner\n"),
                @bridge.checked_call(@bridge.value("x"), "repeat", [
                  @bridge.value(4001),
                ]),
              ),
              @bridge.value(",Founder"),
            ),
          ]),
        )
        @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(1)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "csv"),
                  "editor",
                ),
                "values",
              ),
              "topic",
            ),
            "length",
          ),
          @bridge.value(4001),
        ])
        |> ignore
        @bridge.checked_call(v_c, "editTaskCsvRowInput", [
          @bridge.value("topic"),
          @bridge.value("Shortened"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "applyTaskCsvRowEdit", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)])
        |> ignore
        ({
          v_waiting = @bridge.value(true)
          v_waiting
        })
        |> ignore
        let v_pending : @bridge.V = @bridge.checked_call(
          v_c,
          "prepareTaskCsvRow",
          [],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "beginTaskCsvRowEdit", [@bridge.value(0)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "resetTaskCsvRow", [@bridge.value(1)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "resetTaskCsvCorrections", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "close", []) |> ignore
        @bridge.checked_call(v_wait, "resolve", [
          @bridge.object([
            ("ok", @bridge.value(true)),
            (
              "json",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.object([
                    ("contract_id", @bridge.value("moonsuite.agent-catalog.v1")),
                    ("ok", @bridge.value(true)),
                    ("agents", @bridge.list([v_agent.val])),
                  ])
                })
              }),
            ),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(v_pending),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_h, "dispatches"), "length"),
          @bridge.value(0),
        ])
        |> ignore
        ({
          v_waiting = @bridge.value(false)
          v_waiting
        })
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_c, "state"), "csv"),
                "corrections",
              ),
              @bridge.text(@bridge.value(1)),
            ),
            "topic",
          ),
          @bridge.value("Shortened"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_h, "dispatches"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Compare Shortened for Founder"),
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
