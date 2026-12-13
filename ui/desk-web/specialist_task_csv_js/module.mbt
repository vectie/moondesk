///|
/// ui/rabbita-desk/specialist-task-csv.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_task_csv_limits : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_task_csv : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspect_task_csv : Ref[@bridge.V] = Ref(@bridge.missing)
  v_parse_task_csv.val = @bridge.value((v_source : @bridge.V, arg_1 : @bridge.V) => {
    let mut v_source = v_source
    let v_separator : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(",")
    })
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.equal(v_separator, @bridge.value(","))),
          () => @bridge.value(!@bridge.equal(v_separator, @bridge.value("\t"))),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Use a comma or tab table separator."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_source)),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_source, "length"),
                  @bridge.get(v_task_csv_limits.val, "bytes"),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.call(
                    @bridge.construct(@bridge.global("TextEncoder"), []),
                    "encode",
                    [v_source],
                  ),
                  "length",
                ),
                @bridge.get(v_task_csv_limits.val, "bytes"),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose a UTF-8 CSV no larger than 512 KiB."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.call(v_source, "includes", [@bridge.value("\u{0000}")]),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("CSV cannot contain NUL characters."),
        ]),
      )
    }
    ({
      v_source = @bridge.call(v_source, "replace", [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("^\\uFEFF"),
          @bridge.value(""),
        ]),
        @bridge.value(""),
      ])
      v_source
    })
    |> ignore
    let v_records : @bridge.V = @bridge.list([])
    let mut v_row : @bridge.V = @bridge.list([])
    let mut v_value : @bridge.V = @bridge.value("")
    let mut v_mode : @bridge.V = @bridge.value("start")
    let v_cell : @bridge.V = @bridge.value(() => {
      @bridge.call(v_row, "push", [v_value]) |> ignore
      ({
        v_value = @bridge.value("")
        v_value
      })
      |> ignore
      ({
        v_mode = @bridge.value("start")
        v_mode
      })
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_row, "length"),
              @bridge.get(v_task_csv_limits.val, "columns"),
              ">",
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("CSV supports at most 32 columns."),
          ]),
        )
      }
      @bridge.missing
    })
    let v_record : @bridge.V = @bridge.value(() => {
      @bridge.invoke(v_cell, []) |> ignore
      @bridge.call(v_records, "push", [v_row]) |> ignore
      ({
        v_row = @bridge.list([])
        v_row
      })
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_records, "length"),
              @bridge.add(
                @bridge.get(v_task_csv_limits.val, "rows"),
                @bridge.value(1),
              ),
              ">",
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("CSV supports at most 100 task rows plus a header."),
          ]),
        )
      }
      @bridge.missing
    })
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_i, @bridge.get(v_source, "length"), "<"),
              ),
            ) {
        let v_char : @bridge.V = @bridge.get(v_source, @bridge.text(v_i))
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_mode, @bridge.value("quoted"))),
          ) {
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_char, @bridge.value("\""))),
            ) {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      v_source,
                      @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                    ),
                    @bridge.value("\""),
                  ),
                ),
              ) {
              ({
                v_value = @bridge.add(v_value, @bridge.value("\""))
                v_value
              })
              |> ignore
              ({
                let prior = v_i
                ({
                  v_i = @bridge.add(v_i, @bridge.value(1))
                  v_i
                })
                |> ignore
                prior
              })
              |> ignore
            } else {
              ({
                v_mode = @bridge.value("closed")
                v_mode
              })
              |> ignore
            }
          } else {
            ({
              v_value = @bridge.add(v_value, v_char)
              v_value
            })
            |> ignore
          }
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_char, v_separator)),
          ) {
          @bridge.invoke(v_cell, []) |> ignore
        } else if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_char, @bridge.value("\r"))),
              () => @bridge.value(@bridge.equal(v_char, @bridge.value("\n"))),
            ),
          ) {
          @bridge.invoke(v_record, []) |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_char, @bridge.value("\r"))),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        v_source,
                        @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                      ),
                      @bridge.value("\n"),
                    ),
                  )
                },
              ),
            ) {
            ({
              let prior = v_i
              ({
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              })
              |> ignore
              prior
            })
            |> ignore
          }
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_char, @bridge.value("\""))),
              () => @bridge.value(@bridge.equal(v_mode, @bridge.value("start"))),
            ),
          ) {
          ({
            v_mode = @bridge.value("quoted")
            v_mode
          })
          |> ignore
        } else {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_mode, @bridge.value("closed"))),
                () => @bridge.value(@bridge.equal(v_char, @bridge.value("\""))),
              ),
            ) {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "Malformed CSV quoting in record " +
                  @bridge.text(
                    @bridge.add(
                      @bridge.get(v_records, "length"),
                      @bridge.value(1),
                    ),
                  ) +
                  ".",
                ),
              ]),
            )
          }
          ({
            v_value = @bridge.add(v_value, v_char)
            v_value
          })
          |> ignore
          ({
            v_mode = @bridge.value("plain")
            v_mode
          })
          |> ignore
        }
        ({
          let prior = v_i
          ({
            v_i = @bridge.add(v_i, @bridge.value(1))
            v_i
          })
          |> ignore
          prior
        })
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_mode, @bridge.value("quoted"))),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("CSV has an unclosed quoted cell."),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.equal(v_mode, @bridge.value("start"))),
            () => @bridge.get(v_row, "length"),
          ),
          () => v_value,
        ),
      ) {
      @bridge.invoke(v_record, []) |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_records, "length"),
            @bridge.value(2),
            "<",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("CSV needs a header and at least one task row."),
        ]),
      )
    }
    let v_headers : @bridge.V = @bridge.call(v_records, "shift", [])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.call(v_headers, "some", [
            @bridge.value((v_header : @bridge.V) => {
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.call(v_header, "trim", [])),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_header, "length"),
                      @bridge.value(200),
                      ">",
                    ),
                  )
                },
              )
            }),
          ]),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [
                    @bridge.call(v_headers, "map", [
                      @bridge.value((v_header : @bridge.V) => {
                        @bridge.call(v_header, "trim", [])
                      }),
                    ]),
                  ]),
                  "size",
                ),
                @bridge.get(v_headers, "length"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "CSV headers must be nonblank, distinct names of at most 200 characters.",
          ),
        ]),
      )
    }
    return @bridge.object([
      ("headers", v_headers),
      (
        "rows",
        @bridge.call(v_records, "map", [
          @bridge.value((v_cells : @bridge.V, v_index : @bridge.V) => {
            @bridge.object([
              ("number", @bridge.add(v_index, @bridge.value(2))),
              ("cells", v_cells),
            ])
          }),
        ]),
      ),
    ])
  })
  v_inspect_task_csv.val = @bridge.value((
    v_form : @bridge.V,
    v_csv : @bridge.V,
    v_mapping : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_corrections : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.object([])
    })
    let v_keys : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "taskInputKeys"),
      [@bridge.get(v_form, "template")],
    )
    for item_2494 in @bridge.entries(v_keys) {
      let v_key : @bridge.V = item_2494
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Object"), "hasOwn", [
                      v_mapping, v_key,
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Number"), "isInteger", [
                        @bridge.get(v_mapping, @bridge.text(v_key)),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_mapping, @bridge.text(v_key)),
                    @bridge.value(0),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_mapping, @bridge.text(v_key)),
                  @bridge.get(@bridge.get(v_csv, "headers"), "length"),
                  ">=",
                ),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Map " +
              @bridge.text(v_key) +
              " to a CSV column before inspecting rows.",
            ),
          ]),
        )
      }
    }
    return @bridge.call(@bridge.get(v_csv, "rows"), "map", [
      @bridge.value((v_row : @bridge.V, v_index : @bridge.V) => {
        let v_original_values : @bridge.V = @bridge.call(
          @bridge.global("Object"),
          "fromEntries",
          [
            @bridge.call(v_keys, "map", [
              @bridge.value((v_key : @bridge.V) => {
                @bridge.list([
                  v_key,
                  @bridge.get(
                    @bridge.get(v_row, "cells"),
                    @bridge.text(@bridge.get(v_mapping, @bridge.text(v_key))),
                  ),
                ])
              }),
            ]),
          ],
        )
        let v_correction : @bridge.V = if @bridge.truth(
            @bridge.call(@bridge.global("Object"), "hasOwn", [
              v_corrections, v_index,
            ]),
          ) {
          @bridge.get(v_corrections, @bridge.text(v_index))
        } else {
          @bridge.null_value
        }
        if @bridge.truth(
            @bridge.and_then(v_correction, () => {
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(@bridge.kind(v_correction)),
                      @bridge.value("object"),
                    ),
                  ),
                  () => {
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      v_correction,
                    ])
                  },
                ),
                () => {
                  @bridge.call(
                    @bridge.call(@bridge.global("Object"), "keys", [
                      v_correction,
                    ]),
                    "some",
                    [
                      @bridge.value((v_key : @bridge.V) => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(v_keys, "includes", [v_key]),
                          ),
                        )
                      }),
                    ],
                  )
                },
              )
            }),
          ) {
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.value(
                "Row corrections contain an unknown task input. Reset the corrections and retry.",
              ),
            ]),
          )
        }
        let v_values : @bridge.V = @bridge.call(
          @bridge.global("Object"),
          "fromEntries",
          [
            @bridge.call(v_keys, "map", [
              @bridge.value((v_key : @bridge.V) => {
                @bridge.list([
                  v_key,
                  if @bridge.truth(
                      @bridge.and_then(v_correction, () => {
                        @bridge.call(@bridge.global("Object"), "hasOwn", [
                          v_correction, v_key,
                        ])
                      }),
                    ) {
                    @bridge.get(v_correction, @bridge.text(v_key))
                  } else {
                    @bridge.get(v_original_values, @bridge.text(v_key))
                  },
                ])
              }),
            ]),
          ],
        )
        let v_corrected : @bridge.V = @bridge.call(v_keys, "filter", [
          @bridge.value((v_key : @bridge.V) => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_values, @bridge.text(v_key)),
                @bridge.get(v_original_values, @bridge.text(v_key)),
              ),
            )
          }),
        ])
        let v_errors : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_row, "cells"), "length"),
                @bridge.get(@bridge.get(v_csv, "headers"), "length"),
              ),
            ),
          ) {
          @bridge.list([])
        } else {
          @bridge.list([
            @bridge.value(
              "Expected " +
              @bridge.text(@bridge.get(@bridge.get(v_csv, "headers"), "length")) +
              " cells; found " +
              @bridge.text(@bridge.get(@bridge.get(v_row, "cells"), "length")) +
              ".",
            ),
          ])
        }
        @bridge.call(
          v_errors,
          "push",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.invoke(@bridge.get(bindings, "taskInputErrors"), [
                v_form, v_values,
              ]),
            ]),
          ]),
        )
        |> ignore
        let mut v_task : @bridge.V = @bridge.value("")
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_errors, "length"))),
          ) {
          match
            @bridge.attempt(() => {
              ({
                v_task = @bridge.invoke(@bridge.get(bindings, "fillTaskForm"), [
                  v_form, v_values,
                ])
                v_task
              })
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.call(v_errors, "push", [@bridge.get(v_error, "message")])
              |> ignore
            }
          }
        }
        return @bridge.object([
          ("number", @bridge.get(v_row, "number")),
          ("originalValues", v_original_values),
          ("values", v_values),
          ("corrected", v_corrected),
          ("errors", v_errors),
          ("task", v_task),
        ])
      }),
    ])
  })
  v_task_csv_limits.val = @bridge.call(@bridge.global("Object"), "freeze", [
    @bridge.object([
      (
        "bytes",
        @bridge.value(
          @bridge.number(@bridge.value(512)) *
          @bridge.number(@bridge.value(1024)),
        ),
      ),
      ("rows", @bridge.value(100)),
      ("columns", @bridge.value(32)),
    ]),
  ])
  @bridge.object([
    ("taskCsvLimits", v_task_csv_limits.val),
    ("parseTaskCsv", v_parse_task_csv.val),
    ("inspectTaskCsv", v_inspect_task_csv.val),
  ])
}
