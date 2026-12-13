///|
/// ui/rabbita-desk/work-version-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_el : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_literal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stamp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_table_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_receipt_for_number : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_browse_tables : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_occurrences : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_column_evidence : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compare_proof : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compare_lines : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_export_copy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source_rows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_download_version : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_preference_change : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_revision_rule : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_versions : Ref[@bridge.V] = Ref(@bridge.missing)
  // older receipt only if its original, unambiguous passage still exists.
  v_receipt_for_number.val = @bridge.value((
    v_records : @bridge.V,
    v_number : @bridge.V,
    v_text : @bridge.V,
  ) => {
    return @bridge.call(v_records, "find", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_1387 : @bridge.V = arg_0
        let v_proof : @bridge.V = @bridge.get(group_1387, "proof")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_proof)), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_proof, "passage"),
                    @bridge.get(v_number, "line"),
                  ),
                )
              }),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_proof, "value"),
                    @bridge.get(v_number, "value"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.value(false)
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.call(v_text, "indexOf", [
                  @bridge.get(v_proof, "passage"),
                ]),
                @bridge.call(v_text, "lastIndexOf", [
                  @bridge.get(v_proof, "passage"),
                ]),
              ),
            ),
          ) {
          return @bridge.value(false)
        }
        if @bridge.truth(
            @bridge.call(@bridge.global("Number"), "isInteger", [
              @bridge.get(v_proof, "offset"),
            ]),
          ) {
          return @bridge.value(
            @bridge.equal(
              @bridge.get(v_proof, "offset"),
              @bridge.get(@bridge.get(v_number, "before"), "length"),
            ),
          )
        }
        return @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.call(
                @bridge.invoke(v_occurrences.val, [
                  @bridge.get(v_number, "line"),
                ]),
                "filter",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "value"),
                        @bridge.get(v_proof, "value"),
                      ),
                    )
                  }),
                ],
              ),
              "length",
            ),
            @bridge.value(1),
          ),
        )
      }),
    ])
  })
  // Load only the directory being viewed. Opening a report must never walk a book.
  v_browse_tables.val = @bridge.value((
    v_panel : @bridge.V,
    v_workspace : @bridge.V,
    v_directory : @bridge.V,
    v_choose : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_initial : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value(false)
    })
    @bridge.promise(() => {
      let v_location : @bridge.V = @bridge.checked_invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value(""),
        @bridge.value("version-bar"),
      ])
      let v_entries : @bridge.V = @bridge.checked_invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value(""),
        @bridge.value("version-files"),
      ])
      let v_navigate : @bridge.V = @bridge.value((v_path : @bridge.V) => {
        @bridge.invoke(v_browse_tables.val, [
          v_panel, v_workspace, v_path, v_choose,
        ])
      })
      if @bridge.truth(v_directory) {
        @bridge.checked_call(v_location, "append", [
          @bridge.checked_invoke(v_action.val, [
            @bridge.value("Up one folder"),
            @bridge.value(() => {
              @bridge.invoke(v_navigate, [
                @bridge.call(
                  @bridge.call(
                    @bridge.call(v_directory, "split", [@bridge.value("/")]),
                    "slice",
                    [
                      @bridge.value(0),
                      @bridge.value(-@bridge.number(@bridge.value(1))),
                    ],
                  ),
                  "join",
                  [@bridge.value("/")],
                ),
              ])
            }),
            @bridge.value("chevron-left"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(v_location, "append", [
          @bridge.checked_invoke(v_literal.val, [
            @bridge.value("span"),
            v_directory,
          ]),
        ])
        |> ignore
      } else {
        @bridge.checked_call(v_location, "append", [
          @bridge.checked_invoke(v_el.val, [
            @bridge.value("span"),
            @bridge.value("Root folder"),
          ]),
        ])
        |> ignore
      }
      let v_status : @bridge.V = @bridge.checked_invoke(v_el.val, [
        @bridge.value("span"),
        @bridge.value("Loading…"),
      ])
      @bridge.checked_call(v_status, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      @bridge.checked_call(v_entries, "append", [v_status]) |> ignore
      @bridge.checked_call(v_panel, "replaceChildren", [v_location, v_entries])
      |> ignore
      let v_url : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.value("/api/workspaces/"),
            @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
              v_workspace,
            ]),
          ),
          @bridge.value("/entries?"),
        ),
        @bridge.checked_construct(@bridge.global("URLSearchParams"), [
          @bridge.object([("path", v_directory)]),
        ]),
      )
      match
        @bridge.attempt_async(() => {
          let v_response : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.global("fetch"), [v_url]),
          )
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
            ) {
            return Some(
              @bridge.invalid(
                @bridge.checked_invoke(@bridge.global("Error"), []),
              ),
            )
          }
          let v_files : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_response, "json", []),
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_entries, "parentNode"), v_panel),
              ),
            ) {
            return Some(@bridge.missing)
          }
          let v_items : @bridge.V = @bridge.checked_call(v_files, "filter", [
            @bridge.value((v_file : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_file, "readable"),
                    @bridge.value(false),
                  ),
                ),
                () => {
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_file, "kind"),
                        @bridge.value("Directory"),
                      ),
                    ),
                    () => {
                      @bridge.invoke(v_table_path.val, [
                        @bridge.get(v_file, "path"),
                      ])
                    },
                  )
                },
              )
            }),
          ])
          @bridge.checked_call(v_entries, "replaceChildren", []) |> ignore
          for item_2919 in @bridge.entries(v_items) {
            let v_file : @bridge.V = item_2919
            let v_folder : @bridge.V = @bridge.value(
              @bridge.equal(
                @bridge.get(v_file, "kind"),
                @bridge.value("Directory"),
              ),
            )
            let v_row : @bridge.V = @bridge.checked_invoke(v_action.val, [
              @bridge.value(""),
              @bridge.value(() => {
                if @bridge.truth(v_folder) {
                  @bridge.invoke(v_navigate, [@bridge.get(v_file, "path")])
                } else {
                  @bridge.invoke(v_choose, [@bridge.get(v_file, "path")])
                }
              }),
            ])
            @bridge.put(v_row, "className", @bridge.value("version-file"))
            |> ignore
            @bridge.put(
              v_row,
              "innerHTML",
              @bridge.checked_invoke(@bridge.get(bindings, "iconMarkup"), [
                if @bridge.truth(v_folder) {
                  @bridge.value("folder")
                } else {
                  @bridge.value("files")
                },
              ]),
            )
            |> ignore
            let v_name : @bridge.V = @bridge.checked_call(
              @bridge.checked_call(@bridge.get(v_file, "path"), "split", [
                @bridge.value("/"),
              ]),
              "pop",
              [],
            )
            let v_section : @bridge.V = @bridge.and_then(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_directory)), () =>
                v_folder),
              () => {
                @bridge.checked_call(
                  @bridge.list([
                    @bridge.value("raw"),
                    @bridge.value("wiki"),
                    @bridge.value("inbox"),
                  ]),
                  "includes",
                  [v_name],
                )
              },
            )
            @bridge.checked_call(v_row, "append", [
              if @bridge.truth(v_section) {
                @bridge.checked_invoke(v_el.val, [
                  @bridge.value("span"),
                  @bridge.get(v_file, "display_name"),
                ])
              } else {
                @bridge.checked_invoke(v_literal.val, [
                  @bridge.value("span"),
                  v_name,
                ])
              },
            ])
            |> ignore
            @bridge.put(v_row, "title", @bridge.get(v_file, "path")) |> ignore
            @bridge.put(
              @bridge.get(v_row, "dataset"),
              "i18nPreserve",
              @bridge.value("title"),
            )
            |> ignore
            @bridge.checked_call(v_entries, "append", [v_row]) |> ignore
          }
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_items, "length"))),
            ) {
            @bridge.checked_call(v_entries, "append", [
              @bridge.checked_invoke(v_el.val, [
                @bridge.value("span"),
                @bridge.value("No CSV or TSV files in this folder."),
              ]),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(@bridge.value(!@bridge.truth(v_initial)), () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_panel, "hidden")))
                }),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_method_if(
                        @bridge.get(@bridge.global("document"), "activeElement"),
                        "closest",
                        [@bridge.value("input,textarea")],
                      ),
                    ),
                  )
                },
              ),
            ) {
            @bridge.checked_method_if(
              @bridge.alternative(
                @bridge.checked_call(v_entries, "querySelector", [
                  @bridge.value("button"),
                ]),
                () => {
                  @bridge.checked_call(v_location, "querySelector", [
                    @bridge.value("button"),
                  ])
                },
              ),
              "focus",
              [],
            )
            |> ignore
          }
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => {
          @bridge.put(
            v_status,
            "textContent",
            @bridge.checked_invoke(@bridge.get(bindings, "t"), [
              @bridge.value("Could not load this folder."),
            ]),
          )
          |> ignore
          @bridge.checked_call(v_entries, "replaceChildren", [
            v_status,
            @bridge.checked_invoke(v_action.val, [
              @bridge.value("Retry"),
              @bridge.value(() => @bridge.invoke(v_navigate, [v_directory])),
            ]),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_occurrences.val = @bridge.value((v_text : @bridge.V, arg_1 : @bridge.V) => {
    let v_focus : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    let v_found : @bridge.V = @bridge.list([])
    let mut v_line_number : @bridge.V = @bridge.value(1)
    let mut v_cursor : @bridge.V = @bridge.value(0)
    for
      item_4164 in @bridge.entries(
        @bridge.call(v_text, "matchAll", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\d+(?:\\.\\d+)?"),
            @bridge.value("g"),
          ]),
        ]),
      ) {
      let v_match : @bridge.V = item_4164
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_cursor, @bridge.get(v_match, "index"), "<"),
              ),
            ) {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  v_text,
                  @bridge.text(
                    {
                      let prior = v_cursor
                      ({
                        v_cursor = @bridge.add(v_cursor, @bridge.value(1))
                        v_cursor
                      })
                      |> ignore
                      prior
                    },
                  ),
                ),
                @bridge.value("\n"),
              ),
            ),
          ) {
          ({
            let prior = v_line_number
            ({
              v_line_number = @bridge.add(v_line_number, @bridge.value(1))
              v_line_number
            })
            |> ignore
            prior
          })
          |> ignore
        }
      }
      let v_at : @bridge.V = @bridge.get(v_match, "index")
      let v_start : @bridge.V = @bridge.add(
        @bridge.call(v_text, "lastIndexOf", [@bridge.value("\n"), v_at]),
        @bridge.value(1),
      )
      let v_end : @bridge.V = @bridge.call(v_text, "indexOf", [
        @bridge.value("\n"),
        v_at,
      ])
      let v_line : @bridge.V = @bridge.call(v_text, "slice", [
        v_start,
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_end, @bridge.value(0), "<")),
          ) {
          @bridge.missing
        } else {
          v_end
        },
      ])
      let v_before : @bridge.V = @bridge.call(v_line, "slice", [
        @bridge.value(0),
        @bridge.value(@bridge.number(v_at) - @bridge.number(v_start)),
      ])
      let v_after : @bridge.V = @bridge.call(v_line, "slice", [
        @bridge.add(
          @bridge.value(@bridge.number(v_at) - @bridge.number(v_start)),
          @bridge.get(
            @bridge.get(v_match, @bridge.text(@bridge.value(0))),
            "length",
          ),
        ),
      ])
      let v_exact : @bridge.V = @bridge.and_then(
        @bridge.and_then(@bridge.get(v_focus, "context"), () => {
          @bridge.call(v_line, "includes", [@bridge.get(v_focus, "context")])
        }),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.add(
                @bridge.call(v_line, "indexOf", [
                  @bridge.get(v_focus, "context"),
                ]),
                @bridge.get(v_focus, "offset"),
              ),
              @bridge.value(@bridge.number(v_at) - @bridge.number(v_start)),
            ),
          )
        },
      )
      @bridge.call(v_found, "push", [
        @bridge.object([
          ("at", v_at),
          ("value", @bridge.get(v_match, @bridge.text(@bridge.value(0)))),
          ("before", v_before),
          ("after", v_after),
          ("line", v_line),
          ("exact", v_exact),
          (
            "label",
            @bridge.value(
              "" +
              @bridge.text(v_line_number) +
              " · " +
              @bridge.text(
                @bridge.call(v_before, "slice", [
                  @bridge.value(-@bridge.number(@bridge.value(20))),
                ]),
              ) +
              "【" +
              @bridge.text(@bridge.get(v_match, @bridge.text(@bridge.value(0)))) +
              "】" +
              @bridge.text(
                @bridge.call(v_after, "slice", [
                  @bridge.value(0),
                  @bridge.value(20),
                ]),
              ) +
              "",
            ),
          ),
        ]),
      ])
      |> ignore
    }
    return v_found
  })
  v_column_evidence.val = @bridge.value((
    v_table : @bridge.V,
    v_column : @bridge.V,
    v_row : @bridge.V,
  ) => {
    let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cells : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_value : Ref[@bridge.V] = Ref(@bridge.missing)
    v_rows.val = @bridge.call(@bridge.get(v_table, "rows"), "filter", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.alternative(@bridge.value(!@bridge.truth(v_row)), () => {
          @bridge.value(@bridge.equal(@bridge.get(v_item, "number"), v_row))
        })
      }),
    ])
    v_cells.val = @bridge.call(v_rows.val, "map", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.call(
          @bridge.invoke(@bridge.global("String"), [
            @bridge.or_else(
              @bridge.get(@bridge.get(v_item, "cells"), @bridge.text(v_column)),
              () => @bridge.value(""),
            ),
          ]),
          "trim",
          [],
        )
      }),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_cells.val, "length"))),
          () => {
            @bridge.call(v_cells.val, "some", [
              @bridge.value((v_value : @bridge.V) => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.construct(@bridge.global("RegExp"), [
                        @bridge.value("^[+-]?\\d+(\\.\\d+)?$"),
                        @bridge.value(""),
                      ]),
                      "test",
                      [v_value],
                    ),
                  ),
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.null_value
    }
    let v_scale : @bridge.V = @bridge.call(
      @bridge.global("Math"),
      "max",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_cells.val, "map", [
            @bridge.value((v_value : @bridge.V) => {
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(
                    @bridge.call(v_value, "split", [@bridge.value(".")]),
                    @bridge.text(@bridge.value(1)),
                  ),
                  "length",
                ),
                () => @bridge.value(0),
              )
            }),
          ]),
        ]),
      ]),
    )
    let v_total : @bridge.V = @bridge.call(v_cells.val, "reduce", [
      @bridge.value((v_sum : @bridge.V, v_value : @bridge.V) => {
        let group_5279 : @bridge.V = @bridge.call(v_value, "split", [
          @bridge.value("."),
        ])
        let v_integer : @bridge.V = @bridge.get(group_5279, "0")
        let v_decimal : @bridge.V = @bridge.defaulted(
          @bridge.get(group_5279, "1"),
          () => @bridge.value(""),
        )
        return @bridge.exact(
          v_sum,
          @bridge.invoke(@bridge.global("BigInt"), [
            @bridge.add(
              v_integer,
              @bridge.call(v_decimal, "padEnd", [v_scale, @bridge.value("0")]),
            ),
          ]),
          "+",
        )
      }),
      @bridge.invoke(@bridge.global("BigInt"), [@bridge.value("0")]),
    ])
    let v_digits : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_total,
                @bridge.invoke(@bridge.global("BigInt"), [@bridge.value("0")]),
                "<",
              ),
            ),
          ) {
          @bridge.exact(@bridge.value(0), v_total, "-")
        } else {
          v_total
        },
      ]),
      "padStart",
      [@bridge.add(v_scale, @bridge.value(1)), @bridge.value("0")],
    )
    v_value.val = @bridge.add(
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              v_total,
              @bridge.invoke(@bridge.global("BigInt"), [@bridge.value("0")]),
              "<",
            ),
          ),
        ) {
        @bridge.value("-")
      } else {
        @bridge.value("")
      },
      if @bridge.truth(v_scale) {
        @bridge.add(
          @bridge.add(
            @bridge.call(v_digits, "slice", [
              @bridge.value(0),
              @bridge.value(-@bridge.number(v_scale)),
            ]),
            @bridge.value("."),
          ),
          @bridge.call(v_digits, "slice", [
            @bridge.value(-@bridge.number(v_scale)),
          ]),
        )
      } else {
        v_digits
      },
    )
    return @bridge.object([
      ("value", v_value.val),
      ("column", v_column),
      (
        "header",
        @bridge.get(@bridge.get(v_table, "headers"), @bridge.text(v_column)),
      ),
      ("row", v_row),
      ("cells", v_cells.val),
    ])
  })
  v_compare_proof.val = @bridge.value((
    v_proof : @bridge.V,
    v_source : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_source)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(@bridge.get(v_source, "content"))),
              @bridge.value("string"),
            ),
          )
        }),
      ) {
      return @bridge.value("missing")
    }
    match
      @bridge.attempt(() => {
        let v_table : @bridge.V = @bridge.invoke(v_parse.val, [
          @bridge.get(v_source, "content"),
          @bridge.get(v_proof, "path"),
        ])
        let v_current : @bridge.V = @bridge.invoke(v_column_evidence.val, [
          v_table,
          @bridge.get(v_proof, "column"),
          @bridge.get(v_proof, "row"),
        ])
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_current)), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_current, "header"),
                  @bridge.get(v_proof, "header"),
                ),
              )
            }),
          ) {
          return Some(@bridge.value("changed"))
        }
        return Some(
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_current, "cells"),
                  ]),
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_proof, "cells"),
                  ]),
                ),
              ),
            ) {
            @bridge.value("same")
          } else {
            @bridge.value("changed")
          },
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value("missing")
    }
    @bridge.missing
  })
  v_compare_lines.val = @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
    let v_panel : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("div"),
      @bridge.value(""),
      @bridge.value("version-diff"),
    ])
    let v_a : @bridge.V = @bridge.call(v_left, "split", [@bridge.value("\n")])
    let v_b : @bridge.V = @bridge.call(v_right, "split", [@bridge.value("\n")])
    let mut v_start : @bridge.V = @bridge.value(0)
    let mut v_end : @bridge.V = @bridge.value(0)
    while @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(v_start, @bridge.get(v_a, "length"), "<"),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_a, @bridge.text(v_start)),
                    @bridge.get(v_b, @bridge.text(v_start)),
                  ),
                )
              },
            ),
          ) {
      ({
        let prior = v_start
        ({
          v_start = @bridge.add(v_start, @bridge.value(1))
          v_start
        })
        |> ignore
        prior
      })
      |> ignore
    }
    while @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  v_end,
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "min", [
                        @bridge.get(v_a, "length"),
                        @bridge.get(v_b, "length"),
                      ]),
                    ) -
                    @bridge.number(v_start),
                  ),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_a, "at", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(-@bridge.number(@bridge.value(1))),
                        ) -
                        @bridge.number(v_end),
                      ),
                    ]),
                    @bridge.call(v_b, "at", [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(-@bridge.number(@bridge.value(1))),
                        ) -
                        @bridge.number(v_end),
                      ),
                    ]),
                  ),
                )
              },
            ),
          ) {
      ({
        let prior = v_end
        ({
          v_end = @bridge.add(v_end, @bridge.value(1))
          v_end
        })
        |> ignore
        prior
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_start, @bridge.get(v_a, "length"))),
          () => {
            @bridge.value(@bridge.equal(v_start, @bridge.get(v_b, "length")))
          },
        ),
      ) {
      return @bridge.invoke(v_el.val, [
        @bridge.value("p"),
        @bridge.value("Same content"),
      ])
    }
    @bridge.call(v_panel, "append", [
      @bridge.invoke(v_literal.val, [
        @bridge.value("del"),
        @bridge.call(
          @bridge.call(v_a, "slice", [
            v_start,
            @bridge.value(
              @bridge.number(@bridge.get(v_a, "length")) - @bridge.number(v_end),
            ),
          ]),
          "join",
          [@bridge.value("\n")],
        ),
      ]),
      @bridge.invoke(v_literal.val, [
        @bridge.value("ins"),
        @bridge.call(
          @bridge.call(v_b, "slice", [
            v_start,
            @bridge.value(
              @bridge.number(@bridge.get(v_b, "length")) - @bridge.number(v_end),
            ),
          ]),
          "join",
          [@bridge.value("\n")],
        ),
      ]),
    ])
    |> ignore
    return v_panel
  })
  v_export_copy.val = @bridge.value((v_path : @bridge.V, v_content : @bridge.V) => {
    let v_link : @bridge.V = @bridge.invoke(v_el.val, [@bridge.value("a")])
    @bridge.put(
      v_link,
      "download",
      @bridge.call(@bridge.call(v_path, "split", [@bridge.value("/")]), "pop", []),
    )
    |> ignore
    @bridge.put(
      v_link,
      "href",
      @bridge.call(@bridge.global("URL"), "createObjectURL", [
        @bridge.construct(@bridge.global("Blob"), [
          @bridge.list([v_content]),
          @bridge.object([("type", @bridge.value("text/plain;charset=utf-8"))]),
        ]),
      ]),
    )
    |> ignore
    @bridge.call(v_link, "click", []) |> ignore
    @bridge.invoke(@bridge.global("setTimeout"), [
      @bridge.value(() => {
        @bridge.call(@bridge.global("URL"), "revokeObjectURL", [
          @bridge.get(v_link, "href"),
        ])
      }),
      @bridge.value(30000),
    ])
    |> ignore
    @bridge.missing
  })
  v_source_rows.val = @bridge.value((v_csv : @bridge.V, v_evidence : @bridge.V) => {
    let v_wrapper : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("div"),
      @bridge.value(""),
      @bridge.value("version-rows"),
    ])
    let v_table : @bridge.V = @bridge.invoke(v_el.val, [@bridge.value("table")])
    let v_heading : @bridge.V = @bridge.invoke(v_el.val, [@bridge.value("tr")])
    @bridge.call(
      v_heading,
      "append",
      @bridge.spread([
        @bridge.list([
          @bridge.invoke(v_el.val, [@bridge.value("th"), @bridge.value("#")]),
        ]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(@bridge.get(v_csv, "headers"), "map", [
            @bridge.value((v_label : @bridge.V) => {
              @bridge.invoke(v_literal.val, [@bridge.value("th"), v_label])
            }),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.call(v_table, "append", [v_heading]) |> ignore
    for item_7122 in @bridge.entries(@bridge.get(v_csv, "rows")) {
      let v_item : @bridge.V = item_7122
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_evidence, "row"), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_item, "number"),
                @bridge.get(v_evidence, "row"),
              ),
            )
          }),
        ) {
        continue
      }
      let v_tr : @bridge.V = @bridge.invoke(v_el.val, [@bridge.value("tr")])
      @bridge.call(v_tr, "append", [
        @bridge.invoke(v_literal.val, [
          @bridge.value("td"),
          @bridge.get(v_item, "number"),
        ]),
      ])
      |> ignore
      for
        item_7285 in @bridge.entries(
          @bridge.call(@bridge.get(v_item, "cells"), "entries", []),
        ) {
        let group_7296 : @bridge.V = item_7285
        let v_index : @bridge.V = @bridge.get(group_7296, "0")
        let v_cell : @bridge.V = @bridge.get(group_7296, "1")
        let v_td : @bridge.V = @bridge.invoke(v_literal.val, [
          @bridge.value("td"),
          v_cell,
        ])
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_index, @bridge.get(v_evidence, "column")),
            ),
          ) {
          @bridge.put(v_td, "className", @bridge.value("is-source")) |> ignore
        }
        @bridge.call(v_tr, "append", [v_td]) |> ignore
      }
      @bridge.call(v_table, "append", [v_tr]) |> ignore
    }
    @bridge.call(v_wrapper, "append", [v_table]) |> ignore
    return v_wrapper
  })
  v_request.val = @bridge.value((
    v_workspace : @bridge.V,
    v_path : @bridge.V,
    arg_2 : @bridge.V,
    v_update : @bridge.V,
  ) => {
    let v_id : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    @bridge.promise(() => {
      let v_url : @bridge.V = @bridge.add(
        @bridge.value(
          "/api/workspaces/" +
          @bridge.text(
            @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
              v_workspace,
            ]),
          ) +
          "/versions?",
        ),
        @bridge.checked_construct(@bridge.global("URLSearchParams"), [
          @bridge.object([("path", v_path), ("version", v_id)]),
        ]),
      )
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          v_url,
          if @bridge.truth(v_update) {
            @bridge.object([
              ("method", @bridge.value("POST")),
              (
                "headers",
                @bridge.object([
                  ("Content-Type", @bridge.value("application/json")),
                ]),
              ),
              (
                "body",
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_update,
                ]),
              ),
            ])
          } else {
            @bridge.object([])
          },
        ]),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_response, "status"),
                    @bridge.value(409),
                  ),
                ),
              ) {
              @bridge.value("Document or source changed. Reload before saving.")
            } else {
              @bridge.value(
                "Text unavailable. Choose a saved UTF-8 file up to 512 KiB.",
              )
            },
          ]),
        )
      }
      return @bridge.checked_call(v_response, "json", [])
    })
  })
  v_download_version.val = @bridge.value((
    v_workspace : @bridge.V,
    v_file : @bridge.V,
    v_version : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_data : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_request.val, [
          v_workspace,
          @bridge.get(v_file, "path"),
          @bridge.get(v_version, "id"),
        ]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_data, "version"), "id"),
              @bridge.get(v_version, "id"),
            ),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value("Working copy unavailable"),
          ]),
        )
      }
      @bridge.checked_invoke(v_export_copy.val, [
        @bridge.get(v_file, "path"),
        @bridge.get(v_data, "content"),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_preference_change.val = @bridge.value((
    v_workspace : @bridge.V,
    v_data : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.value("/api/preferences/agent-memory"),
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
                {
                  let object_8488 = @bridge.object([])
                  @bridge.put(object_8488, "workspace_id", v_workspace)
                  |> ignore
                  @bridge.put(
                    object_8488,
                    "expected_revision",
                    @bridge.value(0),
                  )
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_8488, v_data,
                  ])
                  |> ignore
                  object_8488
                },
              ]),
            ),
          ]),
        ]),
      )
      let v_record : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_record, "id"))),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_response, "status"),
                    @bridge.value(409),
                  ),
                ),
              ) {
              @bridge.value("Review the existing rule in Preferences.")
            } else {
              @bridge.value("Preference could not be saved")
            },
          ]),
        )
      }
      return v_record
    })
  })
  // A change is evidence. Only the user's explicit sentence becomes a preference.
  v_revision_rule.val = @bridge.value((
    v_host : @bridge.V,
    v_options : @bridge.V,
    v_version : @bridge.V,
  ) => {
    let v_section : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("details"),
      @bridge.value(""),
      @bridge.value("version-rule"),
    ])
    @bridge.call(v_section, "append", [
      @bridge.invoke(v_el.val, [
        @bridge.value("summary"),
        @bridge.value("Use next time"),
      ]),
    ])
    |> ignore
    let v_form : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("form"),
      @bridge.value(""),
      @bridge.value("version-rule"),
    ])
    let v_label : @bridge.V = @bridge.invoke(v_el.val, [@bridge.value("input")])
    @bridge.put(v_label, "required", @bridge.value(true)) |> ignore
    @bridge.put(v_label, "maxLength", @bridge.value(120)) |> ignore
    @bridge.put(
      v_label,
      "placeholder",
      @bridge.invoke(@bridge.get(bindings, "t"), [
        @bridge.value("Name this rule"),
      ]),
    )
    |> ignore
    @bridge.call(v_label, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.get(v_label, "placeholder"),
    ])
    |> ignore
    let v_rule : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("textarea"),
    ])
    @bridge.put(
      v_rule,
      "placeholder",
      @bridge.invoke(@bridge.get(bindings, "t"), [
        @bridge.value("What should future drafts do?"),
      ]),
    )
    |> ignore
    @bridge.call(v_rule, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.get(v_rule, "placeholder"),
    ])
    |> ignore
    @bridge.put(v_rule, "required", @bridge.value(true)) |> ignore
    @bridge.put(v_rule, "maxLength", @bridge.value(4000)) |> ignore
    let v_status : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("p"),
      @bridge.value(""),
      @bridge.value("status-line"),
    ])
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_preview : @bridge.V = @bridge.invoke(v_literal.val, [
      @bridge.value("p"),
      @bridge.value(""),
    ])
    let v_submit : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("button"),
      @bridge.value("Save for this MoonBook"),
      @bridge.value("primary-button"),
    ])
    @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
    let v_update : @bridge.V = @bridge.value(() => {
      @bridge.put(
        v_preview,
        "textContent",
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_label, "value"), () => {
              @bridge.get(v_rule, "value")
            }),
          ) {
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.call(@bridge.get(v_label, "value"), "trim", []),
            ) +
            " · " +
            @bridge.text(@bridge.call(@bridge.get(v_rule, "value"), "trim", [])) +
            "",
          )
        } else {
          @bridge.value("")
        },
      )
      |> ignore
      @bridge.put(
        v_submit,
        "disabled",
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_label, "value"), "trim", []),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_rule, "value"), "trim", []),
              ),
            )
          },
        ),
      )
      |> ignore
      @bridge.missing
    })
    @bridge.put(v_label, "oninput", @bridge.put(v_rule, "oninput", v_update))
    |> ignore
    @bridge.invoke(v_update, []) |> ignore
    @bridge.call(v_form, "append", [
      @bridge.invoke(v_literal.val, [
        @bridge.value("small"),
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_options, "path")) +
          " · " +
          @bridge.text(@bridge.invoke(v_stamp.val, [v_version])) +
          "",
        ),
      ]),
      v_label,
      v_rule,
      v_preview,
      v_submit,
      v_status,
    ])
    |> ignore
    @bridge.call(v_section, "append", [v_form]) |> ignore
    @bridge.call(v_host, "append", [v_section]) |> ignore
    @bridge.put(
      v_form,
      "onsubmit",
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(@bridge.get(v_submit, "disabled")) {
            return @bridge.missing
          }
          @bridge.put(v_submit, "disabled", @bridge.value(true)) |> ignore
          @bridge.put(
            v_status,
            "textContent",
            @bridge.checked_invoke(@bridge.get(bindings, "t"), [
              @bridge.value("Saving…"),
            ]),
          )
          |> ignore
          match
            @bridge.attempt_async(() => {
              let v_undo : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_record : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_preference_change.val, [
                  @bridge.get(v_options, "workspace"),
                  @bridge.object([
                    ("kind", @bridge.value("convention")),
                    ("scope", @bridge.value("workspace")),
                    ("enabled", @bridge.value(true)),
                    (
                      "label",
                      @bridge.checked_call(
                        @bridge.get(v_label, "value"),
                        "trim",
                        [],
                      ),
                    ),
                    (
                      "detail",
                      @bridge.checked_call(
                        @bridge.get(v_rule, "value"),
                        "trim",
                        [],
                      ),
                    ),
                    (
                      "source",
                      @bridge.object([
                        ("path", @bridge.get(v_options, "path")),
                        ("version_id", @bridge.get(v_version, "id")),
                        ("digest", @bridge.get(v_version, "digest")),
                        ("created_at", @bridge.get(v_version, "created_at")),
                      ]),
                    ),
                  ]),
                ]),
              )
              @bridge.checked_method_if(v_options, "preferencesChanged", [])
              |> ignore
              let v_confirmation : @bridge.V = @bridge.checked_invoke(
                v_el.val,
                [
                  @bridge.value("div"),
                  @bridge.value(""),
                  @bridge.value("version-rule"),
                ],
              )
              v_undo.val = @bridge.checked_invoke(v_action.val, [
                @bridge.value("Undo"),
                @bridge.value(() => {
                  @bridge.promise(() => {
                    @bridge.put(v_undo.val, "disabled", @bridge.value(true))
                    |> ignore
                    match
                      @bridge.attempt_async(() => {
                        @bridge.resolve(
                          @bridge.checked_invoke(v_preference_change.val, [
                            @bridge.get(v_options, "workspace"),
                            @bridge.object([
                              ("action", @bridge.value("forget")),
                              ("id", @bridge.get(v_record, "id")),
                              (
                                "expected_revision",
                                @bridge.get(v_record, "revision"),
                              ),
                            ]),
                          ]),
                        )
                        |> ignore
                        @bridge.checked_method_if(
                          v_options,
                          "preferencesChanged",
                          [],
                        )
                        |> ignore
                        @bridge.checked_call(
                          v_confirmation,
                          "replaceChildren",
                          [
                            @bridge.checked_invoke(v_el.val, [
                              @bridge.value("p"),
                              @bridge.value("Rule removed"),
                            ]),
                          ],
                        )
                        |> ignore
                        None
                      }) {
                      Ok(Some(result)) => return result
                      Ok(None) => ()
                      Err(failure) => {
                        let v_failure : @bridge.V = failure
                        @bridge.put(
                          v_status,
                          "textContent",
                          @bridge.checked_invoke(@bridge.get(bindings, "t"), [
                            @bridge.get(v_failure, "message"),
                          ]),
                        )
                        |> ignore
                        @bridge.put(
                          v_undo.val,
                          "disabled",
                          @bridge.value(false),
                        )
                        |> ignore
                      }
                    }
                    @bridge.missing
                  })
                }),
              ])
              let v_controls : @bridge.V = @bridge.checked_invoke(v_el.val, [
                @bridge.value("div"),
                @bridge.value(""),
                @bridge.value("version-bar"),
              ])
              @bridge.checked_call(v_controls, "append", [
                @bridge.checked_invoke(v_el.val, [
                  @bridge.value("strong"),
                  @bridge.value("Saved for this MoonBook"),
                ]),
                v_undo.val,
              ])
              |> ignore
              @bridge.put(v_status, "textContent", @bridge.value("")) |> ignore
              @bridge.checked_call(v_confirmation, "append", [
                v_controls,
                @bridge.checked_invoke(v_literal.val, [
                  @bridge.value("p"),
                  @bridge.get(v_record, "detail"),
                ]),
                v_status,
              ])
              |> ignore
              @bridge.checked_call(v_section, "replaceWith", [v_confirmation])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_failure : @bridge.V = failure
              @bridge.put(
                v_status,
                "textContent",
                @bridge.checked_invoke(@bridge.get(bindings, "t"), [
                  @bridge.get(v_failure, "message"),
                ]),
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
    @bridge.missing
  })
  v_render_versions.val = @bridge.value((
    v_host : @bridge.V,
    v_options : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_workspace : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_task : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_bar : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_reload : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_error : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_data : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_picker : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_busy : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_save : Ref[@bridge.V] = Ref(@bridge.missing)
      v_save.val = @bridge.value((v_content : @bridge.V, v_proof : @bridge.V) => {
        @bridge.promise(() => {
          if @bridge.truth(v_busy.val) {
            return @bridge.missing
          }
          ({
            v_busy.val = @bridge.value(true)
            v_busy.val
          })
          |> ignore
          @bridge.put(
            v_status.val,
            "textContent",
            @bridge.checked_invoke(@bridge.get(bindings, "t"), [
              @bridge.value("Saving…"),
            ]),
          )
          |> ignore
          {
            defer ({
                v_busy.val = @bridge.value(false)
                v_busy.val
              })
              |> ignore
            match
              @bridge.attempt_async(() => {
                let v_saved : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_request.val, [
                    v_workspace.val,
                    v_path.val,
                    @bridge.value(""),
                    @bridge.object([
                      ("expected_content", @bridge.get(v_data.val, "content")),
                      ("content", v_content),
                      ("proof", v_proof),
                      (
                        "task_id",
                        @bridge.alternative(v_task.val, () => @bridge.value("")),
                      ),
                    ]),
                  ]),
                )
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_host, "isConnected")),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(v_status.val, "isConnected"),
                          ),
                        )
                      },
                    ),
                  ) {
                  return Some(@bridge.missing)
                }
                @bridge.checked_method_if(v_options, "refresh", []) |> ignore
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_saved, "retained")),
                    ),
                  ) {
                  @bridge.put(
                    v_status.val,
                    "textContent",
                    @bridge.checked_invoke(@bridge.get(bindings, "t"), [
                      @bridge.value("File saved. Version not retained."),
                    ]),
                  )
                  |> ignore
                  return Some(@bridge.missing)
                }
                ({
                  let prior = v_generation.val
                  ({
                    v_generation.val = @bridge.add(
                      v_generation.val,
                      @bridge.value(1),
                    )
                    v_generation.val
                  })
                  |> ignore
                  prior
                })
                |> ignore
                @bridge.put(v_picker.val, "disabled", @bridge.value(true))
                |> ignore
                @bridge.checked_call(v_bar.val, "replaceChildren", [
                  @bridge.checked_invoke(v_action.val, [
                    @bridge.value("View versions"),
                    v_reload.val,
                  ]),
                  @bridge.checked_invoke(v_action.val, [
                    @bridge.value("Export selected version"),
                    @bridge.value(() => {
                      @bridge.invoke(v_export_copy.val, [v_path.val, v_content])
                    }),
                    @bridge.value("download"),
                  ]),
                ])
                |> ignore
                @bridge.put(
                  v_status.val,
                  "textContent",
                  @bridge.add(
                    @bridge.add(
                      @bridge.checked_invoke(@bridge.get(bindings, "t"), [
                        @bridge.value("Saved version"),
                      ]),
                      @bridge.value(" · "),
                    ),
                    @bridge.checked_invoke(v_stamp.val, [
                      @bridge.get(v_saved, "version"),
                    ]),
                  ),
                )
                |> ignore
                @bridge.checked_call(v_body.val, "replaceChildren", [
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_data.val, "content"),
                          v_content,
                        ),
                      ),
                    ) {
                    @bridge.checked_invoke(v_literal.val, [
                      @bridge.value("pre"),
                      v_content,
                    ])
                  } else {
                    @bridge.checked_invoke(v_compare_lines.val, [
                      @bridge.get(v_data.val, "content"),
                      v_content,
                    ])
                  },
                ])
                |> ignore
                if @bridge.truth(
                    @bridge.and_then(v_proof, () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_proof, "original"),
                          @bridge.get(v_proof, "passage"),
                        ),
                      )
                    }),
                  ) {
                  @bridge.checked_invoke(v_revision_rule.val, [
                    v_body.val,
                    v_options,
                    @bridge.get(v_saved, "version"),
                  ])
                  |> ignore
                }
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_failure : @bridge.V = failure
                @bridge.checked_invoke(v_error.val, [v_failure]) |> ignore
              }
            }
          }
          @bridge.missing
        })
      })
      let group_11374 : @bridge.V = v_options
      v_workspace.val = @bridge.get(group_11374, "workspace")
      v_path.val = @bridge.get(group_11374, "path")
      let v_run : @bridge.V = @bridge.get(group_11374, "run")
      v_task.val = @bridge.get(group_11374, "task")
      v_status.val = @bridge.checked_invoke(v_el.val, [
        @bridge.value("p"),
        @bridge.value("Loading…"),
        @bridge.value("status-line"),
      ])
      @bridge.checked_call(v_status.val, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      v_bar.val = @bridge.checked_invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value(""),
        @bridge.value("version-bar"),
      ])
      v_body.val = @bridge.checked_invoke(v_el.val, [
        @bridge.value("section"),
        @bridge.value(""),
        @bridge.value("version-body"),
      ])
      v_reload.val = @bridge.value(() => {
        @bridge.invoke(v_render_versions.val, [v_host, v_options])
      })
      @bridge.checked_call(v_host, "replaceChildren", [
        @bridge.checked_invoke(v_literal.val, [
          @bridge.value("strong"),
          v_path.val,
        ]),
        v_bar.val,
        v_status.val,
        v_body.val,
      ])
      |> ignore
      v_error.val = @bridge.value((v_failure : @bridge.V) => {
        @bridge.call(v_status.val, "replaceChildren", [
          @bridge.invoke(v_el.val, [
            @bridge.value("span"),
            @bridge.get(v_failure, "message"),
          ]),
          @bridge.invoke(v_action.val, [
            @bridge.value("Reload"),
            v_reload.val,
            @bridge.value("refresh"),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
      v_data.val = @bridge.missing
      match
        @bridge.attempt_async(() => {
          ({
            v_data.val = @bridge.resolve(
              @bridge.checked_invoke(v_request.val, [
                v_workspace.val,
                v_path.val,
              ]),
            )
            v_data.val
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_failure : @bridge.V = failure
          @bridge.checked_invoke(v_error.val, [v_failure]) |> ignore
          return @bridge.missing
        }
      }
      let v_records : @bridge.V = @bridge.get(v_data.val, "versions")
      let v_has_copy : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.value(@bridge.kind(@bridge.get(v_data.val, "content"))),
          @bridge.value("string"),
        ),
      )
      let v_choices : @bridge.V = @bridge.checked_call(v_records, "map", [
        @bridge.value((v_v : @bridge.V) => {
          @bridge.list([
            @bridge.get(v_v, "id"),
            @bridge.add(
              @bridge.add(
                @bridge.invoke(v_stamp.val, [v_v]),
                @bridge.value(" · "),
              ),
              @bridge.call(@bridge.get(v_v, "digest"), "slice", [
                @bridge.value(0),
                @bridge.value(6),
              ]),
            ),
          ])
        }),
      ])
      if @bridge.truth(v_has_copy) {
        @bridge.checked_call(v_choices, "unshift", [
          @bridge.list([
            @bridge.value(""),
            @bridge.checked_invoke(@bridge.get(bindings, "t"), [
              @bridge.value("Working copy"),
            ]),
          ]),
        ])
        |> ignore
      }
      v_picker.val = @bridge.checked_invoke(v_select.val, [
        @bridge.value("Saved version"),
        v_choices,
      ])
      let v_matched : @bridge.V = @bridge.and_then(v_run, () => {
        @bridge.checked_call(v_records, "find", [
          @bridge.value((v_v : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_v, "run_id"), v_run))
          }),
        ])
      })
      if @bridge.truth(v_matched) {
        @bridge.put(v_picker.val, "value", @bridge.get(v_matched, "id"))
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_options, "version"), () => {
            @bridge.checked_call(v_records, "some", [
              @bridge.value((v_v : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_v, "id"),
                    @bridge.get(v_options, "version"),
                  ),
                )
              }),
            ])
          }),
        ) {
        @bridge.put(v_picker.val, "value", @bridge.get(v_options, "version"))
        |> ignore
      }
      v_generation.val = @bridge.value(0)
      let v_draw : @bridge.V = @bridge.value(() => {
        @bridge.promise(() => {
          let v_proof : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_browse : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_inspect : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_seq : @bridge.V = {
            v_generation.val = @bridge.add(v_generation.val, @bridge.value(1))
            v_generation.val
          }
          let v_id : @bridge.V = @bridge.get(v_picker.val, "value")
          @bridge.checked_call(v_body.val, "replaceChildren", []) |> ignore
          @bridge.checked_call(v_bar.val, "replaceChildren", [v_picker.val])
          |> ignore
          @bridge.put(
            v_status.val,
            "textContent",
            @bridge.checked_invoke(@bridge.get(bindings, "t"), [
              @bridge.value("Loading…"),
            ]),
          )
          |> ignore
          let mut v_selected : @bridge.V = @bridge.missing
          match
            @bridge.attempt_async(() => {
              ({
                v_selected = if @bridge.truth(v_id) {
                  @bridge.resolve(
                    @bridge.checked_invoke(v_request.val, [
                      v_workspace.val,
                      v_path.val,
                      v_id,
                    ]),
                  )
                } else {
                  v_data.val
                }
                v_selected
              })
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_failure : @bridge.V = failure
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_seq, v_generation.val)),
                ) {
                @bridge.checked_invoke(v_error.val, [v_failure]) |> ignore
              }
              return @bridge.missing
            }
          }
          if @bridge.truth(
              @bridge.value(!@bridge.equal(v_seq, v_generation.val)),
            ) {
            return @bridge.missing
          }
          let v_text : @bridge.V = @bridge.get(v_selected, "content")
          @bridge.put(
            v_status.val,
            "textContent",
            if @bridge.truth(@bridge.value(!@bridge.truth(v_has_copy))) {
              @bridge.checked_invoke(@bridge.get(bindings, "t"), [
                @bridge.value("Working copy unavailable"),
              ])
            } else if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(v_run, () => {
                    @bridge.value(!@bridge.truth(v_matched))
                  }),
                  () => @bridge.value(!@bridge.truth(v_id)),
                ),
              ) {
              @bridge.checked_invoke(@bridge.get(bindings, "t"), [
                @bridge.value(
                  "No retained copy for this run. Showing the current file.",
                ),
              ])
            } else {
              @bridge.value("")
            },
          )
          |> ignore
          @bridge.checked_call(v_bar.val, "append", [
            @bridge.checked_invoke(v_action.val, [
              @bridge.value("Export selected version"),
              @bridge.value(() => {
                @bridge.invoke(v_export_copy.val, [v_path.val, v_text])
              }),
              @bridge.value("download"),
            ]),
          ])
          |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_id))) {
            @bridge.checked_call(v_bar.val, "append", [
              @bridge.checked_invoke(v_action.val, [
                @bridge.value("Keep this version"),
                @bridge.value(() => @bridge.invoke(v_save.val, [v_text])),
                @bridge.value("save"),
              ]),
            ])
            |> ignore
          }
          if @bridge.truth(@bridge.and_then(v_id, () => v_has_copy)) {
            let v_compare : @bridge.V = @bridge.checked_invoke(v_el.val, [
              @bridge.value("details"),
            ])
            @bridge.checked_call(v_compare, "append", [
              @bridge.checked_invoke(v_el.val, [
                @bridge.value("summary"),
                @bridge.value("Compare with working copy"),
              ]),
              @bridge.checked_invoke(v_compare_lines.val, [
                v_text,
                @bridge.get(v_data.val, "content"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_body.val, "append", [v_compare]) |> ignore
          }
          let v_can_check : @bridge.V = @bridge.and_then(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_id)), () => {
              @bridge.get(v_options, "editable")
            }),
            () => {
              @bridge.checked_call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^(wiki|inbox)\\/.*\\.(md|markdown)$"),
                  @bridge.value("i"),
                ]),
                "test",
                [v_path.val],
              )
            },
          )
          let v_numbers : @bridge.V = if @bridge.truth(v_can_check) {
            @bridge.checked_invoke(v_occurrences.val, [v_text, v_options])
          } else {
            @bridge.list([])
          }
          let v_focus : @bridge.V = @bridge.alternative(
            @bridge.alternative(
              @bridge.checked_call(v_numbers, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_n, "at"),
                        @bridge.get(v_options, "at"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_n, "value"),
                          @bridge.get(v_options, "number"),
                        ),
                      )
                    },
                  )
                }),
              ]),
              () => {
                @bridge.checked_call(v_numbers, "find", [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.and_then(@bridge.get(v_n, "exact"), () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_n, "value"),
                          @bridge.get(v_options, "number"),
                        ),
                      )
                    })
                  }),
                ])
              },
            ),
            () => {
              @bridge.checked_call(v_numbers, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_n, "value"),
                      @bridge.get(v_options, "number"),
                    ),
                  )
                }),
              ])
            },
          )
          let v_record : @bridge.V = if @bridge.truth(v_focus) {
            @bridge.checked_invoke(v_receipt_for_number.val, [
              v_records, v_focus, v_text,
            ])
          } else {
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_selected, "version"), () => {
                @bridge.checked_call(v_records, "find", [
                  @bridge.value((v_v : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_v, "digest"),
                          @bridge.get(v_data.val, "digest"),
                        ),
                      ),
                      () => @bridge.get(v_v, "proof"),
                    )
                  }),
                ])
              }),
              () => {
                @bridge.checked_call(v_records, "find", [
                  @bridge.value((v_v : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_v, "digest"),
                        @bridge.get(v_data.val, "digest"),
                      ),
                    )
                  }),
                ])
              },
            )
          }
          v_proof.val = @bridge.get(v_record, "proof")
          let mut v_checked_source : @bridge.V = @bridge.missing
          if @bridge.truth(v_proof.val) {
            let group_13978 : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "all", [
                @bridge.list([
                  if @bridge.truth(v_id) {
                    v_selected
                  } else {
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_request.val, [
                        v_workspace.val,
                        v_path.val,
                        @bridge.get(v_record, "id"),
                      ]),
                      "catch",
                      [@bridge.value(() => @bridge.null_value)],
                    )
                  },
                  @bridge.checked_call(
                    @bridge.checked_invoke(v_request.val, [
                      v_workspace.val,
                      @bridge.get(v_proof.val, "path"),
                    ]),
                    "catch",
                    [@bridge.value(() => @bridge.null_value)],
                  ),
                ]),
              ]),
            )
            let v_saved : @bridge.V = @bridge.get(group_13978, "0")
            let v_source : @bridge.V = @bridge.get(group_13978, "1")
            if @bridge.truth(
                @bridge.value(!@bridge.equal(v_seq, v_generation.val)),
              ) {
              return @bridge.missing
            }
            ({
              v_checked_source = v_source
              v_checked_source
            })
            |> ignore
            let v_state : @bridge.V = @bridge.checked_invoke(
              v_compare_proof.val,
              [v_proof.val, v_source],
            )
            let v_evidence : @bridge.V = @bridge.checked_invoke(v_el.val, [
              @bridge.value("details"),
              @bridge.value(""),
              @bridge.value("version-evidence"),
            ])
            @bridge.put(
              v_evidence,
              "open",
              @bridge.alternative(
                @bridge.value(!@bridge.equal(v_state, @bridge.value("same"))),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_options, "number")),
                      ),
                    ),
                  )
                },
              ),
            )
            |> ignore
            @bridge.checked_call(v_evidence, "append", [
              @bridge.checked_invoke(v_el.val, [
                @bridge.value("summary"),
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_state, @bridge.value("same"))),
                  ) {
                  @bridge.value("Source rows unchanged")
                } else if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_state, @bridge.value("changed")),
                    ),
                  ) {
                  @bridge.value("Source changed · review this passage")
                } else {
                  @bridge.value("Source unavailable · not checked")
                },
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_evidence, "append", [
              @bridge.checked_invoke(v_literal.val, [
                @bridge.value("p"),
                @bridge.get(v_proof.val, "passage"),
              ]),
              @bridge.checked_invoke(v_literal.val, [
                @bridge.value("small"),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_proof.val, "path")) +
                  " · " +
                  @bridge.text(@bridge.get(v_proof.val, "header")) +
                  " · " +
                  @bridge.text(@bridge.checked_invoke(v_stamp.val, [v_record])) +
                  "",
                ),
              ]),
            ])
            |> ignore
            if @bridge.truth(@bridge.get(v_saved, "source_content")) {
              let v_csv : @bridge.V = @bridge.checked_invoke(v_parse.val, [
                @bridge.get(v_saved, "source_content"),
                @bridge.get(v_proof.val, "path"),
              ])
              @bridge.checked_call(v_evidence, "append", [
                @bridge.checked_invoke(v_source_rows.val, [v_csv, v_proof.val]),
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_state, @bridge.value("changed")),
                  ),
                ) {
                let v_next : @bridge.V = @bridge.checked_invoke(v_parse.val, [
                  @bridge.get(v_source, "content"),
                  @bridge.get(v_proof.val, "path"),
                ])
                let v_updated : @bridge.V = @bridge.checked_invoke(
                  v_column_evidence.val,
                  [
                    v_next,
                    @bridge.get(v_proof.val, "column"),
                    @bridge.get(v_proof.val, "row"),
                  ],
                )
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_updated, "header"),
                        @bridge.get(v_proof.val, "header"),
                      ),
                    ),
                  ) {
                  @bridge.checked_call(v_evidence, "append", [
                    @bridge.checked_invoke(v_literal.val, [
                      @bridge.value("strong"),
                      @bridge.value(
                        "" +
                        @bridge.text(@bridge.get(v_proof.val, "value")) +
                        " → " +
                        @bridge.text(@bridge.get(v_updated, "value")) +
                        "",
                      ),
                    ]),
                  ])
                  |> ignore
                }
              }
            } else {
              @bridge.checked_call(v_evidence, "append", [
                @bridge.checked_invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value("Source unavailable · not checked"),
                ]),
              ])
              |> ignore
            }
            @bridge.checked_call(v_body.val, "append", [v_evidence]) |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(@bridge.get(v_options, "version"), () => {
                @bridge.value(!@bridge.truth(v_id))
              }),
            ) {
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.checked_invoke(@bridge.get(bindings, "t"), [
                @bridge.value("The saved revision is unavailable."),
              ]),
            )
            |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(v_id, () => {
                  @bridge.get(v_proof.val, "original")
                }),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_proof.val, "original"),
                      @bridge.get(v_proof.val, "passage"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.checked_call(v_body.val, "append", [
              @bridge.checked_invoke(v_compare_lines.val, [
                @bridge.get(v_proof.val, "original"),
                @bridge.get(v_proof.val, "passage"),
              ]),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(v_record, () => {
                  @bridge.alternative(v_id, () => {
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_options, "version")),
                        ),
                        () => @bridge.value(!@bridge.truth(v_run)),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_options, "number")),
                        )
                      },
                    )
                  })
                }),
                () => {
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_proof.val, "original"),
                        @bridge.get(v_proof.val, "passage"),
                      ),
                    ),
                    () => {
                      @bridge.checked_call(v_records, "some", [
                        @bridge.value((v_v : @bridge.V) => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_v, "digest"),
                              @bridge.get(v_record, "digest"),
                            ),
                          )
                        }),
                      ])
                    },
                  )
                },
              ),
            ) {
            @bridge.checked_invoke(v_revision_rule.val, [
              v_body.val,
              v_options,
              v_record,
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_numbers, "length"))),
            ) {
            @bridge.checked_call(v_body.val, "append", [
              @bridge.checked_invoke(v_literal.val, [
                @bridge.value("pre"),
                v_text,
              ]),
            ])
            |> ignore
            return @bridge.missing
          }
          let v_target : @bridge.V = @bridge.checked_invoke(v_select.val, [
            @bridge.value("Number to check"),
            @bridge.checked_call(v_numbers, "map", [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.list([@bridge.get(v_n, "at"), @bridge.get(v_n, "label")])
              }),
            ]),
          ])
          let v_selected_number : @bridge.V = @bridge.alternative(
            @bridge.alternative(v_focus, () => {
              @bridge.checked_call(v_numbers, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_n, "line"),
                          @bridge.get(v_proof.val, "passage"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_n, "value"),
                            @bridge.get(v_proof.val, "value"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.loose_equal(
                            @bridge.get(v_proof.val, "offset"),
                            @bridge.null_value,
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_proof.val, "offset"),
                              @bridge.get(@bridge.get(v_n, "before"), "length"),
                            ),
                          )
                        },
                      )
                    },
                  )
                }),
              ])
            }),
            () => @bridge.get(v_numbers, @bridge.text(@bridge.value(0))),
          )
          @bridge.put(v_target, "value", @bridge.get(v_selected_number, "at"))
          |> ignore
          @bridge.put(
            v_target,
            "onchange",
            @bridge.value(() => {
              let v_next : @bridge.V = @bridge.call(v_numbers, "find", [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_n, "at"),
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.get(v_target, "value"),
                      ]),
                    ),
                  )
                }),
              ])
              return @bridge.invoke(v_render_versions.val, [
                v_host,
                {
                  let object_16264 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_16264, v_options,
                  ])
                  |> ignore
                  @bridge.put(object_16264, "at", @bridge.get(v_next, "at"))
                  |> ignore
                  @bridge.put(
                    object_16264,
                    "number",
                    @bridge.get(v_next, "value"),
                  )
                  |> ignore
                  @bridge.put(
                    object_16264,
                    "context",
                    @bridge.get(v_next, "line"),
                  )
                  |> ignore
                  @bridge.put(
                    object_16264,
                    "offset",
                    @bridge.get(@bridge.get(v_next, "before"), "length"),
                  )
                  |> ignore
                  @bridge.put(object_16264, "version", @bridge.value(""))
                  |> ignore
                  @bridge.put(object_16264, "focusTarget", @bridge.value(true))
                  |> ignore
                  object_16264
                },
              ])
            }),
          )
          |> ignore
          let v_source_input : @bridge.V = @bridge.checked_invoke(v_el.val, [
            @bridge.value("input"),
          ])
          @bridge.checked_call(v_source_input, "setAttribute", [
            @bridge.value("aria-label"),
            @bridge.checked_invoke(@bridge.get(bindings, "t"), [
              @bridge.value("Source table"),
            ]),
          ])
          |> ignore
          @bridge.put(
            v_source_input,
            "placeholder",
            @bridge.checked_invoke(@bridge.get(bindings, "t"), [
              @bridge.value("CSV or TSV path in this MoonBook"),
            ]),
          )
          |> ignore
          let v_recent : @bridge.V = @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.checked_construct(@bridge.global("Set"), [
                  @bridge.checked_call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.list([@bridge.get(v_proof.val, "path")]),
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.alternative(
                            @bridge.get(v_options, "sources"),
                            () => @bridge.list([]),
                          ),
                        ]),
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.checked_call(v_records, "map", [
                            @bridge.value((v_v : @bridge.V) => {
                              @bridge.get(@bridge.get(v_v, "proof"), "path")
                            }),
                          ]),
                        ]),
                      ]),
                    ),
                    "filter",
                    [
                      @bridge.value((v_p : @bridge.V) => {
                        @bridge.and_then(v_p, () => {
                          @bridge.invoke(v_table_path.val, [v_p])
                        })
                      }),
                    ],
                  ),
                ]),
              ]),
            ]),
          )
          let v_list : @bridge.V = @bridge.checked_invoke(v_el.val, [
            @bridge.value("datalist"),
          ])
          @bridge.put(v_list, "id", @bridge.value("work-source-files"))
          |> ignore
          for item_16756 in @bridge.entries(v_recent) {
            let v_value : @bridge.V = item_16756
            let v_option : @bridge.V = @bridge.checked_invoke(v_el.val, [
              @bridge.value("option"),
            ])
            @bridge.put(v_option, "value", v_value) |> ignore
            @bridge.checked_call(v_list, "append", [v_option]) |> ignore
          }
          @bridge.checked_call(v_source_input, "setAttribute", [
            @bridge.value("list"),
            @bridge.get(v_list, "id"),
          ])
          |> ignore
          let v_linked : @bridge.V = @bridge.get(
            @bridge.checked_invoke(v_receipt_for_number.val, [
              v_records, v_selected_number, v_text,
            ]),
            "proof",
          )
          @bridge.put(
            v_source_input,
            "value",
            @bridge.alternative(@bridge.get(v_linked, "path"), () => {
              @bridge.value("")
            }),
          )
          |> ignore
          let v_source_bar : @bridge.V = @bridge.checked_invoke(v_el.val, [
            @bridge.value("div"),
            @bridge.value(""),
            @bridge.value("version-bar"),
          ])
          let v_result : @bridge.V = @bridge.checked_invoke(v_el.val, [
            @bridge.value("div"),
            @bridge.value(""),
            @bridge.value("version-source"),
          ])
          let v_browser : @bridge.V = @bridge.checked_invoke(v_el.val, [
            @bridge.value("div"),
            @bridge.value(""),
            @bridge.value("version-browser"),
          ])
          @bridge.put(v_browser, "hidden", @bridge.value(true)) |> ignore
          let v_check : @bridge.V = @bridge.checked_invoke(v_action.val, [
            @bridge.value("Check source"),
            @bridge.value(() => @bridge.invoke(v_inspect.val, [])),
            @bridge.value("search"),
          ])
          @bridge.put(
            v_check,
            "hidden",
            @bridge.value(!@bridge.truth(@bridge.get(v_source_input, "value"))),
          )
          |> ignore
          let mut v_lookup : @bridge.V = @bridge.value(0)
          let v_toggle_browser : @bridge.V = @bridge.value((
            v_open : @bridge.V,
            arg_1 : @bridge.V,
          ) => {
            let v_initial : @bridge.V = @bridge.defaulted(arg_1, () => {
              @bridge.value(false)
            })
            @bridge.put(
              v_browser,
              "hidden",
              @bridge.value(!@bridge.truth(v_open)),
            )
            |> ignore
            @bridge.call(v_browse.val, "setAttribute", [
              @bridge.value("aria-expanded"),
              @bridge.invoke(@bridge.global("String"), [v_open]),
            ])
            |> ignore
            if @bridge.truth(@bridge.value(!@bridge.truth(v_open))) {
              return @bridge.missing
            }
            let v_parent : @bridge.V = @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.get(v_source_input, "value"), "split", [
                  @bridge.value("/"),
                ]),
                "slice",
                [
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ],
              ),
              "join",
              [@bridge.value("/")],
            )
            return @bridge.invoke(v_browse_tables.val, [
              v_browser,
              v_workspace.val,
              v_parent,
              @bridge.value((v_source_path : @bridge.V) => {
                @bridge.put(v_source_input, "value", v_source_path) |> ignore
                @bridge.put(v_check, "hidden", @bridge.value(false)) |> ignore
                @bridge.call(v_browse.val, "focus", []) |> ignore
                return @bridge.invoke(v_inspect.val, [])
              }),
              v_initial,
            ])
          })
          v_browse.val = @bridge.checked_invoke(v_action.val, [
            @bridge.value("Browse tables"),
            @bridge.value(() => {
              @bridge.invoke(v_toggle_browser, [
                @bridge.get(v_browser, "hidden"),
              ])
            }),
            @bridge.value("folder"),
          ])
          v_inspect.val = @bridge.value((v_initial_source : @bridge.V) => {
            @bridge.promise(() => {
              @bridge.checked_invoke(v_toggle_browser, [@bridge.value(false)])
              |> ignore
              let v_request_id : @bridge.V = {
                v_lookup = @bridge.add(v_lookup, @bridge.value(1))
                v_lookup
              }
              @bridge.checked_call(v_result, "replaceChildren", [
                @bridge.checked_invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value("Loading…"),
                ]),
              ])
              |> ignore
              let v_source_path : @bridge.V = @bridge.get(
                v_source_input, "value",
              )
              match
                @bridge.attempt_async(() => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_invoke(v_table_path.val, [
                            v_source_path,
                          ]),
                        ),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_invoke(@bridge.global("Error"), [
                          @bridge.value("Choose a CSV or TSV source."),
                        ]),
                      ),
                    )
                  }
                  let v_source : @bridge.V = {
                    let check_0 = v_initial_source
                    if @bridge.present(check_0) {
                      check_0
                    } else {
                      @bridge.resolve(
                        @bridge.checked_call(
                          @bridge.checked_invoke(v_request.val, [
                            v_workspace.val,
                            v_source_path,
                          ]),
                          "catch",
                          [@bridge.value(() => @bridge.null_value)],
                        ),
                      )
                    }
                  }
                  if @bridge.truth(
                      @bridge.value(!@bridge.equal(v_request_id, v_lookup)),
                    ) {
                    return Some(@bridge.missing)
                  }
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.value(
                            @bridge.kind(@bridge.get(v_source, "content")),
                          ),
                          @bridge.value("string"),
                        ),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_invoke(@bridge.global("Error"), [
                          @bridge.value(
                            "Source file unavailable. Check the path.",
                          ),
                        ]),
                      ),
                    )
                  }
                  let mut v_csv : @bridge.V = @bridge.missing
                  match
                    @bridge.attempt(() => {
                      ({
                        v_csv = @bridge.invoke(v_parse.val, [
                          @bridge.get(v_source, "content"),
                          v_source_path,
                        ])
                        v_csv
                      })
                      |> ignore
                      None
                    }) {
                    Ok(Some(result)) => return Some(result)
                    Ok(None) => ()
                    Err(_) =>
                      return Some(
                        @bridge.invalid(
                          @bridge.checked_invoke(@bridge.global("Error"), [
                            @bridge.value(
                              "Check the table format, headers and size (up to 100 rows and 32 columns).",
                            ),
                          ]),
                        ),
                      )
                  }
                  let v_column : @bridge.V = @bridge.checked_invoke(
                    v_select.val,
                    [
                      @bridge.value("Column"),
                      @bridge.list(
                        @bridge.spread([
                          @bridge.list([
                            @bridge.list([
                              @bridge.value(""),
                              @bridge.checked_invoke(
                                @bridge.get(bindings, "t"),
                                [@bridge.value("Choose a column")],
                              ),
                            ]),
                          ]),
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.checked_call(
                              @bridge.get(v_csv, "headers"),
                              "map",
                              [
                                @bridge.value((
                                  v_label : @bridge.V,
                                  v_i : @bridge.V,
                                ) => @bridge.list([v_i, v_label])),
                              ],
                            ),
                          ]),
                        ]),
                      ),
                    ],
                  )
                  let v_row : @bridge.V = @bridge.checked_invoke(v_select.val, [
                    @bridge.value("Row or sum"),
                    @bridge.list(
                      @bridge.spread([
                        @bridge.list([
                          @bridge.list([
                            @bridge.value(0),
                            @bridge.checked_invoke(@bridge.get(bindings, "t"), [
                              @bridge.value("Sum of rows"),
                            ]),
                          ]),
                        ]),
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.checked_call(
                            @bridge.get(v_csv, "rows"),
                            "map",
                            [
                              @bridge.value((v_item : @bridge.V) => {
                                @bridge.list([
                                  @bridge.get(v_item, "number"),
                                  @bridge.value(
                                    "#" +
                                    @bridge.text(@bridge.get(v_item, "number")) +
                                    " · " +
                                    @bridge.text(
                                      @bridge.get(
                                        @bridge.get(v_item, "cells"),
                                        @bridge.text(@bridge.value(0)),
                                      ),
                                    ) +
                                    "",
                                  ),
                                ])
                              }),
                            ],
                          ),
                        ]),
                      ]),
                    ),
                  ])
                  let v_numeric : @bridge.V = @bridge.checked_call(
                    @bridge.checked_call(@bridge.get(v_csv, "headers"), "map", [
                      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                        return v_i
                      }),
                    ]),
                    "filter",
                    [
                      @bridge.value((v_i : @bridge.V) => {
                        @bridge.invoke(v_column_evidence.val, [
                          v_csv,
                          v_i,
                          @bridge.value(0),
                        ])
                      }),
                    ],
                  )
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_linked, "path"),
                          v_source_path,
                        ),
                      ),
                    ) {
                    if @bridge.truth(
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(
                                @bridge.get(v_csv, "headers"),
                                @bridge.text(@bridge.get(v_linked, "column")),
                              ),
                              @bridge.get(v_linked, "header"),
                            ),
                          ),
                          () => {
                            @bridge.alternative(
                              @bridge.value(
                                !@bridge.truth(@bridge.get(v_linked, "row")),
                              ),
                              () => {
                                @bridge.checked_call(
                                  @bridge.get(v_csv, "rows"),
                                  "some",
                                  [
                                    @bridge.value((v_item : @bridge.V) => {
                                      @bridge.value(
                                        @bridge.equal(
                                          @bridge.get(v_item, "number"),
                                          @bridge.get(v_linked, "row"),
                                        ),
                                      )
                                    }),
                                  ],
                                )
                              },
                            )
                          },
                        ),
                      ) {
                      @bridge.put(
                        v_column,
                        "value",
                        @bridge.checked_invoke(@bridge.global("String"), [
                          @bridge.get(v_linked, "column"),
                        ]),
                      )
                      |> ignore
                      @bridge.put(
                        v_row,
                        "value",
                        @bridge.checked_invoke(@bridge.global("String"), [
                          @bridge.get(v_linked, "row"),
                        ]),
                      )
                      |> ignore
                    }
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_numeric, "length"),
                          @bridge.value(1),
                        ),
                      ),
                    ) {
                    @bridge.put(
                      v_column,
                      "value",
                      @bridge.checked_invoke(@bridge.global("String"), [
                        @bridge.get(v_numeric, @bridge.text(@bridge.value(0))),
                      ]),
                    )
                    |> ignore
                  }
                  let v_columns : @bridge.V = @bridge.checked_invoke(v_el.val, [
                    @bridge.value("div"),
                    @bridge.value(""),
                    @bridge.value("version-bar"),
                  ])
                  @bridge.checked_call(v_columns, "append", [v_column, v_row])
                  |> ignore
                  let v_changes : @bridge.V = @bridge.checked_invoke(v_el.val, [
                    @bridge.value("div"),
                    @bridge.value(""),
                    @bridge.value("version-changes"),
                  ])
                  @bridge.checked_call(v_result, "replaceChildren", [
                    v_columns, v_changes,
                  ])
                  |> ignore
                  let v_preview : @bridge.V = @bridge.value(() => {
                    let v_number : @bridge.V = v_selected_number
                    let v_index : @bridge.V = if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_column, "value"),
                            @bridge.value(""),
                          ),
                        ),
                      ) {
                      @bridge.value(-@bridge.number(@bridge.value(1)))
                    } else {
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.get(v_column, "value"),
                      ])
                    }
                    @bridge.call(v_changes, "replaceChildren", [
                      @bridge.invoke(v_source_rows.val, [
                        v_csv,
                        @bridge.object([
                          ("column", v_index),
                          (
                            "row",
                            @bridge.invoke(@bridge.global("Number"), [
                              @bridge.get(v_row, "value"),
                            ]),
                          ),
                        ]),
                      ]),
                    ])
                    |> ignore
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.compare(v_index, @bridge.value(0), "<"),
                        ),
                      ) {
                      return @bridge.missing
                    }
                    let v_evidence : @bridge.V = @bridge.invoke(
                      v_column_evidence.val,
                      [
                        v_csv,
                        v_index,
                        @bridge.invoke(@bridge.global("Number"), [
                          @bridge.get(v_row, "value"),
                        ]),
                      ],
                    )
                    if @bridge.truth(@bridge.value(!@bridge.truth(v_evidence))) {
                      @bridge.call(v_changes, "append", [
                        @bridge.invoke(v_el.val, [
                          @bridge.value("p"),
                          @bridge.value(
                            "Choose a numeric cell or a complete numeric column.",
                          ),
                        ]),
                      ])
                      |> ignore
                      return @bridge.missing
                    }
                    let v_proposal : @bridge.V = @bridge.invoke(v_el.val, [
                      @bridge.value("textarea"),
                    ])
                    @bridge.call(v_proposal, "setAttribute", [
                      @bridge.value("aria-label"),
                      @bridge.invoke(@bridge.get(bindings, "t"), [
                        @bridge.value("Revised passage"),
                      ]),
                    ])
                    |> ignore
                    let v_replace : @bridge.V = @bridge.value((
                      v_value : @bridge.V,
                    ) => {
                      @bridge.put(
                        v_proposal,
                        "value",
                        @bridge.add(
                          @bridge.add(@bridge.get(v_number, "before"), v_value),
                          @bridge.get(v_number, "after"),
                        ),
                      )
                      |> ignore
                      @bridge.missing
                    })
                    @bridge.invoke(v_replace, [@bridge.get(v_evidence, "value")])
                    |> ignore
                    let v_buttons : @bridge.V = @bridge.invoke(v_el.val, [
                      @bridge.value("div"),
                      @bridge.value(""),
                      @bridge.value("version-bar"),
                    ])
                    let v_replace_number : @bridge.V = @bridge.invoke(
                      v_action.val,
                      [
                        @bridge.value("Use source value"),
                        @bridge.value(() => {
                          @bridge.invoke(v_replace, [
                            @bridge.get(v_evidence, "value"),
                          ])
                        }),
                      ],
                    )
                    let v_keep_both : @bridge.V = @bridge.invoke(v_action.val, [
                      @bridge.value("Keep both values"),
                      @bridge.value(() => {
                        @bridge.invoke(v_replace, [
                          @bridge.add(
                            @bridge.add(
                              @bridge.add(
                                @bridge.add(
                                  @bridge.add(
                                    @bridge.get(v_number, "value"),
                                    @bridge.value(" ("),
                                  ),
                                  @bridge.get(v_evidence, "header"),
                                ),
                                @bridge.value(" "),
                              ),
                              @bridge.get(v_evidence, "value"),
                            ),
                            @bridge.value(")"),
                          ),
                        ])
                      }),
                    ])
                    @bridge.call(v_buttons, "append", [
                      v_replace_number, v_keep_both,
                    ])
                    |> ignore
                    let v_confirm : @bridge.V = @bridge.invoke(v_action.val, [
                      @bridge.value("Save revision"),
                      @bridge.value(() => {
                        if @bridge.truth(
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.call(
                                  @bridge.get(v_proposal, "value"),
                                  "trim",
                                  [],
                                ),
                              ),
                            ),
                          ) {
                          return @bridge.missing
                        }
                        let v_start : @bridge.V = @bridge.value(
                          @bridge.number(@bridge.get(v_number, "at")) -
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(v_number, "before"),
                              "length",
                            ),
                          ),
                        )
                        let v_next : @bridge.V = @bridge.add(
                          @bridge.add(
                            @bridge.call(v_text, "slice", [
                              @bridge.value(0),
                              v_start,
                            ]),
                            @bridge.get(v_proposal, "value"),
                          ),
                          @bridge.call(v_text, "slice", [
                            @bridge.add(
                              v_start,
                              @bridge.get(
                                @bridge.get(v_number, "line"),
                                "length",
                              ),
                            ),
                          ]),
                        )
                        let v_offset : @bridge.V = if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_proposal, "value"),
                                @bridge.add(
                                  @bridge.add(
                                    @bridge.get(v_number, "before"),
                                    @bridge.get(v_evidence, "value"),
                                  ),
                                  @bridge.get(v_number, "after"),
                                ),
                              ),
                            ),
                          ) {
                          @bridge.get(@bridge.get(v_number, "before"), "length")
                        } else {
                          @bridge.missing
                        }
                        return @bridge.invoke(v_save.val, [
                          v_next,
                          {
                            let object_20853 = @bridge.object([])
                            @bridge.call(@bridge.global("Object"), "assign", [
                              object_20853, v_evidence,
                            ])
                            |> ignore
                            @bridge.put(object_20853, "path", v_source_path)
                            |> ignore
                            @bridge.put(
                              object_20853,
                              "digest",
                              @bridge.get(v_source, "digest"),
                            )
                            |> ignore
                            @bridge.put(
                              object_20853,
                              "passage",
                              @bridge.get(v_proposal, "value"),
                            )
                            |> ignore
                            @bridge.put(
                              object_20853,
                              "original",
                              @bridge.get(v_number, "line"),
                            )
                            |> ignore
                            @bridge.put(object_20853, "offset", v_offset)
                            |> ignore
                            object_20853
                          },
                        ])
                      }),
                    ])
                    @bridge.put(
                      v_confirm,
                      "className",
                      @bridge.value("primary-button"),
                    )
                    |> ignore
                    @bridge.put(
                      v_proposal,
                      "oninput",
                      @bridge.value(() => {
                        @bridge.put(
                          v_confirm,
                          "disabled",
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.get(v_proposal, "value"),
                                "trim",
                                [],
                              ),
                            ),
                          ),
                        )
                        |> ignore
                        @bridge.put(
                          v_confirm,
                          "textContent",
                          @bridge.invoke(@bridge.get(bindings, "t"), [
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_proposal, "value"),
                                    @bridge.get(v_number, "line"),
                                  ),
                                ),
                              ) {
                              @bridge.value("Save source")
                            } else {
                              @bridge.value("Save revision")
                            },
                          ]),
                        )
                        |> ignore
                        @bridge.put(
                          v_replace_number,
                          "hidden",
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_proposal, "value"),
                              @bridge.add(
                                @bridge.add(
                                  @bridge.get(v_number, "before"),
                                  @bridge.get(v_evidence, "value"),
                                ),
                                @bridge.get(v_number, "after"),
                              ),
                            ),
                          ),
                        )
                        |> ignore
                        @bridge.missing
                      }),
                    )
                    |> ignore
                    @bridge.call(v_proposal, "oninput", []) |> ignore
                    @bridge.call(v_replace_number, "addEventListener", [
                      @bridge.value("click"),
                      @bridge.get(v_proposal, "oninput"),
                    ])
                    |> ignore
                    @bridge.call(v_keep_both, "addEventListener", [
                      @bridge.value("click"),
                      @bridge.get(v_proposal, "oninput"),
                    ])
                    |> ignore
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_number, "value"),
                            @bridge.get(v_evidence, "value"),
                          ),
                        ),
                      ) {
                      @bridge.call(v_changes, "append", [
                        @bridge.invoke(v_el.val, [
                          @bridge.value("strong"),
                          @bridge.value("Values match"),
                        ]),
                        v_confirm,
                      ])
                      |> ignore
                    } else {
                      @bridge.call(v_buttons, "prepend", [
                        @bridge.invoke(v_literal.val, [
                          @bridge.value("strong"),
                          @bridge.value(
                            "" +
                            @bridge.text(@bridge.get(v_number, "value")) +
                            " → " +
                            @bridge.text(@bridge.get(v_evidence, "value")) +
                            "",
                          ),
                        ]),
                      ])
                      |> ignore
                      @bridge.call(v_changes, "append", [
                        v_buttons, v_proposal, v_confirm,
                      ])
                      |> ignore
                    }
                    @bridge.missing
                  })
                  @bridge.put(
                    v_column,
                    "onchange",
                    @bridge.put(v_row, "onchange", v_preview),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_preview, []) |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_failure : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.value(@bridge.equal(v_request_id, v_lookup)),
                    ) {
                    @bridge.checked_call(v_result, "replaceChildren", [
                      @bridge.checked_invoke(v_el.val, [
                        @bridge.value("p"),
                        @bridge.get(v_failure, "message"),
                      ]),
                    ])
                    |> ignore
                  }
                }
              }
              @bridge.missing
            })
          })
          @bridge.put(
            v_source_input,
            "oninput",
            @bridge.value(() => {
              ({
                let prior = v_lookup
                ({
                  v_lookup = @bridge.add(v_lookup, @bridge.value(1))
                  v_lookup
                })
                |> ignore
                prior
              })
              |> ignore
              @bridge.put(
                v_check,
                "hidden",
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_source_input, "value")),
                ),
              )
              |> ignore
              @bridge.call(v_result, "replaceChildren", []) |> ignore
              @bridge.invoke(v_toggle_browser, [
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_source_input, "value")),
                ),
                @bridge.value(true),
              ])
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            v_source_input,
            "onkeydown",
            @bridge.value((v_event : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("Enter"),
                    ),
                  ),
                ) {
                @bridge.invoke(v_inspect.val, []) |> ignore
              }
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.checked_call(v_source_bar, "append", [
            v_source_input,
            v_list,
            v_browse.val,
            v_check,
          ])
          |> ignore
          @bridge.checked_call(v_body.val, "append", [
            v_target, v_source_bar, v_browser, v_result,
          ])
          |> ignore
          if @bridge.truth(@bridge.get(v_options, "focusTarget")) {
            @bridge.checked_call(v_target, "focus", []) |> ignore
          }
          if @bridge.truth(@bridge.get(v_source_input, "value")) {
            @bridge.resolve(
              @bridge.checked_invoke(v_inspect.val, [
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_linked, v_proof.val)),
                  ) {
                  v_checked_source
                } else {
                  @bridge.missing
                },
              ]),
            )
            |> ignore
          } else {
            @bridge.resolve(
              @bridge.checked_invoke(v_toggle_browser, [
                @bridge.value(true),
                @bridge.value(true),
              ]),
            )
            |> ignore
          }
          @bridge.missing
        })
      })
      v_busy.val = @bridge.value(false)
      @bridge.put(v_picker.val, "onchange", v_draw) |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_draw, [])) |> ignore
      @bridge.missing
    })
  })
  v_el.val = @bridge.value((
    v_tag : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_label : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
    let v_cls : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_node : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(v_cls) {
      @bridge.put(v_node, "className", v_cls) |> ignore
    }
    @bridge.put(
      v_node,
      "textContent",
      @bridge.invoke(@bridge.get(bindings, "t"), [v_label]),
    )
    |> ignore
    return v_node
  })
  v_literal.val = @bridge.value((v_tag : @bridge.V, v_value : @bridge.V) => {
    let v_node : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "userContent"),
      [@bridge.invoke(v_el.val, [v_tag])],
    )
    @bridge.put(v_node, "textContent", v_value) |> ignore
    return v_node
  })
  v_action.val = @bridge.value((
    v_label : @bridge.V,
    v_click : @bridge.V,
    v_icon : @bridge.V,
  ) => {
    let v_button : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("button"),
      v_label,
      @bridge.value("secondary-button"),
    ])
    @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
    if @bridge.truth(v_icon) {
      @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
        v_button,
        v_icon,
        @bridge.invoke(@bridge.get(bindings, "t"), [v_label]),
      ])
      |> ignore
    }
    @bridge.put(v_button, "onclick", v_click) |> ignore
    return v_button
  })
  v_select.val = @bridge.value((v_label : @bridge.V, v_entries : @bridge.V) => {
    let v_input : @bridge.V = @bridge.invoke(v_el.val, [@bridge.value("select")])
    @bridge.call(v_input, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.invoke(@bridge.get(bindings, "t"), [v_label]),
    ])
    |> ignore
    for item_790 in @bridge.entries(v_entries) {
      let group_801 : @bridge.V = item_790
      let v_key : @bridge.V = @bridge.get(group_801, "0")
      let v_text : @bridge.V = @bridge.get(group_801, "1")
      let v_option : @bridge.V = @bridge.invoke(v_literal.val, [
        @bridge.value("option"),
        v_text,
      ])
      @bridge.put(v_option, "value", v_key) |> ignore
      @bridge.call(v_input, "append", [v_option]) |> ignore
    }
    return v_input
  })
  v_stamp.val = @bridge.value((v_version : @bridge.V) => {
    @bridge.call(
      @bridge.construct(@bridge.global("Date"), [
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(v_version, "created_at"),
        ]),
      ]),
      "toLocaleString",
      [@bridge.invoke(@bridge.get(bindings, "uiLocale"), [])],
    )
  })
  v_table_path.val = @bridge.value((v_path : @bridge.V) => {
    @bridge.call(
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("\\.(csv|tsv)$"),
        @bridge.value("i"),
      ]),
      "test",
      [v_path],
    )
  })
  v_parse.val = @bridge.value((v_data : @bridge.V, v_path : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "parseTaskCsv"), [
      v_data,
      if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("\\.tsv$"),
              @bridge.value("i"),
            ]),
            "test",
            [v_path],
          ),
        ) {
        @bridge.value("\t")
      } else {
        @bridge.value(",")
      },
    ])
  })
  @bridge.object([
    ("occurrences", v_occurrences.val),
    ("columnEvidence", v_column_evidence.val),
    ("compareProof", v_compare_proof.val),
    ("downloadVersion", v_download_version.val),
    ("revisionRule", v_revision_rule.val),
    ("renderVersions", v_render_versions.val),
  ])
}
