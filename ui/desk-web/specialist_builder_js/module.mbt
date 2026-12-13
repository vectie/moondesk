///|
/// ui/rabbita-desk/specialist-builder.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_specialist_storage_key_for : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_contract : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_max_records : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_max_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clone : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_unique : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_browser_storage : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_safe_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_safe_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_valid_variant : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_valid_preset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_store : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_catalog_records : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_specialist_brief : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_specialist_controller : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mounted : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_specialist_builder : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_receive_specialist_signal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mount_specialist_builder : Ref[@bridge.V] = Ref(@bridge.missing)
  v_valid_variant.val = @bridge.value((
    v_lineage : @bridge.V,
    v_record : @bridge.V,
  ) => {
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_lineage, "contract"),
                    @bridge.value("moondesk.specialist-variant.v1"),
                  ),
                ),
                () => {
                  @bridge.call(
                    @bridge.call(@bridge.global("Object"), "keys", [v_lineage]),
                    "every",
                    [
                      @bridge.value((v_key : @bridge.V) => {
                        @bridge.call(
                          @bridge.list([
                            @bridge.value("contract"),
                            @bridge.value("source_id"),
                            @bridge.value("source_revision"),
                            @bridge.value("source_name"),
                          ]),
                          "includes",
                          [v_key],
                        )
                      }),
                    ],
                  )
                },
              ),
              () => {
                @bridge.invoke(v_safe_text.val, [
                  @bridge.get(v_lineage, "source_id"),
                  @bridge.value(128),
                ])
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_lineage, "source_id"),
                  @bridge.get(v_record, "id"),
                ),
              )
            },
          ),
          () => {
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(v_lineage, "source_revision"),
            ])
          },
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_lineage, "source_revision"),
              @bridge.value(1),
              ">=",
            ),
          )
        },
      ),
      () => {
        @bridge.invoke(v_safe_text.val, [
          @bridge.get(v_lineage, "source_name"),
          @bridge.value(100),
        ])
      },
    )
  })
  v_valid_preset.val = @bridge.value((v_record : @bridge.V) => {
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.and_then(
                              @bridge.and_then(
                                @bridge.and_then(
                                  @bridge.and_then(
                                    @bridge.and_then(
                                      @bridge.and_then(
                                        @bridge.and_then(
                                          @bridge.and_then(
                                            @bridge.value(
                                              @bridge.equal(
                                                @bridge.get(
                                                  v_record, "contract",
                                                ),
                                                v_contract.val,
                                              ),
                                            ),
                                            () => {
                                              @bridge.invoke(v_safe_text.val, [
                                                @bridge.get(v_record, "id"),
                                                @bridge.value(128),
                                              ])
                                            },
                                          ),
                                          () => {
                                            @bridge.call(
                                              @bridge.global("Number"),
                                              "isSafeInteger",
                                              [
                                                @bridge.get(
                                                  v_record, "revision",
                                                ),
                                              ],
                                            )
                                          },
                                        ),
                                        () => {
                                          @bridge.value(
                                            @bridge.compare(
                                              @bridge.get(v_record, "revision"),
                                              @bridge.value(1),
                                              ">=",
                                            ),
                                          )
                                        },
                                      ),
                                      () => {
                                        @bridge.invoke(v_safe_text.val, [
                                          @bridge.get(v_record, "name"),
                                          @bridge.value(100),
                                        ])
                                      },
                                    ),
                                    () => {
                                      @bridge.invoke(v_safe_text.val, [
                                        @bridge.get(v_record, "purpose"),
                                      ])
                                    },
                                  ),
                                  () => {
                                    @bridge.invoke(v_safe_text.val, [
                                      @bridge.get(v_record, "example"),
                                    ])
                                  },
                                ),
                                () => {
                                  @bridge.invoke(v_safe_text.val, [
                                    @bridge.get(
                                      @bridge.get(v_record, "book"),
                                      "workspace_id",
                                    ),
                                    @bridge.value(512),
                                  ])
                                },
                              ),
                              () => {
                                @bridge.invoke(v_safe_text.val, [
                                  @bridge.get(
                                    @bridge.get(v_record, "book"),
                                    "book_id",
                                  ),
                                  @bridge.value(512),
                                ])
                              },
                            ),
                            () => {
                              @bridge.invoke(v_safe_text.val, [
                                @bridge.get(
                                  @bridge.get(v_record, "book"),
                                  "version",
                                ),
                                @bridge.value(128),
                              ])
                            },
                          ),
                          () => {
                            @bridge.invoke(v_safe_text.val, [
                              @bridge.get(@bridge.get(v_record, "book"), "name"),
                              @bridge.value(256),
                            ])
                          },
                        ),
                        () => {
                          @bridge.call(@bridge.global("Array"), "isArray", [
                            @bridge.get(v_record, "capabilities"),
                          ])
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(
                              @bridge.get(v_record, "capabilities"),
                              "length",
                            ),
                            @bridge.value(16),
                            "<=",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.call(
                        @bridge.get(v_record, "capabilities"),
                        "every",
                        [
                          @bridge.value((v_value : @bridge.V) => {
                            @bridge.invoke(v_safe_text.val, [
                              v_value,
                              @bridge.value(128),
                            ])
                          }),
                        ],
                      )
                    },
                  ),
                  () => {
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_record, "knowledge_paths"),
                    ])
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.get(v_record, "knowledge_paths"),
                        "length",
                      ),
                      @bridge.value(20),
                      "<=",
                    ),
                  )
                },
              ),
              () => {
                @bridge.call(
                  @bridge.get(v_record, "knowledge_paths"),
                  "every",
                  [v_safe_path.val],
                )
              },
            ),
            () => {
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Object"), "hasOwn", [
                      v_record,
                      @bridge.value("imported_from"),
                    ]),
                  ),
                ),
                () => {
                  @bridge.and_then(
                    @bridge.invoke(@bridge.get(bindings, "validImportSource"), [
                      @bridge.get(v_record, "imported_from"),
                    ]),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(v_record, "imported_from"),
                            "source_id",
                          ),
                          @bridge.get(v_record, "id"),
                        ),
                      )
                    },
                  )
                },
              )
            },
          ),
          () => {
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Object"), "hasOwn", [
                    v_record,
                    @bridge.value("variant"),
                  ]),
                ),
              ),
              () => {
                @bridge.invoke(v_valid_variant.val, [
                  @bridge.get(v_record, "variant"),
                  v_record,
                ])
              },
            )
          },
        ),
        () => {
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Object"), "hasOwn", [
                  v_record,
                  @bridge.value("task_form"),
                ]),
              ),
            ),
            () => {
              @bridge.invoke(@bridge.get(bindings, "validTaskForm"), [
                @bridge.get(v_record, "task_form"),
              ])
            },
          )
        },
      ),
      () => {
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Object"), "hasOwn", [
                v_record,
                @bridge.value("composition"),
              ]),
            ),
          ),
          () => {
            @bridge.invoke(@bridge.get(bindings, "validComposition"), [
              @bridge.get(v_record, "composition"),
              v_record,
            ])
          },
        )
      },
    )
  })
  v_parse_store.val = @bridge.value((v_raw : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_raw))) {
      return @bridge.list([])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_raw, "length"),
            @bridge.value(2000000),
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Saved specialists exceed the local size limit."),
        ]),
      )
    }
    let v_data : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
      v_raw,
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_data, "contract"),
                    @bridge.value("moondesk.specialist-library.v1"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_data, "records"),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_data, "records"), "length"),
                    v_max_records.val,
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_data, "records"), "every", [
                    v_valid_preset.val,
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.global("Set"), [
                    @bridge.call(@bridge.get(v_data, "records"), "map", [
                      @bridge.value((v_item : @bridge.V) => {
                        @bridge.get(v_item, "id")
                      }),
                    ]),
                  ]),
                  "size",
                ),
                @bridge.get(@bridge.get(v_data, "records"), "length"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Saved specialists could not be read. Existing storage was left unchanged.",
          ),
        ]),
      )
    }
    return @bridge.get(v_data, "records")
  })
  v_catalog_records.val = @bridge.value((v_payload : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_payload, "contract_id"),
                @bridge.value("moonsuite.agent-catalog.v1"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_payload, "ok"),
                  @bridge.value(true),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_payload, "agents"),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Installed MoonBooks could not be verified."),
        ]),
      )
    }
    let v_records : @bridge.V = @bridge.call(
      @bridge.get(v_payload, "agents"),
      "filter",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_item, "contract_id"),
                              @bridge.value("moonsuite.agent-passport.v1"),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_item, "source_kind"),
                                @bridge.value("moonbook"),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.invoke(v_safe_text.val, [
                            @bridge.get(v_item, "workspace_id"),
                            @bridge.value(512),
                          ])
                        },
                      ),
                      () => {
                        @bridge.invoke(v_safe_text.val, [
                          @bridge.get(v_item, "book_id"),
                          @bridge.value(512),
                        ])
                      },
                    ),
                    () => {
                      @bridge.invoke(v_safe_text.val, [
                        @bridge.get(v_item, "version"),
                        @bridge.value(128),
                      ])
                    },
                  ),
                  () => {
                    @bridge.invoke(v_safe_text.val, [
                      @bridge.get(v_item, "name"),
                      @bridge.value(256),
                    ])
                  },
                ),
                () => {
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_item, "capabilities"),
                  ])
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_item, "capabilities"), "length"),
                    @bridge.value(16),
                    "<=",
                  ),
                )
              },
            ),
            () => {
              @bridge.call(@bridge.get(v_item, "capabilities"), "every", [
                @bridge.value((v_value : @bridge.V) => {
                  @bridge.invoke(v_safe_text.val, [v_value, @bridge.value(128)])
                }),
              ])
            },
          )
        }),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_records, "length"),
            @bridge.get(@bridge.get(v_payload, "agents"), "length"),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Installed MoonBook catalog contains an invalid passport.",
          ),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(
              @bridge.construct(@bridge.global("Set"), [
                @bridge.call(v_records, "map", [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.get(v_item, "workspace_id")
                  }),
                ]),
              ]),
              "size",
            ),
            @bridge.get(v_records, "length"),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Installed MoonBook identities are ambiguous."),
        ]),
      )
    }
    return v_records
  })
  v_specialist_brief.val = @bridge.value((
    v_preset : @bridge.V,
    v_task : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.invoke(v_valid_preset.val, [v_preset])),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Complete the specialist before preparing a trial."),
        ]),
      )
    }
    return @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.list([
            @bridge.value(
              "Specialist: " +
              @bridge.text(@bridge.get(v_preset, "name")) +
              " (revision " +
              @bridge.text(@bridge.get(v_preset, "revision")) +
              ")",
            ),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            if @bridge.truth(@bridge.get(v_preset, "imported_from")) {
              @bridge.list([
                @bridge.value(
                  "Imported definition: " +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(v_preset, "imported_from"),
                      "source_name",
                    ),
                  ) +
                  " · original revision " +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(v_preset, "imported_from"),
                      "source_revision",
                    ),
                  ) +
                  ". File provenance is unverified; this is an independent local creator.",
                ),
              ])
            } else {
              @bridge.list([])
            },
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            if @bridge.truth(@bridge.get(v_preset, "variant")) {
              @bridge.list([
                @bridge.value(
                  "Variant source: " +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_preset, "variant"), "source_name"),
                  ) +
                  " [" +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_preset, "variant"), "source_id"),
                  ) +
                  "] · saved revision " +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(v_preset, "variant"),
                      "source_revision",
                    ),
                  ) +
                  ". This is an independently edited copy; knowledge references remain live.",
                ),
              ])
            } else {
              @bridge.list([])
            },
          ]),
          @bridge.list([
            @bridge.value(
              "Purpose:\n" + @bridge.text(@bridge.get(v_preset, "purpose")) + "",
            ),
          ]),
          @bridge.list([
            @bridge.value(
              "Representative task:\n" +
              @bridge.text(
                @bridge.or_else(v_task, () => @bridge.get(v_preset, "example")),
              ) +
              "",
            ),
          ]),
          @bridge.list([
            @bridge.value(
              "Selected MoonBook: " +
              @bridge.text(@bridge.get(@bridge.get(v_preset, "book"), "name")) +
              " [" +
              @bridge.text(
                @bridge.get(@bridge.get(v_preset, "book"), "book_id"),
              ) +
              "] version " +
              @bridge.text(
                @bridge.get(@bridge.get(v_preset, "book"), "version"),
              ) +
              "",
            ),
          ]),
          @bridge.list([
            @bridge.value(
              "Preferred capabilities: " +
              @bridge.text(
                @bridge.alternative(
                  @bridge.call(@bridge.get(v_preset, "capabilities"), "join", [
                    @bridge.value(", "),
                  ]),
                  () => @bridge.value("Ordinary Book chat"),
                ),
              ) +
              "",
            ),
          ]),
          @bridge.list([
            @bridge.value(
              "Selected knowledge references:\n" +
              @bridge.text(
                @bridge.alternative(
                  @bridge.call(
                    @bridge.call(
                      @bridge.get(v_preset, "knowledge_paths"),
                      "map",
                      [
                        @bridge.value((v_path : @bridge.V) => {
                          @bridge.add(@bridge.value("@"), v_path)
                        }),
                      ],
                    ),
                    "join",
                    [@bridge.value("\n")],
                  ),
                  () => @bridge.value("(No additional files selected)"),
                ),
              ) +
              "",
            ),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            if @bridge.truth(@bridge.get(v_preset, "composition")) {
              @bridge.list([
                @bridge.invoke(
                  @bridge.get(bindings, "compositionInstructions"),
                  [@bridge.get(v_preset, "composition")],
                ),
              ])
            } else {
              @bridge.list([])
            },
          ]),
          @bridge.list([
            @bridge.value(
              "Use the selected knowledge references where relevant. Preserve source links and distinguish facts from inference. Report missing or changed sources.",
            ),
          ]),
          @bridge.list([
            @bridge.value(
              "This brief expresses task preferences. It grants no tools, access, external effects, or recurring work. Existing Book context and runtime permissions still apply.",
            ),
          ]),
        ]),
      ),
      "join",
      [@bridge.value("\n\n")],
    )
  })
  v_create_specialist_controller.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_6749 : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.object([])
    })
    let v_scope : @bridge.V = @bridge.get(group_6749, "scope")
    let v_request : @bridge.V = @bridge.defaulted(
      @bridge.get(group_6749, "fetch"),
      () => {
        @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "fetch"),
          "bind",
          [@bridge.global("globalThis")],
        )
      },
    )
    let v_storage : @bridge.V = @bridge.defaulted(
      @bridge.get(group_6749, "storage"),
      () => @bridge.invoke(v_browser_storage.val, []),
    )
    let v_dispatch : @bridge.V = @bridge.defaulted(
      @bridge.get(group_6749, "dispatch"),
      () => {
        @bridge.variadic(
          @bridge.value((v_args : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(
                      @bridge.kind(
                        @bridge.get(
                          @bridge.global("globalThis"),
                          "__moondeskWorkspaceFeaturesDispatch",
                        ),
                      ),
                    ),
                    @bridge.value("function"),
                  ),
                ),
              ) {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value(
                    "The chat bridge is unavailable. Reload Desk before trying again.",
                  ),
                ]),
              )
            }
            @bridge.call(
              @bridge.global("globalThis"),
              "__moondeskWorkspaceFeaturesDispatch",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_args]),
              ]),
            )
            |> ignore
            @bridge.missing
          }),
        )
      },
    )
    let v_id : @bridge.V = @bridge.defaulted(@bridge.get(group_6749, "id"), () => {
      @bridge.value(() => {
        @bridge.call(
          @bridge.get(@bridge.global("globalThis"), "crypto"),
          "randomUUID",
          [],
        )
      })
    })
    let v_changed : @bridge.V = @bridge.defaulted(
      @bridge.get(group_6749, "changed"),
      () => @bridge.value(() => @bridge.missing),
    )
    let v_api : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_storage_key : @bridge.V = @bridge.invoke(
      v_specialist_storage_key_for.val,
      [v_scope],
    )
    let v_state : @bridge.V = @bridge.object([
      ("open", @bridge.value(false)),
      ("loading", @bridge.value(false)),
      ("searching", @bridge.value(false)),
      ("preparing", @bridge.value(false)),
      ("records", @bridge.list([])),
      ("agents", @bridge.list([])),
      ("hits", @bridge.list([])),
      ("draft", @bridge.null_value),
      ("created", @bridge.null_value),
      ("editing", @bridge.value(true)),
      ("status", @bridge.value("")),
      ("storage_error", @bridge.value("")),
      ("pending", @bridge.value("")),
      ("prepared", @bridge.value("")),
      ("taskValues", @bridge.object([])),
      ("taskPreview", @bridge.value("")),
      ("csv", @bridge.null_value),
      ("csvLoading", @bridge.value(false)),
      ("portableImport", @bridge.null_value),
      ("importLoading", @bridge.value(false)),
      ("taskFiles", @bridge.list([])),
      ("taskFileLoading", @bridge.value(false)),
      ("stageReplacement", @bridge.null_value),
      ("refinement", @bridge.null_value),
      ("stageJourney", @bridge.null_value),
      ("stageTask", @bridge.value("")),
    ])
    let mut v_base_record : @bridge.V = @bridge.null_value
    let mut v_store_snapshot : @bridge.V = @bridge.null_value
    let mut v_generation : @bridge.V = @bridge.value(0)
    let mut v_search_generation : @bridge.V = @bridge.value(0)
    let mut v_try_generation : @bridge.V = @bridge.value(0)
    let mut v_csv_generation : @bridge.V = @bridge.value(0)
    let mut v_import_generation : @bridge.V = @bridge.value(0)
    let mut v_task_file_generation : @bridge.V = @bridge.value(0)
    let v_notify : @bridge.V = @bridge.value(() => {
      @bridge.invoke(v_changed, [v_state])
    })
    let v_fail : @bridge.V = @bridge.value((v_error : @bridge.V) => {
      @bridge.put(
        v_state,
        "status",
        @bridge.alternative(@bridge.get(v_error, "message"), () => {
          @bridge.value("This action could not be completed.")
        }),
      )
      |> ignore
      @bridge.invoke(v_notify, []) |> ignore
      return @bridge.value(false)
    })
    let v_read_store : @bridge.V = @bridge.value(() => {
      match
        @bridge.attempt(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_safe_text.val, [
                      v_scope,
                      @bridge.value(8192),
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(v_scope, @bridge.value("[\"\",\"\",\"\"]")),
                  )
                },
              ),
            ) {
            return Some(
              @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value(
                    "The Desk library scope is not ready. Refresh Pack Home before building a specialist.",
                  ),
                ]),
              ),
            )
          }
          if @bridge.truth(@bridge.value(!@bridge.truth(v_storage))) {
            return Some(
              @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value(
                    "Browser storage is unavailable. You can create and try, but saving is unavailable.",
                  ),
                ]),
              ),
            )
          }
          ({
            v_store_snapshot = @bridge.call(v_storage, "getItem", [
              v_storage_key,
            ])
            v_store_snapshot
          })
          |> ignore
          @bridge.put(
            v_state,
            "records",
            @bridge.invoke(v_parse_store.val, [v_store_snapshot]),
          )
          |> ignore
          @bridge.put(v_state, "storage_error", @bridge.value("")) |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.put(v_state, "storage_error", @bridge.get(v_error, "message"))
          |> ignore
          @bridge.put(v_state, "records", @bridge.list([])) |> ignore
        }
      }
      @bridge.missing
    })
    let v_load_catalog : @bridge.V = @bridge.value(() => {
      @bridge.promise(() => {
        let v_response : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_request, [
            @bridge.value("/api/desktop/agents"),
          ]),
        )
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.value(
                "Installed MoonBooks could not be loaded. Retry when Desk is connected.",
              ),
            ]),
          )
        }
        return @bridge.checked_invoke(v_catalog_records.val, [
          @bridge.resolve(@bridge.checked_call(v_response, "json", [])),
        ])
      })
    })
    let v_selected_agent : @bridge.V = @bridge.value(() => {
      @bridge.call(@bridge.get(v_state, "agents"), "find", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "workspace_id"),
              @bridge.get(
                @bridge.get(@bridge.get(v_state, "draft"), "book"),
                "workspace_id",
              ),
            ),
          )
        }),
      ])
    })
    let v_validate_book : @bridge.V = @bridge.value((v_preset : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_safe_text.val, [v_scope, @bridge.value(8192)]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(v_scope, @bridge.value("[\"\",\"\",\"\"]")),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "The Desk library scope is not ready. Refresh Pack Home first.",
            ),
          ]),
        )
      }
      let v_agent : @bridge.V = @bridge.call(
        @bridge.get(v_state, "agents"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "workspace_id"),
                @bridge.get(@bridge.get(v_preset, "book"), "workspace_id"),
              ),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_agent)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_agent, "status"),
                @bridge.value("ready"),
              ),
            )
          }),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "This MoonBook is unavailable. Choose a ready Book before trying or saving.",
            ),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_agent, "book_id"),
                @bridge.get(@bridge.get(v_preset, "book"), "book_id"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_agent, "version"),
                  @bridge.get(@bridge.get(v_preset, "book"), "version"),
                ),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "The MoonBook identity or version changed. Revise and reselect it before trying or saving.",
            ),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.call(@bridge.get(v_preset, "capabilities"), "some", [
            @bridge.value((v_value : @bridge.V) => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(v_agent, "capabilities"),
                    "includes",
                    [v_value],
                  ),
                ),
              )
            }),
          ]),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "A selected capability is no longer declared. Revise the selection.",
            ),
          ]),
        )
      }
      @bridge.missing
    })
    let v_reset_csv : @bridge.V = @bridge.value(() => {
      ({
        let prior = v_csv_generation
        ({
          v_csv_generation = @bridge.add(v_csv_generation, @bridge.value(1))
          v_csv_generation
        })
        |> ignore
        prior
      })
      |> ignore
      @bridge.put(v_state, "csv", @bridge.null_value) |> ignore
      @bridge.put(v_state, "csvLoading", @bridge.value(false)) |> ignore
      @bridge.missing
    })
    let v_reset_import : @bridge.V = @bridge.value(() => {
      ({
        let prior = v_import_generation
        ({
          v_import_generation = @bridge.add(
            v_import_generation,
            @bridge.value(1),
          )
          v_import_generation
        })
        |> ignore
        prior
      })
      |> ignore
      @bridge.put(v_state, "portableImport", @bridge.null_value) |> ignore
      @bridge.put(v_state, "importLoading", @bridge.value(false)) |> ignore
      @bridge.missing
    })
    let v_invalidate_file_previews : @bridge.V = @bridge.value(() => {
      @bridge.put(v_state, "taskPreview", @bridge.value("")) |> ignore
      if @bridge.truth(@bridge.get(v_state, "csv")) {
        @bridge.put(@bridge.get(v_state, "csv"), "inspected", @bridge.list([]))
        |> ignore
        @bridge.put(@bridge.get(v_state, "csv"), "selected", @bridge.null_value)
        |> ignore
      }
      @bridge.missing
    })
    let v_reset_files : @bridge.V = @bridge.value(() => {
      ({
        let prior = v_task_file_generation
        ({
          v_task_file_generation = @bridge.add(
            v_task_file_generation,
            @bridge.value(1),
          )
          v_task_file_generation
        })
        |> ignore
        prior
      })
      |> ignore
      @bridge.put(v_state, "taskFileLoading", @bridge.value(false)) |> ignore
      @bridge.put(v_state, "taskFiles", @bridge.list([])) |> ignore
      @bridge.invoke(v_invalidate_file_previews, []) |> ignore
      @bridge.missing
    })
    let v_task_brief : @bridge.V = @bridge.value((
      v_preset : @bridge.V,
      v_task : @bridge.V,
    ) => {
      @bridge.invoke(@bridge.get(bindings, "withTaskFiles"), [
        @bridge.invoke(v_specialist_brief.val, [v_preset, v_task]),
        @bridge.get(v_state, "taskFiles"),
      ])
    })
    let v_inspect_csv_rows : @bridge.V = @bridge.value((
      v_csv : @bridge.V,
      arg_1 : @bridge.V,
    ) => {
      let v_corrections : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.get(v_csv, "corrections")
      })
      @bridge.call(
        @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
          @bridge.get(@bridge.get(v_csv, "creator"), "task_form"),
          v_csv,
          @bridge.get(v_csv, "mapping"),
          v_corrections,
        ]),
        "map",
        [
          @bridge.value((v_row : @bridge.V) => {
            let mut v_brief : @bridge.V = @bridge.value("")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.get(v_row, "errors"), "length"),
                  ),
                ),
              ) {
              match
                @bridge.attempt(() => {
                  ({
                    v_brief = @bridge.invoke(v_task_brief, [
                      @bridge.get(v_csv, "creator"),
                      @bridge.get(v_row, "task"),
                    ])
                    v_brief
                  })
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  @bridge.call(@bridge.get(v_row, "errors"), "push", [
                    @bridge.get(v_error, "message"),
                  ])
                  |> ignore
                }
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_brief, "length"),
                      @bridge.value(48000),
                      ">",
                    ),
                  ),
                ) {
                @bridge.call(@bridge.get(v_row, "errors"), "push", [
                  @bridge.value(
                    "The filled brief exceeds the 48,000-character chat limit.",
                  ),
                ])
                |> ignore
                ({
                  v_brief = @bridge.value("")
                  v_brief
                })
                |> ignore
              }
            }
            return {
              let object_10729 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_10729, v_row,
              ])
              |> ignore
              @bridge.put(object_10729, "brief", v_brief) |> ignore
              object_10729
            }
          }),
        ],
      )
    })
    let v_saved_task_creator : @bridge.V = @bridge.value(() => {
      let v_creator : @bridge.V = @bridge.get(v_state, "created")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_creator, "task_form"))),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_state, "records"), "some", [
                    @bridge.value((v_record : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            v_record,
                          ]),
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            v_creator,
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
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Choose an unchanged saved creator with a task form, or save this revision first.",
            ),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_storage)), () => {
              @bridge.get(v_state, "storage_error")
            }),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(v_storage, "getItem", [v_storage_key]),
                  v_store_snapshot,
                ),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Saved creators changed or storage is unavailable. Close and reopen before restoring a checkpoint; your current batch is kept.",
            ),
          ]),
        )
      }
      return v_creator
    })
    let v_reset_task : @bridge.V = @bridge.value(() => {
      @bridge.put(v_state, "stageJourney", @bridge.null_value) |> ignore
      @bridge.put(v_state, "stageTask", @bridge.value("")) |> ignore
      @bridge.put(v_state, "stageReplacement", @bridge.null_value) |> ignore
      @bridge.invoke(v_reset_files, []) |> ignore
      @bridge.invoke(v_reset_import, []) |> ignore
      @bridge.put(v_state, "taskValues", @bridge.object([])) |> ignore
      @bridge.put(v_state, "taskPreview", @bridge.value("")) |> ignore
      @bridge.invoke(v_reset_csv, []) |> ignore
      @bridge.missing
    })
    let v_new_draft : @bridge.V = @bridge.value(() => {
      if @bridge.truth(
          @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
            @bridge.get(v_state, "refinement")
          }),
        ) {
        return @bridge.value(false)
      }
      @bridge.put(
        v_state,
        "draft",
        @bridge.object([
          ("name", @bridge.value("")),
          ("purpose", @bridge.value("")),
          ("example", @bridge.value("")),
          ("book", @bridge.null_value),
          ("capabilities", @bridge.list([])),
          ("knowledge_paths", @bridge.list([])),
        ]),
      )
      |> ignore
      @bridge.put(v_state, "created", @bridge.null_value) |> ignore
      @bridge.put(v_state, "editing", @bridge.value(true)) |> ignore
      @bridge.invoke(v_reset_task, []) |> ignore
      @bridge.put(v_state, "hits", @bridge.list([])) |> ignore
      @bridge.put(v_state, "prepared", @bridge.value("")) |> ignore
      @bridge.put(v_state, "status", @bridge.value("")) |> ignore
      ({
        v_base_record = @bridge.null_value
        v_base_record
      })
      |> ignore
      ({
        let prior = v_search_generation
        ({
          v_search_generation = @bridge.add(
            v_search_generation,
            @bridge.value(1),
          )
          v_search_generation
        })
        |> ignore
        prior
      })
      |> ignore
      @bridge.invoke(v_notify, []) |> ignore
      @bridge.missing
    })
    let v_prepare_brief : @bridge.V = @bridge.value((
      v_preset : @bridge.V,
      v_prepared_prompt : @bridge.V,
    ) => {
      let mut v_preset = v_preset
      @bridge.promise(() => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "csvLoading"),
                ),
                () => @bridge.get(v_state, "importLoading"),
              ),
              () => @bridge.get(v_state, "taskFileLoading"),
            ),
          ) {
          return @bridge.value(false)
        }
        ({
          v_preset = @bridge.checked_invoke(v_clone.val, [v_preset])
          v_preset
        })
        |> ignore
        @bridge.put(v_state, "preparing", @bridge.value(true)) |> ignore
        @bridge.put(
          v_state,
          "status",
          @bridge.value("Checking the Book before preparing your example…"),
        )
        |> ignore
        let v_current : @bridge.V = {
          v_try_generation = @bridge.add(v_try_generation, @bridge.value(1))
          v_try_generation
        }
        @bridge.checked_invoke(v_notify, []) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_agents : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_load_catalog, []),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.equal(v_current, v_try_generation)),
                  () => {
                    @bridge.value(!@bridge.truth(@bridge.get(v_state, "open")))
                  },
                ),
              ) {
              return Some(@bridge.value(false))
            }
            @bridge.put(v_state, "agents", v_agents) |> ignore
            @bridge.checked_invoke(v_validate_book, [v_preset]) |> ignore
            let v_record : @bridge.V = @bridge.checked_invoke(v_clone.val, [
              v_preset,
            ])
            let v_request_id : @bridge.V = @bridge.checked_invoke(v_id, [])
            let v_prompt : @bridge.V = v_prepared_prompt
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_prompt, "length"),
                    @bridge.value(48000),
                    ">",
                  ),
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value(
                      "The specialist brief exceeds the 48,000-character chat limit. Revise it before trying.",
                    ),
                  ]),
                ),
              )
            }
            @bridge.put(v_state, "pending", v_request_id) |> ignore
            @bridge.checked_invoke(v_dispatch, [
              @bridge.value("prepare-specialist"),
              @bridge.get(@bridge.get(v_record, "book"), "workspace_id"),
              v_prompt,
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("request_id", v_request_id),
                  ("library_scope", v_scope),
                  (
                    "book_id",
                    @bridge.get(@bridge.get(v_record, "book"), "book_id"),
                  ),
                  (
                    "version",
                    @bridge.get(@bridge.get(v_record, "book"), "version"),
                  ),
                  ("capabilities", @bridge.get(v_record, "capabilities")),
                  ("knowledge_paths", @bridge.get(v_record, "knowledge_paths")),
                ]),
              ]),
              @bridge.value(""),
            ])
            |> ignore
            return Some(@bridge.value(true))
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_current, v_try_generation)),
              ) {
              @bridge.put(v_state, "preparing", @bridge.value(false)) |> ignore
              @bridge.put(v_state, "pending", @bridge.value("")) |> ignore
              return @bridge.checked_invoke(v_fail, [v_error])
            }
            return @bridge.value(false)
          }
        }
        @bridge.missing
      })
    })
    let v_replacement_draft : @bridge.V = @bridge.value((
      v_index : @bridge.V,
      v_source_id : @bridge.V,
    ) => {
      let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_stages : Ref[@bridge.V] = Ref(@bridge.missing)
      v_draft.val = @bridge.get(v_state, "draft")
      v_stages.val = @bridge.get(
        @bridge.get(v_draft.val, "composition"),
        "stages",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isInteger", [v_index]),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(v_stages.val, @bridge.text(v_index))),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value("Choose an existing stage to replace."),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_storage)), () => {
              @bridge.get(v_state, "storage_error")
            }),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(v_storage, "getItem", [v_storage_key]),
                  v_store_snapshot,
                ),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Saved specialists changed or storage is unavailable. Close and reopen before reviewing a replacement; your draft is kept.",
            ),
          ]),
        )
      }
      let v_source : @bridge.V = @bridge.call(
        @bridge.get(v_state, "records"),
        "find",
        [
          @bridge.value((v_record : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_record, "id"), v_source_id),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_source)), () => {
              @bridge.get(v_source, "composition")
            }),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.invoke(v_valid_preset.val, [v_source])),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Choose a saved single-stage specialist for the replacement.",
            ),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_source, "id"),
                @bridge.get(@bridge.get(v_state, "created"), "id"),
              ),
            ),
            () => {
              @bridge.call(v_stages.val, "some", [
                @bridge.value((v_stage : @bridge.V, v_position : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.value(!@bridge.equal(v_position, v_index)),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(@bridge.get(v_stage, "source"), "id"),
                          @bridge.get(v_source, "id"),
                        ),
                      )
                    },
                  )
                }),
              ])
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "This replacement would duplicate another stage or include the creator itself.",
            ),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.invoke(@bridge.get(bindings, "sameCompositionBook"), [
                @bridge.get(v_draft.val, "book"),
                @bridge.get(v_source, "book"),
              ]),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "The replacement must use the same exact MoonBook and version. Your draft is unchanged.",
            ),
          ]),
        )
      }
      @bridge.invoke(v_validate_book, [v_source]) |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(
                  @bridge.get(v_stages.val, @bridge.text(v_index)),
                  "source",
                ),
              ]),
              @bridge.call(@bridge.global("JSON"), "stringify", [v_source]),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "This stage already uses that exact saved definition.",
            ),
          ]),
        )
      }
      let v_candidate : @bridge.V = @bridge.invoke(v_clone.val, [v_draft.val])
      @bridge.put(
        @bridge.get(
          @bridge.get(@bridge.get(v_candidate, "composition"), "stages"),
          @bridge.text(v_index),
        ),
        "source",
        @bridge.invoke(v_clone.val, [v_source]),
      )
      |> ignore
      let v_selections : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compositionSelections"),
        [@bridge.get(v_candidate, "composition")],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.get(v_selections, "knowledge_paths"),
                  "length",
                ),
                @bridge.value(20),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(v_selections, "capabilities"),
                    "length",
                  ),
                  @bridge.value(16),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "The replacement would exceed 20 knowledge files or 16 capabilities. Your draft is unchanged.",
            ),
          ]),
        )
      }
      @bridge.call(@bridge.global("Object"), "assign", [
        v_candidate, v_selections,
      ])
      |> ignore
      return v_candidate
    })
    v_api.val = @bridge.object([
      ("state", v_state),
      ("selectedAgent", v_selected_agent),
      ("taskBrief", v_task_brief),
      (
        "editStageTask",
        @bridge.value((v_value : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                @bridge.get(v_state, "stageJourney")
              }),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(v_state, "stageTask", v_value) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "startStageJourney",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_state, "open")),
                          ),
                          () => @bridge.get(v_state, "editing"),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.get(
                                @bridge.get(v_state, "created"),
                                "composition",
                              ),
                            ),
                          )
                        },
                      ),
                      () => @bridge.get(v_state, "preparing"),
                    ),
                    () => @bridge.get(v_state, "taskFileLoading"),
                  ),
                  () => @bridge.get(v_state, "refinement"),
                ),
                () => @bridge.get(v_state, "stageJourney"),
              ),
            ) {
            return @bridge.value(false)
          }
          match
            @bridge.attempt(() => {
              let v_task : @bridge.V = @bridge.alternative(
                @bridge.get(v_state, "stageTask"),
                () => @bridge.get(@bridge.get(v_state, "created"), "example"),
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.invoke(v_safe_text.val, [v_task])),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("Enter a task of up to 8,000 characters."),
                    ]),
                  ),
                )
              }
              @bridge.put(
                v_state,
                "stageJourney",
                @bridge.object([
                  (
                    "creator",
                    @bridge.invoke(v_clone.val, [
                      @bridge.get(v_state, "created"),
                    ]),
                  ),
                  ("task", v_task),
                  (
                    "files",
                    @bridge.invoke(v_clone.val, [
                      @bridge.get(v_state, "taskFiles"),
                    ]),
                  ),
                  ("index", @bridge.value(0)),
                  ("outputs", @bridge.list([])),
                  ("preview", @bridge.value("")),
                ]),
              )
              |> ignore
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Stage work keeps this task and its files in this page session. Prepare one stage, use ordinary Send, then paste the response you want to hand onward.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "selectJourneyStage",
        @bridge.value((v_index : @bridge.V) => {
          let v_run : @bridge.V = @bridge.get(v_state, "stageJourney")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(!@bridge.truth(v_run)),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(
                              @bridge.global("Number"),
                              "isInteger",
                              [v_index],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_index, @bridge.value(0), "<"),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_index,
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_run, "creator"),
                              "composition",
                            ),
                            "stages",
                          ),
                          "length",
                        ),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_index,
                      @bridge.get(@bridge.get(v_run, "outputs"), "length"),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(v_run, "index", v_index) |> ignore
          @bridge.put(v_run, "preview", @bridge.value("")) |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "recordStageOutput",
        @bridge.value((v_value : @bridge.V) => {
          let v_run : @bridge.V = @bridge.get(v_state, "stageJourney")
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_run)), () => {
                @bridge.get(v_state, "preparing")
              }),
            ) {
            return @bridge.value(false)
          }
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.invoke(v_safe_text.val, [v_value])),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Paste the observed stage response, up to 8,000 characters.",
                      ),
                    ]),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_run, "outputs"),
                        @bridge.text(@bridge.get(v_run, "index")),
                      ),
                      v_value,
                    ),
                  ),
                ) {
                @bridge.put(
                  v_run,
                  "outputs",
                  @bridge.call(@bridge.get(v_run, "outputs"), "slice", [
                    @bridge.value(0),
                    @bridge.get(v_run, "index"),
                  ]),
                )
                |> ignore
                @bridge.call(@bridge.get(v_run, "outputs"), "push", [v_value])
                |> ignore
                @bridge.put(v_run, "preview", @bridge.value("")) |> ignore
              }
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Response recorded as operator-provided text. Later responses were cleared if this handoff changed. Select the next stage when ready.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "previewJourneyStage",
        @bridge.value(() => {
          let v_run : @bridge.V = @bridge.get(v_state, "stageJourney")
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_run)), () => {
                @bridge.get(v_state, "preparing")
              }),
            ) {
            return @bridge.value(false)
          }
          match
            @bridge.attempt(() => {
              let v_task : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_stage : @bridge.V = @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_run, "creator"), "composition"),
                  "stages",
                ),
                @bridge.text(@bridge.get(v_run, "index")),
              )
              v_task.val = @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.list([
                      @bridge.value(
                        "Original composed task:\n" +
                        @bridge.text(@bridge.get(v_run, "task")) +
                        "",
                      ),
                    ]),
                    @bridge.list([
                      @bridge.value(
                        "Composition: " +
                        @bridge.text(
                          @bridge.get(@bridge.get(v_run, "creator"), "name"),
                        ) +
                        " revision " +
                        @bridge.text(
                          @bridge.get(@bridge.get(v_run, "creator"), "revision"),
                        ) +
                        "; stage " +
                        @bridge.text(
                          @bridge.add(
                            @bridge.get(v_run, "index"),
                            @bridge.value(1),
                          ),
                        ) +
                        " of " +
                        @bridge.text(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(v_run, "creator"),
                                "composition",
                              ),
                              "stages",
                            ),
                            "length",
                          ),
                        ) +
                        ".",
                      ),
                    ]),
                    @bridge.list([
                      @bridge.value(
                        "Overall purpose:\n" +
                        @bridge.text(
                          @bridge.get(@bridge.get(v_run, "creator"), "purpose"),
                        ) +
                        "",
                      ),
                    ]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      if @bridge.truth(@bridge.get(v_run, "index")) {
                        @bridge.list([
                          @bridge.value(
                            "Previous stage response (operator-provided text):\n" +
                            @bridge.text(
                              @bridge.get(
                                @bridge.get(v_run, "outputs"),
                                @bridge.text(
                                  @bridge.value(
                                    @bridge.number(@bridge.get(v_run, "index")) -
                                    @bridge.number(@bridge.value(1)),
                                  ),
                                ),
                              ),
                            ) +
                            "",
                          ),
                        ])
                      } else {
                        @bridge.list([])
                      },
                    ]),
                    @bridge.list([
                      @bridge.value(
                        "Required output / handoff:\n" +
                        @bridge.text(@bridge.get(v_stage, "handoff")) +
                        "",
                      ),
                    ]),
                    @bridge.list([
                      @bridge.value(
                        "Perform only this stage. The operator will review and carry the response to the next stage.",
                      ),
                    ]),
                  ]),
                ),
                "join",
                [@bridge.value("\n\n")],
              )
              @bridge.put(
                v_run,
                "preview",
                @bridge.invoke(@bridge.get(bindings, "withTaskFiles"), [
                  @bridge.invoke(v_specialist_brief.val, [
                    @bridge.get(v_stage, "source"),
                    v_task.val,
                  ]),
                  @bridge.get(v_run, "files"),
                ]),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_run, "preview"), "length"),
                      @bridge.value(48000),
                      ">",
                    ),
                  ),
                ) {
                @bridge.put(v_run, "preview", @bridge.value("")) |> ignore
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "This stage brief exceeds the 48,000-character chat limit. Shorten the task or recorded handoff.",
                      ),
                    ]),
                  ),
                )
              }
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "prepareJourneyStage",
        @bridge.value(() => {
          let v_run : @bridge.V = @bridge.get(v_state, "stageJourney")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_run)), () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_run, "preview")))
                }),
                () => @bridge.get(v_state, "preparing"),
              ),
            ) {
            return @bridge.value(false)
          }
          return @bridge.invoke(v_prepare_brief, [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_run, "creator"), "composition"),
                  "stages",
                ),
                @bridge.text(@bridge.get(v_run, "index")),
              ),
              "source",
            ),
            @bridge.get(v_run, "preview"),
          ])
        }),
      ),
      (
        "finishStageJourney",
        @bridge.value(() => {
          if @bridge.truth(@bridge.get(v_state, "preparing")) {
            return @bridge.value(false)
          }
          @bridge.put(v_state, "stageJourney", @bridge.null_value) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value("Stage work cleared from this page session."),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "improveTaskCreator",
        @bridge.value((v_index : @bridge.V) => {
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
                                @bridge.value(
                                  !@bridge.truth(@bridge.get(v_state, "open")),
                                ),
                                () => @bridge.get(v_state, "editing"),
                              ),
                              () => @bridge.get(v_state, "refinement"),
                            ),
                            () => @bridge.get(v_state, "preparing"),
                          ),
                          () => @bridge.get(v_state, "loading"),
                        ),
                        () => @bridge.get(v_state, "csvLoading"),
                      ),
                      () => @bridge.get(v_state, "importLoading"),
                    ),
                    () => @bridge.get(v_state, "taskFileLoading"),
                  ),
                  () => @bridge.get(@bridge.get(v_state, "csv"), "editor"),
                ),
                () => @bridge.get(@bridge.get(v_state, "csv"), "resultEditor"),
              ),
            ) {
            return @bridge.value(false)
          }
          match
            @bridge.attempt(() => {
              let group_18451 : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "beginTaskRefinement"),
                [@bridge.get(v_state, "csv"), v_index, v_specialist_brief.val],
              )
              let v_draft : @bridge.V = @bridge.get(group_18451, "draft")
              let v_context : @bridge.V = @bridge.get(group_18451, "context")
              @bridge.put(v_state, "refinement", v_context) |> ignore
              @bridge.put(v_state, "draft", v_draft) |> ignore
              @bridge.put(v_state, "created", @bridge.null_value) |> ignore
              @bridge.put(v_state, "editing", @bridge.value(true)) |> ignore
              ({
                v_base_record = @bridge.null_value
                v_base_record
              })
              |> ignore
              @bridge.invoke(v_reset_import, []) |> ignore
              @bridge.put(v_state, "hits", @bridge.list([])) |> ignore
              @bridge.put(v_state, "prepared", @bridge.value("")) |> ignore
              @bridge.put(v_state, "searching", @bridge.value(false)) |> ignore
              ({
                let prior = v_search_generation
                ({
                  v_search_generation = @bridge.add(
                    v_search_generation,
                    @bridge.value(1),
                  )
                  v_search_generation
                })
                |> ignore
                prior
              })
              |> ignore
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Write a concrete correction in Purpose, then Create specialist. This independent variant keeps the original creator and observation; retry uses the exact captured task and task files.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "prepareRefinedTask",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "open")),
                      ),
                      () => @bridge.get(v_state, "editing"),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "refinement")),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_state, "created")),
                    )
                  },
                ),
                () => @bridge.get(v_state, "preparing"),
              ),
            ) {
            return @bridge.value(false)
          }
          match
            @bridge.attempt(() => {
              let v_prompt : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "refinedTaskBrief"),
                [
                  @bridge.get(v_state, "refinement"),
                  @bridge.get(v_state, "created"),
                  v_specialist_brief.val,
                ],
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      v_prompt,
                      @bridge.get(@bridge.get(v_state, "refinement"), "preview"),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "The corrected brief changed. Revise and create it again before retrying.",
                      ),
                    ]),
                  ),
                )
              }
              return Some(
                @bridge.invoke(v_prepare_brief, [
                  @bridge.get(v_state, "created"),
                  v_prompt,
                ]),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "returnToTaskObservations",
        @bridge.value(() => {
          let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_state, "refinement")),
                    )
                  },
                ),
                () => @bridge.get(v_state, "preparing"),
              ),
            ) {
            return @bridge.value(false)
          }
          v_source.val = @bridge.get(
            @bridge.get(v_state, "refinement"),
            "source",
          )
          @bridge.put(
            v_state,
            "created",
            @bridge.invoke(v_clone.val, [v_source.val]),
          )
          |> ignore
          @bridge.put(
            v_state,
            "draft",
            @bridge.invoke(v_clone.val, [v_source.val]),
          )
          |> ignore
          @bridge.put(v_state, "editing", @bridge.value(false)) |> ignore
          ({
            v_base_record = @bridge.call(@bridge.global("JSON"), "stringify", [
              v_source.val,
            ])
            v_base_record
          })
          |> ignore
          @bridge.put(v_state, "refinement", @bridge.null_value) |> ignore
          @bridge.put(v_state, "hits", @bridge.list([])) |> ignore
          @bridge.put(v_state, "prepared", @bridge.value("")) |> ignore
          @bridge.put(v_state, "searching", @bridge.value(false)) |> ignore
          ({
            let prior = v_search_generation
            ({
              v_search_generation = @bridge.add(
                v_search_generation,
                @bridge.value(1),
              )
              v_search_generation
            })
            |> ignore
            prior
          })
          |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Returned to the original observation batch. Saved variants are kept; unsaved correction edits were discarded.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "taskObservationStatuses",
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              let v_rows : @bridge.V = @bridge.invoke(v_inspect_csv_rows, [
                @bridge.get(v_state, "csv"),
              ])
              return Some(
                @bridge.call(
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_state, "csv"), "observations"),
                    () => @bridge.list([]),
                  ),
                  "map",
                  [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.invoke(
                        @bridge.get(bindings, "sameObservedTask"),
                        [
                          v_item,
                          @bridge.get(v_state, "csv"),
                          @bridge.get(
                            v_rows,
                            @bridge.text(@bridge.get(v_item, "row_index")),
                          ),
                        ],
                      )
                    }),
                  ],
                ),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) =>
              return @bridge.call(
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_state, "csv"), "observations"),
                  () => @bridge.list([]),
                ),
                "map",
                [@bridge.value(() => @bridge.value(false))],
              )
          }
          @bridge.missing
        }),
      ),
      (
        "beginTaskObservation",
        @bridge.value((v_index : @bridge.V) => {
          match
            @bridge.attempt(() => {
              let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
              v_csv.val = @bridge.get(v_state, "csv")
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.value(
                                  !@bridge.truth(@bridge.get(v_state, "open")),
                                ),
                                () => @bridge.get(v_state, "editing"),
                              ),
                              () => @bridge.value(!@bridge.truth(v_csv.val)),
                            ),
                            () => @bridge.get(v_csv.val, "editor"),
                          ),
                          () => @bridge.get(v_csv.val, "resultEditor"),
                        ),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => @bridge.get(v_state, "csvLoading"),
                    ),
                    () => @bridge.get(v_state, "taskFileLoading"),
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              let v_row : @bridge.V = @bridge.get(
                @bridge.invoke(v_inspect_csv_rows, [v_csv.val]),
                @bridge.text(v_index),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(!@bridge.truth(v_row)),
                        () => {
                          @bridge.get(@bridge.get(v_row, "errors"), "length")
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_csv.val, "selected"),
                            v_index,
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_row, "brief"),
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_csv.val, "inspected"),
                              @bridge.text(v_index),
                            ),
                            "brief",
                          ),
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Inspect and select a valid current task before recording its response.",
                      ),
                    ]),
                  ),
                )
              }
              @bridge.put(
                v_csv.val,
                "resultEditor",
                @bridge.object([
                  ("index", v_index),
                  (
                    "binding",
                    @bridge.invoke(
                      @bridge.get(bindings, "captureTaskObservation"),
                      [
                        v_csv.val,
                        v_index,
                        v_row,
                        @bridge.value("placeholder"),
                        @bridge.value(""),
                      ],
                    ),
                  ),
                  ("output", @bridge.value("")),
                  ("notes", @bridge.value("")),
                ]),
              )
              |> ignore
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Paste the response you observed separately. Saving records your observation, not a verified run or successful completion.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "editTaskObservation",
        @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
          let v_editor : @bridge.V = @bridge.get(
            @bridge.get(v_state, "csv"),
            "resultEditor",
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_state, "open")),
                        ),
                        () => @bridge.value(!@bridge.truth(v_editor)),
                      ),
                      () => @bridge.get(v_state, "preparing"),
                    ),
                    () => @bridge.get(v_state, "csvLoading"),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.list([
                            @bridge.value("output"),
                            @bridge.value("notes"),
                          ]),
                          "includes",
                          [v_key],
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(@bridge.kind(v_value)),
                      @bridge.value("string"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_value, "length"),
                  @bridge.get(
                    @bridge.get(bindings, "taskResultLimits"),
                    @bridge.text(v_key),
                  ),
                  ">",
                ),
              ),
            ) {
            return @bridge.invoke(v_fail, [
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "Keep " +
                  @bridge.text(v_key) +
                  " within " +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(bindings, "taskResultLimits"),
                      @bridge.text(v_key),
                    ),
                  ) +
                  " characters. The prior text is kept.",
                ),
              ]),
            ])
          }
          @bridge.put(v_editor, @bridge.text(v_key), v_value) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Observation edited locally; save it before exporting.",
            ),
          )
          |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "saveTaskObservation",
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
              v_csv.val = @bridge.get(v_state, "csv")
              let v_editor : @bridge.V = @bridge.get(v_csv.val, "resultEditor")
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_state, "open")),
                          ),
                          () => @bridge.value(!@bridge.truth(v_editor)),
                        ),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => @bridge.get(v_state, "csvLoading"),
                    ),
                    () => @bridge.get(v_state, "taskFileLoading"),
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              let v_row : @bridge.V = @bridge.get(
                @bridge.invoke(v_inspect_csv_rows, [v_csv.val]),
                @bridge.text(@bridge.get(v_editor, "index")),
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(
                        @bridge.get(bindings, "sameObservedTask"),
                        [@bridge.get(v_editor, "binding"), v_csv.val, v_row],
                      ),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "The task changed while this observation was being edited. Your response is kept. Restore the exact inputs/files or cancel and select the intended task again.",
                      ),
                    ]),
                  ),
                )
              }
              let v_observation : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "captureTaskObservation"),
                [
                  v_csv.val,
                  @bridge.get(v_editor, "index"),
                  v_row,
                  @bridge.get(v_editor, "output"),
                  @bridge.get(v_editor, "notes"),
                ],
              )
              @bridge.put(
                v_csv.val,
                "observations",
                @bridge.invoke(@bridge.get(bindings, "appendTaskObservation"), [
                  v_csv.val,
                  v_observation,
                ]),
              )
              |> ignore
              @bridge.put(
                @bridge.put(
                  v_csv.val,
                  "observationFiles",
                  @bridge.alternative(
                    @bridge.get(v_csv.val, "observationFiles"),
                    () => @bridge.list([]),
                  ),
                ),
                @bridge.text(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(v_csv.val, "observations"),
                        "length",
                      ),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ),
                @bridge.invoke(v_clone.val, [@bridge.get(v_state, "taskFiles")]),
              )
              |> ignore
              @bridge.put(v_csv.val, "resultEditor", @bridge.null_value)
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.get(
                          @bridge.invoke(
                            @bridge.get(bindings, "exploreTaskRows"),
                            [v_csv.val],
                          ),
                          "entries",
                        ),
                        "some",
                        [
                          @bridge.value((v_entry : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_entry, "index"),
                                @bridge.get(v_csv.val, "selected"),
                              ),
                            )
                          }),
                        ],
                      ),
                    ),
                  ),
                ) {
                @bridge.put(v_csv.val, "selected", @bridge.null_value) |> ignore
              }
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Recorded operator observation " +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(v_csv.val, "observations"),
                      "length",
                    ),
                  ) +
                  ". No task was sent, marked successful or accepted as Book knowledge.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "cancelTaskObservation",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(
                            @bridge.get(v_state, "csv"),
                            "resultEditor",
                          ),
                        ),
                      )
                    },
                  ),
                  () => @bridge.get(v_state, "preparing"),
                ),
                () => @bridge.get(v_state, "csvLoading"),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(
            @bridge.get(v_state, "csv"),
            "resultEditor",
            @bridge.null_value,
          )
          |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Unfinished observation cancelled; saved observations are kept.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "exportTaskResults",
        @bridge.value((v_format : @bridge.V, v_deliver : @bridge.V) => {
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_state, "open")),
                            ),
                            () => {
                              @bridge.and_then(
                                @bridge.get(v_state, "editing"),
                                () => {
                                  @bridge.value(
                                    !@bridge.truth(
                                      @bridge.get(v_state, "refinement"),
                                    ),
                                  )
                                },
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_state, "csv")),
                            )
                          },
                        ),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => @bridge.get(v_state, "csvLoading"),
                    ),
                    () => @bridge.get(v_state, "taskFileLoading"),
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              let mut v_rows : @bridge.V = @bridge.missing
              match
                @bridge.attempt(() => {
                  ({
                    v_rows = @bridge.invoke(v_inspect_csv_rows, [
                      @bridge.get(v_state, "csv"),
                    ])
                    v_rows
                  })
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return Some(result)
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  ({
                    v_rows = @bridge.call(
                      @bridge.get(@bridge.get(v_state, "csv"), "rows"),
                      "map",
                      [
                        @bridge.value(() => {
                          @bridge.object([
                            (
                              "errors",
                              @bridge.list([@bridge.get(v_error, "message")]),
                            ),
                          ])
                        }),
                      ],
                    )
                    v_rows
                  })
                  |> ignore
                }
              }
              let v_packet : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "exportTaskResults"),
                [
                  @bridge.get(v_state, "csv"),
                  v_rows,
                  v_format,
                  v_valid_preset.val,
                ],
              )
              if @bridge.truth(v_deliver) {
                @bridge.invoke(v_deliver, [v_packet]) |> ignore
              }
              @bridge.put(
                v_state,
                "status",
                if @bridge.truth(v_deliver) {
                  @bridge.value(
                    "Task results download requested. Check browser downloads. It contains operator responses, captured task inputs and complete briefs, including selected task-file text. JSON/Markdown preserve exact text; CSV text cells are JSON literals to prevent formula execution.",
                  )
                } else {
                  @bridge.value(
                    "Task results prepared from operator observations.",
                  )
                },
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(v_packet)
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "open",
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.put(v_state, "open", @bridge.value(true)) |> ignore
            @bridge.checked_invoke(v_read_store, []) |> ignore
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "draft"))),
              ) {
              @bridge.checked_invoke(v_new_draft, []) |> ignore
            }
            @bridge.put(v_state, "loading", @bridge.value(true)) |> ignore
            let v_current : @bridge.V = {
              v_generation = @bridge.add(v_generation, @bridge.value(1))
              v_generation
            }
            @bridge.checked_invoke(v_notify, []) |> ignore
            {
              defer (if @bridge.truth(
                  @bridge.value(@bridge.equal(v_current, v_generation)),
                ) {
                @bridge.put(v_state, "loading", @bridge.value(false)) |> ignore
                @bridge.checked_invoke(v_notify, []) |> ignore
              })
              match
                @bridge.attempt_async(() => {
                  let v_agents : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_load_catalog, []),
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(!@bridge.equal(v_current, v_generation)),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_state, "open")),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.missing)
                  }
                  @bridge.put(v_state, "agents", v_agents) |> ignore
                  @bridge.put(
                    v_state,
                    "status",
                    if @bridge.truth(@bridge.get(v_agents, "length")) {
                      @bridge.value("")
                    } else {
                      @bridge.value(
                        "Create or import a MoonBook first, then return here.",
                      )
                    },
                  )
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(@bridge.equal(v_current, v_generation)),
                        () => @bridge.get(v_state, "open"),
                      ),
                    ) {
                    @bridge.checked_invoke(v_fail, [v_error]) |> ignore
                  }
                }
              }
            }
            @bridge.missing
          })
        }),
      ),
      (
        "close",
        @bridge.value(() => {
          @bridge.put(v_state, "stageReplacement", @bridge.null_value) |> ignore
          @bridge.put(v_state, "open", @bridge.value(false)) |> ignore
          @bridge.put(v_state, "preparing", @bridge.value(false)) |> ignore
          @bridge.put(v_state, "pending", @bridge.value("")) |> ignore
          ({
            let prior = v_generation
            ({
              v_generation = @bridge.add(v_generation, @bridge.value(1))
              v_generation
            })
            |> ignore
            prior
          })
          |> ignore
          ({
            let prior = v_search_generation
            ({
              v_search_generation = @bridge.add(
                v_search_generation,
                @bridge.value(1),
              )
              v_search_generation
            })
            |> ignore
            prior
          })
          |> ignore
          ({
            let prior = v_try_generation
            ({
              v_try_generation = @bridge.add(v_try_generation, @bridge.value(1))
              v_try_generation
            })
            |> ignore
            prior
          })
          |> ignore
          ({
            let prior = v_csv_generation
            ({
              v_csv_generation = @bridge.add(v_csv_generation, @bridge.value(1))
              v_csv_generation
            })
            |> ignore
            prior
          })
          |> ignore
          ({
            let prior = v_import_generation
            ({
              v_import_generation = @bridge.add(
                v_import_generation,
                @bridge.value(1),
              )
              v_import_generation
            })
            |> ignore
            prior
          })
          |> ignore
          ({
            let prior = v_task_file_generation
            ({
              v_task_file_generation = @bridge.add(
                v_task_file_generation,
                @bridge.value(1),
              )
              v_task_file_generation
            })
            |> ignore
            prior
          })
          |> ignore
          @bridge.put(v_state, "taskFileLoading", @bridge.value(false))
          |> ignore
          @bridge.put(v_state, "csvLoading", @bridge.value(false)) |> ignore
          @bridge.put(v_state, "importLoading", @bridge.value(false)) |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          @bridge.missing
        }),
      ),
      ("newDraft", v_new_draft),
      (
        "exportSaved",
        @bridge.value((v_source_id : @bridge.V, v_deliver : @bridge.V) => {
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              let v_source : @bridge.V = @bridge.call(
                @bridge.get(v_state, "records"),
                "find",
                [
                  @bridge.value((v_record : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_record, "id"), v_source_id),
                    )
                  }),
                ],
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_source))) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Choose a saved creator revision to export.",
                      ),
                    ]),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_storage)),
                      () => @bridge.get(v_state, "storage_error"),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.call(v_storage, "getItem", [v_storage_key]),
                          v_store_snapshot,
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Saved creators changed or storage is unavailable. Close and reopen before exporting.",
                      ),
                    ]),
                  ),
                )
              }
              let v_packet : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "exportCreator"),
                [v_source, v_valid_preset.val],
              )
              if @bridge.truth(v_deliver) {
                @bridge.invoke(v_deliver, [v_packet]) |> ignore
              }
              @bridge.put(
                v_state,
                "status",
                if @bridge.truth(v_deliver) {
                  @bridge.value(
                    "Local download requested. Check your browser downloads. Only the selected saved definition is included; reference file contents and task inputs are excluded.",
                  )
                } else {
                  @bridge.value(
                    "Portable definition prepared from the selected saved revision.",
                  )
                },
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(v_packet)
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "importCreatorFile",
        @bridge.value((v_file : @bridge.V) => {
          @bridge.promise(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "open")),
                      ),
                      () => @bridge.get(v_state, "loading"),
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "refinement"),
                ),
              ) {
              return @bridge.value(false)
            }
            let v_current : @bridge.V = {
              v_import_generation = @bridge.add(
                v_import_generation,
                @bridge.value(1),
              )
              v_import_generation
            }
            @bridge.put(v_state, "portableImport", @bridge.null_value) |> ignore
            @bridge.put(v_state, "importLoading", @bridge.value(true)) |> ignore
            @bridge.put(
              v_state,
              "status",
              @bridge.value("Reading local creator definition…"),
            )
            |> ignore
            @bridge.checked_invoke(v_notify, []) |> ignore
            {
              defer (if @bridge.truth(
                  @bridge.value(@bridge.equal(v_current, v_import_generation)),
                ) {
                @bridge.put(v_state, "importLoading", @bridge.value(false))
                |> ignore
                @bridge.checked_invoke(v_notify, []) |> ignore
              })
              match
                @bridge.attempt_async(() => {
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(!@bridge.truth(v_file)),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.value(
                                      @bridge.kind(
                                        @bridge.get(v_file, "arrayBuffer"),
                                      ),
                                    ),
                                    @bridge.value("function"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.checked_call(
                                    @bridge.global("Number"),
                                    "isFinite",
                                    [@bridge.get(v_file, "size")],
                                  ),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(v_file, "size"),
                                @bridge.value(0),
                                "<",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_file, "size"),
                              @bridge.get(bindings, "portableByteLimit"),
                              ">",
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Choose a UTF-8 creator JSON file no larger than 256 KiB.",
                          ),
                        ]),
                      ),
                    )
                  }
                  let v_bytes : @bridge.V = @bridge.resolve(
                    @bridge.checked_call(v_file, "arrayBuffer", []),
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(v_current, v_import_generation),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_state, "open")),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.value(false))
                  }
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_bytes, "byteLength"),
                          @bridge.get(bindings, "portableByteLimit"),
                          ">",
                        ),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Choose a creator JSON file no larger than 256 KiB.",
                          ),
                        ]),
                      ),
                    )
                  }
                  let mut v_content : @bridge.V = @bridge.missing
                  match
                    @bridge.attempt(() => {
                      ({
                        v_content = @bridge.call(
                          @bridge.construct(@bridge.global("TextDecoder"), [
                            @bridge.value("utf-8"),
                            @bridge.object([("fatal", @bridge.value(true))]),
                          ]),
                          "decode",
                          [v_bytes],
                        )
                        v_content
                      })
                      |> ignore
                      None
                    }) {
                    Ok(Some(result)) => return Some(result)
                    Ok(None) => ()
                    Err(_) =>
                      return Some(
                        @bridge.invalid(
                          @bridge.checked_construct(@bridge.global("Error"), [
                            @bridge.value(
                              "The creator file must contain valid UTF-8 text.",
                            ),
                          ]),
                        ),
                      )
                  }
                  let v_creator : @bridge.V = @bridge.checked_invoke(
                    @bridge.get(bindings, "parseCreator"),
                    [v_content, v_valid_preset.val],
                  )
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(
                            @bridge.checked_invoke(v_specialist_brief.val, [
                              v_creator,
                            ]),
                            "length",
                          ),
                          @bridge.value(48000),
                          ">",
                        ),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "The imported brief exceeds the 48,000-character chat limit.",
                          ),
                        ]),
                      ),
                    )
                  }
                  @bridge.put(
                    v_state,
                    "portableImport",
                    @bridge.object([
                      ("creator", v_creator),
                      (
                        "name",
                        @bridge.checked_call(
                          @bridge.checked_invoke(v_text.val, [
                            @bridge.get(v_file, "name"),
                          ]),
                          "slice",
                          [@bridge.value(0), @bridge.value(200)],
                        ),
                      ),
                      ("workspace", @bridge.value("")),
                    ]),
                  )
                  |> ignore
                  let v_agents : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_load_catalog, []),
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(v_current, v_import_generation),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_state, "open")),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.value(false))
                  }
                  @bridge.put(v_state, "agents", v_agents) |> ignore
                  @bridge.put(
                    v_state,
                    "status",
                    if @bridge.truth(
                        @bridge.get(
                          @bridge.checked_invoke(
                            @bridge.get(bindings, "matchingCreatorBooks"),
                            [v_creator, v_agents],
                          ),
                          "length",
                        ),
                      ) {
                      @bridge.value(
                        "Review the imported definition and explicitly choose its installed Book. Use imported definition replaces only the current draft; Create and Save remain separate.",
                      )
                    } else {
                      @bridge.value(
                        "No compatible installed Book is ready. The exact Book ID, version and preferred capabilities must match. Nothing has been imported or saved.",
                      )
                    },
                  )
                  |> ignore
                  return Some(@bridge.value(true))
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(v_current, v_import_generation),
                        ),
                        () => @bridge.get(v_state, "open"),
                      ),
                    ) {
                    return @bridge.checked_invoke(v_fail, [v_error])
                  }
                  return @bridge.value(false)
                }
              }
            }
            @bridge.missing
          })
        }),
      ),
      (
        "chooseImportBook",
        @bridge.value((v_workspace : @bridge.V) => {
          let v_pending : @bridge.V = @bridge.get(v_state, "portableImport")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                    () => @bridge.value(!@bridge.truth(v_pending)),
                  ),
                  () => @bridge.get(v_state, "importLoading"),
                ),
                () => @bridge.get(v_state, "preparing"),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(
            v_pending,
            "workspace",
            if @bridge.truth(
                @bridge.call(
                  @bridge.invoke(
                    @bridge.get(bindings, "matchingCreatorBooks"),
                    [
                      @bridge.get(v_pending, "creator"),
                      @bridge.get(v_state, "agents"),
                    ],
                  ),
                  "some",
                  [
                    @bridge.value((v_agent : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_agent, "workspace_id"),
                          v_workspace,
                        ),
                      )
                    }),
                  ],
                ),
              ) {
              v_workspace
            } else {
              @bridge.value("")
            },
          )
          |> ignore
          @bridge.put(v_state, "status", @bridge.value("")) |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(
            !@bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_pending, "workspace"))),
            ),
          )
        }),
      ),
      (
        "cancelCreatorImport",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                () => @bridge.get(v_state, "preparing"),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.invoke(v_reset_import, []) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Creator import cancelled. Your current draft and saved creators are unchanged.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "useImportedCreator",
        @bridge.value(() => {
          @bridge.promise(() => {
            let v_pending : @bridge.V = @bridge.get(v_state, "portableImport")
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_state, "open")),
                          ),
                          () => @bridge.get(v_state, "loading"),
                        ),
                        () => @bridge.value(!@bridge.truth(v_pending)),
                      ),
                      () => @bridge.get(v_state, "importLoading"),
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "refinement"),
                ),
              ) {
              return @bridge.value(false)
            }
            let v_current : @bridge.V = {
              v_import_generation = @bridge.add(
                v_import_generation,
                @bridge.value(1),
              )
              v_import_generation
            }
            let v_before : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "stringify",
              [
                @bridge.list([
                  @bridge.get(v_state, "draft"),
                  @bridge.get(v_state, "created"),
                  @bridge.get(v_state, "editing"),
                  @bridge.get(v_state, "taskValues"),
                  @bridge.get(v_state, "csv"),
                ]),
              ],
            )
            {
              defer (if @bridge.truth(
                  @bridge.value(@bridge.equal(v_current, v_import_generation)),
                ) {
                @bridge.put(v_state, "importLoading", @bridge.value(false))
                |> ignore
                @bridge.checked_invoke(v_notify, []) |> ignore
              })
              match
                @bridge.attempt_async(() => {
                  let v_agent : Ref[@bridge.V] = Ref(@bridge.missing)
                  let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_pending, "workspace")),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Choose an exact compatible installed Book before using this definition.",
                          ),
                        ]),
                      ),
                    )
                  }
                  @bridge.put(v_state, "importLoading", @bridge.value(true))
                  |> ignore
                  @bridge.put(
                    v_state,
                    "status",
                    @bridge.value("Rechecking the selected installed Book…"),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_notify, []) |> ignore
                  let v_agents : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_load_catalog, []),
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.equal(v_current, v_import_generation),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_state, "open")),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_state, "portableImport"),
                              v_pending,
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.value(false))
                  }
                  @bridge.put(v_state, "agents", v_agents) |> ignore
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.equal(
                          v_before,
                          @bridge.checked_call(
                            @bridge.global("JSON"),
                            "stringify",
                            [
                              @bridge.list([
                                @bridge.get(v_state, "draft"),
                                @bridge.get(v_state, "created"),
                                @bridge.get(v_state, "editing"),
                                @bridge.get(v_state, "taskValues"),
                                @bridge.get(v_state, "csv"),
                              ]),
                            ],
                          ),
                        ),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Your current draft changed during the Book check. Review it, then use the imported definition again if you want to replace it.",
                          ),
                        ]),
                      ),
                    )
                  }
                  v_agent.val = @bridge.checked_call(
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "matchingCreatorBooks"),
                      [@bridge.get(v_pending, "creator"), v_agents],
                    ),
                    "find",
                    [
                      @bridge.value((v_agent : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_agent, "workspace_id"),
                            @bridge.get(v_pending, "workspace"),
                          ),
                        )
                      }),
                    ],
                  )
                  if @bridge.truth(@bridge.value(!@bridge.truth(v_agent.val))) {
                    @bridge.put(v_pending, "workspace", @bridge.value(""))
                    |> ignore
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "The selected Book is no longer compatible or ready. Choose its exact identity and version again; your current work is unchanged.",
                          ),
                        ]),
                      ),
                    )
                  }
                  v_draft.val = @bridge.checked_invoke(
                    @bridge.get(bindings, "bindImportedCreator"),
                    [@bridge.get(v_pending, "creator"), v_agent.val],
                  )
                  @bridge.checked_invoke(v_validate_book, [v_draft.val])
                  |> ignore
                  @bridge.put(v_state, "draft", v_draft.val) |> ignore
                  @bridge.put(v_state, "created", @bridge.null_value) |> ignore
                  @bridge.put(v_state, "editing", @bridge.value(true)) |> ignore
                  ({
                    v_base_record = @bridge.null_value
                    v_base_record
                  })
                  |> ignore
                  @bridge.checked_invoke(v_reset_task, []) |> ignore
                  @bridge.put(v_state, "hits", @bridge.list([])) |> ignore
                  @bridge.put(v_state, "searching", @bridge.value(false))
                  |> ignore
                  ({
                    let prior = v_search_generation
                    ({
                      v_search_generation = @bridge.add(
                        v_search_generation,
                        @bridge.value(1),
                      )
                      v_search_generation
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  @bridge.put(v_state, "prepared", @bridge.value("")) |> ignore
                  @bridge.put(
                    v_state,
                    "status",
                    @bridge.value(
                      "Imported into an independent draft. Review the fields, then Create specialist, Try in chat and Save specialist. Nothing has been saved or sent.",
                    ),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_notify, []) |> ignore
                  return Some(@bridge.value(true))
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(v_current, v_import_generation),
                        ),
                        () => @bridge.get(v_state, "open"),
                      ),
                    ) {
                    return @bridge.checked_invoke(v_fail, [v_error])
                  }
                  return @bridge.value(false)
                }
              }
            }
            @bridge.missing
          })
        }),
      ),
      (
        "forkSaved",
        @bridge.value((v_source_id : @bridge.V) => {
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                    @bridge.get(v_state, "refinement")
                  }),
                ) {
                return Some(@bridge.value(false))
              }
              let v_source : @bridge.V = @bridge.call(
                @bridge.get(v_state, "records"),
                "find",
                [
                  @bridge.value((v_record : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_record, "id"), v_source_id),
                    )
                  }),
                ],
              )
              if @bridge.truth(
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_source)), () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.invoke(v_valid_preset.val, [v_source]),
                      ),
                    )
                  }),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Choose a saved specialist to create a variant.",
                      ),
                    ]),
                  ),
                )
              }
              let v_draft : @bridge.V = @bridge.invoke(v_clone.val, [v_source])
              @bridge.remove(v_draft, "id") |> ignore
              @bridge.remove(v_draft, "revision") |> ignore
              @bridge.remove(v_draft, "contract") |> ignore
              @bridge.put(
                v_draft,
                "name",
                @bridge.add(
                  @bridge.call(@bridge.get(v_source, "name"), "slice", [
                    @bridge.value(0),
                    @bridge.value(92),
                  ]),
                  @bridge.value(" variant"),
                ),
              )
              |> ignore
              @bridge.remove(v_draft, "imported_from") |> ignore
              @bridge.put(
                v_draft,
                "variant",
                @bridge.object([
                  ("contract", @bridge.value("moondesk.specialist-variant.v1")),
                  ("source_id", @bridge.get(v_source, "id")),
                  ("source_revision", @bridge.get(v_source, "revision")),
                  ("source_name", @bridge.get(v_source, "name")),
                ]),
              )
              |> ignore
              @bridge.put(v_state, "draft", v_draft) |> ignore
              @bridge.put(v_state, "created", @bridge.null_value) |> ignore
              @bridge.put(v_state, "editing", @bridge.value(true)) |> ignore
              ({
                v_base_record = @bridge.null_value
                v_base_record
              })
              |> ignore
              @bridge.invoke(v_reset_task, []) |> ignore
              @bridge.put(v_state, "hits", @bridge.list([])) |> ignore
              @bridge.put(v_state, "prepared", @bridge.value("")) |> ignore
              @bridge.put(v_state, "searching", @bridge.value(false)) |> ignore
              ({
                let prior = v_search_generation
                ({
                  v_search_generation = @bridge.add(
                    v_search_generation,
                    @bridge.value(1),
                  )
                  v_search_generation
                })
                |> ignore
                prior
              })
              |> ignore
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Name and edit this independent variant, then create, try and save it. The saved source is unchanged.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "newComposition",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                @bridge.get(v_state, "refinement")
              }),
            ) {
            return @bridge.value(false)
          }
          @bridge.invoke(v_new_draft, []) |> ignore
          @bridge.put(
            @bridge.get(v_state, "draft"),
            "composition",
            @bridge.object([
              ("contract", @bridge.get(bindings, "compositionContract")),
              ("stages", @bridge.list([])),
            ]),
          )
          |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Choose 2–4 saved single-stage specialists from the same Book and version, then define their outputs.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "addStage",
        @bridge.value((v_source_id : @bridge.V) => {
          match
            @bridge.attempt(() => {
              let v_stages : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_stage : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_composition : Ref[@bridge.V] = Ref(@bridge.missing)
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "editing")),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.get(v_state, "draft"),
                              "composition",
                            ),
                          ),
                        )
                      },
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              let v_source : @bridge.V = @bridge.call(
                @bridge.get(v_state, "records"),
                "find",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_item, "id"), v_source_id),
                    )
                  }),
                ],
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_source)),
                      () => @bridge.get(v_source, "composition"),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.invoke(v_valid_preset.val, [v_source]),
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("Choose a saved single-stage specialist."),
                    ]),
                  ),
                )
              }
              @bridge.invoke(v_validate_book, [v_source]) |> ignore
              v_stages.val = @bridge.get(
                @bridge.get(@bridge.get(v_state, "draft"), "composition"),
                "stages",
              )
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_stages.val, "length"),
                      @bridge.get(bindings, "maxCompositionStages"),
                      ">=",
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("Compose at most four stages."),
                    ]),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.call(v_stages.val, "some", [
                    @bridge.value((v_stage : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(@bridge.get(v_stage, "source"), "id"),
                          @bridge.get(v_source, "id"),
                        ),
                      )
                    }),
                  ]),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("This specialist is already a stage."),
                    ]),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_state, "created"), "id"),
                      @bridge.get(v_source, "id"),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("A specialist cannot contain itself."),
                    ]),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.and_then(@bridge.get(v_stages.val, "length"), () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.invoke(
                          @bridge.get(bindings, "sameCompositionBook"),
                          [
                            @bridge.get(@bridge.get(v_state, "draft"), "book"),
                            @bridge.get(v_source, "book"),
                          ],
                        ),
                      ),
                    )
                  }),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "All stages must use the same exact MoonBook and version. Your existing stages are unchanged.",
                      ),
                    ]),
                  ),
                )
              }
              v_stage.val = @bridge.object([
                ("source", @bridge.invoke(v_clone.val, [v_source])),
                ("handoff", @bridge.value("")),
              ])
              v_composition.val = @bridge.object([
                ("contract", @bridge.get(bindings, "compositionContract")),
                (
                  "stages",
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        v_stages.val,
                      ]),
                      @bridge.list([v_stage.val]),
                    ]),
                  ),
                ),
              ])
              let v_selections : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "compositionSelections"),
                [v_composition.val],
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(v_selections, "knowledge_paths"),
                          "length",
                        ),
                        @bridge.value(20),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(
                            @bridge.get(v_selections, "capabilities"),
                            "length",
                          ),
                          @bridge.value(16),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Together these stages exceed 20 knowledge files or 16 capabilities. Revise the source specialists first.",
                      ),
                    ]),
                  ),
                )
              }
              @bridge.put(v_state, "stageReplacement", @bridge.null_value)
              |> ignore
              @bridge.put(
                @bridge.get(v_state, "draft"),
                "composition",
                v_composition.val,
              )
              |> ignore
              @bridge.put(
                @bridge.get(v_state, "draft"),
                "book",
                @bridge.invoke(v_clone.val, [@bridge.get(v_source, "book")]),
              )
              |> ignore
              @bridge.call(@bridge.global("Object"), "assign", [
                @bridge.get(v_state, "draft"),
                v_selections,
              ])
              |> ignore
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Added a saved revision snapshot. Enter its required output or handoff.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "previewStageReplacement",
        @bridge.value((v_index : @bridge.V, v_source_id : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "open")),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_state, "editing")),
                        )
                      },
                    ),
                    () => @bridge.get(v_state, "loading"),
                  ),
                  () => @bridge.get(v_state, "preparing"),
                ),
                () => @bridge.get(v_state, "importLoading"),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(v_state, "stageReplacement", @bridge.null_value) |> ignore
          match
            @bridge.attempt(() => {
              let v_candidate : @bridge.V = @bridge.invoke(
                v_replacement_draft,
                [v_index, v_source_id],
              )
              @bridge.put(
                v_state,
                "stageReplacement",
                @bridge.object([
                  ("index", v_index),
                  ("sourceId", v_source_id),
                  (
                    "before",
                    @bridge.call(@bridge.global("JSON"), "stringify", [
                      @bridge.get(v_state, "draft"),
                    ]),
                  ),
                  ("candidate", v_candidate),
                ]),
              )
              |> ignore
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Compare the stage briefs and their selected references. Apply keeps this stage’s position and handoff; Create and Save remain separate.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "cancelStageReplacement",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                () => @bridge.get(v_state, "preparing"),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(v_state, "stageReplacement", @bridge.null_value) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Replacement cancelled. Your composition is unchanged.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "applyStageReplacement",
        @bridge.value(() => {
          let v_pending : @bridge.V = @bridge.get(v_state, "stageReplacement")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_state, "open")),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_state, "editing")),
                          )
                        },
                      ),
                      () => @bridge.value(!@bridge.truth(v_pending)),
                    ),
                    () => @bridge.get(v_state, "loading"),
                  ),
                  () => @bridge.get(v_state, "preparing"),
                ),
                () => @bridge.get(v_state, "importLoading"),
              ),
            ) {
            return @bridge.value(false)
          }
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.get(v_state, "draft"),
                      ]),
                      @bridge.get(v_pending, "before"),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Your draft changed after the comparison. Review the replacement again; your edits are kept.",
                      ),
                    ]),
                  ),
                )
              }
              let v_candidate : @bridge.V = @bridge.invoke(
                v_replacement_draft,
                [
                  @bridge.get(v_pending, "index"),
                  @bridge.get(v_pending, "sourceId"),
                ],
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        v_candidate,
                      ]),
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.get(v_pending, "candidate"),
                      ]),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "The saved source changed after the comparison. Review the replacement again.",
                      ),
                    ]),
                  ),
                )
              }
              @bridge.put(v_state, "draft", v_candidate) |> ignore
              @bridge.put(v_state, "stageReplacement", @bridge.null_value)
              |> ignore
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Stage replaced in this draft, with its handoff and position kept. Review the handoff for the new stage, then Create and Save the revised creator.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.put(v_state, "stageReplacement", @bridge.null_value)
              |> ignore
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "editHandoff",
        @bridge.value((v_index : @bridge.V, v_value : @bridge.V) => {
          let v_stage : @bridge.V = @bridge.and_then(
            @bridge.and_then(
              @bridge.call(@bridge.global("Number"), "isInteger", [v_index]),
              () => @bridge.get(v_state, "editing"),
            ),
            () => {
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_state, "draft"), "composition"),
                  "stages",
                ),
                @bridge.text(v_index),
              )
            },
          )
          if @bridge.truth(
              @bridge.and_then(v_stage, () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "preparing")))
              }),
            ) {
            @bridge.put(
              v_stage,
              "handoff",
              @bridge.invoke(v_text.val, [v_value]),
            )
            |> ignore
            @bridge.put(v_state, "status", @bridge.value("")) |> ignore
          }
          @bridge.missing
        }),
      ),
      (
        "moveStage",
        @bridge.value((v_index : @bridge.V, v_direction : @bridge.V) => {
          let v_stages : Ref[@bridge.V] = Ref(@bridge.missing)
          v_stages.val = @bridge.and_then(@bridge.get(v_state, "editing"), () => {
            @bridge.get(
              @bridge.get(@bridge.get(v_state, "draft"), "composition"),
              "stages",
            )
          })
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(!@bridge.truth(v_stages.val)),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(
                              @bridge.global("Number"),
                              "isInteger",
                              [v_index],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.list([
                              @bridge.value(-@bridge.number(@bridge.value(1))),
                              @bridge.value(1),
                            ]),
                            "includes",
                            [v_direction],
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(v_stages.val, @bridge.text(v_index)),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        v_stages.val,
                        @bridge.text(@bridge.add(v_index, v_direction)),
                      ),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(v_state, "stageReplacement", @bridge.null_value) |> ignore
          ({
            let targets_36280 = @bridge.list([
              @bridge.get(
                v_stages.val,
                @bridge.text(@bridge.add(v_index, v_direction)),
              ),
              @bridge.get(v_stages.val, @bridge.text(v_index)),
            ])
            @bridge.put(
              v_stages.val,
              @bridge.text(v_index),
              @bridge.get(targets_36280, "0"),
            )
            |> ignore
            @bridge.put(
              v_stages.val,
              @bridge.text(@bridge.add(v_index, v_direction)),
              @bridge.get(targets_36280, "1"),
            )
            |> ignore
            targets_36280
          })
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            @bridge.get(v_state, "draft"),
            @bridge.invoke(@bridge.get(bindings, "compositionSelections"), [
              @bridge.get(@bridge.get(v_state, "draft"), "composition"),
            ]),
          ])
          |> ignore
          @bridge.put(v_state, "status", @bridge.value("Stage order updated."))
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "removeStage",
        @bridge.value((v_index : @bridge.V) => {
          let v_stages : Ref[@bridge.V] = Ref(@bridge.missing)
          v_stages.val = @bridge.and_then(@bridge.get(v_state, "editing"), () => {
            @bridge.get(
              @bridge.get(@bridge.get(v_state, "draft"), "composition"),
              "stages",
            )
          })
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(v_stages.val)),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Number"), "isInteger", [
                          v_index,
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(v_stages.val, @bridge.text(v_index)),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(v_state, "stageReplacement", @bridge.null_value) |> ignore
          @bridge.call(v_stages.val, "splice", [v_index, @bridge.value(1)])
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            @bridge.get(v_state, "draft"),
            @bridge.invoke(@bridge.get(bindings, "compositionSelections"), [
              @bridge.get(@bridge.get(v_state, "draft"), "composition"),
            ]),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_stages.val, "length"))),
            ) {
            @bridge.put(
              @bridge.get(v_state, "draft"),
              "book",
              @bridge.null_value,
            )
            |> ignore
          }
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Stage removed from this draft. Saved source specialists are unchanged.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "edit",
        @bridge.value((v_field : @bridge.V, v_value : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "editing"))),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.list([
                          @bridge.value("name"),
                          @bridge.value("purpose"),
                          @bridge.value("example"),
                        ]),
                        "includes",
                        [v_field],
                      ),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            @bridge.get(v_state, "draft"),
            @bridge.text(v_field),
            @bridge.invoke(v_text.val, [v_value]),
          )
          |> ignore
          @bridge.put(v_state, "status", @bridge.value("")) |> ignore
          @bridge.missing
        }),
      ),
      (
        "editTaskTemplate",
        @bridge.value((v_value : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "editing"))),
                () => @bridge.get(v_state, "preparing"),
              ),
            ) {
            return @bridge.value(false)
          }
          if @bridge.truth(
              @bridge.call(@bridge.invoke(v_text.val, [v_value]), "trim", []),
            ) {
            @bridge.put(
              @bridge.get(v_state, "draft"),
              "task_form",
              @bridge.object([
                ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
                ("template", @bridge.invoke(v_text.val, [v_value])),
              ]),
            )
            |> ignore
          } else {
            @bridge.remove(@bridge.get(v_state, "draft"), "task_form") |> ignore
          }
          @bridge.put(v_state, "status", @bridge.value("")) |> ignore
          @bridge.missing
        }),
      ),
      (
        "addTaskFile",
        @bridge.value((v_file : @bridge.V) => {
          @bridge.promise(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_state, "open")),
                        ),
                        () => @bridge.get(v_state, "editing"),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_state, "created")),
                        )
                      },
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "refinement"),
                ),
              ) {
              return @bridge.value(false)
            }
            let v_current : @bridge.V = {
              v_task_file_generation = @bridge.add(
                v_task_file_generation,
                @bridge.value(1),
              )
              v_task_file_generation
            }
            let v_creator : @bridge.V = @bridge.get(v_state, "created")
            @bridge.put(v_state, "taskFileLoading", @bridge.value(true))
            |> ignore
            @bridge.put(
              v_state,
              "status",
              @bridge.value("Reading task-only local text…"),
            )
            |> ignore
            @bridge.checked_invoke(v_notify, []) |> ignore
            {
              defer (if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_current, v_task_file_generation),
                  ),
                ) {
                @bridge.put(v_state, "taskFileLoading", @bridge.value(false))
                |> ignore
                @bridge.checked_invoke(v_notify, []) |> ignore
              })
              match
                @bridge.attempt_async(() => {
                  let v_snapshot : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "readTaskFile"),
                      [v_file],
                    ),
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.equal(v_current, v_task_file_generation),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_state, "open")),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_state, "created"),
                              v_creator,
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.value(false))
                  }
                  let v_files : @bridge.V = @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.get(v_state, "taskFiles"),
                      ]),
                      @bridge.list([v_snapshot]),
                    ]),
                  )
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "withTaskFiles"),
                    [
                      @bridge.checked_invoke(v_specialist_brief.val, [v_creator]),
                      v_files,
                    ],
                  )
                  |> ignore
                  @bridge.put(v_state, "taskFiles", v_files) |> ignore
                  @bridge.checked_invoke(v_invalidate_file_previews, [])
                  |> ignore
                  @bridge.put(
                    v_state,
                    "status",
                    @bridge.value(
                      "Task file added. Review the exact brief; preview filled tasks or inspect CSV rows again. Nothing has been uploaded, saved or sent.",
                    ),
                  )
                  |> ignore
                  return Some(@bridge.value(true))
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(v_current, v_task_file_generation),
                        ),
                        () => @bridge.get(v_state, "open"),
                      ),
                    ) {
                    return @bridge.checked_invoke(v_fail, [v_error])
                  }
                  return @bridge.value(false)
                }
              }
            }
            @bridge.missing
          })
        }),
      ),
      (
        "removeTaskFile",
        @bridge.value((v_index : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Number"), "isInteger", [
                          v_index,
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.get(v_state, "taskFiles"),
                        @bridge.text(v_index),
                      ),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          ({
            let prior = v_task_file_generation
            ({
              v_task_file_generation = @bridge.add(
                v_task_file_generation,
                @bridge.value(1),
              )
              v_task_file_generation
            })
            |> ignore
            prior
          })
          |> ignore
          @bridge.put(v_state, "taskFileLoading", @bridge.value(false))
          |> ignore
          @bridge.call(@bridge.get(v_state, "taskFiles"), "splice", [
            v_index,
            @bridge.value(1),
          ])
          |> ignore
          @bridge.invoke(v_invalidate_file_previews, []) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Task file removed. Review the refreshed brief before preparing.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "clearTaskFiles",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                () => @bridge.get(v_state, "preparing"),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.invoke(v_reset_files, []) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Task files cleared. The creator and Book are unchanged.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "editTaskInput",
        @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_state, "editing"), () => {
                    @bridge.get(v_state, "preparing")
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.get(v_state, "created"),
                          "task_form",
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.invoke(@bridge.get(bindings, "taskInputKeys"), [
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_state, "created"),
                              "task_form",
                            ),
                            "template",
                          ),
                        ]),
                        "includes",
                        [v_key],
                      ),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(
            @bridge.get(v_state, "taskValues"),
            @bridge.text(v_key),
            @bridge.invoke(v_text.val, [v_value]),
          )
          |> ignore
          @bridge.put(v_state, "taskPreview", @bridge.value("")) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Inputs changed. Preview the filled task before preparing it.",
            ),
          )
          |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "previewTask",
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(@bridge.get(v_state, "editing"), () => {
                        @bridge.get(v_state, "preparing")
                      }),
                      () => @bridge.get(v_state, "taskFileLoading"),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "created")),
                      )
                    },
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              let v_task : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "fillTaskForm"),
                [
                  @bridge.get(@bridge.get(v_state, "created"), "task_form"),
                  @bridge.get(v_state, "taskValues"),
                ],
              )
              let v_brief : @bridge.V = @bridge.invoke(v_task_brief, [
                @bridge.get(v_state, "created"),
                v_task,
              ])
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_brief, "length"),
                      @bridge.value(48000),
                      ">",
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "The filled brief exceeds the 48,000-character chat limit.",
                      ),
                    ]),
                  ),
                )
              }
              @bridge.put(v_state, "taskPreview", v_brief) |> ignore
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Review the exact filled brief below. Preparing it will not change the saved creator.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.put(v_state, "taskPreview", @bridge.value("")) |> ignore
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "prepareTask",
        @bridge.value(() => {
          return @bridge.call(v_api.val, "tryExample", [@bridge.value(true)])
        }),
      ),
      (
        "importTaskJsonl",
        @bridge.value((v_file : @bridge.V) => {
          return @bridge.call(v_api.val, "importTaskCsv", [
            v_file,
            @bridge.value("jsonl"),
          ])
        }),
      ),
      (
        "importTaskCsv",
        @bridge.value((v_file : @bridge.V, arg_1 : @bridge.V) => {
          let v_format : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.value("csv")
          })
          @bridge.promise(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "open")),
                      ),
                      () => @bridge.get(v_state, "editing"),
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "refinement"),
                ),
              ) {
              return @bridge.value(false)
            }
            let v_current : @bridge.V = {
              v_csv_generation = @bridge.add(v_csv_generation, @bridge.value(1))
              v_csv_generation
            }
            {
              defer (if @bridge.truth(
                  @bridge.value(@bridge.equal(v_current, v_csv_generation)),
                ) {
                @bridge.put(v_state, "csvLoading", @bridge.value(false))
                |> ignore
                @bridge.checked_invoke(v_notify, []) |> ignore
              })
              match
                @bridge.attempt_async(() => {
                  let v_bytes : Ref[@bridge.V] = Ref(@bridge.missing)
                  let v_label : @bridge.V = if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_format, @bridge.value("jsonl")),
                      ),
                    ) {
                    @bridge.value("JSONL")
                  } else {
                    @bridge.value("CSV")
                  }
                  let v_creator : @bridge.V = @bridge.get(v_state, "created")
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_creator, "task_form")),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_call(
                                @bridge.get(v_state, "records"),
                                "some",
                                [
                                  @bridge.value((v_record : @bridge.V) => {
                                    @bridge.value(
                                      @bridge.equal(
                                        @bridge.call(
                                          @bridge.global("JSON"),
                                          "stringify",
                                          [v_record],
                                        ),
                                        @bridge.call(
                                          @bridge.global("JSON"),
                                          "stringify",
                                          [v_creator],
                                        ),
                                      ),
                                    )
                                  }),
                                ],
                              ),
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Choose an unchanged saved creator with a task form, or save this revision first.",
                          ),
                        ]),
                      ),
                    )
                  }
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(!@bridge.truth(v_file)),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.value(
                                      @bridge.kind(
                                        @bridge.get(v_file, "arrayBuffer"),
                                      ),
                                    ),
                                    @bridge.value("function"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.checked_call(
                                    @bridge.global("Number"),
                                    "isFinite",
                                    [@bridge.get(v_file, "size")],
                                  ),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(v_file, "size"),
                                @bridge.value(0),
                                "<",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_file, "size"),
                              @bridge.get(
                                @bridge.get(bindings, "taskCsvLimits"),
                                "bytes",
                              ),
                              ">",
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Choose UTF-8 " +
                            @bridge.text(v_label) +
                            " no larger than 512 KiB.",
                          ),
                        ]),
                      ),
                    )
                  }
                  let v_snapshot : @bridge.V = @bridge.checked_invoke(
                    v_clone.val,
                    [v_creator],
                  )
                  @bridge.put(v_state, "csvLoading", @bridge.value(true))
                  |> ignore
                  @bridge.put(
                    v_state,
                    "status",
                    @bridge.value(
                      "Reading local " + @bridge.text(v_label) + "…",
                    ),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_notify, []) |> ignore
                  v_bytes.val = @bridge.resolve(
                    @bridge.checked_call(v_file, "arrayBuffer", []),
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.equal(v_current, v_csv_generation),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(@bridge.get(v_state, "open")),
                              )
                            },
                          ),
                          () => @bridge.get(v_state, "preparing"),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.checked_call(
                                @bridge.global("JSON"),
                                "stringify",
                                [@bridge.get(v_state, "created")],
                              ),
                              @bridge.checked_call(
                                @bridge.global("JSON"),
                                "stringify",
                                [v_snapshot],
                              ),
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.value(false))
                  }
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_bytes.val, "byteLength"),
                          @bridge.get(
                            @bridge.get(bindings, "taskCsvLimits"),
                            "bytes",
                          ),
                          ">",
                        ),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Choose UTF-8 " +
                            @bridge.text(v_label) +
                            " no larger than 512 KiB.",
                          ),
                        ]),
                      ),
                    )
                  }
                  let mut v_source : @bridge.V = @bridge.missing
                  match
                    @bridge.attempt(() => {
                      ({
                        v_source = @bridge.call(
                          @bridge.construct(@bridge.global("TextDecoder"), [
                            @bridge.value("utf-8"),
                            @bridge.object([
                              ("fatal", @bridge.value(true)),
                              ("ignoreBOM", @bridge.value(true)),
                            ]),
                          ]),
                          "decode",
                          [v_bytes.val],
                        )
                        v_source
                      })
                      |> ignore
                      None
                    }) {
                    Ok(Some(result)) => return Some(result)
                    Ok(None) => ()
                    Err(_) =>
                      return Some(
                        @bridge.invalid(
                          @bridge.checked_construct(@bridge.global("Error"), [
                            @bridge.value(
                              "" +
                              @bridge.text(v_label) +
                              " must be valid UTF-8 text. Export it as UTF-8 and retry.",
                            ),
                          ]),
                        ),
                      )
                  }
                  let v_csv : @bridge.V = if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_format, @bridge.value("jsonl")),
                      ),
                    ) {
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "parseTaskJsonl"),
                      [v_source],
                    )
                  } else {
                    @bridge.checked_invoke(
                      @bridge.get(bindings, "parseTaskCsv"),
                      [v_source],
                    )
                  }
                  @bridge.put(
                    v_state,
                    "csv",
                    {
                      let object_41720 = @bridge.object([])
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_41720, v_csv,
                      ])
                      |> ignore
                      @bridge.put(
                        object_41720,
                        "source",
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(v_format, @bridge.value("jsonl")),
                            ),
                          ) {
                          @bridge.get(v_csv, "source")
                        } else {
                          v_source
                        },
                      )
                      |> ignore
                      @bridge.put(object_41720, "creator", v_snapshot) |> ignore
                      @bridge.put(
                        object_41720,
                        "name",
                        @bridge.checked_call(
                          @bridge.add(
                            @bridge.checked_invoke(v_text.val, [
                              @bridge.get(v_file, "name"),
                            ]),
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.equal(
                                    v_format,
                                    @bridge.value("jsonl"),
                                  ),
                                ),
                              ) {
                              @bridge.value(".csv")
                            } else {
                              @bridge.value("")
                            },
                          ),
                          "slice",
                          [@bridge.value(0), @bridge.value(200)],
                        ),
                      )
                      |> ignore
                      @bridge.put(object_41720, "mapping", @bridge.object([]))
                      |> ignore
                      @bridge.put(object_41720, "inspected", @bridge.list([]))
                      |> ignore
                      @bridge.put(object_41720, "selected", @bridge.null_value)
                      |> ignore
                      @bridge.put(
                        object_41720,
                        "corrections",
                        @bridge.object([]),
                      )
                      |> ignore
                      @bridge.put(object_41720, "editor", @bridge.null_value)
                      |> ignore
                      object_41720
                    },
                  )
                  |> ignore
                  @bridge.put(
                    v_state,
                    "status",
                    @bridge.add(
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_format, @bridge.value("jsonl")),
                          ),
                        ) {
                        @bridge.value(
                          "JSONL string records converted to an editable CSV table. Table row 2 is JSONL line 1. Checkpoints preserve decoded fields, not original JSON spelling. ",
                        )
                      } else {
                        @bridge.value("")
                      },
                      @bridge.value(
                        "Map each template input explicitly, then inspect the filled tasks. No rows have been sent.",
                      ),
                    ),
                  )
                  |> ignore
                  return Some(@bridge.value(true))
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(v_current, v_csv_generation),
                        ),
                        () => @bridge.get(v_state, "open"),
                      ),
                    ) {
                    return @bridge.checked_invoke(v_fail, [v_error])
                  }
                  return @bridge.value(false)
                }
              }
            }
            @bridge.missing
          })
        }),
      ),
      (
        "exportTaskCheckpoint",
        @bridge.value((v_deliver : @bridge.V) => {
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_state, "open")),
                            ),
                            () => @bridge.get(v_state, "editing"),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_state, "csv")),
                            )
                          },
                        ),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => @bridge.get(v_state, "csvLoading"),
                    ),
                    () => @bridge.get(v_state, "taskFileLoading"),
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              let v_packet : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "exportTaskBatch"),
                [@bridge.get(v_state, "csv"), v_valid_preset.val],
              )
              if @bridge.truth(v_deliver) {
                @bridge.invoke(v_deliver, [v_packet]) |> ignore
              }
              @bridge.put(
                v_state,
                "status",
                if @bridge.truth(v_deliver) {
                  @bridge.value(
                    "Local task checkpoint download requested. Check your browser downloads. It includes original CSV cells, mappings, applied corrections and the creator definition. Task-only files, unsaved row edits and run results are excluded.",
                  )
                } else {
                  @bridge.value(
                    "Task checkpoint prepared. It contains task data; review private information before sharing it.",
                  )
                },
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(v_packet)
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "importTaskCheckpoint",
        @bridge.value((v_file : @bridge.V) => {
          @bridge.promise(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_state, "open")),
                        ),
                        () => @bridge.get(v_state, "loading"),
                      ),
                      () => @bridge.get(v_state, "editing"),
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "refinement"),
                ),
              ) {
              return @bridge.value(false)
            }
            let v_current : @bridge.V = {
              v_csv_generation = @bridge.add(v_csv_generation, @bridge.value(1))
              v_csv_generation
            }
            {
              defer (if @bridge.truth(
                  @bridge.value(@bridge.equal(v_current, v_csv_generation)),
                ) {
                @bridge.put(v_state, "csvLoading", @bridge.value(false))
                |> ignore
                @bridge.checked_invoke(v_notify, []) |> ignore
              })
              match
                @bridge.attempt_async(() => {
                  let v_snapshot : @bridge.V = @bridge.checked_invoke(
                    v_clone.val,
                    [@bridge.checked_invoke(v_saved_task_creator, [])],
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.get(@bridge.get(v_state, "taskFiles"), "length"),
                        () => @bridge.get(v_state, "taskFileLoading"),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Clear task-only files before restoring a checkpoint, then add the files you intend to use again. Your current batch and files are kept.",
                          ),
                        ]),
                      ),
                    )
                  }
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(!@bridge.truth(v_file)),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.value(
                                      @bridge.kind(
                                        @bridge.get(v_file, "arrayBuffer"),
                                      ),
                                    ),
                                    @bridge.value("function"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.checked_call(
                                    @bridge.global("Number"),
                                    "isFinite",
                                    [@bridge.get(v_file, "size")],
                                  ),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(v_file, "size"),
                                @bridge.value(0),
                                "<",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_file, "size"),
                              @bridge.get(bindings, "taskBatchByteLimit"),
                              ">",
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Choose a UTF-8 task checkpoint no larger than 4 MiB.",
                          ),
                        ]),
                      ),
                    )
                  }
                  @bridge.put(v_state, "csvLoading", @bridge.value(true))
                  |> ignore
                  @bridge.put(
                    v_state,
                    "status",
                    @bridge.value("Reading local task checkpoint…"),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_notify, []) |> ignore
                  let v_bytes : @bridge.V = @bridge.resolve(
                    @bridge.checked_call(v_file, "arrayBuffer", []),
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.equal(v_current, v_csv_generation),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(@bridge.get(v_state, "open")),
                              )
                            },
                          ),
                          () => @bridge.get(v_state, "preparing"),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.checked_call(
                                @bridge.global("JSON"),
                                "stringify",
                                [@bridge.get(v_state, "created")],
                              ),
                              @bridge.checked_call(
                                @bridge.global("JSON"),
                                "stringify",
                                [v_snapshot],
                              ),
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.value(false))
                  }
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_bytes, "byteLength"),
                          @bridge.get(bindings, "taskBatchByteLimit"),
                          ">",
                        ),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Choose a UTF-8 task checkpoint no larger than 4 MiB.",
                          ),
                        ]),
                      ),
                    )
                  }
                  @bridge.checked_invoke(v_saved_task_creator, []) |> ignore
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.get(@bridge.get(v_state, "taskFiles"), "length"),
                        () => @bridge.get(v_state, "taskFileLoading"),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Task-only files changed while reading. Clear them before restoring the checkpoint; your current work is kept.",
                          ),
                        ]),
                      ),
                    )
                  }
                  let mut v_content : @bridge.V = @bridge.missing
                  match
                    @bridge.attempt(() => {
                      ({
                        v_content = @bridge.call(
                          @bridge.construct(@bridge.global("TextDecoder"), [
                            @bridge.value("utf-8"),
                            @bridge.object([("fatal", @bridge.value(true))]),
                          ]),
                          "decode",
                          [v_bytes],
                        )
                        v_content
                      })
                      |> ignore
                      None
                    }) {
                    Ok(Some(result)) => return Some(result)
                    Ok(None) => ()
                    Err(_) =>
                      return Some(
                        @bridge.invalid(
                          @bridge.checked_construct(@bridge.global("Error"), [
                            @bridge.value(
                              "The task checkpoint must contain valid UTF-8 text.",
                            ),
                          ]),
                        ),
                      )
                  }
                  let v_csv : @bridge.V = @bridge.checked_invoke(
                    @bridge.get(bindings, "parseTaskBatch"),
                    [v_content, v_snapshot, v_valid_preset.val],
                  )
                  if @bridge.truth(
                      @bridge.get(
                        @bridge.checked_call(@bridge.global("Object"), "keys", [
                          @bridge.get(v_csv, "corrections"),
                        ]),
                        "length",
                      ),
                    ) {
                    let v_rows : @bridge.V = @bridge.checked_invoke(
                      v_inspect_csv_rows,
                      [v_csv],
                    )
                    for
                      item_45017 in @bridge.entries(
                        @bridge.checked_call(@bridge.global("Object"), "keys", [
                          @bridge.get(v_csv, "corrections"),
                        ]),
                      ) {
                      let v_index : @bridge.V = item_45017
                      if @bridge.truth(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_rows, @bridge.text(v_index)),
                              "errors",
                            ),
                            "length",
                          ),
                        ) {
                        return Some(
                          @bridge.invalid(
                            @bridge.checked_construct(@bridge.global("Error"), [
                              @bridge.checked_call(
                                @bridge.get(
                                  @bridge.get(v_rows, @bridge.text(v_index)),
                                  "errors",
                                ),
                                "join",
                                [@bridge.value(" ")],
                              ),
                            ]),
                          ),
                        )
                      }
                    }
                  }
                  @bridge.put(v_state, "csv", v_csv) |> ignore
                  @bridge.put(
                    v_state,
                    "status",
                    @bridge.value(
                      "Restored " +
                      @bridge.text(
                        @bridge.get(@bridge.get(v_csv, "rows"), "length"),
                      ) +
                      " task rows with " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.checked_call(
                            @bridge.global("Object"),
                            "keys",
                            [@bridge.get(v_csv, "corrections")],
                          ),
                          "length",
                        ),
                      ) +
                      " corrected row(s). Inspect CSV tasks, select a row and review its fresh brief. Add task-only files again if needed. Nothing has been sent or marked complete.",
                    ),
                  )
                  |> ignore
                  return Some(@bridge.value(true))
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(v_current, v_csv_generation),
                        ),
                        () => @bridge.get(v_state, "open"),
                      ),
                    ) {
                    return @bridge.checked_invoke(v_fail, [v_error])
                  }
                  return @bridge.value(false)
                }
              }
            }
            @bridge.missing
          })
        }),
      ),
      (
        "mapTaskCsv",
        @bridge.value((v_key : @bridge.V, v_column : @bridge.V) => {
          let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
          v_csv.val = @bridge.get(v_state, "csv")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "open")),
                      ),
                      () => @bridge.value(!@bridge.truth(v_csv.val)),
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "csvLoading"),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.invoke(@bridge.get(bindings, "taskInputKeys"), [
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_csv.val, "creator"),
                              "task_form",
                            ),
                            "template",
                          ),
                        ]),
                        "includes",
                        [v_key],
                      ),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          if @bridge.truth(
              @bridge.alternative(@bridge.get(v_csv.val, "editor"), () => {
                @bridge.get(
                  @bridge.call(@bridge.global("Object"), "keys", [
                    @bridge.get(v_csv.val, "corrections"),
                  ]),
                  "length",
                )
              }),
            ) {
            return @bridge.invoke(v_fail, [
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "Cancel the row edit and reset row corrections before changing column mapping. Your corrections are kept.",
                ),
              ]),
            ])
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_column, @bridge.null_value)),
            ) {
            @bridge.remove(
              @bridge.get(v_csv.val, "mapping"),
              @bridge.text(v_key),
            )
            |> ignore
          } else if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.call(@bridge.global("Number"), "isInteger", [v_column]),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_column, @bridge.value(0), ">="),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_column,
                      @bridge.get(@bridge.get(v_csv.val, "headers"), "length"),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            @bridge.put(
              @bridge.get(v_csv.val, "mapping"),
              @bridge.text(v_key),
              v_column,
            )
            |> ignore
          } else {
            return @bridge.value(false)
          }
          @bridge.put(v_csv.val, "inspected", @bridge.list([])) |> ignore
          @bridge.put(v_csv.val, "selected", @bridge.null_value) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Mapping changed. Inspect rows again before selecting a task.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "inspectTaskCsv",
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
              v_csv.val = @bridge.get(v_state, "csv")
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_state, "open")),
                            ),
                            () => @bridge.value(!@bridge.truth(v_csv.val)),
                          ),
                          () => @bridge.get(v_csv.val, "editor"),
                        ),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => @bridge.get(v_state, "csvLoading"),
                    ),
                    () => @bridge.get(v_state, "taskFileLoading"),
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              @bridge.put(v_csv.val, "selected", @bridge.null_value) |> ignore
              @bridge.put(v_csv.val, "inspected", @bridge.list([])) |> ignore
              @bridge.put(
                v_csv.val,
                "inspected",
                @bridge.invoke(v_inspect_csv_rows, [v_csv.val]),
              )
              |> ignore
              let v_ready : @bridge.V = @bridge.get(
                @bridge.call(@bridge.get(v_csv.val, "inspected"), "filter", [
                  @bridge.value((v_row : @bridge.V) => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(@bridge.get(v_row, "errors"), "length"),
                      ),
                    )
                  }),
                ]),
                "length",
              )
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "" +
                  @bridge.text(v_ready) +
                  " of " +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_csv.val, "rows"), "length"),
                  ) +
                  " rows ready. Inspect a filled task and select one to review its exact brief.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "exploreTaskCsv",
        @bridge.value((v_options : @bridge.V) => {
          let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
          v_csv.val = @bridge.get(v_state, "csv")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_state, "open")),
                            ),
                            () => @bridge.get(v_state, "editing"),
                          ),
                          () => @bridge.value(!@bridge.truth(v_csv.val)),
                        ),
                        () => @bridge.get(v_csv.val, "editor"),
                      ),
                      () => @bridge.get(v_csv.val, "resultEditor"),
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "csvLoading"),
                ),
                () => @bridge.get(v_state, "taskFileLoading"),
              ),
            ) {
            return @bridge.value(false)
          }
          match
            @bridge.attempt(() => {
              let v_checked : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "validateTaskExploration"),
                [
                  @bridge.get(@bridge.get(v_csv.val, "creator"), "task_form"),
                  v_options,
                ],
              )
              @bridge.put(v_csv.val, "exploration", v_checked) |> ignore
              @bridge.put(v_csv.val, "selected", @bridge.null_value) |> ignore
              let v_result : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "exploreTaskRows"),
                [v_csv.val],
              )
              @bridge.put(
                v_state,
                "status",
                if @bridge.truth(@bridge.get(v_result, "inspected")) {
                  @bridge.value(
                    "Showing " +
                    @bridge.text(
                      @bridge.get(@bridge.get(v_result, "entries"), "length"),
                    ) +
                    " of " +
                    @bridge.text(@bridge.get(v_result, "total")) +
                    " tasks. Source row numbers are unchanged. Select a visible row to review its exact brief.",
                  )
                } else {
                  @bridge.value(
                    "Task exploration set. Inspect CSV tasks to show current rows.",
                  )
                },
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "beginTaskCsvRowEdit",
        @bridge.value((v_index : @bridge.V) => {
          let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
          v_csv.val = @bridge.get(v_state, "csv")
          let v_row : @bridge.V = @bridge.get(
            @bridge.get(v_csv.val, "inspected"),
            @bridge.text(v_index),
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_state, "open")),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.call(
                                  @bridge.global("Number"),
                                  "isInteger",
                                  [v_index],
                                ),
                              ),
                            )
                          },
                        ),
                        () => @bridge.value(!@bridge.truth(v_row)),
                      ),
                      () => @bridge.get(v_csv.val, "editor"),
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "csvLoading"),
                ),
                () => @bridge.get(v_state, "taskFileLoading"),
              ),
            ) {
            return @bridge.value(false)
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_csv.val, "rows"),
                        @bridge.text(v_index),
                      ),
                      "cells",
                    ),
                    "length",
                  ),
                  @bridge.get(@bridge.get(v_csv.val, "headers"), "length"),
                ),
              ),
            ) {
            return @bridge.invoke(v_fail, [
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value(
                  "This row has a different number of cells from the header. Correct the CSV structure and reimport it; no cells will be silently discarded.",
                ),
              ]),
            ])
          }
          @bridge.put(
            v_csv.val,
            "editor",
            @bridge.object([
              ("index", v_index),
              (
                "values",
                @bridge.call(@bridge.global("Object"), "fromEntries", [
                  @bridge.call(
                    @bridge.invoke(@bridge.get(bindings, "taskInputKeys"), [
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_csv.val, "creator"),
                          "task_form",
                        ),
                        "template",
                      ),
                    ]),
                    "map",
                    [
                      @bridge.value((v_key : @bridge.V) => {
                        @bridge.list([
                          v_key,
                          @bridge.invoke(v_text.val, [
                            @bridge.get(
                              @bridge.get(v_row, "values"),
                              @bridge.text(v_key),
                            ),
                          ]),
                        ])
                      }),
                    ],
                  ),
                ]),
              ),
            ]),
          )
          |> ignore
          @bridge.put(v_csv.val, "selected", @bridge.null_value) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Edit task inputs for CSV row " +
              @bridge.text(@bridge.get(v_row, "number")) +
              ". Apply validates a fresh brief; the imported file and saved creator stay unchanged.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "editTaskCsvRowInput",
        @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
          let v_editor : Ref[@bridge.V] = Ref(@bridge.missing)
          v_editor.val = @bridge.get(@bridge.get(v_state, "csv"), "editor")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_state, "open")),
                          ),
                          () => @bridge.value(!@bridge.truth(v_editor.val)),
                        ),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => @bridge.get(v_state, "csvLoading"),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.value(@bridge.kind(v_value)),
                          @bridge.value("string"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_value, "length"),
                        @bridge.value(4000),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Object"), "hasOwn", [
                        @bridge.get(v_editor.val, "values"),
                        v_key,
                      ]),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(
            @bridge.get(v_editor.val, "values"),
            @bridge.text(v_key),
            v_value,
          )
          |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Row edit is pending. Apply or cancel it before selecting a task.",
            ),
          )
          |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "cancelTaskCsvRowEdit",
        @bridge.value(() => {
          let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
          v_csv.val = @bridge.get(v_state, "csv")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_csv.val, "editor")),
                      )
                    },
                  ),
                  () => @bridge.get(v_state, "preparing"),
                ),
                () => @bridge.get(v_state, "csvLoading"),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(v_csv.val, "editor", @bridge.null_value) |> ignore
          @bridge.put(v_csv.val, "selected", @bridge.null_value) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "Pending row edit cancelled. Previously applied corrections are kept. Select a row again to prepare it.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "applyTaskCsvRowEdit",
        @bridge.value(() => {
          let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_editor : Ref[@bridge.V] = Ref(@bridge.missing)
          v_csv.val = @bridge.get(v_state, "csv")
          v_editor.val = @bridge.get(v_csv.val, "editor")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "open")),
                      ),
                      () => @bridge.value(!@bridge.truth(v_editor.val)),
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "csvLoading"),
                ),
                () => @bridge.get(v_state, "taskFileLoading"),
              ),
            ) {
            return @bridge.value(false)
          }
          match
            @bridge.attempt(() => {
              let v_corrections : Ref[@bridge.V] = Ref(@bridge.missing)
              v_corrections.val = {
                let object_49514 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_49514,
                  @bridge.get(v_csv.val, "corrections"),
                ])
                |> ignore
                @bridge.put(
                  object_49514,
                  @bridge.text(@bridge.get(v_editor.val, "index")),
                  @bridge.invoke(v_clone.val, [
                    @bridge.get(v_editor.val, "values"),
                  ]),
                )
                |> ignore
                object_49514
              }
              let v_rows : @bridge.V = @bridge.invoke(v_inspect_csv_rows, [
                v_csv.val,
                v_corrections.val,
              ])
              let v_row : @bridge.V = @bridge.get(
                v_rows,
                @bridge.text(@bridge.get(v_editor.val, "index")),
              )
              if @bridge.truth(
                  @bridge.get(@bridge.get(v_row, "errors"), "length"),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.call(@bridge.get(v_row, "errors"), "join", [
                        @bridge.value(" "),
                      ]),
                    ]),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(@bridge.get(v_row, "corrected"), "length"),
                    ),
                  ),
                ) {
                @bridge.remove(
                  v_corrections.val,
                  @bridge.text(@bridge.get(v_editor.val, "index")),
                )
                |> ignore
              }
              @bridge.put(v_csv.val, "corrections", v_corrections.val) |> ignore
              @bridge.put(v_csv.val, "inspected", v_rows) |> ignore
              @bridge.put(v_csv.val, "editor", @bridge.null_value) |> ignore
              @bridge.put(v_csv.val, "selected", @bridge.null_value) |> ignore
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "CSV row " +
                  @bridge.text(@bridge.get(v_row, "number")) +
                  " validated with " +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_row, "corrected"), "length"),
                  ) +
                  " corrected input(s). Select that row to review the refreshed exact brief before preparing.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "resetTaskCsvRow",
        @bridge.value((v_index : @bridge.V) => {
          let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
          v_csv.val = @bridge.get(v_state, "csv")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_state, "open")),
                            ),
                            () => @bridge.value(!@bridge.truth(v_csv.val)),
                          ),
                          () => @bridge.get(v_csv.val, "editor"),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.global("Number"),
                                "isInteger",
                                [v_index],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(@bridge.global("Object"), "hasOwn", [
                              @bridge.get(v_csv.val, "corrections"),
                              v_index,
                            ]),
                          ),
                        )
                      },
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "csvLoading"),
                ),
                () => @bridge.get(v_state, "taskFileLoading"),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.remove(
            @bridge.get(v_csv.val, "corrections"),
            @bridge.text(v_index),
          )
          |> ignore
          @bridge.put(v_csv.val, "inspected", @bridge.list([])) |> ignore
          @bridge.put(v_csv.val, "selected", @bridge.null_value) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "CSV row " +
              @bridge.text(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_csv.val, "rows"),
                    @bridge.text(v_index),
                  ),
                  "number",
                ),
              ) +
              " restored to its imported inputs. Inspect rows again; the original errors may return.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "resetTaskCsvCorrections",
        @bridge.value(() => {
          let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
          v_csv.val = @bridge.get(v_state, "csv")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_state, "open")),
                        ),
                        () => @bridge.value(!@bridge.truth(v_csv.val)),
                      ),
                      () => @bridge.get(v_csv.val, "editor"),
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "csvLoading"),
                ),
                () => @bridge.get(v_state, "taskFileLoading"),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(v_csv.val, "corrections", @bridge.object([])) |> ignore
          @bridge.put(v_csv.val, "inspected", @bridge.list([])) |> ignore
          @bridge.put(v_csv.val, "selected", @bridge.null_value) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "All row corrections reset. Imported CSV data is unchanged. Inspect rows again or change the mapping.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "selectTaskCsvRow",
        @bridge.value((v_index : @bridge.V) => {
          let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
          v_csv.val = @bridge.get(v_state, "csv")
          let v_row : @bridge.V = @bridge.get(
            @bridge.get(v_csv.val, "inspected"),
            @bridge.text(v_index),
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_state, "open")),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.call(
                                  @bridge.global("Number"),
                                  "isInteger",
                                  [v_index],
                                ),
                              ),
                            )
                          },
                        ),
                        () => @bridge.value(!@bridge.truth(v_row)),
                      ),
                      () => @bridge.get(v_csv.val, "editor"),
                    ),
                    () => @bridge.get(@bridge.get(v_row, "errors"), "length"),
                  ),
                  () => @bridge.get(v_state, "preparing"),
                ),
                () => @bridge.get(v_state, "csvLoading"),
              ),
            ) {
            return @bridge.value(false)
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(
                      @bridge.invoke(@bridge.get(bindings, "exploreTaskRows"), [
                        v_csv.val,
                      ]),
                      "entries",
                    ),
                    "some",
                    [
                      @bridge.value((v_entry : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(@bridge.get(v_entry, "index"), v_index),
                        )
                      }),
                    ],
                  ),
                ),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(v_csv.val, "selected", v_index) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "CSV row " +
              @bridge.text(@bridge.get(v_row, "number")) +
              " selected. Review its exact brief before preparing it in chat.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "prepareTaskCsvRow",
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
              v_csv.val = @bridge.get(v_state, "csv")
              let v_row : @bridge.V = @bridge.get(
                @bridge.get(v_csv.val, "inspected"),
                @bridge.text(@bridge.get(v_csv.val, "selected")),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.value(
                                  !@bridge.truth(@bridge.get(v_state, "open")),
                                ),
                                () => @bridge.value(!@bridge.truth(v_csv.val)),
                              ),
                              () => @bridge.value(!@bridge.truth(v_row)),
                            ),
                            () => @bridge.get(v_csv.val, "editor"),
                          ),
                          () => {
                            @bridge.get(@bridge.get(v_row, "errors"), "length")
                          },
                        ),
                        () => @bridge.get(v_state, "editing"),
                      ),
                      () => @bridge.get(v_state, "preparing"),
                    ),
                    () => @bridge.get(v_state, "csvLoading"),
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.get(
                          @bridge.invoke(
                            @bridge.get(bindings, "exploreTaskRows"),
                            [v_csv.val],
                          ),
                          "entries",
                        ),
                        "some",
                        [
                          @bridge.value((v_entry : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_entry, "index"),
                                @bridge.get(v_csv.val, "selected"),
                              ),
                            )
                          }),
                        ],
                      ),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Select a visible task in the current exploration before preparing.",
                      ),
                    ]),
                  ),
                )
              }
              let v_fresh : @bridge.V = @bridge.get(
                @bridge.invoke(@bridge.get(bindings, "inspectTaskCsv"), [
                  @bridge.get(@bridge.get(v_csv.val, "creator"), "task_form"),
                  v_csv.val,
                  @bridge.get(v_csv.val, "mapping"),
                  @bridge.get(v_csv.val, "corrections"),
                ]),
                @bridge.text(@bridge.get(v_csv.val, "selected")),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.get(@bridge.get(v_fresh, "errors"), "length"),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.invoke(v_task_brief, [
                              @bridge.get(v_csv.val, "creator"),
                              @bridge.get(v_fresh, "task"),
                            ]),
                            @bridge.get(v_row, "brief"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            @bridge.get(v_state, "created"),
                          ]),
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            @bridge.get(v_csv.val, "creator"),
                          ]),
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "The selected CSV task changed. Inspect and select it again before preparing.",
                      ),
                    ]),
                  ),
                )
              }
              return Some(
                @bridge.invoke(v_prepare_brief, [
                  @bridge.get(v_csv.val, "creator"),
                  @bridge.get(v_row, "brief"),
                ]),
              )
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "clearTaskCsv",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
                  () => @bridge.get(v_state, "preparing"),
                ),
                () => @bridge.get(v_state, "refinement"),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.invoke(v_reset_csv, []) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value(
              "CSV tasks cleared from this page session. Saved creators are unchanged.",
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          return @bridge.value(true)
        }),
      ),
      (
        "chooseBook",
        @bridge.value((v_workspace_id : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "editing"))),
                () => @bridge.get(@bridge.get(v_state, "draft"), "composition"),
              ),
            ) {
            return @bridge.missing
          }
          let v_agent : @bridge.V = @bridge.call(
            @bridge.get(v_state, "agents"),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "workspace_id"),
                    v_workspace_id,
                  ),
                )
              }),
            ],
          )
          @bridge.put(
            @bridge.get(v_state, "draft"),
            "book",
            if @bridge.truth(v_agent) {
              @bridge.object([
                ("workspace_id", @bridge.get(v_agent, "workspace_id")),
                ("book_id", @bridge.get(v_agent, "book_id")),
                ("name", @bridge.get(v_agent, "name")),
                ("version", @bridge.get(v_agent, "version")),
              ])
            } else {
              @bridge.null_value
            },
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_state, "draft"),
            "capabilities",
            @bridge.list([]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_state, "draft"),
            "knowledge_paths",
            @bridge.list([]),
          )
          |> ignore
          @bridge.put(v_state, "hits", @bridge.list([])) |> ignore
          @bridge.put(v_state, "status", @bridge.value("")) |> ignore
          ({
            let prior = v_search_generation
            ({
              v_search_generation = @bridge.add(
                v_search_generation,
                @bridge.value(1),
              )
              v_search_generation
            })
            |> ignore
            prior
          })
          |> ignore
          @bridge.put(v_state, "searching", @bridge.value(false)) |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          @bridge.missing
        }),
      ),
      (
        "toggleCapability",
        @bridge.value((v_value : @bridge.V, v_selected : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_state, "editing"))),
                  () => {
                    @bridge.get(@bridge.get(v_state, "draft"), "composition")
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.method_if(
                        @bridge.get(
                          @bridge.invoke(v_selected_agent, []),
                          "capabilities",
                        ),
                        "includes",
                        [v_value],
                      ),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            @bridge.get(v_state, "draft"),
            "capabilities",
            if @bridge.truth(v_selected) {
              @bridge.invoke(v_unique.val, [
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.get(@bridge.get(v_state, "draft"), "capabilities"),
                    ]),
                    @bridge.list([v_value]),
                  ]),
                ),
              ])
            } else {
              @bridge.call(
                @bridge.get(@bridge.get(v_state, "draft"), "capabilities"),
                "filter",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(!@bridge.equal(v_item, v_value))
                  }),
                ],
              )
            },
          )
          |> ignore
          @bridge.missing
        }),
      ),
      (
        "toggleKnowledge",
        @bridge.value((v_path : @bridge.V, v_selected : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_state, "editing"))),
                  () => {
                    @bridge.get(@bridge.get(v_state, "draft"), "composition")
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.invoke(v_safe_path.val, [v_path])),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.and_then(v_selected, () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_state, "hits"), "some", [
                      @bridge.value((v_hit : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(@bridge.get(v_hit, "path"), v_path),
                        )
                      }),
                    ]),
                  ),
                )
              }),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(v_selected, () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.get(
                          @bridge.get(v_state, "draft"),
                          "knowledge_paths",
                        ),
                        "includes",
                        [v_path],
                      ),
                    ),
                  )
                }),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_state, "draft"),
                          "knowledge_paths",
                        ),
                        "length",
                      ),
                      @bridge.value(20),
                      ">=",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invoke(v_fail, [
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value("Select at most 20 knowledge files."),
              ]),
            ])
          }
          @bridge.put(
            @bridge.get(v_state, "draft"),
            "knowledge_paths",
            if @bridge.truth(v_selected) {
              @bridge.invoke(v_unique.val, [
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.get(
                        @bridge.get(v_state, "draft"),
                        "knowledge_paths",
                      ),
                    ]),
                    @bridge.list([v_path]),
                  ]),
                ),
              ])
            } else {
              @bridge.call(
                @bridge.get(@bridge.get(v_state, "draft"), "knowledge_paths"),
                "filter",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(!@bridge.equal(v_item, v_path))
                  }),
                ],
              )
            },
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          @bridge.missing
        }),
      ),
      (
        "search",
        @bridge.value((v_query : @bridge.V) => {
          @bridge.promise(() => {
            let v_book : Ref[@bridge.V] = Ref(@bridge.missing)
            v_book.val = @bridge.get(@bridge.get(v_state, "draft"), "book")
            if @bridge.truth(
                @bridge.get(@bridge.get(v_state, "draft"), "composition"),
              ) {
              return @bridge.value(false)
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_state, "editing")),
                    ),
                    () => @bridge.value(!@bridge.truth(v_book.val)),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(
                          @bridge.checked_invoke(v_text.val, [v_query]),
                          "trim",
                          [],
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.checked_invoke(v_fail, [
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value("Choose a Book and enter a knowledge search."),
                ]),
              ])
            }
            let v_current : @bridge.V = {
              v_search_generation = @bridge.add(
                v_search_generation,
                @bridge.value(1),
              )
              v_search_generation
            }
            let v_workspace_id : @bridge.V = @bridge.get(
              v_book.val,
              "workspace_id",
            )
            @bridge.put(v_state, "searching", @bridge.value(true)) |> ignore
            @bridge.put(v_state, "hits", @bridge.list([])) |> ignore
            @bridge.checked_invoke(v_notify, []) |> ignore
            {
              defer (if @bridge.truth(
                  @bridge.value(@bridge.equal(v_current, v_search_generation)),
                ) {
                @bridge.put(v_state, "searching", @bridge.value(false))
                |> ignore
                @bridge.checked_invoke(v_notify, []) |> ignore
              })
              match
                @bridge.attempt_async(() => {
                  let v_params : @bridge.V = @bridge.checked_construct(
                    @bridge.global("URLSearchParams"),
                    [
                      @bridge.object([
                        (
                          "query",
                          @bridge.checked_call(
                            @bridge.checked_invoke(v_text.val, [v_query]),
                            "trim",
                            [],
                          ),
                        ),
                        ("contract", @bridge.value("pages-search.v1")),
                        ("workspace", v_workspace_id),
                        ("mode", @bridge.value("files")),
                      ]),
                    ],
                  )
                  let v_response : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_request, [
                      @bridge.add(@bridge.value("/api/search?"), v_params),
                    ]),
                  )
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_response, "ok")),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Knowledge search is unavailable. Your selections are preserved.",
                          ),
                        ]),
                      ),
                    )
                  }
                  let v_payload : @bridge.V = @bridge.resolve(
                    @bridge.checked_call(v_response, "json", []),
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.equal(v_current, v_search_generation),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_state, "open")),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(
                                @bridge.get(
                                  @bridge.get(v_state, "draft"),
                                  "book",
                                ),
                                "workspace_id",
                              ),
                              v_workspace_id,
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.missing)
                  }
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(v_payload, "contract"),
                                  @bridge.value("pages-search.v1"),
                                ),
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.get(v_payload, "ok"),
                                    @bridge.value(true),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(v_payload, "workspace_id"),
                                  v_workspace_id,
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.checked_call(
                                  @bridge.global("Array"),
                                  "isArray",
                                  [@bridge.get(v_payload, "hits")],
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.checked_call(
                            @bridge.get(v_payload, "hits"),
                            "some",
                            [
                              @bridge.value((v_hit : @bridge.V) => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.get(v_hit, "workspace_id"),
                                    v_workspace_id,
                                  ),
                                )
                              }),
                            ],
                          )
                        },
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "Knowledge search returned an unavailable or mismatched Book scope.",
                          ),
                        ]),
                      ),
                    )
                  }
                  let v_seen : @bridge.V = @bridge.checked_construct(
                    @bridge.global("Set"),
                    [],
                  )
                  @bridge.put(
                    v_state,
                    "hits",
                    @bridge.checked_call(
                      @bridge.checked_call(
                        @bridge.get(v_payload, "hits"),
                        "filter",
                        [
                          @bridge.value((v_hit : @bridge.V) => {
                            if @bridge.truth(
                                @bridge.alternative(
                                  @bridge.value(
                                    !@bridge.truth(
                                      @bridge.invoke(v_safe_path.val, [
                                        @bridge.get(v_hit, "path"),
                                      ]),
                                    ),
                                  ),
                                  () => {
                                    @bridge.call(v_seen, "has", [
                                      @bridge.get(v_hit, "path"),
                                    ])
                                  },
                                ),
                              ) {
                              return @bridge.value(false)
                            }
                            @bridge.call(v_seen, "add", [
                              @bridge.get(v_hit, "path"),
                            ])
                            |> ignore
                            return @bridge.value(true)
                          }),
                        ],
                      ),
                      "slice",
                      [@bridge.value(0), @bridge.value(80)],
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    v_state,
                    "status",
                    if @bridge.truth(
                        @bridge.get(@bridge.get(v_state, "hits"), "length"),
                      ) {
                      @bridge.value(
                        "Choose the knowledge files to attach to each example.",
                      )
                    } else {
                      @bridge.value("No wiki or raw knowledge files matched.")
                    },
                  )
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(v_current, v_search_generation),
                        ),
                        () => @bridge.get(v_state, "open"),
                      ),
                    ) {
                    @bridge.checked_invoke(v_fail, [v_error]) |> ignore
                  }
                }
              }
            }
            @bridge.missing
          })
        }),
      ),
      (
        "create",
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                      @bridge.get(v_state, "importLoading")
                    }),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "editing")),
                      )
                    },
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              let v_previous : @bridge.V = @bridge.get(v_state, "created")
              let v_record : @bridge.V = {
                let object_55901 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_55901,
                  @bridge.invoke(v_clone.val, [@bridge.get(v_state, "draft")]),
                ])
                |> ignore
                @bridge.put(object_55901, "contract", v_contract.val) |> ignore
                @bridge.put(
                  object_55901,
                  "id",
                  @bridge.alternative(@bridge.get(v_previous, "id"), () => {
                    @bridge.invoke(v_id, [])
                  }),
                )
                |> ignore
                @bridge.put(
                  object_55901,
                  "revision",
                  if @bridge.truth(v_previous) {
                    @bridge.add(
                      @bridge.get(v_previous, "revision"),
                      @bridge.value(1),
                    )
                  } else {
                    @bridge.value(1)
                  },
                )
                |> ignore
                object_55901
              }
              if @bridge.truth(
                  @bridge.and_then(@bridge.value(!@bridge.truth(v_previous)), () => {
                    @bridge.alternative(
                      @bridge.call(@bridge.get(v_state, "records"), "some", [
                        @bridge.value((v_item : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_item, "id"),
                              @bridge.get(v_record, "id"),
                            ),
                          )
                        }),
                      ]),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_record, "imported_from"),
                              "source_id",
                            ),
                            @bridge.get(v_record, "id"),
                          ),
                        )
                      },
                    )
                  }),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "A new specialist needs a distinct identity. Create it again to request a new ID.",
                      ),
                    ]),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.and_then(@bridge.get(v_record, "variant"), () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.call(@bridge.get(v_record, "name"), "trim", []),
                        @bridge.call(
                          @bridge.get(
                            @bridge.get(v_record, "variant"),
                            "source_name",
                          ),
                          "trim",
                          [],
                        ),
                      ),
                    )
                  }),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Give the variant a different name from its saved source.",
                      ),
                    ]),
                  ),
                )
              }
              if @bridge.truth(@bridge.get(v_record, "task_form")) {
                @bridge.invoke(@bridge.get(bindings, "taskInputKeys"), [
                  @bridge.get(@bridge.get(v_record, "task_form"), "template"),
                ])
                |> ignore
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_valid_preset.val, [v_record]),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      if @bridge.truth(@bridge.get(v_record, "composition")) {
                        @bridge.value(
                          "Enter a name, purpose and example; choose 2–4 compatible stages and give every stage an output or handoff (at most 2,000 characters). Purpose and example must each be under 8,000 characters.",
                        )
                      } else {
                        @bridge.value(
                          "Enter a name, purpose, example, and select a MoonBook. Keep purpose and example under 8,000 characters each.",
                        )
                      },
                    ]),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.invoke(v_specialist_brief.val, [v_record]),
                        "length",
                      ),
                      @bridge.value(48000),
                      ">",
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "The specialist brief exceeds the 48,000-character chat limit. Shorten the overall task or use shorter source specialists.",
                      ),
                    ]),
                  ),
                )
              }
              @bridge.invoke(v_validate_book, [v_record]) |> ignore
              if @bridge.truth(@bridge.get(v_state, "refinement")) {
                @bridge.put(
                  @bridge.get(v_state, "refinement"),
                  "preview",
                  @bridge.invoke(@bridge.get(bindings, "refinedTaskBrief"), [
                    @bridge.get(v_state, "refinement"),
                    v_record,
                    v_specialist_brief.val,
                  ]),
                )
                |> ignore
              } else {
                @bridge.invoke(v_reset_task, []) |> ignore
              }
              @bridge.put(v_state, "created", v_record) |> ignore
              @bridge.put(v_state, "editing", @bridge.value(false)) |> ignore
              @bridge.put(v_state, "prepared", @bridge.value("")) |> ignore
              @bridge.put(
                v_state,
                "status",
                if @bridge.truth(@bridge.get(v_state, "refinement")) {
                  @bridge.value(
                    "Corrected variant created locally. Review the same captured task below, prepare it in chat, and use ordinary Send. Save specialist keeps the correction for future work; no improvement has been verified.",
                  )
                } else {
                  @bridge.value(
                    "Specialist created locally. Review the exact brief, try it in chat, or save it.",
                  )
                },
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "revise",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "created"))),
                () => @bridge.get(v_state, "preparing"),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(@bridge.get(v_state, "refinement")) {
            @bridge.put(
              @bridge.get(v_state, "refinement"),
              "preview",
              @bridge.value(""),
            )
            |> ignore
          } else {
            @bridge.invoke(v_reset_task, []) |> ignore
          }
          @bridge.put(
            v_state,
            "draft",
            @bridge.invoke(v_clone.val, [@bridge.get(v_state, "created")]),
          )
          |> ignore
          @bridge.put(v_state, "editing", @bridge.value(true)) |> ignore
          @bridge.put(v_state, "prepared", @bridge.value("")) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.value("Revise the fields, then create the next revision."),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          @bridge.missing
        }),
      ),
      (
        "save",
        @bridge.value(() => {
          match
            @bridge.attempt(() => {
              let v_records : Ref[@bridge.V] = Ref(@bridge.missing)
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_state, "created")),
                        ),
                        () => @bridge.get(v_state, "editing"),
                      ),
                      () => @bridge.get(v_state, "preparing"),
                    ),
                    () => @bridge.get(v_state, "importLoading"),
                  ),
                ) {
                return Some(@bridge.value(false))
              }
              if @bridge.truth(
                  @bridge.alternative(@bridge.get(v_state, "storage_error"), () => {
                    @bridge.value(!@bridge.truth(v_storage))
                  }),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.alternative(
                        @bridge.get(v_state, "storage_error"),
                        () => @bridge.value("Browser storage is unavailable."),
                      ),
                    ]),
                  ),
                )
              }
              @bridge.invoke(v_validate_book, [@bridge.get(v_state, "created")])
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.call(v_storage, "getItem", [v_storage_key]),
                      v_store_snapshot,
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Saved specialists changed in another window. Close and reopen the builder before saving; your current draft is kept.",
                      ),
                    ]),
                  ),
                )
              }
              let v_existing : @bridge.V = @bridge.call(
                @bridge.get(v_state, "records"),
                "find",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "id"),
                        @bridge.get(@bridge.get(v_state, "created"), "id"),
                      ),
                    )
                  }),
                ],
              )
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(v_existing, () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            v_existing,
                          ]),
                          v_base_record,
                        ),
                      )
                    }),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            v_existing,
                          ]),
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            @bridge.get(v_state, "created"),
                          ]),
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "A newer revision of this specialist was saved elsewhere. Reopen that saved revision before editing it.",
                      ),
                    ]),
                  ),
                )
              }
              v_records.val = @bridge.list(
                @bridge.spread([
                  @bridge.list([
                    @bridge.invoke(v_clone.val, [
                      @bridge.get(v_state, "created"),
                    ]),
                  ]),
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(@bridge.get(v_state, "records"), "filter", [
                      @bridge.value((v_item : @bridge.V) => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_item, "id"),
                            @bridge.get(@bridge.get(v_state, "created"), "id"),
                          ),
                        )
                      }),
                    ]),
                  ]),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_records.val, "length"),
                      v_max_records.val,
                      ">",
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("This browser already has 64 specialists."),
                    ]),
                  ),
                )
              }
              let v_raw : @bridge.V = @bridge.call(
                @bridge.global("JSON"),
                "stringify",
                [
                  @bridge.object([
                    (
                      "contract",
                      @bridge.value("moondesk.specialist-library.v1"),
                    ),
                    ("records", v_records.val),
                  ]),
                ],
              )
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_raw, "length"),
                      @bridge.value(2000000),
                      ">",
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Saved specialists exceed the local size limit.",
                      ),
                    ]),
                  ),
                )
              }
              @bridge.call(v_storage, "setItem", [v_storage_key, v_raw])
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.call(v_storage, "getItem", [v_storage_key]),
                      v_raw,
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("The local save could not be verified."),
                    ]),
                  ),
                )
              }
              ({
                v_store_snapshot = v_raw
                v_store_snapshot
              })
              |> ignore
              @bridge.put(v_state, "records", v_records.val) |> ignore
              ({
                v_base_record = @bridge.call(
                  @bridge.global("JSON"),
                  "stringify",
                  [@bridge.get(v_state, "created")],
                )
                v_base_record
              })
              |> ignore
              @bridge.put(
                v_state,
                "status",
                @bridge.value(
                  "Saved in this browser. Reopen it from Saved specialists on this Desk origin.",
                ),
              )
              |> ignore
              @bridge.invoke(v_notify, []) |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              return @bridge.invoke(v_fail, [v_error])
            }
          }
          @bridge.missing
        }),
      ),
      (
        "reopen",
        @bridge.value((v_id : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                @bridge.get(v_state, "refinement")
              }),
            ) {
            return @bridge.missing
          }
          let v_record : @bridge.V = @bridge.call(
            @bridge.get(v_state, "records"),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_id))
              }),
            ],
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_record))) {
            return @bridge.missing
          }
          @bridge.invoke(v_reset_task, []) |> ignore
          ({
            v_base_record = @bridge.call(@bridge.global("JSON"), "stringify", [
              v_record,
            ])
            v_base_record
          })
          |> ignore
          @bridge.put(
            v_state,
            "created",
            @bridge.invoke(v_clone.val, [v_record]),
          )
          |> ignore
          @bridge.put(v_state, "draft", @bridge.invoke(v_clone.val, [v_record]))
          |> ignore
          @bridge.put(v_state, "editing", @bridge.value(false)) |> ignore
          @bridge.put(v_state, "prepared", @bridge.value("")) |> ignore
          @bridge.put(v_state, "hits", @bridge.list([])) |> ignore
          @bridge.put(
            v_state,
            "status",
            @bridge.add(
              @bridge.add(
                @bridge.value("Reopened saved revision "),
                @bridge.get(v_record, "revision"),
              ),
              @bridge.value(
                ". Knowledge references are resolved when the chat runs.",
              ),
            ),
          )
          |> ignore
          @bridge.invoke(v_notify, []) |> ignore
          @bridge.missing
        }),
      ),
      (
        "tryExample",
        @bridge.value((arg_0 : @bridge.V) => {
          let v_use_task : @bridge.V = @bridge.defaulted(arg_0, () => {
            @bridge.value(false)
          })
          @bridge.promise(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_state, "created")),
                      ),
                      () => @bridge.get(v_state, "editing"),
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "refinement"),
                ),
              ) {
              return @bridge.value(false)
            }
            let mut v_prepared_prompt : @bridge.V = @bridge.missing
            match
              @bridge.attempt(() => {
                ({
                  v_prepared_prompt = if @bridge.truth(v_use_task) {
                    @bridge.invoke(v_task_brief, [
                      @bridge.get(v_state, "created"),
                      @bridge.invoke(@bridge.get(bindings, "fillTaskForm"), [
                        @bridge.get(
                          @bridge.get(v_state, "created"),
                          "task_form",
                        ),
                        @bridge.get(v_state, "taskValues"),
                      ]),
                    ])
                  } else {
                    @bridge.invoke(v_task_brief, [
                      @bridge.get(v_state, "created"),
                    ])
                  }
                  v_prepared_prompt
                })
                |> ignore
                if @bridge.truth(
                    @bridge.and_then(v_use_task, () => {
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_state, "taskPreview")),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_state, "taskPreview"),
                              v_prepared_prompt,
                            ),
                          )
                        },
                      )
                    }),
                  ) {
                  return Some(
                    @bridge.throw_error(
                      @bridge.construct(@bridge.global("Error"), [
                        @bridge.value(
                          "Preview the current filled task before preparing it.",
                        ),
                      ]),
                    ),
                  )
                }
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                return @bridge.checked_invoke(v_fail, [v_error])
              }
            }
            return @bridge.checked_invoke(v_prepare_brief, [
              @bridge.get(v_state, "created"),
              v_prepared_prompt,
            ])
          })
        }),
      ),
      (
        "receive",
        @bridge.value((v_action : @bridge.V, v_payload : @bridge.V) => {
          let mut v_reply : @bridge.V = @bridge.missing
          match
            @bridge.attempt(() => {
              ({
                v_reply = @bridge.call(@bridge.global("JSON"), "parse", [
                  v_payload,
                ])
                v_reply
              })
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => return @bridge.missing
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_state, "pending"))),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_reply, "request_id"),
                      @bridge.get(v_state, "pending"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(v_state, "preparing", @bridge.value(false)) |> ignore
          @bridge.put(v_state, "pending", @bridge.value("")) |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_action, @bridge.value("specialist-prepared")),
              ),
            ) {
            if @bridge.truth(
                @bridge.get(@bridge.get(v_state, "taskFiles"), "length"),
              ) {
              @bridge.invoke(v_reset_files, []) |> ignore
            }
            @bridge.put(
              v_state,
              "prepared",
              @bridge.value(
                "Example prepared in chat. Click Send there to run it. No trial result has been recorded.",
              ),
            )
            |> ignore
            @bridge.put(v_state, "status", @bridge.get(v_state, "prepared"))
            |> ignore
            @bridge.put(v_state, "open", @bridge.value(false)) |> ignore
            @bridge.invoke(v_notify, []) |> ignore
          } else {
            @bridge.invoke(v_fail, [
              @bridge.construct(@bridge.global("Error"), [
                @bridge.alternative(@bridge.get(v_reply, "message"), () => {
                  @bridge.value("The example could not be prepared.")
                }),
              ]),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ),
    ])
    return v_api.val
  })
  v_open_specialist_builder.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.object([])
    })
    if @bridge.truth(
        @bridge.and_then(v_mounted.val, () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_mounted.val, "scope"),
              @bridge.get(v_options, "scope"),
            ),
          )
        }),
      ) {
      @bridge.call(@bridge.get(v_mounted.val, "controller"), "close", [])
      |> ignore
      ({
        v_mounted.val = @bridge.null_value
        v_mounted.val
      })
      |> ignore
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_mounted.val))) {
      ({
        v_mounted.val = @bridge.invoke(v_mount_specialist_builder.val, [
          v_options,
        ])
        v_mounted.val
      })
      |> ignore
    }
    ({
      @bridge.call(@bridge.get(v_mounted.val, "controller"), "open", [])
      |> ignore
      @bridge.missing
    })
    |> ignore
    @bridge.missing
  })
  v_receive_specialist_signal.val = @bridge.value((
    v_action : @bridge.V,
    v_value : @bridge.V,
  ) => {
    @bridge.method_if(@bridge.get(v_mounted.val, "controller"), "receive", [
      v_action, v_value,
    ])
    |> ignore
    @bridge.missing
  })
  v_mount_specialist_builder.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_61737 : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.object([])
    })
    let v_doc : @bridge.V = @bridge.defaulted(
      @bridge.get(group_61737, "document"),
      () => @bridge.get(@bridge.global("globalThis"), "document"),
    )
    let v_download : @bridge.V = @bridge.defaulted(
      @bridge.get(group_61737, "download"),
      () => {
        @bridge.value((v_packet : @bridge.V) => {
          @bridge.invoke(@bridge.get(bindings, "downloadCreator"), [
            v_packet,
            @bridge.object([("document", v_doc)]),
          ])
        })
      },
    )
    let v_options : @bridge.V = @bridge.omit(group_61737, [
      "document", "download",
    ])
    let v_panel : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_overlay : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_return_focus : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_app : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_was_inert : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_task_preview_node : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render_epoch : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_el : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_controller : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_create_control : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_sync_creation : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_checkbox : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
    v_render.val = @bridge.value((v_state : @bridge.V) => {
      let v_close : Ref[@bridge.V] = Ref(@bridge.missing)
      ({
        v_create_control.val = @bridge.null_value
        v_create_control.val
      })
      |> ignore
      ({
        let prior = v_render_epoch.val
        ({
          v_render_epoch.val = @bridge.add(v_render_epoch.val, @bridge.value(1))
          v_render_epoch.val
        })
        |> ignore
        prior
      })
      |> ignore
      let v_epoch : @bridge.V = v_render_epoch.val
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "open"))),
        ) {
        if @bridge.truth(v_panel.val) {
          @bridge.call(v_overlay.val, "remove", []) |> ignore
          ({
            v_panel.val = @bridge.null_value
            v_panel.val
          })
          |> ignore
          if @bridge.truth(v_app.val) {
            @bridge.put(v_app.val, "inert", v_was_inert.val) |> ignore
          }
          if @bridge.truth(@bridge.get(v_return_focus.val, "isConnected")) {
            @bridge.call(v_return_focus.val, "focus", []) |> ignore
          }
        }
        return @bridge.missing
      }
      if @bridge.truth(@bridge.value(!@bridge.truth(v_panel.val))) {
        ({
          v_return_focus.val = @bridge.get(v_doc, "activeElement")
          v_return_focus.val
        })
        |> ignore
        ({
          v_panel.val = @bridge.invoke(v_el.val, [
            @bridge.value("section"),
            @bridge.value(""),
            @bridge.value("specialist-builder"),
          ])
          v_panel.val
        })
        |> ignore
        @bridge.call(v_panel.val, "setAttribute", [
          @bridge.value("role"),
          @bridge.value("dialog"),
        ])
        |> ignore
        @bridge.call(v_panel.val, "setAttribute", [
          @bridge.value("aria-modal"),
          @bridge.value("true"),
        ])
        |> ignore
        @bridge.call(v_panel.val, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("Build your specialist"),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(v_panel.val, "dataset"),
          "testid",
          @bridge.value("specialist-builder"),
        )
        |> ignore
        @bridge.call(v_panel.val, "addEventListener", [
          @bridge.value("keydown"),
          @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Escape"),
                  ),
                ),
              ) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
              @bridge.call(v_controller.val, "close", []) |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Tab"),
                  ),
                ),
              ) {
              let v_focusable : @bridge.V = @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(v_panel.val, "querySelectorAll", [
                        @bridge.value(
                          "button, input, textarea, select, summary",
                        ),
                      ]),
                    ]),
                  ]),
                ),
                "filter",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_item, "disabled")),
                    )
                  }),
                ],
              )
              let v_first : @bridge.V = @bridge.get(
                v_focusable,
                @bridge.text(@bridge.value(0)),
              )
              let v_last : @bridge.V = @bridge.call(v_focusable, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ])
              if @bridge.truth(
                  @bridge.and_then(@bridge.get(v_event, "shiftKey"), () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_doc, "activeElement"),
                        v_first,
                      ),
                    )
                  }),
                ) {
                @bridge.call(v_event, "preventDefault", []) |> ignore
                @bridge.method_if(v_last, "focus", []) |> ignore
              } else if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_event, "shiftKey")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_doc, "activeElement"),
                          v_last,
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.call(v_event, "preventDefault", []) |> ignore
                @bridge.method_if(v_first, "focus", []) |> ignore
              }
            }
            @bridge.missing
          }),
        ])
        |> ignore
        ({
          v_overlay.val = @bridge.invoke(v_el.val, [
            @bridge.value("div"),
            @bridge.value(""),
            @bridge.value("specialist-overlay"),
          ])
          v_overlay.val
        })
        |> ignore
        @bridge.call(v_overlay.val, "append", [v_panel.val]) |> ignore
        @bridge.call(@bridge.get(v_doc, "body"), "append", [v_overlay.val])
        |> ignore
        ({
          v_app.val = @bridge.method_if(v_doc, "getElementById", [
            @bridge.value("app"),
          ])
          v_app.val
        })
        |> ignore
        if @bridge.truth(v_app.val) {
          ({
            v_was_inert.val = @bridge.get(v_app.val, "inert")
            v_was_inert.val
          })
          |> ignore
          @bridge.put(v_app.val, "inert", @bridge.value(true)) |> ignore
        }
      }
      let v_focused_name : @bridge.V = if @bridge.truth(
          @bridge.call(v_panel.val, "contains", [
            @bridge.get(v_doc, "activeElement"),
          ]),
        ) {
        @bridge.get(@bridge.get(v_doc, "activeElement"), "name")
      } else {
        @bridge.value("")
      }
      let v_portable_open : @bridge.V = @bridge.alternative(
        @bridge.alternative(
          @bridge.get(
            @bridge.call(v_panel.val, "querySelector", [
              @bridge.value(".specialist-portable"),
            ]),
            "open",
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_state, "portableImport")),
                ),
              ),
            )
          },
        ),
        () => @bridge.get(v_state, "importLoading"),
      )
      let v_task_form_open : @bridge.V = @bridge.or_else(
        @bridge.get(
          @bridge.call(v_panel.val, "querySelector", [
            @bridge.value(".specialist-task-form"),
          ]),
          "open",
        ),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_state, "draft"), "task_form"),
                    "template",
                  ),
                ),
              ),
            ),
          )
        },
      )
      @bridge.call(v_panel.val, "replaceChildren", []) |> ignore
      let v_head : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("header"),
        @bridge.value(""),
        @bridge.value("specialist-header"),
      ])
      v_close.val = @bridge.invoke(v_button.val, [
        @bridge.value(""),
        @bridge.value(() => @bridge.call(v_controller.val, "close", [])),
      ])
      @bridge.put(v_close.val, "className", @bridge.value("moon-icon-button"))
      |> ignore
      @bridge.call(v_close.val, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Close"),
      ])
      |> ignore
      @bridge.put(v_close.val, "title", @bridge.value("Close")) |> ignore
      let v_close_icon : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.value("moon-icon"),
      ])
      @bridge.put(
        @bridge.get(v_close_icon, "dataset"),
        "icon",
        @bridge.value("close"),
      )
      |> ignore
      @bridge.call(v_close_icon, "setAttribute", [
        @bridge.value("aria-hidden"),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.call(v_close.val, "append", [v_close_icon]) |> ignore
      @bridge.call(v_head, "append", [
        @bridge.invoke(v_el.val, [
          @bridge.value("h2"),
          @bridge.value("Build your specialist"),
        ]),
        v_close.val,
      ])
      |> ignore
      @bridge.call(v_panel.val, "append", [
        v_head,
        @bridge.invoke(v_el.val, [
          @bridge.value("p"),
          @bridge.value(
            "Create a reusable specialist with a MoonBook. Saved in this browser.",
          ),
        ]),
      ])
      |> ignore
      let v_saved : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("section"),
      ])
      if @bridge.truth(@bridge.get(@bridge.get(v_state, "records"), "length")) {
        @bridge.call(v_saved, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("h3"),
            @bridge.value("Saved specialists"),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_saved, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("New specialist"),
          @bridge.value(() => @bridge.call(v_controller.val, "newDraft", [])),
          @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_state, "refinement")),
                ),
              ),
            )
          }),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("Compose specialists"),
          @bridge.value(() => {
            @bridge.call(v_controller.val, "newComposition", [])
          }),
          @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_state, "refinement")),
                ),
              ),
            )
          }),
        ]),
      ])
      |> ignore
      for item_66381 in @bridge.entries(@bridge.get(v_state, "records")) {
        let v_record : @bridge.V = item_66381
        let v_row : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value(""),
          @bridge.value("specialist-actions"),
        ])
        @bridge.call(v_row, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_record, "name")) +
              " · revision " +
              @bridge.text(@bridge.get(v_record, "revision")) +
              "",
            ),
            @bridge.value(() => {
              @bridge.call(v_controller.val, "reopen", [
                @bridge.get(v_record, "id"),
              ])
            }),
            @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_state, "refinement")),
                  ),
                ),
              )
            }),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value(
              "Create variant of " +
              @bridge.text(@bridge.get(v_record, "name")) +
              "",
            ),
            @bridge.value(() => {
              @bridge.call(v_controller.val, "forkSaved", [
                @bridge.get(v_record, "id"),
              ])
            }),
            @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_state, "refinement")),
                  ),
                ),
              )
            }),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value(
              "Export " + @bridge.text(@bridge.get(v_record, "name")) + "",
            ),
            @bridge.value(() => {
              @bridge.call(v_controller.val, "exportSaved", [
                @bridge.get(v_record, "id"),
                v_download,
              ])
            }),
            @bridge.get(v_state, "preparing"),
          ]),
        ])
        |> ignore
        @bridge.call(v_saved, "append", [v_row]) |> ignore
      }
      @bridge.call(v_panel.val, "append", [v_saved]) |> ignore
      let v_portable_area : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("details"),
        @bridge.value(""),
        @bridge.value("specialist-portable"),
      ])
      @bridge.put(v_portable_area, "open", v_portable_open) |> ignore
      @bridge.call(v_portable_area, "append", [
        @bridge.invoke(v_el.val, [
          @bridge.value("summary"),
          @bridge.value("Import or move a specialist"),
        ]),
        @bridge.invoke(v_el.val, [
          @bridge.value("p"),
          @bridge.value(
            "Export one saved definition as local JSON, then explicitly import that file here or in another Desk library. Includes brief, task template and composition snapshots; excludes knowledge file bytes, task inputs, credential fields and permissions. Authored text may contain private information; review before sharing. No automatic sync or origin storage transfer. Review file text before trying it.",
          ),
        ]),
      ])
      |> ignore
      let v_import_label : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("label"),
        if @bridge.truth(@bridge.get(v_state, "importLoading")) {
          @bridge.value("Checking creator file…")
        } else {
          @bridge.value("Import local creator JSON")
        },
        @bridge.value("specialist-field"),
      ])
      let v_import_file : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_import_file, "type", @bridge.value("file")) |> ignore
      @bridge.put(v_import_file, "name", @bridge.value("creator-import-file"))
      |> ignore
      @bridge.put(
        v_import_file,
        "accept",
        @bridge.value(".json,application/json"),
      )
      |> ignore
      @bridge.put(
        v_import_file,
        "disabled",
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_state, "loading"), () => {
            @bridge.get(v_state, "preparing")
          }),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_state, "refinement")),
                ),
              ),
            )
          },
        ),
      )
      |> ignore
      @bridge.call(v_import_file, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
                () => {
                  @bridge.get(
                    @bridge.get(v_import_file, "files"),
                    @bridge.text(@bridge.value(0)),
                  )
                },
              ),
            ) {
            ({
              @bridge.call(v_controller.val, "importCreatorFile", [
                @bridge.get(
                  @bridge.get(v_import_file, "files"),
                  @bridge.text(@bridge.value(0)),
                ),
              ])
              |> ignore
              @bridge.missing
            })
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_import_label, "append", [v_import_file]) |> ignore
      @bridge.call(v_portable_area, "append", [v_import_label]) |> ignore
      if @bridge.truth(
          @bridge.alternative(@bridge.get(v_state, "portableImport"), () => {
            @bridge.get(v_state, "importLoading")
          }),
        ) {
        @bridge.call(v_portable_area, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("Cancel creator import"),
            @bridge.value(() => {
              @bridge.call(v_controller.val, "cancelCreatorImport", [])
            }),
            @bridge.get(v_state, "preparing"),
          ]),
        ])
        |> ignore
      }
      let v_pending_import : @bridge.V = @bridge.get(v_state, "portableImport")
      if @bridge.truth(v_pending_import) {
        let v_imported : @bridge.V = @bridge.get(v_pending_import, "creator")
        @bridge.call(v_portable_area, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_pending_import, "name"), () => {
                  @bridge.value("Creator file")
                }),
              ) +
              " · " +
              @bridge.text(@bridge.get(v_imported, "name")) +
              " · source revision " +
              @bridge.text(@bridge.get(v_imported, "revision")) +
              ". Source IDs and names are unverified file metadata. Import creates a fresh local identity at revision 1.",
            ),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "Required Book: " +
              @bridge.text(
                @bridge.get(@bridge.get(v_imported, "book"), "book_id"),
              ) +
              " · version " +
              @bridge.text(
                @bridge.get(@bridge.get(v_imported, "book"), "version"),
              ) +
              ". The original workspace is not adopted.",
            ),
          ]),
        ])
        |> ignore
        let v_review : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("details"),
        ])
        @bridge.call(v_review, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("summary"),
            @bridge.value("Review imported definition"),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("pre"),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              v_imported,
              @bridge.null_value,
              @bridge.value(2),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_portable_area, "append", [v_review]) |> ignore
        let v_label : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("label"),
          @bridge.value("Bind to installed MoonBook"),
          @bridge.value("specialist-field"),
        ])
        let v_select : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("select"),
        ])
        @bridge.put(v_select, "name", @bridge.value("creator-import-book"))
        |> ignore
        let v_empty : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("option"),
          @bridge.value("Choose exact installed Book and version"),
        ])
        @bridge.put(v_empty, "value", @bridge.value("")) |> ignore
        @bridge.call(v_select, "append", [v_empty]) |> ignore
        let v_matches : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "matchingCreatorBooks"),
          [v_imported, @bridge.get(v_state, "agents")],
        )
        for item_69241 in @bridge.entries(v_matches) {
          let v_agent : @bridge.V = item_69241
          let v_option : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("option"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_agent, "name")) +
              " [" +
              @bridge.text(@bridge.get(v_agent, "book_id")) +
              "] · " +
              @bridge.text(@bridge.get(v_agent, "version")) +
              " · workspace " +
              @bridge.text(@bridge.get(v_agent, "workspace_id")) +
              "",
            ),
          ])
          @bridge.put(v_option, "value", @bridge.get(v_agent, "workspace_id"))
          |> ignore
          @bridge.call(v_select, "append", [v_option]) |> ignore
        }
        @bridge.put(
          v_select,
          "value",
          @bridge.get(v_pending_import, "workspace"),
        )
        |> ignore
        @bridge.put(
          v_select,
          "disabled",
          @bridge.alternative(@bridge.get(v_state, "importLoading"), () => {
            @bridge.get(v_state, "preparing")
          }),
        )
        |> ignore
        @bridge.call(v_select, "addEventListener", [
          @bridge.value("change"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
              ) {
              @bridge.call(v_controller.val, "chooseImportBook", [
                @bridge.get(v_select, "value"),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_label, "append", [v_select]) |> ignore
        @bridge.call(v_portable_area, "append", [v_label]) |> ignore
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_matches, "length"))),
          ) {
          @bridge.call(v_portable_area, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(
                "No exact ready Book matches. Install or repair the Book through the existing pack workflow, then reopen the builder or reselect this file.",
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_portable_area, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "Use imported definition replaces the current draft after rechecking the Book. Cancel keeps it unchanged. Save is an explicit later step.",
            ),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("Use imported definition"),
            @bridge.value(() => {
              @bridge.call(v_controller.val, "useImportedCreator", []) |> ignore
              @bridge.missing
            }),
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.get(v_state, "loading"), () => {
                  @bridge.get(v_state, "importLoading")
                }),
                () => @bridge.get(v_state, "preparing"),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_pending_import, "workspace")),
                )
              },
            ),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_panel.val, "append", [v_portable_area]) |> ignore
      if @bridge.truth(@bridge.get(v_state, "storage_error")) {
        @bridge.call(v_panel.val, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.get(v_state, "storage_error"),
            @bridge.value("specialist-warning"),
          ]),
        ])
        |> ignore
      }
      let v_current : @bridge.V = if @bridge.truth(
          @bridge.get(v_state, "editing"),
        ) {
        @bridge.get(v_state, "draft")
      } else {
        @bridge.get(v_state, "created")
      }
      if @bridge.truth(@bridge.get(v_current, "imported_from")) {
        @bridge.call(v_panel.val, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "Imported from " +
              @bridge.text(
                @bridge.get(
                  @bridge.get(v_current, "imported_from"),
                  "source_name",
                ),
              ) +
              " · original revision " +
              @bridge.text(
                @bridge.get(
                  @bridge.get(v_current, "imported_from"),
                  "source_revision",
                ),
              ) +
              " · source ID " +
              @bridge.text(
                @bridge.get(
                  @bridge.get(v_current, "imported_from"),
                  "source_id",
                ),
              ) +
              ". Unverified file provenance; this creator has an independent local identity and uses the selected installed Book.",
            ),
            @bridge.value("specialist-import-source"),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(@bridge.get(v_current, "variant")) {
        let v_lineage : @bridge.V = @bridge.get(v_current, "variant")
        let v_saved_source : @bridge.V = @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.get(v_current, "imported_from"))),
          () => {
            @bridge.call(@bridge.get(v_state, "records"), "find", [
              @bridge.value((v_record : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "id"),
                    @bridge.get(v_lineage, "source_id"),
                  ),
                )
              }),
            ])
          },
        )
        @bridge.call(v_panel.val, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "Variant of " +
              @bridge.text(@bridge.get(v_lineage, "source_name")) +
              " · saved revision " +
              @bridge.text(@bridge.get(v_lineage, "source_revision")) +
              " · source ID " +
              @bridge.text(@bridge.get(v_lineage, "source_id")) +
              ". The copied brief, task form, stages and reference selections are independent. Knowledge files remain live.",
            ),
            @bridge.value("specialist-variant-lineage"),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.and_then(v_saved_source, () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_saved_source, "revision"),
                  @bridge.get(v_lineage, "source_revision"),
                ),
              )
            }),
          ) {
          @bridge.call(v_panel.val, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(
                "The saved source is now revision " +
                @bridge.text(@bridge.get(v_saved_source, "revision")) +
                ". This variant keeps its copied revision " +
                @bridge.text(@bridge.get(v_lineage, "source_revision")) +
                "; it is not automatically refreshed.",
              ),
            ]),
          ])
          |> ignore
        } else if @bridge.truth(@bridge.get(v_current, "imported_from")) {
          @bridge.call(v_panel.val, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(
                "This variant lineage came from an imported file. It is not linked to a local saved creator.",
              ),
            ]),
          ])
          |> ignore
        } else if @bridge.truth(@bridge.value(!@bridge.truth(v_saved_source))) {
          @bridge.call(v_panel.val, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(
                "The saved source is no longer in this library. Its lineage is retained in this variant.",
              ),
            ]),
          ])
          |> ignore
        }
      }
      if @bridge.truth(@bridge.get(v_state, "refinement")) {
        let group_71872 : @bridge.V = @bridge.get(v_state, "refinement")
        let v_source : @bridge.V = @bridge.get(group_71872, "source")
        let v_observation : @bridge.V = @bridge.get(group_71872, "observation")
        let v_files : @bridge.V = @bridge.get(group_71872, "files")
        let v_number : @bridge.V = @bridge.get(group_71872, "number")
        let v_context : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("section"),
          @bridge.value(""),
          @bridge.value("specialist-task-refinement"),
        ])
        @bridge.call(v_context, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("h3"),
            @bridge.value(
              "Improve creator from observation " + @bridge.text(v_number) + "",
            ),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_source, "name")) +
              " [" +
              @bridge.text(@bridge.get(v_source, "id")) +
              "] · captured revision " +
              @bridge.text(@bridge.get(v_source, "revision")) +
              " · CSV row " +
              @bridge.text(@bridge.get(v_observation, "row_number")) +
              "",
            ),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "Write the concrete correction in Purpose below. It becomes an ordinary editable creator field in a new independent variant. The original creator and observation stay intact. Retrying alone does not establish improvement or accept Book knowledge.",
            ),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("h4"),
            @bridge.value("Exact captured task and inputs"),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("pre"),
            @bridge.get(v_observation, "task"),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("pre"),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.get(v_observation, "inputs"),
              @bridge.null_value,
              @bridge.value(2),
            ]),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("h4"),
            @bridge.value("Operator-observed response"),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("pre"),
            @bridge.get(v_observation, "output"),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value("Operator notes"),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("pre"),
            @bridge.get(v_observation, "notes"),
          ]),
        ])
        |> ignore
        let v_original : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("details"),
        ])
        @bridge.call(v_original, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("summary"),
            @bridge.value("Review exact original creator and captured brief"),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("pre"),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              v_source,
              @bridge.null_value,
              @bridge.value(2),
            ]),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("pre"),
            @bridge.get(v_observation, "brief"),
          ]),
        ])
        |> ignore
        @bridge.call(v_context, "append", [v_original]) |> ignore
        @bridge.call(v_context, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_files, "length")) +
              " captured task-only file snapshot(s). Retry keeps this task text and these exact file contents, even if current CSV inputs or the reusable template changed. Book knowledge references remain live.",
            ),
          ]),
        ])
        |> ignore
        for item_73220 in @bridge.entries(v_files) {
          let v_file : @bridge.V = item_73220
          @bridge.call(v_context, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("h4"),
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_file, "name")) +
                " · " +
                @bridge.text(@bridge.get(v_file, "bytes")) +
                " UTF-8 bytes",
              ),
            ]),
            @bridge.invoke(v_el.val, [
              @bridge.value("pre"),
              @bridge.get(v_file, "content"),
            ]),
          ])
          |> ignore
        }
        let v_is_saved : @bridge.V = @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "editing"))),
          () => {
            @bridge.call(@bridge.get(v_state, "records"), "some", [
              @bridge.value((v_record : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(@bridge.global("JSON"), "stringify", [v_record]),
                    @bridge.call(@bridge.global("JSON"), "stringify", [
                      @bridge.get(v_state, "created"),
                    ]),
                  ),
                )
              }),
            ])
          },
        )
        @bridge.call(v_context, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("Download original observations JSON"),
            @bridge.value(() => {
              @bridge.call(v_controller.val, "exportTaskResults", [
                @bridge.value("json"),
                v_download,
              ])
            }),
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                @bridge.get(v_state, "csvLoading")
              }),
              () => @bridge.get(v_state, "taskFileLoading"),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_context, "append", [
          @bridge.invoke(v_button.val, [
            if @bridge.truth(v_is_saved) {
              @bridge.value("Return to original observations")
            } else {
              @bridge.value(
                "Discard unsaved correction and return to observations",
              )
            },
            @bridge.value(() => {
              @bridge.call(v_controller.val, "returnToTaskObservations", [])
            }),
            @bridge.get(v_state, "preparing"),
          ]),
        ])
        |> ignore
        @bridge.call(v_context, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "Close keeps this correction and its captured context in the current page session. Save specialist persists only the ordinary creator definition. Export the original observations before reload; refinement context and task files are not saved with the creator.",
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_panel.val, "append", [v_context]) |> ignore
      }
      if @bridge.truth(@bridge.get(v_state, "editing")) {
        let v_definition : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value(""),
          @bridge.value("specialist-definition"),
        ])
        @bridge.call(v_definition, "append", [
          @bridge.invoke(v_field.val, [
            @bridge.value("Name"),
            @bridge.value("name"),
            @bridge.get(@bridge.get(v_state, "draft"), "name"),
          ]),
          @bridge.invoke(v_field.val, [
            if @bridge.truth(@bridge.get(v_state, "refinement")) {
              @bridge.value("Purpose / concrete correction")
            } else {
              @bridge.value("Purpose")
            },
            @bridge.value("purpose"),
            @bridge.get(@bridge.get(v_state, "draft"), "purpose"),
            @bridge.value(true),
          ]),
          @bridge.invoke(v_field.val, [
            @bridge.value("Representative example"),
            @bridge.value("example"),
            @bridge.get(@bridge.get(v_state, "draft"), "example"),
            @bridge.value(true),
          ]),
        ])
        |> ignore
        @bridge.call(v_panel.val, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("h3"),
            @bridge.value("1 · Define the work"),
          ]),
          v_definition,
        ])
        |> ignore
        if @bridge.truth(
            @bridge.get(@bridge.get(v_state, "draft"), "composition"),
          ) {
          let v_stages : Ref[@bridge.V] = Ref(@bridge.missing)
          v_stages.val = @bridge.get(
            @bridge.get(@bridge.get(v_state, "draft"), "composition"),
            "stages",
          )
          @bridge.call(v_panel.val, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("h3"),
              @bridge.value("2 · Compose ordered specialist stages"),
            ]),
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(
                "Choose 2–4 saved single-stage specialists from the same Book and version. Their saved briefs are copied as revision snapshots. The configured assistant applies these stages within one conversation.",
              ),
            ]),
          ])
          |> ignore
          if @bridge.truth(@bridge.get(@bridge.get(v_state, "draft"), "book")) {
            @bridge.call(v_panel.val, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_state, "draft"), "book"),
                      "name",
                    ),
                  ) +
                  " [" +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_state, "draft"), "book"),
                      "book_id",
                    ),
                  ) +
                  "] · " +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_state, "draft"), "book"),
                      "version",
                    ),
                  ) +
                  "",
                ),
              ]),
            ])
            |> ignore
          }
          let v_label : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("label"),
            @bridge.value("Saved source specialist"),
            @bridge.value("specialist-field"),
          ])
          let v_select : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("select"),
          ])
          @bridge.put(v_select, "name", @bridge.value("stage-source")) |> ignore
          let v_empty : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("option"),
            @bridge.value("Choose a saved specialist"),
          ])
          @bridge.put(v_empty, "value", @bridge.value("")) |> ignore
          @bridge.call(v_select, "append", [v_empty]) |> ignore
          for
            item_75336 in @bridge.entries(
              @bridge.call(@bridge.get(v_state, "records"), "filter", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_item, "composition")),
                  )
                }),
              ]),
            ) {
            let v_source : @bridge.V = item_75336
            let v_option : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("option"),
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_source, "name")) +
                " · revision " +
                @bridge.text(@bridge.get(v_source, "revision")) +
                " · " +
                @bridge.text(@bridge.get(@bridge.get(v_source, "book"), "name")) +
                " " +
                @bridge.text(
                  @bridge.get(@bridge.get(v_source, "book"), "version"),
                ) +
                "",
              ),
            ])
            @bridge.put(v_option, "value", @bridge.get(v_source, "id"))
            |> ignore
            @bridge.put(
              v_option,
              "disabled",
              @bridge.alternative(
                @bridge.call(v_stages.val, "some", [
                  @bridge.value((v_stage : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_stage, "source"), "id"),
                        @bridge.get(v_source, "id"),
                      ),
                    )
                  }),
                ]),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_stages.val, "length"),
                        @bridge.value(0),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.invoke(
                            @bridge.get(bindings, "sameCompositionBook"),
                            [
                              @bridge.get(v_source, "book"),
                              @bridge.get(@bridge.get(v_state, "draft"), "book"),
                            ],
                          ),
                        ),
                      )
                    },
                  )
                },
              ),
            )
            |> ignore
            @bridge.call(v_select, "append", [v_option]) |> ignore
          }
          @bridge.put(
            v_select,
            "disabled",
            @bridge.alternative(@bridge.get(v_state, "loading"), () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_stages.val, "length"),
                  @bridge.get(bindings, "maxCompositionStages"),
                  ">=",
                ),
              )
            }),
          )
          |> ignore
          @bridge.call(v_label, "append", [v_select]) |> ignore
          @bridge.call(v_panel.val, "append", [
            v_label,
            @bridge.invoke(v_button.val, [
              @bridge.value("Add stage"),
              @bridge.value(() => {
                @bridge.call(v_controller.val, "addStage", [
                  @bridge.get(v_select, "value"),
                ])
              }),
              @bridge.get(v_select, "disabled"),
            ]),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_state, "records"), "some", [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_item, "composition")),
                      )
                    }),
                  ]),
                ),
              ),
            ) {
            @bridge.call(v_panel.val, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(
                  "Create and save two single-stage specialists first, then return to compose them.",
                ),
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_stages.val, "forEach", [
            @bridge.value((v_stage : @bridge.V, v_index : @bridge.V) => {
              let v_card : @bridge.V = @bridge.invoke(v_el.val, [
                @bridge.value("section"),
                @bridge.value(""),
                @bridge.value("specialist-stage"),
              ])
              @bridge.call(v_card, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("h4"),
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                    " · " +
                    @bridge.text(
                      @bridge.get(@bridge.get(v_stage, "source"), "name"),
                    ) +
                    " · source revision " +
                    @bridge.text(
                      @bridge.get(@bridge.get(v_stage, "source"), "revision"),
                    ) +
                    "",
                  ),
                ]),
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.get(@bridge.get(v_stage, "source"), "purpose"),
                ]),
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "Knowledge: " +
                    @bridge.text(
                      @bridge.alternative(
                        @bridge.call(
                          @bridge.get(
                            @bridge.get(v_stage, "source"),
                            "knowledge_paths",
                          ),
                          "join",
                          [@bridge.value(", ")],
                        ),
                        () => @bridge.value("No additional files"),
                      ),
                    ) +
                    "",
                  ),
                ]),
                @bridge.invoke(v_field.val, [
                  @bridge.value(
                    "Stage " +
                    @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                    " required output / handoff",
                  ),
                  @bridge.value("handoff-" + @bridge.text(v_index) + ""),
                  @bridge.get(v_stage, "handoff"),
                  @bridge.value(true),
                  @bridge.value((v_value : @bridge.V) => {
                    @bridge.call(v_controller.val, "editHandoff", [
                      v_index, v_value,
                    ])
                  }),
                ]),
                @bridge.invoke(v_button.val, [
                  @bridge.value(
                    "Move stage " +
                    @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                    " up",
                  ),
                  @bridge.value(() => {
                    @bridge.call(v_controller.val, "moveStage", [
                      v_index,
                      @bridge.value(-@bridge.number(@bridge.value(1))),
                    ])
                  }),
                  @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
                ]),
                @bridge.invoke(v_button.val, [
                  @bridge.value(
                    "Move stage " +
                    @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                    " down",
                  ),
                  @bridge.value(() => {
                    @bridge.call(v_controller.val, "moveStage", [
                      v_index,
                      @bridge.value(1),
                    ])
                  }),
                  @bridge.value(
                    @bridge.equal(
                      v_index,
                      @bridge.value(
                        @bridge.number(@bridge.get(v_stages.val, "length")) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  ),
                ]),
                @bridge.invoke(v_button.val, [
                  @bridge.value(
                    "Remove stage " +
                    @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                    "",
                  ),
                  @bridge.value(() => {
                    @bridge.call(v_controller.val, "removeStage", [v_index])
                  }),
                ]),
              ])
              |> ignore
              let v_replacement_label : @bridge.V = @bridge.invoke(v_el.val, [
                @bridge.value("label"),
                @bridge.value(
                  "Replacement for stage " +
                  @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                  "",
                ),
                @bridge.value("specialist-field"),
              ])
              let v_replacement_select : @bridge.V = @bridge.invoke(v_el.val, [
                @bridge.value("select"),
              ])
              @bridge.put(
                v_replacement_select,
                "name",
                @bridge.value("stage-replacement-" + @bridge.text(v_index) + ""),
              )
              |> ignore
              let v_placeholder : @bridge.V = @bridge.invoke(v_el.val, [
                @bridge.value("option"),
                @bridge.value("Choose a saved replacement"),
              ])
              @bridge.put(v_placeholder, "value", @bridge.value("")) |> ignore
              @bridge.call(v_replacement_select, "append", [v_placeholder])
              |> ignore
              for
                item_77295 in @bridge.entries(
                  @bridge.call(@bridge.get(v_state, "records"), "filter", [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_item, "composition")),
                      )
                    }),
                  ]),
                ) {
                let v_source : @bridge.V = item_77295
                let v_option : @bridge.V = @bridge.invoke(v_el.val, [
                  @bridge.value("option"),
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_source, "name")) +
                    " · revision " +
                    @bridge.text(@bridge.get(v_source, "revision")) +
                    "",
                  ),
                ])
                @bridge.put(v_option, "value", @bridge.get(v_source, "id"))
                |> ignore
                @bridge.put(
                  v_option,
                  "disabled",
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.invoke(
                            @bridge.get(bindings, "sameCompositionBook"),
                            [
                              @bridge.get(v_source, "book"),
                              @bridge.get(@bridge.get(v_state, "draft"), "book"),
                            ],
                          ),
                        ),
                      ),
                      () => {
                        @bridge.call(v_stages.val, "some", [
                          @bridge.value((
                            v_other : @bridge.V,
                            v_position : @bridge.V,
                          ) => {
                            @bridge.and_then(
                              @bridge.value(!@bridge.equal(v_position, v_index)),
                              () => {
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(
                                      @bridge.get(v_other, "source"),
                                      "id",
                                    ),
                                    @bridge.get(v_source, "id"),
                                  ),
                                )
                              },
                            )
                          }),
                        ])
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            v_source,
                          ]),
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            @bridge.get(v_stage, "source"),
                          ]),
                        ),
                      )
                    },
                  ),
                )
                |> ignore
                @bridge.call(v_replacement_select, "append", [v_option])
                |> ignore
              }
              let v_saved_source : @bridge.V = @bridge.call(
                @bridge.get(v_state, "records"),
                "find",
                [
                  @bridge.value((v_source : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_source, "id"),
                          @bridge.get(@bridge.get(v_stage, "source"), "id"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_source, "composition")),
                        )
                      },
                    )
                  }),
                ],
              )
              if @bridge.truth(
                  @bridge.and_then(v_saved_source, () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.call(@bridge.global("JSON"), "stringify", [
                          v_saved_source,
                        ]),
                        @bridge.call(@bridge.global("JSON"), "stringify", [
                          @bridge.get(v_stage, "source"),
                        ]),
                      ),
                    )
                  }),
                ) {
                @bridge.call(v_card, "append", [
                  @bridge.invoke(v_el.val, [
                    @bridge.value("p"),
                    @bridge.value(
                      "This library also has " +
                      @bridge.text(@bridge.get(v_saved_source, "name")) +
                      " · revision " +
                      @bridge.text(@bridge.get(v_saved_source, "revision")) +
                      ". The stage keeps its current snapshot until you review and apply a replacement.",
                    ),
                  ]),
                ])
                |> ignore
              }
              @bridge.put(
                v_replacement_select,
                "disabled",
                @bridge.alternative(@bridge.get(v_state, "loading"), () => {
                  @bridge.get(v_state, "importLoading")
                }),
              )
              |> ignore
              @bridge.call(v_replacement_label, "append", [v_replacement_select])
              |> ignore
              @bridge.call(v_card, "append", [
                v_replacement_label,
                @bridge.invoke(v_button.val, [
                  @bridge.value(
                    "Review replacement for stage " +
                    @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                    "",
                  ),
                  @bridge.value(() => {
                    @bridge.call(v_controller.val, "previewStageReplacement", [
                      v_index,
                      @bridge.get(v_replacement_select, "value"),
                    ])
                  }),
                  @bridge.get(v_replacement_select, "disabled"),
                ]),
              ])
              |> ignore
              @bridge.call(v_panel.val, "append", [v_card]) |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          if @bridge.truth(@bridge.get(v_state, "stageReplacement")) {
            let v_pending : @bridge.V = @bridge.get(v_state, "stageReplacement")
            let v_previous : @bridge.V = @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_state, "draft"), "composition"),
                "stages",
              ),
              @bridge.text(@bridge.get(v_pending, "index")),
            )
            let v_replacement : @bridge.V = @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_pending, "candidate"), "composition"),
                "stages",
              ),
              @bridge.text(@bridge.get(v_pending, "index")),
            )
            let v_comparison : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("section"),
              @bridge.value(""),
              @bridge.value("specialist-stage-replacement"),
            ])
            @bridge.call(v_comparison, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("h3"),
                @bridge.value(
                  "Compare replacement for stage " +
                  @bridge.text(
                    @bridge.add(
                      @bridge.get(v_pending, "index"),
                      @bridge.value(1),
                    ),
                  ) +
                  "",
                ),
              ]),
            ])
            |> ignore
            for
              item_78970 in @bridge.entries(
                @bridge.list([
                  @bridge.list([
                    @bridge.value("Current stage snapshot"),
                    v_previous,
                  ]),
                  @bridge.list([
                    @bridge.value("Proposed saved snapshot"),
                    v_replacement,
                  ]),
                ]),
              ) {
              let group_78981 : @bridge.V = item_78970
              let v_label : @bridge.V = @bridge.get(group_78981, "0")
              let v_stage : @bridge.V = @bridge.get(group_78981, "1")
              let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
              v_source.val = @bridge.get(v_stage, "source")
              @bridge.call(v_comparison, "append", [
                @bridge.invoke(v_el.val, [@bridge.value("h4"), v_label]),
                @bridge.invoke(v_el.val, [
                  @bridge.value("pre"),
                  @bridge.call(
                    @bridge.list([
                      @bridge.value(
                        "" +
                        @bridge.text(@bridge.get(v_source.val, "name")) +
                        " [" +
                        @bridge.text(@bridge.get(v_source.val, "id")) +
                        "] · revision " +
                        @bridge.text(@bridge.get(v_source.val, "revision")) +
                        "",
                      ),
                      @bridge.value(
                        "MoonBook: " +
                        @bridge.text(
                          @bridge.get(@bridge.get(v_source.val, "book"), "name"),
                        ) +
                        " [" +
                        @bridge.text(
                          @bridge.get(
                            @bridge.get(v_source.val, "book"),
                            "book_id",
                          ),
                        ) +
                        "] · " +
                        @bridge.text(
                          @bridge.get(
                            @bridge.get(v_source.val, "book"),
                            "version",
                          ),
                        ) +
                        " · workspace " +
                        @bridge.text(
                          @bridge.get(
                            @bridge.get(v_source.val, "book"),
                            "workspace_id",
                          ),
                        ) +
                        "",
                      ),
                      @bridge.value(
                        "Purpose:\n" +
                        @bridge.text(@bridge.get(v_source.val, "purpose")) +
                        "",
                      ),
                      @bridge.value(
                        "Representative example (context only):\n" +
                        @bridge.text(@bridge.get(v_source.val, "example")) +
                        "",
                      ),
                      @bridge.value(
                        "Preferred capabilities: " +
                        @bridge.text(
                          @bridge.alternative(
                            @bridge.call(
                              @bridge.get(v_source.val, "capabilities"),
                              "join",
                              [@bridge.value(", ")],
                            ),
                            () => @bridge.value("Ordinary Book chat"),
                          ),
                        ) +
                        "",
                      ),
                      @bridge.value(
                        "Knowledge references:\n" +
                        @bridge.text(
                          @bridge.alternative(
                            @bridge.call(
                              @bridge.get(v_source.val, "knowledge_paths"),
                              "join",
                              [@bridge.value("\n")],
                            ),
                            () => @bridge.value("(None selected)"),
                          ),
                        ) +
                        "",
                      ),
                    ]),
                    "join",
                    [@bridge.value("\n\n")],
                  ),
                ]),
              ])
              |> ignore
            }
            @bridge.call(v_comparison, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(
                  "Position and required output / handoff are kept. Check whether this handoff still fits the replacement. Knowledge paths remain live references; source definitions and saved creators are unchanged until you explicitly save the revised creator.",
                ),
              ]),
              @bridge.invoke(v_el.val, [
                @bridge.value("pre"),
                @bridge.get(v_replacement, "handoff"),
              ]),
              @bridge.invoke(v_button.val, [
                @bridge.value("Apply stage replacement"),
                @bridge.value(() => {
                  @bridge.call(v_controller.val, "applyStageReplacement", [])
                }),
                @bridge.alternative(@bridge.get(v_state, "loading"), () => {
                  @bridge.get(v_state, "importLoading")
                }),
              ]),
              @bridge.invoke(v_button.val, [
                @bridge.value("Cancel stage replacement"),
                @bridge.value(() => {
                  @bridge.call(v_controller.val, "cancelStageReplacement", [])
                }),
              ]),
            ])
            |> ignore
            @bridge.call(v_panel.val, "append", [v_comparison]) |> ignore
          }
          @bridge.call(v_panel.val, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_state, "draft"),
                      "knowledge_paths",
                    ),
                    "length",
                  ),
                ) +
                "/20 combined knowledge references · " +
                @bridge.text(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_state, "draft"), "capabilities"),
                    "length",
                  ),
                ) +
                "/16 preferred capabilities. References remain live; source brief revisions stay fixed until a stage is replaced.",
              ),
            ]),
          ])
          |> ignore
        } else {
          @bridge.call(v_panel.val, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("h3"),
              @bridge.value("2 · Choose Book knowledge and capabilities"),
            ]),
          ])
          |> ignore
          let v_label : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("label"),
            @bridge.value("MoonBook"),
            @bridge.value("specialist-field"),
          ])
          let v_select : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("select"),
          ])
          @bridge.put(v_select, "name", @bridge.value("book")) |> ignore
          let v_empty : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("option"),
            if @bridge.truth(@bridge.get(v_state, "loading")) {
              @bridge.value("Loading MoonBooks…")
            } else {
              @bridge.value("Choose an installed MoonBook")
            },
          ])
          @bridge.put(v_empty, "value", @bridge.value("")) |> ignore
          @bridge.call(v_select, "append", [v_empty]) |> ignore
          for item_80932 in @bridge.entries(@bridge.get(v_state, "agents")) {
            let v_agent : @bridge.V = item_80932
            let v_option : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("option"),
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_agent, "name")) +
                " · " +
                @bridge.text(@bridge.get(v_agent, "version")) +
                " · " +
                @bridge.text(@bridge.get(v_agent, "status")) +
                "",
              ),
            ])
            @bridge.put(v_option, "value", @bridge.get(v_agent, "workspace_id"))
            |> ignore
            @bridge.put(
              v_option,
              "disabled",
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_agent, "status"),
                  @bridge.value("ready"),
                ),
              ),
            )
            |> ignore
            @bridge.call(v_select, "append", [v_option]) |> ignore
          }
          @bridge.put(
            v_select,
            "value",
            @bridge.alternative(
              @bridge.get(
                @bridge.get(@bridge.get(v_state, "draft"), "book"),
                "workspace_id",
              ),
              () => @bridge.value(""),
            ),
          )
          |> ignore
          @bridge.put(v_select, "disabled", @bridge.get(v_state, "loading"))
          |> ignore
          @bridge.call(v_select, "addEventListener", [
            @bridge.value("change"),
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
                ) {
                @bridge.call(v_controller.val, "chooseBook", [
                  @bridge.get(v_select, "value"),
                ])
                |> ignore
              }
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_label, "append", [v_select]) |> ignore
          @bridge.call(v_panel.val, "append", [v_label]) |> ignore
          if @bridge.truth(@bridge.get(@bridge.get(v_state, "draft"), "book")) {
            @bridge.call(v_panel.val, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_state, "draft"), "book"),
                      "name",
                    ),
                  ) +
                  " [" +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_state, "draft"), "book"),
                      "book_id",
                    ),
                  ) +
                  "] · " +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_state, "draft"), "book"),
                      "version",
                    ),
                  ) +
                  "",
                ),
              ]),
            ])
            |> ignore
            let v_capabilities : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("fieldset"),
            ])
            @bridge.call(v_capabilities, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("legend"),
                @bridge.value(
                  "Preferred capabilities (no additional permissions)",
                ),
              ]),
            ])
            |> ignore
            for
              item_81691 in @bridge.entries(
                @bridge.alternative(
                  @bridge.get(
                    @bridge.call(v_controller.val, "selectedAgent", []),
                    "capabilities",
                  ),
                  () => @bridge.list([]),
                ),
              ) {
              let v_capability : @bridge.V = item_81691
              @bridge.call(v_capabilities, "append", [
                @bridge.invoke(v_checkbox.val, [
                  v_capability,
                  @bridge.call(
                    @bridge.get(@bridge.get(v_state, "draft"), "capabilities"),
                    "includes",
                    [v_capability],
                  ),
                  @bridge.value((v_checked : @bridge.V) => {
                    @bridge.call(v_controller.val, "toggleCapability", [
                      v_capability, v_checked,
                    ])
                  }),
                ]),
              ])
              |> ignore
            }
            @bridge.call(v_panel.val, "append", [
              v_capabilities,
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(
                  "Choose wiki or raw knowledge references. Other Book context and existing runtime permissions still apply.",
                ),
              ]),
            ])
            |> ignore
            let v_form : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("form"),
            ])
            let v_search_label : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("label"),
              @bridge.value("Find knowledge"),
              @bridge.value("specialist-field"),
            ])
            let v_query : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("input"),
            ])
            @bridge.put(v_query, "name", @bridge.value("knowledge-query"))
            |> ignore
            @bridge.put(v_query, "maxLength", @bridge.value(256)) |> ignore
            @bridge.call(v_search_label, "append", [v_query]) |> ignore
            let v_search : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("button"),
              if @bridge.truth(@bridge.get(v_state, "searching")) {
                @bridge.value("Searching…")
              } else {
                @bridge.value("Search knowledge")
              },
            ])
            @bridge.put(v_search, "type", @bridge.value("submit")) |> ignore
            @bridge.put(v_search, "disabled", @bridge.get(v_state, "searching"))
            |> ignore
            @bridge.call(v_form, "append", [v_search_label, v_search]) |> ignore
            @bridge.call(v_form, "addEventListener", [
              @bridge.value("submit"),
              @bridge.value((v_event : @bridge.V) => {
                @bridge.call(v_event, "preventDefault", []) |> ignore
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
                  ) {
                  ({
                    @bridge.call(v_controller.val, "search", [
                      @bridge.get(v_query, "value"),
                    ])
                    |> ignore
                    @bridge.missing
                  })
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.call(v_panel.val, "append", [v_form]) |> ignore
            let v_choices : @bridge.V = @bridge.invoke(v_unique.val, [
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.get(
                      @bridge.get(v_state, "draft"),
                      "knowledge_paths",
                    ),
                  ]),
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(@bridge.get(v_state, "hits"), "map", [
                      @bridge.value((v_hit : @bridge.V) => {
                        @bridge.get(v_hit, "path")
                      }),
                    ]),
                  ]),
                ]),
              ),
            ])
            for item_82719 in @bridge.entries(v_choices) {
              let v_path : @bridge.V = item_82719
              @bridge.call(v_panel.val, "append", [
                @bridge.invoke(v_checkbox.val, [
                  v_path,
                  @bridge.call(
                    @bridge.get(
                      @bridge.get(v_state, "draft"),
                      "knowledge_paths",
                    ),
                    "includes",
                    [v_path],
                  ),
                  @bridge.value((v_checked : @bridge.V) => {
                    @bridge.call(v_controller.val, "toggleKnowledge", [
                      v_path, v_checked,
                    ])
                  }),
                ]),
              ])
              |> ignore
            }
          }
        }
        let v_task_form : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("details"),
          @bridge.value(""),
          @bridge.value("specialist-task-form"),
        ])
        @bridge.put(v_task_form, "open", v_task_form_open) |> ignore
        @bridge.call(v_task_form, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("summary"),
            @bridge.value("Reusable task form (optional)"),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "Keep the representative example above. Add a reusable template such as “Compare {{topic}} for {{audience}}”. Each field is required when using the creator for new work; up to 8 fields. Inputs are kept only until you reload or switch creators.",
            ),
          ]),
          @bridge.invoke(v_field.val, [
            @bridge.value("Task template"),
            @bridge.value("task-template"),
            @bridge.alternative(
              @bridge.get(
                @bridge.get(@bridge.get(v_state, "draft"), "task_form"),
                "template",
              ),
              () => @bridge.value(""),
            ),
            @bridge.value(true),
            @bridge.value((v_value : @bridge.V) => {
              @bridge.call(v_controller.val, "editTaskTemplate", [v_value])
            }),
          ]),
        ])
        |> ignore
        @bridge.call(v_panel.val, "append", [v_task_form]) |> ignore
        ({
          v_create_control.val = @bridge.invoke(v_button.val, [
            if @bridge.truth(@bridge.get(v_state, "created")) {
              @bridge.value("Create revised specialist")
            } else {
              @bridge.value("Create specialist")
            },
            @bridge.value(() => @bridge.call(v_controller.val, "create", [])),
          ])
          v_create_control.val
        })
        |> ignore
        @bridge.invoke(v_sync_creation.val, []) |> ignore
        @bridge.call(v_panel.val, "append", [v_create_control.val]) |> ignore
      } else if @bridge.truth(@bridge.get(v_state, "created")) {
        @bridge.call(v_panel.val, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("h3"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(@bridge.get(v_state, "created"), "name")) +
              " · revision " +
              @bridge.text(
                @bridge.get(@bridge.get(v_state, "created"), "revision"),
              ) +
              "",
            ),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            if @bridge.truth(@bridge.get(v_state, "refinement")) {
              @bridge.value("3 · Retry the captured task, revise, then save")
            } else {
              @bridge.value(
                "3 · Try the representative example, revise, then save",
              )
            },
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.get(@bridge.get(v_state, "created"), "composition"),
          ) {
          @bridge.call(v_panel.val, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(
                "Composed from " +
                @bridge.text(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_state, "created"),
                        "composition",
                      ),
                      "stages",
                    ),
                    "length",
                  ),
                ) +
                " saved specialist revisions, in order: " +
                @bridge.text(
                  @bridge.call(
                    @bridge.call(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_state, "created"),
                          "composition",
                        ),
                        "stages",
                      ),
                      "map",
                      [
                        @bridge.value((v_stage : @bridge.V) => {
                          @bridge.value(
                            "" +
                            @bridge.text(
                              @bridge.get(
                                @bridge.get(v_stage, "source"),
                                "name",
                              ),
                            ) +
                            " r" +
                            @bridge.text(
                              @bridge.get(
                                @bridge.get(v_stage, "source"),
                                "revision",
                              ),
                            ) +
                            "",
                          )
                        }),
                      ],
                    ),
                    "join",
                    [@bridge.value(" → ")],
                  ),
                ) +
                "",
              ),
            ]),
          ])
          |> ignore
        }
        let v_details : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("details"),
        ])
        let v_summary : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("summary"),
          if @bridge.truth(@bridge.get(v_state, "refinement")) {
            @bridge.value(
              "Review the exact corrected brief for the same captured task",
            )
          } else {
            @bridge.value("Review the exact brief")
          },
        ])
        @bridge.put(
          v_details,
          "open",
          @bridge.value(
            !@bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_state, "refinement"))),
            ),
          ),
        )
        |> ignore
        @bridge.call(v_details, "append", [
          v_summary,
          @bridge.invoke(v_el.val, [
            @bridge.value("pre"),
            if @bridge.truth(@bridge.get(v_state, "refinement")) {
              @bridge.get(@bridge.get(v_state, "refinement"), "preview")
            } else {
              @bridge.call(v_controller.val, "taskBrief", [
                @bridge.get(v_state, "created"),
              ])
            },
          ]),
        ])
        |> ignore
        @bridge.call(v_panel.val, "append", [v_details]) |> ignore
        @bridge.call(v_panel.val, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(
              "Try in chat prepares a fresh conversation with the selected knowledge files. Review it and click Send to use your configured assistant. Preparation alone is not a completed trial.",
            ),
          ]),
        ])
        |> ignore
        let v_actions : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value(""),
          @bridge.value("specialist-actions"),
        ])
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_button.val, [
            if @bridge.truth(@bridge.get(v_state, "preparing")) {
              @bridge.value("Preparing…")
            } else if @bridge.truth(@bridge.get(v_state, "refinement")) {
              @bridge.value("Prepare same captured task in chat")
            } else {
              @bridge.value("Try in chat")
            },
            @bridge.value(() => {
              (if @bridge.truth(@bridge.get(v_state, "refinement")) {
                @bridge.call(v_controller.val, "prepareRefinedTask", [])
              } else {
                @bridge.call(v_controller.val, "tryExample", [])
              })
              |> ignore
              @bridge.missing
            }),
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                @bridge.get(v_state, "importLoading")
              }),
              () => @bridge.get(v_state, "taskFileLoading"),
            ),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("Revise"),
            @bridge.value(() => @bridge.call(v_controller.val, "revise", [])),
            @bridge.get(v_state, "preparing"),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("Save specialist"),
            @bridge.value(() => @bridge.call(v_controller.val, "save", [])),
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                @bridge.get(v_state, "importLoading")
              }),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_state, "storage_error")),
                    ),
                  ),
                )
              },
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_panel.val, "append", [v_actions]) |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.get(@bridge.get(v_state, "created"), "composition"),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_state, "refinement")),
                )
              },
            ),
          ) {
          let v_area : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("section"),
            @bridge.value(""),
            @bridge.value("specialist-stage-journey"),
          ])
          @bridge.call(v_area, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("h3"),
              @bridge.value("Work through stages"),
            ]),
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(
                "Prepare one specialist at a time, review its response in chat, and paste the handoff for the next specialist. This page keeps your task, file snapshots and recorded responses until you clear them, revise or switch creators, or reload.",
              ),
            ]),
          ])
          |> ignore
          let v_run : @bridge.V = @bridge.get(v_state, "stageJourney")
          if @bridge.truth(@bridge.value(!@bridge.truth(v_run))) {
            @bridge.call(v_area, "append", [
              @bridge.invoke(v_field.val, [
                @bridge.value("Task for these stages"),
                @bridge.value("stage-task"),
                @bridge.alternative(@bridge.get(v_state, "stageTask"), () => {
                  @bridge.get(@bridge.get(v_state, "created"), "example")
                }),
                @bridge.value(true),
                @bridge.value((v_value : @bridge.V) => {
                  @bridge.call(v_controller.val, "editStageTask", [v_value])
                }),
              ]),
              @bridge.invoke(v_button.val, [
                @bridge.value("Start stage work"),
                @bridge.value(() => {
                  @bridge.call(v_controller.val, "startStageJourney", [])
                }),
                @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                  @bridge.get(v_state, "taskFileLoading")
                }),
              ]),
            ])
            |> ignore
          } else {
            let v_stage : Ref[@bridge.V] = Ref(@bridge.missing)
            @bridge.call(v_area, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("pre"),
                @bridge.value(
                  "Task: " + @bridge.text(@bridge.get(v_run, "task")) + "",
                ),
              ]),
            ])
            |> ignore
            @bridge.call(
              @bridge.get(
                @bridge.get(@bridge.get(v_run, "creator"), "composition"),
                "stages",
              ),
              "forEach",
              [
                @bridge.value((v_stage : @bridge.V, v_index : @bridge.V) => {
                  @bridge.call(v_area, "append", [
                    @bridge.invoke(v_button.val, [
                      @bridge.value(
                        "Stage " +
                        @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                        ": " +
                        @bridge.text(
                          @bridge.get(@bridge.get(v_stage, "source"), "name"),
                        ) +
                        "" +
                        @bridge.text(
                          if @bridge.truth(
                              @bridge.get(
                                @bridge.get(v_run, "outputs"),
                                @bridge.text(v_index),
                              ),
                            ) {
                            @bridge.value(" · response recorded")
                          } else {
                            @bridge.value("")
                          },
                        ) +
                        "",
                      ),
                      @bridge.value(() => {
                        @bridge.call(v_controller.val, "selectJourneyStage", [
                          v_index,
                        ])
                      }),
                      @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                        @bridge.value(
                          @bridge.compare(
                            v_index,
                            @bridge.get(@bridge.get(v_run, "outputs"), "length"),
                            ">",
                          ),
                        )
                      }),
                    ]),
                  ])
                }),
              ],
            )
            |> ignore
            v_stage.val = @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_run, "creator"), "composition"),
                "stages",
              ),
              @bridge.text(@bridge.get(v_run, "index")),
            )
            @bridge.call(v_area, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("h4"),
                @bridge.value(
                  "Current stage " +
                  @bridge.text(
                    @bridge.add(@bridge.get(v_run, "index"), @bridge.value(1)),
                  ) +
                  ": " +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_stage.val, "source"), "name"),
                  ) +
                  " revision " +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_stage.val, "source"), "revision"),
                  ) +
                  "",
                ),
              ]),
              @bridge.invoke(v_el.val, [
                @bridge.value("pre"),
                @bridge.value(
                  "Required handoff: " +
                  @bridge.text(@bridge.get(v_stage.val, "handoff")) +
                  "",
                ),
              ]),
            ])
            |> ignore
            if @bridge.truth(@bridge.get(v_run, "index")) {
              @bridge.call(v_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("pre"),
                  @bridge.value(
                    "Incoming response:\n" +
                    @bridge.text(
                      @bridge.get(
                        @bridge.get(v_run, "outputs"),
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(@bridge.get(v_run, "index")) -
                            @bridge.number(@bridge.value(1)),
                          ),
                        ),
                      ),
                    ) +
                    "",
                  ),
                ]),
              ])
              |> ignore
            }
            @bridge.call(v_area, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("Preview this stage"),
                @bridge.value(() => {
                  @bridge.call(v_controller.val, "previewJourneyStage", [])
                }),
                @bridge.get(v_state, "preparing"),
              ]),
            ])
            |> ignore
            if @bridge.truth(@bridge.get(v_run, "preview")) {
              @bridge.call(v_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("pre"),
                  @bridge.get(v_run, "preview"),
                ]),
                @bridge.invoke(v_button.val, [
                  @bridge.value("Prepare this stage in chat"),
                  @bridge.value(() => {
                    @bridge.call(v_controller.val, "prepareJourneyStage", [])
                    |> ignore
                    @bridge.missing
                  }),
                  @bridge.get(v_state, "preparing"),
                ]),
              ])
              |> ignore
            }
            let v_output : @bridge.V = @bridge.invoke(v_field.val, [
              @bridge.value("Observed response to hand onward"),
              @bridge.value("stage-output"),
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(v_run, "outputs"),
                  @bridge.text(@bridge.get(v_run, "index")),
                ),
                () => @bridge.value(""),
              ),
              @bridge.value(true),
              @bridge.value(() => @bridge.missing),
            ])
            @bridge.put(
              @bridge.call(v_output, "querySelector", [
                @bridge.value("textarea"),
              ]),
              "disabled",
              @bridge.get(v_state, "preparing"),
            )
            |> ignore
            @bridge.call(v_area, "append", [
              v_output,
              @bridge.invoke(v_button.val, [
                @bridge.value("Record stage response"),
                @bridge.value(() => {
                  @bridge.call(v_controller.val, "recordStageOutput", [
                    @bridge.get(
                      @bridge.call(v_output, "querySelector", [
                        @bridge.value("textarea"),
                      ]),
                      "value",
                    ),
                  ])
                }),
                @bridge.get(v_state, "preparing"),
              ]),
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(
                  "Recorded responses are supplied by you, not verified run receipts. Changing an earlier response clears later responses. Preparation still requires ordinary Send in chat.",
                ),
              ]),
              @bridge.invoke(v_button.val, [
                @bridge.value("Clear stage work"),
                @bridge.value(() => {
                  @bridge.call(v_controller.val, "finishStageJourney", [])
                }),
                @bridge.get(v_state, "preparing"),
              ]),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_run, "outputs"), "length"),
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_run, "creator"),
                          "composition",
                        ),
                        "stages",
                      ),
                      "length",
                    ),
                  ),
                ),
              ) {
              @bridge.call(v_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("h4"),
                  @bridge.value("Final recorded output"),
                ]),
                @bridge.invoke(v_el.val, [
                  @bridge.value("pre"),
                  @bridge.call(@bridge.get(v_run, "outputs"), "at", [
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                ]),
              ])
              |> ignore
            }
          }
          @bridge.call(v_panel.val, "append", [v_area]) |> ignore
        }
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_state, "refinement"))),
          ) {
          let v_files_area : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("section"),
            @bridge.value(""),
            @bridge.value("specialist-task-files"),
          ])
          @bridge.call(v_files_area, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("h3"),
              @bridge.value("Files for this task only"),
            ]),
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(
                "Add up to four local UTF-8 text files, at most 32 KiB each and 64 KiB together. Their text is included only in the exact brief prepared next. Review private data before ordinary Send. Files are not saved in the creator, exported with it or added to MoonBook.",
              ),
            ]),
          ])
          |> ignore
          let v_file_label : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("label"),
            if @bridge.truth(@bridge.get(v_state, "taskFileLoading")) {
              @bridge.value("Reading task file…")
            } else {
              @bridge.value("Add task-only text file")
            },
            @bridge.value("specialist-field"),
          ])
          let v_task_file : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("input"),
          ])
          @bridge.put(v_task_file, "type", @bridge.value("file")) |> ignore
          @bridge.put(v_task_file, "name", @bridge.value("task-text-file"))
          |> ignore
          @bridge.put(
            v_task_file,
            "accept",
            @bridge.value(
              ".txt,.md,.csv,.json,text/plain,text/markdown,text/csv,application/json",
            ),
          )
          |> ignore
          @bridge.put(
            v_task_file,
            "disabled",
            @bridge.get(v_state, "preparing"),
          )
          |> ignore
          @bridge.call(v_task_file, "addEventListener", [
            @bridge.value("change"),
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
                    () => {
                      @bridge.get(
                        @bridge.get(v_task_file, "files"),
                        @bridge.text(@bridge.value(0)),
                      )
                    },
                  ),
                ) {
                ({
                  @bridge.call(v_controller.val, "addTaskFile", [
                    @bridge.get(
                      @bridge.get(v_task_file, "files"),
                      @bridge.text(@bridge.value(0)),
                    ),
                  ])
                  |> ignore
                  @bridge.missing
                })
                |> ignore
              }
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_file_label, "append", [v_task_file]) |> ignore
          @bridge.call(v_files_area, "append", [v_file_label]) |> ignore
          @bridge.call(@bridge.get(v_state, "taskFiles"), "forEach", [
            @bridge.value((v_file : @bridge.V, v_index : @bridge.V) => {
              let v_detail : @bridge.V = @bridge.invoke(v_el.val, [
                @bridge.value("details"),
              ])
              @bridge.call(v_detail, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("summary"),
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_file, "name")) +
                    " · " +
                    @bridge.text(@bridge.get(v_file, "bytes")) +
                    " UTF-8 bytes",
                  ),
                ]),
                @bridge.invoke(v_el.val, [
                  @bridge.value("pre"),
                  @bridge.get(v_file, "content"),
                ]),
              ])
              |> ignore
              @bridge.call(v_files_area, "append", [
                v_detail,
                @bridge.invoke(v_button.val, [
                  @bridge.value(
                    "Remove task file " +
                    @bridge.text(@bridge.get(v_file, "name")) +
                    "",
                  ),
                  @bridge.value(() => {
                    @bridge.call(v_controller.val, "removeTaskFile", [v_index])
                  }),
                  @bridge.get(v_state, "preparing"),
                ]),
              ])
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.get(@bridge.get(v_state, "taskFiles"), "length"),
                () => @bridge.get(v_state, "taskFileLoading"),
              ),
            ) {
            @bridge.call(v_files_area, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("Clear task files"),
                @bridge.value(() => {
                  @bridge.call(v_controller.val, "clearTaskFiles", [])
                }),
                @bridge.get(v_state, "preparing"),
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_files_area, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(
                "Close keeps completed reads in this page session; pending reads are cancelled. Files clear after successful chat preparation, switching/revising creators or reload. Add them again explicitly for another task.",
              ),
            ]),
          ])
          |> ignore
          @bridge.call(v_panel.val, "append", [v_files_area]) |> ignore
          if @bridge.truth(
              @bridge.get(@bridge.get(v_state, "created"), "task_form"),
            ) {
            let v_csv : Ref[@bridge.V] = Ref(@bridge.missing)
            @bridge.call(v_panel.val, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("h3"),
                @bridge.value("Use creator for a new task"),
              ]),
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(
                  "Fill every input, then preview the full brief. This does not save inputs or change the creator revision. Ordinary Send in chat is still required.",
                ),
              ]),
            ])
            |> ignore
            for
              item_89893 in @bridge.entries(
                @bridge.invoke(@bridge.get(bindings, "taskInputKeys"), [
                  @bridge.get(
                    @bridge.get(@bridge.get(v_state, "created"), "task_form"),
                    "template",
                  ),
                ]),
              ) {
              let v_key : @bridge.V = item_89893
              let v_input : @bridge.V = @bridge.invoke(v_field.val, [
                @bridge.call(v_key, "replaceAll", [
                  @bridge.value("_"),
                  @bridge.value(" "),
                ]),
                @bridge.value("task-input-" + @bridge.text(v_key) + ""),
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(v_state, "taskValues"),
                    @bridge.text(v_key),
                  ),
                  () => @bridge.value(""),
                ),
                @bridge.value(true),
                @bridge.value((v_value : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.call(v_controller.val, "editTaskInput", [
                        v_key, v_value,
                      ]),
                    ) {
                    @bridge.method_if(v_task_preview_node.val, "remove", [])
                    |> ignore
                    ({
                      v_task_preview_node.val = @bridge.null_value
                      v_task_preview_node.val
                    })
                    |> ignore
                    @bridge.put(
                      v_status.val,
                      "textContent",
                      @bridge.get(
                        @bridge.get(v_controller.val, "state"),
                        "status",
                      ),
                    )
                    |> ignore
                  }
                  @bridge.missing
                }),
              ])
              @bridge.put(
                @bridge.call(v_input, "querySelector", [
                  @bridge.value("textarea"),
                ]),
                "disabled",
                @bridge.get(v_state, "preparing"),
              )
              |> ignore
              @bridge.put(
                @bridge.call(v_input, "querySelector", [
                  @bridge.value("textarea"),
                ]),
                "maxLength",
                @bridge.value(4000),
              )
              |> ignore
              @bridge.call(v_panel.val, "append", [v_input]) |> ignore
            }
            @bridge.call(v_panel.val, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("Preview filled task"),
                @bridge.value(() => {
                  @bridge.call(v_controller.val, "previewTask", [])
                }),
                @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                  @bridge.get(v_state, "taskFileLoading")
                }),
              ]),
            ])
            |> ignore
            ({
              v_task_preview_node.val = @bridge.null_value
              v_task_preview_node.val
            })
            |> ignore
            if @bridge.truth(@bridge.get(v_state, "taskPreview")) {
              ({
                v_task_preview_node.val = @bridge.invoke(v_el.val, [
                  @bridge.value("pre"),
                  @bridge.get(v_state, "taskPreview"),
                  @bridge.value("specialist-task-preview"),
                ])
                v_task_preview_node.val
              })
              |> ignore
              @bridge.call(v_panel.val, "append", [v_task_preview_node.val])
              |> ignore
            }
            @bridge.call(v_panel.val, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("Prepare filled task in chat"),
                @bridge.value(() => {
                  @bridge.call(v_controller.val, "prepareTask", []) |> ignore
                  @bridge.missing
                }),
                @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                  @bridge.get(v_state, "taskFileLoading")
                }),
              ]),
            ])
            |> ignore
            let v_csv_area : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("section"),
              @bridge.value(""),
              @bridge.value("specialist-csv-tasks"),
            ])
            @bridge.call(v_csv_area, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("h3"),
                @bridge.value("Use saved creator with spreadsheet rows"),
              ]),
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(
                  "Export a UTF-8 comma-separated CSV with a header and up to 100 task rows, 32 columns and 512 KiB. Map fields explicitly, inspect rows, then prepare one exact brief at a time. Cells stay literal text; formulas are not evaluated.",
                ),
              ]),
            ])
            |> ignore
            let v_saved_creator : @bridge.V = @bridge.call(
              @bridge.get(v_state, "records"),
              "some",
              [
                @bridge.value((v_record : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        v_record,
                      ]),
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.get(v_state, "created"),
                      ]),
                    ),
                  )
                }),
              ],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_saved_creator))) {
              @bridge.call(v_csv_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "Save this creator revision before importing a CSV.",
                  ),
                ]),
              ])
              |> ignore
            }
            let v_csv_label : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("label"),
              if @bridge.truth(@bridge.get(v_state, "csvLoading")) {
                @bridge.value("Reading local CSV…")
              } else {
                @bridge.value("Import local CSV")
              },
              @bridge.value("specialist-field"),
            ])
            let v_csv_file : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("input"),
            ])
            @bridge.put(v_csv_file, "type", @bridge.value("file")) |> ignore
            @bridge.put(v_csv_file, "name", @bridge.value("task-csv-file"))
            |> ignore
            @bridge.put(v_csv_file, "accept", @bridge.value(".csv,text/csv"))
            |> ignore
            @bridge.put(
              v_csv_file,
              "disabled",
              @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                @bridge.value(!@bridge.truth(v_saved_creator))
              }),
            )
            |> ignore
            @bridge.call(v_csv_file, "addEventListener", [
              @bridge.value("change"),
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
                      () => {
                        @bridge.get(
                          @bridge.get(v_csv_file, "files"),
                          @bridge.text(@bridge.value(0)),
                        )
                      },
                    ),
                  ) {
                  ({
                    @bridge.call(v_controller.val, "importTaskCsv", [
                      @bridge.get(
                        @bridge.get(v_csv_file, "files"),
                        @bridge.text(@bridge.value(0)),
                      ),
                    ])
                    |> ignore
                    @bridge.missing
                  })
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.call(v_csv_label, "append", [v_csv_file]) |> ignore
            @bridge.call(v_csv_area, "append", [v_csv_label]) |> ignore
            let v_jsonl_label : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("label"),
              @bridge.value("Import local JSON Lines task records"),
              @bridge.value("specialist-field"),
            ])
            let v_jsonl_file : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("input"),
            ])
            @bridge.put(v_jsonl_file, "type", @bridge.value("file")) |> ignore
            @bridge.put(v_jsonl_file, "name", @bridge.value("task-jsonl-file"))
            |> ignore
            @bridge.put(
              v_jsonl_file,
              "accept",
              @bridge.value(".jsonl,.ndjson,application/x-ndjson"),
            )
            |> ignore
            @bridge.put(
              v_jsonl_file,
              "disabled",
              @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                @bridge.value(!@bridge.truth(v_saved_creator))
              }),
            )
            |> ignore
            @bridge.call(v_jsonl_file, "addEventListener", [
              @bridge.value("change"),
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
                      () => {
                        @bridge.get(
                          @bridge.get(v_jsonl_file, "files"),
                          @bridge.text(@bridge.value(0)),
                        )
                      },
                    ),
                  ) {
                  ({
                    @bridge.call(v_controller.val, "importTaskJsonl", [
                      @bridge.get(
                        @bridge.get(v_jsonl_file, "files"),
                        @bridge.text(@bridge.value(0)),
                      ),
                    ])
                    |> ignore
                    @bridge.missing
                  })
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.call(v_jsonl_label, "append", [v_jsonl_file]) |> ignore
            @bridge.call(v_csv_area, "append", [v_jsonl_label]) |> ignore
            @bridge.call(v_csv_area, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(
                  "JSONL accepts up to 100 flat objects with the same 1–32 distinct fields and string values only, within 512 KiB. Numbers, booleans, null, arrays, nested objects, duplicate keys and blank lines require an explicit source correction. Field order may vary. Decoded strings become an ordinary editable CSV table; CSV row 2 corresponds to JSONL line 1. Checkpoints retain that table, not the original JSON file.",
                ),
              ]),
            ])
            |> ignore
            @bridge.call(v_csv_area, "append", [
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(
                  "Save a local task checkpoint before reloading to keep original CSV cells, mappings and applied corrections. The file contains task data and the creator definition: review private information before sharing. It excludes task-only files and run results. Restore requires this exact saved creator, then fresh inspection and selection.",
                ),
              ]),
            ])
            |> ignore
            let v_checkpoint_label : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("label"),
              @bridge.value(
                "Restore local task checkpoint (replaces this batch after validation)",
              ),
              @bridge.value("specialist-field"),
            ])
            let v_checkpoint_file : @bridge.V = @bridge.invoke(v_el.val, [
              @bridge.value("input"),
            ])
            @bridge.put(v_checkpoint_file, "type", @bridge.value("file"))
            |> ignore
            @bridge.put(
              v_checkpoint_file,
              "name",
              @bridge.value("task-checkpoint-file"),
            )
            |> ignore
            @bridge.put(
              v_checkpoint_file,
              "accept",
              @bridge.value(".creator-tasks.json,application/json"),
            )
            |> ignore
            @bridge.put(
              v_checkpoint_file,
              "disabled",
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                      @bridge.get(v_state, "loading")
                    }),
                    () => @bridge.value(!@bridge.truth(v_saved_creator)),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.get(v_state, "taskFiles"),
                              "length",
                            ),
                          ),
                        ),
                      ),
                    )
                  },
                ),
                () => @bridge.get(v_state, "taskFileLoading"),
              ),
            )
            |> ignore
            @bridge.call(v_checkpoint_file, "addEventListener", [
              @bridge.value("change"),
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
                      () => {
                        @bridge.get(
                          @bridge.get(v_checkpoint_file, "files"),
                          @bridge.text(@bridge.value(0)),
                        )
                      },
                    ),
                  ) {
                  ({
                    @bridge.call(v_controller.val, "importTaskCheckpoint", [
                      @bridge.get(
                        @bridge.get(v_checkpoint_file, "files"),
                        @bridge.text(@bridge.value(0)),
                      ),
                    ])
                    |> ignore
                    @bridge.missing
                  })
                  |> ignore
                }
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.call(v_checkpoint_label, "append", [v_checkpoint_file])
            |> ignore
            @bridge.call(v_csv_area, "append", [v_checkpoint_label]) |> ignore
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_state, "taskFiles"), "length"),
                  () => @bridge.get(v_state, "taskFileLoading"),
                ),
              ) {
              @bridge.call(v_csv_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "Clear task-only files before restoring, then add the intended files again.",
                  ),
                ]),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.alternative(@bridge.get(v_state, "csv"), () => {
                  @bridge.get(v_state, "csvLoading")
                }),
              ) {
              @bridge.call(v_csv_area, "append", [
                @bridge.invoke(v_button.val, [
                  @bridge.value("Clear CSV tasks"),
                  @bridge.value(() => {
                    @bridge.call(v_controller.val, "clearTaskCsv", [])
                  }),
                  @bridge.get(v_state, "preparing"),
                ]),
              ])
              |> ignore
            }
            v_csv.val = @bridge.get(v_state, "csv")
            if @bridge.truth(v_csv.val) {
              let v_direction : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_editor : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_selected : Ref[@bridge.V] = Ref(@bridge.missing)
              @bridge.call(v_csv_area, "append", [
                @bridge.invoke(v_button.val, [
                  @bridge.value("Save task checkpoint to file"),
                  @bridge.value(() => {
                    @bridge.call(v_controller.val, "exportTaskCheckpoint", [
                      v_download,
                    ])
                  }),
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_csv.val, "editor")),
                            ),
                          ),
                        ),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => @bridge.get(v_state, "csvLoading"),
                    ),
                    () => @bridge.get(v_state, "taskFileLoading"),
                  ),
                ]),
              ])
              |> ignore
              @bridge.call(v_csv_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "" +
                    @bridge.text(
                      @bridge.alternative(@bridge.get(v_csv.val, "name"), () => {
                        @bridge.value("Local CSV")
                      }),
                    ) +
                    " · " +
                    @bridge.text(
                      @bridge.get(@bridge.get(v_csv.val, "rows"), "length"),
                    ) +
                    " task rows · " +
                    @bridge.text(
                      @bridge.get(@bridge.get(v_csv.val, "creator"), "name"),
                    ) +
                    " revision " +
                    @bridge.text(
                      @bridge.get(@bridge.get(v_csv.val, "creator"), "revision"),
                    ) +
                    ". This batch keeps its imported creator and stage snapshots. Reference file contents remain live.",
                  ),
                ]),
              ])
              |> ignore
              let v_saved_source : @bridge.V = @bridge.call(
                @bridge.get(v_state, "records"),
                "find",
                [
                  @bridge.value((v_record : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_record, "id"),
                        @bridge.get(@bridge.get(v_csv.val, "creator"), "id"),
                      ),
                    )
                  }),
                ],
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(v_saved_source)),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            v_saved_source,
                          ]),
                          @bridge.call(@bridge.global("JSON"), "stringify", [
                            @bridge.get(v_csv.val, "creator"),
                          ]),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.call(v_csv_area, "append", [
                  @bridge.invoke(v_el.val, [
                    @bridge.value("p"),
                    @bridge.value(
                      "The saved creator has changed or is no longer available. This batch still uses the imported revision; reopen the saved creator to start a new batch.",
                    ),
                  ]),
                ])
                |> ignore
              }
              for
                item_95160 in @bridge.entries(
                  @bridge.invoke(@bridge.get(bindings, "taskInputKeys"), [
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_csv.val, "creator"),
                        "task_form",
                      ),
                      "template",
                    ),
                  ]),
                ) {
                let v_key : @bridge.V = item_95160
                let v_label : @bridge.V = @bridge.invoke(v_el.val, [
                  @bridge.value("label"),
                  @bridge.value("Map " + @bridge.text(v_key) + " to CSV column"),
                  @bridge.value("specialist-field"),
                ])
                let v_select : @bridge.V = @bridge.invoke(v_el.val, [
                  @bridge.value("select"),
                ])
                @bridge.put(
                  v_select,
                  "name",
                  @bridge.value("csv-map-" + @bridge.text(v_key) + ""),
                )
                |> ignore
                let v_empty : @bridge.V = @bridge.invoke(v_el.val, [
                  @bridge.value("option"),
                  @bridge.value("Choose a column"),
                ])
                @bridge.put(v_empty, "value", @bridge.value("")) |> ignore
                @bridge.call(v_select, "append", [v_empty]) |> ignore
                @bridge.call(@bridge.get(v_csv.val, "headers"), "forEach", [
                  @bridge.value((v_header : @bridge.V, v_index : @bridge.V) => {
                    let v_option : @bridge.V = @bridge.invoke(v_el.val, [
                      @bridge.value("option"),
                      @bridge.value(
                        "" +
                        @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                        " · " +
                        @bridge.text(v_header) +
                        "",
                      ),
                    ])
                    @bridge.put(
                      v_option,
                      "value",
                      @bridge.invoke(@bridge.global("String"), [v_index]),
                    )
                    |> ignore
                    @bridge.call(v_select, "append", [v_option]) |> ignore
                    @bridge.missing
                  }),
                ])
                |> ignore
                @bridge.put(
                  v_select,
                  "value",
                  if @bridge.truth(
                      @bridge.call(@bridge.global("Object"), "hasOwn", [
                        @bridge.get(v_csv.val, "mapping"),
                        v_key,
                      ]),
                    ) {
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.get(
                        @bridge.get(v_csv.val, "mapping"),
                        @bridge.text(v_key),
                      ),
                    ])
                  } else {
                    @bridge.value("")
                  },
                )
                |> ignore
                @bridge.put(
                  v_select,
                  "disabled",
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                        @bridge.get(v_state, "csvLoading")
                      }),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_csv.val, "editor")),
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.get(
                                @bridge.call(@bridge.global("Object"), "keys", [
                                  @bridge.get(v_csv.val, "corrections"),
                                ]),
                                "length",
                              ),
                            ),
                          ),
                        ),
                      )
                    },
                  ),
                )
                |> ignore
                @bridge.call(v_select, "addEventListener", [
                  @bridge.value("change"),
                  @bridge.value(() => {
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_epoch, v_render_epoch.val),
                        ),
                      ) {
                      @bridge.call(v_controller.val, "mapTaskCsv", [
                        v_key,
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_select, "value"),
                                @bridge.value(""),
                              ),
                            ),
                          ) {
                          @bridge.null_value
                        } else {
                          @bridge.invoke(@bridge.global("Number"), [
                            @bridge.get(v_select, "value"),
                          ])
                        },
                      ])
                      |> ignore
                    }
                    @bridge.missing
                  }),
                ])
                |> ignore
                @bridge.call(v_label, "append", [v_select]) |> ignore
                @bridge.call(v_csv_area, "append", [v_label]) |> ignore
              }
              if @bridge.truth(
                  @bridge.get(
                    @bridge.call(@bridge.global("Object"), "keys", [
                      @bridge.get(v_csv.val, "corrections"),
                    ]),
                    "length",
                  ),
                ) {
                @bridge.call(v_csv_area, "append", [
                  @bridge.invoke(v_el.val, [
                    @bridge.value("p"),
                    @bridge.value(
                      "Row corrections are attached to this mapping. Reset corrections before changing columns.",
                    ),
                  ]),
                  @bridge.invoke(v_button.val, [
                    @bridge.value("Reset all row corrections"),
                    @bridge.value(() => {
                      @bridge.call(
                        v_controller.val,
                        "resetTaskCsvCorrections",
                        [],
                      )
                    }),
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.value(
                                !@bridge.truth(@bridge.get(v_csv.val, "editor")),
                              ),
                            ),
                          ),
                          () => @bridge.get(v_state, "preparing"),
                        ),
                        () => @bridge.get(v_state, "csvLoading"),
                      ),
                      () => @bridge.get(v_state, "taskFileLoading"),
                    ),
                  ]),
                ])
                |> ignore
              }
              @bridge.call(v_csv_area, "append", [
                @bridge.invoke(v_button.val, [
                  @bridge.value("Inspect CSV tasks"),
                  @bridge.value(() => {
                    @bridge.call(v_controller.val, "inspectTaskCsv", [])
                  }),
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_csv.val, "editor")),
                            ),
                          ),
                        ),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => @bridge.get(v_state, "csvLoading"),
                    ),
                    () => @bridge.get(v_state, "taskFileLoading"),
                  ),
                ]),
              ])
              |> ignore
              let v_exploration : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "exploreTaskRows"),
                [v_csv.val],
              )
              let v_view : @bridge.V = @bridge.get(v_exploration, "options")
              let v_exploration_busy : @bridge.V = @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_csv.val, "editor")),
                          ),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.get(v_csv.val, "resultEditor"),
                              ),
                            ),
                          ),
                        )
                      },
                    ),
                    () => @bridge.get(v_state, "preparing"),
                  ),
                  () => @bridge.get(v_state, "csvLoading"),
                ),
                () => @bridge.get(v_state, "taskFileLoading"),
              )
              let v_exploration_area : @bridge.V = @bridge.invoke(v_el.val, [
                @bridge.value("section"),
                @bridge.value(""),
                @bridge.value("specialist-task-exploration"),
              ])
              @bridge.call(v_exploration_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("h4"),
                  @bridge.value("Explore task rows"),
                ]),
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "Search the current mapped input values as literal, case-insensitive text. Apply search, status and ordering together. This changes only the view. Unmapped cells, creator instructions, attached files and responses are not searched.",
                  ),
                ]),
              ])
              |> ignore
              let v_search_label : @bridge.V = @bridge.invoke(v_el.val, [
                @bridge.value("label"),
                @bridge.value("Literal task input search"),
                @bridge.value("specialist-field"),
              ])
              let v_search : @bridge.V = @bridge.invoke(v_el.val, [
                @bridge.value("input"),
              ])
              @bridge.put(
                v_search,
                "name",
                @bridge.value("task-exploration-query"),
              )
              |> ignore
              @bridge.put(v_search, "type", @bridge.value("search")) |> ignore
              @bridge.put(v_search, "value", @bridge.get(v_view, "query"))
              |> ignore
              @bridge.put(v_search, "maxLength", @bridge.value(200)) |> ignore
              @bridge.put(v_search, "disabled", v_exploration_busy) |> ignore
              @bridge.call(v_search_label, "append", [v_search]) |> ignore
              @bridge.call(v_exploration_area, "append", [v_search_label])
              |> ignore
              let v_exploration_select : @bridge.V = @bridge.value((
                v_label_text : @bridge.V,
                v_name : @bridge.V,
                v_choices : @bridge.V,
                v_value : @bridge.V,
              ) => {
                let v_label : @bridge.V = @bridge.invoke(v_el.val, [
                  @bridge.value("label"),
                  v_label_text,
                  @bridge.value("specialist-field"),
                ])
                let v_select : @bridge.V = @bridge.invoke(v_el.val, [
                  @bridge.value("select"),
                ])
                @bridge.put(v_select, "name", v_name) |> ignore
                @bridge.put(v_select, "disabled", v_exploration_busy) |> ignore
                for item_97762 in @bridge.entries(v_choices) {
                  let group_97773 : @bridge.V = item_97762
                  let v_key : @bridge.V = @bridge.get(group_97773, "0")
                  let v_title : @bridge.V = @bridge.get(group_97773, "1")
                  let v_option : @bridge.V = @bridge.invoke(v_el.val, [
                    @bridge.value("option"),
                    v_title,
                  ])
                  @bridge.put(v_option, "value", v_key) |> ignore
                  @bridge.call(v_select, "append", [v_option]) |> ignore
                }
                @bridge.put(v_select, "value", v_value) |> ignore
                @bridge.call(v_label, "append", [v_select]) |> ignore
                @bridge.call(v_exploration_area, "append", [v_label]) |> ignore
                return v_select
              })
              let v_input_choices : @bridge.V = @bridge.call(
                @bridge.invoke(@bridge.get(bindings, "taskInputKeys"), [
                  @bridge.get(
                    @bridge.get(@bridge.get(v_csv.val, "creator"), "task_form"),
                    "template",
                  ),
                ]),
                "map",
                [
                  @bridge.value((v_key : @bridge.V) => {
                    @bridge.list([v_key, v_key])
                  }),
                ],
              )
              let v_search_field : @bridge.V = @bridge.invoke(
                v_exploration_select,
                [
                  @bridge.value("Search input"),
                  @bridge.value("task-exploration-field"),
                  @bridge.list(
                    @bridge.spread([
                      @bridge.list([
                        @bridge.list([
                          @bridge.value(""),
                          @bridge.value("All mapped inputs"),
                        ]),
                      ]),
                      @bridge.call(@bridge.global("Array"), "from", [
                        v_input_choices,
                      ]),
                    ]),
                  ),
                  @bridge.get(v_view, "field"),
                ],
              )
              let v_filter : @bridge.V = @bridge.invoke(v_exploration_select, [
                @bridge.value("Task status"),
                @bridge.value("task-exploration-status"),
                @bridge.get(bindings, "taskExplorationStatuses"),
                @bridge.get(v_view, "status"),
              ])
              let v_order : @bridge.V = @bridge.invoke(v_exploration_select, [
                @bridge.value("Order task rows by"),
                @bridge.value("task-exploration-sort"),
                @bridge.list(
                  @bridge.spread([
                    @bridge.list([
                      @bridge.list([
                        @bridge.value(""),
                        @bridge.value("Source row number"),
                      ]),
                    ]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      v_input_choices,
                    ]),
                  ]),
                ),
                @bridge.get(v_view, "sort"),
              ])
              v_direction.val = @bridge.invoke(v_exploration_select, [
                @bridge.value("Order direction"),
                @bridge.value("task-exploration-direction"),
                @bridge.list([
                  @bridge.list([
                    @bridge.value("asc"),
                    @bridge.value("Ascending"),
                  ]),
                  @bridge.list([
                    @bridge.value("desc"),
                    @bridge.value("Descending"),
                  ]),
                ]),
                @bridge.get(v_view, "direction"),
              ])
              let v_apply_exploration : @bridge.V = @bridge.value(() => {
                @bridge.call(v_controller.val, "exploreTaskCsv", [
                  @bridge.object([
                    ("query", @bridge.get(v_search, "value")),
                    ("field", @bridge.get(v_search_field, "value")),
                    ("status", @bridge.get(v_filter, "value")),
                    ("sort", @bridge.get(v_order, "value")),
                    ("direction", @bridge.get(v_direction.val, "value")),
                  ]),
                ])
              })
              @bridge.call(v_search, "addEventListener", [
                @bridge.value("keydown"),
                @bridge.value((v_event : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(v_epoch, v_render_epoch.val),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_event, "key"),
                                @bridge.value("Enter"),
                              ),
                            )
                          },
                        ),
                        () => @bridge.value(!@bridge.truth(v_exploration_busy)),
                      ),
                    ) {
                    @bridge.call(v_event, "preventDefault", []) |> ignore
                    @bridge.invoke(v_apply_exploration, []) |> ignore
                  }
                  @bridge.missing
                }),
              ])
              |> ignore
              @bridge.call(v_exploration_area, "append", [
                @bridge.invoke(v_button.val, [
                  @bridge.value("Apply task exploration"),
                  v_apply_exploration,
                  v_exploration_busy,
                ]),
                @bridge.invoke(v_button.val, [
                  @bridge.value("Reset task exploration"),
                  @bridge.value(() => {
                    @bridge.call(v_controller.val, "exploreTaskCsv", [
                      @bridge.get(bindings, "defaultTaskExploration"),
                    ])
                  }),
                  v_exploration_busy,
                ]),
              ])
              |> ignore
              if @bridge.truth(@bridge.get(v_exploration, "inspected")) {
                @bridge.call(v_exploration_area, "append", [
                  @bridge.invoke(v_el.val, [
                    @bridge.value("p"),
                    @bridge.value(
                      "Showing " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_exploration, "entries"),
                          "length",
                        ),
                      ) +
                      " of " +
                      @bridge.text(@bridge.get(v_exploration, "total")) +
                      " tasks · " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_exploration, "counts"),
                          "ready",
                        ),
                      ) +
                      " ready · " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_exploration, "counts"),
                          @bridge.text(@bridge.value("needs-correction")),
                        ),
                      ) +
                      " need correction · " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_exploration, "counts"),
                          "corrected",
                        ),
                      ) +
                      " corrected · " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_exploration, "counts"),
                          "observed",
                        ),
                      ) +
                      " with matching observations · " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_exploration, "counts"),
                          "unobserved",
                        ),
                      ) +
                      " ready without matching observations · " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_exploration, "counts"),
                          "historical",
                        ),
                      ) +
                      " with only historical observations. Counts describe the whole inspected batch.",
                    ),
                  ]),
                ])
                |> ignore
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.get(v_exploration, "entries"),
                          "length",
                        ),
                      ),
                    ),
                  ) {
                  @bridge.call(v_exploration_area, "append", [
                    @bridge.invoke(v_el.val, [
                      @bridge.value("p"),
                      @bridge.value(
                        "No tasks match this exploration. Change the search/status or reset the view; no rows were removed.",
                      ),
                    ]),
                  ])
                  |> ignore
                }
              } else {
                @bridge.call(v_exploration_area, "append", [
                  @bridge.invoke(v_el.val, [
                    @bridge.value("p"),
                    @bridge.value(
                      "Inspect CSV tasks to populate this view. Earlier observation match status is not inferred from an uninspected batch.",
                    ),
                  ]),
                ])
                |> ignore
              }
              @bridge.call(v_exploration_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "Observations are operator-entered responses, never verified completion. Field order is lexical, case-insensitive and independent of browser locale; numbers are text. Equal values keep source order. Applied exploration stays through Close in this page only; checkpoints and result exports always include their full original scope.",
                  ),
                ]),
              ])
              |> ignore
              @bridge.call(v_csv_area, "append", [v_exploration_area]) |> ignore
              @bridge.call(@bridge.get(v_exploration, "entries"), "forEach", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_100586 : @bridge.V = arg_0
                  let v_row : @bridge.V = @bridge.get(group_100586, "row")
                  let v_index : @bridge.V = @bridge.get(group_100586, "index")
                  let v_matching : @bridge.V = @bridge.get(
                    group_100586, "matching",
                  )
                  let v_historical : @bridge.V = @bridge.get(
                    group_100586, "historical",
                  )
                  let v_details : @bridge.V = @bridge.invoke(v_el.val, [
                    @bridge.value("details"),
                  ])
                  let v_summary : @bridge.V = @bridge.invoke(v_el.val, [
                    @bridge.value("summary"),
                    @bridge.value(
                      "CSV row " +
                      @bridge.text(@bridge.get(v_row, "number")) +
                      " · " +
                      @bridge.text(
                        if @bridge.truth(
                            @bridge.get(@bridge.get(v_row, "errors"), "length"),
                          ) {
                          @bridge.value("Needs correction")
                        } else if @bridge.truth(
                            @bridge.get(
                              @bridge.get(v_row, "corrected"),
                              "length",
                            ),
                          ) {
                          @bridge.value("Corrected task ready to select")
                        } else {
                          @bridge.value("Ready to select")
                        },
                      ) +
                      "",
                    ),
                  ])
                  @bridge.call(v_details, "append", [v_summary]) |> ignore
                  @bridge.call(v_details, "append", [
                    @bridge.invoke(v_el.val, [
                      @bridge.value("p"),
                      @bridge.value(
                        "" +
                        @bridge.text(v_matching) +
                        " matching observation(s) · " +
                        @bridge.text(v_historical) +
                        " historical observation(s).",
                      ),
                    ]),
                  ])
                  |> ignore
                  if @bridge.truth(
                      @bridge.get(@bridge.get(v_row, "errors"), "length"),
                    ) {
                    @bridge.call(@bridge.get(v_row, "errors"), "forEach", [
                      @bridge.value((v_error : @bridge.V) => {
                        @bridge.call(v_details, "append", [
                          @bridge.invoke(v_el.val, [@bridge.value("p"), v_error]),
                        ])
                      }),
                    ])
                    |> ignore
                  } else {
                    @bridge.call(v_details, "append", [
                      @bridge.invoke(v_el.val, [
                        @bridge.value("pre"),
                        @bridge.get(v_row, "task"),
                      ]),
                    ])
                    |> ignore
                  }
                  for
                    item_101157 in @bridge.entries(
                      @bridge.get(v_row, "corrected"),
                    ) {
                    let v_key : @bridge.V = item_101157
                    @bridge.call(v_details, "append", [
                      @bridge.invoke(v_el.val, [
                        @bridge.value("p"),
                        @bridge.value(
                          "Corrected " +
                          @bridge.text(v_key) +
                          " · imported value:",
                        ),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("pre"),
                        @bridge.invoke(v_text.val, [
                          @bridge.get(
                            @bridge.get(v_row, "originalValues"),
                            @bridge.text(v_key),
                          ),
                        ]),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("p"),
                        @bridge.value("Task value:"),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("pre"),
                        @bridge.get(
                          @bridge.get(v_row, "values"),
                          @bridge.text(v_key),
                        ),
                      ]),
                    ])
                    |> ignore
                  }
                  let v_row_busy : @bridge.V = @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_csv.val, "editor")),
                            ),
                          ),
                        ),
                        () => @bridge.get(v_state, "preparing"),
                      ),
                      () => @bridge.get(v_state, "csvLoading"),
                    ),
                    () => @bridge.get(v_state, "taskFileLoading"),
                  )
                  @bridge.call(v_csv_area, "append", [
                    v_details,
                    @bridge.invoke(v_button.val, [
                      @bridge.value(
                        "Select CSV row " +
                        @bridge.text(@bridge.get(v_row, "number")) +
                        "",
                      ),
                      @bridge.value(() => {
                        @bridge.call(v_controller.val, "selectTaskCsvRow", [
                          v_index,
                        ])
                      }),
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.get(
                                  @bridge.get(v_row, "errors"),
                                  "length",
                                ),
                              ),
                            ),
                          ),
                        ),
                        () => v_row_busy,
                      ),
                    ]),
                    @bridge.invoke(v_button.val, [
                      @bridge.value(
                        "Edit task inputs for CSV row " +
                        @bridge.text(@bridge.get(v_row, "number")) +
                        "",
                      ),
                      @bridge.value(() => {
                        @bridge.call(v_controller.val, "beginTaskCsvRowEdit", [
                          v_index,
                        ])
                      }),
                      @bridge.alternative(v_row_busy, () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(
                                  @bridge.get(v_csv.val, "rows"),
                                  @bridge.text(v_index),
                                ),
                                "cells",
                              ),
                              "length",
                            ),
                            @bridge.get(
                              @bridge.get(v_csv.val, "headers"),
                              "length",
                            ),
                          ),
                        )
                      }),
                    ]),
                  ])
                  |> ignore
                  if @bridge.truth(
                      @bridge.get(@bridge.get(v_row, "corrected"), "length"),
                    ) {
                    @bridge.call(v_csv_area, "append", [
                      @bridge.invoke(v_button.val, [
                        @bridge.value(
                          "Reset CSV row " +
                          @bridge.text(@bridge.get(v_row, "number")) +
                          " corrections",
                        ),
                        @bridge.value(() => {
                          @bridge.call(v_controller.val, "resetTaskCsvRow", [
                            v_index,
                          ])
                        }),
                        v_row_busy,
                      ]),
                    ])
                    |> ignore
                  }
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(v_csv.val, "rows"),
                                @bridge.text(v_index),
                              ),
                              "cells",
                            ),
                            "length",
                          ),
                          @bridge.get(
                            @bridge.get(v_csv.val, "headers"),
                            "length",
                          ),
                        ),
                      ),
                    ) {
                    @bridge.call(v_csv_area, "append", [
                      @bridge.invoke(v_el.val, [
                        @bridge.value("p"),
                        @bridge.value(
                          "CSV row " +
                          @bridge.text(@bridge.get(v_row, "number")) +
                          " has a structural cell-count error. Correct the file and reimport; task input editing cannot discard extra cells or guess missing columns.",
                        ),
                      ]),
                    ])
                    |> ignore
                  }
                  @bridge.missing
                }),
              ])
              |> ignore
              v_editor.val = @bridge.get(v_csv.val, "editor")
              if @bridge.truth(v_editor.val) {
                let v_original : @bridge.V = @bridge.get(
                  @bridge.get(v_csv.val, "rows"),
                  @bridge.text(@bridge.get(v_editor.val, "index")),
                )
                @bridge.call(v_csv_area, "append", [
                  @bridge.invoke(v_el.val, [
                    @bridge.value("h4"),
                    @bridge.value(
                      "Edit task inputs for CSV row " +
                      @bridge.text(@bridge.get(v_original, "number")) +
                      "",
                    ),
                  ]),
                  @bridge.invoke(v_el.val, [
                    @bridge.value("p"),
                    @bridge.value(
                      "These corrections apply only to this imported task. Blank or oversized inputs must be fixed before applying. The CSV file, saved creator, other rows and manual task form are unchanged.",
                    ),
                  ]),
                ])
                |> ignore
                for
                  item_102610 in @bridge.entries(
                    @bridge.invoke(@bridge.get(bindings, "taskInputKeys"), [
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_csv.val, "creator"),
                          "task_form",
                        ),
                        "template",
                      ),
                    ]),
                  ) {
                  let v_key : @bridge.V = item_102610
                  @bridge.call(v_csv_area, "append", [
                    @bridge.invoke(v_el.val, [
                      @bridge.value("p"),
                      @bridge.value(
                        "" +
                        @bridge.text(v_key) +
                        " · imported from column " +
                        @bridge.text(
                          @bridge.add(
                            @bridge.get(
                              @bridge.get(v_csv.val, "mapping"),
                              @bridge.text(v_key),
                            ),
                            @bridge.value(1),
                          ),
                        ) +
                        " (" +
                        @bridge.text(
                          @bridge.get(
                            @bridge.get(v_csv.val, "headers"),
                            @bridge.text(
                              @bridge.get(
                                @bridge.get(v_csv.val, "mapping"),
                                @bridge.text(v_key),
                              ),
                            ),
                          ),
                        ) +
                        "):",
                      ),
                    ]),
                    @bridge.invoke(v_el.val, [
                      @bridge.value("pre"),
                      @bridge.invoke(v_text.val, [
                        @bridge.get(
                          @bridge.get(v_original, "cells"),
                          @bridge.text(
                            @bridge.get(
                              @bridge.get(v_csv.val, "mapping"),
                              @bridge.text(v_key),
                            ),
                          ),
                        ),
                      ]),
                    ]),
                  ])
                  |> ignore
                  let v_input : @bridge.V = @bridge.invoke(v_field.val, [
                    @bridge.value(
                      "Corrected " +
                      @bridge.text(
                        @bridge.call(v_key, "replaceAll", [
                          @bridge.value("_"),
                          @bridge.value(" "),
                        ]),
                      ) +
                      "",
                    ),
                    @bridge.value("csv-row-input-" + @bridge.text(v_key) + ""),
                    @bridge.get(
                      @bridge.get(v_editor.val, "values"),
                      @bridge.text(v_key),
                    ),
                    @bridge.value(true),
                    @bridge.value((v_value : @bridge.V) => {
                      if @bridge.truth(
                          @bridge.call(
                            v_controller.val,
                            "editTaskCsvRowInput",
                            [v_key, v_value],
                          ),
                        ) {
                        @bridge.put(
                          v_status.val,
                          "textContent",
                          @bridge.get(
                            @bridge.get(v_controller.val, "state"),
                            "status",
                          ),
                        )
                        |> ignore
                      }
                      @bridge.missing
                    }),
                  ])
                  @bridge.put(
                    @bridge.call(v_input, "querySelector", [
                      @bridge.value("textarea"),
                    ]),
                    "maxLength",
                    @bridge.value(4000),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.call(v_input, "querySelector", [
                      @bridge.value("textarea"),
                    ]),
                    "disabled",
                    @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                      @bridge.get(v_state, "csvLoading")
                    }),
                  )
                  |> ignore
                  @bridge.call(v_csv_area, "append", [v_input]) |> ignore
                }
                @bridge.call(v_csv_area, "append", [
                  @bridge.invoke(v_button.val, [
                    @bridge.value("Apply row corrections"),
                    @bridge.value(() => {
                      @bridge.call(v_controller.val, "applyTaskCsvRowEdit", [])
                    }),
                    @bridge.alternative(
                      @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                        @bridge.get(v_state, "csvLoading")
                      }),
                      () => @bridge.get(v_state, "taskFileLoading"),
                    ),
                  ]),
                  @bridge.invoke(v_button.val, [
                    @bridge.value("Cancel row edit"),
                    @bridge.value(() => {
                      @bridge.call(v_controller.val, "cancelTaskCsvRowEdit", [])
                    }),
                    @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                      @bridge.get(v_state, "csvLoading")
                    }),
                  ]),
                ])
                |> ignore
              }
              v_selected.val = @bridge.get(
                @bridge.get(v_csv.val, "inspected"),
                @bridge.text(@bridge.get(v_csv.val, "selected")),
              )
              if @bridge.truth(v_selected.val) {
                @bridge.call(v_csv_area, "append", [
                  @bridge.invoke(v_el.val, [
                    @bridge.value("h4"),
                    @bridge.value(
                      "Exact brief for CSV row " +
                      @bridge.text(@bridge.get(v_selected.val, "number")) +
                      "",
                    ),
                  ]),
                  @bridge.invoke(v_el.val, [
                    @bridge.value("pre"),
                    @bridge.get(v_selected.val, "brief"),
                    @bridge.value("specialist-csv-preview"),
                  ]),
                  @bridge.invoke(v_button.val, [
                    @bridge.value("Prepare selected CSV task in chat"),
                    @bridge.value(() => {
                      @bridge.call(v_controller.val, "prepareTaskCsvRow", [])
                      |> ignore
                      @bridge.missing
                    }),
                    @bridge.alternative(
                      @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                        @bridge.get(v_state, "csvLoading")
                      }),
                      () => @bridge.get(v_state, "taskFileLoading"),
                    ),
                  ]),
                  @bridge.invoke(v_button.val, [
                    @bridge.value(
                      "Record an observed response for selected task",
                    ),
                    @bridge.value(() => {
                      @bridge.call(v_controller.val, "beginTaskObservation", [
                        @bridge.get(v_csv.val, "selected"),
                      ])
                    }),
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.value(
                                  !@bridge.truth(
                                    @bridge.get(v_csv.val, "resultEditor"),
                                  ),
                                ),
                              ),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.value(
                                    !@bridge.truth(
                                      @bridge.get(v_csv.val, "editor"),
                                    ),
                                  ),
                                ),
                              )
                            },
                          ),
                          () => @bridge.get(v_state, "preparing"),
                        ),
                        () => @bridge.get(v_state, "csvLoading"),
                      ),
                      () => @bridge.get(v_state, "taskFileLoading"),
                    ),
                  ]),
                ])
                |> ignore
              }
              @bridge.call(v_csv_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("h4"),
                  @bridge.value("Collect creator task outputs"),
                ]),
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "Run tasks separately, then select a task and paste the actual response you observed. Each saved observation fixes its exact inputs and complete brief. Later input/file changes mark old observations as historical; they never move to a different task or imply successful completion. Up to 100 observations; multiple responses for one task stay separate.",
                  ),
                ]),
              ])
              |> ignore
              if @bridge.truth(@bridge.get(v_csv.val, "resultEditor")) {
                let v_observation : @bridge.V = @bridge.get(
                  v_csv.val,
                  "resultEditor",
                )
                @bridge.call(v_csv_area, "append", [
                  @bridge.invoke(v_el.val, [
                    @bridge.value("h4"),
                    @bridge.value(
                      "Observed response for CSV row " +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_observation, "binding"),
                          "row_number",
                        ),
                      ) +
                      "",
                    ),
                  ]),
                  @bridge.invoke(v_el.val, [
                    @bridge.value("pre"),
                    @bridge.get(@bridge.get(v_observation, "binding"), "task"),
                  ]),
                ])
                |> ignore
                for
                  item_104874 in @bridge.entries(
                    @bridge.list([
                      @bridge.list([
                        @bridge.value("output"),
                        @bridge.value("Operator-observed response"),
                      ]),
                      @bridge.list([
                        @bridge.value("notes"),
                        @bridge.value("Notes / what to do next"),
                      ]),
                    ]),
                  ) {
                  let group_104885 : @bridge.V = item_104874
                  let v_key : @bridge.V = @bridge.get(group_104885, "0")
                  let v_label : @bridge.V = @bridge.get(group_104885, "1")
                  let v_input : @bridge.V = @bridge.invoke(v_field.val, [
                    v_label,
                    @bridge.value("task-result-" + @bridge.text(v_key) + ""),
                    @bridge.get(v_observation, @bridge.text(v_key)),
                    @bridge.value(true),
                    @bridge.value((v_value : @bridge.V) => {
                      if @bridge.truth(
                          @bridge.call(
                            v_controller.val,
                            "editTaskObservation",
                            [v_key, v_value],
                          ),
                        ) {
                        @bridge.put(
                          v_status.val,
                          "textContent",
                          @bridge.get(
                            @bridge.get(v_controller.val, "state"),
                            "status",
                          ),
                        )
                        |> ignore
                      }
                      @bridge.missing
                    }),
                  ])
                  @bridge.put(
                    @bridge.call(v_input, "querySelector", [
                      @bridge.value("textarea"),
                    ]),
                    "maxLength",
                    @bridge.get(
                      @bridge.get(bindings, "taskResultLimits"),
                      @bridge.text(v_key),
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.call(v_input, "querySelector", [
                      @bridge.value("textarea"),
                    ]),
                    "disabled",
                    @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                      @bridge.get(v_state, "csvLoading")
                    }),
                  )
                  |> ignore
                  @bridge.call(v_csv_area, "append", [v_input]) |> ignore
                }
                @bridge.call(v_csv_area, "append", [
                  @bridge.invoke(v_button.val, [
                    @bridge.value("Save operator observation"),
                    @bridge.value(() => {
                      @bridge.call(v_controller.val, "saveTaskObservation", [])
                    }),
                    @bridge.alternative(
                      @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                        @bridge.get(v_state, "csvLoading")
                      }),
                      () => @bridge.get(v_state, "taskFileLoading"),
                    ),
                  ]),
                  @bridge.invoke(v_button.val, [
                    @bridge.value("Cancel unfinished observation"),
                    @bridge.value(() => {
                      @bridge.call(v_controller.val, "cancelTaskObservation", [])
                    }),
                    @bridge.alternative(@bridge.get(v_state, "preparing"), () => {
                      @bridge.get(v_state, "csvLoading")
                    }),
                  ]),
                ])
                |> ignore
              }
              let v_matches : @bridge.V = @bridge.call(
                v_controller.val,
                "taskObservationStatuses",
                [],
              )
              @bridge.call(
                @bridge.alternative(@bridge.get(v_csv.val, "observations"), () => {
                  @bridge.list([])
                }),
                "forEach",
                [
                  @bridge.value((v_observation : @bridge.V, v_index : @bridge.V) => {
                    let v_details : @bridge.V = @bridge.invoke(v_el.val, [
                      @bridge.value("details"),
                    ])
                    @bridge.call(v_details, "append", [
                      @bridge.invoke(v_el.val, [
                        @bridge.value("summary"),
                        @bridge.value(
                          "Observation " +
                          @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                          " · CSV row " +
                          @bridge.text(@bridge.get(v_observation, "row_number")) +
                          " · " +
                          @bridge.text(
                            if @bridge.truth(
                                @bridge.get(v_matches, @bridge.text(v_index)),
                              ) {
                              @bridge.value("Matches current task inputs")
                            } else {
                              @bridge.value(
                                "Historical: task inputs or brief changed",
                              )
                            },
                          ) +
                          "",
                        ),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("p"),
                        @bridge.value("Exact captured task"),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("pre"),
                        @bridge.get(v_observation, "task"),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("p"),
                        @bridge.value("Captured inputs"),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("pre"),
                        @bridge.call(@bridge.global("JSON"), "stringify", [
                          @bridge.get(v_observation, "inputs"),
                          @bridge.null_value,
                          @bridge.value(2),
                        ]),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("p"),
                        @bridge.value("Operator-entered response"),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("pre"),
                        @bridge.get(v_observation, "output"),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("p"),
                        @bridge.value("Operator notes"),
                      ]),
                      @bridge.invoke(v_el.val, [
                        @bridge.value("pre"),
                        @bridge.get(v_observation, "notes"),
                      ]),
                    ])
                    |> ignore
                    @bridge.call(v_csv_area, "append", [
                      v_details,
                      @bridge.invoke(v_button.val, [
                        @bridge.value(
                          "Improve creator from observation " +
                          @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                          "",
                        ),
                        @bridge.value(() => {
                          @bridge.call(v_controller.val, "improveTaskCreator", [
                            v_index,
                          ])
                        }),
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.value(
                                  !@bridge.truth(
                                    @bridge.value(
                                      !@bridge.truth(
                                        @bridge.get(v_csv.val, "resultEditor"),
                                      ),
                                    ),
                                  ),
                                ),
                                () => {
                                  @bridge.value(
                                    !@bridge.truth(
                                      @bridge.value(
                                        !@bridge.truth(
                                          @bridge.get(v_csv.val, "editor"),
                                        ),
                                      ),
                                    ),
                                  )
                                },
                              ),
                              () => @bridge.get(v_state, "preparing"),
                            ),
                            () => @bridge.get(v_state, "csvLoading"),
                          ),
                          () => @bridge.get(v_state, "taskFileLoading"),
                        ),
                      ]),
                    ])
                    |> ignore
                    @bridge.missing
                  }),
                ],
              )
              |> ignore
              if @bridge.truth(
                  @bridge.get(@bridge.get(v_csv.val, "observations"), "length"),
                ) {
                for
                  item_106681 in @bridge.entries(
                    @bridge.list([
                      @bridge.list([
                        @bridge.value("json"),
                        @bridge.value("Download exact task-results JSON"),
                      ]),
                      @bridge.list([
                        @bridge.value("csv"),
                        @bridge.value(
                          "Download spreadsheet-safe task-results CSV",
                        ),
                      ]),
                      @bridge.list([
                        @bridge.value("markdown"),
                        @bridge.value("Download task-results Markdown"),
                      ]),
                    ]),
                  ) {
                  let group_106692 : @bridge.V = item_106681
                  let v_format : @bridge.V = @bridge.get(group_106692, "0")
                  let v_label : @bridge.V = @bridge.get(group_106692, "1")
                  @bridge.call(v_csv_area, "append", [
                    @bridge.invoke(v_button.val, [
                      v_label,
                      @bridge.value(() => {
                        @bridge.call(v_controller.val, "exportTaskResults", [
                          v_format, v_download,
                        ])
                      }),
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.value(
                                  !@bridge.truth(
                                    @bridge.get(v_csv.val, "resultEditor"),
                                  ),
                                ),
                              ),
                            ),
                            () => @bridge.get(v_state, "preparing"),
                          ),
                          () => @bridge.get(v_state, "csvLoading"),
                        ),
                        () => @bridge.get(v_state, "taskFileLoading"),
                      ),
                    ]),
                  ])
                  |> ignore
                }
              }
              @bridge.call(v_csv_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "Download results before clearing tasks, importing another batch, revising/switching creator or reloading. Task checkpoints exclude these observations. Result JSON is an exact archive, not a resumable checkpoint. Results include captured complete briefs and selected task-file contents, so review private information before sharing. In spreadsheet-safe CSV, text cells are JSON strings: use JSON.parse to recover exact values.",
                  ),
                ]),
              ])
              |> ignore
              @bridge.call(v_csv_area, "append", [
                @bridge.invoke(v_el.val, [
                  @bridge.value("p"),
                  @bridge.value(
                    "CSV data, applied corrections and pending row edits stay in this page session until cleared, reloaded, revised or another creator is selected. Close and return to continue. Editing or resetting a row clears the selected brief; apply, select and review again. Preparation uses the existing unsent-work guards; ordinary Send in chat is required for each task. No batch execution or completion tracking.",
                  ),
                ]),
              ])
              |> ignore
            }
            @bridge.call(v_panel.val, "append", [v_csv_area]) |> ignore
          }
        }
      }
      @bridge.put(v_status.val, "textContent", @bridge.get(v_state, "status"))
      |> ignore
      @bridge.call(v_panel.val, "append", [v_status.val]) |> ignore
      if @bridge.truth(v_focused_name) {
        @bridge.method_if(
          @bridge.call(v_panel.val, "querySelector", [
            @bridge.value("[name=\"" + @bridge.text(v_focused_name) + "\"]"),
          ]),
          "focus",
          [],
        )
        |> ignore
      } else {
        @bridge.method_if(
          @bridge.call(v_panel.val, "querySelector", [@bridge.value("button")]),
          "focus",
          [],
        )
        |> ignore
      }
      @bridge.missing
    })
    v_panel.val = @bridge.missing
    v_overlay.val = @bridge.missing
    v_return_focus.val = @bridge.missing
    v_app.val = @bridge.missing
    v_was_inert.val = @bridge.missing
    v_task_preview_node.val = @bridge.missing
    v_render_epoch.val = @bridge.value(0)
    v_el.val = @bridge.value((
      v_tag : @bridge.V,
      arg_1 : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_value : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
      let v_class_name : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value("")
      })
      let v_node : @bridge.V = @bridge.call(v_doc, "createElement", [v_tag])
      @bridge.put(v_node, "textContent", v_value) |> ignore
      @bridge.put(v_node, "className", v_class_name) |> ignore
      return v_node
    })
    v_button.val = @bridge.value((
      v_label : @bridge.V,
      v_action : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_disabled : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(false)
      })
      let v_epoch : @bridge.V = v_render_epoch.val
      let v_node : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("button"),
        v_label,
        @bridge.value("secondary-button"),
      ])
      @bridge.put(v_node, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_node, "disabled", v_disabled) |> ignore
      @bridge.call(v_node, "addEventListener", [
        @bridge.value("click"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
            ) {
            @bridge.invoke(v_action, [v_event]) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      return v_node
    })
    v_status.val = @bridge.invoke(v_el.val, [
      @bridge.value("p"),
      @bridge.value(""),
      @bridge.value("status-line"),
    ])
    @bridge.call(v_status.val, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    @bridge.call(v_status.val, "setAttribute", [
      @bridge.value("aria-live"),
      @bridge.value("polite"),
    ])
    |> ignore
    v_controller.val = @bridge.invoke(v_create_specialist_controller.val, [
      {
        let object_62563 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_62563, v_options,
        ])
        |> ignore
        @bridge.put(object_62563, "changed", v_render.val) |> ignore
        object_62563
      },
    ])
    v_create_control.val = @bridge.null_value
    v_sync_creation.val = @bridge.value(() => {
      let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
      v_state.val = @bridge.get(v_controller.val, "state")
      if @bridge.truth(v_create_control.val) {
        @bridge.put(
          v_create_control.val,
          "disabled",
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_state.val, "loading"), () => {
                    @bridge.get(v_state.val, "importLoading")
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.invoke(v_safe_text.val, [
                          @bridge.get(@bridge.get(v_state.val, "draft"), "name"),
                          @bridge.value(100),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_safe_text.val, [
                        @bridge.get(
                          @bridge.get(v_state.val, "draft"),
                          "purpose",
                        ),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_safe_text.val, [
                      @bridge.get(@bridge.get(v_state.val, "draft"), "example"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_state.val, "draft"), "book"),
                ),
              )
            },
          ),
        )
        |> ignore
      }
      @bridge.missing
    })
    v_field.val = @bridge.value((
      v_label_text : @bridge.V,
      v_name : @bridge.V,
      v_value : @bridge.V,
      arg_3 : @bridge.V,
      arg_4 : @bridge.V,
    ) => {
      let v_multiline : @bridge.V = @bridge.defaulted(arg_3, () => {
        @bridge.value(false)
      })
      let v_update : @bridge.V = @bridge.defaulted(arg_4, () => {
        @bridge.value((v_value : @bridge.V) => {
          @bridge.call(v_controller.val, "edit", [v_name, v_value])
        })
      })
      let v_epoch : @bridge.V = v_render_epoch.val
      let v_label : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("label"),
        v_label_text,
        @bridge.value("specialist-field"),
      ])
      let v_input : @bridge.V = @bridge.invoke(v_el.val, [
        if @bridge.truth(v_multiline) {
          @bridge.value("textarea")
        } else {
          @bridge.value("input")
        },
      ])
      @bridge.put(v_input, "name", v_name) |> ignore
      @bridge.put(v_input, "value", v_value) |> ignore
      @bridge.put(
        v_input,
        "maxLength",
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_name, @bridge.value("name"))),
          ) {
          @bridge.value(100)
        } else if @bridge.truth(
            @bridge.call(v_name, "startsWith", [@bridge.value("handoff-")]),
          ) {
          @bridge.value(2000)
        } else {
          v_max_text.val
        },
      )
      |> ignore
      @bridge.call(v_input, "addEventListener", [
        @bridge.value("input"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
            ) {
            @bridge.invoke(v_update, [@bridge.get(v_input, "value")]) |> ignore
            @bridge.invoke(v_sync_creation.val, []) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_label, "append", [v_input]) |> ignore
      return v_label
    })
    v_checkbox.val = @bridge.value((
      v_label_text : @bridge.V,
      v_checked : @bridge.V,
      v_action : @bridge.V,
    ) => {
      let v_epoch : @bridge.V = v_render_epoch.val
      let v_label : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("label"),
        @bridge.value(""),
        @bridge.value("specialist-choice"),
      ])
      let v_input : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_input, "type", @bridge.value("checkbox")) |> ignore
      @bridge.put(v_input, "checked", v_checked) |> ignore
      @bridge.call(v_input, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_epoch, v_render_epoch.val)),
            ) {
            @bridge.invoke(v_action, [@bridge.get(v_input, "checked")])
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_label, "append", [
        v_input,
        @bridge.invoke(v_el.val, [@bridge.value("span"), v_label_text]),
      ])
      |> ignore
      return v_label
    })
    return {
      let object_108203 = @bridge.object([])
      @bridge.put(object_108203, "controller", v_controller.val) |> ignore
      @bridge.put(object_108203, "scope", @bridge.get(v_options, "scope"))
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_108203,
        @bridge.value("panel"),
        @bridge.object([
          ("get", @bridge.value(() => { return v_panel.val })),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      object_108203
    }
  })
  let v_specialist_storage_key : @bridge.V = @bridge.value(
    "moondesk.specialist-presets.v1",
  )
  v_specialist_storage_key_for.val = @bridge.value((v_scope : @bridge.V) => {
    @bridge.add(
      @bridge.add(v_specialist_storage_key, @bridge.value(":")),
      @bridge.invoke(@bridge.global("encodeURIComponent"), [v_scope]),
    )
  })
  v_contract.val = @bridge.value("moondesk.specialist-preset.v1")
  v_max_records.val = @bridge.value(64)
  v_max_text.val = @bridge.value(8000)
  v_clone.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
    ])
  })
  v_text.val = @bridge.value((v_value : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(v_value)),
            @bridge.value("string"),
          ),
        ),
      ) {
      v_value
    } else {
      @bridge.value("")
    }
  })
  v_unique.val = @bridge.value((v_values : @bridge.V) => {
    @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.construct(@bridge.global("Set"), [v_values]),
        ]),
      ]),
    )
  })
  v_browser_storage.val = @bridge.value(() => {
    match
      @bridge.attempt(() => {
        return Some(@bridge.get(@bridge.global("globalThis"), "localStorage"))
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    @bridge.missing
  })
  v_safe_path.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(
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
                @bridge.compare(
                  @bridge.get(v_value, "length"),
                  @bridge.value(1024),
                  "<=",
                ),
              )
            },
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^(wiki|raw)\\/"),
                @bridge.value(""),
              ]),
              "test",
              [v_value],
            )
          },
        ),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("[\\\\\\x00-\\x1f\\x7f]"),
                  @bridge.value(""),
                ]),
                "test",
                [v_value],
              ),
            ),
          )
        },
      ),
      () => {
        @bridge.call(
          @bridge.call(v_value, "split", [@bridge.value("/")]),
          "every",
          [
            @bridge.value((v_part : @bridge.V) => {
              @bridge.and_then(
                @bridge.and_then(v_part, () => {
                  @bridge.value(!@bridge.equal(v_part, @bridge.value(".")))
                }),
                () => @bridge.value(!@bridge.equal(v_part, @bridge.value(".."))),
              )
            }),
          ],
        )
      },
    )
  })
  v_safe_text.val = @bridge.value((v_value : @bridge.V, arg_1 : @bridge.V) => {
    let v_max : @bridge.V = @bridge.defaulted(arg_1, () => v_max_text.val)
    @bridge.and_then(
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
              @bridge.compare(
                @bridge.get(@bridge.call(v_value, "trim", []), "length"),
                @bridge.value(0),
                ">",
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.compare(@bridge.get(v_value, "length"), v_max, "<="),
          )
        },
      ),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("[\\x00]"),
                @bridge.value(""),
              ]),
              "test",
              [v_value],
            ),
          ),
        )
      },
    )
  })
  v_mounted.val = @bridge.missing
  @bridge.object([
    ("specialistStorageKey", v_specialist_storage_key),
    ("specialistStorageKeyFor", v_specialist_storage_key_for.val),
    ("specialistBrief", v_specialist_brief.val),
    ("createSpecialistController", v_create_specialist_controller.val),
    ("openSpecialistBuilder", v_open_specialist_builder.val),
    ("receiveSpecialistSignal", v_receive_specialist_signal.val),
    ("mountSpecialistBuilder", v_mount_specialist_builder.val),
  ])
}
