///|
/// scripts/validate_phase9_evidence.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_fail : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_object : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_sha : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_timestamp : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_nonnegative : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_validate_proof : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_validate_soak : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_validate_evidence : Ref[@bridge.V] = Ref(@bridge.missing)
    v_fail.val = @bridge.value((v_message : @bridge.V) => {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [v_message]),
      )
    })
    v_object.val = @bridge.value((v_value : @bridge.V, v_label : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_value)), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(v_value)),
                  @bridge.value("object"),
                ),
              )
            }),
            () => @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value("" + @bridge.text(v_label) + " must be an object"),
        ])
        |> ignore
      }
      return v_value
    })
    v_text.val = @bridge.value((v_value : @bridge.V, v_label : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_value)),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_value, "length"), @bridge.value(0)),
              )
            },
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value(
            "" + @bridge.text(v_label) + " must be a non-empty string",
          ),
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_sha.val = @bridge.value((v_value : @bridge.V, v_label : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_value)),
                @bridge.value("string"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^[0-9a-f]{64}$"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [v_value],
                  ),
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value(
            "" + @bridge.text(v_label) + " must be a lowercase SHA-256",
          ),
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_timestamp.val = @bridge.value((v_value : @bridge.V, v_label : @bridge.V) => {
      @bridge.invoke(v_text.val, [v_value, v_label]) |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value(
                    "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?(?:Z|[+-]\\d{2}:\\d{2})$",
                  ),
                  @bridge.value(""),
                ]),
                "test",
                [v_value],
              ),
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value(
            "" +
            @bridge.text(v_label) +
            " must be an ISO 8601 timestamp with timezone",
          ),
        ])
        |> ignore
      }
      let v_milliseconds : @bridge.V = @bridge.call(
        @bridge.global("Date"),
        "parse",
        [v_value],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Number"), "isFinite", [
                v_milliseconds,
              ]),
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value(
            "" + @bridge.text(v_label) + " is not a valid timestamp",
          ),
        ])
        |> ignore
      }
      return v_milliseconds
    })
    v_nonnegative.val = @bridge.value((
      v_value : @bridge.V,
      v_label : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_integer : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(false)
      })
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(@bridge.kind(v_value)),
                    @bridge.value("number"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Number"), "isFinite", [
                        v_value,
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(@bridge.compare(v_value, @bridge.value(0), "<"))
              },
            ),
            () => {
              @bridge.and_then(v_integer, () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isInteger", [
                      v_value,
                    ]),
                  ),
                )
              })
            },
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value(
            "" +
            @bridge.text(v_label) +
            " must be a nonnegative " +
            @bridge.text(
              if @bridge.truth(v_integer) {
                @bridge.value("integer")
              } else {
                @bridge.value("number")
              },
            ) +
            "",
          ),
        ])
        |> ignore
      }
      return v_value
    })
    v_validate_proof.val = @bridge.value((
      v_value : @bridge.V,
      v_label : @bridge.V,
    ) => {
      @bridge.invoke(v_object.val, [v_value, v_label]) |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.value("passed"),
                  @bridge.value("failed"),
                  @bridge.value("blocked"),
                  @bridge.value("not_run"),
                ]),
                "includes",
                [@bridge.get(v_value, "status")],
              ),
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value("" + @bridge.text(v_label) + ".status is invalid"),
        ])
        |> ignore
      }
      @bridge.invoke(v_text.val, [
        @bridge.get(v_value, "owner"),
        @bridge.value("" + @bridge.text(v_label) + ".owner"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^\\d{4}-\\d{2}-\\d{2}$"),
                  @bridge.value(""),
                ]),
                "test",
                [@bridge.get(v_value, "target_date")],
              ),
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value(
            "" + @bridge.text(v_label) + ".target_date must be YYYY-MM-DD",
          ),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Array"), "isArray", [
                @bridge.get(v_value, "evidence"),
              ]),
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value(
            "" + @bridge.text(v_label) + ".evidence must be an array",
          ),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_value, "status"),
                @bridge.value("passed"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_value, "evidence"), "length"),
                  @bridge.value(0),
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value(
            "" + @bridge.text(v_label) + " cannot pass without evidence",
          ),
        ])
        |> ignore
      }
      for item_1840 in @bridge.entries(@bridge.get(v_value, "evidence")) {
        let v_item : @bridge.V = item_1840
        @bridge.invoke(v_text.val, [
          v_item,
          @bridge.value("" + @bridge.text(v_label) + ".evidence item"),
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_validate_soak.val = @bridge.value((
      v_value : @bridge.V,
      v_frozen : @bridge.V,
      v_started : @bridge.V,
      v_completed : @bridge.V,
    ) => {
      @bridge.invoke(v_object.val, [
        @bridge.get(v_value, "thresholds"),
        @bridge.value("thresholds"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.call(
                  @bridge.call(@bridge.global("Object"), "entries", [
                    @bridge.get(v_value, "thresholds"),
                  ]),
                  "sort",
                  [],
                ),
              ]),
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.call(
                  @bridge.call(@bridge.global("Object"), "entries", [v_frozen]),
                  "sort",
                  [],
                ),
              ]),
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value("soak thresholds differ from frozen policy"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.call(@bridge.global("Date"), "parse", [
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.get(v_frozen, "defined_before_execution"),
                  ) +
                  "T00:00:00Z",
                ),
              ]),
              v_started,
              ">=",
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value("soak thresholds were not frozen before execution"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.value(
                @bridge.number(v_completed) - @bridge.number(v_started),
              ),
              @bridge.value(
                @bridge.number(@bridge.get(v_frozen, "duration_hours")) *
                @bridge.number(@bridge.value(3600000)),
              ),
              "<",
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value("soak duration is shorter than frozen policy"),
        ])
        |> ignore
      }
      for
        item_2434 in @bridge.entries(
          @bridge.get(v_frozen, "required_scenarios"),
        ) {
        let v_scenario : @bridge.V = item_2434
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.get(v_value, "results"),
                  @bridge.text(v_scenario),
                ),
              ),
            ),
          ) {
          @bridge.invoke(v_fail.val, [
            @bridge.value(
              "missing required soak scenario " + @bridge.text(v_scenario) + "",
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_value, "results"),
                    @bridge.text(v_scenario),
                  ),
                  "status",
                ),
                @bridge.value("passed"),
              ),
            ),
          ) {
          @bridge.invoke(v_fail.val, [
            @bridge.value(
              "required soak scenario " +
              @bridge.text(v_scenario) +
              " did not pass",
            ),
          ])
          |> ignore
        }
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_value, "samples"),
                ]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_value, "samples"), "length"),
                  @bridge.get(v_frozen, "minimum_samples"),
                  "<",
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value(
            "soak requires at least " +
            @bridge.text(@bridge.get(v_frozen, "minimum_samples")) +
            " samples",
          ),
        ])
        |> ignore
      }
      let v_interval : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_frozen, "sample_interval_seconds")) *
        @bridge.number(@bridge.value(1000)),
      )
      let mut v_previous_at : @bridge.V = @bridge.null_value
      let mut v_initial_rss : @bridge.V = @bridge.null_value
      let mut v_initial_descriptors : @bridge.V = @bridge.null_value
      let mut v_maximum_rss : @bridge.V = @bridge.value(0)
      let mut v_maximum_descriptors : @bridge.V = @bridge.value(0)
      for
        item_3034 in @bridge.entries(
          @bridge.call(@bridge.get(v_value, "samples"), "entries", []),
        ) {
        let group_3045 : @bridge.V = item_3034
        let v_index : @bridge.V = @bridge.get(group_3045, "0")
        let v_sample : @bridge.V = @bridge.get(group_3045, "1")
        let v_at : Ref[@bridge.V] = Ref(@bridge.missing)
        @bridge.invoke(v_object.val, [
          v_sample,
          @bridge.value("samples[" + @bridge.text(v_index) + "]"),
        ])
        |> ignore
        v_at.val = @bridge.invoke(v_timestamp.val, [
          @bridge.get(v_sample, "at"),
          @bridge.value("samples[" + @bridge.text(v_index) + "].at"),
        ])
        let v_rss : @bridge.V = @bridge.invoke(v_nonnegative.val, [
          @bridge.get(v_sample, "rss_mib"),
          @bridge.value("samples[" + @bridge.text(v_index) + "].rss_mib"),
        ])
        let v_descriptors : @bridge.V = @bridge.invoke(v_nonnegative.val, [
          @bridge.get(v_sample, "file_descriptors"),
          @bridge.value(
            "samples[" + @bridge.text(v_index) + "].file_descriptors",
          ),
          @bridge.value(true),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.compare(v_at.val, v_started, "<")),
              () => @bridge.value(@bridge.compare(v_at.val, v_completed, ">")),
            ),
          ) {
          @bridge.invoke(v_fail.val, [
            @bridge.value(
              "samples[" +
              @bridge.text(v_index) +
              "] falls outside the soak interval",
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(!@bridge.equal(v_previous_at, @bridge.null_value)),
              () => {
                @bridge.alternative(
                  @bridge.value(@bridge.compare(v_at.val, v_previous_at, "<=")),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.value(
                          @bridge.number(v_at.val) -
                          @bridge.number(v_previous_at),
                        ),
                        @bridge.value(
                          @bridge.number(v_interval) *
                          @bridge.number(@bridge.value(2)),
                        ),
                        ">",
                      ),
                    )
                  },
                )
              },
            ),
          ) {
          @bridge.invoke(v_fail.val, [
            @bridge.value(
              "samples[" +
              @bridge.text(v_index) +
              "] is out of order or leaves an excessive gap",
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
          ) {
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(v_at.val) - @bridge.number(v_started),
                  ),
                  v_interval,
                  ">",
                ),
              ),
            ) {
            @bridge.invoke(v_fail.val, [
              @bridge.value("soak samples begin too late"),
            ])
            |> ignore
          }
          ({
            v_initial_rss = v_rss
            v_initial_rss
          })
          |> ignore
          ({
            v_initial_descriptors = v_descriptors
            v_initial_descriptors
          })
          |> ignore
        }
        ({
          v_previous_at = v_at.val
          v_previous_at
        })
        |> ignore
        ({
          v_maximum_rss = @bridge.call(@bridge.global("Math"), "max", [
            v_maximum_rss, v_rss,
          ])
          v_maximum_rss
        })
        |> ignore
        ({
          v_maximum_descriptors = @bridge.call(@bridge.global("Math"), "max", [
            v_maximum_descriptors, v_descriptors,
          ])
          v_maximum_descriptors
        })
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.value(
                @bridge.number(v_completed) - @bridge.number(v_previous_at),
              ),
              v_interval,
              ">",
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [@bridge.value("soak samples end too early")])
        |> ignore
      }
      let v_rss_growth : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "max",
        [
          @bridge.value(0),
          @bridge.value(
            @bridge.number(v_maximum_rss) - @bridge.number(v_initial_rss),
          ),
        ],
      )
      let v_rss_growth_percent : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_initial_rss, @bridge.value(0))),
        ) {
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_maximum_rss, @bridge.value(0))),
          ) {
          @bridge.value(0)
        } else {
          @bridge.global("Infinity")
        }
      } else {
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(100)) * @bridge.number(v_rss_growth),
            ),
          ) /
          @bridge.number(v_initial_rss),
        )
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                v_rss_growth,
                @bridge.get(v_frozen, "maximum_rss_growth_mib"),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_rss_growth_percent,
                  @bridge.get(v_frozen, "maximum_rss_growth_percent"),
                  ">",
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value("soak RSS growth exceeds frozen policy"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.value(
                  @bridge.number(v_maximum_descriptors) -
                  @bridge.number(v_initial_descriptors),
                ),
                @bridge.get(v_frozen, "maximum_file_descriptor_growth"),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_maximum_descriptors,
                  @bridge.get(v_frozen, "maximum_file_descriptor_count"),
                  ">",
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value("soak file descriptor usage exceeds frozen policy"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.invoke(v_nonnegative.val, [
                @bridge.get(v_value, "unexpected_process_exits"),
                @bridge.value("unexpected_process_exits"),
                @bridge.value(true),
              ]),
              @bridge.get(v_frozen, "maximum_unexpected_process_exits"),
              ">",
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value("soak unexpected process exits exceed frozen policy"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.invoke(v_nonnegative.val, [
                @bridge.get(v_value, "failed_lifecycle_scenarios"),
                @bridge.value("failed_lifecycle_scenarios"),
                @bridge.value(true),
              ]),
              @bridge.get(v_frozen, "maximum_failed_lifecycle_scenarios"),
              ">",
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value("soak failed lifecycle scenarios exceed frozen policy"),
        ])
        |> ignore
      }
      @bridge.missing
    })
    v_validate_evidence.val = @bridge.value((
      v_value : @bridge.V,
      v_frozen : @bridge.V,
    ) => {
      @bridge.invoke(v_object.val, [v_value, @bridge.value("evidence")])
      |> ignore
      let v_kinds : @bridge.V = @bridge.list([
        @bridge.value("moondesk-clean-machine-evidence.v1"),
        @bridge.value("moondesk-install-update-rollback-removal-evidence.v1"),
        @bridge.value("moondesk-soak-evidence.v1"),
      ])
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_kinds, "includes", [@bridge.get(v_value, "kind")]),
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [@bridge.value("unsupported evidence kind")])
        |> ignore
      }
      @bridge.invoke(v_sha.val, [
        @bridge.get(v_value, "release_identity_sha256"),
        @bridge.value("release_identity_sha256"),
      ])
      |> ignore
      let v_started : @bridge.V = @bridge.invoke(v_timestamp.val, [
        @bridge.get(v_value, "started_at"),
        @bridge.value("started_at"),
      ])
      let v_completed : @bridge.V = @bridge.invoke(v_timestamp.val, [
        @bridge.get(v_value, "completed_at"),
        @bridge.value("completed_at"),
      ])
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_completed, v_started, "<=")),
        ) {
        @bridge.invoke(v_fail.val, [
          @bridge.value("completed_at must follow started_at"),
        ])
        |> ignore
      }
      @bridge.invoke(v_text.val, [
        @bridge.get(v_value, "operator"),
        @bridge.value("operator"),
      ])
      |> ignore
      @bridge.invoke(v_object.val, [
        @bridge.get(v_value, "results"),
        @bridge.value("results"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.call(@bridge.global("Object"), "keys", [
                  @bridge.get(v_value, "results"),
                ]),
                "length",
              ),
              @bridge.value(0),
            ),
          ),
        ) {
        @bridge.invoke(v_fail.val, [@bridge.value("results must be non-empty")])
        |> ignore
      }
      for
        item_5624 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [
            @bridge.get(v_value, "results"),
          ]),
        ) {
        let group_5635 : @bridge.V = item_5624
        let v_name : @bridge.V = @bridge.get(group_5635, "0")
        let v_proof : @bridge.V = @bridge.get(group_5635, "1")
        @bridge.invoke(v_validate_proof.val, [
          v_proof,
          @bridge.value("results." + @bridge.text(v_name) + ""),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_value, "kind"),
              @bridge.get(v_kinds, @bridge.text(@bridge.value(0))),
            ),
          ),
        ) {
        @bridge.invoke(v_object.val, [
          @bridge.get(v_value, "machine"),
          @bridge.value("machine"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_value, "kind"),
              @bridge.get(v_kinds, @bridge.text(@bridge.value(1))),
            ),
          ),
        ) {
        @bridge.invoke(v_sha.val, [
          @bridge.get(v_value, "user_data_before_sha256"),
          @bridge.value("user_data_before_sha256"),
        ])
        |> ignore
        @bridge.invoke(v_sha.val, [
          @bridge.get(v_value, "user_data_after_sha256"),
          @bridge.value("user_data_after_sha256"),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_value, "kind"),
              @bridge.get(v_kinds, @bridge.text(@bridge.value(2))),
            ),
          ),
        ) {
        @bridge.invoke(v_validate_soak.val, [
          v_value, v_frozen, v_started, v_completed,
        ])
        |> ignore
      }
      @bridge.missing
    })
    let v_repo_root : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "resolve",
      [
        @bridge.checked_call(@bridge.get(bindings, "path"), "dirname", [
          @bridge.checked_invoke(@bridge.get(bindings, "fileURLToPath"), [
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
        ]),
        @bridge.value(".."),
      ],
    )
    let v_files : @bridge.V = @bridge.checked_call(
      @bridge.get(@bridge.global("process"), "argv"),
      "slice",
      [@bridge.value(2)],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_files, "length"), @bridge.value(0)),
        ),
      ) {
      @bridge.checked_call(@bridge.global("console"), "error", [
        @bridge.value("usage: validate_phase9_evidence.mjs FILE..."),
      ])
      |> ignore
      @bridge.checked_call(@bridge.global("process"), "exit", [
        @bridge.value(64),
      ])
      |> ignore
    }
    match
      @bridge.attempt_async(() => {
        let v_frozen : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                  v_repo_root,
                  @bridge.value("config/phase9-soak-thresholds.json"),
                ]),
                @bridge.value("utf8"),
              ]),
            ),
          ],
        )
        for item_6321 in @bridge.entries(v_files) {
          let v_file : @bridge.V = item_6321
          @bridge.checked_invoke(v_validate_evidence.val, [
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  v_file,
                  @bridge.value("utf8"),
                ]),
              ),
            ]),
            v_frozen,
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.value(
            "phase9 evidence verified: " +
            @bridge.text(@bridge.get(v_files, "length")) +
            " file(s)",
          ),
        ])
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        @bridge.checked_call(@bridge.global("console"), "error", [
          @bridge.value(
            "phase9 evidence: " +
            @bridge.text(@bridge.get(v_error, "message")) +
            "",
          ),
        ])
        |> ignore
        @bridge.put(@bridge.global("process"), "exitCode", @bridge.value(65))
        |> ignore
      }
    }
    @bridge.object([])
  })
}
