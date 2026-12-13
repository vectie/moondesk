///|
/// ui/rabbita-desk/work-journey-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a Pack opened from details takes focus and excludes the covered catalog until return",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value(
            "<main class=\"pack-home-main\"><aside class=\"pack-inspector\"><h2>Review</h2><a href=\"/pack-apps/example/\" data-testid=\"pack-open\">Launch</a></aside></main>",
          ),
          @bridge.object([("url", @bridge.value("http://localhost/"))]),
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
            "location",
            @bridge.get(@bridge.get(v_dom, "window"), "location"),
          )
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "installPackWorkspace"), [
            @bridge.object([
              (
                "getOrigin",
                @bridge.value(() => {
                  @bridge.object([("title", @bridge.value("Draft"))])
                }),
              ),
            ]),
          ])
          |> ignore
          let v_link : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "querySelector",
            [@bridge.value("a")],
          )
          let v_catalog : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "querySelector",
            [@bridge.value("main")],
          )
          @bridge.call(v_link, "click", []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_catalog, "inert"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value(".pack-app-workspace iframe"),
              ]),
              "title",
            ),
            @bridge.value("Review"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(
              @bridge.get(@bridge.global("document"), "activeElement"),
              "getAttribute",
              [@bridge.value("aria-label")],
            ),
            @bridge.value("Back to Packs"),
          ])
          |> ignore
          @bridge.call(
            @bridge.get(@bridge.global("document"), "activeElement"),
            "click",
            [],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_catalog, "inert"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.global("document"), "activeElement"),
            v_link,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value(".pack-app-workspace"),
            ]),
            @bridge.null_value,
          ])
          |> ignore
          None
        })
        @bridge.remove(@bridge.global("globalThis"), "document") |> ignore
        @bridge.remove(@bridge.global("globalThis"), "location") |> ignore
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
      "task start and recent conversations have focused destinations",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "workPanelItems"), [
          @bridge.value("tasks"),
        ]),
        @bridge.list([
          @bridge.list([@bridge.value("tasks"), @bridge.value("Start a task")]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "workPanelItems"), [
          @bridge.value("threads"),
        ]),
        @bridge.list([
          @bridge.list([@bridge.value("threads"), @bridge.value("Recent tasks")]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "workPanelItems"), [
            @bridge.value("results"),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_1774 : @bridge.V = arg_0
              let v_id : @bridge.V = @bridge.get(group_1774, "0")
              return v_id
            }),
          ],
        ),
        @bridge.list([
          @bridge.value("results"),
          @bridge.value("artifacts"),
          @bridge.value("schedules"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "workPanelItems"), [
            @bridge.value("review"),
          ]),
          "some",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_1873 : @bridge.V = arg_0
              let v_id : @bridge.V = @bridge.get(group_1873, "0")
              @bridge.value(@bridge.equal(v_id, @bridge.value("tasks")))
            }),
          ],
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "server conversation refresh retains local draft, sources and open output",
    ),
    @bridge.value(() => {
      let v_position : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "taskPosition"),
        [
          @bridge.object([
            ("work_title", @bridge.value("Weekly report")),
            ("request_prompt", @bridge.value("Revise conclusion")),
            ("selected_document", @bridge.value("outputs/report.md")),
            ("task_files", @bridge.list([@bridge.value("sources/revenue.csv")])),
            (
              "task_context",
              @bridge.list([
                @bridge.object([
                  ("kind", @bridge.value("quote")),
                  ("value", @bridge.value("Sales")),
                ]),
              ]),
            ),
            ("current_directory", @bridge.value("outputs")),
          ]),
        ],
      )
      let v_merged : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "mergeTaskThreads"),
        [
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("report")),
              ("updated_at", @bridge.value(3)),
              (
                "chat",
                @bridge.list([
                  @bridge.object([
                    ("role", @bridge.value("assistant")),
                    ("content", @bridge.value("New answer")),
                  ]),
                ]),
              ),
            ]),
          ]),
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("report")),
              ("position", v_position),
              ("updated_at", @bridge.value(2)),
              ("chat", @bridge.list([])),
            ]),
            @bridge.object([
              ("id", @bridge.value("draft-a")),
              ("draft", @bridge.value(true)),
              ("updated_at", @bridge.value(4)),
            ]),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_merged, @bridge.text(@bridge.value(0))), "id"),
        @bridge.value("draft-a"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_merged, @bridge.text(@bridge.value(1))),
              "chat",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "content",
        ),
        @bridge.value("New answer"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(v_merged, @bridge.text(@bridge.value(1))),
          "position",
        ),
        v_position,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "output export includes its own conversation and sources, excluding another active task",
    ),
    @bridge.value(() => {
      let v_thread : @bridge.V = @bridge.object([
        ("id", @bridge.value("report")),
        (
          "position",
          @bridge.object([
            ("files", @bridge.list([@bridge.value("sources/report.csv")])),
          ]),
        ),
        (
          "chat",
          @bridge.list([
            @bridge.object([
              ("role", @bridge.value("artifact_ref")),
              (
                "content",
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("path", @bridge.value("outputs/report.md")),
                    ("label", @bridge.value("Report")),
                  ]),
                ]),
              ),
            ]),
            @bridge.object([
              ("role", @bridge.value("artifact_ref")),
              ("content", @bridge.value("{bad")),
            ]),
          ]),
        ),
      ])
      let v_artifacts : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "taskArtifacts"),
        [v_thread],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_artifacts,
        @bridge.list([
          @bridge.object([
            ("path", @bridge.value("outputs/report.md")),
            ("title", @bridge.value("Report")),
          ]),
        ]),
      ])
      |> ignore
      let v_output : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "taskResultPackage"),
        [
          @bridge.object([
            ("workspace", @bridge.value("Research")),
            ("selected_document", @bridge.value("other.md")),
            (
              "chat",
              @bridge.list([
                @bridge.object([
                  ("role", @bridge.value("user")),
                  ("content", @bridge.value("Other task")),
                ]),
              ]),
            ),
          ]),
          @bridge.object([
            ("title", @bridge.value("Report")),
            ("artifacts", v_artifacts),
          ]),
          v_thread,
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_output, "selected_document"),
        @bridge.value("outputs/report.md"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_output, "chat"),
        @bridge.get(v_thread, "chat"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_output, "sources"),
            @bridge.text(@bridge.value(0)),
          ),
          "path",
        ),
        @bridge.value("sources/report.csv"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a scheduled report carries the original book, sources and outputs and returns to its conversation",
    ),
    @bridge.value(() => {
      let v_origin : @bridge.V = @bridge.object([
        ("workspaceId", @bridge.value("book-a")),
        (
          "thread",
          @bridge.object([
            ("id", @bridge.value("chat-a")),
            (
              "position",
              @bridge.object([
                ("files", @bridge.list([@bridge.value("sources/report.csv")])),
              ]),
            ),
          ]),
        ),
        (
          "bundle",
          @bridge.object([
            ("title", @bridge.value("Report")),
            (
              "artifacts",
              @bridge.list([
                @bridge.object([("path", @bridge.value("outputs/report.md"))]),
              ]),
            ),
          ]),
        ),
      ])
      let v_payload : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "taskSchedulePayload"),
        [
          @bridge.object([
            ("id", @bridge.value("schedule-a")),
            ("title", @bridge.value("Weekly report")),
            ("prompt", @bridge.value("Update report")),
            ("model", @bridge.value("provider/model")),
            ("minutes", @bridge.value(10080)),
            ("start", @bridge.value("2026-10-20T09:00")),
            ("timezone", @bridge.value("Asia/Shanghai")),
            ("repeat", @bridge.value("weekly")),
          ]),
          v_origin,
          @bridge.call(@bridge.global("Date"), "parse", [
            @bridge.value("2026-10-14T00:00Z"),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_payload, "action"),
        @bridge.value("create"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_payload, "id"),
        @bridge.value("schedule-a"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_payload, "book_id"),
        @bridge.value("book-a"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_payload, "prompt"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("sources\\/report.csv"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_payload, "prompt"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("outputs\\/report.md"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_binding : @bridge.V = @bridge.object([
        (
          "schedule-a",
          @bridge.object([
            ("workspaceId", @bridge.value("book-a")),
            ("conversationId", @bridge.value("chat-a")),
            ("title", @bridge.value("Report")),
            ("outputPaths", @bridge.list([@bridge.value("outputs/report.md")])),
          ]),
        ),
      ])
      let v_schedules : @bridge.V = @bridge.list([
        @bridge.object([
          ("id", @bridge.value("schedule-a")),
          ("book_id", @bridge.value("book-a")),
          ("session_id", @bridge.value("run-chat")),
          ("last_command_id", @bridge.value("run-a")),
          ("last_finished_at", @bridge.value(1793350800)),
          ("last_status", @bridge.value("done")),
        ]),
      ])
      let v_results : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "linkedScheduleResults"),
        [
          v_schedules,
          v_binding,
          @bridge.value("book-a"),
          @bridge.value("chat-a"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_results, @bridge.text(@bridge.value(0))),
          "conversation_id",
        ),
        @bridge.value("chat-a"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_results, @bridge.text(@bridge.value(0))),
          "path",
        ),
        @bridge.value("outputs/report.md"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "linkedScheduleResults"), [
            v_schedules,
            v_binding,
            @bridge.value("book-b"),
          ]),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "linkedScheduleResults"), [
            v_schedules,
            v_binding,
            @bridge.value("book-a"),
            @bridge.value("chat-b"),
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
    @bridge.value("a coding preset stages a named editable task"),
    @bridge.value(() => {
      let v_preset : @bridge.V = @bridge.call(
        @bridge.get(bindings, "codingTaskPresets"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_item, "id"), @bridge.value("fix-bug")),
            )
          }),
        ],
      )
      let v_draft : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "taskDraft"),
        [
          @bridge.add(
            @bridge.get(v_preset, "prompt"),
            @bridge.value("The menu is clipped"),
          ),
          @bridge.value("code"),
          @bridge.get(v_preset, "title"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_draft, "kind"),
        @bridge.value("code"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_draft, "title"),
        @bridge.value("Fix a bug"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(v_draft, "prompt"),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("The menu is clipped$"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "taskDraft"), [
          @bridge.value("  Weekly report\nUse my sources "),
          @bridge.value("document"),
        ]),
        @bridge.object([
          ("prompt", @bridge.value("Weekly report\nUse my sources")),
          ("kind", @bridge.value("document")),
          ("title", @bridge.value("Weekly report")),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "switching task type refreshes suggestions without losing an unsent request",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [@bridge.value("<main></main>")],
      )
      {
        let outcome = @bridge.attempt(() => {
          let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
          let group_5563 : @bridge.V = @bridge.get(v_dom, "window")
          let v_document : @bridge.V = @bridge.get(group_5563, "document")
          let v__event : @bridge.V = @bridge.get(group_5563, "Event")
          let v_draft : @bridge.V = @bridge.object([
            ("kind", @bridge.value("code")),
            ("prompt", @bridge.value("")),
            ("title", @bridge.value("")),
          ])
          let mut v_submitted : @bridge.V = @bridge.missing
          let v_el : @bridge.V = @bridge.value((
            v_tag : @bridge.V,
            arg_1 : @bridge.V,
            arg_2 : @bridge.V,
          ) => {
            let v_class_name : @bridge.V = @bridge.defaulted(arg_1, () => {
              @bridge.value("")
            })
            let v_text : @bridge.V = @bridge.defaulted(arg_2, () => {
              @bridge.value("")
            })
            let v_node : @bridge.V = @bridge.call(v_document, "createElement", [
              v_tag,
            ])
            @bridge.put(v_node, "className", v_class_name) |> ignore
            @bridge.put(v_node, "textContent", v_text) |> ignore
            return v_node
          })
          v_render.val = @bridge.value(() => {
            @bridge.call(@bridge.get(v_document, "body"), "replaceChildren", [
              @bridge.invoke(@bridge.get(bindings, "renderTaskDraft"), [
                @bridge.object([
                  ("draft", v_draft),
                  ("workspace", @bridge.value("book")),
                  ("el", v_el),
                  ("onKindChange", v_render.val),
                  ("onPreset", @bridge.value(() => @bridge.missing)),
                  (
                    "onContinue",
                    @bridge.value((v_value : @bridge.V) => {
                      ({
                        v_submitted = v_value
                        v_submitted
                      })
                      |> ignore
                      @bridge.missing
                    }),
                  ),
                ]),
              ]),
            ])
          })
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_document, "querySelectorAll", [
                @bridge.value(".task-start-preset"),
              ]),
              "length",
            ),
            @bridge.value(3),
          ])
          |> ignore
          let v_input : @bridge.V = @bridge.call(v_document, "querySelector", [
            @bridge.value("textarea"),
          ])
          @bridge.put(
            v_input,
            "value",
            @bridge.value("Keep this unsent request"),
          )
          |> ignore
          @bridge.call(v_input, "dispatchEvent", [
            @bridge.construct(v__event, [@bridge.value("input")]),
          ])
          |> ignore
          let v_mode : @bridge.V = @bridge.call(v_document, "querySelector", [
            @bridge.value("select"),
          ])
          @bridge.put(v_mode, "value", @bridge.value("document")) |> ignore
          @bridge.call(v_mode, "dispatchEvent", [
            @bridge.construct(v__event, [@bridge.value("change")]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_document, "querySelector", [
                @bridge.value("textarea"),
              ]),
              "value",
            ),
            @bridge.value("Keep this unsent request"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_document, "querySelector", [
              @bridge.value(".task-start-presets"),
            ]),
            @bridge.null_value,
          ])
          |> ignore
          @bridge.call(
            @bridge.call(v_document, "querySelector", [@bridge.value("form")]),
            "dispatchEvent",
            [
              @bridge.construct(v__event, [
                @bridge.value("submit"),
                @bridge.object([("cancelable", @bridge.value(true))]),
              ]),
            ],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_submitted, "kind"),
            @bridge.value("document"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_submitted, "prompt"),
            @bridge.value("Keep this unsent request"),
          ])
          |> ignore
          None
        })
        @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
        match outcome {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.throw_error(failure)
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
