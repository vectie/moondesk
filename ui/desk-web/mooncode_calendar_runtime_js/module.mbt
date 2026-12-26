///|
/// ui/rabbita-desk/mooncode-calendar-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_mounted : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_local_date_time : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_zoned_input_seconds : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_schedule_occurrences : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_schedule_draft_payload : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_el : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_icon_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mount_calendar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance_calendars : Ref[@bridge.V] = Ref(@bridge.missing)
  v_local_date_time.val = @bridge.value((
    v_seconds : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_timezone : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("")
    })
    let v_date : @bridge.V = @bridge.construct(@bridge.global("Date"), [
      @bridge.value(
        @bridge.number(@bridge.invoke(@bridge.global("Number"), [v_seconds])) *
        @bridge.number(@bridge.value(1000)),
      ),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.global("Number"), "isFinite", [
              @bridge.call(v_date, "getTime", []),
            ]),
          ),
        ),
      ) {
      return @bridge.value("")
    }
    if @bridge.truth(v_timezone) {
      let v_parts : @bridge.V = @bridge.call(
        @bridge.global("Object"),
        "fromEntries",
        [
          @bridge.call(
            @bridge.call(
              @bridge.construct(
                @bridge.get(@bridge.global("Intl"), "DateTimeFormat"),
                [
                  @bridge.value("en-CA"),
                  @bridge.object([
                    ("timeZone", v_timezone),
                    ("year", @bridge.value("numeric")),
                    ("month", @bridge.value("2-digit")),
                    ("day", @bridge.value("2-digit")),
                    ("hour", @bridge.value("2-digit")),
                    ("minute", @bridge.value("2-digit")),
                    ("hourCycle", @bridge.value("h23")),
                  ]),
                ],
              ),
              "formatToParts",
              [v_date],
            ),
            "map",
            [
              @bridge.value((v_part : @bridge.V) => {
                @bridge.list([
                  @bridge.get(v_part, "type"),
                  @bridge.get(v_part, "value"),
                ])
              }),
            ],
          ),
        ],
      )
      return @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_parts, "year")) +
        "-" +
        @bridge.text(@bridge.get(v_parts, "month")) +
        "-" +
        @bridge.text(@bridge.get(v_parts, "day")) +
        "T" +
        @bridge.text(@bridge.get(v_parts, "hour")) +
        ":" +
        @bridge.text(@bridge.get(v_parts, "minute")) +
        "",
      )
    }
    let v_pad : @bridge.V = @bridge.value((v_value : @bridge.V) => {
      @bridge.call(
        @bridge.invoke(@bridge.global("String"), [v_value]),
        "padStart",
        [@bridge.value(2), @bridge.value("0")],
      )
    })
    return @bridge.value(
      "" +
      @bridge.text(@bridge.call(v_date, "getFullYear", [])) +
      "-" +
      @bridge.text(
        @bridge.invoke(v_pad, [
          @bridge.add(@bridge.call(v_date, "getMonth", []), @bridge.value(1)),
        ]),
      ) +
      "-" +
      @bridge.text(@bridge.invoke(v_pad, [@bridge.call(v_date, "getDate", [])])) +
      "T" +
      @bridge.text(
        @bridge.invoke(v_pad, [@bridge.call(v_date, "getHours", [])]),
      ) +
      ":" +
      @bridge.text(
        @bridge.invoke(v_pad, [@bridge.call(v_date, "getMinutes", [])]),
      ) +
      "",
    )
  })
  v_zoned_input_seconds.val = @bridge.value((
    v_value : @bridge.V,
    v_timezone : @bridge.V,
  ) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_timezone))) {
      return @bridge.value(
        @bridge.number(
          @bridge.call(
            @bridge.construct(@bridge.global("Date"), [v_value]),
            "getTime",
            [],
          ),
        ) /
        @bridge.number(@bridge.value(1000)),
      )
    }
    let v_target : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.call(@bridge.global("Date"), "parse", [
          @bridge.value("" + @bridge.text(v_value) + ":00Z"),
        ]),
      ) /
      @bridge.number(@bridge.value(1000)),
    )
    let mut v_candidate : @bridge.V = v_target
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(4), "<")),
            ) {
        let v_actual : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Date"), "parse", [
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.invoke(v_local_date_time.val, [
                    v_candidate, v_timezone,
                  ]),
                ) +
                ":00Z",
              ),
            ]),
          ) /
          @bridge.number(@bridge.value(1000)),
        )
        if @bridge.truth(@bridge.value(@bridge.equal(v_actual, v_target))) {
          return v_candidate
        }
        ({
          v_candidate = @bridge.add(
            v_candidate,
            @bridge.value(@bridge.number(v_target) - @bridge.number(v_actual)),
          )
          v_candidate
        })
        |> ignore
        ({
          let prior = v_index
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          prior
        })
        |> ignore
      }
    }
    return @bridge.throw_error(
      @bridge.construct(@bridge.global("Error"), [
        @bridge.value(
          "This local time is skipped by a daylight-saving change. Choose another time.",
        ),
      ]),
    )
  })
  v_schedule_occurrences.val = @bridge.value((
    v_schedules : @bridge.V,
    v_start : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_days : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(7))
    let v_end : @bridge.V = @bridge.construct(@bridge.global("Date"), [v_start])
    @bridge.call(v_end, "setDate", [
      @bridge.add(@bridge.call(v_end, "getDate", []), v_days),
    ])
    |> ignore
    let v_start_seconds : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "floor",
      [
        @bridge.value(
          @bridge.number(@bridge.call(v_start, "getTime", [])) /
          @bridge.number(@bridge.value(1000)),
        ),
      ],
    )
    let v_end_seconds : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "floor",
      [
        @bridge.value(
          @bridge.number(@bridge.call(v_end, "getTime", [])) /
          @bridge.number(@bridge.value(1000)),
        ),
      ],
    )
    let v_events : @bridge.V = @bridge.list([])
    for item_1600 in @bridge.entries(v_schedules) {
      let v_schedule : @bridge.V = item_1600
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_schedule, "enabled"))),
        ) {
        continue
      }
      let mut v_time : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
        @bridge.get(v_schedule, "next_due_at"),
      ])
      let v_interval : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
        @bridge.get(v_schedule, "interval_seconds"),
      ])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Number"), "isFinite", [v_time]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isFinite", [
                      v_interval,
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(@bridge.compare(v_interval, @bridge.value(60), "<"))
            },
          ),
        ) {
        continue
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_schedule, "repeat"),
                @bridge.value(false),
              ),
            ),
            () => {
              @bridge.call(
                @bridge.list([
                  @bridge.value("daily"),
                  @bridge.value("weekdays"),
                  @bridge.value("weekly"),
                ]),
                "includes",
                [@bridge.get(v_schedule, "recurrence")],
              )
            },
          ),
        ) {
        let v_timezone : Ref[@bridge.V] = Ref(@bridge.missing)
        v_timezone.val = @bridge.alternative(
          @bridge.get(v_schedule, "timezone"),
          () => @bridge.value("UTC"),
        )
        let v_anchor : @bridge.V = @bridge.invoke(v_local_date_time.val, [
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.alternative(@bridge.get(v_schedule, "calendar_anchor_at"), () =>
              v_time),
          ]),
          v_timezone.val,
        ])
        let v_anchor_weekday : @bridge.V = @bridge.call(
          @bridge.construct(@bridge.global("Date"), [
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.call(v_anchor, "slice", [
                  @bridge.value(0),
                  @bridge.value(10),
                ]),
              ) +
              "T12:00:00Z",
            ),
          ]),
          "getUTCDay",
          [],
        )
        let v_first_date : @bridge.V = @bridge.construct(
          @bridge.global("Date"),
          [
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.call(
                  @bridge.invoke(v_local_date_time.val, [
                    v_start_seconds,
                    v_timezone.val,
                  ]),
                  "slice",
                  [@bridge.value(0), @bridge.value(10)],
                ),
              ) +
              "T12:00:00Z",
            ),
          ],
        )
        {
          let mut v_offset : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_offset,
                      @bridge.add(v_days, @bridge.value(1)),
                      "<=",
                    ),
                  ),
                ) {
            let v_date : @bridge.V = @bridge.construct(@bridge.global("Date"), [
              v_first_date,
            ])
            @bridge.call(v_date, "setUTCDate", [
              @bridge.add(@bridge.call(v_date, "getUTCDate", []), v_offset),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_schedule, "recurrence"),
                      @bridge.value("weekdays"),
                    ),
                  ),
                  () => {
                    @bridge.call(
                      @bridge.list([@bridge.value(0), @bridge.value(6)]),
                      "includes",
                      [@bridge.call(v_date, "getUTCDay", [])],
                    )
                  },
                ),
              ) {
              ({
                let prior = v_offset
                ({
                  v_offset = @bridge.add(v_offset, @bridge.value(1))
                  v_offset
                })
                |> ignore
                prior
              })
              |> ignore
              continue
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_schedule, "recurrence"),
                      @bridge.value("weekly"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.call(v_date, "getUTCDay", []),
                        v_anchor_weekday,
                      ),
                    )
                  },
                ),
              ) {
              ({
                let prior = v_offset
                ({
                  v_offset = @bridge.add(v_offset, @bridge.value(1))
                  v_offset
                })
                |> ignore
                prior
              })
              |> ignore
              continue
            }
            let mut v_candidate : @bridge.V = @bridge.missing
            match
              @bridge.attempt(() => {
                ({
                  v_candidate = @bridge.invoke(v_zoned_input_seconds.val, [
                    @bridge.value(
                      "" +
                      @bridge.text(
                        @bridge.call(
                          @bridge.call(v_date, "toISOString", []),
                          "slice",
                          [@bridge.value(0), @bridge.value(10)],
                        ),
                      ) +
                      "T" +
                      @bridge.text(
                        @bridge.call(v_anchor, "slice", [@bridge.value(11)]),
                      ) +
                      "",
                    ),
                    v_timezone.val,
                  ])
                  v_candidate
                })
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) => {
                ({
                  let prior = v_offset
                  ({
                    v_offset = @bridge.add(v_offset, @bridge.value(1))
                    v_offset
                  })
                  |> ignore
                  prior
                })
                |> ignore
                continue
              }
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      v_candidate,
                      @bridge.call(@bridge.global("Math"), "max", [
                        v_start_seconds, v_time,
                      ]),
                      ">=",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_candidate, v_end_seconds, "<"),
                    )
                  },
                ),
              ) {
              @bridge.call(v_events, "push", [
                @bridge.object([("schedule", v_schedule), ("time", v_candidate)]),
              ])
              |> ignore
            }
            ({
              let prior = v_offset
              ({
                v_offset = @bridge.add(v_offset, @bridge.value(1))
                v_offset
              })
              |> ignore
              prior
            })
            |> ignore
          }
        }
        continue
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_time, v_start_seconds, "<")),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_schedule, "repeat"),
                  @bridge.value(false),
                ),
              )
            },
          ),
        ) {
        ({
          v_time = @bridge.add(
            v_time,
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "ceil", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_start_seconds) - @bridge.number(v_time),
                      ),
                    ) /
                    @bridge.number(v_interval),
                  ),
                ]),
              ) *
              @bridge.number(v_interval),
            ),
          )
          v_time
        })
        |> ignore
      }
      let mut v_count : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.compare(v_time, v_end_seconds, "<")),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_count,
                      @bridge.value(
                        @bridge.number(v_days) *
                        @bridge.number(@bridge.value(1440)),
                      ),
                      "<",
                    ),
                  )
                },
              ),
            ) {
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_time, v_start_seconds, ">=")),
          ) {
          @bridge.call(v_events, "push", [
            @bridge.object([("schedule", v_schedule), ("time", v_time)]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_schedule, "repeat"),
                @bridge.value(false),
              ),
            ),
          ) {
          break
        }
        ({
          ({
            let prior = v_count
            ({
              v_count = @bridge.add(v_count, @bridge.value(1))
              v_count
            })
            |> ignore
            prior
          })
          |> ignore
          v_time = @bridge.add(v_time, v_interval)
          v_time
        })
        |> ignore
      }
    }
    return @bridge.call(v_events, "sort", [
      @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
        @bridge.value(
          @bridge.number(@bridge.get(v_a, "time")) -
          @bridge.number(@bridge.get(v_b, "time")),
        )
      }),
    ])
  })
  v_schedule_draft_payload.val = @bridge.value((
    v_draft : @bridge.V,
    v_workspace_id : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_now : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.call(@bridge.global("Date"), "now", [])
    })
    let v_prompt : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_model : Ref[@bridge.V] = Ref(@bridge.missing)
    v_prompt.val = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(@bridge.get(v_draft, "prompt"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    v_model.val = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(@bridge.get(v_draft, "model"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    let v_interval : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(v_draft, "minutes"),
        ]),
      ) *
      @bridge.number(@bridge.value(60)),
    )
    let v_when : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.invoke(v_zoned_input_seconds.val, [
          @bridge.get(v_draft, "start"),
          @bridge.get(v_draft, "timezone"),
        ]),
      ) *
      @bridge.number(@bridge.value(1000)),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_prompt.val)), () => {
            @bridge.value(!@bridge.truth(v_model.val))
          }),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.alternative(@bridge.get(v_draft, "title"), () => {
                      @bridge.value("")
                    }),
                  ]),
                  "trim",
                  [],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Enter a name, task, and model."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Number"), "isFinite", [v_when]),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                v_when,
                @bridge.value(
                  @bridge.number(v_now) - @bridge.number(@bridge.value(60000)),
                ),
                "<",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose a start time in the future."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isInteger", [v_interval]),
              ),
            ),
            () => {
              @bridge.value(@bridge.compare(v_interval, @bridge.value(60), "<"))
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(v_interval, @bridge.value(2592000), ">"),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose a repeat interval from 1 minute to 30 days."),
        ]),
      )
    }
    return @bridge.object([
      (
        "action",
        if @bridge.truth(@bridge.get(v_draft, "id")) {
          @bridge.value("update")
        } else {
          @bridge.value("create")
        },
      ),
      (
        "id",
        @bridge.alternative(@bridge.get(v_draft, "id"), () => {
          @bridge.value(
            "task-" +
            @bridge.text(
              @bridge.alternative(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "crypto"),
                  "randomUUID",
                  [],
                ),
                () => @bridge.call(v_now, "toString", [@bridge.value(36)]),
              ),
            ) +
            "",
          )
        }),
      ),
      ("book_id", v_workspace_id),
      ("title", @bridge.call(@bridge.get(v_draft, "title"), "trim", [])),
      ("prompt", v_prompt.val),
      ("model", v_model.val),
      ("interval_seconds", v_interval),
      (
        "next_due_at",
        @bridge.call(@bridge.global("Math"), "floor", [
          @bridge.value(
            @bridge.number(v_when) / @bridge.number(@bridge.value(1000)),
          ),
        ]),
      ),
      (
        "repeat",
        @bridge.value(
          !@bridge.equal(@bridge.get(v_draft, "repeat"), @bridge.value("once")),
        ),
      ),
      (
        "recurrence",
        if @bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("daily"),
                @bridge.value("weekdays"),
                @bridge.value("weekly"),
              ]),
              "includes",
              [@bridge.get(v_draft, "repeat")],
            ),
          ) {
          @bridge.get(v_draft, "repeat")
        } else {
          @bridge.value("interval")
        },
      ),
      (
        "timezone",
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_draft, "timezone"), () => {
            @bridge.get(
              @bridge.call(
                @bridge.call(@bridge.global("Intl"), "DateTimeFormat", []),
                "resolvedOptions",
                [],
              ),
              "timeZone",
            )
          }),
          () => @bridge.value("UTC"),
        ),
      ),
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
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    @bridge.put(v_node, "className", v_class_name) |> ignore
    @bridge.put(v_node, "textContent", v_text) |> ignore
    return v_node
  })
  v_button.val = @bridge.value((v_label : @bridge.V, v_handler : @bridge.V) => {
    let v_node : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("button"),
      @bridge.value("secondary-button"),
      v_label,
    ])
    @bridge.put(v_node, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_node, "addEventListener", [@bridge.value("click"), v_handler])
    |> ignore
    return v_node
  })
  v_icon_button.val = @bridge.value((
    v_label : @bridge.V,
    v_icon : @bridge.V,
    v_handler : @bridge.V,
  ) => {
    return @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
      @bridge.invoke(v_button.val, [v_label, v_handler]),
      v_icon,
      v_label,
    ])
  })
  v_mount_calendar.val = @bridge.value((v_host : @bridge.V) => {
    let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
    v_workspace_id.val = @bridge.get(
      @bridge.get(v_host, "dataset"),
      "workspaceId",
    )
    let v_state : @bridge.V = @bridge.object([
      ("workspaceId", v_workspace_id.val),
      ("schedules", @bridge.list([])),
      ("loading", @bridge.value(false)),
      ("busy", @bridge.value(false)),
      ("error", @bridge.value("")),
      ("notice", @bridge.value("")),
      ("draft", @bridge.null_value),
      ("offset", @bridge.value(0)),
      ("remove", @bridge.value("")),
    ])
    @bridge.call(v_mounted.val, "set", [v_host, v_state]) |> ignore
    let v_mutate : @bridge.V = @bridge.value((v_payload : @bridge.V) => {
      @bridge.promise(() => {
        if @bridge.truth(@bridge.get(v_state, "busy")) {
          return @bridge.missing
        }
        @bridge.put(v_state, "busy", @bridge.value(true)) |> ignore
        @bridge.put(v_state, "error", @bridge.value("")) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value("/api/mooncode/schedules"),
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
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      v_payload,
                    ]),
                  ),
                ]),
              ]),
            )
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.global("Array"),
                          "isArray",
                          [@bridge.get(v_result, "schedules")],
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.alternative(
                      @bridge.alternative(@bridge.get(v_result, "message"), () => {
                        @bridge.get(v_result, "error")
                      }),
                      () => @bridge.value("This schedule could not be saved."),
                    ),
                  ]),
                ),
              )
            }
            @bridge.put(
              v_state,
              "schedules",
              @bridge.checked_call(
                @bridge.get(v_result, "schedules"),
                "filter",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "book_id"),
                        v_workspace_id.val,
                      ),
                    )
                  }),
                ],
              ),
            )
            |> ignore
            @bridge.put(v_state, "draft", @bridge.null_value) |> ignore
            @bridge.put(v_state, "remove", @bridge.value("")) |> ignore
            @bridge.put(
              v_state,
              "notice",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_payload, "action"),
                      @bridge.value("run-now"),
                    ),
                  ),
                ) {
                @bridge.value(
                  "Queued to run. The conversation will show the result.",
                )
              } else if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_payload, "action"),
                      @bridge.value("delete"),
                    ),
                  ),
                ) {
                @bridge.value(
                  "Schedule removed. Its conversation remains available.",
                )
              } else {
                @bridge.value("Schedule saved.")
              },
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(v_state, "error", @bridge.get(v_error, "message"))
            |> ignore
          }
        }
        @bridge.put(v_state, "busy", @bridge.value(false)) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        @bridge.missing
      })
    })
    let v_load : @bridge.V = @bridge.value(() => {
      @bridge.promise(() => {
        if @bridge.truth(@bridge.get(v_state, "loading")) {
          return @bridge.missing
        }
        @bridge.put(v_state, "loading", @bridge.value(true)) |> ignore
        @bridge.put(v_state, "error", @bridge.value("")) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value("/api/mooncode/schedules"),
              ]),
            )
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.global("Array"),
                          "isArray",
                          [@bridge.get(v_result, "schedules")],
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.alternative(@bridge.get(v_result, "message"), () => {
                      @bridge.value(
                        "Scheduled work is unavailable. Start MoonTown and refresh.",
                      )
                    }),
                  ]),
                ),
              )
            }
            @bridge.put(
              v_state,
              "schedules",
              @bridge.checked_call(
                @bridge.get(v_result, "schedules"),
                "filter",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "book_id"),
                        v_workspace_id.val,
                      ),
                    )
                  }),
                ],
              ),
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(v_state, "error", @bridge.get(v_error, "message"))
            |> ignore
          }
        }
        @bridge.put(v_state, "loading", @bridge.value(false)) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        @bridge.missing
      })
    })
    let v_edit : @bridge.V = @bridge.value((v_schedule : @bridge.V) => {
      @bridge.put(
        v_state,
        "draft",
        if @bridge.truth(v_schedule) {
          @bridge.object([
            ("id", @bridge.get(v_schedule, "id")),
            (
              "title",
              @bridge.alternative(@bridge.get(v_schedule, "title"), () => {
                @bridge.get(v_schedule, "id")
              }),
            ),
            ("prompt", @bridge.get(v_schedule, "prompt")),
            ("model", @bridge.get(v_schedule, "model")),
            (
              "minutes",
              @bridge.value(
                @bridge.number(@bridge.get(v_schedule, "interval_seconds")) /
                @bridge.number(@bridge.value(60)),
              ),
            ),
            (
              "repeat",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_schedule, "repeat"),
                      @bridge.value(false),
                    ),
                  ),
                ) {
                @bridge.value("once")
              } else {
                @bridge.alternative(@bridge.get(v_schedule, "recurrence"), () => {
                  @bridge.value("interval")
                })
              },
            ),
            (
              "timezone",
              @bridge.alternative(
                @bridge.alternative(@bridge.get(v_schedule, "timezone"), () => {
                  @bridge.get(
                    @bridge.call(
                      @bridge.call(@bridge.global("Intl"), "DateTimeFormat", []),
                      "resolvedOptions",
                      [],
                    ),
                    "timeZone",
                  )
                }),
                () => @bridge.value("UTC"),
              ),
            ),
            (
              "start",
              @bridge.invoke(v_local_date_time.val, [
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.get(v_schedule, "next_due_at"),
                  ]),
                  @bridge.add(
                    @bridge.call(@bridge.global("Math"), "floor", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.call(@bridge.global("Date"), "now", []),
                        ) /
                        @bridge.number(@bridge.value(1000)),
                      ),
                    ]),
                    @bridge.value(300),
                  ),
                ]),
                @bridge.alternative(@bridge.get(v_schedule, "timezone"), () => {
                  @bridge.value("")
                }),
              ]),
            ),
          ])
        } else {
          @bridge.object([
            ("title", @bridge.value("")),
            ("prompt", @bridge.value("")),
            (
              "model",
              @bridge.alternative(
                @bridge.get(@bridge.get(v_host, "dataset"), "model"),
                () => @bridge.value(""),
              ),
            ),
            ("minutes", @bridge.value(1440)),
            ("repeat", @bridge.value("daily")),
            (
              "timezone",
              @bridge.alternative(
                @bridge.get(
                  @bridge.call(
                    @bridge.call(@bridge.global("Intl"), "DateTimeFormat", []),
                    "resolvedOptions",
                    [],
                  ),
                  "timeZone",
                ),
                () => @bridge.value("UTC"),
              ),
            ),
            (
              "start",
              @bridge.invoke(v_local_date_time.val, [
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Date"), "now", []),
                    ) /
                    @bridge.number(@bridge.value(1000)),
                  ),
                  @bridge.value(3600),
                ),
              ]),
            ),
          ])
        },
      )
      |> ignore
      @bridge.invoke(v_draw.val, []) |> ignore
      @bridge.method_if(
        @bridge.call(v_host, "querySelector", [@bridge.value("input")]),
        "focus",
        [],
      )
      |> ignore
      @bridge.missing
    })
    v_draw.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_host, "isConnected"))),
        ) {
        return @bridge.missing
      }
      @bridge.call(v_host, "replaceChildren", []) |> ignore
      @bridge.call(@bridge.get(v_host, "classList"), "add", [
        @bridge.value("mooncode-calendar"),
      ])
      |> ignore
      let v_header : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value("mooncode-calendar-toolbar"),
      ])
      @bridge.call(v_header, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("New scheduled task"),
          @bridge.value(() => @bridge.invoke(v_edit, [@bridge.null_value])),
        ]),
        @bridge.invoke(v_icon_button.val, [
          @bridge.value("Refresh"),
          @bridge.value("refresh"),
          v_load,
        ]),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "draft"))),
        ) {
        @bridge.call(v_host, "append", [v_header]) |> ignore
      }
      let v_status : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.alternative(@bridge.get(v_state, "error"), () => {
          if @bridge.truth(@bridge.get(v_state, "loading")) {
            @bridge.value("Loading…")
          } else {
            @bridge.get(v_state, "notice")
          }
        }),
      ])
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("role"),
        if @bridge.truth(@bridge.get(v_state, "error")) {
          @bridge.value("alert")
        } else {
          @bridge.value("status")
        },
      ])
      |> ignore
      if @bridge.truth(@bridge.get(v_status, "textContent")) {
        @bridge.call(v_host, "append", [v_status]) |> ignore
      }
      let v_start : @bridge.V = @bridge.construct(@bridge.global("Date"), [])
      @bridge.call(v_start, "setHours", [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_start, "setDate", [
        @bridge.add(
          @bridge.call(v_start, "getDate", []),
          @bridge.value(
            @bridge.number(@bridge.get(v_state, "offset")) *
            @bridge.number(@bridge.value(7)),
          ),
        ),
      ])
      |> ignore
      let v_navigation : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value("mooncode-calendar-toolbar"),
      ])
      @bridge.call(v_navigation, "append", [
        @bridge.invoke(v_icon_button.val, [
          @bridge.value("Previous week"),
          @bridge.value("chevron-left"),
          @bridge.value(() => {
            ({
              let prior = @bridge.get(v_state, "offset")
              @bridge.put(
                v_state,
                "offset",
                @bridge.value(
                  @bridge.number(@bridge.get(v_state, "offset")) -
                  @bridge.number(@bridge.value(1)),
                ),
              )
              |> ignore
              prior
            })
            |> ignore
            @bridge.invoke(v_draw.val, []) |> ignore
            @bridge.missing
          }),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("Today"),
          @bridge.value(() => {
            @bridge.put(v_state, "offset", @bridge.value(0)) |> ignore
            @bridge.invoke(v_draw.val, []) |> ignore
            @bridge.missing
          }),
        ]),
        @bridge.invoke(v_icon_button.val, [
          @bridge.value("Next week"),
          @bridge.value("chevron-right"),
          @bridge.value(() => {
            ({
              let prior = @bridge.get(v_state, "offset")
              @bridge.put(
                v_state,
                "offset",
                @bridge.add(@bridge.get(v_state, "offset"), @bridge.value(1)),
              )
              |> ignore
              prior
            })
            |> ignore
            @bridge.invoke(v_draw.val, []) |> ignore
            @bridge.missing
          }),
        ]),
        @bridge.invoke(v_el.val, [
          @bridge.value("span"),
          @bridge.value("mooncode-calendar-month"),
          @bridge.call(v_start, "toLocaleDateString", [
            @bridge.invoke(@bridge.get(bindings, "uiLocale"), []),
            @bridge.object([
              ("year", @bridge.value("numeric")),
              ("month", @bridge.value("long")),
            ]),
          ]),
        ]),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "draft"))),
        ) {
        @bridge.call(v_host, "append", [v_navigation]) |> ignore
      }
      let v_week : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value("mooncode-calendar-week"),
      ])
      let v_events : @bridge.V = @bridge.invoke(v_schedule_occurrences.val, [
        @bridge.get(v_state, "schedules"),
        v_start,
      ])
      {
        let mut v_day : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(@bridge.compare(v_day, @bridge.value(7), "<")),
              ) {
          let v_date : @bridge.V = @bridge.construct(@bridge.global("Date"), [
            v_start,
          ])
          @bridge.call(v_date, "setDate", [
            @bridge.add(@bridge.call(v_date, "getDate", []), v_day),
          ])
          |> ignore
          let v_column : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("section"),
            @bridge.value("mooncode-calendar-day"),
          ])
          @bridge.call(v_column, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("span"),
              @bridge.value("mooncode-calendar-weekday"),
              @bridge.call(v_date, "toLocaleDateString", [
                @bridge.invoke(@bridge.get(bindings, "uiLocale"), []),
                @bridge.object([("weekday", @bridge.value("short"))]),
              ]),
            ]),
            @bridge.invoke(v_el.val, [
              @bridge.value("h4"),
              @bridge.value(""),
              @bridge.invoke(@bridge.global("String"), [
                @bridge.call(v_date, "getDate", []),
              ]),
            ]),
          ])
          |> ignore
          let v_daily : @bridge.V = @bridge.call(v_events, "filter", [
            @bridge.value((v_event : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.call(
                    @bridge.construct(@bridge.global("Date"), [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_event, "time")) *
                        @bridge.number(@bridge.value(1000)),
                      ),
                    ]),
                    "toDateString",
                    [],
                  ),
                  @bridge.call(v_date, "toDateString", []),
                ),
              )
            }),
          ])
          for
            item_9130 in @bridge.entries(
              @bridge.call(v_daily, "slice", [
                @bridge.value(0),
                @bridge.value(4),
              ]),
            ) {
            let v_event : @bridge.V = item_9130
            let v_label : @bridge.V = @bridge.value(
              "" +
              @bridge.text(
                @bridge.call(
                  @bridge.construct(@bridge.global("Date"), [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_event, "time")) *
                      @bridge.number(@bridge.value(1000)),
                    ),
                  ]),
                  "toLocaleTimeString",
                  [
                    @bridge.invoke(@bridge.get(bindings, "uiLocale"), []),
                    @bridge.object([
                      ("hour", @bridge.value("2-digit")),
                      ("minute", @bridge.value("2-digit")),
                    ]),
                  ],
                ),
              ) +
              " · " +
              @bridge.text(
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_event, "schedule"), "title"),
                  () => @bridge.get(@bridge.get(v_event, "schedule"), "id"),
                ),
              ) +
              "",
            )
            @bridge.call(v_column, "append", [
              @bridge.invoke(@bridge.get(bindings, "userContent"), [
                @bridge.invoke(v_button.val, [
                  v_label,
                  @bridge.value(() => {
                    @bridge.invoke(v_edit, [@bridge.get(v_event, "schedule")])
                  }),
                ]),
              ]),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_daily, "length"),
                  @bridge.value(4),
                  ">",
                ),
              ),
            ) {
            @bridge.call(v_column, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("small"),
                @bridge.value(""),
                @bridge.value(
                  "+" +
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_daily, "length")) -
                      @bridge.number(@bridge.value(4)),
                    ),
                  ) +
                  " more runs",
                ),
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_week, "append", [v_column]) |> ignore
          ({
            let prior = v_day
            ({
              v_day = @bridge.add(v_day, @bridge.value(1))
              v_day
            })
            |> ignore
            prior
          })
          |> ignore
        }
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "draft"))),
        ) {
        @bridge.call(v_host, "append", [v_week]) |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(!@bridge.truth(@bridge.get(v_state, "draft"))),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_events, "length"))),
          ),
        ) {
        @bridge.call(v_host, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value("mooncode-calendar-empty"),
            @bridge.value("No runs this week"),
          ]),
        ])
        |> ignore
      }
      let v_timing : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("details"),
        @bridge.value("mooncode-calendar-timing"),
      ])
      @bridge.call(v_timing, "append", [
        @bridge.invoke(v_el.val, [
          @bridge.value("summary"),
          @bridge.value(""),
          @bridge.value("Schedule timing"),
        ]),
        @bridge.invoke(v_el.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.value(
            "Times use your local timezone. Daily and weekly tasks keep their saved local time, including daylight-saving changes. Custom intervals start after the previous run finishes.",
          ),
        ]),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "draft"))),
        ) {
        @bridge.call(v_host, "append", [v_timing]) |> ignore
      }
      if @bridge.truth(@bridge.get(v_state, "draft")) {
        let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
        v_draft.val = @bridge.get(v_state, "draft")
        let v_form : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("form"),
          @bridge.value("mooncode-calendar-form"),
        ])
        @bridge.call(v_form, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("h4"),
            @bridge.value(""),
            if @bridge.truth(@bridge.get(v_draft.val, "id")) {
              @bridge.value("Edit scheduled task")
            } else {
              @bridge.value("New scheduled task")
            },
          ]),
        ])
        |> ignore
        for
          item_10259 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("title"),
                @bridge.value("Task name"),
                @bridge.value("text"),
              ]),
              @bridge.list([
                @bridge.value("prompt"),
                @bridge.value("What should happen?"),
                @bridge.value("textarea"),
              ]),
              @bridge.list([
                @bridge.value("model"),
                @bridge.value("Model"),
                @bridge.value("text"),
              ]),
              @bridge.list([
                @bridge.value("start"),
                @bridge.value("Start at"),
                @bridge.value("datetime-local"),
              ]),
            ]),
          ) {
          let group_10270 : @bridge.V = item_10259
          let v_key : @bridge.V = @bridge.get(group_10270, "0")
          let v_label : @bridge.V = @bridge.get(group_10270, "1")
          let v_type : @bridge.V = @bridge.get(group_10270, "2")
          let v_field : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("label"),
          ])
          if @bridge.truth(
              @bridge.call(
                @bridge.list([@bridge.value("title"), @bridge.value("prompt")]),
                "includes",
                [v_key],
              ),
            ) {
            @bridge.put(
              v_field,
              "className",
              @bridge.value("mooncode-calendar-full-field"),
            )
            |> ignore
          }
          @bridge.call(v_field, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("span"),
              @bridge.value(""),
              v_label,
            ]),
          ])
          |> ignore
          let v_input : @bridge.V = @bridge.invoke(v_el.val, [
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_type, @bridge.value("textarea"))),
              ) {
              @bridge.value("textarea")
            } else {
              @bridge.value("input")
            },
          ])
          if @bridge.truth(
              @bridge.value(!@bridge.equal(v_type, @bridge.value("textarea"))),
            ) {
            @bridge.put(v_input, "type", v_type) |> ignore
          }
          @bridge.put(v_input, "required", @bridge.value(true)) |> ignore
          @bridge.put(
            v_input,
            "value",
            @bridge.alternative(@bridge.get(v_draft.val, @bridge.text(v_key)), () => {
              @bridge.value("")
            }),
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
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_field, "append", [v_input]) |> ignore
          @bridge.call(v_form, "append", [v_field]) |> ignore
        }
        let v_cadence : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("label"),
        ])
        @bridge.call(v_cadence, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("span"),
            @bridge.value(""),
            @bridge.value("Repeat"),
          ]),
        ])
        |> ignore
        let v_select : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("select"),
        ])
        for
          item_11067 in @bridge.entries(
            @bridge.list([
              @bridge.list([@bridge.value("once"), @bridge.value("Once")]),
              @bridge.list([@bridge.value("daily"), @bridge.value("Every day")]),
              @bridge.list([
                @bridge.value("weekdays"),
                @bridge.value("Weekdays"),
              ]),
              @bridge.list([
                @bridge.value("weekly"),
                @bridge.value("Every week"),
              ]),
              @bridge.list([@bridge.value("60"), @bridge.value("Every hour")]),
              @bridge.list([
                @bridge.value("interval"),
                @bridge.value("Custom interval"),
              ]),
            ]),
          ) {
          let group_11078 : @bridge.V = item_11067
          let v_value : @bridge.V = @bridge.get(group_11078, "0")
          let v_label : @bridge.V = @bridge.get(group_11078, "1")
          let v_option : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("option"),
            @bridge.value(""),
            v_label,
          ])
          @bridge.put(v_option, "value", v_value) |> ignore
          @bridge.call(v_select, "append", [v_option]) |> ignore
        }
        @bridge.put(
          v_select,
          "value",
          if @bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.value("once"),
                  @bridge.value("daily"),
                  @bridge.value("weekdays"),
                  @bridge.value("weekly"),
                ]),
                "includes",
                [@bridge.get(v_draft.val, "repeat")],
              ),
            ) {
            @bridge.get(v_draft.val, "repeat")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.get(v_draft.val, "minutes"),
                  ]),
                  @bridge.value("60"),
                ),
              ),
            ) {
            @bridge.value("60")
          } else {
            @bridge.value("interval")
          },
        )
        |> ignore
        @bridge.call(v_select, "addEventListener", [
          @bridge.value("change"),
          @bridge.value(() => {
            @bridge.put(
              v_draft.val,
              "repeat",
              if @bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("once"),
                      @bridge.value("daily"),
                      @bridge.value("weekdays"),
                      @bridge.value("weekly"),
                    ]),
                    "includes",
                    [@bridge.get(v_select, "value")],
                  ),
                ) {
                @bridge.get(v_select, "value")
              } else {
                @bridge.value("interval")
              },
            )
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_select, "value"),
                    @bridge.value("60"),
                  ),
                ),
              ) {
              @bridge.put(v_draft.val, "minutes", @bridge.value(60)) |> ignore
            }
            @bridge.invoke(v_draw.val, []) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_cadence, "append", [v_select]) |> ignore
        @bridge.call(v_form, "append", [v_cadence]) |> ignore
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
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_select, "value"),
                @bridge.value("interval"),
              ),
            ),
          ) {
          let v_label : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("label"),
          ])
          @bridge.call(v_label, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("span"),
              @bridge.value(""),
              @bridge.value("Repeat every (minutes)"),
            ]),
          ])
          |> ignore
          let v_minutes : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("input"),
          ])
          @bridge.put(v_minutes, "type", @bridge.value("number")) |> ignore
          @bridge.put(v_minutes, "min", @bridge.value("1")) |> ignore
          @bridge.put(v_minutes, "max", @bridge.value("43200")) |> ignore
          @bridge.put(v_minutes, "value", @bridge.get(v_draft.val, "minutes"))
          |> ignore
          @bridge.call(v_minutes, "addEventListener", [
            @bridge.value("input"),
            @bridge.value(() => {
              @bridge.put(
                v_draft.val,
                "minutes",
                @bridge.get(v_minutes, "value"),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_label, "append", [v_minutes]) |> ignore
          @bridge.call(v_form, "append", [v_label]) |> ignore
        }
        let v_save : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("button"),
          @bridge.value("primary-button"),
          if @bridge.truth(@bridge.get(v_state, "busy")) {
            @bridge.value("Saving…")
          } else {
            @bridge.value("Save task")
          },
        ])
        @bridge.put(v_save, "type", @bridge.value("submit")) |> ignore
        @bridge.put(v_save, "disabled", @bridge.get(v_state, "busy")) |> ignore
        let v_actions : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value("mooncode-calendar-form-actions"),
        ])
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("Cancel"),
            @bridge.value(() => {
              @bridge.put(v_state, "draft", @bridge.null_value) |> ignore
              @bridge.invoke(v_draw.val, []) |> ignore
              @bridge.missing
            }),
          ]),
          v_save,
        ])
        |> ignore
        @bridge.call(v_form, "append", [v_actions]) |> ignore
        @bridge.call(v_form, "addEventListener", [
          @bridge.value("submit"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            match
              @bridge.attempt(() => {
                ({
                  @bridge.invoke(v_mutate, [
                    @bridge.invoke(v_schedule_draft_payload.val, [
                      v_draft.val,
                      v_workspace_id.val,
                    ]),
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
                @bridge.put(v_state, "error", @bridge.get(v_error, "message"))
                |> ignore
                @bridge.invoke(v_draw.val, []) |> ignore
              }
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_host, "append", [v_form, v_timing]) |> ignore
      }
      for
        item_12895 in @bridge.entries(
          if @bridge.truth(@bridge.get(v_state, "draft")) {
            @bridge.list([])
          } else {
            @bridge.get(v_state, "schedules")
          },
        ) {
        let v_schedule : @bridge.V = item_12895
        let v_row : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("article"),
          @bridge.value("mooncode-calendar-task"),
        ])
        let v_prompt : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("details"),
          @bridge.value("mooncode-calendar-prompt"),
        ])
        @bridge.call(v_prompt, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_el.val, [
              @bridge.value("summary"),
              @bridge.value(""),
              @bridge.alternative(@bridge.get(v_schedule, "title"), () => {
                @bridge.get(v_schedule, "id")
              }),
            ]),
          ]),
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.get(v_schedule, "prompt"),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_row, "append", [v_prompt]) |> ignore
        let v_last : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_schedule, "last_finished_at"),
                ]),
                @bridge.value(0),
                ">",
              ),
            ),
          ) {
          @bridge.value(
            " · " +
            @bridge.text(
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value("Last result"),
              ]),
            ) +
            ": " +
            @bridge.text(
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.get(v_schedule, "last_status"),
              ]),
            ) +
            " · " +
            @bridge.text(
              @bridge.call(
                @bridge.construct(@bridge.global("Date"), [
                  @bridge.value(
                    @bridge.number(
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.get(v_schedule, "last_finished_at"),
                      ]),
                    ) *
                    @bridge.number(@bridge.value(1000)),
                  ),
                ]),
                "toLocaleString",
                [@bridge.invoke(@bridge.get(bindings, "uiLocale"), [])],
              ),
            ) +
            "",
          )
        } else {
          @bridge.value("")
        }
        @bridge.call(v_row, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  if @bridge.truth(@bridge.get(v_schedule, "enabled")) {
                    @bridge.value("Active")
                  } else {
                    @bridge.value("Paused")
                  },
                ]),
              ) +
              "" +
              @bridge.text(v_last) +
              "",
            ),
          ]),
        ])
        |> ignore
        let v_actions : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value("mooncode-calendar-toolbar"),
        ])
        let v_pending : @bridge.V = @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.get(v_schedule, "pending_command_id"),
        ])
        for
          item_13658 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("Edit"),
                @bridge.value("edit"),
                @bridge.value(() => @bridge.invoke(v_edit, [v_schedule])),
              ]),
              @bridge.list([
                @bridge.value("Run now"),
                @bridge.value("play"),
                @bridge.value(() => {
                  @bridge.invoke(v_mutate, [
                    @bridge.object([
                      ("action", @bridge.value("run-now")),
                      ("id", @bridge.get(v_schedule, "id")),
                    ]),
                  ])
                }),
              ]),
              @bridge.list([
                if @bridge.truth(@bridge.get(v_schedule, "enabled")) {
                  @bridge.value("Pause")
                } else {
                  @bridge.value("Resume")
                },
                if @bridge.truth(@bridge.get(v_schedule, "enabled")) {
                  @bridge.value("paused")
                } else {
                  @bridge.value("running")
                },
                @bridge.value(() => {
                  @bridge.invoke(v_mutate, [
                    @bridge.object([
                      (
                        "action",
                        if @bridge.truth(@bridge.get(v_schedule, "enabled")) {
                          @bridge.value("pause")
                        } else {
                          @bridge.value("resume")
                        },
                      ),
                      ("id", @bridge.get(v_schedule, "id")),
                    ]),
                  ])
                }),
              ]),
              @bridge.list([
                @bridge.value("Remove"),
                @bridge.value("trash"),
                @bridge.value(() => {
                  @bridge.put(v_state, "remove", @bridge.get(v_schedule, "id"))
                  |> ignore
                  @bridge.invoke(v_draw.val, []) |> ignore
                  @bridge.missing
                }),
              ]),
            ]),
          ) {
          let group_13669 : @bridge.V = item_13658
          let v_label : @bridge.V = @bridge.get(group_13669, "0")
          let v_icon : @bridge.V = @bridge.get(group_13669, "1")
          let v_handler : @bridge.V = @bridge.get(group_13669, "2")
          let v_control : @bridge.V = @bridge.invoke(v_icon_button.val, [
            v_label, v_icon, v_handler,
          ])
          @bridge.put(
            v_control,
            "disabled",
            @bridge.alternative(@bridge.get(v_state, "busy"), () => {
              @bridge.and_then(v_pending, () => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value("Edit"),
                    @bridge.value("Run now"),
                    @bridge.value("Remove"),
                  ]),
                  "includes",
                  [v_label],
                )
              })
            }),
          )
          |> ignore
          @bridge.call(v_actions, "append", [v_control]) |> ignore
        }
        let v_native_row : @bridge.V = @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(
                  @bridge.get(v_host, "parentElement"),
                  "querySelectorAll",
                  [@bridge.value("[data-schedule-id]")],
                ),
              ]),
            ]),
          ),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_item, "dataset"), "scheduleId"),
                  @bridge.get(v_schedule, "id"),
                ),
              )
            }),
          ],
        )
        let v_native_open : @bridge.V = @bridge.method_if(
          v_native_row,
          "querySelector",
          [@bridge.value("button")],
        )
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_schedule, "session_id"), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_schedule, "last_status"),
                  @bridge.value("never-run"),
                ),
              )
            }),
          ) {
          @bridge.call(v_actions, "append", [
            @bridge.invoke(v_icon_button.val, [
              @bridge.value("Open conversation"),
              @bridge.value("chat"),
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.and_then(v_native_open, () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_native_open, "disabled")),
                      )
                    }),
                  ) {
                  @bridge.call(v_native_open, "click", []) |> ignore
                } else {
                  let v_url : @bridge.V = @bridge.construct(
                    @bridge.global("URL"),
                    [
                      @bridge.get(
                        @bridge.get(@bridge.global("globalThis"), "location"),
                        "href",
                      ),
                    ],
                  )
                  for
                    item_14758 in @bridge.entries(
                      @bridge.list(
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(
                              @bridge.get(v_url, "searchParams"),
                              "keys",
                              [],
                            ),
                          ]),
                        ]),
                      ),
                    ) {
                    let v_name : @bridge.V = item_14758
                    if @bridge.truth(
                        @bridge.alternative(
                          @bridge.call(v_name, "startsWith", [
                            @bridge.value("work_"),
                          ]),
                          () => {
                            @bridge.call(
                              @bridge.list([
                                @bridge.value("command"),
                                @bridge.value("book_root"),
                                @bridge.value("return_to"),
                                @bridge.value("path"),
                              ]),
                              "includes",
                              [v_name],
                            )
                          },
                        ),
                      ) {
                      @bridge.call(
                        @bridge.get(v_url, "searchParams"),
                        "delete",
                        [v_name],
                      )
                      |> ignore
                    }
                  }
                  @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
                    @bridge.value("activity"),
                    @bridge.value("code"),
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
                    @bridge.value("workspace"),
                    v_workspace_id.val,
                  ])
                  |> ignore
                  @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
                    @bridge.value("session"),
                    @bridge.get(v_schedule, "session_id"),
                  ])
                  |> ignore
                  @bridge.call(
                    @bridge.get(@bridge.global("globalThis"), "location"),
                    "assign",
                    [v_url],
                  )
                  |> ignore
                }
                @bridge.missing
              }),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_row, "append", [v_actions]) |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_state, "remove"),
                @bridge.get(v_schedule, "id"),
              ),
            ),
          ) {
          @bridge.call(v_row, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value(
                "Remove future runs? Your conversation and previous results remain available.",
              ),
            ]),
            @bridge.invoke(v_button.val, [
              @bridge.value("Remove schedule"),
              @bridge.value(() => {
                @bridge.invoke(v_mutate, [
                  @bridge.object([
                    ("action", @bridge.value("delete")),
                    ("id", @bridge.get(v_schedule, "id")),
                  ]),
                ])
              }),
            ]),
            @bridge.invoke(v_button.val, [
              @bridge.value("Keep schedule"),
              @bridge.value(() => {
                @bridge.put(v_state, "remove", @bridge.value("")) |> ignore
                @bridge.invoke(v_draw.val, []) |> ignore
                @bridge.missing
              }),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_host, "append", [v_row]) |> ignore
      }
      @bridge.call(
        @bridge.get(@bridge.get(v_host, "parentElement"), "classList"),
        "add",
        [@bridge.value("calendar-ready")],
      )
      |> ignore
      @bridge.missing
    })
    ({
      @bridge.invoke(v_load, []) |> ignore
      @bridge.missing
    })
    |> ignore
    @bridge.missing
  })
  v_enhance_calendars.val = @bridge.value(() => {
    for
      item_15693 in @bridge.entries(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-testid=\"mooncode-calendar-host\"]"),
        ]),
      ) {
      let v_host : @bridge.V = item_15693
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_mounted.val, "has", [v_host])),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.call(v_mounted.val, "get", [v_host]),
                    "workspaceId",
                  ),
                  @bridge.get(@bridge.get(v_host, "dataset"), "workspaceId"),
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_mount_calendar.val, [v_host]) |> ignore
      }
    }
    @bridge.missing
  })
  v_mounted.val = @bridge.construct(@bridge.global("WeakMap"), [])
  if @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.global("document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.global("MutationObserver"),
      [
        @bridge.value((v_records : @bridge.V) => {
          if @observers.transcript_only(v_records) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.call(v_records, "some", [
                @bridge.value((v_record : @bridge.V) => {
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_record, "type"),
                        @bridge.value("attributes"),
                      ),
                    ),
                    () => {
                      @bridge.call(
                        @bridge.list(
                          @bridge.spread([
                            @bridge.call(@bridge.global("Array"), "from", [
                              @bridge.get(v_record, "addedNodes"),
                            ]),
                          ]),
                        ),
                        "some",
                        [
                          @bridge.value((v_node : @bridge.V) => {
                            @bridge.and_then(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_node, "nodeType"),
                                  @bridge.value(1),
                                ),
                              ),
                              () => {
                                @bridge.alternative(
                                  @bridge.method_if(v_node, "matches", [
                                    @bridge.value(
                                      "[data-testid=\"mooncode-calendar-host\"]",
                                    ),
                                  ]),
                                  () => {
                                    @bridge.method_if(v_node, "querySelector", [
                                      @bridge.value(
                                        "[data-testid=\"mooncode-calendar-host\"]",
                                      ),
                                    ])
                                  },
                                )
                              },
                            )
                          }),
                        ],
                      )
                    },
                  )
                }),
              ]),
            ) {
            @bridge.invoke(v_enhance_calendars.val, []) |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    @bridge.call(v_observer, "observe", [
      @bridge.get(@bridge.global("document"), "documentElement"),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        ("attributeFilter", @bridge.list([@bridge.value("data-workspace-id")])),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_enhance_calendars.val, []) |> ignore
  }
  @bridge.object([
    ("localDateTime", v_local_date_time.val),
    ("zonedInputSeconds", v_zoned_input_seconds.val),
    ("scheduleOccurrences", v_schedule_occurrences.val),
    ("scheduleDraftPayload", v_schedule_draft_payload.val),
    ("enhanceCalendars", v_enhance_calendars.val),
  ])
}
