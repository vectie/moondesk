///|
/// ui/rabbita-desk/specialist-task-batch.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_task_batch_contract : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_batch_byte_limit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_object : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_exact_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clone : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_invalid : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_task_batch : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_export_task_batch : Ref[@bridge.V] = Ref(@bridge.missing)
  v_parse_task_batch.val = @bridge.value((
    v_content : @bridge.V,
    v_expected_creator : @bridge.V,
    v_valid_preset : @bridge.V,
  ) => {
    let v_creator : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_content)),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_content, "length"),
                  v_task_batch_byte_limit.val,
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
                    [v_content],
                  ),
                  "byteLength",
                ),
                v_task_batch_byte_limit.val,
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose a UTF-8 task checkpoint no larger than 4 MiB."),
        ]),
      )
    }
    let mut v_data : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_data = @bridge.call(@bridge.global("JSON"), "parse", [v_content])
          v_data
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) =>
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "The task checkpoint is not valid JSON. Existing work is unchanged.",
            ),
          ]),
        )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_exact_keys.val, [
                        v_data,
                        @bridge.list([
                          @bridge.value("contract"),
                          @bridge.value("creator"),
                          @bridge.value("csv"),
                          @bridge.value("mapping"),
                          @bridge.value("corrections"),
                        ]),
                      ]),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_data, "contract"),
                        v_task_batch_contract.val,
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_exact_keys.val, [
                        @bridge.get(v_data, "csv"),
                        @bridge.list([
                          @bridge.value("name"),
                          @bridge.value("source"),
                        ]),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(
                      @bridge.kind(
                        @bridge.get(@bridge.get(v_data, "csv"), "name"),
                      ),
                    ),
                    @bridge.value("string"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_data, "csv"), "name"),
                    "length",
                  ),
                  @bridge.value(200),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.call(
              @bridge.get(@bridge.get(v_data, "csv"), "name"),
              "includes",
              [@bridge.value("\u{0000}")],
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, []) |> ignore
    }
    v_creator.val = @bridge.invoke(@bridge.get(bindings, "parseCreator"), [
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("contract", @bridge.get(bindings, "portableContract")),
          ("creator", @bridge.get(v_data, "creator")),
        ]),
      ]),
      v_valid_preset,
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_creator.val, "task_form"))),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.invoke(@bridge.get(bindings, "exportCreator"), [
                    v_creator.val,
                    v_valid_preset,
                  ]),
                  "content",
                ),
                @bridge.get(
                  @bridge.invoke(@bridge.get(bindings, "exportCreator"), [
                    v_expected_creator, v_valid_preset,
                  ]),
                  "content",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "This checkpoint needs the exact saved creator definition, including its revision, Book and stage snapshots. Reopen that unchanged creator; no definition is imported or revised here.",
          ),
        ]),
      )
    }
    v_csv.val = @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
      @bridge.get(@bridge.get(v_data, "csv"), "source"),
    ])
    let v_keys : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "taskInputKeys"),
      [@bridge.get(@bridge.get(v_creator.val, "task_form"), "template")],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_object.val, [@bridge.get(v_data, "mapping")]),
              ),
            ),
            () => {
              @bridge.call(
                @bridge.call(@bridge.global("Object"), "keys", [
                  @bridge.get(v_data, "mapping"),
                ]),
                "some",
                [
                  @bridge.value((v_key : @bridge.V) => {
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(v_keys, "includes", [v_key]),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.call(
                                  @bridge.global("Number"),
                                  "isInteger",
                                  [
                                    @bridge.get(
                                      @bridge.get(v_data, "mapping"),
                                      @bridge.text(v_key),
                                    ),
                                  ],
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(
                                @bridge.get(v_data, "mapping"),
                                @bridge.text(v_key),
                              ),
                              @bridge.value(0),
                              "<",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(
                              @bridge.get(v_data, "mapping"),
                              @bridge.text(v_key),
                            ),
                            @bridge.get(
                              @bridge.get(v_csv.val, "headers"),
                              "length",
                            ),
                            ">=",
                          ),
                        )
                      },
                    )
                  }),
                ],
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_object.val, [
                  @bridge.get(v_data, "corrections"),
                ]),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, []) |> ignore
    }
    for
      item_2336 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "keys", [
          @bridge.get(v_data, "corrections"),
        ]),
      ) {
      let v_index : @bridge.V = item_2336
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("^(0|[1-9][0-9]*)$"),
                        @bridge.value(""),
                      ]),
                      "test",
                      [v_index],
                    ),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.invoke(@bridge.global("Number"), [v_index]),
                      @bridge.get(@bridge.get(v_csv.val, "rows"), "length"),
                      ">=",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_exact_keys.val, [
                      @bridge.get(
                        @bridge.get(v_data, "corrections"),
                        @bridge.text(v_index),
                      ),
                      v_keys,
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_csv.val, "rows"),
                        @bridge.text(
                          @bridge.invoke(@bridge.global("Number"), [v_index]),
                        ),
                      ),
                      "cells",
                    ),
                    "length",
                  ),
                  @bridge.get(@bridge.get(v_csv.val, "headers"), "length"),
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_invalid.val, []) |> ignore
      }
    }
    if @bridge.truth(
        @bridge.get(
          @bridge.call(@bridge.global("Object"), "keys", [
            @bridge.get(v_data, "corrections"),
          ]),
          "length",
        ),
      ) {
      let v_rows : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "inspectTaskCsv"),
        [
          @bridge.get(v_creator.val, "task_form"),
          v_csv.val,
          @bridge.get(v_data, "mapping"),
          @bridge.get(v_data, "corrections"),
        ],
      )
      for
        item_2735 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "keys", [
            @bridge.get(v_data, "corrections"),
          ]),
        ) {
        let v_index : @bridge.V = item_2735
        if @bridge.truth(
            @bridge.alternative(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_rows, @bridge.text(v_index)),
                  "errors",
                ),
                "length",
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_rows, @bridge.text(v_index)),
                        "corrected",
                      ),
                      "length",
                    ),
                  ),
                )
              },
            ),
          ) {
          @bridge.invoke(v_invalid.val, []) |> ignore
        }
      }
    }
    return {
      let object_2873 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_2873, v_csv.val])
      |> ignore
      @bridge.put(
        object_2873,
        "source",
        @bridge.get(@bridge.get(v_data, "csv"), "source"),
      )
      |> ignore
      @bridge.put(
        object_2873,
        "name",
        @bridge.get(@bridge.get(v_data, "csv"), "name"),
      )
      |> ignore
      @bridge.put(
        object_2873,
        "creator",
        @bridge.invoke(v_clone.val, [v_expected_creator]),
      )
      |> ignore
      @bridge.put(
        object_2873,
        "mapping",
        @bridge.invoke(v_clone.val, [@bridge.get(v_data, "mapping")]),
      )
      |> ignore
      @bridge.put(
        object_2873,
        "corrections",
        @bridge.invoke(v_clone.val, [@bridge.get(v_data, "corrections")]),
      )
      |> ignore
      @bridge.put(object_2873, "inspected", @bridge.list([])) |> ignore
      @bridge.put(object_2873, "selected", @bridge.null_value) |> ignore
      @bridge.put(object_2873, "editor", @bridge.null_value) |> ignore
      object_2873
    }
  })
  v_export_task_batch.val = @bridge.value((
    v_csv : @bridge.V,
    v_valid_preset : @bridge.V,
  ) => {
    let v_content : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_csv)), () => {
          @bridge.get(v_csv, "editor")
        }),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Apply or cancel the pending row edit before saving a task checkpoint.",
          ),
        ]),
      )
    }
    let v_definition : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "exportCreator"),
      [@bridge.get(v_csv, "creator"), v_valid_preset],
    )
    let v_data : @bridge.V = @bridge.object([
      ("contract", v_task_batch_contract.val),
      (
        "creator",
        @bridge.get(
          @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.get(v_definition, "content"),
          ]),
          "creator",
        ),
      ),
      (
        "csv",
        @bridge.object([
          ("name", @bridge.get(v_csv, "name")),
          ("source", @bridge.get(v_csv, "source")),
        ]),
      ),
      ("mapping", @bridge.get(v_csv, "mapping")),
      ("corrections", @bridge.get(v_csv, "corrections")),
    ])
    v_content.val = @bridge.add(
      @bridge.call(@bridge.global("JSON"), "stringify", [
        v_data,
        @bridge.null_value,
        @bridge.value(2),
      ]),
      @bridge.value("\n"),
    )
    let v_checked : @bridge.V = @bridge.invoke(v_parse_task_batch.val, [
      v_content.val,
      @bridge.get(v_csv, "creator"),
      v_valid_preset,
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_checked, "headers"),
              ]),
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_csv, "headers"),
              ]),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_checked, "rows"),
                ]),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_csv, "rows"),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Imported CSV cells changed unexpectedly. Reimport the original CSV before saving a checkpoint.",
          ),
        ]),
      )
    }
    return @bridge.object([
      (
        "filename",
        @bridge.call(@bridge.get(v_definition, "filename"), "replace", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\.creator\\.json$"),
            @bridge.value(""),
          ]),
          @bridge.value(".creator-tasks.json"),
        ]),
      ),
      ("content", v_content.val),
    ])
  })
  v_task_batch_contract.val = @bridge.value("moondesk.specialist-task-batch.v1")
  v_task_batch_byte_limit.val = @bridge.value(
    @bridge.number(
      @bridge.value(
        @bridge.number(@bridge.value(4)) * @bridge.number(@bridge.value(1024)),
      ),
    ) *
    @bridge.number(@bridge.value(1024)),
  )
  v_object.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.value(!@bridge.equal(v_value, @bridge.null_value)),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(v_value)),
              @bridge.value("object"),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
          ),
        )
      },
    )
  })
  v_exact_keys.val = @bridge.value((v_value : @bridge.V, v_keys : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(@bridge.invoke(v_object.val, [v_value]), () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.call(@bridge.global("Object"), "keys", [v_value]),
              "length",
            ),
            @bridge.get(v_keys, "length"),
          ),
        )
      }),
      () => {
        @bridge.call(v_keys, "every", [
          @bridge.value((v_key : @bridge.V) => {
            @bridge.call(@bridge.global("Object"), "hasOwn", [v_value, v_key])
          }),
        ])
      },
    )
  })
  v_clone.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
    ])
  })
  v_invalid.val = @bridge.value(() => {
    return @bridge.throw_error(
      @bridge.construct(@bridge.global("Error"), [
        @bridge.value(
          "Invalid task checkpoint. Use a supported creator-tasks file; existing work is unchanged.",
        ),
      ]),
    )
  })
  @bridge.object([
    ("taskBatchContract", v_task_batch_contract.val),
    ("taskBatchByteLimit", v_task_batch_byte_limit.val),
    ("parseTaskBatch", v_parse_task_batch.val),
    ("exportTaskBatch", v_export_task_batch.val),
  ])
}
