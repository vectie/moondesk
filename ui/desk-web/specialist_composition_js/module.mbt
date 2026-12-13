///|
/// ui/rabbita-desk/specialist-composition.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_composition_contract : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_max_composition_stages : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_unique : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_same_composition_book : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_composition_selections : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_valid_composition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_composition_instructions : Ref[@bridge.V] = Ref(@bridge.missing)
  v_composition_selections.val = @bridge.value((v_composition : @bridge.V) => {
    return @bridge.object([
      (
        "knowledge_paths",
        @bridge.invoke(v_unique.val, [
          @bridge.call(@bridge.get(v_composition, "stages"), "flatMap", [
            @bridge.value((v_stage : @bridge.V) => {
              @bridge.get(@bridge.get(v_stage, "source"), "knowledge_paths")
            }),
          ]),
        ]),
      ),
      (
        "capabilities",
        @bridge.invoke(v_unique.val, [
          @bridge.call(@bridge.get(v_composition, "stages"), "flatMap", [
            @bridge.value((v_stage : @bridge.V) => {
              @bridge.get(@bridge.get(v_stage, "source"), "capabilities")
            }),
          ]),
        ]),
      ),
    ])
  })
  v_valid_composition.val = @bridge.value((
    v_composition : @bridge.V,
    v_preset : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_composition, "contract"),
                  v_composition_contract.val,
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_composition, "stages"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_composition, "stages"), "length"),
                  @bridge.value(2),
                  "<",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_composition, "stages"), "length"),
                v_max_composition_stages.val,
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.value(false)
    }
    let v_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    for item_1370 in @bridge.entries(@bridge.get(v_composition, "stages")) {
      let v_stage : @bridge.V = item_1370
      let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
      v_source.val = @bridge.get(v_stage, "source")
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
                                @bridge.alternative(
                                  @bridge.alternative(
                                    @bridge.alternative(
                                      @bridge.alternative(
                                        @bridge.alternative(
                                          @bridge.alternative(
                                            @bridge.alternative(
                                              @bridge.alternative(
                                                @bridge.value(
                                                  !@bridge.truth(v_source.val),
                                                ),
                                                () => {
                                                  @bridge.value(
                                                    !@bridge.equal(
                                                      @bridge.get(
                                                        v_source.val,
                                                        "contract",
                                                      ),
                                                      @bridge.value(
                                                        "moondesk.specialist-preset.v1",
                                                      ),
                                                    ),
                                                  )
                                                },
                                              ),
                                              () => {
                                                @bridge.value(
                                                  !@bridge.truth(
                                                    @bridge.invoke(v_text.val, [
                                                      @bridge.get(
                                                        v_source.val,
                                                        "id",
                                                      ),
                                                      @bridge.value(128),
                                                    ]),
                                                  ),
                                                )
                                              },
                                            ),
                                            () => {
                                              @bridge.call(v_ids, "has", [
                                                @bridge.get(v_source.val, "id"),
                                              ])
                                            },
                                          ),
                                          () => {
                                            @bridge.value(
                                              @bridge.equal(
                                                @bridge.get(v_source.val, "id"),
                                                @bridge.get(v_preset, "id"),
                                              ),
                                            )
                                          },
                                        ),
                                        () => {
                                          @bridge.value(
                                            !@bridge.truth(
                                              @bridge.call(
                                                @bridge.global("Number"),
                                                "isSafeInteger",
                                                [
                                                  @bridge.get(
                                                    v_source.val,
                                                    "revision",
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
                                              v_source.val,
                                              "revision",
                                            ),
                                            @bridge.value(1),
                                            "<",
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      @bridge.value(
                                        !@bridge.truth(
                                          @bridge.invoke(v_text.val, [
                                            @bridge.get(v_source.val, "name"),
                                            @bridge.value(100),
                                          ]),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    @bridge.value(
                                      !@bridge.truth(
                                        @bridge.invoke(v_text.val, [
                                          @bridge.get(v_source.val, "purpose"),
                                          @bridge.value(8000),
                                        ]),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  @bridge.value(
                                    !@bridge.truth(
                                      @bridge.invoke(v_text.val, [
                                        @bridge.get(v_source.val, "example"),
                                        @bridge.value(8000),
                                      ]),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.truth(
                                    @bridge.invoke(
                                      v_same_composition_book.val,
                                      [
                                        @bridge.get(v_source.val, "book"),
                                        @bridge.get(v_preset, "book"),
                                      ],
                                    ),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.invoke(v_text.val, [
                                    @bridge.get(
                                      @bridge.get(v_source.val, "book"),
                                      "name",
                                    ),
                                    @bridge.value(256),
                                  ]),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.invoke(v_text.val, [
                                  @bridge.get(v_stage, "handoff"),
                                  @bridge.value(2000),
                                ]),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(@bridge.global("Array"), "isArray", [
                                @bridge.get(v_source.val, "knowledge_paths"),
                              ]),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(
                              @bridge.get(v_source.val, "knowledge_paths"),
                              "length",
                            ),
                            @bridge.value(20),
                            ">",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.get(v_source.val, "knowledge_paths"),
                            "every",
                            [v_path.val],
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Array"), "isArray", [
                          @bridge.get(v_source.val, "capabilities"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.get(v_source.val, "capabilities"),
                        "length",
                      ),
                      @bridge.value(16),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(v_source.val, "capabilities"),
                      "every",
                      [
                        @bridge.value((v_value : @bridge.V) => {
                          @bridge.invoke(v_text.val, [
                            v_value,
                            @bridge.value(128),
                          ])
                        }),
                      ],
                    ),
                  ),
                )
              },
            ),
            () => {
              @bridge.call(@bridge.global("Object"), "hasOwn", [
                v_source.val,
                @bridge.value("composition"),
              ])
            },
          ),
        ) {
        return @bridge.value(false)
      }
      @bridge.call(v_ids, "add", [@bridge.get(v_source.val, "id")]) |> ignore
    }
    let v_selections : @bridge.V = @bridge.invoke(
      v_composition_selections.val,
      [v_composition],
    )
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_selections, "knowledge_paths"),
                "length",
              ),
              @bridge.value(20),
              "<=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_selections, "capabilities"), "length"),
                @bridge.value(16),
                "<=",
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_selections, "knowledge_paths"),
              ]),
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_preset, "knowledge_paths"),
              ]),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.get(v_selections, "capabilities"),
            ]),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.get(v_preset, "capabilities"),
            ]),
          ),
        )
      },
    )
  })
  v_composition_instructions.val = @bridge.value((v_composition : @bridge.V) => {
    return @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.list([@bridge.value("Ordered specialist stages")]),
          @bridge.list([
            @bridge.value(
              "Apply each stage to the representative task above, in this order, within this one conversation. Source examples describe each specialist; do not substitute those examples for the current task. Use each stage output as the next stage input. If evidence is missing or conflicting, preserve the uncertainty in the handoff. Finish with the final stage output.",
            ),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.get(v_composition, "stages"), "map", [
              @bridge.value((v_stage : @bridge.V, v_index : @bridge.V) => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value(
                      "Stage " +
                      @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                      ": " +
                      @bridge.text(
                        @bridge.get(@bridge.get(v_stage, "source"), "name"),
                      ) +
                      "",
                    ),
                    @bridge.value(
                      "Source specialist: " +
                      @bridge.text(
                        @bridge.get(@bridge.get(v_stage, "source"), "id"),
                      ) +
                      " · revision " +
                      @bridge.text(
                        @bridge.get(@bridge.get(v_stage, "source"), "revision"),
                      ) +
                      " (saved brief snapshot)",
                    ),
                    @bridge.value(
                      "Stage purpose:\n" +
                      @bridge.text(
                        @bridge.get(@bridge.get(v_stage, "source"), "purpose"),
                      ) +
                      "",
                    ),
                    @bridge.value(
                      "Source representative example (context only):\n" +
                      @bridge.text(
                        @bridge.get(@bridge.get(v_stage, "source"), "example"),
                      ) +
                      "",
                    ),
                    @bridge.value(
                      "Stage preferred capabilities: " +
                      @bridge.text(
                        @bridge.alternative(
                          @bridge.call(
                            @bridge.get(
                              @bridge.get(v_stage, "source"),
                              "capabilities",
                            ),
                            "join",
                            [@bridge.value(", ")],
                          ),
                          () => @bridge.value("Ordinary Book chat"),
                        ),
                      ) +
                      "",
                    ),
                    @bridge.value(
                      "Stage knowledge references:\n" +
                      @bridge.text(
                        @bridge.alternative(
                          @bridge.call(
                            @bridge.call(
                              @bridge.get(
                                @bridge.get(v_stage, "source"),
                                "knowledge_paths",
                              ),
                              "map",
                              [
                                @bridge.value((v_value : @bridge.V) => {
                                  @bridge.add(@bridge.value("@"), v_value)
                                }),
                              ],
                            ),
                            "join",
                            [@bridge.value("\n")],
                          ),
                          () => @bridge.value("(None selected)"),
                        ),
                      ) +
                      "",
                    ),
                    @bridge.value(
                      "Required output / handoff:\n" +
                      @bridge.text(@bridge.get(v_stage, "handoff")) +
                      "",
                    ),
                  ]),
                  "join",
                  [@bridge.value("\n\n")],
                )
              }),
            ]),
          ]),
          @bridge.list([
            @bridge.value(
              "These stages are one composed task brief for the configured assistant. They do not create separate agents, parallel runs, scheduling, or additional authority.",
            ),
          ]),
        ]),
      ),
      "join",
      [@bridge.value("\n\n")],
    )
  })
  v_composition_contract.val = @bridge.value(
    "moondesk.specialist-composition.v1",
  )
  v_max_composition_stages.val = @bridge.value(4)
  v_text.val = @bridge.value((v_value : @bridge.V, v_max : @bridge.V) => {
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
            @bridge.call(v_value, "includes", [@bridge.value("\u{0000}")]),
          ),
        )
      },
    )
  })
  v_path.val = @bridge.value((v_value : @bridge.V) => {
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
  v_unique.val = @bridge.value((v_values : @bridge.V) => {
    @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.construct(@bridge.global("Set"), [v_values]),
        ]),
      ]),
    )
  })
  v_same_composition_book.val = @bridge.value((
    v_left : @bridge.V,
    v_right : @bridge.V,
  ) => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(!@bridge.truth(@bridge.value(!@bridge.truth(v_left)))),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.value(!@bridge.truth(v_right))),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_left, "workspace_id"),
                @bridge.get(v_right, "workspace_id"),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_left, "book_id"),
              @bridge.get(v_right, "book_id"),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_left, "version"),
            @bridge.get(v_right, "version"),
          ),
        )
      },
    )
  })
  @bridge.object([
    ("compositionContract", v_composition_contract.val),
    ("maxCompositionStages", v_max_composition_stages.val),
    ("sameCompositionBook", v_same_composition_book.val),
    ("compositionSelections", v_composition_selections.val),
    ("validComposition", v_valid_composition.val),
    ("compositionInstructions", v_composition_instructions.val),
  ])
}
