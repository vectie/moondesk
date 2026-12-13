///|
/// ui/rabbita-desk/current-work.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "current work groups by decision, reopens the right conversation and hides duplicate paths",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.object([
        ("workspace_id", @bridge.value("b")),
        (
          "code_tasks",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("a")),
              ("title", @bridge.value("Fix")),
              ("updated_at", @bridge.value(21)),
            ]),
          ]),
        ),
        (
          "recent_paths",
          @bridge.list([
            @bridge.value("dir"),
            @bridge.value("dir/input.md"),
            @bridge.value("dir/other.md"),
          ]),
        ),
        ("recent_directories", @bridge.list([@bridge.value("dir")])),
      ])
      let v_threads : @bridge.V = @bridge.list([
        @bridge.object([
          ("id", @bridge.value("a")),
          ("title", @bridge.value("Report")),
          ("document", @bridge.value("dir/input.md")),
          ("updated_at", @bridge.value(20)),
          ("chat", @bridge.list([])),
        ]),
        @bridge.object([
          ("id", @bridge.value("b")),
          ("archived", @bridge.value(true)),
        ]),
      ])
      let v_failures : @bridge.V = @bridge.call(
        @bridge.global("Array"),
        "from",
        [
          @bridge.object([("length", @bridge.value(8))]),
          @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
            @bridge.object([
              ("id", v_i),
              ("goal_id", @bridge.value("g")),
              ("conversation_id", @bridge.value("a")),
              ("run_id", @bridge.add(@bridge.value("failure-"), v_i)),
              ("decision", @bridge.value("failed")),
              ("created_at", @bridge.add(v_i, @bridge.value(1))),
            ])
          }),
        ],
      )
      let v_rows : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "currentWork"),
        [v_state, v_threads, v_failures],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_rows, "map", [
          @bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "key")),
        ]),
        @bridge.list([
          @bridge.value("thread:a"),
          @bridge.value("code:a"),
          @bridge.value("file:dir/other.md"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_rows, @bridge.text(@bridge.value(0))),
            "item",
          ),
          "run_id",
        ),
        @bridge.value("failure-7"),
      ])
      |> ignore
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [@bridge.value("<aside/>")],
      )
      let v_host : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(v_dom, "window"), "document"),
        "querySelector",
        [@bridge.value("aside")],
      )
      let mut v_clicked : @bridge.V = @bridge.missing
      @bridge.invoke(@bridge.get(bindings, "renderCurrentWork"), [
        v_host,
        v_rows,
        @bridge.value((v_row : @bridge.V) => {
          ({
            v_clicked = v_row
            v_clicked
          })
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(
        @bridge.call(v_host, "querySelector", [@bridge.value("button")]),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_clicked, "item"), "run_id"),
        @bridge.value("failure-7"),
      ])
      |> ignore
      let v_recovered : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "currentWork"),
        [
          v_state,
          v_threads,
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_failures]),
              @bridge.list([
                @bridge.object([
                  ("id", @bridge.value(9)),
                  ("run_id", @bridge.value("done")),
                  ("goal_id", @bridge.value("g")),
                  ("conversation_id", @bridge.value("a")),
                  ("decision", @bridge.value("done")),
                  ("created_at", @bridge.value(11)),
                ]),
              ]),
            ]),
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_recovered, "map", [
          @bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "kind")),
        ]),
        @bridge.list([
          @bridge.value("code"),
          @bridge.value("thread"),
          @bridge.value("file"),
        ]),
      ])
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "renderCurrentWork"), [
        v_host,
        v_recovered,
        @bridge.value((v_row : @bridge.V) => {
          ({
            v_clicked = v_row
            v_clicked
          })
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(
        @bridge.get(
          @bridge.call(v_host, "querySelectorAll", [@bridge.value("button")]),
          @bridge.text(@bridge.value(1)),
        ),
        "click",
        [],
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_clicked, "item"), "id"),
        @bridge.value("a"),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "reading Desk, refreshing, and re-opening the same buffer do not reorder recent work",
    ),
    @bridge.value(() => {
      let v_code : @bridge.V = @bridge.object([
        ("workspace_mode", @bridge.value("Code")),
        ("opened_source", @bridge.value("main.tex")),
      ])
      let v_visits : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "workVisit"),
        [v_code, @bridge.list([]), @bridge.value(200)],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "workVisit"), [
          v_code,
          v_visits,
          @bridge.value(500),
        ]),
        v_visits,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "workVisit"), [
          {
            let object_1810 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_1810, v_code,
            ])
            |> ignore
            @bridge.put(object_1810, "workspace_mode", @bridge.value("Desk"))
            |> ignore
            object_1810
          },
          v_visits,
          @bridge.value(600),
        ]),
        v_visits,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "currentWork"), [
              @bridge.object([("visits", v_visits)]),
              @bridge.list([]),
            ]),
            @bridge.text(@bridge.value(0)),
          ),
          "item",
        ),
        @bridge.value("main.tex"),
      ])
      |> ignore
      let v_session : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "workVisit"),
        [
          {
            let object_1950 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_1950, v_code,
            ])
            |> ignore
            @bridge.put(
              object_1950,
              "code_tasks",
              @bridge.list([
                @bridge.object([
                  ("id", @bridge.value("1")),
                  ("title", @bridge.value("Fix")),
                ]),
              ]),
            )
            |> ignore
            @bridge.put(object_1950, "code_session_id", @bridge.value("1"))
            |> ignore
            object_1950
          },
          v_visits,
          @bridge.value(700),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "currentWork"), [
              @bridge.object([("visits", v_session)]),
              @bridge.list([]),
            ]),
            @bridge.text(@bridge.value(0)),
          ),
          "title",
        ),
        @bridge.value("Fix"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "currentWork"), [
              @bridge.object([
                ("visits", v_session),
                ("code_listed", @bridge.value(true)),
              ]),
              @bridge.list([]),
            ]),
            @bridge.text(@bridge.value(0)),
          ),
          "item",
        ),
        @bridge.value("main.tex"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
