///|
/// ui/rabbita-desk/specialist-portable.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_portable_contract : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_portable_byte_limit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source_contract : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clone : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_record_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lineage_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_valid_import_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_strict_record : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_definition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_export_creator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_creator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_matching_creator_books : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bind_imported_creator : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_download_creator : Ref[@bridge.V] = Ref(@bridge.missing)
  v_valid_import_source.val = @bridge.value((v_value : @bridge.V) => {
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.invoke(v_keys.val, [v_value, v_lineage_keys.val]),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_value, "contract"),
                    v_source_contract.val,
                  ),
                )
              },
            ),
            () => {
              @bridge.invoke(v_text.val, [
                @bridge.get(v_value, "source_id"),
                @bridge.value(128),
              ])
            },
          ),
          () => {
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(v_value, "source_revision"),
            ])
          },
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_value, "source_revision"),
              @bridge.value(1),
              ">=",
            ),
          )
        },
      ),
      () => {
        @bridge.invoke(v_text.val, [
          @bridge.get(v_value, "source_name"),
          @bridge.value(100),
        ])
      },
    )
  })
  v_strict_record.val = @bridge.value((
    v_record : @bridge.V,
    v_valid_preset : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_stage : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_keys.val, [v_record, v_record_keys.val]),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.invoke(v_valid_preset, [v_record])),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_keys.val, [
                        @bridge.get(v_record, "book"),
                        @bridge.list([
                          @bridge.value("workspace_id"),
                          @bridge.value("book_id"),
                          @bridge.value("version"),
                          @bridge.value("name"),
                        ]),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.and_then(@bridge.get(v_record, "task_form"), () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_keys.val, [
                        @bridge.get(v_record, "task_form"),
                        @bridge.list([
                          @bridge.value("contract"),
                          @bridge.value("template"),
                        ]),
                      ]),
                    ),
                  )
                })
              },
            ),
            () => {
              @bridge.and_then(@bridge.get(v_record, "variant"), () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_keys.val, [
                      @bridge.get(v_record, "variant"),
                      v_lineage_keys.val,
                    ]),
                  ),
                )
              })
            },
          ),
          () => {
            @bridge.and_then(@bridge.get(v_record, "imported_from"), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_valid_import_source.val, [
                    @bridge.get(v_record, "imported_from"),
                  ]),
                ),
              )
            })
          },
        ),
      ) {
      return @bridge.value(false)
    }
    if @bridge.truth(@bridge.get(v_record, "composition")) {
      if @bridge.truth(
          @bridge.alternative(v_stage, () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_keys.val, [
                  @bridge.get(v_record, "composition"),
                  @bridge.list([
                    @bridge.value("contract"),
                    @bridge.value("stages"),
                  ]),
                ]),
              ),
            )
          }),
        ) {
        return @bridge.value(false)
      }
      for
        item_1719 in @bridge.entries(
          @bridge.get(@bridge.get(v_record, "composition"), "stages"),
        ) {
        let v_item : @bridge.V = item_1719
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_keys.val, [
                    v_item,
                    @bridge.list([
                      @bridge.value("source"),
                      @bridge.value("handoff"),
                    ]),
                  ]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_strict_record.val, [
                      @bridge.get(v_item, "source"),
                      v_valid_preset,
                      @bridge.value(true),
                    ]),
                  ),
                )
              },
            ),
          ) {
          return @bridge.value(false)
        }
      }
    }
    return @bridge.value(true)
  })
  // state. Even extra fields in legacy storage cannot leave through this path.
  v_definition.val = @bridge.value((v_record : @bridge.V) => {
    let v_result : @bridge.V = @bridge.call(
      @bridge.global("Object"),
      "fromEntries",
      [
        @bridge.call(
          @bridge.list([
            @bridge.value("contract"),
            @bridge.value("id"),
            @bridge.value("revision"),
            @bridge.value("name"),
            @bridge.value("purpose"),
            @bridge.value("example"),
            @bridge.value("capabilities"),
            @bridge.value("knowledge_paths"),
          ]),
          "map",
          [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.list([
                v_key,
                @bridge.invoke(v_clone.val, [
                  @bridge.get(v_record, @bridge.text(v_key)),
                ]),
              ])
            }),
          ],
        ),
      ],
    )
    @bridge.put(
      v_result,
      "book",
      @bridge.call(@bridge.global("Object"), "fromEntries", [
        @bridge.call(
          @bridge.list([
            @bridge.value("workspace_id"),
            @bridge.value("book_id"),
            @bridge.value("version"),
            @bridge.value("name"),
          ]),
          "map",
          [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.list([
                v_key,
                @bridge.get(@bridge.get(v_record, "book"), @bridge.text(v_key)),
              ])
            }),
          ],
        ),
      ]),
    )
    |> ignore
    if @bridge.truth(@bridge.get(v_record, "task_form")) {
      @bridge.put(
        v_result,
        "task_form",
        @bridge.object([
          (
            "contract",
            @bridge.get(@bridge.get(v_record, "task_form"), "contract"),
          ),
          (
            "template",
            @bridge.get(@bridge.get(v_record, "task_form"), "template"),
          ),
        ]),
      )
      |> ignore
    }
    for
      item_2501 in @bridge.entries(
        @bridge.list([@bridge.value("variant"), @bridge.value("imported_from")]),
      ) {
      let v_key : @bridge.V = item_2501
      if @bridge.truth(@bridge.get(v_record, @bridge.text(v_key))) {
        @bridge.put(
          v_result,
          @bridge.text(v_key),
          @bridge.call(@bridge.global("Object"), "fromEntries", [
            @bridge.call(v_lineage_keys.val, "map", [
              @bridge.value((v_field : @bridge.V) => {
                @bridge.list([
                  v_field,
                  @bridge.get(
                    @bridge.get(v_record, @bridge.text(v_key)),
                    @bridge.text(v_field),
                  ),
                ])
              }),
            ]),
          ]),
        )
        |> ignore
      }
    }
    if @bridge.truth(@bridge.get(v_record, "composition")) {
      @bridge.put(
        v_result,
        "composition",
        @bridge.object([
          (
            "contract",
            @bridge.get(@bridge.get(v_record, "composition"), "contract"),
          ),
          (
            "stages",
            @bridge.call(
              @bridge.get(@bridge.get(v_record, "composition"), "stages"),
              "map",
              [
                @bridge.value((v_stage : @bridge.V) => {
                  @bridge.object([
                    (
                      "source",
                      @bridge.invoke(v_definition.val, [
                        @bridge.get(v_stage, "source"),
                      ]),
                    ),
                    ("handoff", @bridge.get(v_stage, "handoff")),
                  ])
                }),
              ],
            ),
          ),
        ]),
      )
      |> ignore
    }
    return v_result
  })
  v_export_creator.val = @bridge.value((
    v_record : @bridge.V,
    v_valid_preset : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.invoke(v_valid_preset, [v_record])),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose a valid saved creator revision to export."),
        ]),
      )
    }
    let v_creator : @bridge.V = @bridge.invoke(v_definition.val, [v_record])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.invoke(v_strict_record.val, [v_creator, v_valid_preset]),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "The saved creator contains an invalid source snapshot. Revise it before exporting.",
          ),
        ]),
      )
    }
    let v_content : @bridge.V = @bridge.add(
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("contract", v_portable_contract.val),
          ("creator", v_creator),
        ]),
        @bridge.null_value,
        @bridge.value(2),
      ]),
      @bridge.value("\n"),
    )
    if @bridge.truth(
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
            v_portable_byte_limit.val,
            ">",
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("This definition exceeds the portable 256 KiB limit."),
        ]),
      )
    }
    let v_stem : @bridge.V = @bridge.alternative(
      @bridge.call(
        @bridge.call(
          @bridge.call(@bridge.get(v_record, "name"), "replace", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("[^a-zA-Z0-9_-]+"),
              @bridge.value("g"),
            ]),
            @bridge.value("-"),
          ]),
          "replace",
          [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^-+|-+$"),
              @bridge.value("g"),
            ]),
            @bridge.value(""),
          ],
        ),
        "slice",
        [@bridge.value(0), @bridge.value(80)],
      ),
      () => @bridge.value("creator"),
    )
    return @bridge.object([
      (
        "filename",
        @bridge.value(
          "" +
          @bridge.text(v_stem) +
          "-r" +
          @bridge.text(@bridge.get(v_record, "revision")) +
          ".creator.json",
        ),
      ),
      ("content", v_content),
    ])
  })
  v_parse_creator.val = @bridge.value((
    v_content : @bridge.V,
    v_valid_preset : @bridge.V,
  ) => {
    if @bridge.truth(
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
                @bridge.get(
                  @bridge.call(
                    @bridge.construct(@bridge.global("TextEncoder"), []),
                    "encode",
                    [v_content],
                  ),
                  "byteLength",
                ),
                v_portable_byte_limit.val,
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Choose a creator JSON file no larger than 256 KiB."),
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
              "The creator file is not valid JSON. Existing work is unchanged.",
            ),
          ]),
        )
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_keys.val, [
                  v_data,
                  @bridge.list([
                    @bridge.value("contract"),
                    @bridge.value("creator"),
                  ]),
                ]),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_data, "contract"),
                  v_portable_contract.val,
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_strict_record.val, [
                  @bridge.get(v_data, "creator"),
                  v_valid_preset,
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Unsupported or invalid creator definition. Only the portable v1 definition format is accepted; storage dumps, authority and runtime fields are not imported.",
          ),
        ]),
      )
    }
    return @bridge.invoke(v_clone.val, [@bridge.get(v_data, "creator")])
  })
  v_matching_creator_books.val = @bridge.value((
    v_creator : @bridge.V,
    v_agents : @bridge.V,
  ) => {
    return @bridge.call(v_agents, "filter", [
      @bridge.value((v_agent : @bridge.V) => {
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_agent, "status"),
                  @bridge.value("ready"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_agent, "book_id"),
                    @bridge.get(@bridge.get(v_creator, "book"), "book_id"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_agent, "version"),
                  @bridge.get(@bridge.get(v_creator, "book"), "version"),
                ),
              )
            },
          ),
          () => {
            @bridge.call(@bridge.get(v_creator, "capabilities"), "every", [
              @bridge.value((v_value : @bridge.V) => {
                @bridge.call(@bridge.get(v_agent, "capabilities"), "includes", [
                  v_value,
                ])
              }),
            ])
          },
        )
      }),
    ])
  })
  v_bind_imported_creator.val = @bridge.value((
    v_creator : @bridge.V,
    v_agent : @bridge.V,
  ) => {
    let v_result : @bridge.V = @bridge.invoke(v_clone.val, [v_creator])
    let v_book : @bridge.V = @bridge.object([
      ("workspace_id", @bridge.get(v_agent, "workspace_id")),
      ("book_id", @bridge.get(v_agent, "book_id")),
      ("version", @bridge.get(v_agent, "version")),
      ("name", @bridge.get(v_agent, "name")),
    ])
    @bridge.put(v_result, "book", v_book) |> ignore
    if @bridge.truth(@bridge.get(v_result, "composition")) {
      @bridge.call(
        @bridge.get(@bridge.get(v_result, "composition"), "stages"),
        "forEach",
        [
          @bridge.value((v_stage : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_stage, "source"),
              "book",
              @bridge.invoke(v_clone.val, [v_book]),
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
    }
    @bridge.put(
      v_result,
      "imported_from",
      @bridge.object([
        ("contract", v_source_contract.val),
        ("source_id", @bridge.get(v_creator, "id")),
        ("source_revision", @bridge.get(v_creator, "revision")),
        ("source_name", @bridge.get(v_creator, "name")),
      ]),
    )
    |> ignore
    @bridge.remove(v_result, "contract") |> ignore
    @bridge.remove(v_result, "id") |> ignore
    @bridge.remove(v_result, "revision") |> ignore
    return v_result
  })
  v_download_creator.val = @bridge.value((
    v_packet : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let group_5205 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_document : @bridge.V = @bridge.defaulted(
      @bridge.get(group_5205, "document"),
      () => @bridge.get(@bridge.global("globalThis"), "document"),
    )
    let v__u_r_l : @bridge.V = @bridge.defaulted(
      @bridge.get(group_5205, "URL"),
      () => @bridge.get(@bridge.global("globalThis"), "URL"),
    )
    let v__blob : @bridge.V = @bridge.defaulted(
      @bridge.get(group_5205, "Blob"),
      () => @bridge.get(@bridge.global("globalThis"), "Blob"),
    )
    let v_later : @bridge.V = @bridge.defaulted(
      @bridge.get(group_5205, "later"),
      () => @bridge.get(@bridge.global("globalThis"), "setTimeout"),
    )
    let v_mime : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_document, "body"))),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(
                    @bridge.kind(@bridge.get(v__u_r_l, "createObjectURL")),
                  ),
                  @bridge.value("function"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v__blob)),
                @bridge.value("function"),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Local downloads are unavailable in this host. Your saved creator is unchanged.",
          ),
        ]),
      )
    }
    v_mime.val = @bridge.alternative(@bridge.get(v_packet, "mime"), () => {
      @bridge.value("application/json;charset=utf-8")
    })
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("application/json;charset=utf-8"),
                @bridge.value("text/csv;charset=utf-8"),
                @bridge.value("text/markdown;charset=utf-8"),
              ]),
              "includes",
              [v_mime.val],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("Unsupported local download format. Your work is kept."),
        ]),
      )
    }
    let v_url : @bridge.V = @bridge.call(v__u_r_l, "createObjectURL", [
      @bridge.construct(v__blob, [
        @bridge.list([@bridge.get(v_packet, "content")]),
        @bridge.object([("type", v_mime.val)]),
      ]),
    ])
    let mut v_link : @bridge.V = @bridge.missing
    {
      let outcome = @bridge.attempt(() => {
        ({
          v_link = @bridge.call(v_document, "createElement", [
            @bridge.value("a"),
          ])
          v_link
        })
        |> ignore
        @bridge.put(v_link, "href", v_url) |> ignore
        @bridge.put(v_link, "download", @bridge.get(v_packet, "filename"))
        |> ignore
        @bridge.call(@bridge.get(v_document, "body"), "append", [v_link])
        |> ignore
        @bridge.call(v_link, "click", []) |> ignore
        None
      })
      {
        let outcome = @bridge.attempt(() => {
          @bridge.method_if(v_link, "remove", []) |> ignore
          None
        })
        @bridge.invoke(v_later, [
          @bridge.value(() => @bridge.call(v__u_r_l, "revokeObjectURL", [v_url])),
          @bridge.value(1000),
        ])
        |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      match outcome {
        Ok(_) => ()
        Err(cause) => @bridge.throw_error(cause) |> ignore
      }
    }
    @bridge.missing
  })
  v_portable_contract.val = @bridge.value("moondesk.specialist-portable.v1")
  v_portable_byte_limit.val = @bridge.value(
    @bridge.number(@bridge.value(256)) * @bridge.number(@bridge.value(1024)),
  )
  v_source_contract.val = @bridge.value("moondesk.specialist-import-source.v1")
  v_clone.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
    ])
  })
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
          () => @bridge.call(v_value, "trim", []),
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
  v_keys.val = @bridge.value((v_value : @bridge.V, v_allowed : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(v_value, () => {
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(v_value)),
              @bridge.value("object"),
            ),
          )
        }),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
            ),
          )
        },
      ),
      () => {
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "keys", [v_value]),
          "every",
          [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.call(v_allowed, "includes", [v_key])
            }),
          ],
        )
      },
    )
  })
  v_record_keys.val = @bridge.list([
    @bridge.value("contract"),
    @bridge.value("id"),
    @bridge.value("revision"),
    @bridge.value("name"),
    @bridge.value("purpose"),
    @bridge.value("example"),
    @bridge.value("book"),
    @bridge.value("capabilities"),
    @bridge.value("knowledge_paths"),
    @bridge.value("task_form"),
    @bridge.value("composition"),
    @bridge.value("variant"),
    @bridge.value("imported_from"),
  ])
  v_lineage_keys.val = @bridge.list([
    @bridge.value("contract"),
    @bridge.value("source_id"),
    @bridge.value("source_revision"),
    @bridge.value("source_name"),
  ])
  @bridge.object([
    ("portableContract", v_portable_contract.val),
    ("portableByteLimit", v_portable_byte_limit.val),
    ("validImportSource", v_valid_import_source.val),
    ("exportCreator", v_export_creator.val),
    ("parseCreator", v_parse_creator.val),
    ("matchingCreatorBooks", v_matching_creator_books.val),
    ("bindImportedCreator", v_bind_imported_creator.val),
    ("downloadCreator", v_download_creator.val),
  ])
}
