///|
/// ui/rabbita-desk/specialist-task-explorer.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_default_task_exploration : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_exploration_statuses : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_task_exploration : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_explore_task_rows : Ref[@bridge.V] = Ref(@bridge.missing)
  v_validate_task_exploration.val = @bridge.value((
    v_form : @bridge.V,
    v_options : @bridge.V,
  ) => {
    let v_keys : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "taskInputKeys"),
      [@bridge.get(v_form, "template")],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(!@bridge.truth(v_options)),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.value(@bridge.kind(v_options)),
                                    @bridge.value("object"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.call(@bridge.global("Array"), "isArray", [
                                v_options,
                              ])
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(
                                  @bridge.call(
                                    @bridge.global("Object"),
                                    "keys",
                                    [v_options],
                                  ),
                                  "length",
                                ),
                                @bridge.value(5),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.call(@bridge.global("Object"), "keys", [
                                  v_default_task_exploration.val,
                                ]),
                                "every",
                                [
                                  @bridge.value((v_key : @bridge.V) => {
                                    @bridge.call(
                                      @bridge.global("Object"),
                                      "hasOwn",
                                      [v_options, v_key],
                                    )
                                  }),
                                ],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.value(
                              @bridge.kind(@bridge.get(v_options, "query")),
                            ),
                            @bridge.value("string"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_options, "query"), "length"),
                          @bridge.value(200),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.call(@bridge.get(v_options, "query"), "includes", [
                      @bridge.value("\u{0000}"),
                    ])
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.list(
                          @bridge.spread([
                            @bridge.list([@bridge.value("")]),
                            @bridge.call(@bridge.global("Array"), "from", [
                              v_keys,
                            ]),
                          ]),
                        ),
                        "includes",
                        [@bridge.get(v_options, "field")],
                      ),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.list(
                        @bridge.spread([
                          @bridge.list([@bridge.value("")]),
                          @bridge.call(@bridge.global("Array"), "from", [v_keys]),
                        ]),
                      ),
                      "includes",
                      [@bridge.get(v_options, "sort")],
                    ),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_task_exploration_statuses.val, "some", [
                    @bridge.value((arg_0 : @bridge.V) => {
                      let group_1285 : @bridge.V = arg_0
                      let v_value : @bridge.V = @bridge.get(group_1285, "0")
                      @bridge.value(
                        @bridge.equal(v_value, @bridge.get(v_options, "status")),
                      )
                    }),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.list([@bridge.value("asc"), @bridge.value("desc")]),
                  "includes",
                  [@bridge.get(v_options, "direction")],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Choose supported task fields, a task status and an order; keep literal search within 200 characters.",
          ),
        ]),
      )
    }
    return {
      let object_1511 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_1511, v_options])
      |> ignore
      object_1511
    }
  })
  v_explore_task_rows.val = @bridge.value((v_csv : @bridge.V, arg_1 : @bridge.V) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.alternative(@bridge.get(v_csv, "exploration"), () => {
        v_default_task_exploration.val
      })
    })
    let v_inspected : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_query : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_view : @bridge.V = @bridge.invoke(v_validate_task_exploration.val, [
      @bridge.get(@bridge.get(v_csv, "creator"), "task_form"),
      v_options,
    ])
    let v_keys : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "taskInputKeys"),
      [
        @bridge.get(
          @bridge.get(@bridge.get(v_csv, "creator"), "task_form"),
          "template",
        ),
      ],
    )
    v_inspected.val = @bridge.value(
      @bridge.equal(
        @bridge.get(@bridge.get(v_csv, "inspected"), "length"),
        @bridge.get(@bridge.get(v_csv, "rows"), "length"),
      ),
    )
    let v_entries : @bridge.V = @bridge.call(
      if @bridge.truth(v_inspected.val) {
        @bridge.get(v_csv, "inspected")
      } else {
        @bridge.list([])
      },
      "map",
      [
        @bridge.value((v_row : @bridge.V, v_index : @bridge.V) => {
          let v_observations : Ref[@bridge.V] = Ref(@bridge.missing)
          v_observations.val = @bridge.call(
            @bridge.alternative(@bridge.get(v_csv, "observations"), () => {
              @bridge.list([])
            }),
            "filter",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_item, "row_index"), v_index),
                )
              }),
            ],
          )
          let v_matching : @bridge.V = @bridge.get(
            @bridge.call(v_observations.val, "filter", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.invoke(@bridge.get(bindings, "sameObservedTask"), [
                  v_item, v_csv, v_row,
                ])
              }),
            ]),
            "length",
          )
          return @bridge.object([
            ("index", v_index),
            ("row", v_row),
            ("matching", v_matching),
            (
              "historical",
              @bridge.value(
                @bridge.number(@bridge.get(v_observations.val, "length")) -
                @bridge.number(v_matching),
              ),
            ),
          ])
        }),
      ],
    )
    let v_counts : @bridge.V = @bridge.object([
      ("all", @bridge.get(v_entries, "length")),
      ("ready", @bridge.value(0)),
      ("needs-correction", @bridge.value(0)),
      ("corrected", @bridge.value(0)),
      ("observed", @bridge.value(0)),
      ("unobserved", @bridge.value(0)),
      ("historical", @bridge.value(0)),
    ])
    let v_has_status : @bridge.V = @bridge.value((
      v_entry : @bridge.V,
      v_status : @bridge.V,
    ) => {
      let v_ready : @bridge.V = @bridge.value(
        !@bridge.truth(
          @bridge.get(
            @bridge.get(@bridge.get(v_entry, "row"), "errors"),
            "length",
          ),
        ),
      )
      return @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(@bridge.equal(v_status, @bridge.value("all"))),
                  () => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(v_status, @bridge.value("ready")),
                      ),
                      () => v_ready,
                    )
                  },
                ),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(v_status, @bridge.value("needs-correction")),
                    ),
                    () => @bridge.value(!@bridge.truth(v_ready)),
                  )
                },
              ),
              () => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(v_status, @bridge.value("corrected")),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(@bridge.get(v_entry, "row"), "corrected"),
                          "length",
                        ),
                        @bridge.value(0),
                        ">",
                      ),
                    )
                  },
                )
              },
            ),
            () => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(v_status, @bridge.value("observed")),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_entry, "matching"),
                      @bridge.value(0),
                      ">",
                    ),
                  )
                },
              )
            },
          ),
          () => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(v_status, @bridge.value("unobserved")),
                ),
                () => v_ready,
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_entry, "matching")))
              },
            )
          },
        ),
        () => {
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(v_status, @bridge.value("historical")),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_entry, "historical"),
                    @bridge.value(0),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_entry, "matching")))
            },
          )
        },
      )
    })
    for item_2738 in @bridge.entries(v_entries) {
      let v_entry : @bridge.V = item_2738
      for
        item_2767 in @bridge.entries(
          @bridge.call(v_task_exploration_statuses.val, "slice", [
            @bridge.value(1),
          ]),
        ) {
        let group_2778 : @bridge.V = item_2767
        let v_status : @bridge.V = @bridge.get(group_2778, "0")
        if @bridge.truth(@bridge.invoke(v_has_status, [v_entry, v_status])) {
          ({
            let prior = @bridge.get(v_counts, @bridge.text(v_status))
            @bridge.put(
              v_counts,
              @bridge.text(v_status),
              @bridge.add(
                @bridge.get(v_counts, @bridge.text(v_status)),
                @bridge.value(1),
              ),
            )
            |> ignore
            prior
          })
          |> ignore
        }
      }
    }
    v_query.val = @bridge.call(@bridge.get(v_view, "query"), "toLowerCase", [])
    let v_value : @bridge.V = @bridge.value((
      v_row : @bridge.V,
      v_key : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.value(
                @bridge.kind(
                  @bridge.get(@bridge.get(v_row, "values"), @bridge.text(v_key)),
                ),
              ),
              @bridge.value("string"),
            ),
          ),
        ) {
        @bridge.get(@bridge.get(v_row, "values"), @bridge.text(v_key))
      } else {
        @bridge.value("")
      }
    })
    let v_visible : @bridge.V = @bridge.call(v_entries, "filter", [
      @bridge.value((v_entry : @bridge.V) => {
        @bridge.and_then(
          @bridge.invoke(v_has_status, [v_entry, @bridge.get(v_view, "status")]),
          () => {
            @bridge.call(
              if @bridge.truth(@bridge.get(v_view, "field")) {
                @bridge.list([@bridge.get(v_view, "field")])
              } else {
                v_keys
              },
              "some",
              [
                @bridge.value((v_key : @bridge.V) => {
                  @bridge.call(
                    @bridge.call(
                      @bridge.invoke(v_value, [
                        @bridge.get(v_entry, "row"),
                        v_key,
                      ]),
                      "toLowerCase",
                      [],
                    ),
                    "includes",
                    [v_query.val],
                  )
                }),
              ],
            )
          },
        )
      }),
    ])
    @bridge.call(v_visible, "sort", [
      @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_view, "sort"))),
          ) {
          return if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_view, "direction"),
                  @bridge.value("asc"),
                ),
              ),
            ) {
            @bridge.value(
              @bridge.number(@bridge.get(v_a, "index")) -
              @bridge.number(@bridge.get(v_b, "index")),
            )
          } else {
            @bridge.value(
              @bridge.number(@bridge.get(v_b, "index")) -
              @bridge.number(@bridge.get(v_a, "index")),
            )
          }
        }
        let v_left : @bridge.V = @bridge.call(
          @bridge.invoke(v_value, [
            @bridge.get(v_a, "row"),
            @bridge.get(v_view, "sort"),
          ]),
          "toLowerCase",
          [],
        )
        let v_right : @bridge.V = @bridge.call(
          @bridge.invoke(v_value, [
            @bridge.get(v_b, "row"),
            @bridge.get(v_view, "sort"),
          ]),
          "toLowerCase",
          [],
        )
        let v_ordered : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.compare(v_left, v_right, "<")),
          ) {
          @bridge.value(-@bridge.number(@bridge.value(1)))
        } else if @bridge.truth(
            @bridge.value(@bridge.compare(v_left, v_right, ">")),
          ) {
          @bridge.value(1)
        } else {
          @bridge.value(0)
        }
        return @bridge.alternative(
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_view, "direction"),
                  @bridge.value("asc"),
                ),
              ),
            ) {
            v_ordered
          } else {
            @bridge.value(-@bridge.number(v_ordered))
          },
          () => {
            @bridge.value(
              @bridge.number(@bridge.get(v_a, "index")) -
              @bridge.number(@bridge.get(v_b, "index")),
            )
          },
        )
      }),
    ])
    |> ignore
    return @bridge.object([
      ("options", v_view),
      ("inspected", v_inspected.val),
      ("entries", v_visible),
      ("counts", v_counts),
      ("total", @bridge.get(@bridge.get(v_csv, "rows"), "length")),
    ])
  })
  v_default_task_exploration.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        ("query", @bridge.value("")),
        ("field", @bridge.value("")),
        ("status", @bridge.value("all")),
        ("sort", @bridge.value("")),
        ("direction", @bridge.value("asc")),
      ]),
    ],
  )
  v_task_exploration_statuses.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.list([
        @bridge.list([@bridge.value("all"), @bridge.value("All tasks")]),
        @bridge.list([@bridge.value("ready"), @bridge.value("Ready to select")]),
        @bridge.list([
          @bridge.value("needs-correction"),
          @bridge.value("Needs correction"),
        ]),
        @bridge.list([
          @bridge.value("corrected"),
          @bridge.value("With corrected inputs"),
        ]),
        @bridge.list([
          @bridge.value("observed"),
          @bridge.value("With matching observations"),
        ]),
        @bridge.list([
          @bridge.value("unobserved"),
          @bridge.value("Ready without matching observations"),
        ]),
        @bridge.list([
          @bridge.value("historical"),
          @bridge.value("Only historical observations"),
        ]),
      ]),
    ],
  )
  @bridge.object([
    ("defaultTaskExploration", v_default_task_exploration.val),
    ("taskExplorationStatuses", v_task_exploration_statuses.val),
    ("validateTaskExploration", v_validate_task_exploration.val),
    ("exploreTaskRows", v_explore_task_rows.val),
  ])
}
