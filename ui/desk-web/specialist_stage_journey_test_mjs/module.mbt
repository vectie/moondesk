///|
/// ui/rabbita-desk/specialist-stage-journey.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_book : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_creator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  v_fixture.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_raw : @bridge.V = @bridge.checked_call(
        @bridge.global("JSON"),
        "stringify",
        [
          @bridge.object([
            ("contract", @bridge.value("moondesk.specialist-library.v1")),
            ("records", @bridge.list([v_creator.val])),
          ]),
        ],
      )
      let v_sent : @bridge.V = @bridge.list([])
      let mut v_ready : @bridge.V = @bridge.value(true)
      let mut v_serial : @bridge.V = @bridge.value(0)
      let v_c : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "createSpecialistController"),
        [
          @bridge.object([
            ("scope", @bridge.value("journey")),
            (
              "storage",
              @bridge.object([
                ("getItem", @bridge.value(() => { return v_raw })),
              ]),
            ),
            (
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
            ),
            (
              "dispatch",
              @bridge.variadic(
                @bridge.value((v_args : @bridge.V) => {
                  @bridge.call(v_sent, "push", [v_args])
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
                            (
                              "agents",
                              @bridge.list([
                                {
                                  let object_1299 = @bridge.object([])
                                  @bridge.call(
                                    @bridge.global("Object"),
                                    "assign",
                                    [object_1299, v_book.val],
                                  )
                                  |> ignore
                                  @bridge.put(
                                    object_1299,
                                    "contract_id",
                                    @bridge.value("moonsuite.agent-passport.v1"),
                                  )
                                  |> ignore
                                  @bridge.put(
                                    object_1299,
                                    "source_kind",
                                    @bridge.value("moonbook"),
                                  )
                                  |> ignore
                                  @bridge.put(
                                    object_1299,
                                    "status",
                                    if @bridge.truth(v_ready) {
                                      @bridge.value("ready")
                                    } else {
                                      @bridge.value("unavailable")
                                    },
                                  )
                                  |> ignore
                                  @bridge.put(
                                    object_1299,
                                    "capabilities",
                                    @bridge.list([]),
                                  )
                                  |> ignore
                                  object_1299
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
        ],
      )
      @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
      @bridge.checked_call(v_c, "reopen", [@bridge.value("Composed")]) |> ignore
      return @bridge.object([
        ("c", v_c),
        ("sent", v_sent),
        (
          "unavailable",
          @bridge.value(() => {
            ({
              v_ready = @bridge.value(false)
              v_ready
            })
            |> ignore
            @bridge.missing
          }),
        ),
      ])
    })
  })
  v_book.val = @bridge.object([
    ("workspace_id", @bridge.value("research")),
    ("book_id", @bridge.value("research")),
    ("version", @bridge.value("1")),
    ("name", @bridge.value("Research")),
  ])
  let v_source : @bridge.V = @bridge.value((v_name : @bridge.V) => {
    @bridge.object([
      ("contract", @bridge.value("moondesk.specialist-preset.v1")),
      ("id", v_name),
      ("revision", @bridge.value(2)),
      ("name", v_name),
      ("purpose", @bridge.value("Do " + @bridge.text(v_name) + "")),
      ("example", @bridge.value("Example " + @bridge.text(v_name) + "")),
      ("book", v_book.val),
      ("capabilities", @bridge.list([])),
      (
        "knowledge_paths",
        @bridge.list([@bridge.value("wiki/" + @bridge.text(v_name) + ".md")]),
      ),
    ])
  })
  let v_composition : @bridge.V = @bridge.object([
    ("contract", @bridge.get(bindings, "compositionContract")),
    (
      "stages",
      @bridge.list([
        @bridge.object([
          ("source", @bridge.invoke(v_source, [@bridge.value("Researcher")])),
          ("handoff", @bridge.value("Cited findings for the writer")),
        ]),
        @bridge.object([
          ("source", @bridge.invoke(v_source, [@bridge.value("Writer")])),
          ("handoff", @bridge.value("A final concise brief")),
        ]),
      ]),
    ),
  ])
  v_creator.val = {
    let object_765 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [
      object_765,
      @bridge.invoke(v_source, [@bridge.value("Composed")]),
    ])
    |> ignore
    @bridge.put(object_765, "composition", v_composition) |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      object_765,
      @bridge.invoke(@bridge.get(bindings, "compositionSelections"), [
        v_composition,
      ]),
    ])
    |> ignore
    object_765
  }
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "two-stage task prepares exact snapshots and carries observed output through ordinary chat preparation",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_1682 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_fixture.val, []),
        )
        let v_c : @bridge.V = @bridge.get(group_1682, "c")
        let v_sent : @bridge.V = @bridge.get(group_1682, "sent")
        @bridge.checked_call(v_c, "editStageTask", [
          @bridge.value("Compare project Alpha for our readers"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "startStageJourney", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "selectJourneyStage", [@bridge.value(1)]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "previewJourneyStage", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareJourneyStage", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_sent, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Compare project Alpha for our readers"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(v_sent, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Specialist: Researcher \\(revision 2\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(
            @bridge.get(v_sent, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(2)),
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Specialist: Composed|Ordered specialist stages"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.get(
                @bridge.get(v_sent, @bridge.text(@bridge.value(0))),
                @bridge.text(@bridge.value(3)),
              ),
            ]),
            "knowledge_paths",
          ),
          @bridge.list([@bridge.value("wiki/Researcher.md")]),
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
                      @bridge.get(v_sent, @bridge.text(@bridge.value(0))),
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "open"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "stageJourney"),
            "outputs",
          ),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "recordStageOutput", [
            @bridge.value("Alpha has two cited strengths [source A]."),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "selectJourneyStage", [@bridge.value(1)]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "previewJourneyStage", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "stageJourney"),
            "preview",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Alpha has two cited strengths \\[source A\\]"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "stageJourney"),
            "preview",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Original composed task:\\nCompare project Alpha"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareJourneyStage", [])),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.get(
                @bridge.get(v_sent, @bridge.text(@bridge.value(1))),
                @bridge.text(@bridge.value(3)),
              ),
            ]),
            "knowledge_paths",
          ),
          @bridge.list([@bridge.value("wiki/Writer.md")]),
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
                      @bridge.get(v_sent, @bridge.text(@bridge.value(1))),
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
        @bridge.checked_call(v_c, "recordStageOutput", [
          @bridge.value("Final Alpha brief"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "stageJourney"),
            "outputs",
          ),
          @bridge.list([
            @bridge.value("Alpha has two cited strengths [source A]."),
            @bridge.value("Final Alpha brief"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "selectJourneyStage", [@bridge.value(0)])
        |> ignore
        @bridge.checked_call(v_c, "recordStageOutput", [
          @bridge.value("Corrected finding"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "stageJourney"),
            "outputs",
          ),
          @bridge.list([@bridge.value("Corrected finding")]),
        ])
        |> ignore
        @bridge.checked_call(v_c, "selectJourneyStage", [@bridge.value(1)])
        |> ignore
        @bridge.checked_call(v_c, "previewJourneyStage", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "stageJourney"),
            "preview",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Corrected finding"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "stageJourney"),
            "preview",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("two cited strengths"),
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
      "task files survive stage preparation in the captured journey; Book availability still gates dispatch",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_fixture.val, []),
        )
        let group_3731 : @bridge.V = v_h
        let v_c : @bridge.V = @bridge.get(group_3731, "c")
        let v_sent : @bridge.V = @bridge.get(group_3731, "sent")
        let v_bytes : @bridge.V = @bridge.checked_call(
          @bridge.checked_construct(@bridge.global("TextEncoder"), []),
          "encode",
          [@bridge.value("Fixture evidence")],
        )
        @bridge.resolve(
          @bridge.checked_call(v_c, "addTaskFile", [
            @bridge.object([
              ("name", @bridge.value("evidence.txt")),
              ("size", @bridge.get(v_bytes, "byteLength")),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.promise(() => @bridge.get(v_bytes, "buffer"))
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(v_c, "startStageJourney", []) |> ignore
        @bridge.checked_call(v_c, "previewJourneyStage", []) |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "prepareJourneyStage", []))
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
                      @bridge.get(v_sent, @bridge.text(@bridge.value(0))),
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
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "taskFiles"),
            "length",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(v_c, "open", [])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_c, "recordStageOutput", [@bridge.value("")]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(v_c, "recordStageOutput", [
          @bridge.value("Observed finding"),
        ])
        |> ignore
        @bridge.checked_call(v_c, "selectJourneyStage", [@bridge.value(1)])
        |> ignore
        @bridge.checked_call(v_c, "previewJourneyStage", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_c, "state"), "stageJourney"),
            "preview",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Fixture evidence"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_h, "unavailable", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(@bridge.checked_call(v_c, "prepareJourneyStage", [])),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_sent, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(v_c, "revise", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_c, "state"), "stageJourney"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
