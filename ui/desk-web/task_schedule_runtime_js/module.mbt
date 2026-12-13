///|
/// ui/rabbita-desk/task-schedule-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_binding_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_schedule_views : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_schedule_bindings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bind_existing_schedule : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_schedule_payload : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_schedule_edit_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_schedule_summary : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_remember_task_schedules : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_task_schedules : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_linked_schedule_results : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_task_schedule : Ref[@bridge.V] = Ref(@bridge.missing)
  v_task_schedule_bindings.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_schedules : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.list([])
    })
    let mut v_cache : @bridge.V = @bridge.object([])
    match
      @bridge.attempt(() => {
        ({
          v_cache = @bridge.alternative(
            @bridge.call(@bridge.environment(bindings, "JSON"), "parse", [
              @bridge.alternative(
                @bridge.call(
                  @bridge.environment(bindings, "localStorage"),
                  "getItem",
                  [v_binding_key.val],
                ),
                () => @bridge.value("{}"),
              ),
            ]),
            () => @bridge.object([]),
          )
          v_cache
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    for item_445 in @bridge.entries(v_schedules) {
      let v_schedule : @bridge.V = item_445
      let v_link : @bridge.V = @bridge.get(v_schedule, "task_binding")
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(v_link, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_link, "workspaceId"),
                  @bridge.get(v_schedule, "book_id"),
                ),
              )
            }),
            () => {
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_link, "sessionId"))),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_link, "sessionId"),
                      @bridge.get(v_schedule, "session_id"),
                    ),
                  )
                },
              )
            },
          ),
        ) {
        @bridge.put(
          v_cache,
          @bridge.text(@bridge.get(v_schedule, "id")),
          v_link,
        )
        |> ignore
      } else if @bridge.truth(
          @bridge.and_then(
            @bridge.get(
              @bridge.get(v_cache, @bridge.text(@bridge.get(v_schedule, "id"))),
              "workspaceId",
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.get(
                      v_cache,
                      @bridge.text(@bridge.get(v_schedule, "id")),
                    ),
                    "workspaceId",
                  ),
                  @bridge.get(v_schedule, "book_id"),
                ),
              )
            },
          ),
        ) {
        @bridge.remove(v_cache, @bridge.text(@bridge.get(v_schedule, "id")))
        |> ignore
      }
    }
    return v_cache
  })
  v_bind_existing_schedule.val = @bridge.value((
    v_id : @bridge.V,
    v_binding : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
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
              @bridge.checked_call(
                @bridge.environment(bindings, "JSON"),
                "stringify",
                [
                  @bridge.object([
                    ("action", @bridge.value("bind")),
                    ("id", v_id),
                    ("task_binding", v_binding),
                  ]),
                ],
              ),
            ),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.environment(bindings, "Error"), [
            @bridge.value("Schedule link unavailable"),
          ]),
        )
      }
      let v_owner : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.checked_method_if(
                  @bridge.get(v_owner, "schedules"),
                  "find",
                  [
                    @bridge.value((v_s : @bridge.V) => {
                      @bridge.value(@bridge.equal(@bridge.get(v_s, "id"), v_id))
                    }),
                  ],
                ),
                "task_binding",
              ),
            ),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.environment(bindings, "Error"), [
            @bridge.value("Schedule link unavailable"),
          ]),
        )
      }
      @bridge.checked_invoke(v_remember_task_schedules.val, [
        @bridge.get(v_binding, "workspaceId"),
        @bridge.get(v_owner, "schedules"),
      ])
      |> ignore
      return v_owner
    })
  })
  v_task_schedule_payload.val = @bridge.value((
    v_draft : @bridge.V,
    v_origin : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_now : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.call(@bridge.environment(bindings, "Date"), "now", [])
    })
    let v_prompt : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_sources : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.get(bindings, "taskSources"), [
        @bridge.get(v_origin, "thread"),
      ]),
      "map",
      [@bridge.value((v_source : @bridge.V) => @bridge.get(v_source, "path"))],
    )
    let v_outputs : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(v_origin, "bundle"), "artifacts"),
      "map",
      [@bridge.value((v_file : @bridge.V) => @bridge.get(v_file, "path"))],
    )
    v_prompt.val = @bridge.call(
      @bridge.call(
        @bridge.list([
          @bridge.get(v_draft, "prompt"),
          if @bridge.truth(@bridge.get(v_sources, "length")) {
            @bridge.value(
              "Sources in this MoonBook:\n" +
              @bridge.text(
                @bridge.call(v_sources, "join", [@bridge.value("\n")]),
              ) +
              "",
            )
          } else {
            @bridge.value("")
          },
          if @bridge.truth(@bridge.get(v_outputs, "length")) {
            @bridge.value(
              "Update these outputs and keep their paths:\n" +
              @bridge.text(
                @bridge.call(v_outputs, "join", [@bridge.value("\n")]),
              ) +
              "",
            )
          } else {
            @bridge.value("")
          },
          @bridge.value("Summarize what changed when you finish."),
        ]),
        "filter",
        [@bridge.environment(bindings, "Boolean")],
      ),
      "join",
      [@bridge.value("\n\n")],
    )
    let v_task_binding : @bridge.V = @bridge.object([
      ("workspaceId", @bridge.get(v_origin, "workspaceId")),
      (
        "conversationId",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.get(@bridge.get(v_origin, "thread"), "id"),
            () => {
              @bridge.get(@bridge.get(v_origin, "bundle"), "conversation_id")
            },
          ),
          () => @bridge.value(""),
        ),
      ),
      ("title", @bridge.get(@bridge.get(v_origin, "bundle"), "title")),
      (
        "kind",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_origin, "bundle"), "conversation_kind"),
          () => @bridge.value(""),
        ),
      ),
      ("prompt", @bridge.get(v_draft, "prompt")),
      ("sourcePaths", v_sources),
      ("outputPaths", v_outputs),
    ])
    return {
      let object_2107 = @bridge.object([])
      @bridge.put(object_2107, "task_binding", v_task_binding) |> ignore
      @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
        object_2107,
        @bridge.invoke(@bridge.get(bindings, "scheduleDraftPayload"), [
          {
            let object_2147 = @bridge.object([])
            @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
              object_2147, v_draft,
            ])
            |> ignore
            @bridge.put(
              object_2147,
              "id",
              if @bridge.truth(@bridge.get(v_draft, "editing")) {
                @bridge.get(v_draft, "id")
              } else {
                @bridge.value("")
              },
            )
            |> ignore
            @bridge.put(object_2147, "prompt", v_prompt.val) |> ignore
            object_2147
          },
          @bridge.get(v_origin, "workspaceId"),
          v_now,
        ]),
      ])
      |> ignore
      @bridge.put(object_2107, "id", @bridge.get(v_draft, "id")) |> ignore
      object_2107
    }
  })
  v_task_schedule_edit_draft.val = @bridge.value((
    v_schedule : @bridge.V,
    v_binding : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_now : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.call(@bridge.environment(bindings, "Date"), "now", [])
    })
    let v_timezone : Ref[@bridge.V] = Ref(@bridge.missing)
    v_timezone.val = @bridge.alternative(
      @bridge.alternative(@bridge.get(v_schedule, "timezone"), () => {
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
    let v_original_prompt : @bridge.V = @bridge.call(
      @bridge.get(
        @bridge.call(
          @bridge.get(
            @bridge.call(
              @bridge.invoke(@bridge.environment(bindings, "String"), [
                @bridge.alternative(@bridge.get(v_schedule, "prompt"), () => {
                  @bridge.value("")
                }),
              ]),
              "split",
              [@bridge.value("\n\nSources in this MoonBook:")],
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "split",
          [@bridge.value("\n\nUpdate these outputs and keep their paths:")],
        ),
        @bridge.text(@bridge.value(0)),
      ),
      "replace",
      [
        @bridge.construct(@bridge.environment(bindings, "RegExp"), [
          @bridge.value("\\n\\nSummarize what changed when you finish\\.$"),
          @bridge.value(""),
        ]),
        @bridge.value(""),
      ],
    )
    return @bridge.object([
      ("id", @bridge.get(v_schedule, "id")),
      ("editing", @bridge.value(true)),
      (
        "title",
        @bridge.alternative(@bridge.get(v_schedule, "title"), () => {
          @bridge.get(v_binding, "title")
        }),
      ),
      (
        "prompt",
        @bridge.alternative(@bridge.get(v_binding, "prompt"), () =>
          v_original_prompt),
      ),
      ("model", @bridge.get(v_schedule, "model")),
      (
        "minutes",
        @bridge.value(
          @bridge.number(
            @bridge.invoke(@bridge.environment(bindings, "Number"), [
              @bridge.get(v_schedule, "interval_seconds"),
            ]),
          ) /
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
            @bridge.value("weekly")
          })
        },
      ),
      ("timezone", v_timezone.val),
      (
        "start",
        @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
          @bridge.call(@bridge.environment(bindings, "Math"), "max", [
            @bridge.invoke(@bridge.environment(bindings, "Number"), [
              @bridge.get(v_schedule, "next_due_at"),
            ]),
            @bridge.add(
              @bridge.value(
                @bridge.number(v_now) / @bridge.number(@bridge.value(1000)),
              ),
              @bridge.value(300),
            ),
          ]),
          v_timezone.val,
        ]),
      ),
    ])
  })
  v_task_schedule_summary.val = @bridge.value((
    v_workspace_id : @bridge.V,
    v_conversation_id : @bridge.V,
  ) => {
    let v_view : @bridge.V = @bridge.call(v_schedule_views.val, "get", [
      v_workspace_id,
    ])
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_view, "loaded"))),
      ) {
      return @bridge.null_value
    }
    let v_bindings : @bridge.V = @bridge.invoke(v_task_schedule_bindings.val, [
      @bridge.get(v_view, "schedules"),
    ])
    return @bridge.get(
      @bridge.call(@bridge.get(v_view, "schedules"), "filter", [
        @bridge.value((v_schedule : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  v_bindings,
                  @bridge.text(@bridge.get(v_schedule, "id")),
                ),
                "conversationId",
              ),
              v_conversation_id,
            ),
          )
        }),
      ]),
      "length",
    )
  })
  v_remember_task_schedules.val = @bridge.value((
    v_workspace_id : @bridge.V,
    v_schedules : @bridge.V,
  ) => {
    @bridge.call(v_schedule_views.val, "set", [
      v_workspace_id,
      @bridge.object([
        ("schedules", v_schedules),
        ("loaded", @bridge.value(true)),
        ("busy", @bridge.value(false)),
        ("error", @bridge.value("")),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  v_render_task_schedules.val = @bridge.value((
    v_origin : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_3528 : @bridge.V = arg_1
    let v_el : @bridge.V = @bridge.get(group_3528, "el")
    let v_on_edit : @bridge.V = @bridge.get(group_3528, "onEdit")
    let v_on_open_run : @bridge.V = @bridge.get(group_3528, "onOpenRun")
    let v_on_changed : @bridge.V = @bridge.get(group_3528, "onChanged")
    let v_on_choose_result : @bridge.V = @bridge.get(
      group_3528, "onChooseResult",
    )
    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
    let group_3592 : @bridge.V = v_origin
    let v_workspace_id : @bridge.V = @bridge.get(group_3592, "workspaceId")
    let v_conversation_id : @bridge.V = @bridge.get(
      group_3592, "conversationId",
    )
    let mut v_view : @bridge.V = @bridge.call(v_schedule_views.val, "get", [
      v_workspace_id,
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_view))) {
      ({
        v_view = @bridge.object([
          ("schedules", @bridge.list([])),
          ("loaded", @bridge.value(false)),
          ("busy", @bridge.value(false)),
          ("error", @bridge.value("")),
        ])
        v_view
      })
      |> ignore
      @bridge.call(v_schedule_views.val, "set", [v_workspace_id, v_view])
      |> ignore
    }
    let v_root : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("div"),
      @bridge.value("document-tool-content task-schedules"),
    ])
    let v_load : @bridge.V = @bridge.value(() => {
      @bridge.promise(() => {
        if @bridge.truth(@bridge.get(v_view, "busy")) {
          return @bridge.missing
        }
        @bridge.put(v_view, "busy", @bridge.value(true)) |> ignore
        @bridge.put(v_view, "error", @bridge.value("")) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
                @bridge.value("/api/mooncode/schedules"),
              ]),
            )
            let v_data : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.environment(bindings, "Array"),
                          "isArray",
                          [@bridge.get(v_data, "schedules")],
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Error"),
                    [@bridge.value("Start MoonTown to manage scheduled work.")],
                  ),
                ),
              )
            }
            @bridge.put(v_view, "schedules", @bridge.get(v_data, "schedules"))
            |> ignore
            @bridge.put(v_view, "loaded", @bridge.value(true)) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(v_view, "error", @bridge.get(v_error, "message"))
            |> ignore
          }
        }
        @bridge.put(v_view, "busy", @bridge.value(false)) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        @bridge.checked_invoke_if(v_on_changed, []) |> ignore
        @bridge.missing
      })
    })
    let v_mutate : @bridge.V = @bridge.value((
      v_schedule : @bridge.V,
      v_action : @bridge.V,
    ) => {
      @bridge.promise(() => {
        if @bridge.truth(@bridge.get(v_view, "busy")) {
          return @bridge.missing
        }
        @bridge.put(v_view, "busy", @bridge.value(true)) |> ignore
        @bridge.put(v_view, "error", @bridge.value("")) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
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
                    @bridge.checked_call(
                      @bridge.environment(bindings, "JSON"),
                      "stringify",
                      [
                        @bridge.object([
                          ("action", v_action),
                          ("id", @bridge.get(v_schedule, "id")),
                        ]),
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
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.environment(bindings, "Array"),
                          "isArray",
                          [@bridge.get(v_data, "schedules")],
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Error"),
                    [
                      @bridge.alternative(@bridge.get(v_data, "message"), () => {
                        @bridge.value(
                          "This schedule could not be changed. Try again.",
                        )
                      }),
                    ],
                  ),
                ),
              )
            }
            @bridge.put(v_view, "schedules", @bridge.get(v_data, "schedules"))
            |> ignore
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_action, @bridge.value("delete"))),
              ) {
              let v_bindings : @bridge.V = @bridge.checked_invoke(
                v_task_schedule_bindings.val,
                [],
              )
              @bridge.remove(
                v_bindings,
                @bridge.text(@bridge.get(v_schedule, "id")),
              )
              |> ignore
              match
                @bridge.attempt(() => {
                  @bridge.call(
                    @bridge.environment(bindings, "localStorage"),
                    "setItem",
                    [
                      v_binding_key.val,
                      @bridge.call(
                        @bridge.environment(bindings, "JSON"),
                        "stringify",
                        [v_bindings],
                      ),
                    ],
                  )
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return Some(result)
                Ok(None) => ()
                Err(_) => ()
              }
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(v_view, "error", @bridge.get(v_error, "message"))
            |> ignore
          }
        }
        @bridge.put(v_view, "busy", @bridge.value(false)) |> ignore
        @bridge.checked_invoke(v_draw.val, []) |> ignore
        @bridge.checked_invoke_if(v_on_changed, []) |> ignore
        @bridge.missing
      })
    })
    v_draw.val = @bridge.value(() => {
      let v_schedules : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.call(v_root, "replaceChildren", []) |> ignore
      let v_refresh : @bridge.V = @bridge.invoke(v_el, [
        @bridge.value("button"),
        @bridge.value("moon-icon-button"),
      ])
      @bridge.put(v_refresh, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_refresh, "onclick", v_load) |> ignore
      @bridge.put(v_refresh, "disabled", @bridge.get(v_view, "busy")) |> ignore
      @bridge.call(v_refresh, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Refresh"),
      ])
      |> ignore
      @bridge.put(v_refresh, "title", @bridge.value("Refresh")) |> ignore
      let v_glyph : @bridge.V = @bridge.invoke(v_el, [
        @bridge.value("span"),
        @bridge.value("moon-icon"),
      ])
      @bridge.put(
        @bridge.get(v_glyph, "dataset"),
        "icon",
        @bridge.value("refresh"),
      )
      |> ignore
      @bridge.call(v_glyph, "setAttribute", [
        @bridge.value("aria-hidden"),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.call(v_refresh, "append", [v_glyph]) |> ignore
      let v_toolbar : @bridge.V = @bridge.invoke(v_el, [
        @bridge.value("div"),
        @bridge.value("task-schedule-actions"),
      ])
      @bridge.call(v_toolbar, "append", [v_refresh]) |> ignore
      @bridge.call(v_root, "append", [v_toolbar]) |> ignore
      let v_status : @bridge.V = @bridge.invoke(v_el, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.alternative(@bridge.get(v_view, "error"), () => {
          if @bridge.truth(@bridge.get(v_view, "busy")) {
            @bridge.value("Updating schedules…")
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
      let v_bindings : @bridge.V = @bridge.invoke(
        v_task_schedule_bindings.val,
        [@bridge.get(v_view, "schedules")],
      )
      v_schedules.val = @bridge.call(
        @bridge.get(v_view, "schedules"),
        "filter",
        [
          @bridge.value((v_schedule : @bridge.V) => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_schedule, "book_id"),
                    v_workspace_id,
                  ),
                ),
                () => {
                  @bridge.get(
                    v_bindings,
                    @bridge.text(@bridge.get(v_schedule, "id")),
                  )
                },
              ),
              () => {
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_conversation_id)),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            v_bindings,
                            @bridge.text(@bridge.get(v_schedule, "id")),
                          ),
                          "conversationId",
                        ),
                        v_conversation_id,
                      ),
                    )
                  },
                )
              },
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_view, "loaded"), () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_schedules.val, "length")),
            )
          }),
        ) {
        @bridge.call(v_root, "append", [
          @bridge.invoke(v_el, [
            @bridge.value("p"),
            @bridge.value("document-tool-empty"),
            @bridge.value("No scheduled work"),
          ]),
        ])
        |> ignore
        if @bridge.truth(v_on_choose_result) {
          let v_choose : @bridge.V = @bridge.invoke(v_el, [
            @bridge.value("button"),
            @bridge.value("secondary-button"),
            @bridge.value("View results"),
          ])
          @bridge.put(v_choose, "type", @bridge.value("button")) |> ignore
          @bridge.put(v_choose, "onclick", v_on_choose_result) |> ignore
          @bridge.call(v_root, "append", [v_choose]) |> ignore
        }
      }
      for item_6381 in @bridge.entries(v_schedules.val) {
        let v_schedule : @bridge.V = item_6381
        let v_row : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("article"),
          @bridge.value("task-schedule-row"),
        ])
        @bridge.call(v_row, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_el, [
              @bridge.value("strong"),
              @bridge.value(""),
              @bridge.alternative(@bridge.get(v_schedule, "title"), () => {
                @bridge.get(
                  @bridge.get(
                    v_bindings,
                    @bridge.text(@bridge.get(v_schedule, "id")),
                  ),
                  "title",
                )
              }),
            ]),
          ]),
          @bridge.invoke(v_el, [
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
              " · " +
              @bridge.text(
                @bridge.call(
                  @bridge.construct(@bridge.environment(bindings, "Date"), [
                    @bridge.value(
                      @bridge.number(
                        @bridge.invoke(
                          @bridge.environment(bindings, "Number"),
                          [@bridge.get(v_schedule, "next_due_at")],
                        ),
                      ) *
                      @bridge.number(@bridge.value(1000)),
                    ),
                  ]),
                  "toLocaleString",
                  [@bridge.invoke(@bridge.get(bindings, "uiLocale"), [])],
                ),
              ) +
              "",
            ),
          ]),
        ])
        |> ignore
        let v_actions : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("div"),
          @bridge.value("task-schedule-actions"),
        ])
        for
          item_6776 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("edit"),
                @bridge.value("Edit schedule"),
                @bridge.value(() => {
                  @bridge.invoke(v_on_edit, [
                    v_schedule,
                    @bridge.get(
                      v_bindings,
                      @bridge.text(@bridge.get(v_schedule, "id")),
                    ),
                  ])
                }),
              ]),
              @bridge.list([
                if @bridge.truth(@bridge.get(v_schedule, "enabled")) {
                  @bridge.value("paused")
                } else {
                  @bridge.value("play")
                },
                if @bridge.truth(@bridge.get(v_schedule, "enabled")) {
                  @bridge.value("Pause schedule")
                } else {
                  @bridge.value("Resume schedule")
                },
                @bridge.value(() => {
                  @bridge.invoke(v_mutate, [
                    v_schedule,
                    if @bridge.truth(@bridge.get(v_schedule, "enabled")) {
                      @bridge.value("pause")
                    } else {
                      @bridge.value("resume")
                    },
                  ])
                }),
              ]),
              @bridge.list([
                @bridge.value("refresh"),
                if @bridge.truth(@bridge.get(v_schedule, "enabled")) {
                  @bridge.value("Run now")
                } else {
                  @bridge.value("Resume and run now")
                },
                @bridge.value(() => {
                  @bridge.invoke(v_mutate, [
                    v_schedule,
                    @bridge.value("run-now"),
                  ])
                }),
              ]),
              @bridge.list([
                @bridge.value("trash"),
                @bridge.value("Remove schedule"),
                @bridge.value(() => {
                  @bridge.invoke(v_mutate, [v_schedule, @bridge.value("delete")])
                }),
              ]),
            ]),
          ) {
          let group_6787 : @bridge.V = item_6776
          let v_icon : @bridge.V = @bridge.get(group_6787, "0")
          let v_label : @bridge.V = @bridge.get(group_6787, "1")
          let v_callback : @bridge.V = @bridge.get(group_6787, "2")
          let v_button : @bridge.V = @bridge.invoke(v_el, [
            @bridge.value("button"),
            @bridge.value("moon-icon-button"),
          ])
          @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
          @bridge.put(v_button, "title", v_label) |> ignore
          @bridge.call(v_button, "setAttribute", [
            @bridge.value("aria-label"),
            v_label,
          ])
          |> ignore
          @bridge.put(
            v_button,
            "disabled",
            @bridge.alternative(@bridge.get(v_view, "busy"), () => {
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_icon, @bridge.value("refresh"))),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(v_schedule, "pending_command_id"),
                        ),
                      ),
                    ),
                  )
                },
              )
            }),
          )
          |> ignore
          let v_glyph : @bridge.V = @bridge.invoke(v_el, [
            @bridge.value("span"),
            @bridge.value("moon-icon"),
          ])
          @bridge.put(@bridge.get(v_glyph, "dataset"), "icon", v_icon) |> ignore
          @bridge.call(v_glyph, "setAttribute", [
            @bridge.value("aria-hidden"),
            @bridge.value("true"),
          ])
          |> ignore
          @bridge.call(v_button, "append", [v_glyph]) |> ignore
          @bridge.put(v_button, "onclick", v_callback) |> ignore
          @bridge.call(v_actions, "append", [v_button]) |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(@bridge.get(v_schedule, "last_command_id"), () => {
                @bridge.get(v_schedule, "session_id")
              }),
              () => v_on_open_run,
            ),
          ) {
          let v_run : @bridge.V = @bridge.invoke(v_el, [
            @bridge.value("button"),
            @bridge.value("secondary-button"),
            @bridge.value("Open last run"),
          ])
          @bridge.put(v_run, "type", @bridge.value("button")) |> ignore
          @bridge.put(
            v_run,
            "onclick",
            @bridge.value(() => {
              @bridge.invoke(v_on_open_run, [
                @bridge.get(v_schedule, "session_id"),
              ])
            }),
          )
          |> ignore
          @bridge.call(v_actions, "append", [v_run]) |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                !@bridge.truth(@bridge.get(v_schedule, "task_binding")),
              ),
              () => {
                @bridge.get(
                  @bridge.get(
                    v_bindings,
                    @bridge.text(@bridge.get(v_schedule, "id")),
                  ),
                  "conversationId",
                )
              },
            ),
          ) {
          let v_link : @bridge.V = @bridge.invoke(v_el, [
            @bridge.value("button"),
            @bridge.value("secondary-button"),
            @bridge.value("Sync task link"),
          ])
          @bridge.put(v_link, "type", @bridge.value("button")) |> ignore
          @bridge.put(
            v_link,
            "onclick",
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.put(v_link, "disabled", @bridge.value(true)) |> ignore
                match
                  @bridge.attempt_async(() => {
                    @bridge.put(
                      v_view,
                      "schedules",
                      @bridge.get(
                        @bridge.resolve(
                          @bridge.checked_invoke(v_bind_existing_schedule.val, [
                            @bridge.get(v_schedule, "id"),
                            @bridge.get(
                              v_bindings,
                              @bridge.text(@bridge.get(v_schedule, "id")),
                            ),
                          ]),
                        ),
                        "schedules",
                      ),
                    )
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(_) =>
                    @bridge.put(
                      v_view,
                      "error",
                      @bridge.value("Schedule link unavailable"),
                    )
                    |> ignore
                }
                @bridge.checked_invoke(v_draw.val, []) |> ignore
                @bridge.checked_invoke_if(v_on_changed, []) |> ignore
                @bridge.missing
              })
            }),
          )
          |> ignore
          @bridge.call(v_actions, "append", [v_link]) |> ignore
        }
        @bridge.call(v_row, "append", [v_actions]) |> ignore
        @bridge.call(v_root, "append", [v_row]) |> ignore
      }
      @bridge.missing
    })
    @bridge.invoke(v_draw.val, []) |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(!@bridge.truth(@bridge.get(v_view, "loaded"))),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_view, "busy"))),
          ),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_view, "error"))),
        ),
      ) {
      ({
        @bridge.invoke(v_load, []) |> ignore
        @bridge.missing
      })
      |> ignore
    }
    return v_root
  })
  v_linked_schedule_results.val = @bridge.value((
    v_schedules : @bridge.V,
    v_bindings : @bridge.V,
    v_workspace_id : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_conversation_id : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value("")
    })
    return @bridge.call(v_schedules, "flatMap", [
      @bridge.value((v_schedule : @bridge.V) => {
        let v_binding : @bridge.V = @bridge.alternative(
          @bridge.get(v_schedule, "task_binding"),
          () => {
            @bridge.get(v_bindings, @bridge.text(@bridge.get(v_schedule, "id")))
          },
        )
        if @bridge.truth(
            @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
              @bridge.get(v_schedule, "task_receipts"),
            ]),
          ) {
          return @bridge.call(
            @bridge.get(v_schedule, "task_receipts"),
            "filter",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "workspace_id"),
                      v_workspace_id,
                    ),
                  ),
                  () => {
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_conversation_id)),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_item, "conversation_id"),
                            v_conversation_id,
                          ),
                        )
                      },
                    )
                  },
                )
              }),
            ],
          )
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_binding)),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_binding, "workspaceId"),
                            v_workspace_id,
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_schedule, "book_id"),
                          v_workspace_id,
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.and_then(v_conversation_id, () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_binding, "conversationId"),
                          v_conversation_id,
                        ),
                      )
                    })
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(@bridge.environment(bindings, "Number"), [
                        @bridge.get(v_schedule, "last_finished_at"),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("failed"),
                        @bridge.value("cancelled"),
                        @bridge.value("done"),
                      ]),
                      "includes",
                      [@bridge.get(v_schedule, "last_status")],
                    ),
                  ),
                )
              },
            ),
          ) {
          return @bridge.list([])
        }
        return @bridge.list([
          @bridge.object([
            (
              "contract",
              @bridge.value("moondesk.document_automation_result.v1"),
            ),
            ("kind", @bridge.value("background_result")),
            (
              "id",
              @bridge.value(
                "scheduled-" +
                @bridge.text(@bridge.get(v_schedule, "id")) +
                "-" +
                @bridge.text(@bridge.get(v_schedule, "last_command_id")) +
                "-" +
                @bridge.text(@bridge.get(v_schedule, "last_finished_at")) +
                "",
              ),
            ),
            ("goal_id", @bridge.get(v_schedule, "id")),
            ("run_id", @bridge.get(v_schedule, "last_command_id")),
            ("conversation_id", @bridge.get(v_binding, "conversationId")),
            ("code_session_id", @bridge.get(v_schedule, "session_id")),
            (
              "conversation_kind",
              @bridge.alternative(@bridge.get(v_binding, "kind"), () => {
                @bridge.value("")
              }),
            ),
            ("decision", @bridge.get(v_schedule, "last_status")),
            ("title", @bridge.get(v_binding, "title")),
            ("summary", @bridge.get(v_binding, "title")),
            (
              "source_paths",
              @bridge.alternative(@bridge.get(v_binding, "sourcePaths"), () => {
                @bridge.list([])
              }),
            ),
            (
              "path",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_schedule, "last_status"),
                      @bridge.value("done"),
                    ),
                  ),
                ) {
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(v_binding, "outputPaths"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  () => @bridge.value(""),
                )
              } else {
                @bridge.value("")
              },
            ),
            (
              "document_path",
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(v_binding, "outputPaths"),
                  @bridge.text(@bridge.value(0)),
                ),
                () => @bridge.value(""),
              ),
            ),
            (
              "output_paths",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_schedule, "last_status"),
                      @bridge.value("done"),
                    ),
                  ),
                ) {
                @bridge.alternative(@bridge.get(v_binding, "outputPaths"), () => {
                  @bridge.list([])
                })
              } else {
                @bridge.list([])
              },
            ),
            (
              "warning",
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_schedule, "last_status"),
                  @bridge.value("failed"),
                ),
              ),
            ),
            (
              "created_at",
              @bridge.call(
                @bridge.construct(@bridge.environment(bindings, "Date"), [
                  @bridge.value(
                    @bridge.number(
                      @bridge.invoke(@bridge.environment(bindings, "Number"), [
                        @bridge.get(v_schedule, "last_finished_at"),
                      ]),
                    ) *
                    @bridge.number(@bridge.value(1000)),
                  ),
                ]),
                "toISOString",
                [],
              ),
            ),
          ]),
        ])
      }),
    ])
  })
  v_render_task_schedule.val = @bridge.value((
    v_origin : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_10141 : @bridge.V = arg_1
    let v_el : @bridge.V = @bridge.get(group_10141, "el")
    let v_on_close : @bridge.V = @bridge.get(group_10141, "onClose")
    let v_on_saved : @bridge.V = @bridge.get(group_10141, "onSaved")
    let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_repeat : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_model : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_zone : @bridge.V = @bridge.alternative(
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
      ),
      () => @bridge.value("UTC"),
    )
    v_draft.val = @bridge.put(
      v_origin,
      "draft",
      @bridge.alternative(@bridge.get(v_origin, "draft"), () => {
        @bridge.object([
          (
            "id",
            @bridge.value(
              "task-" +
              @bridge.text(
                @bridge.call(
                  @bridge.environment(bindings, "crypto"),
                  "randomUUID",
                  [],
                ),
              ) +
              "",
            ),
          ),
          ("title", @bridge.get(@bridge.get(v_origin, "bundle"), "title")),
          (
            "prompt",
            @bridge.alternative(
              @bridge.alternative(
                @bridge.get(
                  @bridge.method_if(
                    @bridge.get(@bridge.get(v_origin, "thread"), "chat"),
                    "find",
                    [
                      @bridge.value((v_entry : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_entry, "role"),
                            @bridge.value("user"),
                          ),
                        )
                      }),
                    ],
                  ),
                  "content",
                ),
                () => @bridge.get(@bridge.get(v_origin, "bundle"), "summary"),
              ),
              () => {
                @bridge.value(
                  "Refresh " +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_origin, "bundle"), "title"),
                  ) +
                  "",
                )
              },
            ),
          ),
          (
            "model",
            @bridge.alternative(@bridge.get(v_origin, "model"), () => {
              @bridge.value("")
            }),
          ),
          ("repeat", @bridge.value("weekly")),
          ("minutes", @bridge.value(10080)),
          ("timezone", v_zone),
          (
            "start",
            @bridge.invoke(@bridge.get(bindings, "localDateTime"), [
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
                  ) /
                  @bridge.number(@bridge.value(1000)),
                ),
                @bridge.value(86400),
              ),
              v_zone,
            ]),
          ),
        ])
      }),
    )
    let v_root : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("div"),
      @bridge.value("document-tool-content task-schedule"),
    ])
    if @bridge.truth(@bridge.get(v_origin, "saved")) {
      @bridge.call(v_root, "append", [
        @bridge.invoke(v_el, [
          @bridge.value("h3"),
          @bridge.value(""),
          @bridge.value("Task scheduled"),
        ]),
        @bridge.invoke(v_el, [
          @bridge.value("p"),
          @bridge.value("status-line"),
          if @bridge.truth(@bridge.get(v_origin, "linkError")) {
            @bridge.value(
              "Schedule created. Link this task again to sync other clients.",
            )
          } else {
            @bridge.value("New results will appear in this task.")
          },
        ]),
      ])
      |> ignore
      let v_done : @bridge.V = @bridge.invoke(v_el, [
        @bridge.value("button"),
        @bridge.value("primary-button"),
        @bridge.value("Done"),
      ])
      @bridge.put(v_done, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_done, "onclick", v_on_close) |> ignore
      @bridge.call(v_root, "append", [v_done]) |> ignore
      return v_root
    }
    let v_form : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("form"),
      @bridge.value("task-start-form"),
    ])
    let v_back : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("button"),
      @bridge.value("secondary-button"),
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_origin, "returnTab"),
              @bridge.value("schedules"),
            ),
          ),
        ) {
        @bridge.value("← Schedules")
      } else {
        @bridge.value("← Results")
      },
    ])
    @bridge.put(v_back, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_back, "onclick", v_on_close) |> ignore
    @bridge.call(v_root, "append", [
      v_back,
      @bridge.invoke(v_el, [
        @bridge.value("h3"),
        @bridge.value(""),
        if @bridge.truth(@bridge.get(v_draft.val, "editing")) {
          @bridge.value("Edit schedule")
        } else {
          @bridge.value("Schedule this task")
        },
      ]),
      @bridge.invoke(@bridge.get(bindings, "userContent"), [
        @bridge.invoke(v_el, [
          @bridge.value("p"),
          @bridge.value("status-line"),
          @bridge.get(@bridge.get(v_origin, "bundle"), "title"),
        ]),
      ]),
    ])
    |> ignore
    for
      item_11407 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("title"),
            @bridge.value("Name"),
            @bridge.value("text"),
          ]),
          @bridge.list([
            @bridge.value("prompt"),
            @bridge.value("Task"),
            @bridge.value("textarea"),
          ]),
          @bridge.list([
            @bridge.value("start"),
            @bridge.value("First run"),
            @bridge.value("datetime-local"),
          ]),
        ]),
      ) {
      let group_11418 : @bridge.V = item_11407
      let v_key : @bridge.V = @bridge.get(group_11418, "0")
      let v_label : @bridge.V = @bridge.get(group_11418, "1")
      let v_type : @bridge.V = @bridge.get(group_11418, "2")
      let v_field : @bridge.V = @bridge.invoke(v_el, [
        @bridge.value("label"),
        @bridge.value(""),
        v_label,
      ])
      let v_input : @bridge.V = @bridge.invoke(v_el, [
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
      } else {
        @bridge.put(v_input, "rows", @bridge.value(3)) |> ignore
      }
      @bridge.put(
        v_input,
        "value",
        @bridge.get(v_draft.val, @bridge.text(v_key)),
      )
      |> ignore
      @bridge.put(v_input, "required", @bridge.value(true)) |> ignore
      @bridge.put(
        v_input,
        "oninput",
        @bridge.value(() => {
          @bridge.put(
            v_draft.val,
            @bridge.text(v_key),
            @bridge.get(v_input, "value"),
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(v_field, "append", [v_input]) |> ignore
      @bridge.call(v_form, "append", [v_field]) |> ignore
    }
    v_repeat.val = @bridge.invoke(v_el, [
      @bridge.value("label"),
      @bridge.value(""),
      @bridge.value("Repeat"),
    ])
    let v_select : @bridge.V = @bridge.invoke(v_el, [@bridge.value("select")])
    for
      item_11951 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value("daily"), @bridge.value("Daily")]),
          @bridge.list([@bridge.value("weekdays"), @bridge.value("Weekdays")]),
          @bridge.list([@bridge.value("weekly"), @bridge.value("Weekly")]),
          @bridge.list([@bridge.value("once"), @bridge.value("Once")]),
        ]),
      ) {
      let group_11962 : @bridge.V = item_11951
      let v_value : @bridge.V = @bridge.get(group_11962, "0")
      let v_label : @bridge.V = @bridge.get(group_11962, "1")
      let v_option : @bridge.V = @bridge.invoke(v_el, [
        @bridge.value("option"),
        @bridge.value(""),
        v_label,
      ])
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.call(v_select, "append", [v_option]) |> ignore
    }
    @bridge.put(v_select, "value", @bridge.get(v_draft.val, "repeat")) |> ignore
    @bridge.put(
      v_select,
      "onchange",
      @bridge.value(() => {
        @bridge.put(v_draft.val, "repeat", @bridge.get(v_select, "value"))
        |> ignore
        @bridge.put(
          v_draft.val,
          "minutes",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_select, "value"),
                  @bridge.value("weekly"),
                ),
              ),
            ) {
            @bridge.value(10080)
          } else {
            @bridge.value(1440)
          },
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(v_repeat.val, "append", [v_select]) |> ignore
    @bridge.call(v_form, "append", [v_repeat.val]) |> ignore
    v_model.val = @bridge.invoke(v_el, [
      @bridge.value("label"),
      @bridge.value(""),
      @bridge.value("Model"),
    ])
    let v_models : @bridge.V = @bridge.invoke(v_el, [@bridge.value("input")])
    @bridge.put(v_models, "type", @bridge.value("text")) |> ignore
    @bridge.put(v_models, "required", @bridge.value(true)) |> ignore
    @bridge.call(v_models, "setAttribute", [
      @bridge.value("list"),
      @bridge.value("task-schedule-models"),
    ])
    |> ignore
    @bridge.put(v_models, "placeholder", @bridge.value("provider/model"))
    |> ignore
    let v_choices : @bridge.V = @bridge.invoke(v_el, [@bridge.value("datalist")])
    @bridge.put(v_choices, "id", @bridge.value("task-schedule-models"))
    |> ignore
    let v_populate_models : @bridge.V = @bridge.value(() => {
      @bridge.call(v_choices, "replaceChildren", []) |> ignore
      for
        item_12697 in @bridge.entries(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                  @bridge.construct(@bridge.environment(bindings, "Set"), [
                    @bridge.list(
                      @bridge.spread([
                        @bridge.list([@bridge.get(v_draft.val, "model")]),
                        @bridge.call(
                          @bridge.environment(bindings, "Array"),
                          "from",
                          [
                            @bridge.alternative(
                              @bridge.get(v_origin, "models"),
                              () => @bridge.list([]),
                            ),
                          ],
                        ),
                      ]),
                    ),
                  ]),
                ]),
              ]),
            ),
            "filter",
            [@bridge.environment(bindings, "Boolean")],
          ),
        ) {
        let v_value : @bridge.V = item_12697
        let v_option : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("option"),
          @bridge.value(""),
          v_value,
        ])
        @bridge.put(v_option, "value", v_value) |> ignore
        @bridge.call(v_choices, "append", [v_option]) |> ignore
      }
      @bridge.put(v_models, "value", @bridge.get(v_draft.val, "model"))
      |> ignore
      @bridge.missing
    })
    @bridge.invoke(v_populate_models, []) |> ignore
    @bridge.put(
      v_models,
      "oninput",
      @bridge.value(() => {
        @bridge.put(v_draft.val, "model", @bridge.get(v_models, "value"))
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(v_model.val, "append", [v_models, v_choices]) |> ignore
    @bridge.call(v_form, "append", [v_model.val]) |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.get(v_origin, "modelsLoaded"))),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.alternative(@bridge.get(v_origin, "models"), () => {
                    @bridge.list([])
                  }),
                  "length",
                ),
              ),
            )
          },
        ),
      ) {
      @bridge.put(v_origin, "modelsLoaded", @bridge.value(true)) |> ignore
      @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.invoke(@bridge.environment(bindings, "fetch"), [
              @bridge.value("/api/moonclaw/models"),
            ]),
            "then",
            [
              @bridge.value((v_response : @bridge.V) => {
                if @bridge.truth(@bridge.get(v_response, "ok")) {
                  @bridge.call(v_response, "json", [])
                } else {
                  @bridge.object([])
                }
              }),
            ],
          ),
          "then",
          [
            @bridge.value((v_payload : @bridge.V) => {
              @bridge.put(
                v_origin,
                "models",
                @bridge.call(
                  @bridge.call(
                    @bridge.alternative(@bridge.get(v_payload, "models"), () => {
                      @bridge.list([])
                    }),
                    "map",
                    [
                      @bridge.value((v_model : @bridge.V) => {
                        @bridge.get(v_model, "name")
                      }),
                    ],
                  ),
                  "filter",
                  [@bridge.environment(bindings, "Boolean")],
                ),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_draft.val, "model")),
                  ),
                ) {
                @bridge.put(
                  v_draft.val,
                  "model",
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.get(v_payload, "default_model"),
                      () => {
                        @bridge.get(
                          @bridge.get(v_origin, "models"),
                          @bridge.text(@bridge.value(0)),
                        )
                      },
                    ),
                    () => @bridge.value(""),
                  ),
                )
                |> ignore
              }
              @bridge.invoke(v_populate_models, []) |> ignore
              @bridge.missing
            }),
          ],
        ),
        "catch",
        [
          @bridge.value(() => {
            @bridge.put(v_origin, "modelsLoaded", @bridge.value(false))
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
    }
    @bridge.call(v_form, "append", [
      @bridge.invoke(v_el, [
        @bridge.value("small"),
        @bridge.value(""),
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_draft.val, "timezone")) +
          " · Results return to this task",
        ),
      ]),
    ])
    |> ignore
    let v_status : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("p"),
      @bridge.value("status-line"),
    ])
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_submit : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("button"),
      @bridge.value("primary-button"),
      if @bridge.truth(@bridge.get(v_draft.val, "editing")) {
        @bridge.value("Save schedule")
      } else {
        @bridge.value("Create schedule")
      },
    ])
    @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
    @bridge.call(v_form, "append", [v_status, v_submit]) |> ignore
    @bridge.call(v_root, "append", [v_form]) |> ignore
    @bridge.put(
      v_form,
      "onsubmit",
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          @bridge.put(v_submit, "disabled", @bridge.value(true)) |> ignore
          @bridge.put(
            v_status,
            "textContent",
            @bridge.value("Saving schedule…"),
          )
          |> ignore
          match
            @bridge.attempt_async(() => {
              let v_payload : @bridge.V = @bridge.checked_invoke(
                v_task_schedule_payload.val,
                [v_draft.val, v_origin],
              )
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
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
                      @bridge.checked_call(
                        @bridge.environment(bindings, "JSON"),
                        "stringify",
                        [v_payload],
                      ),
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
                            @bridge.environment(bindings, "Array"),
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
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Error"),
                      [
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_response, "status"),
                                @bridge.value(503),
                              ),
                            ),
                          ) {
                          @bridge.value(
                            "Start MoonTown to schedule this task. Your draft is kept.",
                          )
                        } else {
                          @bridge.alternative(
                            @bridge.get(v_result, "message"),
                            () => {
                              @bridge.value(
                                "This schedule could not be saved. Try again.",
                              )
                            },
                          )
                        },
                      ],
                    ),
                  ),
                )
              }
              let v_bindings : @bridge.V = @bridge.checked_invoke(
                v_task_schedule_bindings.val,
                [],
              )
              @bridge.put(
                v_bindings,
                @bridge.text(@bridge.get(v_payload, "id")),
                @bridge.get(v_payload, "task_binding"),
              )
              |> ignore
              @bridge.put(
                v_origin,
                "linkError",
                @bridge.get(v_result, "binding_error"),
              )
              |> ignore
              match
                @bridge.attempt(() => {
                  @bridge.call(
                    @bridge.environment(bindings, "localStorage"),
                    "setItem",
                    [
                      v_binding_key.val,
                      @bridge.call(
                        @bridge.environment(bindings, "JSON"),
                        "stringify",
                        [v_bindings],
                      ),
                    ],
                  )
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return Some(result)
                Ok(None) => ()
                Err(_) => ()
              }
              @bridge.checked_call(v_schedule_views.val, "set", [
                @bridge.get(v_origin, "workspaceId"),
                @bridge.object([
                  ("schedules", @bridge.get(v_result, "schedules")),
                  ("loaded", @bridge.value(true)),
                  ("busy", @bridge.value(false)),
                  ("error", @bridge.value("")),
                ]),
              ])
              |> ignore
              @bridge.put(v_origin, "saved", @bridge.get(v_payload, "id"))
              |> ignore
              @bridge.put(
                v_status,
                "textContent",
                @bridge.value(
                  "Scheduled. New results will appear in this task.",
                ),
              )
              |> ignore
              @bridge.put(v_submit, "textContent", @bridge.value("Scheduled"))
              |> ignore
              @bridge.checked_invoke_if(v_on_saved, []) |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.put(
                v_status,
                "textContent",
                @bridge.get(v_error, "message"),
              )
              |> ignore
              @bridge.put(v_submit, "disabled", @bridge.value(false)) |> ignore
            }
          }
          @bridge.missing
        })
      }),
    )
    |> ignore
    return v_root
  })
  v_binding_key.val = @bridge.value("moondesk.task-schedules.v1")
  v_schedule_views.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  @bridge.object([
    ("taskScheduleBindings", v_task_schedule_bindings.val),
    ("bindExistingSchedule", v_bind_existing_schedule.val),
    ("taskSchedulePayload", v_task_schedule_payload.val),
    ("taskScheduleEditDraft", v_task_schedule_edit_draft.val),
    ("taskScheduleSummary", v_task_schedule_summary.val),
    ("rememberTaskSchedules", v_remember_task_schedules.val),
    ("renderTaskSchedules", v_render_task_schedules.val),
    ("linkedScheduleResults", v_linked_schedule_results.val),
    ("renderTaskSchedule", v_render_task_schedule.val),
  ])
}
