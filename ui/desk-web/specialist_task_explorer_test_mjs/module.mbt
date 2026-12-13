///|
/// ui/rabbita-desk/specialist-task-explorer.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_form : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  v_fixture.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_source : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value(
        "Subject,Reader,Private\nZulu,Founder,unmapped-secret\nAlpha,Ops,no\n,Founder,no\nalpha,Founder,no\nSea 海😀,Research,no",
      )
    })
    let v_csv : @bridge.V = {
      let object_598 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [
        object_598,
        @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [v_source]),
      ])
      |> ignore
      @bridge.put(
        object_598,
        "creator",
        @bridge.object([("task_form", v_form.val)]),
      )
      |> ignore
      @bridge.put(
        object_598,
        "mapping",
        @bridge.object([
          ("topic", @bridge.value(0)),
          ("audience", @bridge.value(1)),
        ]),
      )
      |> ignore
      @bridge.put(object_598, "corrections", @bridge.object([])) |> ignore
      @bridge.put(object_598, "inspected", @bridge.list([])) |> ignore
      object_598
    }
    @bridge.put(
      v_csv,
      "inspected",
      @bridge.call(
        @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
          v_form.val,
          v_csv,
          @bridge.get(v_csv, "mapping"),
        ]),
        "map",
        [
          @bridge.value((v_row : @bridge.V) => {
            let object_793 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [object_793, v_row])
            |> ignore
            @bridge.put(
              object_793,
              "brief",
              if @bridge.truth(
                  @bridge.get(@bridge.get(v_row, "errors"), "length"),
                ) {
                @bridge.value("")
              } else {
                @bridge.add(
                  @bridge.value("Exact brief: "),
                  @bridge.get(v_row, "task"),
                )
              },
            )
            |> ignore
            object_793
          }),
        ],
      ),
    )
    |> ignore
    return v_csv
  })
  v_form.val = @bridge.object([
    ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
    ("template", @bridge.value("Review {{topic}} for {{audience}}")),
  ])
  let v_view : @bridge.V = @bridge.value((v_csv : @bridge.V, arg_1 : @bridge.V) => {
    let v_patch : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    @bridge.invoke(@bridge.get(bindings, "exploreTaskRows"), [
      v_csv,
      {
        let object_936 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_936,
          @bridge.get(bindings, "defaultTaskExploration"),
        ])
        |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [object_936, v_patch])
        |> ignore
        object_936
      },
    ])
  })
  let v_indices : @bridge.V = @bridge.value((v_result : @bridge.V) => {
    @bridge.call(@bridge.get(v_result, "entries"), "map", [
      @bridge.value((v_entry : @bridge.V) => @bridge.get(v_entry, "index")),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "literal search uses only chosen current mapped inputs, retaining exact source identity",
    ),
    @bridge.value(() => {
      let v_csv : @bridge.V = @bridge.invoke(v_fixture.val, [])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([
              ("query", @bridge.value("FOUNDER")),
              ("field", @bridge.value("audience")),
            ]),
          ]),
        ]),
        @bridge.list([@bridge.value(0), @bridge.value(2), @bridge.value(3)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([
              ("query", @bridge.value("founder")),
              ("field", @bridge.value("topic")),
            ]),
          ]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("query", @bridge.value("unmapped-secret"))]),
          ]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("query", @bridge.value("Exact brief"))]),
          ]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("query", @bridge.value("海😀"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(4)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            @bridge.invoke(v_fixture.val, [
              @bridge.value("Subject,Reader\n.*[a],R\ntext,R"),
            ]),
            @bridge.object([("query", @bridge.value(".*[a]"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(0)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            @bridge.invoke(v_fixture.val, [
              @bridge.value("Subject,Reader\n\"line one\nline two\",R"),
            ]),
            @bridge.object([("query", @bridge.value("one\nline"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(0)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("query", @bridge.value(" Alpha "))]),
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
      "field ordering is stable, lexical and independent from source rows or corrections",
    ),
    @bridge.value(() => {
      let v_csv : @bridge.V = @bridge.invoke(v_fixture.val, [])
      let v_before : @bridge.V = @bridge.call(
        @bridge.global("JSON"),
        "stringify",
        [v_csv],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("sort", @bridge.value("topic"))]),
          ]),
        ]),
        @bridge.list([
          @bridge.value(2),
          @bridge.value(1),
          @bridge.value(3),
          @bridge.value(4),
          @bridge.value(0),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([
              ("sort", @bridge.value("topic")),
              ("direction", @bridge.value("desc")),
            ]),
          ]),
        ]),
        @bridge.list([
          @bridge.value(0),
          @bridge.value(4),
          @bridge.value(1),
          @bridge.value(3),
          @bridge.value(2),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("direction", @bridge.value("desc"))]),
          ]),
        ]),
        @bridge.list([
          @bridge.value(4),
          @bridge.value(3),
          @bridge.value(2),
          @bridge.value(1),
          @bridge.value(0),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            @bridge.invoke(v_fixture.val, [
              @bridge.value("Subject,Reader\n2,R\n10,R\n001,R"),
            ]),
            @bridge.object([("sort", @bridge.value("topic"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(2), @bridge.value(1), @bridge.value(0)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("JSON"), "stringify", [v_csv]),
        v_before,
      ])
      |> ignore
      for
        item_2422 in @bridge.entries(
          @bridge.get(
            @bridge.invoke(v_view, [
              v_csv,
              @bridge.object([("sort", @bridge.value("topic"))]),
            ]),
            "entries",
          ),
        ) {
        let v_entry : @bridge.V = item_2422
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_entry, "row"),
          @bridge.get(
            @bridge.get(v_csv, "inspected"),
            @bridge.text(@bridge.get(v_entry, "index")),
          ),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "whole-batch counts and status intersections distinguish matching from historical observations",
    ),
    @bridge.value(() => {
      let v_csv : @bridge.V = @bridge.invoke(v_fixture.val, [])
      @bridge.put(
        v_csv,
        "observations",
        @bridge.list([
          @bridge.invoke(@bridge.get(bindings, "captureTaskObservation"), [
            v_csv,
            @bridge.value(0),
            @bridge.get(
              @bridge.get(v_csv, "inspected"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value("An actual response"),
            @bridge.value(""),
          ]),
          @bridge.invoke(@bridge.get(bindings, "captureTaskObservation"), [
            v_csv,
            @bridge.value(0),
            @bridge.get(
              @bridge.get(v_csv, "inspected"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value("Second response"),
            @bridge.value(""),
          ]),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(v_csv, "observations"), "push", [
        @bridge.invoke(@bridge.get(bindings, "captureTaskObservation"), [
          v_csv,
          @bridge.value(1),
          @bridge.get(
            @bridge.get(v_csv, "inspected"),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.value("Old alpha response"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_csv, "inspected"),
        @bridge.text(@bridge.value(1)),
        {
          let object_2962 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_2962,
            @bridge.get(
              @bridge.get(v_csv, "inspected"),
              @bridge.text(@bridge.value(1)),
            ),
          ])
          |> ignore
          @bridge.put(
            object_2962,
            "values",
            {
              let object_2993 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_2993,
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_csv, "inspected"),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "values",
                ),
              ])
              |> ignore
              @bridge.put(object_2993, "topic", @bridge.value("Changed"))
              |> ignore
              object_2993
            },
          )
          |> ignore
          @bridge.put(
            object_2962,
            "corrected",
            @bridge.list([@bridge.value("topic")]),
          )
          |> ignore
          @bridge.put(object_2962, "task", @bridge.value("Changed task"))
          |> ignore
          @bridge.put(object_2962, "brief", @bridge.value("Changed brief"))
          |> ignore
          object_2962
        },
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("status", @bridge.value("observed"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(0)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("status", @bridge.value("unobserved"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(1), @bridge.value(3), @bridge.value(4)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("status", @bridge.value("historical"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(1)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("status", @bridge.value("needs-correction"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(2)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([
              ("status", @bridge.value("corrected")),
              ("query", @bridge.value("changed")),
            ]),
          ]),
        ]),
        @bridge.list([@bridge.value(1)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([
              ("status", @bridge.value("ready")),
              ("query", @bridge.value("founder")),
            ]),
          ]),
        ]),
        @bridge.list([@bridge.value(0), @bridge.value(3)]),
      ])
      |> ignore
      let v_result : @bridge.V = @bridge.invoke(v_view, [
        v_csv,
        @bridge.object([("query", @bridge.value("nothing-matches"))]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_result, "counts"),
        @bridge.object([
          ("all", @bridge.value(5)),
          ("ready", @bridge.value(4)),
          ("needs-correction", @bridge.value(1)),
          ("corrected", @bridge.value(1)),
          ("observed", @bridge.value(1)),
          ("unobserved", @bridge.value(3)),
          ("historical", @bridge.value(1)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_result, "entries"), "length"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "total"),
        @bridge.value(5),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_csv, "observations"), "push", [
        @bridge.invoke(@bridge.get(bindings, "captureTaskObservation"), [
          v_csv,
          @bridge.value(1),
          @bridge.get(
            @bridge.get(v_csv, "inspected"),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.value("New response"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("status", @bridge.value("historical"))]),
          ]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.invoke(v_view, [v_csv]), "entries"),
            @bridge.text(@bridge.value(1)),
          ),
          "historical",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.invoke(v_view, [v_csv]), "entries"),
            @bridge.text(@bridge.value(1)),
          ),
          "matching",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "duplicate inputs never borrow another source row observation; changed complete brief loses its match",
    ),
    @bridge.value(() => {
      let v_csv : @bridge.V = @bridge.invoke(v_fixture.val, [
        @bridge.value("Subject,Reader\nDuplicate,Reader\nDuplicate,Reader"),
      ])
      @bridge.put(
        v_csv,
        "observations",
        @bridge.list([
          @bridge.invoke(@bridge.get(bindings, "captureTaskObservation"), [
            v_csv,
            @bridge.value(1),
            @bridge.get(
              @bridge.get(v_csv, "inspected"),
              @bridge.text(@bridge.value(1)),
            ),
            @bridge.value("Observed only row 3"),
            @bridge.value(""),
          ]),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("status", @bridge.value("observed"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(1)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("status", @bridge.value("unobserved"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(0)]),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(v_csv, "inspected"),
          @bridge.text(@bridge.value(1)),
        ),
        "brief",
        @bridge.add(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_csv, "inspected"),
              @bridge.text(@bridge.value(1)),
            ),
            "brief",
          ),
          @bridge.value("\nNew file text"),
        ),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("status", @bridge.value("observed"))]),
          ]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(v_indices, [
          @bridge.invoke(v_view, [
            v_csv,
            @bridge.object([("status", @bridge.value("historical"))]),
          ]),
        ]),
        @bridge.list([@bridge.value(1)]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "uninspected or partly invalidated batches never expose stale rows or observation match counts",
    ),
    @bridge.value(() => {
      let v_csv : @bridge.V = @bridge.invoke(v_fixture.val, [])
      @bridge.put(
        v_csv,
        "observations",
        @bridge.list([
          @bridge.invoke(@bridge.get(bindings, "captureTaskObservation"), [
            v_csv,
            @bridge.value(0),
            @bridge.get(
              @bridge.get(v_csv, "inspected"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value("Response"),
            @bridge.value(""),
          ]),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(v_csv, "inspected"), "pop", []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_view, [v_csv]), "inspected"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(@bridge.invoke(v_view, [v_csv]), "entries"),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(@bridge.invoke(v_view, [v_csv]), "counts"),
          "observed",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.put(v_csv, "inspected", @bridge.list([])) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(v_view, [
              v_csv,
              @bridge.object([("status", @bridge.value("unobserved"))]),
            ]),
            "entries",
          ),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.invoke(v_view, [v_csv]), "total"),
        @bridge.value(5),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "exploration validates options and copies them without mutating defaults",
    ),
    @bridge.value(() => {
      let v_options : @bridge.V = {
        let object_5329 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_5329,
          @bridge.get(bindings, "defaultTaskExploration"),
        ])
        |> ignore
        @bridge.put(
          object_5329,
          "query",
          @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(200)]),
        )
        |> ignore
        object_5329
      }
      let v_result : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "validateTaskExploration"),
        [v_form.val, v_options],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
        v_result, v_options,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_result, v_options,
      ])
      |> ignore
      let v_invalid : @bridge.V = @bridge.list([
        @bridge.null_value,
        @bridge.list([]),
        @bridge.object([]),
        {
          let object_5535 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_5535, v_options,
          ])
          |> ignore
          @bridge.put(
            object_5535,
            "query",
            @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(201)]),
          )
          |> ignore
          object_5535
        },
        {
          let object_5575 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_5575, v_options,
          ])
          |> ignore
          @bridge.put(object_5575, "query", @bridge.value("\u{0000}")) |> ignore
          object_5575
        },
        {
          let object_5604 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_5604, v_options,
          ])
          |> ignore
          @bridge.put(object_5604, "query", @bridge.value(1)) |> ignore
          object_5604
        },
        {
          let object_5634 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_5634, v_options,
          ])
          |> ignore
          @bridge.put(object_5634, "field", @bridge.value("unknown")) |> ignore
          object_5634
        },
        {
          let object_5668 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_5668, v_options,
          ])
          |> ignore
          @bridge.put(object_5668, "sort", @bridge.value("original_cells"))
          |> ignore
          object_5668
        },
        {
          let object_5708 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_5708, v_options,
          ])
          |> ignore
          @bridge.put(object_5708, "status", @bridge.value("complete"))
          |> ignore
          object_5708
        },
        {
          let object_5744 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_5744, v_options,
          ])
          |> ignore
          @bridge.put(object_5744, "direction", @bridge.value("random"))
          |> ignore
          object_5744
        },
        {
          let object_5781 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_5781, v_options,
          ])
          |> ignore
          @bridge.put(object_5781, "extra", @bridge.value(true)) |> ignore
          object_5781
        },
      ])
      for item_5812 in @bridge.entries(v_invalid) {
        let v_value : @bridge.V = item_5812
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "validateTaskExploration"), [
              v_form.val,
              v_value,
            ])
          }),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("supported task fields"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(bindings, "defaultTaskExploration"), "query"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "100-row supported limit stays stable with ties, duplicate inputs, Unicode and corrections",
    ),
    @bridge.value(() => {
      let v_csv : @bridge.V = @bridge.invoke(v_fixture.val, [
        @bridge.add(
          @bridge.value("Subject,Reader\n"),
          @bridge.call(
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.object([("length", @bridge.value(100))]),
              @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                @bridge.value(
                  "" +
                  @bridge.text(
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                        ),
                      ) {
                      @bridge.value("海😀")
                    } else {
                      @bridge.value("same")
                    },
                  ) +
                  ",reader",
                )
              }),
            ]),
            "join",
            [@bridge.value("\n")],
          ),
        ),
      ])
      let v_result : @bridge.V = @bridge.invoke(v_view, [
        v_csv,
        @bridge.object([
          ("sort", @bridge.value("topic")),
          ("direction", @bridge.value("desc")),
        ]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_result, "entries"), "length"),
        @bridge.value(100),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.global("Set"), [
            @bridge.invoke(v_indices, [v_result]),
          ]),
          "size",
        ),
        @bridge.value(100),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.invoke(v_indices, [v_result]), "slice", [
          @bridge.value(0),
          @bridge.value(50),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(50))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            @bridge.add(
              @bridge.value(
                @bridge.number(v_i) * @bridge.number(@bridge.value(2)),
              ),
              @bridge.value(1),
            )
          }),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(@bridge.get(v_csv, "rows"), "map", [
          @bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "number")),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.object([("length", @bridge.value(100))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            @bridge.add(v_i, @bridge.value(2))
          }),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
