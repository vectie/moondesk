///|
/// ui/rabbita-desk/book-calendar-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_calendars : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reminded : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_calendar_event_ics : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_download_calendar_event : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_book_calendar_occurrences : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_el : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_book_calendar : Ref[@bridge.V] = Ref(@bridge.missing)
  v_calendar_event_ics.val = @bridge.value((v_event : @bridge.V) => {
    let v_recurrence : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_escape : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.environment(bindings, "String"), [
                @bridge.alternative(v_value, () => @bridge.value("")),
              ]),
              "replace",
              [
                @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                  @bridge.value("\\\\"),
                  @bridge.value("g"),
                ]),
                @bridge.value("\\\\"),
              ],
            ),
            "replace",
            [
              @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                @bridge.value("\\r?\\n"),
                @bridge.value("g"),
              ]),
              @bridge.value("\\n"),
            ],
          ),
          "replace",
          [
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value(";"),
              @bridge.value("g"),
            ]),
            @bridge.value("\\;"),
          ],
        ),
        "replace",
        [
          @bridge.construct(@bridge.environment(bindings, "RegExp"), [
            @bridge.value(","),
            @bridge.value("g"),
          ]),
          @bridge.value("\\,"),
        ],
      )
    })
    let v_stamp : @bridge.V = @bridge.value((v_seconds : @bridge.V) => {
      @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.construct(@bridge.environment(bindings, "Date"), [
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(@bridge.environment(bindings, "Number"), [
                    v_seconds,
                  ]),
                ) *
                @bridge.number(@bridge.value(1000)),
              ),
            ]),
            "toISOString",
            [],
          ),
          "replace",
          [
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value("[-:]"),
              @bridge.value("g"),
            ]),
            @bridge.value(""),
          ],
        ),
        "replace",
        [
          @bridge.construct(@bridge.environment(bindings, "RegExp"), [
            @bridge.value("\\.\\d{3}Z$"),
            @bridge.value(""),
          ]),
          @bridge.value("Z"),
        ],
      )
    })
    let v_local_stamp : @bridge.V = @bridge.value((v_seconds : @bridge.V) => {
      @bridge.add(
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
            v_seconds,
            @bridge.alternative(@bridge.get(v_event, "timezone"), () => {
              @bridge.value("UTC")
            }),
          ]),
          "replace",
          [
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value("[-:]"),
              @bridge.value("g"),
            ]),
            @bridge.value(""),
          ],
        ),
        @bridge.value("00"),
      )
    })
    v_recurrence.val = @bridge.alternative(@bridge.get(v_event, "recurrence"), () => {
      @bridge.value("once")
    })
    let v_recurring : @bridge.V = @bridge.value(
      !@bridge.equal(v_recurrence.val, @bridge.value("once")),
    )
    let v_start : @bridge.V = if @bridge.truth(v_recurring) {
      @bridge.value(
        "DTSTART;TZID=" +
        @bridge.text(
          @bridge.alternative(@bridge.get(v_event, "timezone"), () => {
            @bridge.value("UTC")
          }),
        ) +
        ":" +
        @bridge.text(
          @bridge.invoke(v_local_stamp, [@bridge.get(v_event, "starts_at")]),
        ) +
        "",
      )
    } else {
      @bridge.value(
        "DTSTART:" +
        @bridge.text(
          @bridge.invoke(v_stamp, [@bridge.get(v_event, "starts_at")]),
        ) +
        "",
      )
    }
    let v_end : @bridge.V = if @bridge.truth(v_recurring) {
      @bridge.value(
        "DTEND;TZID=" +
        @bridge.text(
          @bridge.alternative(@bridge.get(v_event, "timezone"), () => {
            @bridge.value("UTC")
          }),
        ) +
        ":" +
        @bridge.text(
          @bridge.invoke(v_local_stamp, [@bridge.get(v_event, "ends_at")]),
        ) +
        "",
      )
    } else {
      @bridge.value(
        "DTEND:" +
        @bridge.text(@bridge.invoke(v_stamp, [@bridge.get(v_event, "ends_at")])) +
        "",
      )
    }
    let v_rule : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.equal(v_recurrence.val, @bridge.value("weekly"))),
      ) {
      @bridge.value("RRULE:FREQ=WEEKLY")
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(v_recurrence.val, @bridge.value("weekdays")),
        ),
      ) {
      @bridge.value("RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR")
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_recurrence.val, @bridge.value("daily"))),
      ) {
      @bridge.value("RRULE:FREQ=DAILY")
    } else {
      @bridge.value("")
    }
    return @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.list([@bridge.value("BEGIN:VCALENDAR")]),
          @bridge.list([@bridge.value("VERSION:2.0")]),
          @bridge.list([@bridge.value("PRODID:-//MoonDesk//Book Calendar//EN")]),
          @bridge.list([@bridge.value("BEGIN:VEVENT")]),
          @bridge.list([
            @bridge.value(
              "UID:" +
              @bridge.text(
                @bridge.invoke(v_escape, [@bridge.get(v_event, "id")]),
              ) +
              "@moondesk",
            ),
          ]),
          @bridge.list([
            @bridge.value(
              "DTSTAMP:" +
              @bridge.text(
                @bridge.invoke(v_stamp, [
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(
                        @bridge.environment(bindings, "Date"),
                        "now",
                        [],
                      ),
                    ) /
                    @bridge.number(@bridge.value(1000)),
                  ),
                ]),
              ) +
              "",
            ),
          ]),
          @bridge.list([v_start]),
          @bridge.list([v_end]),
          @bridge.list([
            @bridge.value(
              "SUMMARY:" +
              @bridge.text(
                @bridge.invoke(v_escape, [@bridge.get(v_event, "title")]),
              ) +
              "",
            ),
          ]),
          @bridge.list([
            @bridge.value(
              "DESCRIPTION:" +
              @bridge.text(
                @bridge.invoke(v_escape, [
                  @bridge.call(
                    @bridge.call(
                      @bridge.list([
                        @bridge.get(v_event, "description"),
                        @bridge.get(v_event, "document_path"),
                      ]),
                      "filter",
                      [@bridge.environment(bindings, "Boolean")],
                    ),
                    "join",
                    [@bridge.value("\n")],
                  ),
                ]),
              ) +
              "",
            ),
          ]),
          @bridge.call(@bridge.environment(bindings, "Array"), "from", [
            if @bridge.truth(v_rule) {
              @bridge.list([v_rule])
            } else {
              @bridge.list([])
            },
          ]),
          @bridge.call(@bridge.environment(bindings, "Array"), "from", [
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.invoke(@bridge.environment(bindings, "Number"), [
                      @bridge.get(v_event, "remind_minutes"),
                    ]),
                    @bridge.value(0),
                    ">=",
                  ),
                ),
              ) {
              @bridge.list([
                @bridge.value("BEGIN:VALARM"),
                @bridge.value(
                  "TRIGGER:-PT" +
                  @bridge.text(
                    @bridge.invoke(@bridge.environment(bindings, "Number"), [
                      @bridge.get(v_event, "remind_minutes"),
                    ]),
                  ) +
                  "M",
                ),
                @bridge.value("ACTION:DISPLAY"),
                @bridge.value(
                  "DESCRIPTION:" +
                  @bridge.text(
                    @bridge.invoke(v_escape, [@bridge.get(v_event, "title")]),
                  ) +
                  "",
                ),
                @bridge.value("END:VALARM"),
              ])
            } else {
              @bridge.list([])
            },
          ]),
          @bridge.list([@bridge.value("END:VEVENT")]),
          @bridge.list([@bridge.value("END:VCALENDAR")]),
          @bridge.list([@bridge.value("")]),
        ]),
      ),
      "join",
      [@bridge.value("\r\n")],
    )
  })
  v_download_calendar_event.val = @bridge.value((v_event : @bridge.V) => {
    let v_url : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "URL"),
      "createObjectURL",
      [
        @bridge.construct(@bridge.environment(bindings, "Blob"), [
          @bridge.list([@bridge.invoke(v_calendar_event_ics.val, [v_event])]),
          @bridge.object([
            ("type", @bridge.value("text/calendar;charset=utf-8")),
          ]),
        ]),
      ],
    )
    let v_link : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("a")],
    )
    @bridge.put(v_link, "href", v_url) |> ignore
    @bridge.put(
      v_link,
      "download",
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.alternative(@bridge.get(v_event, "id"), () => {
            @bridge.value("event")
          }),
        ) +
        ".ics",
      ),
    )
    |> ignore
    @bridge.call(
      @bridge.get(@bridge.environment(bindings, "document"), "body"),
      "append",
      [v_link],
    )
    |> ignore
    @bridge.call(v_link, "click", []) |> ignore
    @bridge.invoke(@bridge.environment(bindings, "setTimeout"), [
      @bridge.value(() => {
        @bridge.call(v_link, "remove", []) |> ignore
        @bridge.call(@bridge.environment(bindings, "URL"), "revokeObjectURL", [
          v_url,
        ])
        |> ignore
        @bridge.missing
      }),
      @bridge.value(1000),
    ])
    |> ignore
    @bridge.missing
  })
  v_book_calendar_occurrences.val = @bridge.value((
    v_events : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_now : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.construct(@bridge.environment(bindings, "Date"), [])
    })
    let v_days : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(14))
    let v_start : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "Date"),
      [v_now],
    )
    @bridge.call(v_start, "setHours", [
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
      @bridge.value(0),
    ])
    |> ignore
    return @bridge.invoke(@bridge.get(bindings, "scheduleOccurrences"), [
      @bridge.call(v_events, "map", [
        @bridge.value((v_event : @bridge.V) => {
          let object_2333 = @bridge.object([])
          @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
            object_2333, v_event,
          ])
          |> ignore
          @bridge.put(object_2333, "enabled", @bridge.value(true)) |> ignore
          @bridge.put(
            object_2333,
            "next_due_at",
            @bridge.get(v_event, "starts_at"),
          )
          |> ignore
          @bridge.put(object_2333, "interval_seconds", @bridge.value(86400))
          |> ignore
          @bridge.put(
            object_2333,
            "repeat",
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_event, "recurrence"),
                @bridge.value("once"),
              ),
            ),
          )
          |> ignore
          object_2333
        }),
      ]),
      v_start,
      v_days,
    ])
  })
  v_el.val = @bridge.value((
    v_tag : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_class_name : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("")
    })
    let v_text : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_node : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [v_tag],
    )
    @bridge.put(v_node, "className", v_class_name) |> ignore
    @bridge.put(v_node, "textContent", v_text) |> ignore
    return v_node
  })
  v_button.val = @bridge.value((v_label : @bridge.V, v_callback : @bridge.V) => {
    let v_node : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("button"),
      @bridge.value("secondary-button"),
      v_label,
    ])
    @bridge.put(v_node, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_node, "addEventListener", [
      @bridge.value("click"),
      v_callback,
    ])
    |> ignore
    return v_node
  })
  v_render_book_calendar.val = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_timer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_workspace_id : @bridge.V = @bridge.alternative(
      @bridge.get(v_state, "workspace_id"),
      () => @bridge.value(""),
    )
    let mut v_calendar : @bridge.V = @bridge.call(v_calendars.val, "get", [
      v_workspace_id,
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_calendar))) {
      ({
        v_calendar = @bridge.object([
          ("events", @bridge.list([])),
          ("loaded", @bridge.value(false)),
          ("loading", @bridge.value(false)),
          ("busy", @bridge.value(false)),
          ("error", @bridge.value("")),
          ("draft", @bridge.null_value),
        ])
        v_calendar
      })
      |> ignore
      @bridge.call(v_calendars.val, "set", [v_workspace_id, v_calendar])
      |> ignore
    }
    let v_root : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content book-calendar"),
    ])
    let v_load : @bridge.V = @bridge.value(() => {
      @bridge.promise(() => {
        if @bridge.truth(
            @bridge.alternative(@bridge.get(v_calendar, "loading"), () => {
              @bridge.value(!@bridge.truth(v_workspace_id))
            }),
          ) {
          return @bridge.missing
        }
        @bridge.put(v_calendar, "loading", @bridge.value(true)) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
                @bridge.value(
                  "/api/document-calendar?workspace_id=" +
                  @bridge.text(
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "encodeURIComponent"),
                      [v_workspace_id],
                    ),
                  ) +
                  "",
                ),
              ]),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Error"),
                    [
                      @bridge.value(
                        "Calendar could not be loaded. Try Refresh.",
                      ),
                    ],
                  ),
                ),
              )
            }
            @bridge.put(
              v_calendar,
              "events",
              @bridge.alternative(
                @bridge.get(
                  @bridge.resolve(@bridge.checked_call(v_response, "json", [])),
                  "events",
                ),
                () => @bridge.list([]),
              ),
            )
            |> ignore
            @bridge.put(v_calendar, "loaded", @bridge.value(true)) |> ignore
            @bridge.put(v_calendar, "error", @bridge.value("")) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(v_calendar, "error", @bridge.get(v_error, "message"))
            |> ignore
          }
        }
        @bridge.put(v_calendar, "loading", @bridge.value(false)) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        @bridge.missing
      })
    })
    let v_save : @bridge.V = @bridge.value((v_payload : @bridge.V) => {
      @bridge.promise(() => {
        if @bridge.truth(@bridge.get(v_calendar, "busy")) {
          return @bridge.missing
        }
        @bridge.put(v_calendar, "busy", @bridge.value(true)) |> ignore
        @bridge.put(v_calendar, "error", @bridge.value("")) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
                @bridge.value("/api/document-calendar"),
                @bridge.object([
                  ("method", @bridge.value("POST")),
                  (
                    "headers",
                    @bridge.object([
                      ("content-type", @bridge.value("application/json")),
                    ]),
                  ),
                  (
                    "body",
                    @bridge.checked_call(
                      @bridge.environment(bindings, "JSON"),
                      "stringify",
                      [
                        {
                          let object_3952 = @bridge.object([])
                          @bridge.call(
                            @bridge.environment(bindings, "Object"),
                            "assign",
                            [object_3952, v_payload],
                          )
                          |> ignore
                          @bridge.put(
                            object_3952, "workspace_id", v_workspace_id,
                          )
                          |> ignore
                          object_3952
                        },
                      ],
                    ),
                  ),
                ]),
              ]),
            )
            let v_data : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Error"),
                    [
                      @bridge.alternative(@bridge.get(v_data, "message"), () => {
                        @bridge.value(
                          "Event could not be saved. Your draft is kept.",
                        )
                      }),
                    ],
                  ),
                ),
              )
            }
            @bridge.put(
              v_calendar,
              "events",
              @bridge.alternative(@bridge.get(v_data, "events"), () => {
                @bridge.list([])
              }),
            )
            |> ignore
            @bridge.put(v_calendar, "draft", @bridge.null_value) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(v_calendar, "error", @bridge.get(v_error, "message"))
            |> ignore
          }
        }
        @bridge.put(v_calendar, "busy", @bridge.value(false)) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        @bridge.missing
      })
    })
    let v_edit : @bridge.V = @bridge.value((v_event : @bridge.V) => {
      let v_timezone : Ref[@bridge.V] = Ref(@bridge.missing)
      v_timezone.val = @bridge.alternative(
        @bridge.alternative(@bridge.get(v_event, "timezone"), () => {
          @bridge.get(
            @bridge.call(
              @bridge.call(
                @bridge.environment(bindings, "Intl"),
                "DateTimeFormat",
                [],
              ),
              "resolvedOptions",
              [],
            ),
            "timeZone",
          )
        }),
        () => @bridge.value("UTC"),
      )
      @bridge.put(
        v_calendar,
        "draft",
        if @bridge.truth(v_event) {
          let object_4455 = @bridge.object([])
          @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
            object_4455, v_event,
          ])
          |> ignore
          @bridge.put(
            object_4455,
            "start",
            @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
              @bridge.get(v_event, "starts_at"),
              v_timezone.val,
            ]),
          )
          |> ignore
          @bridge.put(
            object_4455,
            "end",
            @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
              @bridge.get(v_event, "ends_at"),
              v_timezone.val,
            ]),
          )
          |> ignore
          object_4455
        } else {
          @bridge.object([
            ("title", @bridge.value("")),
            ("description", @bridge.value("")),
            ("timezone", v_timezone.val),
            (
              "start",
              @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(
                        @bridge.environment(bindings, "Date"),
                        "now",
                        [],
                      ),
                    ) /
                    @bridge.number(@bridge.value(1000)),
                  ),
                  @bridge.value(3600),
                ),
              ]),
            ),
            (
              "end",
              @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(
                        @bridge.environment(bindings, "Date"),
                        "now",
                        [],
                      ),
                    ) /
                    @bridge.number(@bridge.value(1000)),
                  ),
                  @bridge.value(5400),
                ),
              ]),
            ),
            ("recurrence", @bridge.value("once")),
            ("remind_minutes", @bridge.value(15)),
            (
              "document_path",
              @bridge.alternative(@bridge.get(v_state, "selected_document"), () => {
                @bridge.value("")
              }),
            ),
          ])
        },
      )
      |> ignore
      @bridge.invoke(v_draw.val, []) |> ignore
      @bridge.missing
    })
    v_draw.val = @bridge.value(() => {
      @bridge.call(v_root, "replaceChildren", []) |> ignore
      let v_intro : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value("document-tool-intro secondary-tools"),
      ])
      let v_refresh : @bridge.V = @bridge.invoke(v_button.val, [
        @bridge.value(""),
        v_load,
      ])
      @bridge.put(v_refresh, "className", @bridge.value("moon-icon-button"))
      |> ignore
      @bridge.call(v_refresh, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Refresh"),
      ])
      |> ignore
      @bridge.put(v_refresh, "title", @bridge.value("Refresh")) |> ignore
      @bridge.put(
        v_refresh,
        "innerHTML",
        @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
          @bridge.value("refresh"),
        ]),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_calendar, "draft"))),
        ) {
        @bridge.call(v_intro, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("New event"),
            @bridge.value(() => @bridge.invoke(v_edit, [@bridge.null_value])),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_intro, "append", [v_refresh]) |> ignore
      @bridge.call(v_root, "append", [v_intro]) |> ignore
      let v_reminders : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("details"),
        @bridge.value("book-calendar-reminders"),
      ])
      @bridge.call(v_reminders, "append", [
        @bridge.invoke(v_el.val, [
          @bridge.value("summary"),
          @bridge.value(""),
          @bridge.value("Reminder behavior"),
        ]),
        @bridge.invoke(v_el.val, [
          @bridge.value("p"),
          @bridge.value("mooncode-schedule-form-help"),
          @bridge.value(
            "MoonDesk shows reminders while this book calendar is open. Export an event to your calendar app for reminders when MoonDesk is closed.",
          ),
        ]),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(
                  @bridge.kind(@bridge.environment(bindings, "Notification")),
                ),
                @bridge.value("undefined"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.environment(bindings, "Notification"),
                    "permission",
                  ),
                  @bridge.value("granted"),
                ),
              )
            },
          ),
        ) {
        @bridge.call(v_reminders, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("Enable desktop reminders"),
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.environment(bindings, "Notification"),
                    "requestPermission",
                    [],
                  ),
                )
                |> ignore
                @bridge.checked_invoke(v_draw.val, []) |> ignore
                @bridge.missing
              })
            }),
          ]),
        ])
        |> ignore
      }
      let v_status : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.alternative(@bridge.get(v_calendar, "error"), () => {
          if @bridge.truth(@bridge.get(v_calendar, "loading")) {
            @bridge.value("Loading calendar…")
          } else {
            @bridge.value("")
          }
        }),
      ])
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      @bridge.call(v_root, "append", [v_status]) |> ignore
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_calendar, "draft"), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_calendar, "draft"), "deleting"),
              ),
            )
          }),
        ) {
        let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_submit : Ref[@bridge.V] = Ref(@bridge.missing)
        v_draft.val = @bridge.get(v_calendar, "draft")
        let v_form : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("form"),
          @bridge.value("mooncode-calendar-form"),
        ])
        let v_can_save : @bridge.V = @bridge.value(() => {
          @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.call(@bridge.get(v_draft.val, "title"), "trim", []),
                    () => @bridge.get(v_draft.val, "start"),
                  ),
                  () => @bridge.get(v_draft.val, "end"),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_draft.val, "end"),
                      @bridge.get(v_draft.val, "start"),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_calendar, "busy")))
              },
            ),
          ])
        })
        let v_sync_save : @bridge.V = @bridge.value(() => {
          @bridge.put(
            v_submit.val,
            "disabled",
            @bridge.value(!@bridge.truth(@bridge.invoke(v_can_save, []))),
          )
          |> ignore
          @bridge.missing
        })
        for
          item_6259 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("title"),
                @bridge.value("Event title"),
                @bridge.value("text"),
              ]),
              @bridge.list([
                @bridge.value("description"),
                @bridge.value("Notes"),
                @bridge.value("text"),
              ]),
              @bridge.list([
                @bridge.value("start"),
                @bridge.value("Starts"),
                @bridge.value("datetime-local"),
              ]),
              @bridge.list([
                @bridge.value("end"),
                @bridge.value("Ends"),
                @bridge.value("datetime-local"),
              ]),
              @bridge.list([
                @bridge.value("document_path"),
                @bridge.value("Related file"),
                @bridge.value("text"),
              ]),
            ]),
          ) {
          let group_6270 : @bridge.V = item_6259
          let v_key : @bridge.V = @bridge.get(group_6270, "0")
          let v_label : @bridge.V = @bridge.get(group_6270, "1")
          let v_type : @bridge.V = @bridge.get(group_6270, "2")
          let v_field : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("label"),
          ])
          @bridge.call(v_field, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("span"),
              @bridge.value(""),
              v_label,
            ]),
          ])
          |> ignore
          let v_input : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("input"),
          ])
          @bridge.put(v_input, "type", v_type) |> ignore
          @bridge.put(
            v_input,
            "value",
            @bridge.alternative(@bridge.get(v_draft.val, @bridge.text(v_key)), () => {
              @bridge.value("")
            }),
          )
          |> ignore
          @bridge.put(
            v_input,
            "required",
            @bridge.call(
              @bridge.list([
                @bridge.value("title"),
                @bridge.value("start"),
                @bridge.value("end"),
              ]),
              "includes",
              [v_key],
            ),
          )
          |> ignore
          @bridge.call(v_input, "addEventListener", [
            @bridge.value("input"),
            @bridge.value(() => {
              @bridge.put(
                v_draft.val,
                @bridge.text(v_key),
                @bridge.get(v_input, "value"),
              )
              |> ignore
              @bridge.invoke(v_sync_save, []) |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_field, "append", [v_input]) |> ignore
          @bridge.call(v_form, "append", [v_field]) |> ignore
        }
        for
          item_6831 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("recurrence"),
                @bridge.value("Repeat"),
                @bridge.list([
                  @bridge.list([@bridge.value("once"), @bridge.value("Once")]),
                  @bridge.list([@bridge.value("daily"), @bridge.value("Daily")]),
                  @bridge.list([
                    @bridge.value("weekdays"),
                    @bridge.value("Weekdays"),
                  ]),
                  @bridge.list([
                    @bridge.value("weekly"),
                    @bridge.value("Weekly"),
                  ]),
                ]),
              ]),
              @bridge.list([
                @bridge.value("remind_minutes"),
                @bridge.value("Remind me"),
                @bridge.list([
                  @bridge.list([
                    @bridge.value("-1"),
                    @bridge.value("No reminder"),
                  ]),
                  @bridge.list([@bridge.value("0"), @bridge.value("At start")]),
                  @bridge.list([
                    @bridge.value("5"),
                    @bridge.value("5 minutes before"),
                  ]),
                  @bridge.list([
                    @bridge.value("15"),
                    @bridge.value("15 minutes before"),
                  ]),
                  @bridge.list([
                    @bridge.value("60"),
                    @bridge.value("1 hour before"),
                  ]),
                ]),
              ]),
            ]),
          ) {
          let group_6842 : @bridge.V = item_6831
          let v_key : @bridge.V = @bridge.get(group_6842, "0")
          let v_label : @bridge.V = @bridge.get(group_6842, "1")
          let v_choices : @bridge.V = @bridge.get(group_6842, "2")
          let v_field : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("label"),
          ])
          @bridge.call(v_field, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("span"),
              @bridge.value(""),
              v_label,
            ]),
          ])
          |> ignore
          let v_select : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("select"),
          ])
          for item_7251 in @bridge.entries(v_choices) {
            let group_7262 : @bridge.V = item_7251
            let v_value : @bridge.V = @bridge.get(group_7262, "0")
            let v_title : @bridge.V = @bridge.get(group_7262, "1")
            let v_option : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("option"),
              @bridge.value(""),
              v_title,
            ])
            @bridge.put(v_option, "value", v_value) |> ignore
            @bridge.call(v_select, "append", [v_option]) |> ignore
          }
          @bridge.put(
            v_select,
            "value",
            @bridge.invoke(@bridge.environment(bindings, "String"), [
              @bridge.get(v_draft.val, @bridge.text(v_key)),
            ]),
          )
          |> ignore
          @bridge.call(v_select, "addEventListener", [
            @bridge.value("change"),
            @bridge.value(() => {
              @bridge.put(
                v_draft.val,
                @bridge.text(v_key),
                @bridge.get(v_select, "value"),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_field, "append", [v_select]) |> ignore
          @bridge.call(v_form, "append", [v_field]) |> ignore
        }
        @bridge.call(v_form, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value("mooncode-schedule-form-help"),
            @bridge.value(
              "Time zone: " +
              @bridge.text(@bridge.get(v_draft.val, "timezone")) +
              "",
            ),
          ]),
        ])
        |> ignore
        v_submit.val = @bridge.invoke(v_el.val, [
          @bridge.value("button"),
          @bridge.value("primary-button"),
          if @bridge.truth(@bridge.get(v_calendar, "busy")) {
            @bridge.value("Saving…")
          } else {
            @bridge.value("Save event")
          },
        ])
        @bridge.put(v_submit.val, "type", @bridge.value("submit")) |> ignore
        @bridge.invoke(v_sync_save, []) |> ignore
        let v_actions : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value("mooncode-calendar-form-actions"),
        ])
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("Cancel"),
            @bridge.value(() => {
              @bridge.put(v_calendar, "draft", @bridge.null_value) |> ignore
              @bridge.invoke(v_draw.val, []) |> ignore
              @bridge.missing
            }),
          ]),
          v_submit.val,
        ])
        |> ignore
        @bridge.call(v_form, "append", [v_actions]) |> ignore
        @bridge.call(v_form, "addEventListener", [
          @bridge.value("submit"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.invoke(v_can_save, []))),
              ) {
              return @bridge.missing
            }
            match
              @bridge.attempt(() => {
                ({
                  @bridge.invoke(v_save, [
                    {
                      let object_8045 = @bridge.object([])
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_8045, v_draft.val],
                      )
                      |> ignore
                      @bridge.put(
                        object_8045,
                        "starts_at",
                        @bridge.invoke(
                          @bridge.get(bindings, "zonedInputSeconds"),
                          [
                            @bridge.get(v_draft.val, "start"),
                            @bridge.get(v_draft.val, "timezone"),
                          ],
                        ),
                      )
                      |> ignore
                      @bridge.put(
                        object_8045,
                        "ends_at",
                        @bridge.invoke(
                          @bridge.get(bindings, "zonedInputSeconds"),
                          [
                            @bridge.get(v_draft.val, "end"),
                            @bridge.get(v_draft.val, "timezone"),
                          ],
                        ),
                      )
                      |> ignore
                      @bridge.put(
                        object_8045,
                        "remind_minutes",
                        @bridge.invoke(
                          @bridge.environment(bindings, "Number"),
                          [@bridge.get(v_draft.val, "remind_minutes")],
                        ),
                      )
                      |> ignore
                      object_8045
                    },
                  ])
                  |> ignore
                  @bridge.missing
                })
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.put(
                  v_calendar,
                  "error",
                  @bridge.get(v_error, "message"),
                )
                |> ignore
                @bridge.invoke(v_draw.val, []) |> ignore
              }
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_root, "append", [v_form]) |> ignore
      }
      let v_occurrences : @bridge.V = @bridge.invoke(
        v_book_calendar_occurrences.val,
        [@bridge.get(v_calendar, "events")],
      )
      if @bridge.truth(@bridge.get(v_occurrences, "length")) {
        @bridge.call(v_root, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("h4"),
            @bridge.value(""),
            @bridge.value("Next two weeks"),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_occurrences, "length")),
                ),
                () => @bridge.get(v_calendar, "loaded"),
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_calendar, "error")))
              },
            ),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_calendar, "draft")))
            },
          ),
        ) {
        @bridge.call(v_root, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value("document-tool-empty"),
            @bridge.value("No upcoming events."),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_root, "append", [v_reminders]) |> ignore
      for item_8632 in @bridge.entries(v_occurrences) {
        let group_8643 : @bridge.V = item_8632
        let v_event : @bridge.V = @bridge.get(group_8643, "schedule")
        let v_time : @bridge.V = @bridge.get(group_8643, "time")
        let v_row : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("article"),
          @bridge.value("result-bundle"),
        ])
        @bridge.call(v_row, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_el.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              @bridge.get(v_event, "title"),
            ]),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.call(
              @bridge.construct(@bridge.environment(bindings, "Date"), [
                @bridge.value(
                  @bridge.number(v_time) * @bridge.number(@bridge.value(1000)),
                ),
              ]),
              "toLocaleString",
              [@bridge.invoke(@bridge.get(bindings, "uiLocale"), [])],
            ),
          ]),
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.alternative(@bridge.get(v_event, "description"), () => {
                @bridge.value("")
              }),
            ]),
          ]),
        ])
        |> ignore
        let v_actions : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value("result-bundle-actions"),
        ])
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("Edit event"),
            @bridge.value(() => @bridge.invoke(v_edit, [v_event])),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("Export to calendar"),
            @bridge.value(() => {
              @bridge.invoke(v_download_calendar_event.val, [v_event])
            }),
          ]),
        ])
        |> ignore
        if @bridge.truth(@bridge.get(v_event, "document_path")) {
          @bridge.call(v_actions, "append", [
            @bridge.invoke(v_button.val, [
              @bridge.value("Open related work"),
              @bridge.value(() => {
                @bridge.method_if(v_options, "openFile", [
                  @bridge.get(v_event, "document_path"),
                ])
              }),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("Remove event"),
            @bridge.value(() => {
              @bridge.put(
                v_calendar,
                "draft",
                {
                  let object_9282 = @bridge.object([])
                  @bridge.call(
                    @bridge.environment(bindings, "Object"),
                    "assign",
                    [object_9282, v_event],
                  )
                  |> ignore
                  @bridge.put(
                    object_9282,
                    "start",
                    @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
                      @bridge.get(v_event, "starts_at"),
                      @bridge.get(v_event, "timezone"),
                    ]),
                  )
                  |> ignore
                  @bridge.put(
                    object_9282,
                    "end",
                    @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
                      @bridge.get(v_event, "ends_at"),
                      @bridge.get(v_event, "timezone"),
                    ]),
                  )
                  |> ignore
                  @bridge.put(object_9282, "deleting", @bridge.value(true))
                  |> ignore
                  object_9282
                },
              )
              |> ignore
              @bridge.invoke(v_draw.val, []) |> ignore
              @bridge.missing
            }),
          ]),
        ])
        |> ignore
        @bridge.call(v_row, "append", [v_actions]) |> ignore
        @bridge.call(v_root, "append", [v_row]) |> ignore
      }
      if @bridge.truth(
          @bridge.get(@bridge.get(v_calendar, "draft"), "deleting"),
        ) {
        let v_prompt : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value("result-bundle"),
        ])
        @bridge.call(v_prompt, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.value(
              "Remove “" +
              @bridge.text(
                @bridge.get(@bridge.get(v_calendar, "draft"), "title"),
              ) +
              "” and its future occurrences?",
            ),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("Remove"),
            @bridge.value(() => {
              @bridge.invoke(v_save, [
                @bridge.object([
                  ("action", @bridge.value("delete")),
                  ("id", @bridge.get(@bridge.get(v_calendar, "draft"), "id")),
                ]),
              ])
            }),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("Keep event"),
            @bridge.value(() => {
              @bridge.put(v_calendar, "draft", @bridge.null_value) |> ignore
              @bridge.invoke(v_draw.val, []) |> ignore
              @bridge.missing
            }),
          ]),
        ])
        |> ignore
        @bridge.call(v_root, "append", [v_prompt]) |> ignore
      }
      let v_past : @bridge.V = @bridge.call(
        @bridge.get(v_calendar, "events"),
        "filter",
        [
          @bridge.value((v_event : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "recurrence"),
                  @bridge.value("once"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.invoke(@bridge.environment(bindings, "Number"), [
                      @bridge.get(v_event, "ends_at"),
                    ]),
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(
                          @bridge.environment(bindings, "Date"),
                          "now",
                          [],
                        ),
                      ) /
                      @bridge.number(@bridge.value(1000)),
                    ),
                    "<",
                  ),
                )
              },
            )
          }),
        ],
      )
      if @bridge.truth(@bridge.get(v_past, "length")) {
        let v_history : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("details"),
        ])
        @bridge.call(v_history, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("summary"),
            @bridge.value(""),
            @bridge.value(
              "" + @bridge.text(@bridge.get(v_past, "length")) + " past events",
            ),
          ]),
        ])
        |> ignore
        for item_10073 in @bridge.entries(v_past) {
          let v_event : @bridge.V = item_10073
          @bridge.call(v_history, "append", [
            @bridge.invoke(@bridge.get(bindings, "userContent"), [
              @bridge.invoke(v_button.val, [
                @bridge.get(v_event, "title"),
                @bridge.value(() => @bridge.invoke(v_edit, [v_event])),
              ]),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_root, "append", [v_history]) |> ignore
      }
      @bridge.missing
    })
    @bridge.invoke(v_draw.val, []) |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.get(v_calendar, "loaded"))),
          () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_calendar, "loading")))
          },
        ),
      ) {
      ({
        @bridge.invoke(v_load, []) |> ignore
        @bridge.missing
      })
      |> ignore
    }
    v_timer.val = @bridge.invoke(@bridge.environment(bindings, "setInterval"), [
      @bridge.value(() => {
        let v_now : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_root, "isConnected"))),
          ) {
          @bridge.invoke(@bridge.environment(bindings, "clearInterval"), [
            v_timer.val,
          ])
          |> ignore
          return @bridge.missing
        }
        v_now.val = @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
          ) /
          @bridge.number(@bridge.value(1000)),
        )
        for
          item_10403 in @bridge.entries(
            @bridge.invoke(v_book_calendar_occurrences.val, [
              @bridge.get(v_calendar, "events"),
            ]),
          ) {
          let group_10414 : @bridge.V = item_10403
          let v_event : @bridge.V = @bridge.get(group_10414, "schedule")
          let v_time : @bridge.V = @bridge.get(group_10414, "time")
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.invoke(@bridge.environment(bindings, "Number"), [
                    @bridge.get(v_event, "remind_minutes"),
                  ]),
                  @bridge.value(0),
                  "<",
                ),
              ),
            ) {
            continue
          }
          let v_due : @bridge.V = @bridge.value(
            @bridge.number(v_time) -
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(@bridge.environment(bindings, "Number"), [
                    @bridge.get(v_event, "remind_minutes"),
                  ]),
                ) *
                @bridge.number(@bridge.value(60)),
              ),
            ),
          )
          let v_key : @bridge.V = @bridge.value(
            "" +
            @bridge.text(v_workspace_id) +
            ":" +
            @bridge.text(@bridge.get(v_event, "id")) +
            ":" +
            @bridge.text(v_time) +
            "",
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_due, v_now.val, "<=")),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_now.val,
                        @bridge.add(v_time, @bridge.value(60)),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.call(v_reminded.val, "has", [v_key])),
                  )
                },
              ),
            ) {
            @bridge.call(v_reminded.val, "add", [v_key]) |> ignore
            let v_notice : @bridge.V = @bridge.invoke(
              @bridge.get(bindings, "userContent"),
              [
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value("result-bundle"),
                  @bridge.value(
                    "" +
                    @bridge.text(
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.value("Reminder"),
                      ]),
                    ) +
                    ": " +
                    @bridge.text(@bridge.get(v_event, "title")) +
                    " · " +
                    @bridge.text(
                      @bridge.call(
                        @bridge.construct(
                          @bridge.environment(bindings, "Date"),
                          [
                            @bridge.value(
                              @bridge.number(v_time) *
                              @bridge.number(@bridge.value(1000)),
                            ),
                          ],
                        ),
                        "toLocaleTimeString",
                        [@bridge.invoke(@bridge.get(bindings, "uiLocale"), [])],
                      ),
                    ) +
                    "",
                  ),
                ]),
              ],
            )
            @bridge.call(v_notice, "setAttribute", [
              @bridge.value("role"),
              @bridge.value("alert"),
            ])
            |> ignore
            @bridge.call(v_root, "prepend", [v_notice]) |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(
                        @bridge.kind(
                          @bridge.environment(bindings, "Notification"),
                        ),
                      ),
                      @bridge.value("undefined"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.environment(bindings, "Notification"),
                          "permission",
                        ),
                        @bridge.value("granted"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.construct(@bridge.environment(bindings, "Notification"), [
                @bridge.get(v_event, "title"),
                @bridge.object([
                  (
                    "body",
                    @bridge.alternative(@bridge.get(v_event, "description"), () => {
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.value(
                          "Your book calendar event is starting soon.",
                        ),
                      ])
                    }),
                  ),
                  ("tag", v_key),
                ]),
              ])
              |> ignore
            }
          }
        }
        @bridge.missing
      }),
      @bridge.value(15000),
    ])
    @bridge.method_if(v_timer.val, "unref", []) |> ignore
    return v_root
  })
  v_calendars.val = @bridge.construct(@bridge.environment(bindings, "Map"), [])
  v_reminded.val = @bridge.construct(@bridge.environment(bindings, "Set"), [])
  @bridge.object([
    ("calendarEventIcs", v_calendar_event_ics.val),
    ("downloadCalendarEvent", v_download_calendar_event.val),
    ("bookCalendarOccurrences", v_book_calendar_occurrences.val),
    ("renderBookCalendar", v_render_book_calendar.val),
  ])
}
