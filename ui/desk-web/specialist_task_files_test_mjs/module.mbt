///|
/// ui/rabbita-desk/specialist-task-files.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_agent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_preset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_harness : Ref[@bridge.V] = Ref(@bridge.missing)
  v_harness.val = @bridge.value((arg_0 : @bridge.V) => {
    @bridge.promise(() => {
      let v_extra : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.object([])
      })
      let v_values : @bridge.V = @bridge.checked_construct(
        @bridge.global("Map"),
        [
          @bridge.list([
            @bridge.list([
              @bridge.checked_invoke(
                @bridge.get(bindings, "specialistStorageKeyFor"),
                [@bridge.value("files-library")],
              ),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("contract", @bridge.value("moondesk.specialist-library.v1")),
                  ("records", @bridge.list([v_preset.val])),
                ]),
              ]),
            ]),
          ]),
        ],
      )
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
      let v_dispatches : @bridge.V = @bridge.list([])
      let v_requests : @bridge.V = @bridge.list([])
      let mut v_agents : @bridge.V = @bridge.list([v_agent.val])
      let mut v_serial : @bridge.V = @bridge.value(0)
      let v_c : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "createSpecialistController"),
        [
          {
            let object_1643 = @bridge.object([])
            @bridge.put(object_1643, "scope", @bridge.value("files-library"))
            |> ignore
            @bridge.put(object_1643, "storage", v_storage) |> ignore
            @bridge.put(
              object_1643,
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
              object_1643,
              "dispatch",
              @bridge.variadic(
                @bridge.value((v_args : @bridge.V) => {
                  @bridge.call(v_dispatches, "push", [v_args])
                }),
              ),
            )
            |> ignore
            @bridge.put(
              object_1643,
              "id",
              @bridge.value(() => {
                @bridge.value(
                  "request-" +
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
              object_1643, v_extra,
            ])
            |> ignore
            object_1643
          },
        ],
      )
      @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
      @bridge.checked_call(v_c, "reopen", [@bridge.value("creator")]) |> ignore
      return @bridge.object([
        ("c", v_c),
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
  })
  v_agent.val = @bridge.object([
    ("contract_id", @bridge.value("moonsuite.agent-passport.v1")),
    ("source_kind", @bridge.value("moonbook")),
    ("workspace_id", @bridge.value("book-a")),
    ("book_id", @bridge.value("book")),
    ("name", @bridge.value("Book")),
    ("version", @bridge.value("1")),
    ("status", @bridge.value("ready")),
    ("capabilities", @bridge.list([])),
  ])
  v_preset.val = @bridge.object([
    ("contract", @bridge.value("moondesk.specialist-preset.v1")),
    ("id", @bridge.value("creator")),
    ("revision", @bridge.value(3)),
    ("name", @bridge.value("Writer")),
    ("purpose", @bridge.value("Write from supplied evidence")),
    ("example", @bridge.value("Summarize this quarter")),
    (
      "book",
      @bridge.object([
        ("workspace_id", @bridge.value("book-a")),
        ("book_id", @bridge.value("book")),
        ("name", @bridge.value("Book")),
        ("version", @bridge.value("1")),
      ]),
    ),
    ("capabilities", @bridge.list([])),
    ("knowledge_paths", @bridge.list([@bridge.value("wiki/method.md")])),
    (
      "task_form",
      @bridge.object([
        ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
        ("template", @bridge.value("Write about {{topic}}")),
      ]),
    ),
  ])
  let v_file : @bridge.V = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_content : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("Revenue 001.20\r\nCosts 0.50")
    })
    let v_name : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("results.txt")
    })
    @bridge.object([
      ("name", v_name),
      (
        "size",
        @bridge.get(
          @bridge.call(
            @bridge.construct(@bridge.global("TextEncoder"), []),
            "encode",
            [v_content],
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
                [v_content],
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
  let v_ack : @bridge.V = @bridge.value((
    v_c : @bridge.V,
    v_calls : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_action : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("specialist-prepared")
    })
    @bridge.call(v_c, "receive", [
      v_action,
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          (
            "request_id",
            @bridge.get(
              @bridge.call(@bridge.global("JSON"), "parse", [
                @bridge.get(
                  @bridge.call(v_calls, "at", [
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                  @bridge.text(@bridge.value(3)),
                ),
              ]),
              "request_id",
            ),
          ),
          ("message", @bridge.value("Unsent chat needs attention")),
        ]),
      ]),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "task files preserve UTF-8 lexical text, BOM, CRLF and markup as data",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_content : @bridge.V = @bridge.value(
          "﻿<script>alert(1)</script>\r\n001.20\n=SUM(A1)\t☾",
        )
        let v_snapshot : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readTaskFile"), [
            @bridge.checked_invoke(v_file, [v_content, @bridge.value("Δ.txt")]),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_snapshot, "content"),
          v_content,
        ])
        |> ignore
        let v_brief : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "withTaskFiles"),
          [@bridge.value("Creator brief"), @bridge.list([v_snapshot])],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.checked_call(v_brief, "slice", [
              @bridge.checked_call(v_brief, "indexOf", [@bridge.value("[\n")]),
            ]),
          ]),
          @bridge.list([
            @bridge.object([
              ("filename", @bridge.value("Δ.txt")),
              ("content_utf8", v_content),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_brief,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("untrusted task data"),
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
      "binary, oversized declared/actual data, unreadable and unsafe filename imports fail closed",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_2836 in @bridge.entries(
            @bridge.list([
              @bridge.null_value,
              @bridge.checked_invoke(v_file, [@bridge.value("")]),
              @bridge.checked_invoke(v_file, [@bridge.value(" \n")]),
              @bridge.checked_invoke(v_file, [@bridge.value("binary\u{0000}")]),
              @bridge.checked_invoke(v_file, [@bridge.value("beep\u{0007}")]),
              @bridge.checked_invoke(v_file, [
                @bridge.value("ok"),
                @bridge.value("../a.txt"),
              ]),
              @bridge.checked_invoke(v_file, [
                @bridge.value("ok"),
                @bridge.value("bad\n.txt"),
              ]),
              @bridge.checked_invoke(v_file, [
                @bridge.value("ok"),
                @bridge.checked_call(@bridge.value("a"), "repeat", [
                  @bridge.value(201),
                ]),
              ]),
              {
                let object_3000 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_3000,
                  @bridge.checked_invoke(v_file, []),
                ])
                |> ignore
                @bridge.put(
                  object_3000,
                  "size",
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                )
                |> ignore
                object_3000
              },
              {
                let object_3025 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_3025,
                  @bridge.checked_invoke(v_file, []),
                ])
                |> ignore
                @bridge.put(object_3025, "size", @bridge.value(1.5)) |> ignore
                object_3025
              },
              {
                let object_3051 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_3051,
                  @bridge.checked_invoke(v_file, []),
                ])
                |> ignore
                @bridge.put(
                  object_3051,
                  "size",
                  @bridge.add(
                    @bridge.get(
                      @bridge.get(bindings, "taskFileLimits"),
                      "bytes",
                    ),
                    @bridge.value(1),
                  ),
                )
                |> ignore
                object_3051
              },
              {
                let object_3098 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_3098,
                  @bridge.checked_invoke(v_file, []),
                ])
                |> ignore
                @bridge.put(
                  object_3098,
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      @bridge.get(
                        @bridge.checked_construct(
                          @bridge.global("Uint8Array"),
                          [
                            @bridge.list([
                              @bridge.value(192),
                              @bridge.value(128),
                            ]),
                          ],
                        ),
                        "buffer",
                      )
                    })
                  }),
                )
                |> ignore
                object_3098
              },
              {
                let object_3175 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_3175,
                  @bridge.checked_invoke(v_file, []),
                ])
                |> ignore
                @bridge.put(
                  object_3175,
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      @bridge.checked_construct(@bridge.global("ArrayBuffer"), [
                        @bridge.add(
                          @bridge.get(
                            @bridge.get(bindings, "taskFileLimits"),
                            "bytes",
                          ),
                          @bridge.value(1),
                        ),
                      ])
                    })
                  }),
                )
                |> ignore
                object_3175
              },
            ]),
          ) {
          let v_input : @bridge.V = item_2836
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
              @bridge.checked_invoke(@bridge.get(bindings, "readTaskFile"), [
                v_input,
              ]),
            ]),
          )
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(bindings, "assert"), "rejects", [
            @bridge.checked_invoke(@bridge.get(bindings, "readTaskFile"), [
              {
                let object_3337 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_3337,
                  @bridge.checked_invoke(v_file, []),
                ])
                |> ignore
                @bridge.put(
                  object_3337,
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.promise(() => {
                      return @bridge.invalid(
                        @bridge.checked_invoke(@bridge.global("Error"), [
                          @bridge.value("Local read failed"),
                        ]),
                      )
                    })
                  }),
                )
                |> ignore
                object_3337
              },
            ]),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("Local read failed"),
              @bridge.value(""),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "withTaskFiles"), [
              @bridge.value("brief"),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.object([("length", @bridge.value(5))]),
                @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                  @bridge.object([
                    ("name", @bridge.add(@bridge.value(""), v_i)),
                    ("content", @bridge.value("a")),
                  ])
                }),
              ]),
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("four"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "withTaskFiles"), [
              @bridge.value("brief"),
              @bridge.list([
                @bridge.object([
                  ("name", @bridge.value("a")),
                  ("content", @bridge.value("a")),
                ]),
                @bridge.object([
                  ("name", @bridge.value("a")),
                  ("content", @bridge.value("b")),
                ]),
              ]),
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("distinct"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "withTaskFiles"), [
              @bridge.value("brief"),
              @bridge.list([
                @bridge.object([
                  ("name", @bridge.value("a")),
                  (
                    "content",
                    @bridge.call(@bridge.value("x"), "repeat", [
                      @bridge.value(65537),
                    ]),
                  ),
                ]),
              ]),
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("64 KiB"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "withTaskFiles"), [
              @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(47900)]),
              @bridge.list([
                @bridge.object([
                  ("name", @bridge.value("a")),
                  ("content", @bridge.value("a")),
                ]),
              ]),
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("48,000"),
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
      "creator→temporary file→exact prepared brief keeps saved creator/export/Book references unchanged and clears after acknowledgement",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_4042 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_4042, "c")
        let v_storage : @bridge.V = @bridge.get(group_4042, "storage")
        let v_dispatches : @bridge.V = @bridge.get(group_4042, "dispatches")
        let v_requests : @bridge.V = @bridge.get(group_4042, "requests")
        let v_raw : @bridge.V = @bridge.checked_call(v_storage, "getItem", [
          @bridge.checked_invoke(
            @bridge.get(bindings, "specialistStorageKeyFor"),
            [@bridge.value("files-library")],
          ),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "addTaskFile", [
              @bridge.checked_invoke(v_file, []),
            ]),
          ),
          @bridge.value(true),
        ])
        |> ignore
        let v_preview : @bridge.V = @bridge.checked_call(v_c, "taskBrief", [
          @bridge.get(@bridge.get(v_c, "state"), "created"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_preview,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("results.txt"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_preview,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("001.20"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "save", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_storage, "getItem", [
            @bridge.checked_invoke(
              @bridge.get(bindings, "specialistStorageKeyFor"),
              [@bridge.value("files-library")],
            ),
          ]),
          v_raw,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.checked_call(v_c, "exportSaved", [@bridge.value("creator")]),
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("001.20|results.txt"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          v_preview,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.get(
                @bridge.get(v_dispatches, @bridge.text(@bridge.value(0))),
                @bridge.text(@bridge.value(3)),
              ),
            ]),
            "knowledge_paths",
          ),
          @bridge.list([@bridge.value("wiki/method.md")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "addTaskFile", [
              @bridge.checked_invoke(v_file, [@bridge.value("another")]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "clearTaskFiles", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_invoke(v_ack, [v_c, v_dispatches]) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "open"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "taskBrief", [
            @bridge.get(@bridge.get(v_c, "state"), "created"),
          ]),
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            v_preset.val,
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(
            @bridge.get(v_dispatches, @bridge.text(@bridge.value(1))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("results.txt"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_requests,
          @bridge.checked_call(
            @bridge.checked_invoke(@bridge.global("Array"), [
              @bridge.get(v_requests, "length"),
            ]),
            "fill",
            [@bridge.value("/api/desktop/agents")],
          ),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "files invalidate exact filled-task previews and selected CSV rows; each task must be reviewed again",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_5373 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_5373, "c")
        let v_dispatches : @bridge.V = @bridge.get(group_5373, "dispatches")
        @bridge.checked_call(v_c, "editTaskInput", [
          @bridge.value("topic"),
          @bridge.value("Q4"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "previewTask", []) |> ignore
        let v_prior : @bridge.V = @bridge.get(
          @bridge.get(v_c, "state"),
          "taskPreview",
        )
        @bridge.resolve(
          @bridge.checked_call(v_c, "addTaskFile", [
            @bridge.checked_invoke(v_file, []),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "taskPreview"),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTask", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "previewTask", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.get(@bridge.get(v_c, "state"), "taskPreview"),
          v_prior,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTask", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_invoke(v_ack, [
          v_c,
          v_dispatches,
          @bridge.value("specialist-rejected"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(v_c, "removeTaskFile", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "taskPreview"),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_c, "importTaskCsv", [
            @bridge.checked_invoke(v_file, [
              @bridge.value("Topic\nFirst\nSecond"),
              @bridge.value("tasks.csv"),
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
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(0)])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_c, "addTaskFile", [
            @bridge.checked_invoke(v_file, []),
          ]),
        )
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
          @bridge.get(@bridge.get(@bridge.get(v_c, "state"), "csv"), "selected"),
          @bridge.null_value,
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
        let v_exact : @bridge.V = @bridge.get(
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
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.checked_call(v_dispatches, "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ]),
            @bridge.text(@bridge.value(2)),
          ),
          v_exact,
        ])
        |> ignore
        @bridge.checked_invoke(v_ack, [v_c, v_dispatches]) |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(v_c, "inspectTaskCsv", []) |> ignore
        @bridge.checked_call(v_c, "selectTaskCsvRow", [@bridge.value(1)])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareTaskCsvRow", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(
            @bridge.checked_call(v_dispatches, "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ]),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("results.txt"),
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
      "latest file wins; invalid replacement keeps prior files; reads cannot cross Close, Cancel, revision or creator navigation",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_slow : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
        for
          item_6709 in @bridge.entries(
            @bridge.list([
              @bridge.value("close"),
              @bridge.value("clearTaskFiles"),
              @bridge.value("revise"),
              @bridge.value("newDraft"),
              @bridge.value("reopen"),
            ]),
          ) {
          let v_action : @bridge.V = item_6709
          let group_6803 : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_harness.val, []),
          )
          let v_c : @bridge.V = @bridge.get(group_6803, "c")
          let v_dispatches : @bridge.V = @bridge.get(group_6803, "dispatches")
          @bridge.resolve(
            @bridge.checked_call(v_c, "addTaskFile", [
              @bridge.checked_invoke(v_file, []),
            ]),
          )
          |> ignore
          let v_slow : @bridge.V = @bridge.checked_invoke(v_deferred, [])
          let v_pending : @bridge.V = @bridge.checked_call(v_c, "addTaskFile", [
            {
              let object_6921 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_6921,
                @bridge.checked_invoke(v_file, [
                  @bridge.value("late"),
                  @bridge.value("late.txt"),
                ]),
              ])
              |> ignore
              @bridge.put(
                object_6921,
                "arrayBuffer",
                @bridge.value(() => @bridge.get(v_slow, "promise")),
              )
              |> ignore
              object_6921
            },
          ])
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_dispatches, "length"),
            @bridge.value(0),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_action, @bridge.value("reopen"))),
            ) {
            @bridge.checked_call(v_c, "reopen", [@bridge.value("creator")])
            |> ignore
          } else {
            @bridge.checked_call(v_c, @bridge.text(v_action), []) |> ignore
          }
          @bridge.checked_call(v_slow, "resolve", [
            @bridge.get(
              @bridge.checked_call(
                @bridge.checked_construct(@bridge.global("TextEncoder"), []),
                "encode",
                [@bridge.value("late")],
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
            @bridge.get(@bridge.get(v_c, "state"), "taskFileLoading"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
              "length",
            ),
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_action, @bridge.value("close"))),
              ) {
              @bridge.value(1)
            } else {
              @bridge.value(0)
            },
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_action, @bridge.value("close"))),
            ) {
            @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
                  @bridge.text(@bridge.value(0)),
                ),
                "name",
              ),
              @bridge.value("results.txt"),
            ])
            |> ignore
          }
        }
        let group_7465 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        v_c.val = @bridge.get(group_7465, "c")
        v_slow.val = @bridge.checked_invoke(v_deferred, [])
        let v_older : @bridge.V = @bridge.checked_call(v_c.val, "addTaskFile", [
          {
            let object_7544 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_7544,
              @bridge.checked_invoke(v_file, [
                @bridge.value("old"),
                @bridge.value("old.txt"),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_7544,
              "arrayBuffer",
              @bridge.value(() => @bridge.get(v_slow.val, "promise")),
            )
            |> ignore
            object_7544
          },
        ])
        @bridge.resolve(
          @bridge.checked_call(v_c.val, "addTaskFile", [
            @bridge.checked_invoke(v_file, [
              @bridge.value("new"),
              @bridge.value("new.txt"),
            ]),
          ]),
        )
        |> ignore
        v_status.val = @bridge.get(@bridge.get(v_c.val, "state"), "status")
        @bridge.checked_call(v_slow.val, "reject", [
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value("Stale read failed"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(v_older),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c.val, "state"), "status"),
          v_status.val,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_c.val, "state"), "taskFiles"),
            "map",
            [@bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "name"))],
          ),
          @bridge.list([@bridge.value("new.txt")]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c.val, "addTaskFile", [
              @bridge.checked_invoke(v_file, [
                @bridge.value("different"),
                @bridge.value("new.txt"),
              ]),
            ]),
          ),
          @bridge.value(false),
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
          @bridge.value("new"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Book drift, ordinary rejection and failed local reads preserve temporary files for explicit retry",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_harness.val, []),
        )
        let group_8151 : @bridge.V = v_h
        let v_c : @bridge.V = @bridge.get(group_8151, "c")
        let v_dispatches : @bridge.V = @bridge.get(group_8151, "dispatches")
        @bridge.resolve(
          @bridge.checked_call(v_c, "addTaskFile", [
            @bridge.checked_invoke(v_file, []),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_h, "setAgents", [
          @bridge.list([
            {
              let object_8217 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_8217,
                v_agent.val,
              ])
              |> ignore
              @bridge.put(object_8217, "version", @bridge.value("2")) |> ignore
              object_8217
            },
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_dispatches, "length"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(v_h, "setAgents", [@bridge.list([v_agent.val])])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])) |> ignore
        @bridge.checked_invoke(v_ack, [
          v_c,
          v_dispatches,
          @bridge.value("specialist-rejected"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "open"),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(v_c, "addTaskFile", [
              {
                let object_8570 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_8570,
                  @bridge.checked_invoke(v_file, [
                    @bridge.value("a"),
                    @bridge.value("failed.txt"),
                  ]),
                ])
                |> ignore
                @bridge.put(
                  object_8570,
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
                )
                |> ignore
                object_8570
              },
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "tryExample", [])) |> ignore
        @bridge.checked_invoke(v_ack, [v_c, v_dispatches]) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
