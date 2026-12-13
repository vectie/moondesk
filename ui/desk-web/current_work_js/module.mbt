///|
/// ui/rabbita-desk/current-work.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_work_visit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current_work : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_current_work : Ref[@bridge.V] = Ref(@bridge.missing)
  v_work_visit.val = @bridge.value((
    v_state : @bridge.V,
    v_visits : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_now : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.call(@bridge.global("Date"), "now", [])
    })
    let v_file : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state, "workspace_mode"),
            @bridge.value("Wiki"),
          ),
        ),
      ) {
      @bridge.get(v_state, "opened_document")
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state, "workspace_mode"),
            @bridge.value("Code"),
          ),
        ),
      ) {
      @bridge.get(v_state, "opened_source")
    } else {
      @bridge.value("")
    }
    let v_task : @bridge.V = @bridge.and_then(
      @bridge.value(
        @bridge.equal(
          @bridge.get(v_state, "workspace_mode"),
          @bridge.value("Code"),
        ),
      ),
      () => {
        @bridge.method_if(@bridge.get(v_state, "code_tasks"), "find", [
          @bridge.value((v_t : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_t, "id"),
                @bridge.get(v_state, "code_session_id"),
              ),
            )
          }),
        ])
      },
    )
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_task)), () => {
          @bridge.value(!@bridge.truth(v_file))
        }),
      ) {
      return v_visits
    }
    let v_key : @bridge.V = if @bridge.truth(v_task) {
      @bridge.add(@bridge.value("code:"), @bridge.get(v_task, "id"))
    } else {
      @bridge.add(@bridge.value("file:"), v_file)
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(v_visits, @bridge.text(@bridge.value(0))),
                "key",
              ),
              v_key,
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(v_visits, @bridge.text(@bridge.value(0))),
                  "title",
                ),
                @bridge.get(v_task, "title"),
              ),
            )
          },
        ),
      ) {
      return v_visits
    }
    return @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.list([
            @bridge.object([
              ("key", v_key),
              (
                "file",
                if @bridge.truth(v_task) {
                  @bridge.value("")
                } else {
                  v_file
                },
              ),
              ("task", @bridge.get(v_task, "id")),
              ("title", @bridge.get(v_task, "title")),
              ("date", v_now),
            ]),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_visits, "filter", [
              @bridge.value((v_v : @bridge.V) => {
                @bridge.value(!@bridge.equal(@bridge.get(v_v, "key"), v_key))
              }),
            ]),
          ]),
        ]),
      ),
      "slice",
      [@bridge.value(0), @bridge.value(24)],
    )
  })
  v_current_work.val = @bridge.value((
    v_state : @bridge.V,
    v_threads : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_receipts : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.list([]))
    let v_schedules : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.list([])
    })
    let v_rows : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_covered : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.alternative(@bridge.get(v_state, "recent_directories"), () => {
        @bridge.list([])
      }),
    ])
    let v_time : @bridge.V = @bridge.value((v_item : @bridge.V) => {
      @bridge.invoke(@bridge.get(bindings, "resultTimestamp"), [
        @bridge.alternative(
          @bridge.alternative(
            @bridge.get(@bridge.get(v_item, "position"), "updated_at"),
            () => @bridge.get(v_item, "updated_at"),
          ),
          () => @bridge.get(v_item, "created_at"),
        ),
      ])
    })
    let v_remember : @bridge.V = @bridge.value((v_item : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_rows, "has", [@bridge.get(v_item, "key")]),
            ),
          ),
        ) {
        @bridge.call(v_rows, "set", [@bridge.get(v_item, "key"), v_item])
        |> ignore
      }
      @bridge.missing
    })
    let v_bundles : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "resultBundles"),
      [v_state, v_threads, v_receipts, v_schedules],
    )
    let v_pending : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.invoke(@bridge.get(bindings, "pendingResults"), [v_bundles]),
    ])
    let v_task_key : @bridge.V = @bridge.value((v_item : @bridge.V) => {
      @bridge.add(
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "conversation_kind"),
                @bridge.value("code"),
              ),
            ),
          ) {
          @bridge.value("code:")
        } else {
          @bridge.value("thread:")
        },
        @bridge.get(v_item, "conversation_id"),
      )
    })
    for item_1385 in @bridge.entries(v_bundles) {
      let v_item : @bridge.V = item_1385
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_pending, "has", [v_item])),
          ),
        ) {
        continue
      }
      let v_key : @bridge.V = if @bridge.truth(
          @bridge.get(v_item, "conversation_id"),
        ) {
        @bridge.invoke(v_task_key, [v_item])
      } else {
        @bridge.get(v_item, "id")
      }
      @bridge.invoke(v_remember, [
        @bridge.object([
          ("key", v_key),
          ("kind", @bridge.value("result")),
          ("item", v_item),
          ("icon", @bridge.value("review")),
          ("title", @bridge.get(v_item, "title")),
          ("pending", @bridge.value(true)),
          ("date", @bridge.invoke(v_time, [v_item])),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_item, "artifacts"), "forEach", [
        @bridge.value((v_file : @bridge.V) => {
          @bridge.call(v_covered, "add", [@bridge.get(v_file, "path")])
        }),
      ])
      |> ignore
    }
    for item_1692 in @bridge.entries(v_threads) {
      let v_thread : @bridge.V = item_1692
      let v_path : @bridge.V = @bridge.alternative(
        @bridge.get(@bridge.get(v_thread, "position"), "document"),
        () => @bridge.get(v_thread, "document"),
      )
      if @bridge.truth(v_path) {
        @bridge.call(v_covered, "add", [v_path]) |> ignore
      }
      if @bridge.truth(@bridge.get(v_thread, "archived")) {
        continue
      }
      @bridge.invoke(v_remember, [
        @bridge.object([
          (
            "key",
            @bridge.add(@bridge.value("thread:"), @bridge.get(v_thread, "id")),
          ),
          ("kind", @bridge.value("thread")),
          ("icon", @bridge.value("chat")),
          ("item", v_thread),
          (
            "title",
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_thread, "title"), () => v_path),
              () => {
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.value("Document conversation"),
                ])
              },
            ),
          ),
          ("date", @bridge.invoke(v_time, [v_thread])),
        ]),
      ])
      |> ignore
    }
    for
      item_2031 in @bridge.entries(
        @bridge.alternative(@bridge.get(v_state, "visits"), () => {
          @bridge.list([])
        }),
      ) {
      let v_visit : @bridge.V = item_2031
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_visit, "file"), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_covered, "has", [@bridge.get(v_visit, "file")]),
              ),
            )
          }),
        ) {
        @bridge.invoke(v_remember, [
          {
            let object_2130 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_2130, v_visit,
            ])
            |> ignore
            @bridge.put(object_2130, "kind", @bridge.value("file")) |> ignore
            @bridge.put(object_2130, "icon", @bridge.value("files")) |> ignore
            @bridge.put(object_2130, "item", @bridge.get(v_visit, "file"))
            |> ignore
            @bridge.put(
              object_2130,
              "title",
              @bridge.call(
                @bridge.call(@bridge.get(v_visit, "file"), "split", [
                  @bridge.value("/"),
                ]),
                "pop",
                [],
              ),
            )
            |> ignore
            object_2130
          },
        ])
        |> ignore
      }
      if @bridge.truth(@bridge.get(v_visit, "task")) {
        let v_task : Ref[@bridge.V] = Ref(@bridge.missing)
        v_task.val = @bridge.method_if(
          @bridge.get(v_state, "code_tasks"),
          "find",
          [
            @bridge.value((v_t : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_t, "id"),
                  @bridge.get(v_visit, "task"),
                ),
              )
            }),
          ],
        )
        if @bridge.truth(
            @bridge.alternative(v_task.val, () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_state, "code_listed")))
            }),
          ) {
          @bridge.invoke(v_remember, [
            {
              let object_2364 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_2364, v_visit,
              ])
              |> ignore
              @bridge.put(object_2364, "kind", @bridge.value("code")) |> ignore
              @bridge.put(object_2364, "icon", @bridge.value("code")) |> ignore
              @bridge.put(
                object_2364,
                "item",
                @bridge.alternative(v_task.val, () => {
                  @bridge.object([("id", @bridge.get(v_visit, "task"))])
                }),
              )
              |> ignore
              @bridge.put(
                object_2364,
                "title",
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_task.val, "title"), () => {
                    @bridge.get(v_visit, "title")
                  }),
                  () => {
                    @bridge.invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value("Coding task"),
                    ])
                  },
                ),
              )
              |> ignore
              object_2364
            },
          ])
          |> ignore
        }
      }
    }
    for
      item_2510 in @bridge.entries(
        @bridge.alternative(@bridge.get(v_state, "code_tasks"), () => {
          @bridge.list([])
        }),
      ) {
      let v_task : @bridge.V = item_2510
      @bridge.invoke(v_remember, [
        @bridge.object([
          (
            "key",
            @bridge.add(@bridge.value("code:"), @bridge.get(v_task, "id")),
          ),
          ("kind", @bridge.value("code")),
          ("icon", @bridge.value("code")),
          ("item", v_task),
          (
            "title",
            @bridge.alternative(@bridge.get(v_task, "title"), () => {
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value("Coding task"),
              ])
            }),
          ),
          ("date", @bridge.invoke(v_time, [v_task])),
        ]),
      ])
      |> ignore
    }
    for
      item_2694 in @bridge.entries(
        @bridge.alternative(@bridge.get(v_state, "saved_work"), () => {
          @bridge.list([])
        }),
      ) {
      let v_entry : @bridge.V = item_2694
      @bridge.invoke(v_remember, [
        @bridge.object([
          (
            "key",
            @bridge.add(@bridge.value("saved:"), @bridge.get(v_entry, "query")),
          ),
          ("kind", @bridge.value("saved")),
          ("icon", @bridge.value("history")),
          ("item", v_entry),
          ("title", @bridge.get(v_entry, "title")),
          ("date", @bridge.value(0)),
        ]),
      ])
      |> ignore
    }
    for
      item_2856 in @bridge.entries(
        @bridge.alternative(@bridge.get(v_state, "recent_paths"), () => {
          @bridge.list([])
        }),
      ) {
      let v_path : @bridge.V = item_2856
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_covered, "has", [v_path])),
          ),
        ) {
        @bridge.invoke(v_remember, [
          @bridge.object([
            ("key", @bridge.add(@bridge.value("file:"), v_path)),
            ("kind", @bridge.value("file")),
            ("icon", @bridge.value("files")),
            ("item", v_path),
            (
              "title",
              @bridge.call(
                @bridge.call(v_path, "split", [@bridge.value("/")]),
                "pop",
                [],
              ),
            ),
            ("date", @bridge.value(0)),
          ]),
        ])
        |> ignore
      }
    }
    for item_3051 in @bridge.entries(v_bundles) {
      let v_item : @bridge.V = item_3051
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_item, "attention"), () => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_item, "conversation_id")),
                  ),
                  () => @bridge.get(v_item, "goal_id"),
                ),
                () => {
                  @bridge.call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          v_pending,
                        ]),
                      ]),
                    ),
                    "some",
                    [
                      @bridge.value((v_p : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_p, "goal_id"),
                            @bridge.get(v_item, "goal_id"),
                          ),
                        )
                      }),
                    ],
                  )
                },
              )
            }),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_item, "artifacts"), "some", [
                    @bridge.value((v_file : @bridge.V) => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.invoke(@bridge.get(bindings, "runtimeFile"), [
                            v_file,
                          ]),
                        ),
                      )
                    }),
                  ]),
                ),
              )
            },
          ),
        ) {
        continue
      }
      let v_thread : @bridge.V = @bridge.call(v_threads, "find", [
        @bridge.value((v_t : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_t, "id"),
              @bridge.get(v_item, "conversation_id"),
            ),
          )
        }),
      ])
      if @bridge.truth(@bridge.get(v_thread, "archived")) {
        continue
      }
      if @bridge.truth(
          @bridge.call(@bridge.get(v_item, "artifacts"), "some", [
            @bridge.value((v_file : @bridge.V) => {
              @bridge.call(v_rows, "has", [
                @bridge.add(@bridge.value("file:"), @bridge.get(v_file, "path")),
              ])
            }),
          ]),
        ) {
        continue
      }
      let v_key : @bridge.V = if @bridge.truth(
          @bridge.get(v_item, "conversation_id"),
        ) {
        @bridge.invoke(v_task_key, [v_item])
      } else if @bridge.truth(@bridge.get(v_item, "goal_id")) {
        @bridge.add(@bridge.value("goal:"), @bridge.get(v_item, "goal_id"))
      } else {
        @bridge.get(v_item, "id")
      }
      @bridge.invoke(v_remember, [
        @bridge.object([
          ("key", v_key),
          ("kind", @bridge.value("result")),
          ("icon", @bridge.value("complete")),
          ("item", v_item),
          ("title", @bridge.get(v_item, "title")),
          ("date", @bridge.invoke(v_time, [v_item])),
        ]),
      ])
      |> ignore
    }
    return @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_rows, "values", []),
          ]),
        ]),
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.alternative(
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.value(!@bridge.truth(@bridge.get(v_b, "pending"))),
                    ),
                  ),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.value(!@bridge.truth(@bridge.get(v_a, "pending"))),
                    ),
                  ),
                ]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.number(@bridge.get(v_b, "date")) -
                @bridge.number(@bridge.get(v_a, "date")),
              )
            },
          )
        }),
      ],
    )
  })
  v_render_current_work.val = @bridge.value((
    v_host : @bridge.V,
    v_rows : @bridge.V,
    v_open : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let group_3808 : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.object([])
    })
    let v_compact : @bridge.V = @bridge.defaulted(
      @bridge.get(group_3808, "compact"),
      () => @bridge.value(false),
    )
    let v_signature : @bridge.V = @bridge.call(
      @bridge.global("JSON"),
      "stringify",
      [
        @bridge.call(v_rows, "map", [
          @bridge.value((v_row : @bridge.V) => {
            @bridge.list([
              @bridge.get(v_row, "key"),
              @bridge.get(v_row, "title"),
              @bridge.get(v_row, "pending"),
              @bridge.get(@bridge.get(v_row, "item"), "revision"),
              @bridge.get(v_row, "date"),
            ])
          }),
        ]),
      ],
    )
    @bridge.put(v_host, "openWork", v_open) |> ignore
    @bridge.put(v_host, "workRows", v_rows) |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_host, "workSignature"), v_signature),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(v_host, "workSignature", v_signature) |> ignore
    let v_doc : @bridge.V = @bridge.get(v_host, "ownerDocument")
    let v_fragment : @bridge.V = @bridge.call(v_doc, "createDocumentFragment", [])
    for
      item_4241 in @bridge.entries(
        @bridge.list([@bridge.value(true), @bridge.value(false)]),
      ) {
      let v_pending : @bridge.V = item_4241
      let v_group : @bridge.V = @bridge.call(v_rows, "filter", [
        @bridge.value((v_row : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.value(
                !@bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_row, "pending"))),
                ),
              ),
              v_pending,
            ),
          )
        }),
      ])
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_group, "length"))),
        ) {
        continue
      }
      let v_heading : @bridge.V = @bridge.call(v_doc, "createElement", [
        @bridge.value("h3"),
      ])
      @bridge.put(
        v_heading,
        "textContent",
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          if @bridge.truth(v_pending) {
            @bridge.value("Needs attention")
          } else {
            @bridge.value("Recent work")
          },
        ]),
      )
      |> ignore
      @bridge.call(v_fragment, "append", [v_heading]) |> ignore
      for
        item_4531 in @bridge.entries(
          if @bridge.truth(v_compact) {
            @bridge.call(v_group, "slice", [
              @bridge.value(0),
              if @bridge.truth(v_pending) {
                @bridge.value(3)
              } else {
                @bridge.value(5)
              },
            ])
          } else {
            v_group
          },
        ) {
        let v_row : @bridge.V = item_4531
        let v_button : @bridge.V = @bridge.call(v_doc, "createElement", [
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_row, "kind"),
                  @bridge.value("saved"),
                ),
              ),
            ) {
            @bridge.value("a")
          } else {
            @bridge.value("button")
          },
        ])
        @bridge.put(
          v_button,
          "className",
          @bridge.add(
            @bridge.value("current-work-row"),
            if @bridge.truth(v_pending) {
              @bridge.value(" needs-attention")
            } else {
              @bridge.value("")
            },
          ),
        )
        |> ignore
        @bridge.put(
          v_button,
          "innerHTML",
          @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
            @bridge.get(v_row, "icon"),
          ]),
        )
        |> ignore
        let v_title : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "userContent"),
          [@bridge.call(v_doc, "createElement", [@bridge.value("span")])],
        )
        @bridge.put(v_title, "textContent", @bridge.get(v_row, "title"))
        |> ignore
        @bridge.put(
          v_button,
          "title",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_row, "kind"), @bridge.value("file")),
              ),
            ) {
            @bridge.get(v_row, "item")
          } else {
            @bridge.get(v_row, "title")
          },
        )
        |> ignore
        @bridge.call(v_button, "append", [v_title]) |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_row, "kind"), @bridge.value("saved")),
            ),
          ) {
          @bridge.put(
            v_button,
            "href",
            @bridge.get(@bridge.get(v_row, "item"), "query"),
          )
          |> ignore
        } else {
          @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
          @bridge.put(
            v_button,
            "onclick",
            @bridge.value(() => {
              @bridge.call(v_host, "openWork", [
                @bridge.call(@bridge.get(v_host, "workRows"), "find", [
                  @bridge.value((v_r : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_r, "key"),
                        @bridge.get(v_row, "key"),
                      ),
                    )
                  }),
                ]),
              ])
            }),
          )
          |> ignore
        }
        @bridge.call(v_fragment, "append", [v_button]) |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(v_compact, () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_group, "length"),
                if @bridge.truth(v_pending) {
                  @bridge.value(3)
                } else {
                  @bridge.value(5)
                },
                ">",
              ),
            )
          }),
        ) {
        let v_more : @bridge.V = @bridge.call(v_doc, "createElement", [
          @bridge.value("button"),
        ])
        @bridge.put(v_more, "className", @bridge.value("current-work-more"))
        |> ignore
        @bridge.put(
          v_more,
          "textContent",
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Show all"),
          ]),
        )
        |> ignore
        @bridge.put(
          v_more,
          "onclick",
          @bridge.value(() => {
            @bridge.call(v_host, "openWork", [
              @bridge.object([("kind", @bridge.value("all"))]),
            ])
          }),
        )
        |> ignore
        @bridge.call(v_fragment, "append", [v_more]) |> ignore
      }
    }
    @bridge.call(v_host, "replaceChildren", [v_fragment]) |> ignore
    @bridge.missing
  })
  @bridge.object([
    ("workVisit", v_work_visit.val),
    ("currentWork", v_current_work.val),
    ("renderCurrentWork", v_render_current_work.val),
  ])
}
