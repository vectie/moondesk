///|
/// ui/rabbita-desk/specialist-task-results.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_task_result_limits : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clone : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bytes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_exact_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_check_size : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_capture_task_observation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_same_observed_task : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_append_task_observation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_literal_block : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_export_task_results : Ref[@bridge.V] = Ref(@bridge.missing)
  v_capture_task_observation.val = @bridge.value((
    v_csv : @bridge.V,
    v_index : @bridge.V,
    v_row : @bridge.V,
    v_output : @bridge.V,
    v_notes : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isInteger", [
                      v_index,
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.get(v_csv, "rows"),
                        @bridge.text(v_index),
                      ),
                    ),
                  )
                },
              ),
              () => @bridge.value(!@bridge.truth(v_row)),
            ),
            () => @bridge.get(@bridge.get(v_row, "errors"), "length"),
          ),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_row, "brief"))),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Inspect and select a valid current task before recording its response.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.invoke(v_exact_text.val, [v_output])),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.call(v_output, "trim", [])),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_output, "length"),
                    @bridge.get(v_task_result_limits.val, "output"),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.invoke(v_exact_text.val, [v_notes])),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_notes, "length"),
                @bridge.get(v_task_result_limits.val, "notes"),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Enter a response of 1–16,384 characters and notes up to 8,192, using well-formed Unicode without NUL.",
          ),
        ]),
      )
    }
    return @bridge.object([
      ("row_index", v_index),
      (
        "row_number",
        @bridge.get(
          @bridge.get(@bridge.get(v_csv, "rows"), @bridge.text(v_index)),
          "number",
        ),
      ),
      (
        "original_cells",
        @bridge.invoke(v_clone.val, [
          @bridge.get(
            @bridge.get(@bridge.get(v_csv, "rows"), @bridge.text(v_index)),
            "cells",
          ),
        ]),
      ),
      ("inputs", @bridge.invoke(v_clone.val, [@bridge.get(v_row, "values")])),
      ("task", @bridge.get(v_row, "task")),
      ("brief", @bridge.get(v_row, "brief")),
      ("output", v_output),
      ("notes", v_notes),
    ])
  })
  v_same_observed_task.val = @bridge.value((
    v_observation : @bridge.V,
    v_csv : @bridge.V,
    v_row : @bridge.V,
  ) => {
    let v_original : @bridge.V = @bridge.get(
      @bridge.get(v_csv, "rows"),
      @bridge.text(@bridge.get(v_observation, "row_index")),
    )
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(@bridge.value(!@bridge.truth(v_original))),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.value(!@bridge.truth(v_row))),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(@bridge.get(v_row, "errors"), "length"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_observation, "row_number"),
                    @bridge.get(v_original, "number"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_observation, "original_cells"),
                  ]),
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_original, "cells"),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_observation, "inputs"),
                ]),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_row, "values"),
                ]),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_observation, "task"),
              @bridge.get(v_row, "task"),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_observation, "brief"),
            @bridge.get(v_row, "brief"),
          ),
        )
      },
    )
  })
  v_append_task_observation.val = @bridge.value((
    v_csv : @bridge.V,
    v_observation : @bridge.V,
  ) => {
    let v_observations : Ref[@bridge.V] = Ref(@bridge.missing)
    v_observations.val = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.alternative(@bridge.get(v_csv, "observations"), () => {
            @bridge.list([])
          }),
        ]),
        @bridge.list([@bridge.invoke(v_clone.val, [v_observation])]),
      ]),
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_observations.val, "length"),
            @bridge.get(v_task_result_limits.val, "count"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Keep at most 100 observations in one task batch. Export this batch before starting another.",
          ),
        ]),
      )
    }
    @bridge.invoke(v_check_size.val, [
      @bridge.object([
        ("creator", @bridge.get(v_csv, "creator")),
        ("source_headers", @bridge.get(v_csv, "headers")),
        ("source_name", @bridge.get(v_csv, "name")),
        ("observations", v_observations.val),
      ]),
    ])
    |> ignore
    return v_observations.val
  })
  v_literal_block.val = @bridge.value((v_text : @bridge.V) => {
    let mut v_width : @bridge.V = @bridge.value(3)
    let mut v_run : @bridge.V = @bridge.value(0)
    for item_2390 in @bridge.entries(v_text) {
      let v_char : @bridge.V = item_2390
      if @bridge.truth(@bridge.value(@bridge.equal(v_char, @bridge.value("`")))) {
        ({
          let prior = v_run
          ({
            v_run = @bridge.add(v_run, @bridge.value(1))
            v_run
          })
          |> ignore
          prior
        })
        |> ignore
        ({
          v_width = @bridge.call(@bridge.global("Math"), "max", [
            v_width,
            @bridge.add(v_run, @bridge.value(1)),
          ])
          v_width
        })
        |> ignore
      } else {
        ({
          v_run = @bridge.value(0)
          v_run
        })
        |> ignore
      }
    }
    let v_fence : @bridge.V = @bridge.call(@bridge.value("`"), "repeat", [
      v_width,
    ])
    return @bridge.value(
      "" +
      @bridge.text(v_fence) +
      "text\n" +
      @bridge.text(v_text) +
      "\n" +
      @bridge.text(v_fence) +
      "\n",
    )
  })
  v_export_task_results.val = @bridge.value((
    v_csv : @bridge.V,
    v_rows : @bridge.V,
    v_format : @bridge.V,
    v_valid_preset : @bridge.V,
  ) => {
    let v_content : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_csv, "observations"), "length"),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Record an operator-observed response first."),
        ]),
      )
    }
    if @bridge.truth(@bridge.get(v_csv, "resultEditor")) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Save or cancel the unfinished observation before exporting results.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("json"),
                @bridge.value("csv"),
                @bridge.value("markdown"),
              ]),
              "includes",
              [v_format],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose JSON, spreadsheet-safe CSV or Markdown."),
        ]),
      )
    }
    let v_definition : @bridge.V = @bridge.get(
      @bridge.call(@bridge.global("JSON"), "parse", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "exportCreator"), [
            @bridge.get(v_csv, "creator"),
            v_valid_preset,
          ]),
          "content",
        ),
      ]),
      "creator",
    )
    let v_data : @bridge.V = @bridge.object([
      ("contract", @bridge.value("moondesk.creator-task-results.v1")),
      (
        "provenance",
        @bridge.value("operator-entered; no execution or completion verified"),
      ),
      ("creator", v_definition),
      ("source_name", @bridge.get(v_csv, "name")),
      (
        "source_headers",
        @bridge.invoke(v_clone.val, [@bridge.get(v_csv, "headers")]),
      ),
      (
        "observations",
        @bridge.call(@bridge.get(v_csv, "observations"), "map", [
          @bridge.value((v_item : @bridge.V, v_index : @bridge.V) => {
            let object_3333 = @bridge.object([])
            @bridge.put(
              object_3333,
              "observation_number",
              @bridge.add(v_index, @bridge.value(1)),
            )
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_3333,
              @bridge.invoke(v_clone.val, [v_item]),
            ])
            |> ignore
            @bridge.put(
              object_3333,
              "matches_current_task",
              @bridge.invoke(v_same_observed_task.val, [
                v_item,
                v_csv,
                @bridge.get(
                  v_rows,
                  @bridge.text(@bridge.get(v_item, "row_index")),
                ),
              ]),
            )
            |> ignore
            @bridge.put(
              object_3333,
              "current_input_errors",
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.alternative(
                      @bridge.get(
                        @bridge.get(
                          v_rows,
                          @bridge.text(@bridge.get(v_item, "row_index")),
                        ),
                        "errors",
                      ),
                      () => {
                        @bridge.list([@bridge.value("Current row unavailable")])
                      },
                    ),
                  ]),
                ]),
              ),
            )
            |> ignore
            object_3333
          }),
        ]),
      ),
    ])
    v_content.val = @bridge.missing
    let mut v_extension : @bridge.V = @bridge.missing
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_format, @bridge.value("json"))),
      ) {
      ({
        v_content.val = @bridge.add(
          @bridge.call(@bridge.global("JSON"), "stringify", [
            v_data,
            @bridge.null_value,
            @bridge.value(2),
          ]),
          @bridge.value("\n"),
        )
        v_content.val
      })
      |> ignore
      ({
        v_extension = @bridge.value("json")
        v_extension
      })
      |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_format, @bridge.value("csv"))),
      ) {
      let v_cell : @bridge.V = @bridge.value((v_value : @bridge.V) => {
        @bridge.add(
          @bridge.add(
            @bridge.value("\""),
            @bridge.call(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
              "replaceAll",
              [@bridge.value("\""), @bridge.value("\"\"")],
            ),
          ),
          @bridge.value("\""),
        )
      })
      ({
        v_content.val = @bridge.add(
          @bridge.add(
            @bridge.value(
              "observation_number,row_number,matches_current_task,inputs_json,task_json,response_json,notes_json,current_input_errors_json\r\n",
            ),
            @bridge.call(
              @bridge.call(@bridge.get(v_data, "observations"), "map", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.call(
                    @bridge.call(
                      @bridge.list([
                        @bridge.get(v_item, "observation_number"),
                        @bridge.get(v_item, "row_number"),
                        @bridge.get(v_item, "matches_current_task"),
                        @bridge.get(v_item, "inputs"),
                        @bridge.get(v_item, "task"),
                        @bridge.get(v_item, "output"),
                        @bridge.get(v_item, "notes"),
                        @bridge.get(v_item, "current_input_errors"),
                      ]),
                      "map",
                      [v_cell],
                    ),
                    "join",
                    [@bridge.value(",")],
                  )
                }),
              ]),
              "join",
              [@bridge.value("\r\n")],
            ),
          ),
          @bridge.value("\r\n"),
        )
        v_content.val
      })
      |> ignore
      ({
        v_extension = @bridge.value("csv")
        v_extension
      })
      |> ignore
    } else {
      let v_parts : @bridge.V = @bridge.list([
        @bridge.value("# Creator task observations\n"),
        @bridge.value(
          "These are operator-entered responses, not provider receipts, accepted knowledge or verified completion. Match status compares captured inputs and complete briefs with this currently open batch. File references remain live. A changed task keeps its earlier observation with a mismatch label.\n",
        ),
        @bridge.add(
          @bridge.value("## Creator and input columns\n"),
          @bridge.invoke(v_literal_block.val, [
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("creator", v_definition),
                ("source_name", @bridge.get(v_csv, "name")),
                ("source_headers", @bridge.get(v_csv, "headers")),
              ]),
              @bridge.null_value,
              @bridge.value(2),
            ]),
          ]),
        ),
      ])
      for item_4948 in @bridge.entries(@bridge.get(v_data, "observations")) {
        let v_item : @bridge.V = item_4948
        @bridge.call(v_parts, "push", [
          @bridge.value(
            "## Observation " +
            @bridge.text(@bridge.get(v_item, "observation_number")) +
            " · CSV row " +
            @bridge.text(@bridge.get(v_item, "row_number")) +
            "\n",
          ),
          if @bridge.truth(@bridge.get(v_item, "matches_current_task")) {
            @bridge.value("Captured inputs and brief match the current task.\n")
          } else {
            @bridge.value(
              "Historical observation: inputs or complete brief do not match the current task.\n",
            )
          },
          @bridge.add(
            @bridge.value("### Original cells and captured task inputs\n"),
            @bridge.invoke(v_literal_block.val, [
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("original_cells", @bridge.get(v_item, "original_cells")),
                  ("inputs", @bridge.get(v_item, "inputs")),
                ]),
                @bridge.null_value,
                @bridge.value(2),
              ]),
            ]),
          ),
          @bridge.add(
            @bridge.value("### Exact captured brief\n"),
            @bridge.invoke(v_literal_block.val, [@bridge.get(v_item, "brief")]),
          ),
          @bridge.add(
            @bridge.value("### Operator-entered response\n"),
            @bridge.invoke(v_literal_block.val, [@bridge.get(v_item, "output")]),
          ),
          @bridge.add(
            @bridge.value("### Operator notes\n"),
            @bridge.invoke(v_literal_block.val, [@bridge.get(v_item, "notes")]),
          ),
          @bridge.add(
            @bridge.value("### Current input errors\n"),
            @bridge.invoke(v_literal_block.val, [
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_item, "current_input_errors"),
              ]),
            ]),
          ),
        ])
        |> ignore
      }
      ({
        v_content.val = @bridge.call(v_parts, "join", [@bridge.value("\n")])
        v_content.val
      })
      |> ignore
      ({
        v_extension = @bridge.value("md")
        v_extension
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.invoke(v_exact_text.val, [v_content.val])),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "This report contains unsupported Unicode or NUL in captured task text. Export exact JSON instead; no text was replaced.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(v_bytes.val, [v_content.val]),
            @bridge.get(v_task_result_limits.val, "bytes"),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "This results export exceeds 4 MiB. Choose another format or export fewer observations in a new batch; the current observations are kept.",
          ),
        ]),
      )
    }
    return @bridge.object([
      (
        "filename",
        @bridge.value("creator-task-results." + @bridge.text(v_extension) + ""),
      ),
      ("content", v_content.val),
      (
        "mime",
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_format, @bridge.value("csv"))),
          ) {
          @bridge.value("text/csv;charset=utf-8")
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_format, @bridge.value("markdown"))),
          ) {
          @bridge.value("text/markdown;charset=utf-8")
        } else {
          @bridge.value("application/json;charset=utf-8")
        },
      ),
    ])
  })
  v_task_result_limits.val = @bridge.call(@bridge.global("Object"), "freeze", [
    @bridge.object([
      ("output", @bridge.value(16384)),
      ("notes", @bridge.value(8192)),
      ("count", @bridge.value(100)),
      (
        "bytes",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(4)) *
              @bridge.number(@bridge.value(1024)),
            ),
          ) *
          @bridge.number(@bridge.value(1024)),
        ),
      ),
    ]),
  ])
  v_clone.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
    ])
  })
  v_bytes.val = @bridge.value((v_text : @bridge.V) => {
    @bridge.get(
      @bridge.call(
        @bridge.construct(@bridge.global("TextEncoder"), []),
        "encode",
        [v_text],
      ),
      "length",
    )
  })
  v_exact_text.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(v_value)),
            @bridge.value("string"),
          ),
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.call(
                @bridge.construct(@bridge.global("TextDecoder"), []),
                "decode",
                [
                  @bridge.call(
                    @bridge.construct(@bridge.global("TextEncoder"), []),
                    "encode",
                    [v_value],
                  ),
                ],
              ),
              v_value,
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_value, "includes", [@bridge.value("\u{0000}")]),
          ),
        )
      },
    )
  })
  v_check_size.val = @bridge.value((v_value : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(v_bytes.val, [
              @bridge.call(@bridge.global("JSON"), "stringify", [
                v_value,
                @bridge.null_value,
                @bridge.value(2),
              ]),
            ]),
            @bridge.value(
              @bridge.number(@bridge.get(v_task_result_limits.val, "bytes")) -
              @bridge.number(@bridge.value(65536)),
            ),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Task observations approach the 4 MiB archive limit. Export this batch before starting another; nothing was truncated.",
          ),
        ]),
      )
    }
    @bridge.missing
  })
  @bridge.object([
    ("taskResultLimits", v_task_result_limits.val),
    ("captureTaskObservation", v_capture_task_observation.val),
    ("sameObservedTask", v_same_observed_task.val),
    ("appendTaskObservation", v_append_task_observation.val),
    ("exportTaskResults", v_export_task_results.val),
  ])
}
