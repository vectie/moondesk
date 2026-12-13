///|
/// ui/rabbita-desk/review-workflow-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_review_diff_sections : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_finding_prompt : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_diff_pairs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_json_changes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_changed_tokens : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_agent_prompt : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_states : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_storage_read : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_storage_write : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_add_finding : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_message : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_commit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_repository : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_agent_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_findings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_history : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_threads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_discussions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance_review_workflow : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_review_workflow : Ref[@bridge.V] = Ref(@bridge.missing)
  // Preserve historical line numbers and file boundaries when moving between hunks.
  v_review_diff_sections.val = @bridge.value((v_body : @bridge.V) => {
    let v_files : @bridge.V = @bridge.list([])
    let mut v_file : @bridge.V = @bridge.missing
    let mut v_hunk : @bridge.V = @bridge.missing
    let mut v_old_line : @bridge.V = @bridge.value(0)
    let mut v_new_line : @bridge.V = @bridge.value(0)
    for
      item_316 in @bridge.entries(
        @bridge.call(
          @bridge.invoke(@bridge.global("String"), [
            @bridge.alternative(v_body, () => @bridge.value("")),
          ]),
          "split",
          [@bridge.value("\n")],
        ),
      ) {
      let v_text : @bridge.V = item_316
      if @bridge.truth(
          @bridge.call(v_text, "startsWith", [@bridge.value("diff --git ")]),
        ) {
        ({
          v_file = @bridge.object([
            (
              "title",
              @bridge.alternative(
                @bridge.get(
                  @bridge.call(v_text, "match", [
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value(" b\\/(.+)$"),
                      @bridge.value(""),
                    ]),
                  ]),
                  @bridge.text(@bridge.value(1)),
                ),
                () => @bridge.call(v_text, "slice", [@bridge.value(11)]),
              ),
            ),
            ("previousPath", @bridge.value("")),
            ("hunks", @bridge.list([])),
            ("metadata", @bridge.list([])),
          ])
          v_file
        })
        |> ignore
        @bridge.call(v_files, "push", [v_file]) |> ignore
        ({
          v_hunk = @bridge.null_value
          v_hunk
        })
        |> ignore
      } else if @bridge.truth(
          @bridge.and_then(
            @bridge.call(v_text, "startsWith", [@bridge.value("+++ b/")]),
            () => v_file,
          ),
        ) {
        @bridge.put(
          v_file,
          "title",
          @bridge.call(v_text, "slice", [@bridge.value(6)]),
        )
        |> ignore
      } else if @bridge.truth(
          @bridge.and_then(
            @bridge.call(v_text, "startsWith", [@bridge.value("--- a/")]),
            () => v_file,
          ),
        ) {
        @bridge.put(
          v_file,
          "previousPath",
          @bridge.call(v_text, "slice", [@bridge.value(6)]),
        )
        |> ignore
      } else {
        let v_match : @bridge.V = @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^@@ -(\\d+)(?:,\\d+)? \\+(\\d+)(?:,\\d+)? @@"),
            @bridge.value(""),
          ]),
          "exec",
          [v_text],
        )
        if @bridge.truth(@bridge.and_then(v_match, () => v_file)) {
          ({
            v_old_line = @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_match, @bridge.text(@bridge.value(1))),
            ])
            v_old_line
          })
          |> ignore
          ({
            v_new_line = @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_match, @bridge.text(@bridge.value(2))),
            ])
            v_new_line
          })
          |> ignore
          ({
            v_hunk = @bridge.object([
              ("title", v_text),
              ("rows", @bridge.list([])),
            ])
            v_hunk
          })
          |> ignore
          @bridge.call(@bridge.get(v_file, "hunks"), "push", [v_hunk]) |> ignore
        } else if @bridge.truth(
            @bridge.and_then(v_hunk, () => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^[ +\\-]"),
                  @bridge.value(""),
                ]),
                "test",
                [v_text],
              )
            }),
          ) {
          let v_kind : @bridge.V = if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_text, @bridge.text(@bridge.value(0))),
                  @bridge.value("+"),
                ),
              ),
            ) {
            @bridge.value("added")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_text, @bridge.text(@bridge.value(0))),
                  @bridge.value("-"),
                ),
              ),
            ) {
            @bridge.value("removed")
          } else {
            @bridge.value("context")
          }
          @bridge.call(@bridge.get(v_hunk, "rows"), "push", [
            @bridge.object([
              ("kind", v_kind),
              ("text", @bridge.call(v_text, "slice", [@bridge.value(1)])),
              (
                "old",
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_kind, @bridge.value("added"))),
                  ) {
                  @bridge.value("")
                } else {
                  let prior = v_old_line
                  ({
                    v_old_line = @bridge.add(v_old_line, @bridge.value(1))
                    v_old_line
                  })
                  |> ignore
                  prior
                },
              ),
              (
                "next",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_kind, @bridge.value("removed")),
                    ),
                  ) {
                  @bridge.value("")
                } else {
                  let prior = v_new_line
                  ({
                    v_new_line = @bridge.add(v_new_line, @bridge.value(1))
                    v_new_line
                  })
                  |> ignore
                  prior
                },
              ),
            ]),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(v_file, () => {
                @bridge.value(!@bridge.truth(v_hunk))
              }),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_text, "startsWith", [@bridge.value("---")]),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(@bridge.get(v_file, "metadata"), "push", [v_text])
          |> ignore
        }
      }
    }
    return v_files
  })
  v_review_finding_prompt.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_1401 : @bridge.V = arg_0
    let v_path : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1401, "path"),
      () => @bridge.value(""),
    )
    let v_line : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1401, "line"),
      () => @bridge.value(""),
    )
    let v_body : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1401, "body"),
      () => @bridge.value(""),
    )
    let v_url : @bridge.V = @bridge.defaulted(@bridge.get(group_1401, "url"), () => {
      @bridge.value("")
    })
    let v_revision : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1401, "revision"),
      () => @bridge.value(""),
    )
    return @bridge.value(
      "Address this review finding" +
      @bridge.text(
        if @bridge.truth(v_path) {
          @bridge.value(
            " in " +
            @bridge.text(v_path) +
            "" +
            @bridge.text(
              if @bridge.truth(v_line) {
                @bridge.value(":" + @bridge.text(v_line) + "")
              } else {
                @bridge.value("")
              },
            ) +
            "",
          )
        } else {
          @bridge.value("")
        },
      ) +
      "" +
      @bridge.text(
        if @bridge.truth(v_revision) {
          @bridge.value(" (reviewed revision " + @bridge.text(v_revision) + ")")
        } else {
          @bridge.value("")
        },
      ) +
      ":\n\n" +
      @bridge.text(v_body) +
      "" +
      @bridge.text(
        if @bridge.truth(v_url) {
          @bridge.value("\n\nDiscussion: " + @bridge.text(v_url) + "")
        } else {
          @bridge.value("")
        },
      ) +
      "\n\nInspect the current code, make the appropriate change, and explain how it addresses the finding.",
    )
  })
  v_review_diff_pairs.val = @bridge.value((v_rows : @bridge.V) => {
    let v_pairs : @bridge.V = @bridge.list([])
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_rows, "length"), "<"),
              ),
            ) {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_rows, @bridge.text(v_index)), "kind"),
                @bridge.value("context"),
              ),
            ),
          ) {
          @bridge.call(v_pairs, "push", [
            @bridge.list([
              @bridge.get(v_rows, @bridge.text(v_index)),
              @bridge.get(v_rows, @bridge.text(v_index)),
            ]),
          ])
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
          continue
        }
        let v_removed : @bridge.V = @bridge.list([])
        let v_added : @bridge.V = @bridge.list([])
        while @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(v_index, @bridge.get(v_rows, "length"), "<"),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(v_rows, @bridge.text(v_index)),
                          "kind",
                        ),
                        @bridge.value("context"),
                      ),
                    )
                  },
                ),
              ) {
          let v_row : @bridge.V = @bridge.get(
            v_rows,
            @bridge.text(
              {
                let prior = v_index
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
                prior
              },
            ),
          )
          @bridge.call(
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_row, "kind"),
                    @bridge.value("removed"),
                  ),
                ),
              ) {
              v_removed
            } else {
              v_added
            },
            "push",
            [v_row],
          )
          |> ignore
        }
        let mut v_pair : @bridge.V = @bridge.value(0)
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_pair,
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.get(v_removed, "length"),
                      @bridge.get(v_added, "length"),
                    ]),
                    "<",
                  ),
                ),
              ) {
          @bridge.call(v_pairs, "push", [
            @bridge.list([
              @bridge.alternative(
                @bridge.get(v_removed, @bridge.text(v_pair)),
                () => @bridge.null_value,
              ),
              @bridge.alternative(@bridge.get(v_added, @bridge.text(v_pair)), () => {
                @bridge.null_value
              }),
            ]),
          ])
          |> ignore
          ({
            let prior = v_pair
            ({
              v_pair = @bridge.add(v_pair, @bridge.value(1))
              v_pair
            })
            |> ignore
            prior
          })
          |> ignore
        }
      }
    }
    return v_pairs
  })
  v_review_json_changes.val = @bridge.value((
    v_before : @bridge.V,
    v_after : @bridge.V,
  ) => {
    let v_walk : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_changes : @bridge.V = @bridge.list([])
    v_walk.val = @bridge.value((
      v_left : @bridge.V,
      v_right : @bridge.V,
      v_path : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_left]),
              @bridge.call(@bridge.global("JSON"), "stringify", [v_right]),
            ),
          ),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(@bridge.and_then(v_left, () => v_right), () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(v_left)),
                    @bridge.value("object"),
                  ),
                )
              }),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(v_right)),
                    @bridge.value("object"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.call(@bridge.global("Array"), "isArray", [v_left]),
                  @bridge.call(@bridge.global("Array"), "isArray", [v_right]),
                ),
              )
            },
          ),
        ) {
        for
          item_2633 in @bridge.entries(
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.construct(@bridge.global("Set"), [
                      @bridge.list(
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(@bridge.global("Object"), "keys", [
                              v_left,
                            ]),
                          ]),
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(@bridge.global("Object"), "keys", [
                              v_right,
                            ]),
                          ]),
                        ]),
                      ),
                    ]),
                  ]),
                ]),
              ),
              "sort",
              [],
            ),
          ) {
          let v_key : @bridge.V = item_2633
          @bridge.invoke(v_walk.val, [
            @bridge.get(v_left, @bridge.text(v_key)),
            @bridge.get(v_right, @bridge.text(v_key)),
            @bridge.value(
              "" +
              @bridge.text(v_path) +
              "/" +
              @bridge.text(
                @bridge.call(
                  @bridge.call(v_key, "replaceAll", [
                    @bridge.value("~"),
                    @bridge.value("~0"),
                  ]),
                  "replaceAll",
                  [@bridge.value("/"), @bridge.value("~1")],
                ),
              ) +
              "",
            ),
          ])
          |> ignore
        }
      } else {
        @bridge.call(v_changes, "push", [
          @bridge.object([
            ("path", @bridge.alternative(v_path, () => @bridge.value("/"))),
            (
              "kind",
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_left, @bridge.missing)),
                ) {
                @bridge.value("added")
              } else if @bridge.truth(
                  @bridge.value(@bridge.equal(v_right, @bridge.missing)),
                ) {
                @bridge.value("removed")
              } else {
                @bridge.value("changed")
              },
            ),
            ("before", v_left),
            ("after", v_right),
          ]),
        ])
        |> ignore
      }
      @bridge.missing
    })
    @bridge.invoke(v_walk.val, [
      if @bridge.truth(@bridge.call(v_before, "trim", [])) {
        @bridge.call(@bridge.global("JSON"), "parse", [v_before])
      } else {
        @bridge.missing
      },
      if @bridge.truth(@bridge.call(v_after, "trim", [])) {
        @bridge.call(@bridge.global("JSON"), "parse", [v_after])
      } else {
        @bridge.missing
      },
      @bridge.value(""),
    ])
    |> ignore
    return v_changes
  })
  v_review_changed_tokens.val = @bridge.value((
    v_before : @bridge.V,
    v_after : @bridge.V,
  ) => {
    let v_tokens : @bridge.V = @bridge.value((v_text : @bridge.V) => {
      @bridge.alternative(
        @bridge.call(v_text, "match", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\s+|[\\p{L}\\p{N}_]+|[^\\s\\p{L}\\p{N}_]"),
            @bridge.value("gu"),
          ]),
        ]),
        () => @bridge.list([]),
      )
    })
    let v_left : @bridge.V = @bridge.invoke(v_tokens, [v_before])
    let v_right : @bridge.V = @bridge.invoke(v_tokens, [v_after])
    let mut v_prefix : @bridge.V = @bridge.value(0)
    let mut v_suffix : @bridge.V = @bridge.value(0)
    while @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(v_prefix, @bridge.get(v_left, "length"), "<"),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_prefix,
                      @bridge.get(v_right, "length"),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_left, @bridge.text(v_prefix)),
                    @bridge.get(v_right, @bridge.text(v_prefix)),
                  ),
                )
              },
            ),
          ) {
      ({
        let prior = v_prefix
        ({
          v_prefix = @bridge.add(v_prefix, @bridge.value(1))
          v_prefix
        })
        |> ignore
        prior
      })
      |> ignore
    }
    while @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    v_suffix,
                    @bridge.value(
                      @bridge.number(@bridge.get(v_left, "length")) -
                      @bridge.number(v_prefix),
                    ),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_suffix,
                      @bridge.value(
                        @bridge.number(@bridge.get(v_right, "length")) -
                        @bridge.number(v_prefix),
                      ),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      v_left,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_left, "length")) -
                              @bridge.number(v_suffix),
                            ),
                          ) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    @bridge.get(
                      v_right,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_right, "length")) -
                              @bridge.number(v_suffix),
                            ),
                          ) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                  ),
                )
              },
            ),
          ) {
      ({
        let prior = v_suffix
        ({
          v_suffix = @bridge.add(v_suffix, @bridge.value(1))
          v_suffix
        })
        |> ignore
        prior
      })
      |> ignore
    }
    let v_parts : @bridge.V = @bridge.value((v_values : @bridge.V) => {
      @bridge.list([
        @bridge.call(
          @bridge.call(v_values, "slice", [@bridge.value(0), v_prefix]),
          "join",
          [@bridge.value("")],
        ),
        @bridge.call(
          @bridge.call(v_values, "slice", [
            v_prefix,
            @bridge.value(
              @bridge.number(@bridge.get(v_values, "length")) -
              @bridge.number(v_suffix),
            ),
          ]),
          "join",
          [@bridge.value("")],
        ),
        if @bridge.truth(v_suffix) {
          @bridge.call(
            @bridge.call(v_values, "slice", [
              @bridge.value(-@bridge.number(v_suffix)),
            ]),
            "join",
            [@bridge.value("")],
          )
        } else {
          @bridge.value("")
        },
      ])
    })
    return @bridge.list([
      @bridge.invoke(v_parts, [v_left]),
      @bridge.invoke(v_parts, [v_right]),
    ])
  })
  v_review_agent_prompt.val = @bridge.value((
    v_target : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_value : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
    let v_scope : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.equal(v_target, @bridge.value("working"))),
      ) {
      @bridge.value("the staged and unstaged working-tree changes")
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_target, @bridge.value("branch"))),
      ) {
      @bridge.value(
        "the changes on the current branch compared with " +
        @bridge.text(v_value) +
        "",
      )
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_target, @bridge.value("commit"))),
      ) {
      @bridge.value("commit " + @bridge.text(v_value) + "")
    } else {
      v_value
    }
    return @bridge.value(
      "Review " +
      @bridge.text(v_scope) +
      ". Inspect the relevant code and surrounding behavior. Report actionable findings with severity, file and line, why each matters, and a concrete suggested fix. Do not modify files during this review. Distinguish verified issues from questions, and summarize any important behavior you could not verify.",
    )
  })
  v_button.val = @bridge.value((v_text : @bridge.V, v_action : @bridge.V) => {
    let v_node : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      v_text,
    ])
    @bridge.put(v_node, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_node, "addEventListener", [@bridge.value("click"), v_action])
    |> ignore
    return v_node
  })
  v_storage_read.val = @bridge.value((v_key : @bridge.V) => {
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.alternative(
            @bridge.call(@bridge.global("localStorage"), "getItem", [v_key]),
            () => @bridge.value(""),
          ),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value("")
    }
    @bridge.missing
  })
  v_storage_write.val = @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
    match
      @bridge.attempt(() => {
        (if @bridge.truth(v_value) {
          @bridge.call(@bridge.global("localStorage"), "setItem", [
            v_key, v_value,
          ])
        } else {
          @bridge.call(@bridge.global("localStorage"), "removeItem", [v_key])
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    @bridge.missing
  })
  v_add_finding.val = @bridge.value((
    v_prompt : @bridge.V,
    v_status : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_source : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.object([]))
    let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
    v_workspace_id.val = @bridge.alternative(
      @bridge.alternative(@bridge.get(v_source, "workspaceId"), () => {
        @bridge.get(
          @bridge.get(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value("[data-testid=\"mooncode-center\"]"),
            ]),
            "dataset",
          ),
          "workspaceId",
        )
      }),
      () => @bridge.value(""),
    )
    let v_findings : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "readReviewFindings"),
      [],
    )
    let mut v_finding : @bridge.V = @bridge.call(v_findings, "find", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "workspaceId"),
                v_workspace_id.val,
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_item, "prompt"), v_prompt),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_item, "status"),
                @bridge.value("verified"),
              ),
            )
          },
        )
      }),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_finding))) {
      ({
        v_finding = @bridge.object([
          (
            "id",
            @bridge.call(
              @bridge.get(@bridge.global("globalThis"), "crypto"),
              "randomUUID",
              [],
            ),
          ),
          ("workspaceId", v_workspace_id.val),
          (
            "path",
            @bridge.alternative(@bridge.get(v_source, "path"), () => {
              @bridge.value("")
            }),
          ),
          (
            "revision",
            @bridge.alternative(@bridge.get(v_source, "revision"), () => {
              @bridge.value("")
            }),
          ),
          ("prompt", v_prompt),
          ("status", @bridge.value("draft")),
          (
            "createdAt",
            @bridge.call(
              @bridge.construct(@bridge.global("Date"), []),
              "toISOString",
              [],
            ),
          ),
        ])
        v_finding
      })
      |> ignore
      @bridge.call(v_findings, "push", [v_finding]) |> ignore
      @bridge.invoke(@bridge.get(bindings, "saveReviewFindings"), [v_findings])
      |> ignore
    }
    @bridge.call(@bridge.global("globalThis"), "dispatchEvent", [
      @bridge.construct(@bridge.global("CustomEvent"), [
        @bridge.value("moondesk:add-context"),
        @bridge.object([
          (
            "detail",
            @bridge.object([
              ("kind", @bridge.value("review")),
              ("label", @bridge.value("Review finding")),
              (
                "text",
                @bridge.value(
                  "[Review finding " +
                  @bridge.text(@bridge.get(v_finding, "id")) +
                  "]\n" +
                  @bridge.text(v_prompt) +
                  "",
                ),
              ),
              ("path", @bridge.get(v_finding, "path")),
              ("workspaceId", v_workspace_id.val),
              ("action", @bridge.value("change")),
            ]),
          ),
        ]),
      ]),
    ])
    |> ignore
    @bridge.put(
      v_status,
      "textContent",
      @bridge.value("Finding added to your chat context. Send it when ready."),
    )
    |> ignore
    @bridge.missing
  })
  v_request.val = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
    v_payload : @bridge.V,
  ) => {
    let v_query : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_state, "endpoint")) +
            "?" +
            @bridge.text(
              @bridge.checked_construct(@bridge.global("URLSearchParams"), [
                v_query,
              ]),
            ) +
            "",
          ),
          if @bridge.truth(v_payload) {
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
                  v_payload,
                ]),
              ),
            ])
          } else {
            @bridge.missing
          },
        ]),
      )
      let v_data : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_data, "error"), "message"),
                  () => @bridge.get(v_data, "error"),
                ),
                () => @bridge.get(v_data, "message"),
              ),
              () => @bridge.value("Unable to load review. Try again."),
            ),
          ]),
        )
      }
      return v_data
    })
  })
  v_message.val = @bridge.value((v_state : @bridge.V, v_text : @bridge.V) => {
    @bridge.put(@bridge.get(v_state, "status"), "textContent", v_text) |> ignore
    @bridge.missing
  })
  v_run.val = @bridge.value((v_state : @bridge.V, v_action : @bridge.V) => {
    @bridge.promise(() => {
      match
        @bridge.attempt_async(() => {
          @bridge.resolve(@bridge.checked_invoke(v_action, [])) |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.checked_invoke(v_message.val, [
            v_state,
            @bridge.get(v_error, "message"),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_show_commit.val = @bridge.value((v_state : @bridge.V, v_commit : @bridge.V) => {
    return @bridge.invoke(v_run.val, [
      v_state,
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_mode : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_tokens : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_count : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_view : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_anchors : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_selected : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_navigate : Ref[@bridge.V] = Ref(@bridge.missing)
          v_navigate.val = @bridge.value((v_delta : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_anchors.val, "length")),
                ),
              ) {
              return @bridge.missing
            }
            ({
              v_selected.val = @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.add(v_selected.val, v_delta),
                    @bridge.get(v_anchors.val, "length"),
                  ),
                ) %
                @bridge.number(@bridge.get(v_anchors.val, "length")),
              )
              v_selected.val
            })
            |> ignore
            @bridge.call(
              @bridge.get(v_anchors.val, @bridge.text(v_selected.val)),
              "focus",
              [],
            )
            |> ignore
            @bridge.call(
              @bridge.get(v_anchors.val, @bridge.text(v_selected.val)),
              "scrollIntoView",
              [@bridge.object([("block", @bridge.value("nearest"))])],
            )
            |> ignore
            @bridge.put(
              v_count.val,
              "textContent",
              @bridge.value(
                "Change " +
                @bridge.text(@bridge.add(v_selected.val, @bridge.value(1))) +
                " of " +
                @bridge.text(@bridge.get(v_anchors.val, "length")) +
                "",
              ),
            )
            |> ignore
            @bridge.missing
          })
          v_generation.val = @bridge.put(
            v_state,
            "generation",
            @bridge.add(@bridge.get(v_state, "generation"), @bridge.value(1)),
          )
          @bridge.checked_invoke(v_message.val, [
            v_state,
            @bridge.value("Loading commit changes…"),
          ])
          |> ignore
          let v_result : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_request.val, [
              v_state,
              if @bridge.truth(@bridge.get(v_commit, "finding")) {
                @bridge.object([
                  ("action", @bridge.value("finding-diff")),
                  ("base", @bridge.get(v_commit, "oid")),
                  (
                    "path",
                    @bridge.get(@bridge.get(v_commit, "finding"), "path"),
                  ),
                ])
              } else if @bridge.truth(@bridge.get(v_commit, "base")) {
                @bridge.object([
                  ("action", @bridge.value("compare")),
                  ("base", @bridge.get(v_commit, "base")),
                ])
              } else {
                @bridge.object([
                  ("action", @bridge.value("commit")),
                  ("oid", @bridge.get(v_commit, "oid")),
                ])
              },
            ]),
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  v_generation.val,
                  @bridge.get(v_state, "generation"),
                ),
              ),
            ) {
            return @bridge.missing
          }
          let v_files : @bridge.V = @bridge.checked_invoke(
            v_review_diff_sections.val,
            [@bridge.get(v_result, "body")],
          )
          @bridge.checked_call(
            @bridge.get(v_state, "detail"),
            "replaceChildren",
            [
              @bridge.checked_invoke(v_element.val, [
                @bridge.value("h4"),
                @bridge.get(v_commit, "subject"),
              ]),
              @bridge.checked_invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_commit, "author")) +
                  " · " +
                  @bridge.text(@bridge.get(v_commit, "date")) +
                  " · " +
                  @bridge.text(
                    @bridge.checked_call(
                      @bridge.get(v_commit, "oid"),
                      "slice",
                      [@bridge.value(0), @bridge.value(8)],
                    ),
                  ) +
                  "",
                ),
              ]),
            ],
          )
          |> ignore
          let v_toolbar : @bridge.V = @bridge.checked_invoke(v_element.val, [
            @bridge.value("div"),
            @bridge.value(""),
            @bridge.value("review-workflow-toolbar"),
          ])
          v_mode.val = @bridge.checked_invoke(v_button.val, [
            @bridge.value("Side by side"),
            @bridge.value(() => {
              @bridge.call(@bridge.get(v_view.val, "classList"), "toggle", [
                @bridge.value("split"),
              ])
              |> ignore
              @bridge.put(
                v_mode.val,
                "textContent",
                if @bridge.truth(
                    @bridge.call(
                      @bridge.get(v_view.val, "classList"),
                      "contains",
                      [@bridge.value("split")],
                    ),
                  ) {
                  @bridge.value("Unified")
                } else {
                  @bridge.value("Side by side")
                },
              )
              |> ignore
              @bridge.missing
            }),
          ])
          v_tokens.val = @bridge.checked_invoke(v_button.val, [
            @bridge.value("Highlight changed tokens"),
            @bridge.value(() => {
              @bridge.call(@bridge.get(v_view.val, "classList"), "toggle", [
                @bridge.value("tokens"),
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.call(
                    @bridge.get(v_view.val, "classList"),
                    "contains",
                    [@bridge.value("tokens")],
                  ),
                ) {
                @bridge.call(@bridge.get(v_view.val, "classList"), "add", [
                  @bridge.value("split"),
                ])
                |> ignore
                @bridge.put(v_mode.val, "textContent", @bridge.value("Unified"))
                |> ignore
              }
              @bridge.call(v_tokens.val, "setAttribute", [
                @bridge.value("aria-pressed"),
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.call(
                    @bridge.get(v_view.val, "classList"),
                    "contains",
                    [@bridge.value("tokens")],
                  ),
                ]),
              ])
              |> ignore
              @bridge.missing
            }),
          ])
          @bridge.checked_call(v_tokens.val, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.value("false"),
          ])
          |> ignore
          v_count.val = @bridge.checked_invoke(v_element.val, [
            @bridge.value("span"),
          ])
          v_view.val = @bridge.checked_invoke(v_element.val, [
            @bridge.value("div"),
            @bridge.value(""),
            @bridge.value("review-workflow-diff"),
          ])
          v_anchors.val = @bridge.list([])
          v_selected.val = @bridge.value(0)
          @bridge.checked_call(v_toolbar, "append", [
            @bridge.checked_invoke(v_button.val, [
              @bridge.value("Previous change"),
              @bridge.value(() => {
                @bridge.invoke(v_navigate.val, [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ])
              }),
            ]),
            @bridge.checked_invoke(v_button.val, [
              @bridge.value("Next change"),
              @bridge.value(() => {
                @bridge.invoke(v_navigate.val, [@bridge.value(1)])
              }),
            ]),
            v_mode.val,
            v_tokens.val,
            v_count.val,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(v_state, "detail"), "append", [
            v_toolbar,
            v_view.val,
          ])
          |> ignore
          for item_8351 in @bridge.entries(v_files) {
            let v_file : @bridge.V = item_8351
            let v_heading : @bridge.V = @bridge.checked_invoke(v_element.val, [
              @bridge.value("h5"),
              @bridge.get(v_file, "title"),
            ])
            @bridge.checked_call(v_view.val, "append", [v_heading]) |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(!@bridge.truth(@bridge.get(v_commit, "base"))),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_commit, "finding")),
                      )
                    },
                  ),
                  () => {
                    @bridge.checked_call(
                      @bridge.get(v_file, "title"),
                      "endsWith",
                      [@bridge.value(".json")],
                    )
                  },
                ),
              ) {
              @bridge.checked_call(v_view.val, "append", [
                @bridge.checked_invoke(v_button.val, [
                  @bridge.value("Compare JSON structure"),
                  @bridge.value(() => {
                    @bridge.invoke(v_run.val, [
                      v_state,
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          let v_content : @bridge.V = @bridge.resolve(
                            @bridge.checked_invoke(v_request.val, [
                              v_state,
                              @bridge.object([
                                ("action", @bridge.value("structure")),
                                ("oid", @bridge.get(v_commit, "oid")),
                                ("path", @bridge.get(v_file, "title")),
                                (
                                  "previous_path",
                                  @bridge.get(v_file, "previousPath"),
                                ),
                              ]),
                            ]),
                          )
                          let v_changes : @bridge.V = @bridge.checked_invoke(
                            v_review_json_changes.val,
                            [
                              @bridge.get(v_content, "before"),
                              @bridge.get(v_content, "after"),
                            ],
                          )
                          let v_tree : @bridge.V = @bridge.checked_invoke(
                            v_element.val,
                            [
                              @bridge.value("div"),
                              @bridge.value(""),
                              @bridge.value("review-workflow-structure"),
                            ],
                          )
                          @bridge.checked_call(v_tree, "append", [
                            @bridge.checked_invoke(v_element.val, [
                              @bridge.value("strong"),
                              @bridge.value(
                                "" +
                                @bridge.text(@bridge.get(v_changes, "length")) +
                                " JSON value changes",
                              ),
                            ]),
                          ])
                          |> ignore
                          for item_8968 in @bridge.entries(v_changes) {
                            let v_change : @bridge.V = item_8968
                            @bridge.checked_call(v_tree, "append", [
                              @bridge.checked_invoke(v_element.val, [
                                @bridge.value("pre"),
                                @bridge.value(
                                  "" +
                                  @bridge.text(@bridge.get(v_change, "kind")) +
                                  " " +
                                  @bridge.text(@bridge.get(v_change, "path")) +
                                  "\n− " +
                                  @bridge.text(
                                    @bridge.or_else(
                                      @bridge.checked_call(
                                        @bridge.global("JSON"),
                                        "stringify",
                                        [@bridge.get(v_change, "before")],
                                      ),
                                      () => @bridge.value("(absent)"),
                                    ),
                                  ) +
                                  "\n+ " +
                                  @bridge.text(
                                    @bridge.or_else(
                                      @bridge.checked_call(
                                        @bridge.global("JSON"),
                                        "stringify",
                                        [@bridge.get(v_change, "after")],
                                      ),
                                      () => @bridge.value("(absent)"),
                                    ),
                                  ) +
                                  "",
                                ),
                              ]),
                            ])
                            |> ignore
                          }
                          @bridge.checked_call(v_heading, "after", [v_tree])
                          |> ignore
                          @bridge.checked_invoke(v_message.val, [
                            v_state,
                            @bridge.value(
                              "JSON comparison loaded. Key order and formatting differences are ignored.",
                            ),
                          ])
                          |> ignore
                          @bridge.missing
                        })
                      }),
                    ])
                  }),
                ]),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.get(v_file, "hunks"), "length"),
                  ),
                ),
              ) {
              @bridge.checked_call(v_view.val, "append", [
                @bridge.checked_invoke(v_element.val, [
                  @bridge.value("pre"),
                  @bridge.alternative(
                    @bridge.checked_call(
                      @bridge.get(v_file, "metadata"),
                      "join",
                      [@bridge.value("\n")],
                    ),
                    () => @bridge.value("No text changes"),
                  ),
                ]),
              ])
              |> ignore
            }
            @bridge.checked_call(@bridge.get(v_file, "hunks"), "forEach", [
              @bridge.value((v_hunk : @bridge.V, v_index : @bridge.V) => {
                let v_section : @bridge.V = @bridge.invoke(v_element.val, [
                  @bridge.value("section"),
                  @bridge.value(""),
                  @bridge.value("review-workflow-hunk"),
                ])
                @bridge.put(
                  v_section,
                  "tabIndex",
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                )
                |> ignore
                let v_header : @bridge.V = @bridge.invoke(v_element.val, [
                  @bridge.value("div"),
                  @bridge.value(""),
                  @bridge.value("review-workflow-toolbar"),
                ])
                let v_key : @bridge.V = @bridge.value(
                  "moondesk.review.viewed:" +
                  @bridge.text(@bridge.get(v_state, "workspace")) +
                  ":" +
                  @bridge.text(@bridge.get(v_commit, "oid")) +
                  ":" +
                  @bridge.text(@bridge.get(v_file, "title")) +
                  ":" +
                  @bridge.text(v_index) +
                  "",
                )
                let v_viewed : @bridge.V = @bridge.invoke(v_element.val, [
                  @bridge.value("label"),
                ])
                let v_checkbox : @bridge.V = @bridge.invoke(v_element.val, [
                  @bridge.value("input"),
                ])
                @bridge.put(v_checkbox, "type", @bridge.value("checkbox"))
                |> ignore
                @bridge.put(
                  v_checkbox,
                  "checked",
                  @bridge.value(
                    @bridge.equal(
                      @bridge.invoke(v_storage_read.val, [v_key]),
                      @bridge.value("yes"),
                    ),
                  ),
                )
                |> ignore
                @bridge.call(v_checkbox, "addEventListener", [
                  @bridge.value("change"),
                  @bridge.value(() => {
                    @bridge.invoke(v_storage_write.val, [
                      v_key,
                      if @bridge.truth(@bridge.get(v_checkbox, "checked")) {
                        @bridge.value("yes")
                      } else {
                        @bridge.value("")
                      },
                    ])
                    |> ignore
                    @bridge.call(
                      @bridge.get(v_section, "classList"),
                      "toggle",
                      [
                        @bridge.value("viewed"),
                        @bridge.get(v_checkbox, "checked"),
                      ],
                    )
                    |> ignore
                    @bridge.missing
                  }),
                ])
                |> ignore
                @bridge.call(@bridge.get(v_section, "classList"), "toggle", [
                  @bridge.value("viewed"),
                  @bridge.get(v_checkbox, "checked"),
                ])
                |> ignore
                @bridge.call(v_viewed, "append", [
                  v_checkbox,
                  @bridge.call(@bridge.global("document"), "createTextNode", [
                    @bridge.value("Viewed"),
                  ]),
                ])
                |> ignore
                @bridge.call(v_header, "append", [
                  @bridge.invoke(v_element.val, [
                    @bridge.value("code"),
                    @bridge.get(v_hunk, "title"),
                  ]),
                  v_viewed,
                ])
                |> ignore
                let v_note : @bridge.V = @bridge.invoke(v_element.val, [
                  @bridge.value("textarea"),
                ])
                @bridge.put(v_note, "rows", @bridge.value(2)) |> ignore
                @bridge.put(
                  v_note,
                  "placeholder",
                  @bridge.value("Describe a change to request"),
                )
                |> ignore
                @bridge.call(v_note, "setAttribute", [
                  @bridge.value("aria-label"),
                  @bridge.value(
                    "Finding for " +
                    @bridge.text(@bridge.get(v_file, "title")) +
                    ", " +
                    @bridge.text(@bridge.get(v_hunk, "title")) +
                    "",
                  ),
                ])
                |> ignore
                @bridge.call(v_section, "append", [v_header]) |> ignore
                let v_unified : @bridge.V = @bridge.invoke(v_element.val, [
                  @bridge.value("div"),
                  @bridge.value(""),
                  @bridge.value("review-workflow-unified"),
                ])
                for item_10498 in @bridge.entries(@bridge.get(v_hunk, "rows")) {
                  let v_row : @bridge.V = item_10498
                  let v_line : @bridge.V = @bridge.invoke(v_element.val, [
                    @bridge.value("div"),
                    @bridge.value(""),
                    @bridge.value(
                      "review-workflow-line " +
                      @bridge.text(@bridge.get(v_row, "kind")) +
                      "",
                    ),
                  ])
                  @bridge.call(v_line, "append", [
                    @bridge.invoke(v_element.val, [
                      @bridge.value("span"),
                      @bridge.invoke(@bridge.global("String"), [
                        @bridge.get(v_row, "old"),
                      ]),
                      @bridge.value("old-line"),
                    ]),
                    @bridge.invoke(v_element.val, [
                      @bridge.value("span"),
                      @bridge.invoke(@bridge.global("String"), [
                        @bridge.get(v_row, "next"),
                      ]),
                      @bridge.value("new-line"),
                    ]),
                    @bridge.invoke(v_element.val, [
                      @bridge.value("code"),
                      @bridge.value(
                        "" +
                        @bridge.text(
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_row, "kind"),
                                  @bridge.value("added"),
                                ),
                              ),
                            ) {
                            @bridge.value("+")
                          } else if @bridge.truth(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_row, "kind"),
                                  @bridge.value("removed"),
                                ),
                              ),
                            ) {
                            @bridge.value("-")
                          } else {
                            @bridge.value(" ")
                          },
                        ) +
                        "" +
                        @bridge.text(@bridge.get(v_row, "text")) +
                        "",
                      ),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(v_unified, "append", [v_line]) |> ignore
                }
                let v_split : @bridge.V = @bridge.invoke(v_element.val, [
                  @bridge.value("div"),
                  @bridge.value(""),
                  @bridge.value("review-workflow-split"),
                ])
                for
                  item_10935 in @bridge.entries(
                    @bridge.invoke(v_review_diff_pairs.val, [
                      @bridge.get(v_hunk, "rows"),
                    ]),
                  ) {
                  let group_10946 : @bridge.V = item_10935
                  let v_left : @bridge.V = @bridge.get(group_10946, "0")
                  let v_right : @bridge.V = @bridge.get(group_10946, "1")
                  let v_pair : @bridge.V = @bridge.invoke(v_element.val, [
                    @bridge.value("div"),
                    @bridge.value(""),
                    @bridge.value("review-workflow-pair"),
                  ])
                  let v_changed : @bridge.V = @bridge.invoke(
                    v_review_changed_tokens.val,
                    [
                      @bridge.alternative(@bridge.get(v_left, "text"), () => {
                        @bridge.value("")
                      }),
                      @bridge.alternative(@bridge.get(v_right, "text"), () => {
                        @bridge.value("")
                      }),
                    ],
                  )
                  for
                    item_11152 in @bridge.entries(
                      @bridge.list([
                        @bridge.list([
                          v_left,
                          @bridge.value("old"),
                          @bridge.get(v_changed, @bridge.text(@bridge.value(0))),
                        ]),
                        @bridge.list([
                          v_right,
                          @bridge.value("next"),
                          @bridge.get(v_changed, @bridge.text(@bridge.value(1))),
                        ]),
                      ]),
                    ) {
                    let group_11163 : @bridge.V = item_11152
                    let v_row : @bridge.V = @bridge.get(group_11163, "0")
                    let v_side : @bridge.V = @bridge.get(group_11163, "1")
                    let v_parts : @bridge.V = @bridge.get(group_11163, "2")
                    let v_cell : @bridge.V = @bridge.invoke(v_element.val, [
                      @bridge.value("div"),
                      @bridge.value(""),
                      @bridge.value(
                        "review-workflow-half " +
                        @bridge.text(
                          @bridge.alternative(@bridge.get(v_row, "kind"), () => {
                            @bridge.value("")
                          }),
                        ) +
                        "",
                      ),
                    ])
                    let v_code : @bridge.V = @bridge.invoke(v_element.val, [
                      @bridge.value("code"),
                    ])
                    @bridge.call(v_code, "append", [
                      @bridge.call(
                        @bridge.global("document"),
                        "createTextNode",
                        [@bridge.get(v_parts, @bridge.text(@bridge.value(0)))],
                      ),
                      @bridge.invoke(v_element.val, [
                        @bridge.value("mark"),
                        @bridge.get(v_parts, @bridge.text(@bridge.value(1))),
                      ]),
                      @bridge.call(
                        @bridge.global("document"),
                        "createTextNode",
                        [@bridge.get(v_parts, @bridge.text(@bridge.value(2)))],
                      ),
                    ])
                    |> ignore
                    @bridge.call(v_cell, "append", [
                      @bridge.invoke(v_element.val, [
                        @bridge.value("span"),
                        @bridge.invoke(@bridge.global("String"), [
                          @bridge.or_else(
                            @bridge.get(v_row, @bridge.text(v_side)),
                            () => @bridge.value(""),
                          ),
                        ]),
                      ]),
                      v_code,
                    ])
                    |> ignore
                    @bridge.call(v_pair, "append", [v_cell]) |> ignore
                  }
                  @bridge.call(v_split, "append", [v_pair]) |> ignore
                }
                @bridge.call(v_section, "append", [v_unified, v_split])
                |> ignore
                @bridge.call(v_section, "append", [
                  v_note,
                  @bridge.invoke(v_button.val, [
                    @bridge.value("Ask for this change"),
                    @bridge.value(() => {
                      if @bridge.truth(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.get(v_note, "value"),
                                "trim",
                                [],
                              ),
                            ),
                          ),
                        ) {
                        @bridge.call(v_note, "focus", []) |> ignore
                        return @bridge.missing
                      }
                      @bridge.invoke(v_add_finding.val, [
                        @bridge.invoke(v_review_finding_prompt.val, [
                          @bridge.object([
                            ("path", @bridge.get(v_file, "title")),
                            ("revision", @bridge.get(v_commit, "oid")),
                            (
                              "body",
                              @bridge.value(
                                "" +
                                @bridge.text(@bridge.get(v_hunk, "title")) +
                                "\n" +
                                @bridge.text(@bridge.get(v_note, "value")) +
                                "",
                              ),
                            ),
                          ]),
                        ]),
                        @bridge.get(v_state, "status"),
                        @bridge.object([
                          ("workspaceId", @bridge.get(v_state, "workspace")),
                          ("path", @bridge.get(v_file, "title")),
                          ("revision", @bridge.get(v_commit, "oid")),
                        ]),
                      ])
                      |> ignore
                      @bridge.missing
                    }),
                  ]),
                ])
                |> ignore
                @bridge.call(v_anchors.val, "push", [v_section]) |> ignore
                @bridge.call(v_view.val, "append", [v_section]) |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
          }
          @bridge.checked_call(v_toolbar, "append", [
            @bridge.checked_invoke(v_button.val, [
              @bridge.value("Next unviewed"),
              @bridge.value(() => {
                {
                  let mut v_offset : @bridge.V = @bridge.value(1)
                  while @bridge.truth(
                          @bridge.value(
                            @bridge.compare(
                              v_offset,
                              @bridge.get(v_anchors.val, "length"),
                              "<=",
                            ),
                          ),
                        ) {
                    let v_next : @bridge.V = @bridge.value(
                      @bridge.number(@bridge.add(v_selected.val, v_offset)) %
                      @bridge.number(@bridge.get(v_anchors.val, "length")),
                    )
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(
                              @bridge.get(
                                @bridge.get(v_anchors.val, @bridge.text(v_next)),
                                "classList",
                              ),
                              "contains",
                              [@bridge.value("viewed")],
                            ),
                          ),
                        ),
                      ) {
                      ({
                        v_selected.val = v_next
                        v_selected.val
                      })
                      |> ignore
                      @bridge.invoke(v_navigate.val, [@bridge.value(0)])
                      |> ignore
                      return @bridge.missing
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
                @bridge.invoke(v_message.val, [
                  v_state,
                  @bridge.value("All displayed changes are marked viewed."),
                ])
                |> ignore
                @bridge.missing
              }),
            ]),
          ])
          |> ignore
          @bridge.put(
            v_count.val,
            "textContent",
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_anchors.val, "length")) +
              " changes across " +
              @bridge.text(@bridge.get(v_files, "length")) +
              " files",
            ),
          )
          |> ignore
          let v_position_key : @bridge.V = @bridge.value(
            "moondesk.review.position:" +
            @bridge.text(@bridge.get(v_state, "workspace")) +
            ":" +
            @bridge.text(@bridge.get(v_commit, "oid")) +
            "",
          )
          let mut v_position : @bridge.V = @bridge.object([])
          match
            @bridge.attempt(() => {
              ({
                v_position = @bridge.call(@bridge.global("JSON"), "parse", [
                  @bridge.alternative(
                    @bridge.invoke(v_storage_read.val, [v_position_key]),
                    () => @bridge.value("{}"),
                  ),
                ])
                v_position
              })
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
          @bridge.checked_call(@bridge.get(v_view.val, "classList"), "toggle", [
            @bridge.value("split"),
            @bridge.checked_invoke(@bridge.global("Boolean"), [
              @bridge.get(v_position, "split"),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(v_view.val, "classList"), "toggle", [
            @bridge.value("tokens"),
            @bridge.checked_invoke(@bridge.global("Boolean"), [
              @bridge.get(v_position, "tokens"),
            ]),
          ])
          |> ignore
          @bridge.put(
            v_mode.val,
            "textContent",
            if @bridge.truth(@bridge.get(v_position, "split")) {
              @bridge.value("Unified")
            } else {
              @bridge.value("Side by side")
            },
          )
          |> ignore
          @bridge.checked_call(v_tokens.val, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.checked_invoke(@bridge.global("String"), [
              @bridge.checked_invoke(@bridge.global("Boolean"), [
                @bridge.get(v_position, "tokens"),
              ]),
            ]),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(v_state, "detail"),
            "scrollTop",
            @bridge.alternative(
              @bridge.checked_invoke(@bridge.global("Number"), [
                @bridge.get(v_position, "scrollTop"),
              ]),
              () => @bridge.value(0),
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_state, "detail"),
            "onscroll",
            @bridge.value(() => {
              @bridge.invoke(v_storage_write.val, [
                v_position_key,
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    (
                      "scrollTop",
                      @bridge.get(@bridge.get(v_state, "detail"), "scrollTop"),
                    ),
                    (
                      "split",
                      @bridge.call(
                        @bridge.get(v_view.val, "classList"),
                        "contains",
                        [@bridge.value("split")],
                      ),
                    ),
                    (
                      "tokens",
                      @bridge.call(
                        @bridge.get(v_view.val, "classList"),
                        "contains",
                        [@bridge.value("tokens")],
                      ),
                    ),
                  ]),
                ]),
              ])
            }),
          )
          |> ignore
          @bridge.checked_invoke(v_message.val, [
            v_state,
            if @bridge.truth(@bridge.get(v_files, "length")) {
              if @bridge.truth(@bridge.get(v_commit, "finding")) {
                @bridge.value(
                  "Current file changes since the reviewed revision. Inspect these before marking the finding verified.",
                )
              } else {
                @bridge.value(
                  "Commit changes loaded. This view does not change your working files.",
                )
              }
            } else if @bridge.truth(@bridge.get(v_commit, "finding")) {
              @bridge.value(
                "No changes in this file since the reviewed revision.",
              )
            } else {
              @bridge.value("This comparison has no text changes.")
            },
          ])
          |> ignore
          @bridge.missing
        })
      }),
    ])
  })
  v_load_repository.val = @bridge.value((v_state : @bridge.V) => {
    @bridge.promise(() => {
      let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_branch : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_worktree : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_save : Ref[@bridge.V] = Ref(@bridge.missing)
      v_generation.val = @bridge.put(
        v_state,
        "generation",
        @bridge.add(@bridge.get(v_state, "generation"), @bridge.value(1)),
      )
      @bridge.checked_invoke(v_message.val, [
        v_state,
        @bridge.value("Loading branches and worktrees…"),
      ])
      |> ignore
      let v_data : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_request.val, [
          v_state,
          @bridge.object([("action", @bridge.value("workspace"))]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(v_generation.val, @bridge.get(v_state, "generation")),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.checked_call(@bridge.get(v_state, "list"), "replaceChildren", [])
      |> ignore
      @bridge.checked_call(@bridge.get(v_state, "detail"), "replaceChildren", [
        @bridge.checked_invoke(v_element.val, [
          @bridge.value("h4"),
          @bridge.value(
            "Repository · " +
            @bridge.text(
              @bridge.alternative(
                @bridge.get(@bridge.get(v_data, "repository"), "branch"),
                () => @bridge.value("Detached HEAD"),
              ),
            ) +
            "",
          ),
        ]),
      ])
      |> ignore
      v_branch.val = @bridge.checked_invoke(v_element.val, [
        @bridge.value("select"),
      ])
      @bridge.checked_call(v_branch.val, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Choose branch or comparison base"),
      ])
      |> ignore
      for item_14089 in @bridge.entries(@bridge.get(v_data, "branches")) {
        let v_name : @bridge.V = item_14089
        let v_option : @bridge.V = @bridge.checked_invoke(v_element.val, [
          @bridge.value("option"),
          v_name,
        ])
        @bridge.put(v_option, "value", v_name) |> ignore
        @bridge.checked_call(v_branch.val, "append", [v_option]) |> ignore
      }
      let v_operation : @bridge.V = @bridge.value((
        v_action : @bridge.V,
        v_value : @bridge.V,
      ) => {
        @bridge.promise(() => {
          @bridge.checked_invoke(v_message.val, [
            v_state,
            @bridge.value("Updating repository…"),
          ])
          |> ignore
          let v_result : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_request.val, [
              v_state,
              @bridge.object([]),
              @bridge.object([("action", v_action), ("value", v_value)]),
            ]),
          )
          @bridge.resolve(
            @bridge.checked_invoke(v_load_repository.val, [v_state]),
          )
          |> ignore
          @bridge.checked_invoke(v_message.val, [
            v_state,
            @bridge.alternative(@bridge.get(v_result, "output"), () => {
              @bridge.value("Repository updated")
            }),
          ])
          |> ignore
          @bridge.checked_method_if(
            @bridge.checked_call(@bridge.global("document"), "querySelector", [
              @bridge.value("[data-testid=\"mooncode-git-refresh\"]"),
            ]),
            "click",
            [],
          )
          |> ignore
          @bridge.missing
        })
      })
      @bridge.checked_call(@bridge.get(v_state, "list"), "append", [
        v_branch.val,
        @bridge.checked_invoke(v_button.val, [
          @bridge.value("Compare with this base"),
          @bridge.value(() => {
            @bridge.invoke(v_show_commit.val, [
              v_state,
              @bridge.object([
                ("base", @bridge.get(v_branch.val, "value")),
                ("oid", @bridge.get(v_branch.val, "value")),
                (
                  "subject",
                  @bridge.value(
                    "Changes since " +
                    @bridge.text(@bridge.get(v_branch.val, "value")) +
                    "",
                  ),
                ),
                ("author", @bridge.value("Current branch")),
                ("date", @bridge.value("")),
              ]),
            ])
          }),
        ]),
        @bridge.checked_invoke(v_button.val, [
          @bridge.value("Switch branch"),
          @bridge.value(() => {
            @bridge.invoke(v_run.val, [
              v_state,
              @bridge.value(() => {
                @bridge.invoke(v_operation, [
                  @bridge.value("switch"),
                  @bridge.get(v_branch.val, "value"),
                ])
              }),
            ])
          }),
        ]),
      ])
      |> ignore
      let v_new_branch : @bridge.V = @bridge.checked_invoke(v_element.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_new_branch, "placeholder", @bridge.value("New branch name"))
      |> ignore
      @bridge.checked_call(v_new_branch, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("New branch name"),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(v_state, "list"), "append", [
        v_new_branch,
        @bridge.checked_invoke(v_button.val, [
          @bridge.value("Create and switch branch"),
          @bridge.value(() => {
            @bridge.invoke(v_run.val, [
              v_state,
              @bridge.value(() => {
                @bridge.invoke(v_operation, [
                  @bridge.value("branch"),
                  @bridge.call(@bridge.get(v_new_branch, "value"), "trim", []),
                ])
              }),
            ])
          }),
        ]),
      ])
      |> ignore
      v_worktree.val = @bridge.checked_invoke(v_button.val, [
        @bridge.value("Create isolated worktree"),
        @bridge.value(() => {
          @bridge.invoke(v_run.val, [
            v_state,
            @bridge.value(() => {
              @bridge.promise(() => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.get(v_new_branch, "value"),
                          "trim",
                          [],
                        ),
                      ),
                    ),
                  ) {
                  @bridge.checked_call(v_new_branch, "focus", []) |> ignore
                  return @bridge.missing
                }
                @bridge.put(v_worktree.val, "disabled", @bridge.value(true))
                |> ignore
                @bridge.checked_invoke(v_message.val, [
                  v_state,
                  @bridge.value(
                    "Creating a worktree from the current commit…",
                  ),
                ])
                |> ignore
                {
                  let outcome = @bridge.attempt_async(() => {
                    let v_result : @bridge.V = @bridge.resolve(
                      @bridge.checked_invoke(v_request.val, [
                        v_state,
                        @bridge.object([]),
                        @bridge.object([
                          ("action", @bridge.value("worktree")),
                          (
                            "value",
                            @bridge.checked_call(
                              @bridge.get(v_new_branch, "value"),
                              "trim",
                              [],
                            ),
                          ),
                        ]),
                      ]),
                    )
                    @bridge.resolve(
                      @bridge.checked_invoke(v_load_repository.val, [v_state]),
                    )
                    |> ignore
                    @bridge.checked_invoke(v_message.val, [
                      v_state,
                      @bridge.value(
                        "Worktree created for " +
                        @bridge.text(@bridge.get(v_result, "branch")) +
                        ". Open it below to start coding.",
                      ),
                    ])
                    |> ignore
                    None
                  })
                  @bridge.put(v_worktree.val, "disabled", @bridge.value(false))
                  |> ignore
                  match outcome {
                    Ok(_) => ()
                    Err(cause) => @bridge.throw_error(cause) |> ignore
                  }
                }
                @bridge.missing
              })
            }),
          ])
        }),
      ])
      @bridge.checked_call(@bridge.get(v_state, "list"), "append", [
        v_worktree.val,
        @bridge.checked_invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(
            "An isolated worktree starts from the current commit. Uncommitted edits stay in this book.",
          ),
        ]),
      ])
      |> ignore
      let v_changes : @bridge.V = @bridge.checked_invoke(v_element.val, [
        @bridge.value("section"),
      ])
      @bridge.checked_call(v_changes, "append", [
        @bridge.checked_invoke(v_element.val, [
          @bridge.value("h5"),
          @bridge.value("Stage changes"),
        ]),
      ])
      |> ignore
      for
        item_15841 in @bridge.entries(
          @bridge.alternative(
            @bridge.get(@bridge.get(v_data, "repository"), "changes"),
            () => @bridge.list([]),
          ),
        ) {
        let v_change : @bridge.V = item_15841
        let v_row : @bridge.V = @bridge.checked_invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value(""),
          @bridge.value("review-workflow-toolbar"),
        ])
        @bridge.checked_call(v_row, "append", [
          @bridge.checked_invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.get(v_change, "path"),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_change, "worktree_status"),
                @bridge.value(" "),
              ),
            ),
          ) {
          @bridge.checked_call(v_row, "append", [
            @bridge.checked_invoke(v_button.val, [
              @bridge.value("Stage"),
              @bridge.value(() => {
                @bridge.invoke(v_run.val, [
                  v_state,
                  @bridge.value(() => {
                    @bridge.invoke(v_operation, [
                      @bridge.value("stage"),
                      @bridge.get(v_change, "path"),
                    ])
                  }),
                ])
              }),
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(
                  @bridge.list([@bridge.value(" "), @bridge.value("?")]),
                  "includes",
                  [@bridge.get(v_change, "index_status")],
                ),
              ),
            ),
          ) {
          @bridge.checked_call(v_row, "append", [
            @bridge.checked_invoke(v_button.val, [
              @bridge.value("Unstage"),
              @bridge.value(() => {
                @bridge.invoke(v_run.val, [
                  v_state,
                  @bridge.value(() => {
                    @bridge.invoke(v_operation, [
                      @bridge.value("unstage"),
                      @bridge.get(v_change, "path"),
                    ])
                  }),
                ])
              }),
            ]),
          ])
          |> ignore
        }
        @bridge.checked_call(v_changes, "append", [v_row]) |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.get(@bridge.get(v_data, "repository"), "changes"),
                "length",
              ),
            ),
          ),
        ) {
        @bridge.checked_call(v_changes, "append", [
          @bridge.checked_invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("No uncommitted changes."),
          ]),
        ])
        |> ignore
      }
      let v_commit : @bridge.V = @bridge.checked_invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      @bridge.put(v_commit, "rows", @bridge.value(3)) |> ignore
      @bridge.put(v_commit, "placeholder", @bridge.value("Commit message"))
      |> ignore
      @bridge.checked_call(v_commit, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Commit message for staged changes"),
      ])
      |> ignore
      let v_key : @bridge.V = @bridge.value(
        "moondesk.review.commit:" +
        @bridge.text(@bridge.get(v_state, "workspace")) +
        "",
      )
      @bridge.put(
        v_commit,
        "value",
        @bridge.checked_invoke(v_storage_read.val, [v_key]),
      )
      |> ignore
      @bridge.checked_call(v_commit, "addEventListener", [
        @bridge.value("input"),
        @bridge.value(() => {
          @bridge.invoke(v_storage_write.val, [
            v_key,
            @bridge.get(v_commit, "value"),
          ])
        }),
      ])
      |> ignore
      v_save.val = @bridge.checked_invoke(v_button.val, [
        @bridge.value("Commit staged changes"),
        @bridge.value(() => {
          @bridge.invoke(v_run.val, [
            v_state,
            @bridge.value(() => {
              @bridge.promise(() => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.get(v_commit, "value"),
                          "trim",
                          [],
                        ),
                      ),
                    ),
                  ) {
                  @bridge.checked_call(v_commit, "focus", []) |> ignore
                  return @bridge.missing
                }
                @bridge.put(v_save.val, "disabled", @bridge.value(true))
                |> ignore
                {
                  let outcome = @bridge.attempt_async(() => {
                    let v_result : @bridge.V = @bridge.resolve(
                      @bridge.checked_invoke(v_request.val, [
                        v_state,
                        @bridge.object([]),
                        @bridge.object([
                          ("action", @bridge.value("commit")),
                          ("value", @bridge.get(v_commit, "value")),
                        ]),
                      ]),
                    )
                    @bridge.checked_invoke(v_storage_write.val, [
                      v_key,
                      @bridge.value(""),
                    ])
                    |> ignore
                    @bridge.resolve(
                      @bridge.checked_invoke(v_load_repository.val, [v_state]),
                    )
                    |> ignore
                    @bridge.checked_invoke(v_message.val, [
                      v_state,
                      @bridge.alternative(@bridge.get(v_result, "output"), () => {
                        @bridge.value("Commit created.")
                      }),
                    ])
                    |> ignore
                    @bridge.checked_method_if(
                      @bridge.checked_call(
                        @bridge.global("document"),
                        "querySelector",
                        [
                          @bridge.value(
                            "[data-testid=\"mooncode-git-refresh\"]",
                          ),
                        ],
                      ),
                      "click",
                      [],
                    )
                    |> ignore
                    None
                  })
                  @bridge.put(v_save.val, "disabled", @bridge.value(false))
                  |> ignore
                  match outcome {
                    Ok(_) => ()
                    Err(cause) => @bridge.throw_error(cause) |> ignore
                  }
                }
                @bridge.missing
              })
            }),
          ])
        }),
      ])
      @bridge.checked_call(v_changes, "append", [v_commit, v_save.val])
      |> ignore
      @bridge.checked_call(@bridge.get(v_state, "detail"), "append", [
        v_changes,
        @bridge.checked_invoke(v_element.val, [
          @bridge.value("h5"),
          @bridge.value("Worktrees"),
        ]),
      ])
      |> ignore
      for item_17299 in @bridge.entries(@bridge.get(v_data, "worktrees")) {
        let v_tree : @bridge.V = item_17299
        let v_row : @bridge.V = @bridge.checked_invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value(""),
          @bridge.value("review-workflow-worktree"),
        ])
        @bridge.checked_call(v_row, "append", [
          @bridge.checked_invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_tree, "branch"), () => {
                  @bridge.value("Detached HEAD")
                }),
              ) +
              "" +
              @bridge.text(
                if @bridge.truth(@bridge.get(v_tree, "current")) {
                  @bridge.value(" · current")
                } else {
                  @bridge.value("")
                },
              ) +
              "",
            ),
          ]),
          @bridge.checked_invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.get(v_tree, "path"),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_tree, "workspace_id"), () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_tree, "current")))
            }),
          ) {
          @bridge.checked_call(v_row, "append", [
            @bridge.checked_invoke(v_button.val, [
              @bridge.value("Open book"),
              @bridge.value(() => {
                @bridge.call(@bridge.global("globalThis"), "dispatchEvent", [
                  @bridge.construct(@bridge.global("CustomEvent"), [
                    @bridge.value("moondesk:open-workspace"),
                    @bridge.object([
                      (
                        "detail",
                        @bridge.object([
                          ("workspaceId", @bridge.get(v_tree, "workspace_id")),
                        ]),
                      ),
                    ]),
                  ]),
                ])
              }),
            ]),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_tree, "workspace_id"))),
          ) {
          @bridge.checked_call(v_row, "append", [
            @bridge.checked_invoke(v_element.val, [
              @bridge.value("span"),
              @bridge.value("This worktree is outside the book library."),
            ]),
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(v_state, "detail"), "append", [v_row])
        |> ignore
      }
      @bridge.checked_invoke(v_message.val, [
        v_state,
        @bridge.value(
          "Choose changes to stage, a branch to compare, or a worktree to open.",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_show_agent_review.val = @bridge.value((v_state : @bridge.V) => {
    let v_value : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.put(
      v_state,
      "generation",
      @bridge.add(@bridge.get(v_state, "generation"), @bridge.value(1)),
    )
    |> ignore
    @bridge.call(@bridge.get(v_state, "list"), "replaceChildren", []) |> ignore
    @bridge.call(@bridge.get(v_state, "detail"), "replaceChildren", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h4"),
        @bridge.value("Ask an agent to review"),
      ]),
    ])
    |> ignore
    let v_target : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("select"),
    ])
    @bridge.call(v_target, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Review scope"),
    ])
    |> ignore
    for
      item_18203 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("working"),
            @bridge.value("Working changes"),
          ]),
          @bridge.list([
            @bridge.value("branch"),
            @bridge.value("Current branch against a base"),
          ]),
          @bridge.list([@bridge.value("commit"), @bridge.value("A commit")]),
          @bridge.list([@bridge.value("custom"), @bridge.value("Custom scope")]),
        ]),
      ) {
      let group_18214 : @bridge.V = item_18203
      let v_value : @bridge.V = @bridge.get(group_18214, "0")
      let v_label : @bridge.V = @bridge.get(group_18214, "1")
      let v_option : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("option"),
        v_label,
      ])
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.call(v_target, "append", [v_option]) |> ignore
    }
    v_value.val = @bridge.invoke(v_element.val, [@bridge.value("textarea")])
    @bridge.put(v_value.val, "rows", @bridge.value(3)) |> ignore
    @bridge.put(v_value.val, "disabled", @bridge.value(true)) |> ignore
    @bridge.call(v_value.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Base branch, commit or review instructions"),
    ])
    |> ignore
    @bridge.call(v_target, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        @bridge.put(
          v_value.val,
          "disabled",
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_target, "value"),
              @bridge.value("working"),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          v_value.val,
          "placeholder",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_target, "value"),
                  @bridge.value("branch"),
                ),
              ),
            ) {
            @bridge.value("Base branch, for example main")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_target, "value"),
                  @bridge.value("commit"),
                ),
              ),
            ) {
            @bridge.value("Commit revision")
          } else {
            @bridge.value("Describe files, behavior or questions to review")
          },
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_state, "detail"), "append", [
      v_target,
      v_value.val,
      @bridge.invoke(v_button.val, [
        @bridge.value("Prepare review in chat"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_target, "value"),
                    @bridge.value("working"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.get(v_value.val, "value"), "trim", []),
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(v_value.val, "focus", []) |> ignore
            return @bridge.missing
          }
          @bridge.call(@bridge.global("globalThis"), "dispatchEvent", [
            @bridge.construct(@bridge.global("CustomEvent"), [
              @bridge.value("moondesk:add-context"),
              @bridge.object([
                (
                  "detail",
                  @bridge.object([
                    ("kind", @bridge.value("review")),
                    ("label", @bridge.value("Agent code review")),
                    (
                      "text",
                      @bridge.invoke(v_review_agent_prompt.val, [
                        @bridge.get(v_target, "value"),
                        @bridge.call(
                          @bridge.get(v_value.val, "value"),
                          "trim",
                          [],
                        ),
                      ]),
                    ),
                    ("action", @bridge.value("ask")),
                  ]),
                ),
              ]),
            ]),
          ])
          |> ignore
          @bridge.invoke(v_message.val, [
            v_state,
            @bridge.value(
              "Review scope added to the chat. Send it to start the agent review.",
            ),
          ])
          |> ignore
          @bridge.missing
        }),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_message.val, [
      v_state,
      @bridge.value(
        "Choose what to review. Findings will appear in your coding conversation.",
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_show_findings.val = @bridge.value((v_state : @bridge.V) => {
    @bridge.promise(() => {
      let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
      v_generation.val = @bridge.put(
        v_state,
        "generation",
        @bridge.add(@bridge.get(v_state, "generation"), @bridge.value(1)),
      )
      @bridge.checked_call(@bridge.get(v_state, "list"), "replaceChildren", [
        @bridge.checked_invoke(v_button.val, [
          @bridge.value("Refresh task status"),
          @bridge.value(() => {
            @bridge.invoke(v_run.val, [
              v_state,
              @bridge.value(() => @bridge.invoke(v_show_findings.val, [v_state])),
            ])
          }),
        ]),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(v_state, "detail"), "replaceChildren", [
        @bridge.checked_invoke(v_element.val, [
          @bridge.value("h4"),
          @bridge.value("Findings and follow-up work"),
        ]),
      ])
      |> ignore
      @bridge.checked_invoke(v_message.val, [
        v_state,
        @bridge.value("Reading linked coding tasks…"),
      ])
      |> ignore
      let mut v_findings : @bridge.V = @bridge.checked_call(
        @bridge.checked_invoke(@bridge.get(bindings, "readReviewFindings"), []),
        "filter",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "workspaceId"),
                @bridge.get(v_state, "workspace"),
              ),
            )
          }),
        ],
      )
      let v_conversations : @bridge.V = @bridge.checked_construct(
        @bridge.global("Map"),
        [],
      )
      for
        item_19872 in @bridge.entries(
          @bridge.checked_construct(@bridge.global("Set"), [
            @bridge.checked_call(
              @bridge.checked_call(v_findings, "map", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.get(v_item, "sessionId")
                }),
              ]),
              "filter",
              [@bridge.global("Boolean")],
            ),
          ]),
        ) {
        let v_session : @bridge.V = item_19872
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value(
                  "/api/mooncode/sessions/" +
                  @bridge.text(
                    @bridge.checked_invoke(
                      @bridge.global("encodeURIComponent"),
                      [v_session],
                    ),
                  ) +
                  "/task-controls",
                ),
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
                      @bridge.object([("action", @bridge.value("inspect"))]),
                    ]),
                  ),
                ]),
              ]),
            )
            if @bridge.truth(@bridge.get(v_response, "ok")) {
              @bridge.checked_call(v_conversations, "set", [
                v_session,
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(
                      @bridge.resolve(
                        @bridge.checked_call(v_response, "json", []),
                      ),
                      "context",
                    ),
                    "conversation",
                  ),
                  () => @bridge.list([]),
                ),
              ])
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(v_generation.val, @bridge.get(v_state, "generation")),
          ),
        ) {
        return @bridge.missing
      }
      ({
        v_findings = @bridge.checked_call(v_findings, "map", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.invoke(@bridge.get(bindings, "reconcileReviewFinding"), [
              v_item,
              @bridge.alternative(
                @bridge.call(v_conversations, "get", [
                  @bridge.get(v_item, "sessionId"),
                ]),
                () => @bridge.list([]),
              ),
            ])
          }),
        ])
        v_findings
      })
      |> ignore
      let v_by_id : @bridge.V = @bridge.checked_construct(
        @bridge.global("Map"),
        [
          @bridge.checked_call(v_findings, "map", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.list([@bridge.get(v_item, "id"), v_item])
            }),
          ]),
        ],
      )
      @bridge.checked_invoke(@bridge.get(bindings, "saveReviewFindings"), [
        @bridge.checked_call(
          @bridge.checked_invoke(@bridge.get(bindings, "readReviewFindings"), []),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.alternative(
                @bridge.call(v_by_id, "get", [@bridge.get(v_item, "id")]),
                () => v_item,
              )
            }),
          ],
        ),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_findings, "length"))),
        ) {
        @bridge.checked_call(@bridge.get(v_state, "detail"), "append", [
          @bridge.checked_invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "Use “Ask for this change” on a review note or discussion. Its coding task and resulting file changes will appear here.",
            ),
          ]),
        ])
        |> ignore
      }
      for item_20853 in @bridge.entries(v_findings) {
        let v_finding : @bridge.V = item_20853
        let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_card : @bridge.V = @bridge.checked_invoke(v_element.val, [
          @bridge.value("section"),
          @bridge.value(""),
          @bridge.value("review-workflow-thread"),
        ])
        @bridge.checked_call(v_card, "append", [
          @bridge.checked_invoke(v_element.val, [
            @bridge.value("h5"),
            @bridge.alternative(@bridge.get(v_finding, "path"), () => {
              @bridge.value("Review follow-up")
            }),
          ]),
          @bridge.checked_invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.get(v_finding, "prompt"),
          ]),
        ])
        |> ignore
        v_status.val = if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_finding, "status"),
                @bridge.value("verified"),
              ),
            ),
          ) {
          @bridge.value("Verified by you")
        } else if @bridge.truth(@bridge.get(v_finding, "commandId")) {
          @bridge.value(
            "Task " +
            @bridge.text(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.kind(@bridge.get(v_finding, "taskStatus")),
                      ),
                      @bridge.value("string"),
                    ),
                  ),
                ) {
                @bridge.get(v_finding, "taskStatus")
              } else {
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_finding, "taskStatus"),
                ])
              },
            ) +
            "",
          )
        } else if @bridge.truth(@bridge.get(v_finding, "sessionId")) {
          @bridge.value(
            "Submitted · waiting for the conversation to record this turn",
          )
        } else {
          @bridge.value("Added to draft · send it from chat to start")
        }
        @bridge.checked_call(v_card, "append", [
          @bridge.checked_invoke(v_element.val, [
            @bridge.value("strong"),
            v_status.val,
          ]),
        ])
        |> ignore
        if @bridge.truth(@bridge.get(v_finding, "commandId")) {
          @bridge.checked_call(v_card, "append", [
            @bridge.checked_invoke(v_element.val, [
              @bridge.value("small"),
              @bridge.value(
                "Turn " + @bridge.text(@bridge.get(v_finding, "commandId")) + "",
              ),
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_finding, "taskAnswer")) {
          let v_answer : @bridge.V = @bridge.checked_invoke(v_element.val, [
            @bridge.value("details"),
          ])
          @bridge.checked_call(v_answer, "append", [
            @bridge.checked_invoke(v_element.val, [
              @bridge.value("summary"),
              @bridge.value("Agent response"),
            ]),
            @bridge.checked_invoke(v_element.val, [
              @bridge.value("p"),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.kind(@bridge.get(v_finding, "taskAnswer")),
                      ),
                      @bridge.value("string"),
                    ),
                  ),
                ) {
                @bridge.get(v_finding, "taskAnswer")
              } else {
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_finding, "taskAnswer"),
                ])
              },
            ]),
          ])
          |> ignore
          @bridge.checked_call(v_card, "append", [v_answer]) |> ignore
        }
        if @bridge.truth(@bridge.get(v_finding, "sessionId")) {
          @bridge.checked_call(v_card, "append", [
            @bridge.checked_invoke(v_button.val, [
              @bridge.value("Open coding conversation"),
              @bridge.value(() => {
                @bridge.call(@bridge.global("globalThis"), "dispatchEvent", [
                  @bridge.construct(@bridge.global("CustomEvent"), [
                    @bridge.value("moondesk:open-code-session"),
                    @bridge.object([
                      (
                        "detail",
                        @bridge.object([
                          ("sessionId", @bridge.get(v_finding, "sessionId")),
                        ]),
                      ),
                    ]),
                  ]),
                ])
              }),
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_finding, "path"), () => {
              @bridge.checked_call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^[a-f0-9]{40}$"),
                  @bridge.value(""),
                ]),
                "test",
                [@bridge.get(v_finding, "revision")],
              )
            }),
          ) {
          @bridge.checked_call(v_card, "append", [
            @bridge.checked_invoke(v_button.val, [
              @bridge.value("Inspect resulting file changes"),
              @bridge.value(() => {
                @bridge.invoke(v_show_commit.val, [
                  v_state,
                  @bridge.object([
                    ("oid", @bridge.get(v_finding, "revision")),
                    ("subject", @bridge.get(v_finding, "path")),
                    (
                      "author",
                      @bridge.value(
                        "Current file compared with reviewed revision",
                      ),
                    ),
                    ("date", @bridge.value("")),
                    ("finding", v_finding),
                  ]),
                ])
              }),
            ]),
          ])
          |> ignore
        }
        @bridge.checked_call(v_card, "append", [
          @bridge.checked_invoke(v_button.val, [
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_finding, "status"),
                    @bridge.value("verified"),
                  ),
                ),
              ) {
              @bridge.value("Reopen finding")
            } else {
              @bridge.value("Mark verified after review")
            },
            @bridge.value(() => {
              @bridge.invoke(@bridge.get(bindings, "saveReviewFindings"), [
                @bridge.call(
                  @bridge.invoke(@bridge.get(bindings, "readReviewFindings"), []),
                  "map",
                  [
                    @bridge.value((v_item : @bridge.V) => {
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_item, "id"),
                              @bridge.get(v_finding, "id"),
                            ),
                          ),
                        ) {
                        let object_22436 = @bridge.object([])
                        @bridge.call(@bridge.global("Object"), "assign", [
                          object_22436, v_item,
                        ])
                        |> ignore
                        @bridge.put(
                          object_22436,
                          "status",
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_finding, "status"),
                                  @bridge.value("verified"),
                                ),
                              ),
                            ) {
                            @bridge.value("submitted")
                          } else {
                            @bridge.value("verified")
                          },
                        )
                        |> ignore
                        object_22436
                      } else {
                        v_item
                      }
                    }),
                  ],
                ),
              ])
              |> ignore
              @bridge.invoke(v_run.val, [
                v_state,
                @bridge.value(() => {
                  @bridge.invoke(v_show_findings.val, [v_state])
                }),
              ])
              |> ignore
              @bridge.missing
            }),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_state, "detail"), "append", [v_card])
        |> ignore
      }
      @bridge.checked_invoke(v_message.val, [
        v_state,
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_findings, "length")) +
          " findings. Task status comes from the coding conversation; verification is your review decision.",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_load_history.val = @bridge.value((v_state : @bridge.V, arg_1 : @bridge.V) => {
    let v_append : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    @bridge.promise(() => {
      let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.checked_invoke(v_message.val, [
        v_state,
        @bridge.value("Loading repository history…"),
      ])
      |> ignore
      v_generation.val = @bridge.put(
        v_state,
        "generation",
        @bridge.add(@bridge.get(v_state, "generation"), @bridge.value(1)),
      )
      let v_result : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_request.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("history")),
            (
              "offset",
              if @bridge.truth(v_append) {
                @bridge.get(v_state, "offset")
              } else {
                @bridge.value(0)
              },
            ),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(v_generation.val, @bridge.get(v_state, "generation")),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.put(
        v_state,
        "commits",
        if @bridge.truth(v_append) {
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(v_state, "commits"),
              ]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(v_result, "commits"),
              ]),
            ]),
          )
        } else {
          @bridge.get(v_result, "commits")
        },
      )
      |> ignore
      if @bridge.truth(@bridge.value(!@bridge.truth(v_append))) {
        @bridge.checked_call(
          @bridge.get(v_state, "detail"),
          "replaceChildren",
          [
            @bridge.checked_invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("Choose a commit to review its changes."),
            ]),
          ],
        )
        |> ignore
      }
      @bridge.put(v_state, "offset", @bridge.get(v_result, "next_offset"))
      |> ignore
      let v_filter : @bridge.V = @bridge.checked_invoke(v_element.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_filter, "type", @bridge.value("search")) |> ignore
      @bridge.put(v_filter, "placeholder", @bridge.value("Find a commit"))
      |> ignore
      @bridge.checked_call(v_filter, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Find a loaded commit by message, author or revision"),
      ])
      |> ignore
      let v_list : @bridge.V = @bridge.checked_invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value(""),
        @bridge.value("review-workflow-commits"),
      ])
      let v_render : @bridge.V = @bridge.value(() => {
        let v_query : @bridge.V = @bridge.call(
          @bridge.call(@bridge.get(v_filter, "value"), "trim", []),
          "toLowerCase",
          [],
        )
        @bridge.call(
          v_list,
          "replaceChildren",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(
                @bridge.call(@bridge.get(v_state, "commits"), "filter", [
                  @bridge.value((v_c : @bridge.V) => {
                    @bridge.call(
                      @bridge.call(
                        @bridge.value(
                          "" +
                          @bridge.text(@bridge.get(v_c, "subject")) +
                          " " +
                          @bridge.text(@bridge.get(v_c, "author")) +
                          " " +
                          @bridge.text(@bridge.get(v_c, "oid")) +
                          "",
                        ),
                        "toLowerCase",
                        [],
                      ),
                      "includes",
                      [v_query],
                    )
                  }),
                ]),
                "map",
                [
                  @bridge.value((v_commit : @bridge.V) => {
                    let v_item : @bridge.V = @bridge.invoke(v_button.val, [
                      @bridge.value(""),
                      @bridge.value(() => {
                        @bridge.invoke(v_show_commit.val, [v_state, v_commit])
                      }),
                    ])
                    @bridge.call(v_item, "append", [
                      @bridge.invoke(v_element.val, [
                        @bridge.value("strong"),
                        @bridge.get(v_commit, "subject"),
                      ]),
                      @bridge.invoke(v_element.val, [
                        @bridge.value("span"),
                        @bridge.value(
                          "" +
                          @bridge.text(
                            @bridge.call(
                              @bridge.get(v_commit, "oid"),
                              "slice",
                              [@bridge.value(0), @bridge.value(8)],
                            ),
                          ) +
                          " · " +
                          @bridge.text(@bridge.get(v_commit, "author")) +
                          " · " +
                          @bridge.text(
                            @bridge.call(
                              @bridge.get(v_commit, "date"),
                              "slice",
                              [@bridge.value(0), @bridge.value(10)],
                            ),
                          ) +
                          "",
                        ),
                      ]),
                    ])
                    |> ignore
                    return v_item
                  }),
                ],
              ),
            ]),
          ]),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(v_list, "childElementCount")),
            ),
          ) {
          @bridge.call(v_list, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("No matching commits in the loaded history."),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      })
      @bridge.checked_call(v_filter, "addEventListener", [
        @bridge.value("input"),
        v_render,
      ])
      |> ignore
      @bridge.checked_invoke(v_render, []) |> ignore
      @bridge.checked_call(@bridge.get(v_state, "list"), "replaceChildren", [
        v_filter, v_list,
      ])
      |> ignore
      if @bridge.truth(@bridge.get(v_result, "has_more")) {
        @bridge.checked_call(@bridge.get(v_state, "list"), "append", [
          @bridge.checked_invoke(v_button.val, [
            @bridge.value("Load older commits"),
            @bridge.value(() => {
              @bridge.invoke(v_run.val, [
                v_state,
                @bridge.value(() => {
                  @bridge.invoke(v_load_history.val, [
                    v_state,
                    @bridge.value(true),
                  ])
                }),
              ])
            }),
          ]),
        ])
        |> ignore
      }
      @bridge.checked_invoke(v_message.val, [
        v_state,
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(@bridge.get(v_state, "commits"), "length")) +
          " commits loaded",
        ),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_render_threads.val = @bridge.value((
    v_state : @bridge.V,
    v_pull : @bridge.V,
    v_append : @bridge.V,
  ) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_append))) {
      let v_send : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.call(@bridge.get(v_state, "detail"), "replaceChildren", [
        @bridge.invoke(v_element.val, [
          @bridge.value("h4"),
          @bridge.get(v_pull, "title"),
        ]),
      ])
      |> ignore
      let v_conversation : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("details"),
        @bridge.value(""),
        @bridge.value("review-workflow-thread"),
      ])
      @bridge.call(v_conversation, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("summary"),
          @bridge.value(
            "Conversation · " +
            @bridge.text(
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(@bridge.get(v_pull, "comments"), "nodes"),
                  "length",
                ),
                () => @bridge.value(0),
              ),
            ) +
            " recent comments",
          ),
        ]),
      ])
      |> ignore
      for
        item_24649 in @bridge.entries(
          @bridge.alternative(
            @bridge.get(@bridge.get(v_pull, "comments"), "nodes"),
            () => @bridge.list([]),
          ),
        ) {
        let v_comment : @bridge.V = item_24649
        let v_article : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("article"),
        ])
        @bridge.call(v_article, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.alternative(
              @bridge.get(@bridge.get(v_comment, "author"), "login"),
              () => @bridge.value("Former contributor"),
            ),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.get(v_comment, "body"),
          ]),
        ])
        |> ignore
        let v_link : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("a"),
          @bridge.value("Open on GitHub"),
        ])
        @bridge.put(v_link, "href", @bridge.get(v_comment, "url")) |> ignore
        @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
        @bridge.put(v_link, "rel", @bridge.value("noreferrer")) |> ignore
        @bridge.call(v_article, "append", [
          v_link,
          @bridge.invoke(v_button.val, [
            @bridge.value("Add to coding task"),
            @bridge.value(() => {
              @bridge.invoke(v_add_finding.val, [
                @bridge.invoke(v_review_finding_prompt.val, [
                  @bridge.object([
                    ("body", @bridge.get(v_comment, "body")),
                    ("url", @bridge.get(v_comment, "url")),
                  ]),
                ]),
                @bridge.get(v_state, "status"),
              ])
            }),
          ]),
        ])
        |> ignore
        @bridge.call(v_conversation, "append", [v_article]) |> ignore
      }
      if @bridge.truth(
          @bridge.get(
            @bridge.get(@bridge.get(v_pull, "comments"), "pageInfo"),
            "hasPreviousPage",
          ),
        ) {
        let v_older : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("a"),
          @bridge.value("Read earlier conversation on GitHub"),
        ])
        @bridge.put(v_older, "href", @bridge.get(v_pull, "url")) |> ignore
        @bridge.put(v_older, "target", @bridge.value("_blank")) |> ignore
        @bridge.put(v_older, "rel", @bridge.value("noreferrer")) |> ignore
        @bridge.call(v_conversation, "append", [v_older]) |> ignore
      }
      let v_draft_key : @bridge.V = @bridge.value(
        "moondesk.review.conversation:" +
        @bridge.text(@bridge.get(v_state, "workspace")) +
        ":" +
        @bridge.text(@bridge.get(v_state, "number")) +
        "",
      )
      let v_reply : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      @bridge.put(v_reply, "rows", @bridge.value(3)) |> ignore
      @bridge.put(
        v_reply,
        "value",
        @bridge.invoke(v_storage_read.val, [v_draft_key]),
      )
      |> ignore
      @bridge.call(v_reply, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Add a pull request conversation comment"),
      ])
      |> ignore
      @bridge.call(v_reply, "addEventListener", [
        @bridge.value("input"),
        @bridge.value(() => {
          @bridge.invoke(v_storage_write.val, [
            v_draft_key,
            @bridge.get(v_reply, "value"),
          ])
        }),
      ])
      |> ignore
      let v_feedback : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("p"),
      ])
      @bridge.call(v_feedback, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      v_send.val = @bridge.invoke(v_button.val, [
        @bridge.value("Post comment to GitHub"),
        @bridge.value(() => {
          @bridge.invoke(v_run.val, [
            v_state,
            @bridge.value(() => {
              @bridge.promise(() => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.get(v_reply, "value"),
                          "trim",
                          [],
                        ),
                      ),
                    ),
                  ) {
                  @bridge.checked_call(v_reply, "focus", []) |> ignore
                  return @bridge.missing
                }
                @bridge.put(v_send.val, "disabled", @bridge.value(true))
                |> ignore
                @bridge.put(
                  v_feedback,
                  "textContent",
                  @bridge.value("Posting comment…"),
                )
                |> ignore
                {
                  defer @bridge.put(
                      v_send.val,
                      "disabled",
                      @bridge.value(false),
                    )
                    |> ignore
                  match
                    @bridge.attempt_async(() => {
                      @bridge.resolve(
                        @bridge.checked_invoke(v_request.val, [
                          v_state,
                          @bridge.object([]),
                          @bridge.object([
                            ("action", @bridge.value("comment")),
                            ("number", @bridge.get(v_state, "number")),
                            ("body", @bridge.get(v_reply, "value")),
                          ]),
                        ]),
                      )
                      |> ignore
                      let v_article : @bridge.V = @bridge.checked_invoke(
                        v_element.val,
                        [@bridge.value("article")],
                      )
                      @bridge.checked_call(v_article, "append", [
                        @bridge.checked_invoke(v_element.val, [
                          @bridge.value("strong"),
                          @bridge.value("Your comment"),
                        ]),
                        @bridge.checked_invoke(v_element.val, [
                          @bridge.value("p"),
                          @bridge.get(v_reply, "value"),
                        ]),
                      ])
                      |> ignore
                      @bridge.checked_call(v_conversation, "insertBefore", [
                        v_article, v_reply,
                      ])
                      |> ignore
                      @bridge.put(v_reply, "value", @bridge.value("")) |> ignore
                      @bridge.checked_invoke(v_storage_write.val, [
                        v_draft_key,
                        @bridge.value(""),
                      ])
                      |> ignore
                      @bridge.put(
                        v_feedback,
                        "textContent",
                        @bridge.value("Comment posted."),
                      )
                      |> ignore
                      None
                    }) {
                    Ok(Some(result)) => return result
                    Ok(None) => ()
                    Err(failure) => {
                      let v_error : @bridge.V = failure
                      @bridge.put(
                        v_feedback,
                        "textContent",
                        @bridge.value(
                          "" +
                          @bridge.text(@bridge.get(v_error, "message")) +
                          " Your draft is preserved.",
                        ),
                      )
                      |> ignore
                    }
                  }
                }
                @bridge.missing
              })
            }),
          ])
        }),
      ])
      @bridge.call(v_conversation, "append", [v_reply, v_send.val, v_feedback])
      |> ignore
      @bridge.call(@bridge.get(v_state, "detail"), "append", [v_conversation])
      |> ignore
    }
    for
      item_26615 in @bridge.entries(
        @bridge.get(@bridge.get(v_pull, "reviewThreads"), "nodes"),
      ) {
      let v_thread : @bridge.V = item_26615
      let v_send : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_resolve : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_card : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("section"),
        @bridge.value(""),
        @bridge.value("review-workflow-thread"),
      ])
      @bridge.call(v_card, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("h5"),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_thread, "path")) +
            "" +
            @bridge.text(
              if @bridge.truth(
                  @bridge.alternative(@bridge.get(v_thread, "line"), () => {
                    @bridge.get(v_thread, "originalLine")
                  }),
                ) {
                @bridge.value(
                  ":" +
                  @bridge.text(
                    @bridge.alternative(@bridge.get(v_thread, "line"), () => {
                      @bridge.get(v_thread, "originalLine")
                    }),
                  ) +
                  "",
                )
              } else {
                @bridge.value("")
              },
            ) +
            "",
          ),
        ]),
      ])
      |> ignore
      let v_status : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        if @bridge.truth(@bridge.get(v_thread, "isResolved")) {
          @bridge.value("Resolved")
        } else if @bridge.truth(@bridge.get(v_thread, "isOutdated")) {
          @bridge.value("Open · earlier revision")
        } else {
          @bridge.value("Open")
        },
      ])
      @bridge.call(v_card, "append", [v_status]) |> ignore
      for
        item_27016 in @bridge.entries(
          @bridge.get(@bridge.get(v_thread, "comments"), "nodes"),
        ) {
        let v_comment : @bridge.V = item_27016
        let v_article : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("article"),
        ])
        @bridge.call(v_article, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.alternative(
              @bridge.get(@bridge.get(v_comment, "author"), "login"),
              () => @bridge.value("Former contributor"),
            ),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.get(v_comment, "body"),
          ]),
        ])
        |> ignore
        let v_link : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("a"),
          @bridge.value("Open on GitHub"),
        ])
        @bridge.put(v_link, "href", @bridge.get(v_comment, "url")) |> ignore
        @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
        @bridge.put(v_link, "rel", @bridge.value("noreferrer")) |> ignore
        @bridge.call(v_article, "append", [
          v_link,
          @bridge.invoke(v_button.val, [
            @bridge.value("Ask for this change"),
            @bridge.value(() => {
              @bridge.invoke(v_add_finding.val, [
                @bridge.invoke(v_review_finding_prompt.val, [
                  @bridge.object([
                    ("path", @bridge.get(v_thread, "path")),
                    (
                      "line",
                      @bridge.alternative(@bridge.get(v_thread, "line"), () => {
                        @bridge.get(v_thread, "originalLine")
                      }),
                    ),
                    ("body", @bridge.get(v_comment, "body")),
                    ("url", @bridge.get(v_comment, "url")),
                  ]),
                ]),
                @bridge.get(v_state, "status"),
                @bridge.object([
                  ("workspaceId", @bridge.get(v_state, "workspace")),
                  ("path", @bridge.get(v_thread, "path")),
                  (
                    "revision",
                    @bridge.alternative(@bridge.get(v_pull, "headRefOid"), () => {
                      @bridge.value("")
                    }),
                  ),
                ]),
              ])
            }),
          ]),
        ])
        |> ignore
        @bridge.call(v_card, "append", [v_article]) |> ignore
      }
      if @bridge.truth(
          @bridge.get(
            @bridge.get(@bridge.get(v_thread, "comments"), "pageInfo"),
            "hasNextPage",
          ),
        ) {
        @bridge.call(v_card, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "Showing the first 50 comments. Open the discussion on GitHub to see the rest.",
            ),
          ]),
        ])
        |> ignore
      }
      let v_draft_key : @bridge.V = @bridge.value(
        "moondesk.review.reply:" +
        @bridge.text(@bridge.get(v_state, "workspace")) +
        ":" +
        @bridge.text(@bridge.get(v_thread, "id")) +
        "",
      )
      let v_reply : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      @bridge.put(v_reply, "rows", @bridge.value(3)) |> ignore
      @bridge.put(
        v_reply,
        "value",
        @bridge.invoke(v_storage_read.val, [v_draft_key]),
      )
      |> ignore
      @bridge.put(
        v_reply,
        "placeholder",
        @bridge.value("Reply to this discussion"),
      )
      |> ignore
      @bridge.call(v_reply, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value(
          "Reply about " + @bridge.text(@bridge.get(v_thread, "path")) + "",
        ),
      ])
      |> ignore
      @bridge.call(v_reply, "addEventListener", [
        @bridge.value("input"),
        @bridge.value(() => {
          @bridge.invoke(v_storage_write.val, [
            v_draft_key,
            @bridge.get(v_reply, "value"),
          ])
        }),
      ])
      |> ignore
      let v_feedback : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("p"),
      ])
      @bridge.call(v_feedback, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      v_send.val = @bridge.invoke(v_button.val, [
        @bridge.value("Post reply to GitHub"),
        @bridge.value(() => {
          @bridge.invoke(v_run.val, [
            v_state,
            @bridge.value(() => {
              @bridge.promise(() => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.get(v_reply, "value"),
                          "trim",
                          [],
                        ),
                      ),
                    ),
                  ) {
                  @bridge.checked_call(v_reply, "focus", []) |> ignore
                  return @bridge.missing
                }
                @bridge.put(v_send.val, "disabled", @bridge.value(true))
                |> ignore
                @bridge.put(
                  v_feedback,
                  "textContent",
                  @bridge.value("Posting reply…"),
                )
                |> ignore
                {
                  defer @bridge.put(
                      v_send.val,
                      "disabled",
                      @bridge.value(false),
                    )
                    |> ignore
                  match
                    @bridge.attempt_async(() => {
                      @bridge.resolve(
                        @bridge.checked_invoke(v_request.val, [
                          v_state,
                          @bridge.object([]),
                          @bridge.object([
                            ("action", @bridge.value("reply")),
                            ("thread_id", @bridge.get(v_thread, "id")),
                            ("body", @bridge.get(v_reply, "value")),
                          ]),
                        ]),
                      )
                      |> ignore
                      let v_posted : @bridge.V = @bridge.checked_invoke(
                        v_element.val,
                        [@bridge.value("article")],
                      )
                      @bridge.checked_call(v_posted, "append", [
                        @bridge.checked_invoke(v_element.val, [
                          @bridge.value("strong"),
                          @bridge.value("Your reply"),
                        ]),
                        @bridge.checked_invoke(v_element.val, [
                          @bridge.value("p"),
                          @bridge.get(v_reply, "value"),
                        ]),
                      ])
                      |> ignore
                      @bridge.checked_call(v_card, "insertBefore", [
                        v_posted, v_reply,
                      ])
                      |> ignore
                      @bridge.put(v_reply, "value", @bridge.value("")) |> ignore
                      @bridge.checked_invoke(v_storage_write.val, [
                        v_draft_key,
                        @bridge.value(""),
                      ])
                      |> ignore
                      @bridge.put(
                        v_feedback,
                        "textContent",
                        @bridge.value("Reply posted."),
                      )
                      |> ignore
                      None
                    }) {
                    Ok(Some(result)) => return result
                    Ok(None) => ()
                    Err(failure) => {
                      let v_error : @bridge.V = failure
                      @bridge.put(
                        v_feedback,
                        "textContent",
                        @bridge.value(
                          "" +
                          @bridge.text(@bridge.get(v_error, "message")) +
                          " Your draft is preserved.",
                        ),
                      )
                      |> ignore
                    }
                  }
                }
                @bridge.missing
              })
            }),
          ])
        }),
      ])
      v_resolve.val = @bridge.invoke(v_button.val, [
        if @bridge.truth(@bridge.get(v_thread, "isResolved")) {
          @bridge.value("Reopen discussion")
        } else {
          @bridge.value("Resolve discussion")
        },
        @bridge.value(() => {
          @bridge.invoke(v_run.val, [
            v_state,
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.put(v_resolve.val, "disabled", @bridge.value(true))
                |> ignore
                {
                  defer @bridge.put(
                      v_resolve.val,
                      "disabled",
                      @bridge.value(false),
                    )
                    |> ignore
                  match
                    @bridge.attempt_async(() => {
                      @bridge.resolve(
                        @bridge.checked_invoke(v_request.val, [
                          v_state,
                          @bridge.object([]),
                          @bridge.object([
                            ("action", @bridge.value("resolve")),
                            ("thread_id", @bridge.get(v_thread, "id")),
                            (
                              "resolved",
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.get(v_thread, "isResolved"),
                                ),
                              ),
                            ),
                          ]),
                        ]),
                      )
                      |> ignore
                      @bridge.put(
                        v_thread,
                        "isResolved",
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_thread, "isResolved")),
                        ),
                      )
                      |> ignore
                      @bridge.put(
                        v_status,
                        "textContent",
                        if @bridge.truth(@bridge.get(v_thread, "isResolved")) {
                          @bridge.value("Resolved")
                        } else {
                          @bridge.value("Open")
                        },
                      )
                      |> ignore
                      @bridge.put(
                        v_resolve.val,
                        "textContent",
                        if @bridge.truth(@bridge.get(v_thread, "isResolved")) {
                          @bridge.value("Reopen discussion")
                        } else {
                          @bridge.value("Resolve discussion")
                        },
                      )
                      |> ignore
                      @bridge.put(
                        v_feedback,
                        "textContent",
                        if @bridge.truth(@bridge.get(v_thread, "isResolved")) {
                          @bridge.value("Discussion resolved on GitHub.")
                        } else {
                          @bridge.value("Discussion reopened on GitHub.")
                        },
                      )
                      |> ignore
                      None
                    }) {
                    Ok(Some(result)) => return result
                    Ok(None) => ()
                    Err(failure) => {
                      let v_error : @bridge.V = failure
                      @bridge.put(
                        v_feedback,
                        "textContent",
                        @bridge.get(v_error, "message"),
                      )
                      |> ignore
                    }
                  }
                }
                @bridge.missing
              })
            }),
          ])
        }),
      ])
      @bridge.call(v_card, "append", [
        v_reply,
        v_send.val,
        v_resolve.val,
        v_feedback,
      ])
      |> ignore
      @bridge.call(@bridge.get(v_state, "detail"), "append", [v_card]) |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.get(@bridge.get(v_pull, "reviewThreads"), "nodes"),
              "length",
            ),
          ),
        ),
      ) {
      @bridge.call(@bridge.get(v_state, "detail"), "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("No review discussions on this pull request."),
        ]),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.get(
          @bridge.get(@bridge.get(v_pull, "reviewThreads"), "pageInfo"),
          "hasNextPage",
        ),
      ) {
      let v_more : Ref[@bridge.V] = Ref(@bridge.missing)
      v_more.val = @bridge.invoke(v_button.val, [
        @bridge.value("Load more discussions"),
        @bridge.value(() => {
          @bridge.invoke(v_run.val, [
            v_state,
            @bridge.value(() => {
              @bridge.promise(() => {
                let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
                @bridge.put(v_more.val, "disabled", @bridge.value(true))
                |> ignore
                v_generation.val = @bridge.get(v_state, "generation")
                match
                  @bridge.attempt_async(() => {
                    let v_next : @bridge.V = @bridge.resolve(
                      @bridge.checked_invoke(v_request.val, [
                        v_state,
                        @bridge.object([
                          ("action", @bridge.value("discussions")),
                          ("number", @bridge.get(v_state, "number")),
                          (
                            "cursor",
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(v_pull, "reviewThreads"),
                                "pageInfo",
                              ),
                              "endCursor",
                            ),
                          ),
                        ]),
                      ]),
                    )
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.equal(
                            v_generation.val,
                            @bridge.get(v_state, "generation"),
                          ),
                        ),
                      ) {
                      return Some(@bridge.missing)
                    }
                    @bridge.checked_call(v_more.val, "remove", []) |> ignore
                    @bridge.checked_invoke(v_render_threads.val, [
                      v_state,
                      v_next,
                      @bridge.value(true),
                    ])
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(failure) => {
                    let v_error : @bridge.V = failure
                    @bridge.put(v_more.val, "disabled", @bridge.value(false))
                    |> ignore
                    return @bridge.invalid(v_error)
                  }
                }
                @bridge.missing
              })
            }),
          ])
        }),
      ])
      @bridge.call(@bridge.get(v_state, "detail"), "append", [v_more.val])
      |> ignore
    }
    @bridge.missing
  })
  v_load_discussions.val = @bridge.value((v_state : @bridge.V) => {
    @bridge.promise(() => {
      let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
      v_generation.val = @bridge.put(
        v_state,
        "generation",
        @bridge.add(@bridge.get(v_state, "generation"), @bridge.value(1)),
      )
      @bridge.checked_call(@bridge.get(v_state, "list"), "replaceChildren", [])
      |> ignore
      @bridge.checked_call(@bridge.get(v_state, "detail"), "replaceChildren", [])
      |> ignore
      let v_label : @bridge.V = @bridge.checked_invoke(v_element.val, [
        @bridge.value("label"),
        @bridge.value("Pull request number "),
      ])
      let v_number : @bridge.V = @bridge.checked_invoke(v_element.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_number, "type", @bridge.value("number")) |> ignore
      @bridge.put(v_number, "min", @bridge.value("1")) |> ignore
      @bridge.put(
        v_number,
        "value",
        @bridge.checked_invoke(@bridge.global("String"), [
          @bridge.alternative(@bridge.get(v_state, "number"), () => {
            @bridge.value("")
          }),
        ]),
      )
      |> ignore
      @bridge.checked_call(v_label, "append", [v_number]) |> ignore
      let v_open : @bridge.V = @bridge.checked_invoke(v_button.val, [
        @bridge.value("Open discussions"),
        @bridge.value(() => {
          @bridge.invoke(v_run.val, [
            v_state,
            @bridge.value(() => {
              @bridge.promise(() => {
                let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.checked_call(
                            @bridge.global("Number"),
                            "isInteger",
                            [
                              @bridge.checked_invoke(@bridge.global("Number"), [
                                @bridge.get(v_number, "value"),
                              ]),
                            ],
                          ),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.checked_invoke(@bridge.global("Number"), [
                              @bridge.get(v_number, "value"),
                            ]),
                            @bridge.value(1),
                            "<",
                          ),
                        )
                      },
                    ),
                  ) {
                  @bridge.checked_call(v_number, "focus", []) |> ignore
                  return @bridge.missing
                }
                @bridge.put(
                  v_state,
                  "number",
                  @bridge.checked_invoke(@bridge.global("Number"), [
                    @bridge.get(v_number, "value"),
                  ]),
                )
                |> ignore
                v_generation.val = @bridge.put(
                  v_state,
                  "generation",
                  @bridge.add(
                    @bridge.get(v_state, "generation"),
                    @bridge.value(1),
                  ),
                )
                @bridge.checked_invoke(v_message.val, [
                  v_state,
                  @bridge.value("Loading review discussions…"),
                ])
                |> ignore
                let v_pull : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_request.val, [
                    v_state,
                    @bridge.object([
                      ("action", @bridge.value("discussions")),
                      ("number", @bridge.get(v_state, "number")),
                    ]),
                  ]),
                )
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        v_generation.val,
                        @bridge.get(v_state, "generation"),
                      ),
                    ),
                  ) {
                  return @bridge.missing
                }
                @bridge.checked_invoke(v_render_threads.val, [
                  v_state,
                  v_pull,
                  @bridge.value(false),
                ])
                |> ignore
                @bridge.checked_invoke(v_message.val, [
                  v_state,
                  @bridge.value("Discussions loaded"),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ])
        }),
      ])
      @bridge.checked_call(@bridge.get(v_state, "list"), "append", [
        v_label, v_open,
      ])
      |> ignore
      @bridge.checked_invoke(v_message.val, [
        v_state,
        @bridge.value(
          "Open a pull request to read, reply or resolve review discussions.",
        ),
      ])
      |> ignore
      match
        @bridge.attempt_async(() => {
          let v_response : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.global("fetch"), [
              @bridge.value(
                "/api/workspaces/" +
                @bridge.text(
                  @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                    @bridge.get(v_state, "workspace"),
                  ]),
                ) +
                "/git/github",
              ),
            ]),
          )
          let v_context : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_response, "json", []),
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  v_generation.val,
                  @bridge.get(v_state, "generation"),
                ),
              ),
            ) {
            return Some(@bridge.missing)
          }
          for
            item_31659 in @bridge.entries(
              @bridge.alternative(@bridge.get(v_context, "pull_requests"), () => {
                @bridge.list([])
              }),
            ) {
            let v_pull : @bridge.V = item_31659
            @bridge.checked_call(@bridge.get(v_state, "list"), "append", [
              @bridge.checked_invoke(v_button.val, [
                @bridge.value(
                  "#" +
                  @bridge.text(@bridge.get(v_pull, "number")) +
                  " " +
                  @bridge.text(@bridge.get(v_pull, "title")) +
                  "",
                ),
                @bridge.value(() => {
                  @bridge.put(
                    v_number,
                    "value",
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.get(v_pull, "number"),
                    ]),
                  )
                  |> ignore
                  @bridge.call(v_open, "click", []) |> ignore
                  @bridge.missing
                }),
              ]),
            ])
            |> ignore
          }
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      @bridge.missing
    })
  })
  v_enhance_review_workflow.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_scope : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.global("document")
    })
    for
      item_31948 in @bridge.entries(
        @bridge.call(v_scope, "querySelectorAll", [
          @bridge.value("[data-runtime=\"review-workflow-v1\"]"),
        ]),
      ) {
      let v_host : @bridge.V = item_31948
      if @bridge.truth(@bridge.call(v_states.val, "has", [v_host])) {
        continue
      }
      let v_root : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("details"),
        @bridge.value(""),
        @bridge.value("review-workflow"),
      ])
      @bridge.call(v_root, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("summary"),
          @bridge.value("History & review discussions"),
        ]),
      ])
      |> ignore
      let v_tabs : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value(""),
        @bridge.value("review-workflow-toolbar"),
      ])
      let v_status : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("p"),
      ])
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      let v_panes : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value(""),
        @bridge.value("review-workflow-panes"),
      ])
      let v_list : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("nav"),
      ])
      @bridge.call(v_list, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Review history"),
      ])
      |> ignore
      let v_detail : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value(""),
        @bridge.value("review-workflow-detail"),
      ])
      @bridge.call(v_panes, "append", [v_list, v_detail]) |> ignore
      let v_state : @bridge.V = @bridge.object([
        (
          "workspace",
          @bridge.get(@bridge.get(v_host, "dataset"), "workspaceId"),
        ),
        (
          "endpoint",
          @bridge.value(
            "/api/workspaces/" +
            @bridge.text(
              @bridge.invoke(@bridge.global("encodeURIComponent"), [
                @bridge.get(@bridge.get(v_host, "dataset"), "workspaceId"),
              ]),
            ) +
            "/git/workflow",
          ),
        ),
        ("root", v_root),
        ("status", v_status),
        ("list", v_list),
        ("detail", v_detail),
        ("generation", @bridge.value(0)),
        ("commits", @bridge.list([])),
        ("offset", @bridge.value(0)),
      ])
      @bridge.call(v_states.val, "set", [v_host, v_state]) |> ignore
      @bridge.call(v_tabs, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("Commit history"),
          @bridge.value(() => {
            @bridge.invoke(v_run.val, [
              v_state,
              @bridge.value(() => @bridge.invoke(v_load_history.val, [v_state])),
            ])
          }),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("PR discussions"),
          @bridge.value(() => {
            @bridge.invoke(v_run.val, [
              v_state,
              @bridge.value(() => {
                @bridge.invoke(v_load_discussions.val, [v_state])
              }),
            ])
          }),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("Findings"),
          @bridge.value(() => {
            @bridge.invoke(v_run.val, [
              v_state,
              @bridge.value(() => @bridge.invoke(v_show_findings.val, [v_state])),
            ])
          }),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("Repository"),
          @bridge.value(() => {
            @bridge.invoke(v_run.val, [
              v_state,
              @bridge.value(() => {
                @bridge.invoke(v_load_repository.val, [v_state])
              }),
            ])
          }),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("Agent review"),
          @bridge.value(() => @bridge.invoke(v_show_agent_review.val, [v_state])),
        ]),
      ])
      |> ignore
      @bridge.call(v_root, "append", [v_tabs, v_status, v_panes]) |> ignore
      @bridge.call(v_host, "append", [v_root]) |> ignore
      @bridge.call(v_root, "addEventListener", [
        @bridge.value("toggle"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.and_then(@bridge.get(v_root, "open"), () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "started")))
              }),
            ) {
            @bridge.put(v_state, "started", @bridge.value(true)) |> ignore
            @bridge.invoke(v_run.val, [
              v_state,
              @bridge.value(() => @bridge.invoke(v_load_history.val, [v_state])),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
    }
    for
      item_33352 in @bridge.entries(
        @bridge.call(v_scope, "querySelectorAll", [
          @bridge.value("[data-review-finding]"),
        ]),
      ) {
      let v_finding : @bridge.V = item_33352
      if @bridge.truth(
          @bridge.get(
            @bridge.get(v_finding, "dataset"),
            "reviewFindingInstalled",
          ),
        ) {
        continue
      }
      @bridge.put(
        @bridge.get(v_finding, "dataset"),
        "reviewFindingInstalled",
        @bridge.value("true"),
      )
      |> ignore
      let v_status : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("span"),
      ])
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      @bridge.call(v_finding, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("Ask for this change"),
          @bridge.value(() => {
            @bridge.invoke(v_add_finding.val, [
              @bridge.invoke(v_review_finding_prompt.val, [
                @bridge.object([
                  (
                    "path",
                    @bridge.get(@bridge.get(v_finding, "dataset"), "path"),
                  ),
                  (
                    "line",
                    @bridge.alternative(
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.get(@bridge.get(v_finding, "dataset"), "line"),
                      ]),
                      () => @bridge.value(""),
                    ),
                  ),
                  (
                    "body",
                    @bridge.get(
                      @bridge.get(v_finding, "dataset"),
                      "reviewFinding",
                    ),
                  ),
                ]),
              ]),
              v_status,
              @bridge.object([
                ("path", @bridge.get(@bridge.get(v_finding, "dataset"), "path")),
                (
                  "revision",
                  @bridge.get(@bridge.get(v_finding, "dataset"), "revision"),
                ),
              ]),
            ])
          }),
        ]),
        v_status,
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_install_review_workflow.val = @bridge.value(() => {
    @bridge.call(@bridge.global("globalThis"), "addEventListener", [
      @bridge.value("moondesk:context-submitted"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.invoke(@bridge.get(bindings, "saveReviewFindings"), [
          @bridge.invoke(@bridge.get(bindings, "linkSubmittedFindings"), [
            @bridge.invoke(@bridge.get(bindings, "readReviewFindings"), []),
            @bridge.get(v_event, "detail"),
          ]),
        ])
      }),
    ])
    |> ignore
    @bridge.invoke(v_enhance_review_workflow.val, []) |> ignore
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.global("MutationObserver"),
      [@bridge.value(() => @bridge.invoke(v_enhance_review_workflow.val, []))],
    )
    @bridge.call(v_observer, "observe", [
      @bridge.get(@bridge.global("document"), "body"),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
      ]),
    ])
    |> ignore
    return @bridge.value(() => @bridge.call(v_observer, "disconnect", []))
  })
  v_states.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_element.val = @bridge.value((
    v_tag : @bridge.V,
    v_text : @bridge.V,
    v_class_name : @bridge.V,
  ) => {
    let v_node : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(v_text) {
      @bridge.put(v_node, "textContent", v_text) |> ignore
    }
    if @bridge.truth(v_class_name) {
      @bridge.put(v_node, "className", v_class_name) |> ignore
    }
    return v_node
  })
  @bridge.object([
    ("reviewDiffSections", v_review_diff_sections.val),
    ("reviewFindingPrompt", v_review_finding_prompt.val),
    ("reviewDiffPairs", v_review_diff_pairs.val),
    ("reviewJsonChanges", v_review_json_changes.val),
    ("reviewChangedTokens", v_review_changed_tokens.val),
    ("reviewAgentPrompt", v_review_agent_prompt.val),
    ("enhanceReviewWorkflow", v_enhance_review_workflow.val),
    ("installReviewWorkflow", v_install_review_workflow.val),
  ])
}
