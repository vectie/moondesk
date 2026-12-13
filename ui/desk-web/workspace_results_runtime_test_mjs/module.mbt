///|
/// ui/rabbita-desk/workspace-results-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "result inbox joins scheduled outcomes to output files without duplicate runs",
    ),
    @bridge.value(() => {
      let v_bundles : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "resultBundles"),
        [
          @bridge.object([
            (
              "work",
              @bridge.list([
                @bridge.object([
                  ("type", @bridge.value("run")),
                  ("run_id", @bridge.value("r1")),
                  ("title", @bridge.value("Create report")),
                  ("status", @bridge.value("done")),
                ]),
                @bridge.object([
                  ("type", @bridge.value("artifact")),
                  ("run_id", @bridge.value("r1")),
                  ("title", @bridge.value("Report")),
                  ("path", @bridge.value("reports/result.md")),
                ]),
              ]),
            ),
          ]),
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("c1")),
              (
                "chat",
                @bridge.list([
                  @bridge.object([
                    ("role", @bridge.value("background_result")),
                    (
                      "content",
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.object([
                          ("id", @bridge.value("b1")),
                          ("run_id", @bridge.value("r1")),
                          ("summary", @bridge.value("Report ready")),
                          ("path", @bridge.value("reports/result.md")),
                          ("warning", @bridge.value(true)),
                        ]),
                      ]),
                    ),
                  ]),
                ]),
              ),
            ]),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_bundles, "length"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_bundles, @bridge.text(@bridge.value(0))),
            "artifacts",
          ),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_bundles, @bridge.text(@bridge.value(0))),
          "conversation_id",
        ),
        @bridge.value("c1"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "filterResultBundles"), [
            v_bundles,
            @bridge.value("attention"),
            @bridge.value("result.md"),
          ]),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      let v_receipts : @bridge.V = @bridge.object([
        (
          @bridge.text(
            @bridge.get(
              @bridge.get(v_bundles, @bridge.text(@bridge.value(0))),
              "id",
            ),
          ),
          @bridge.get(
            @bridge.get(v_bundles, @bridge.text(@bridge.value(0))),
            "revision",
          ),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "filterResultBundles"), [
            v_bundles,
            @bridge.value("unread"),
            @bridge.value(""),
            v_receipts,
          ]),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "filterResultBundles"), [
            @bridge.list([
              {
                let object_1612 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_1612,
                  @bridge.get(v_bundles, @bridge.text(@bridge.value(0))),
                ])
                |> ignore
                @bridge.put(
                  object_1612,
                  "revision",
                  @bridge.value("new result"),
                )
                |> ignore
                object_1612
              },
            ]),
            @bridge.value("unread"),
            @bridge.value(""),
            v_receipts,
          ]),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      let v_scheduled : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "resultBundles"),
        [
          @bridge.object([]),
          @bridge.list([]),
          @bridge.list([]),
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("nightly")),
              ("title", @bridge.value("Nightly review")),
              ("session_id", @bridge.value("code-nightly")),
              ("last_command_id", @bridge.value("run-1")),
              ("last_finished_at", @bridge.value(1793350800)),
              ("last_status", @bridge.value("failed")),
              ("prompt", @bridge.value("Review code")),
            ]),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_scheduled, @bridge.text(@bridge.value(0))),
          "conversation_kind",
        ),
        @bridge.value("code"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_scheduled, @bridge.text(@bridge.value(0))),
          "attention",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "result timestamps accept server millisecond strings, schedule seconds and ISO dates",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "resultTimestamp"), [
          @bridge.value("1791865577432"),
        ]),
        @bridge.value(1791865577432.0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "resultTimestamp"), [
          @bridge.value("1791865577"),
        ]),
        @bridge.value(1791865577000.0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "resultTimestamp"), [
          @bridge.value("2026-10-13T00:00:00Z"),
        ]),
        @bridge.call(@bridge.global("Date"), "parse", [
          @bridge.value("2026-10-13T00:00:00Z"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "calendar shows hourly events across the week and omits paused and past one-off work",
    ),
    @bridge.value(() => {
      let v_start : @bridge.V = @bridge.construct(@bridge.global("Date"), [
        @bridge.value("2026-10-13T00:00:00Z"),
      ])
      let v_seconds : @bridge.V = @bridge.value(
        @bridge.number(@bridge.call(v_start, "getTime", [])) /
        @bridge.number(@bridge.value(1000)),
      )
      let v_events : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "scheduleOccurrences"),
        [
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("hourly")),
              ("enabled", @bridge.value(true)),
              ("interval_seconds", @bridge.value(3600)),
              ("next_due_at", v_seconds),
            ]),
            @bridge.object([
              ("id", @bridge.value("once")),
              ("enabled", @bridge.value(true)),
              ("repeat", @bridge.value(false)),
              ("interval_seconds", @bridge.value(60)),
              ("next_due_at", @bridge.add(v_seconds, @bridge.value(30))),
            ]),
            @bridge.object([
              ("id", @bridge.value("old")),
              ("enabled", @bridge.value(true)),
              ("repeat", @bridge.value(false)),
              ("interval_seconds", @bridge.value(60)),
              (
                "next_due_at",
                @bridge.value(
                  @bridge.number(v_seconds) - @bridge.number(@bridge.value(30)),
                ),
              ),
            ]),
            @bridge.object([
              ("id", @bridge.value("paused")),
              ("enabled", @bridge.value(false)),
              ("interval_seconds", @bridge.value(60)),
              ("next_due_at", v_seconds),
            ]),
          ]),
          v_start,
          @bridge.value(2),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(v_events, "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_item, "schedule"), "id"),
                  @bridge.value("hourly"),
                ),
              )
            }),
          ]),
          "length",
        ),
        @bridge.value(48),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(v_events, "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_item, "schedule"), "id"),
                  @bridge.value("once"),
                ),
              )
            }),
          ]),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(v_events, "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.call(
                @bridge.list([@bridge.value("old"), @bridge.value("paused")]),
                "includes",
                [@bridge.get(@bridge.get(v_item, "schedule"), "id")],
              )
            }),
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
    @bridge.value(
      "calendar form carries local start, one-off intent and editable title to the owner API",
    ),
    @bridge.value(() => {
      let v_now : Ref[@bridge.V] = Ref(@bridge.missing)
      v_now.val = @bridge.call(@bridge.global("Date"), "now", [])
      let v_start : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "localDateTime"),
        [
          @bridge.add(
            @bridge.value(
              @bridge.number(v_now.val) / @bridge.number(@bridge.value(1000)),
            ),
            @bridge.value(3600),
          ),
        ],
      )
      let v_payload : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "scheduleDraftPayload"),
        [
          @bridge.object([
            ("id", @bridge.value("task-one")),
            ("title", @bridge.value("Review")),
            ("prompt", @bridge.value("Check changes")),
            ("model", @bridge.value("provider/model")),
            ("minutes", @bridge.value(60)),
            ("repeat", @bridge.value("once")),
            ("start", v_start),
          ]),
          @bridge.value("book-a"),
          v_now.val,
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_payload, "action"),
        @bridge.value("update"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_payload, "repeat"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_payload, "next_due_at"),
        @bridge.value(
          @bridge.number(
            @bridge.call(
              @bridge.construct(@bridge.global("Date"), [v_start]),
              "getTime",
              [],
            ),
          ) /
          @bridge.number(@bridge.value(1000)),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "scheduleDraftPayload"), [
            {
              let object_3744 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_3744, v_payload,
              ])
              |> ignore
              @bridge.put(object_3744, "start", @bridge.value("invalid"))
              |> ignore
              object_3744
            },
            @bridge.value("book-a"),
            v_now.val,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("start time"),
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
      "book room groups replies under their discussion and counts human reactions",
    ),
    @bridge.value(() => {
      let v_messages : @bridge.V = @bridge.list([
        @bridge.object([
          ("id", @bridge.value("one")),
          ("text", @bridge.value("Question")),
        ]),
        @bridge.object([
          ("id", @bridge.value("two")),
          ("text", @bridge.value("Answer")),
          ("reply_to", @bridge.value("one")),
        ]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "roomMessages"), [v_messages]),
          "map",
          [@bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id"))],
        ),
        @bridge.list([@bridge.value("one")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "roomMessages"), [
            v_messages,
            @bridge.value("one"),
          ]),
          "map",
          [@bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id"))],
        ),
        @bridge.list([@bridge.value("two")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "reactionCounts"), [
          @bridge.object([
            (
              "reactions",
              @bridge.list([
                @bridge.object([
                  ("actor_id", @bridge.value("a")),
                  ("reaction", @bridge.value("agree")),
                ]),
                @bridge.object([
                  ("actor_id", @bridge.value("b")),
                  ("reaction", @bridge.value("agree")),
                ]),
              ]),
            ),
          ]),
        ]),
        @bridge.object([("agree", @bridge.value(2))]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "calendar recurrence keeps local morning through daylight-saving changes and skips weekends",
    ),
    @bridge.value(() => {
      let v_timezone : @bridge.V = @bridge.value("America/New_York")
      let v_friday : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "zonedInputSeconds"),
        [@bridge.value("2026-10-30T09:00"), v_timezone],
      )
      let v_events : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "scheduleOccurrences"),
        [
          @bridge.list([
            @bridge.object([
              ("enabled", @bridge.value(true)),
              ("repeat", @bridge.value(true)),
              ("recurrence", @bridge.value("weekdays")),
              ("timezone", v_timezone),
              ("interval_seconds", @bridge.value(86400)),
              ("next_due_at", v_friday),
            ]),
          ]),
          @bridge.construct(@bridge.global("Date"), [
            @bridge.value("2026-10-30T00:00:00Z"),
          ]),
          @bridge.value(5),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_events, "map", [
          @bridge.value((v_event : @bridge.V) => {
            @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
              @bridge.get(v_event, "time"),
              v_timezone,
            ])
          }),
        ]),
        @bridge.list([
          @bridge.value("2026-10-30T09:00"),
          @bridge.value("2026-11-02T09:00"),
          @bridge.value("2026-11-03T09:00"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.value(
          @bridge.number(
            @bridge.get(
              @bridge.get(v_events, @bridge.text(@bridge.value(1))),
              "time",
            ),
          ) -
          @bridge.number(
            @bridge.get(
              @bridge.get(v_events, @bridge.text(@bridge.value(0))),
              "time",
            ),
          ),
        ),
        @bridge.add(
          @bridge.value(
            @bridge.number(@bridge.value(3)) *
            @bridge.number(@bridge.value(86400)),
          ),
          @bridge.value(3600),
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "note formatting preserves surrounding text and targets whole selected lines for lists",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "formatMarkdownSelection"), [
          @bridge.value("Hello world!"),
          @bridge.value(6),
          @bridge.value(11),
          @bridge.value("bold"),
        ]),
        @bridge.object([
          ("text", @bridge.value("Hello **world**!")),
          ("start", @bridge.value(8)),
          ("end", @bridge.value(13)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "formatMarkdownSelection"), [
            @bridge.value("First\nSecond\nThird"),
            @bridge.value(0),
            @bridge.value(12),
            @bridge.value("list"),
          ]),
          "text",
        ),
        @bridge.value("- First\n- Second\nThird"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "standalone artifacts export editable values and escape embedded script-like user content",
    ),
    @bridge.value(() => {
      let v_html : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "standaloneArtifactHtml"),
        [
          @bridge.object([
            ("title", @bridge.value("<Report>")),
            ("purpose", @bridge.value("Keep notes")),
            (
              "items",
              @bridge.list([
                @bridge.object([
                  ("label", @bridge.value("</script><script>alert(1)</script>")),
                  ("value", @bridge.value("42")),
                  ("done", @bridge.value(true)),
                ]),
              ]),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_html,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("&lt;Report&gt;"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_html,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Download updated copy"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_html, "includes", [
              @bridge.value("</script><script>alert(1)</script>"),
            ]),
          ),
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_html,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\"value\":\"42\""),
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
      "calendar export keeps recurrence local time, reminder and document context",
    ),
    @bridge.value(() => {
      let v_event : @bridge.V = @bridge.object([
        ("id", @bridge.value("review")),
        ("title", @bridge.value("Review, discuss")),
        ("starts_at", @bridge.value(1793350800)),
        ("ends_at", @bridge.value(1793354400)),
        ("timezone", @bridge.value("Asia/Shanghai")),
        ("recurrence", @bridge.value("weekdays")),
        ("remind_minutes", @bridge.value(15)),
        ("document_path", @bridge.value("reports/review.md")),
      ])
      let v_ics : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "calendarEventIcs"),
        [v_event],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_ics,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_ics,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("DTSTART;TZID=Asia\\/Shanghai:"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_ics,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("TRIGGER:-PT15M"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_ics, "includes", [
          @bridge.value("SUMMARY:Review\\, discuss"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_ics,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("reports\\/review.md"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "bookCalendarOccurrences"), [
                @bridge.list([v_event]),
                @bridge.construct(@bridge.global("Date"), [
                  @bridge.value("2026-10-30T00:00:00Z"),
                ]),
                @bridge.value(7),
              ]),
              "length",
            ),
            @bridge.value(0),
            ">",
          ),
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "spreadsheet preview keeps sheet and cell identities and exports quoted values or formulas",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "cellCoordinates"), [
          @bridge.value("Sheet1!$AA$20"),
        ]),
        @bridge.object([
          ("column", @bridge.value(27)),
          ("row", @bridge.value(20)),
          ("letters", @bridge.value("AA")),
        ]),
      ])
      |> ignore
      let v_projection : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "sheetProjection"),
        [
          @bridge.list([
            @bridge.object([
              ("section", @bridge.value("One")),
              ("reference", @bridge.value("B2")),
              ("text", @bridge.value("hello,\"world\"")),
            ]),
            @bridge.object([
              ("section", @bridge.value("One")),
              ("reference", @bridge.value("A2")),
              ("text", @bridge.value("3")),
              ("formula", @bridge.value("=1+2")),
            ]),
            @bridge.object([
              ("section", @bridge.value("Two")),
              ("reference", @bridge.value("A1")),
              ("text", @bridge.value("other")),
            ]),
          ]),
          @bridge.value("One"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_projection, "columns"),
        @bridge.list([@bridge.value(1), @bridge.value(2)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "sheetCsv"), [v_projection]),
        @bridge.value("\"3\",\"hello,\"\"world\"\"\""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "sheetCsv"), [
          v_projection,
          @bridge.value(true),
        ]),
        @bridge.value("\"=1+2\",\"hello,\"\"world\"\"\""),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "two weekly runs using one path resolve by explicit identity in either order, legacy ambiguity stays separate",
    ),
    @bridge.value(() => {
      let v_ids : @bridge.V = @bridge.list([
        @bridge.value("a"),
        @bridge.value("b"),
      ])
      let v_state : @bridge.V = @bridge.object([
        ("workspace_id", @bridge.value("book")),
        (
          "work",
          @bridge.call(v_ids, "flatMap", [
            @bridge.value((v_run_id : @bridge.V) => {
              @bridge.list([
                @bridge.object([
                  ("type", @bridge.value("run")),
                  ("run_id", v_run_id),
                  ("title", v_run_id),
                ]),
                @bridge.object([
                  ("type", @bridge.value("artifact")),
                  ("run_id", v_run_id),
                  ("path", @bridge.value("weekly.md")),
                ]),
              ])
            }),
          ]),
        ),
      ])
      let v_threads : @bridge.V = @bridge.call(v_ids, "map", [
        @bridge.value((v_run_id : @bridge.V) => {
          @bridge.object([
            ("id", @bridge.add(@bridge.value("thread-"), v_run_id)),
            (
              "chat",
              @bridge.list([
                @bridge.object([
                  ("role", @bridge.value("artifact_ref")),
                  (
                    "content",
                    @bridge.call(@bridge.global("JSON"), "stringify", [
                      @bridge.object([
                        ("path", @bridge.value("weekly.md")),
                        ("run_id", v_run_id),
                      ]),
                    ]),
                  ),
                ]),
              ]),
            ),
          ])
        }),
      ])
      for
        item_7467 in @bridge.entries(
          @bridge.list([
            v_threads,
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_threads]),
                ]),
              ),
              "reverse",
              [],
            ),
          ]),
        ) {
        let v_order : @bridge.V = item_7467
        let v_runs : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "resultBundles"),
          [v_state, v_order],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.call(v_runs, "map", [
            @bridge.value((v_r : @bridge.V) => {
              @bridge.get(v_r, "conversation_id")
            }),
          ]),
          @bridge.list([@bridge.value("thread-a"), @bridge.value("thread-b")]),
        ])
        |> ignore
      }
      let v_legacy : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "resultBundles"),
        [
          v_state,
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("c")),
              (
                "chat",
                @bridge.list([
                  @bridge.object([
                    ("role", @bridge.value("artifact_ref")),
                    ("content", @bridge.value("{\"path\":\"weekly.md\"}")),
                  ]),
                ]),
              ),
            ]),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_legacy, "map", [
          @bridge.value((v_r : @bridge.V) => @bridge.get(v_r, "conversation_id")),
        ]),
        @bridge.list([@bridge.value(""), @bridge.value(""), @bridge.value("c")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "resultBundles"), [
            v_state,
            @bridge.list([
              {
                let object_7864 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_7864,
                  @bridge.get(v_threads, @bridge.text(@bridge.value(0))),
                ])
                |> ignore
                @bridge.put(
                  object_7864,
                  "workspace_id",
                  @bridge.value("elsewhere"),
                )
                |> ignore
                object_7864
              },
            ]),
          ]),
          "map",
          [
            @bridge.value((v_r : @bridge.V) => {
              @bridge.get(v_r, "conversation_id")
            }),
          ],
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
      "replaying a receipt keeps one result and eight failed runs require only one action until recovery",
    ),
    @bridge.value(() => {
      let v_runs : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
        @bridge.object([("length", @bridge.value(8))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          @bridge.object([
            ("id", @bridge.invoke(@bridge.global("String"), [v_i])),
            ("run_id", @bridge.add(@bridge.value("r"), v_i)),
            ("goal_id", @bridge.value("weekly")),
            ("decision", @bridge.value("failed")),
            ("created_at", @bridge.add(v_i, @bridge.value(1))),
          ])
        }),
      ])
      let v_history : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "resultBundles"),
        [
          @bridge.object([]),
          @bridge.list([]),
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_runs]),
              @bridge.call(@bridge.global("Array"), "from", [v_runs]),
            ]),
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_history, "length"),
        @bridge.value(8),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "filterResultBundles"), [
            v_history,
            @bridge.value("attention"),
            @bridge.value(""),
          ]),
          "length",
        ),
        @bridge.value(1),
      ])
      |> ignore
      let v_recovered : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "resultBundles"),
        [
          @bridge.object([]),
          @bridge.list([]),
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_runs]),
              @bridge.list([
                @bridge.object([
                  ("run_id", @bridge.value("r9")),
                  ("goal_id", @bridge.value("weekly")),
                  ("decision", @bridge.value("done")),
                  ("created_at", @bridge.value(10)),
                ]),
              ]),
            ]),
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "filterResultBundles"), [
            v_recovered,
            @bridge.value("attention"),
            @bridge.value(""),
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
    @bridge.value(
      "the latest failure opens one decision with exact previous bytes and an owner-supported retry",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.object([
        ("workspace_id", @bridge.value("book-a")),
      ])
      let v_receipt : @bridge.V = @bridge.object([
        ("workspace_id", @bridge.value("book-a")),
        ("conversation_id", @bridge.value("chat")),
        ("goal_id", @bridge.value("weekly")),
        ("title", @bridge.value("Weekly")),
      ])
      let v_good : @bridge.V = {
        let object_8782 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_8782, v_receipt,
        ])
        |> ignore
        @bridge.put(object_8782, "id", @bridge.value("0")) |> ignore
        @bridge.put(object_8782, "run_id", @bridge.value("0")) |> ignore
        @bridge.put(object_8782, "created_at", @bridge.value(42)) |> ignore
        @bridge.put(object_8782, "decision", @bridge.value("done")) |> ignore
        @bridge.put(object_8782, "path", @bridge.value("wiki/report.md"))
        |> ignore
        @bridge.put(
          object_8782,
          "versions",
          @bridge.list([
            @bridge.object([
              ("path", @bridge.value("wiki/report.md")),
              ("id", @bridge.value("old")),
            ]),
          ]),
        )
        |> ignore
        object_8782
      }
      let v_failed : @bridge.V = @bridge.call(@bridge.global("Array"), "from", [
        @bridge.object([("length", @bridge.value(8))]),
        @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
          let object_8954 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_8954, v_receipt,
          ])
          |> ignore
          @bridge.put(
            object_8954,
            "id",
            @bridge.invoke(@bridge.global("String"), [
              @bridge.add(v_i, @bridge.value(1)),
            ]),
          )
          |> ignore
          @bridge.put(
            object_8954,
            "run_id",
            @bridge.invoke(@bridge.global("String"), [
              @bridge.add(v_i, @bridge.value(1)),
            ]),
          )
          |> ignore
          @bridge.put(
            object_8954,
            "created_at",
            @bridge.add(@bridge.value(43), v_i),
          )
          |> ignore
          @bridge.put(object_8954, "decision", @bridge.value("failed"))
          |> ignore
          object_8954
        }),
      ])
      let v_schedules : @bridge.V = @bridge.list([
        @bridge.object([
          ("id", @bridge.value("weekly")),
          ("book_id", @bridge.value("book-a")),
          ("last_status", @bridge.value("failed")),
          ("last_command_id", @bridge.value("8")),
          ("last_finished_at", @bridge.value(50)),
        ]),
      ])
      let v_results : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "resultBundles"),
        [
          v_state,
          @bridge.list([]),
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_failed]),
              @bridge.list([v_good]),
              @bridge.call(@bridge.global("Array"), "from", [v_failed]),
            ]),
          ),
          v_schedules,
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_results, "length"),
        @bridge.value(9),
      ])
      |> ignore
      let group_9267 : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "filterResultBundles"),
        [v_results, @bridge.value("attention"), @bridge.value("")],
      )
      let v_attention : @bridge.V = @bridge.get(group_9267, "0")
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_attention, "can_retry"),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_attention, "previous_output"), "versions"),
            @bridge.text(@bridge.value(0)),
          ),
          "id",
        ),
        @bridge.value("old"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_attention, "attempts"),
        @bridge.value(9),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "filterResultBundles"), [
            @bridge.invoke(@bridge.get(bindings, "resultBundles"), [
              v_state,
              @bridge.list([]),
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_failed]),
                  @bridge.list([
                    {
                      let object_9535 = @bridge.object([])
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_9535, v_good,
                      ])
                      |> ignore
                      @bridge.put(object_9535, "created_at", @bridge.value(51))
                      |> ignore
                      object_9535
                    },
                  ]),
                ]),
              ),
            ]),
            @bridge.value("attention"),
            @bridge.value(""),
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
    @bridge.value(
      "only actionable links appear and retries distinguish paused, due and pending runs",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.object([
        ("workspace_id", @bridge.value("book")),
      ])
      let v_schedule : @bridge.V = @bridge.object([
        ("id", @bridge.value("weekly")),
        ("book_id", @bridge.value("book")),
        ("session_id", @bridge.value("session")),
        ("last_command_id", @bridge.value("a")),
        ("last_status", @bridge.value("failed")),
        ("last_finished_at", @bridge.value(100)),
        ("next_due_at", @bridge.value(101)),
      ])
      let v_latest : @bridge.V = @bridge.value((v_fields : @bridge.V) => {
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "resultBundles"), [
            v_state,
            @bridge.list([]),
            @bridge.list([]),
            @bridge.list([
              {
                let object_9918 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_9918, v_schedule,
                ])
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_9918, v_fields,
                ])
                |> ignore
                object_9918
              },
            ]),
          ]),
          @bridge.text(@bridge.value(0)),
        )
      })
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_latest, [
            @bridge.object([("enabled", @bridge.value(false))]),
          ]),
          "retry_resumes",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_latest, [
            @bridge.object([("enabled", @bridge.value(true))]),
          ]),
          "can_retry",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_latest, [
            @bridge.object([
              ("enabled", @bridge.value(true)),
              ("next_due_at", @bridge.value(4000000000.0)),
            ]),
          ]),
          "can_retry",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_latest, [
            @bridge.object([("pending_command_id", @bridge.value("b"))]),
          ]),
          "retry_queued",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "hasConversation"), [
          @bridge.invoke(v_latest, [@bridge.object([])]),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "hasConversation"), [
          @bridge.object([("conversation_id", @bridge.value("gone"))]),
          @bridge.list([]),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "hasConversation"), [
          @bridge.object([("conversation_id", @bridge.value("known"))]),
          @bridge.list([@bridge.object([("id", @bridge.value("known"))])]),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
