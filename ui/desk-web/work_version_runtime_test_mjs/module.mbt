///|
/// ui/rabbita-desk/work-version-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "folder retry and navigation never carry the wrong column to a second number",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [@bridge.value("<main></main>")],
        )
        let v_old : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        {
          let outcome = @bridge.attempt_async(() => {
            let v_number : Ref[@bridge.V] = Ref(@bridge.missing)
            @bridge.put(
              @bridge.global("globalThis"),
              "document",
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
            )
            |> ignore
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("main")],
            )
            let mut v_failed : @bridge.V = @bridge.value(true)
            let v_source : @bridge.V = @bridge.value(
              "slot,signed,visited\nA,16,13\nB,16,15",
            )
            let v_text : @bridge.V = @bridge.value("32 signed, 27 visited")
            let v_calls : @bridge.V = @bridge.list([])
            @bridge.put(
              @bridge.global("globalThis"),
              "fetch",
              @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
                @bridge.promise(() => {
                  let v_path : @bridge.V = @bridge.checked_call(
                    @bridge.get(
                      @bridge.checked_construct(@bridge.global("URL"), [
                        v_url,
                        @bridge.value("http://host"),
                      ]),
                      "searchParams",
                    ),
                    "get",
                    [@bridge.value("path")],
                  )
                  @bridge.checked_call(v_calls, "push", [v_path]) |> ignore
                  @bridge.checked_call(
                    @bridge.get(bindings, "assert"),
                    "equal",
                    [@bridge.get(v_options, "method"), @bridge.missing],
                  )
                  |> ignore
                  if @bridge.truth(
                      @bridge.checked_call(v_url, "includes", [
                        @bridge.value("/entries?"),
                      ]),
                    ) {
                    if @bridge.truth(v_failed) {
                      return @bridge.object([("ok", @bridge.value(false))])
                    }
                    return @bridge.object([
                      ("ok", @bridge.value(true)),
                      (
                        "json",
                        @bridge.value(() => {
                          @bridge.promise(() => {
                            if @bridge.truth(v_path) {
                              @bridge.list([
                                @bridge.object([
                                  ("path", @bridge.value("raw/Original.CSV")),
                                ]),
                                @bridge.object([
                                  ("path", @bridge.value("raw/ignored.md")),
                                ]),
                                @bridge.object([
                                  ("path", @bridge.value("raw/Hidden.tsv")),
                                  ("readable", @bridge.value(false)),
                                ]),
                              ])
                            } else {
                              @bridge.list([
                                @bridge.object([
                                  ("path", @bridge.value("raw")),
                                  (
                                    "display_name",
                                    @bridge.value("Raw Evidence"),
                                  ),
                                  ("kind", @bridge.value("Directory")),
                                ]),
                              ])
                            }
                          })
                        }),
                      ),
                    ])
                  }
                  return @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "json",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          if @bridge.truth(
                              @bridge.checked_call(v_path, "endsWith", [
                                @bridge.value(".md"),
                              ]),
                            ) {
                            @bridge.object([
                              ("content", v_text),
                              ("versions", @bridge.list([])),
                            ])
                          } else {
                            @bridge.object([("content", v_source)])
                          }
                        })
                      }),
                    ),
                  ])
                })
              }),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "renderVersions"), [
                v_root,
                @bridge.object([
                  ("workspace", @bridge.value("week")),
                  ("path", @bridge.value("wiki/r.md")),
                  ("editable", @bridge.value(true)),
                  ("number", @bridge.value("27")),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(v_root, "textContent"),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Could not load"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            ({
              v_failed = @bridge.value(false)
              v_failed
            })
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value(".version-files button"),
                ]),
                "onclick",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value(".version-file"),
                ]),
                "onclick",
                [],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value(".version-files"),
                ]),
                "textContent",
              ),
              @bridge.value("Original.CSV"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_calls,
              @bridge.list([
                @bridge.value("wiki/r.md"),
                @bridge.value(""),
                @bridge.value(""),
                @bridge.value("raw"),
              ]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value(".version-file"),
                ]),
                "onclick",
                [],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("textarea"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            let v_column : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value("[aria-label=\"Column\"]")],
            )
            @bridge.put(v_column, "value", @bridge.value("2")) |> ignore
            @bridge.checked_call(v_column, "onchange", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("textarea"),
                ]),
                "value",
              ),
              @bridge.value("32 signed, 28 visited"),
            ])
            |> ignore
            v_number.val = @bridge.checked_call(v_root, "querySelector", [
              @bridge.value("[aria-label=\"Number to check\"]"),
            ])
            @bridge.put(v_number.val, "value", @bridge.value("0")) |> ignore
            @bridge.resolve(@bridge.checked_call(v_number.val, "onchange", []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("textarea"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("input"),
                ]),
                "value",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(@bridge.global("document"), "activeElement"),
                "getAttribute",
                [@bridge.value("aria-label")],
              ),
              @bridge.value("Number to check"),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old) |> ignore
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a prior receipt only applies to the checked occurrence and the same column header",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [@bridge.value("<main></main>")],
        )
        let v_old : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.put(
              @bridge.global("globalThis"),
              "document",
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
            )
            |> ignore
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("main")],
            )
            let v_original : @bridge.V = @bridge.value("name,visited\nA,28")
            let v_passage : @bridge.V = @bridge.value("28 signed, 28 visited")
            let v_proof : @bridge.V = {
              let object_2801 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_2801,
                @bridge.checked_invoke(
                  @bridge.get(bindings, "columnEvidence"),
                  [
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "parseTaskCsv"),
                      [v_original],
                    ),
                    @bridge.value(1),
                    @bridge.value(0),
                  ],
                ),
              ])
              |> ignore
              @bridge.put(object_2801, "path", @bridge.value("raw/table.csv"))
              |> ignore
              @bridge.put(object_2801, "passage", v_passage) |> ignore
              @bridge.put(object_2801, "offset", @bridge.value(11)) |> ignore
              object_2801
            }
            let v_options : @bridge.V = @bridge.object([
              ("workspace", @bridge.value("week")),
              ("path", @bridge.value("wiki/r.md")),
              ("editable", @bridge.value(true)),
              ("number", @bridge.value("28")),
            ])
            @bridge.put(
              @bridge.global("globalThis"),
              "fetch",
              @bridge.value((v_url : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "json",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          if @bridge.truth(
                              @bridge.checked_call(v_url, "includes", [
                                @bridge.value("/entries?"),
                              ]),
                            ) {
                            @bridge.list([])
                          } else if @bridge.truth(
                              @bridge.checked_call(v_url, "includes", [
                                @bridge.value("table.csv"),
                              ]),
                            ) {
                            @bridge.object([
                              (
                                "content",
                                @bridge.checked_call(v_original, "replace", [
                                  @bridge.value("visited"),
                                  @bridge.value("signed"),
                                ]),
                              ),
                            ])
                          } else if @bridge.truth(
                              @bridge.checked_call(v_url, "includes", [
                                @bridge.value("version=old"),
                              ]),
                            ) {
                            @bridge.object([("source_content", v_original)])
                          } else {
                            @bridge.object([
                              (
                                "content",
                                @bridge.add(
                                  v_passage,
                                  @bridge.value("\nNew expense"),
                                ),
                              ),
                              ("digest", @bridge.value("new")),
                              (
                                "versions",
                                @bridge.list([
                                  @bridge.object([
                                    ("id", @bridge.value("old")),
                                    ("digest", @bridge.value("old")),
                                    ("proof", v_proof),
                                    ("created_at", @bridge.value(1000)),
                                  ]),
                                ]),
                              ),
                            ])
                          }
                        })
                      }),
                    ),
                  ])
                })
              }),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "renderVersions"), [
                v_root,
                {
                  let object_3346 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_3346, v_options,
                  ])
                  |> ignore
                  @bridge.put(object_3346, "at", @bridge.value(0)) |> ignore
                  object_3346
                },
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".version-evidence"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "renderVersions"), [
                v_root,
                {
                  let object_3458 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_3458, v_options,
                  ])
                  |> ignore
                  @bridge.put(object_3458, "at", @bridge.value(11)) |> ignore
                  object_3458
                },
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value(".version-evidence"),
                ]),
                "textContent",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Source changed"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".version-evidence strong"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[aria-label=\"Column\"]"),
                ]),
                "value",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".version-changes .primary-button"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old) |> ignore
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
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
      "exact occurrence and row selection distinguish duplicated numbers and unchanged unrelated cells",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value("报名 32 人\n到场 32 人")
      let v_points : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "occurrences"),
        [
          v_text,
          @bridge.object([
            ("context", @bridge.value("到场 32 人")),
            ("offset", @bridge.value(3)),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_points, "map", [
          @bridge.value((v_p : @bridge.V) => @bridge.get(v_p, "exact")),
        ]),
        @bridge.list([@bridge.value(false), @bridge.value(true)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_points, @bridge.text(@bridge.value(1))), "at"),
        @bridge.call(v_text, "lastIndexOf", [@bridge.value("32")]),
      ])
      |> ignore
      let v_source : @bridge.V = @bridge.value(
        "name,count\n\"a,1\",13.1\nb,14.9\n",
      )
      let v_sheet : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "parseTaskCsv"),
        [v_source],
      )
      let v_proof : @bridge.V = {
        let object_4292 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_4292,
          @bridge.invoke(@bridge.get(bindings, "columnEvidence"), [
            v_sheet,
            @bridge.value(1),
            @bridge.value(0),
          ]),
        ])
        |> ignore
        @bridge.put(object_4292, "path", @bridge.value("raw/check.csv"))
        |> ignore
        object_4292
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_proof, "value"),
        @bridge.value("28.0"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "columnEvidence"), [
            v_sheet,
            @bridge.value(1),
            @bridge.value(3),
          ]),
          "value",
        ),
        @bridge.value("14.9"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "columnEvidence"), [
          v_sheet,
          @bridge.value(0),
          @bridge.value(0),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "compareProof"), [
          v_proof,
          @bridge.object([
            (
              "content",
              @bridge.call(v_source, "replace", [
                @bridge.value("a,1"),
                @bridge.value("other"),
              ]),
            ),
          ]),
        ]),
        @bridge.value("same"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "compareProof"), [
          v_proof,
          @bridge.object([
            (
              "content",
              @bridge.call(v_source, "replace", [
                @bridge.value("13.1"),
                @bridge.value("12.1"),
              ]),
            ),
          ]),
        ]),
        @bridge.value("changed"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "compareProof"), [
          v_proof, @bridge.null_value,
        ]),
        @bridge.value("missing"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a missing receipt never labels live bytes as that run, and the original can be opened and compared",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [@bridge.value("<main></main>")],
        )
        let v_old : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.put(
              @bridge.global("globalThis"),
              "document",
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
            )
            |> ignore
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("main")],
            )
            @bridge.put(
              @bridge.global("globalThis"),
              "fetch",
              @bridge.value((v_url : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "json",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          if @bridge.truth(
                              @bridge.checked_call(v_url, "includes", [
                                @bridge.value("version=old"),
                              ]),
                            ) {
                            @bridge.object([
                              ("content", @bridge.value("32")),
                              (
                                "version",
                                @bridge.object([("id", @bridge.value("old"))]),
                              ),
                            ])
                          } else {
                            @bridge.object([
                              ("content", @bridge.value("28")),
                              (
                                "versions",
                                @bridge.list([
                                  @bridge.object([
                                    ("id", @bridge.value("old")),
                                    ("digest", @bridge.value("sample")),
                                    ("created_at", @bridge.value(1000)),
                                  ]),
                                ]),
                              ),
                            ])
                          }
                        })
                      }),
                    ),
                  ])
                })
              }),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "renderVersions"), [
                v_root,
                @bridge.object([
                  ("path", @bridge.value("wiki/r.md")),
                  ("workspace", @bridge.value("book")),
                  ("run", @bridge.value("absent")),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(v_root, "textContent"),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("No retained copy"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            let v_picker : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value("select")],
            )
            @bridge.put(v_picker, "value", @bridge.value("old")) |> ignore
            @bridge.resolve(@bridge.checked_call(v_picker, "onchange", []))
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("del"),
                ]),
                "textContent",
              ),
              @bridge.value("32"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("ins"),
                ]),
                "textContent",
              ),
              @bridge.value("28"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("pre"),
                ]),
                "textContent",
              ),
              @bridge.value("32"),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old) |> ignore
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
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
      "research counts completed fields and never infers that the document was read",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value("<main></main>"),
          @bridge.object([("url", @bridge.value("http://localhost"))]),
        ],
      )
      {
        let outcome = @bridge.attempt(() => {
          @bridge.put(
            @bridge.global("globalThis"),
            "document",
            @bridge.get(@bridge.get(v_dom, "window"), "document"),
          )
          |> ignore
          @bridge.put(
            @bridge.global("globalThis"),
            "localStorage",
            @bridge.get(@bridge.get(v_dom, "window"), "localStorage"),
          )
          |> ignore
          let v_panel : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "renderResearchTab"),
            [
              @bridge.object([
                ("workspace_id", @bridge.value("weekly")),
                ("selected_document", @bridge.value("wiki/report.md")),
              ]),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(v_panel, "textContent"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("0 \\/ 6"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.call(
            @bridge.call(v_panel, "querySelector", [
              @bridge.value("[data-testid=\"research-load-example\"]"),
            ]),
            "click",
            [],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(v_panel, "textContent"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("6 \\/ 6"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.call(
            @bridge.call(v_panel, "querySelector", [
              @bridge.value("[data-testid=\"research-toggle-overview\"]"),
            ]),
            "click",
            [],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_panel, "querySelectorAll", [@bridge.value("svg")]),
              "length",
            ),
            @bridge.value(6),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "match", [
            @bridge.get(v_panel, "textContent"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("not been reviewed"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
            @bridge.get(v_panel, "textContent"),
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("[\\u4e00-\\u9fff]"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          None
        })
        @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
        @bridge.remove(@bridge.global("globalThis"), "localStorage") |> ignore
        @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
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
      "a rule links to the selected revision, previews its wording and can be withdrawn",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_dom : @bridge.V = @bridge.checked_construct(
          @bridge.get(bindings, "JSDOM"),
          [@bridge.value("<main></main>")],
        )
        let v_old_fetch : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        let v_requests : @bridge.V = @bridge.list([])
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.put(
              @bridge.global("globalThis"),
              "document",
              @bridge.get(@bridge.get(v_dom, "window"), "document"),
            )
            |> ignore
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("main")],
            )
            let v_older : @bridge.V = @bridge.object([
              ("id", @bridge.value("id1")),
              ("digest", @bridge.value("digest1")),
              ("created_at", @bridge.value(1000)),
            ])
            let v_current : @bridge.V = @bridge.object([
              ("id", @bridge.value("id2")),
              ("digest", @bridge.value("digest2")),
              ("created_at", @bridge.value(2000)),
            ])
            @bridge.put(
              @bridge.global("globalThis"),
              "fetch",
              @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.object([
                    ("ok", @bridge.value(true)),
                    (
                      "json",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          if @bridge.truth(@bridge.get(v_options, "body")) {
                            let v_data : @bridge.V = @bridge.checked_call(
                              @bridge.global("JSON"),
                              "parse",
                              [@bridge.get(v_options, "body")],
                            )
                            @bridge.checked_call(v_requests, "push", [v_data])
                            |> ignore
                            return {
                              let object_7144 = @bridge.object([])
                              @bridge.call(@bridge.global("Object"), "assign", [
                                object_7144, v_data,
                              ])
                              |> ignore
                              @bridge.put(
                                object_7144,
                                "id",
                                @bridge.value("rule1"),
                              )
                              |> ignore
                              @bridge.put(
                                object_7144,
                                "revision",
                                @bridge.value(1),
                              )
                              |> ignore
                              object_7144
                            }
                          }
                          if @bridge.truth(
                              @bridge.checked_call(v_url, "includes", [
                                @bridge.value("version=id1"),
                              ]),
                            ) {
                            return @bridge.object([
                              ("content", @bridge.value("prior")),
                              ("version", v_older),
                            ])
                          }
                          return @bridge.object([
                            ("content", @bridge.value("updated")),
                            ("digest", @bridge.get(v_current, "digest")),
                            ("versions", @bridge.list([v_current, v_older])),
                          ])
                        })
                      }),
                    ),
                  ])
                })
              }),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "renderVersions"), [
                v_root,
                @bridge.object([
                  ("workspace", @bridge.value("my-book")),
                  ("path", @bridge.value("wiki/weekly.md")),
                  ("version", @bridge.value("id1")),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_requests, "length"),
              @bridge.value(0),
            ])
            |> ignore
            let v_form : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value("form")],
            )
            let v_name : @bridge.V = @bridge.checked_call(
              v_form,
              "querySelector",
              [@bridge.value("input")],
            )
            let v_detail : @bridge.V = @bridge.checked_call(
              v_form,
              "querySelector",
              [@bridge.value("textarea")],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_form, "querySelector", [
                  @bridge.value("button"),
                ]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.put(v_name, "value", @bridge.value("Slides")) |> ignore
            @bridge.put(
              v_detail,
              "value",
              @bridge.value("Include the result alongside the explanation."),
            )
            |> ignore
            @bridge.checked_call(v_detail, "oninput", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.get(v_form, "textContent"),
                "includes",
                [@bridge.get(v_detail, "value")],
              ),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_form, "onsubmit", [
                @bridge.object([
                  ("preventDefault", @bridge.value(() => @bridge.missing)),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.get(v_requests, @bridge.text(@bridge.value(0))),
                "source",
              ),
              @bridge.object([
                ("path", @bridge.value("wiki/weekly.md")),
                ("version_id", @bridge.value("id1")),
                ("digest", @bridge.value("digest1")),
                ("created_at", @bridge.value(1000)),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_requests, @bridge.text(@bridge.value(0))),
                "scope",
              ),
              @bridge.value("workspace"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("details.version-rule"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value(".version-rule button"),
                ]),
                "onclick",
                [],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(v_requests, @bridge.text(@bridge.value(1))),
              @bridge.object([
                ("workspace_id", @bridge.value("my-book")),
                ("id", @bridge.value("rule1")),
                ("action", @bridge.value("forget")),
                ("expected_revision", @bridge.value(1)),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(v_root, "textContent"),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Rule removed"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "renderVersions"), [
                v_root,
                @bridge.object([
                  ("workspace", @bridge.value("my-book")),
                  ("path", @bridge.value("wiki/weekly.md")),
                ]),
              ]),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("details.version-rule"),
              ]),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_old_fetch)
          |> ignore
          @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
          @bridge.checked_call(@bridge.get(v_dom, "window"), "close", [])
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
