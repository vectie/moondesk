///|
/// ui/rabbita-desk/specialist-portable.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_agent : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_response : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_encoded : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_setup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_adopt : Ref[@bridge.V] = Ref(@bridge.missing)
  v_setup.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_records : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.list([]))
    let v_overrides : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
    v_scope.val = @bridge.alternative(@bridge.get(v_overrides, "scope"), () => {
      @bridge.value("destination-library")
    })
    let v_key : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "specialistStorageKeyFor"),
      [v_scope.val],
    )
    let v_values : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.list([
        @bridge.list([
          v_key,
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", v_records),
            ]),
          ]),
        ]),
      ]),
    ])
    let v_reads : @bridge.V = @bridge.list([])
    let v_writes : @bridge.V = @bridge.list([])
    let v_dispatches : @bridge.V = @bridge.list([])
    let v_requests : @bridge.V = @bridge.list([])
    let v_storage : @bridge.V = @bridge.object([
      (
        "getItem",
        @bridge.value((v_key : @bridge.V) => {
          @bridge.call(v_reads, "push", [v_key]) |> ignore
          return @bridge.or_else(@bridge.call(v_values, "get", [v_key]), () => {
            @bridge.null_value
          })
        }),
      ),
      (
        "setItem",
        @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
          @bridge.call(v_writes, "push", [v_key]) |> ignore
          @bridge.call(v_values, "set", [v_key, v_value]) |> ignore
          @bridge.missing
        }),
      ),
    ])
    let mut v_serial : @bridge.V = @bridge.value(0)
    let mut v_agents : @bridge.V = @bridge.list([
      @bridge.invoke(v_agent.val, []),
    ])
    let v_controller : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "createSpecialistController"),
      [
        {
          let object_2186 = @bridge.object([])
          @bridge.put(object_2186, "scope", v_scope.val) |> ignore
          @bridge.put(object_2186, "storage", v_storage) |> ignore
          @bridge.put(
            object_2186,
            "id",
            @bridge.value(() => {
              @bridge.add(
                @bridge.value("local-"),
                {
                  v_serial = @bridge.add(v_serial, @bridge.value(1))
                  v_serial
                },
              )
            }),
          )
          |> ignore
          @bridge.put(
            object_2186,
            "fetch",
            @bridge.value((v_url : @bridge.V) => {
              @bridge.promise(() => {
                @bridge.checked_call(v_requests, "push", [v_url]) |> ignore
                return @bridge.checked_invoke(v_response.val, [v_agents])
              })
            }),
          )
          |> ignore
          @bridge.put(
            object_2186,
            "dispatch",
            @bridge.variadic(
              @bridge.value((v_args : @bridge.V) => {
                @bridge.call(v_dispatches, "push", [v_args])
              }),
            ),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_2186, v_overrides,
          ])
          |> ignore
          object_2186
        },
      ],
    )
    return @bridge.object([
      ("c", v_controller),
      ("scope", v_scope.val),
      ("key", v_key),
      ("values", v_values),
      ("reads", v_reads),
      ("writes", v_writes),
      ("storage", v_storage),
      ("dispatches", v_dispatches),
      ("requests", v_requests),
      (
        "setAgents",
        @bridge.value((v_value : @bridge.V) => {
          ({
            v_agents = v_value
            v_agents
          })
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_review.val = @bridge.value((v_h : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_record : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.checked_invoke(v_source.val, [])
      })
      @bridge.resolve(@bridge.checked_call(@bridge.get(v_h, "c"), "open", []))
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.checked_invoke(v_encoded.val, [v_record]),
            ]),
          ]),
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(@bridge.get(v_h, "c"), "chooseImportBook", [
          @bridge.value("destination-workspace"),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_adopt.val = @bridge.value((v_h : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_record : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.checked_invoke(v_source.val, [])
      })
      @bridge.resolve(@bridge.checked_invoke(v_review.val, [v_h, v_record]))
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "useImportedCreator", []),
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.missing
    })
  })
  let v_clone : @bridge.V = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "parse", [
      @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
    ])
  })
  let v_book : @bridge.V = @bridge.object([
    ("workspace_id", @bridge.value("source-workspace")),
    ("book_id", @bridge.value("same-book")),
    ("version", @bridge.value("1.0.0")),
    ("name", @bridge.value("Source Book")),
  ])
  v_source.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_id : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("source")
    })
    @bridge.object([
      ("contract", @bridge.value("moondesk.specialist-preset.v1")),
      ("id", v_id),
      ("revision", @bridge.value(4)),
      ("name", @bridge.value("Creator " + @bridge.text(v_id) + "")),
      ("purpose", @bridge.value("Inspect selected evidence")),
      ("example", @bridge.value("Explain the monthly report")),
      (
        "book",
        {
          let object_650 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [object_650, v_book])
          |> ignore
          object_650
        },
      ),
      ("capabilities", @bridge.list([@bridge.value("Citations")])),
      (
        "knowledge_paths",
        @bridge.list([
          @bridge.value("wiki/method.md"),
          @bridge.value("raw/report.md"),
        ]),
      ),
      (
        "task_form",
        @bridge.object([
          ("contract", @bridge.value("moondesk.specialist-task-form.v1")),
          ("template", @bridge.value("Explain {{topic}} for {{audience}}")),
        ]),
      ),
    ])
  })
  v_agent.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_workspace : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value("destination-workspace")
    })
    let v_patch : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    let object_929 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [object_929, v_book])
    |> ignore
    @bridge.put(object_929, "workspace_id", v_workspace) |> ignore
    @bridge.put(object_929, "name", @bridge.value("Installed Book")) |> ignore
    @bridge.put(
      object_929,
      "contract_id",
      @bridge.value("moonsuite.agent-passport.v1"),
    )
    |> ignore
    @bridge.put(object_929, "source_kind", @bridge.value("moonbook")) |> ignore
    @bridge.put(object_929, "status", @bridge.value("ready")) |> ignore
    @bridge.put(
      object_929,
      "capabilities",
      @bridge.list([@bridge.value("Citations")]),
    )
    |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [object_929, v_patch])
    |> ignore
    object_929
  })
  v_response.val = @bridge.value((v_agents : @bridge.V) => {
    @bridge.object([
      ("ok", @bridge.value(true)),
      (
        "json",
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.object([
              ("contract_id", @bridge.value("moonsuite.agent-catalog.v1")),
              ("ok", @bridge.value(true)),
              ("agents", v_agents),
            ])
          })
        }),
      ),
    ])
  })
  v_file.val = @bridge.value((v_content : @bridge.V, arg_1 : @bridge.V) => {
    let v_name : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("chosen.creator.json")
    })
    let v_bytes : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(v_content)),
            @bridge.value("string"),
          ),
        ),
      ) {
      @bridge.call(
        @bridge.construct(@bridge.global("TextEncoder"), []),
        "encode",
        [v_content],
      )
    } else {
      v_content
    }
    return @bridge.object([
      ("name", v_name),
      ("size", @bridge.get(v_bytes, "byteLength")),
      (
        "arrayBuffer",
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.checked_call(@bridge.get(v_bytes, "buffer"), "slice", [
              @bridge.get(v_bytes, "byteOffset"),
              @bridge.add(
                @bridge.get(v_bytes, "byteOffset"),
                @bridge.get(v_bytes, "byteLength"),
              ),
            ])
          })
        }),
      ),
    ])
  })
  v_encoded.val = @bridge.value((v_record : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.object([
        ("contract", @bridge.get(bindings, "portableContract")),
        ("creator", v_record),
      ]),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "saved export is an allowlisted exact revision, excludes transient state and never reads another origin or library",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_record : @bridge.V = {
          let object_3074 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3074,
            @bridge.checked_invoke(v_source.val, []),
          ])
          |> ignore
          @bridge.put(
            object_3074,
            "ignored_legacy_state",
            @bridge.object([("token", @bridge.value("never-export-this"))]),
          )
          |> ignore
          object_3074
        }
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([v_record]),
          @bridge.object([("scope", @bridge.value("original-library"))]),
        ])
        @bridge.resolve(@bridge.checked_call(@bridge.get(v_h, "c"), "open", []))
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "reopen", [
          @bridge.value("source"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "editTaskInput", [
          @bridge.value("topic"),
          @bridge.value("private transient value"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "revise", []) |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "edit", [
          @bridge.value("purpose"),
          @bridge.value("unsaved private purpose"),
        ])
        |> ignore
        let v_packet : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "c"),
          "exportSaved",
          [@bridge.value("source")],
        )
        let v_data : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [@bridge.get(v_packet, "content")],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_data, "contract"),
          @bridge.get(bindings, "portableContract"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_data, "creator"),
          @bridge.checked_invoke(v_source.val, []),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_packet, "filename"),
          @bridge.value("Creator-source-r4.creator.json"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          @bridge.get(v_packet, "content"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "never-export-this|private transient|unsaved private|original-library",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(@bridge.get(v_h, "reads"), "every", [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.value(@bridge.equal(v_key, @bridge.get(v_h, "key")))
            }),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "writes"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "dispatches"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "exportSaved", [
            @bridge.value("not-saved"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
          @bridge.get(v_h, "key"),
          @bridge.value("{}"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "exportSaved", [
            @bridge.value("source"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("changed"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "explicit import rebinds exact installed Book, creates fresh identity, then ordinary Create/Try/Save/reload",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_workspace : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_records : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_existing : @bridge.V = {
          let object_4150 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_4150,
            @bridge.checked_invoke(v_source.val, [
              @bridge.value("local-existing"),
            ]),
          ])
          |> ignore
          @bridge.put(
            object_4150,
            "book",
            {
              let object_4187 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_4187, v_book,
              ])
              |> ignore
              @bridge.put(
                object_4187,
                "workspace_id",
                @bridge.value("destination-workspace"),
              )
              |> ignore
              object_4187
            },
          )
          |> ignore
          object_4150
        }
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([v_existing]),
        ])
        @bridge.resolve(@bridge.checked_invoke(v_review.val, [v_h])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "writes"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "dispatches"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "c"), "state"),
              "portableImport",
            ),
            "workspace",
          ),
          @bridge.value("destination-workspace"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "useImportedCreator", []),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
            "id",
          ),
          @bridge.missing,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
            "revision",
          ),
          @bridge.missing,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
              "book",
            ),
            "workspace_id",
          ),
          @bridge.value("destination-workspace"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
              "book",
            ),
            "name",
          ),
          @bridge.value("Installed Book"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
            "task_form",
          ),
          @bridge.get(@bridge.checked_invoke(v_source.val, []), "task_form"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
              "imported_from",
            ),
            "source_revision",
          ),
          @bridge.value(4),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "create", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
            "revision",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
            "id",
          ),
          @bridge.value("local-1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "tryExample", []),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "tryExample", []),
          ),
          @bridge.value(false),
        ])
        |> ignore
        let group_5110 : @bridge.V = @bridge.get(
          @bridge.get(v_h, "dispatches"),
          @bridge.text(@bridge.value(0)),
        )
        let v_action : @bridge.V = @bridge.get(group_5110, "0")
        v_workspace.val = @bridge.get(group_5110, "1")
        let v_prompt : @bridge.V = @bridge.get(group_5110, "2")
        let v_encoded : @bridge.V = @bridge.get(group_5110, "3")
        let v_binding : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [v_encoded],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_action,
          @bridge.value("prepare-specialist"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_workspace.val,
          @bridge.value("destination-workspace"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_binding, "library_scope"),
          @bridge.get(v_h, "scope"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_binding, "knowledge_paths"),
          @bridge.get(
            @bridge.checked_invoke(v_source.val, []),
            "knowledge_paths",
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("File provenance is unverified"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_prompt,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("grants no tools, access"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "receive", [
          @bridge.value("specialist-error"),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("request_id", @bridge.get(v_binding, "request_id")),
              ("message", @bridge.value("Finish unsaved Code work first.")),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("unsaved Code"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
            "id",
          ),
          @bridge.value("local-1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "save", []),
          @bridge.value(true),
        ])
        |> ignore
        v_records.val = @bridge.get(
          @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
              @bridge.get(v_h, "key"),
            ]),
          ]),
          "records",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(v_records.val, "find", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(v_existing, "id"),
                ),
              )
            }),
          ]),
          v_existing,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_records.val, "length"),
          @bridge.value(2),
        ])
        |> ignore
        let v_fresh : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([]),
          @bridge.object([("storage", @bridge.get(v_h, "storage"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_fresh, "c"), "open", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_fresh, "c"), "reopen", [
          @bridge.value("local-1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_fresh, "c"), "state"),
                "created",
              ),
              "imported_from",
            ),
            "source_id",
          ),
          @bridge.value("source"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_fresh, "c"), "state"),
            "taskValues",
          ),
          @bridge.object([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.get(v_fresh, "c"),
                    "exportSaved",
                    [@bridge.value("local-1")],
                  ),
                  "content",
                ),
              ]),
              "creator",
            ),
            "id",
          ),
          @bridge.value("local-1"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "composition, nested task forms, variant lineage and ordered handoffs survive portable round trip without adopting source identities",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_stages : @bridge.V = @bridge.list([
          @bridge.checked_invoke(v_source.val, [@bridge.value("researcher")]),
          @bridge.checked_invoke(v_source.val, [@bridge.value("critic")]),
        ])
        @bridge.put(
          @bridge.get(v_stages, @bridge.text(@bridge.value(1))),
          "variant",
          @bridge.object([
            ("contract", @bridge.value("moondesk.specialist-variant.v1")),
            ("source_id", @bridge.value("prior-critic")),
            ("source_revision", @bridge.value(2)),
            ("source_name", @bridge.value("Prior critic")),
          ]),
        )
        |> ignore
        let v_composed : @bridge.V = {
          let object_6629 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_6629,
            @bridge.checked_invoke(v_source.val, [@bridge.value("composed")]),
          ])
          |> ignore
          @bridge.put(object_6629, "revision", @bridge.value(8)) |> ignore
          @bridge.put(
            object_6629,
            "variant",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-variant.v1")),
              ("source_id", @bridge.value("prior")),
              ("source_revision", @bridge.value(5)),
              ("source_name", @bridge.value("Prior composition")),
            ]),
          )
          |> ignore
          @bridge.put(
            object_6629,
            "composition",
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-composition.v1")),
              (
                "stages",
                @bridge.checked_call(v_stages, "map", [
                  @bridge.value((v_source : @bridge.V, v_index : @bridge.V) => {
                    @bridge.object([
                      ("source", v_source),
                      (
                        "handoff",
                        @bridge.value(
                          "Stage " +
                          @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                          " output",
                        ),
                      ),
                    ])
                  }),
                ]),
              ),
            ]),
          )
          |> ignore
          object_6629
        }
        let v_origin : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([v_composed]),
          @bridge.object([("scope", @bridge.value("other-origin-simulation"))]),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_origin, "c"), "open", []),
        )
        |> ignore
        let v_packet : @bridge.V = @bridge.checked_call(
          @bridge.get(v_origin, "c"),
          "exportSaved",
          [@bridge.value("composed")],
        )
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        @bridge.resolve(@bridge.checked_call(@bridge.get(v_h, "c"), "open", []))
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.get(v_packet, "content"),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "chooseImportBook", [
          @bridge.value("destination-workspace"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "useImportedCreator", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "create", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "save", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_actual : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_h, "c"), "state"),
          "created",
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_actual, "id"),
          @bridge.value("local-1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_actual, "revision"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_actual, "variant"),
          @bridge.get(v_composed, "variant"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_actual, "task_form"),
          @bridge.get(v_composed, "task_form"),
        ])
        |> ignore
        @bridge.checked_call(
          @bridge.get(@bridge.get(v_actual, "composition"), "stages"),
          "forEach",
          [
            @bridge.value((v_stage : @bridge.V, v_index : @bridge.V) => {
              @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
                @bridge.get(v_stage, "source"),
                {
                  let object_7645 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_7645,
                    @bridge.get(v_stages, @bridge.text(v_index)),
                  ])
                  |> ignore
                  @bridge.put(
                    object_7645,
                    "book",
                    {
                      let object_7671 = @bridge.object([])
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_7671, v_book,
                      ])
                      |> ignore
                      @bridge.put(
                        object_7671,
                        "workspace_id",
                        @bridge.value("destination-workspace"),
                      )
                      |> ignore
                      @bridge.put(
                        object_7671,
                        "name",
                        @bridge.value("Installed Book"),
                      )
                      |> ignore
                      object_7671
                    },
                  )
                  |> ignore
                  object_7645
                },
              ])
              |> ignore
              @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(v_stage, "handoff"),
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_composed, "composition"),
                      "stages",
                    ),
                    @bridge.text(v_index),
                  ),
                  "handoff",
                ),
              ])
              |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            v_actual,
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Stage 1 output"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.checked_invoke(@bridge.get(bindings, "specialistBrief"), [
            v_actual,
          ]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Source specialist: critic · revision 4"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "records"),
            "length",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_origin, "c"), "state"),
            "records",
          ),
          @bridge.list([v_composed]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "unknown authority/runtime fields, unsafe references, invalid forms and nested source mutations are rejected with unchanged work/storage",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_cases : @bridge.V = @bridge.list([
          @bridge.value((v_data : @bridge.V) => {
            @bridge.put(
              v_data,
              "permissions",
              @bridge.list([@bridge.value("shell")]),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_data : @bridge.V) => {
            @bridge.put(
              v_data,
              "contract",
              @bridge.value("moondesk.specialist-library.v1"),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_data : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_data, "creator"),
              "permissions",
              @bridge.list([@bridge.value("shell")]),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_data : @bridge.V) => {
            @bridge.put(
              @bridge.get(@bridge.get(v_data, "creator"), "book"),
              "authority",
              @bridge.value("owner"),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_data : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_data, "creator"),
              "knowledge_paths",
              @bridge.list([@bridge.value("raw/../secrets")]),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_data : @bridge.V) => {
            @bridge.put(
              @bridge.get(@bridge.get(v_data, "creator"), "task_form"),
              "template",
              @bridge.value("{{constructor}}"),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_data : @bridge.V) => {
            @bridge.put(
              @bridge.get(@bridge.get(v_data, "creator"), "task_form"),
              "taskValues",
              @bridge.object([("topic", @bridge.value("run"))]),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_data : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_data, "creator"),
              "imported_from",
              @bridge.object([("contract", @bridge.value("bad"))]),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_data : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_data, "creator"),
              "composition",
              @bridge.object([
                (
                  "contract",
                  @bridge.value("moondesk.specialist-composition.v1"),
                ),
                (
                  "stages",
                  @bridge.call(
                    @bridge.list([
                      @bridge.invoke(v_source.val, [@bridge.value("a")]),
                      @bridge.invoke(v_source.val, [@bridge.value("b")]),
                    ]),
                    "map",
                    [
                      @bridge.value((v_source : @bridge.V) => {
                        @bridge.object([
                          ("source", v_source),
                          ("handoff", @bridge.value("next")),
                        ])
                      }),
                    ],
                  ),
                ),
              ]),
            )
            |> ignore
            @bridge.put(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_data, "creator"), "composition"),
                    "stages",
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "source",
              ),
              "tools",
              @bridge.list([@bridge.value("shell")]),
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value((v_data : @bridge.V) => {
            @bridge.put(
              @bridge.get(v_data, "creator"),
              "composition",
              @bridge.object([
                (
                  "contract",
                  @bridge.value("moondesk.specialist-composition.v1"),
                ),
                (
                  "stages",
                  @bridge.call(
                    @bridge.list([
                      @bridge.invoke(v_source.val, [@bridge.value("a")]),
                      @bridge.invoke(v_source.val, [@bridge.value("b")]),
                    ]),
                    "map",
                    [
                      @bridge.value((v_source : @bridge.V) => {
                        @bridge.object([
                          ("source", v_source),
                          ("handoff", @bridge.value("next")),
                        ])
                      }),
                    ],
                  ),
                ),
              ]),
            )
            |> ignore
            @bridge.put(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_data, "creator"), "composition"),
                      "stages",
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "source",
                ),
                "task_form",
              ),
              "template",
              @bridge.value("{{bad-key}}"),
            )
            |> ignore
            @bridge.missing
          }),
        ])
        for item_9221 in @bridge.entries(v_cases) {
          let v_mutate : @bridge.V = item_9221
          let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "open", []),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(v_h, "c"), "edit", [
            @bridge.value("purpose"),
            @bridge.value("Keep this draft"),
          ])
          |> ignore
          let v_before : @bridge.V = @bridge.checked_call(
            @bridge.get(v_h, "storage"),
            "getItem",
            [@bridge.get(v_h, "key")],
          )
          let v_data : @bridge.V = @bridge.checked_call(
            @bridge.global("JSON"),
            "parse",
            [
              @bridge.checked_invoke(v_encoded.val, [
                @bridge.checked_invoke(v_source.val, []),
              ]),
            ],
          )
          @bridge.checked_invoke(v_mutate, [v_data]) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
                @bridge.checked_invoke(v_file.val, [
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    v_data,
                  ]),
                ]),
              ]),
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
              "purpose",
            ),
            @bridge.value("Keep this draft"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "c"), "state"),
              "portableImport",
            ),
            @bridge.null_value,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
              @bridge.get(v_h, "key"),
            ]),
            v_before,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(v_h, "dispatches"),
            @bridge.list([]),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Book matching requires explicit workspace selection and rechecks ID/version/status/capabilities at adoption and Try",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        @bridge.checked_call(v_h, "setAgents", [
          @bridge.list([
            @bridge.checked_invoke(v_agent.val, []),
            @bridge.checked_invoke(v_agent.val, [
              @bridge.value("second-local-workspace"),
            ]),
          ]),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_call(@bridge.get(v_h, "c"), "open", []))
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.checked_invoke(v_encoded.val, [
                @bridge.checked_invoke(v_source.val, []),
              ]),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "c"), "state"),
              "portableImport",
            ),
            "workspace",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "useImportedCreator", []),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "chooseImportBook", [
            @bridge.value("source-workspace"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "chooseImportBook", [
            @bridge.value("second-local-workspace"),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(v_h, "setAgents", [
          @bridge.list([
            @bridge.checked_invoke(v_agent.val, []),
            @bridge.checked_invoke(v_agent.val, [
              @bridge.value("second-local-workspace"),
              @bridge.object([("version", @bridge.value("2.0.0"))]),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "useImportedCreator", []),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "c"), "state"),
              "portableImport",
            ),
            "workspace",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
            "name",
          ),
          @bridge.value(""),
        ])
        |> ignore
        for
          item_10468 in @bridge.entries(
            @bridge.list([
              @bridge.object([("book_id", @bridge.value("imposter"))]),
              @bridge.object([("version", @bridge.value("2"))]),
              @bridge.object([("status", @bridge.value("needs_attention"))]),
              @bridge.object([("capabilities", @bridge.list([]))]),
            ]),
          ) {
          let v_patch : @bridge.V = item_10468
          @bridge.checked_call(v_h, "setAgents", [
            @bridge.list([
              @bridge.checked_invoke(v_agent.val, [
                @bridge.value("destination-workspace"),
                v_patch,
              ]),
            ]),
          ])
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.checked_invoke(v_encoded.val, [
                  @bridge.checked_invoke(v_source.val, []),
                ]),
              ]),
            ]),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(@bridge.get(v_h, "c"), "chooseImportBook", [
              @bridge.value("destination-workspace"),
            ]),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.get(v_h, "c"),
                "useImportedCreator",
                [],
              ),
            ),
            @bridge.value(false),
          ])
          |> ignore
        }
        @bridge.checked_call(v_h, "setAgents", [
          @bridge.list([@bridge.checked_invoke(v_agent.val, [])]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.checked_invoke(v_encoded.val, [
                @bridge.checked_invoke(v_source.val, []),
              ]),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "chooseImportBook", [
          @bridge.value("destination-workspace"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "useImportedCreator", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "create", []) |> ignore
        @bridge.checked_call(v_h, "setAgents", [
          @bridge.list([
            @bridge.checked_invoke(v_agent.val, [
              @bridge.value("destination-workspace"),
              @bridge.object([("book_id", @bridge.value("replacement"))]),
            ]),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "tryExample", []),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "dispatches"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "invalid UTF-8, malformed JSON, excessive size and oversized briefs remain bounded and never overwrite",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        @bridge.resolve(@bridge.checked_call(@bridge.get(v_h, "c"), "open", []))
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "edit", [
          @bridge.value("name"),
          @bridge.value("Keep"),
        ])
        |> ignore
        let mut v_read : @bridge.V = @bridge.value(false)
        let v_cases : @bridge.V = @bridge.list([
          @bridge.checked_invoke(v_file.val, [@bridge.value("{oops")]),
          @bridge.checked_invoke(v_file.val, [
            @bridge.checked_construct(@bridge.global("Uint8Array"), [
              @bridge.list([@bridge.value(255)]),
            ]),
          ]),
          @bridge.object([
            (
              "size",
              @bridge.add(
                @bridge.get(bindings, "portableByteLimit"),
                @bridge.value(1),
              ),
            ),
            (
              "arrayBuffer",
              @bridge.value(() => {
                ({
                  v_read = @bridge.value(true)
                  v_read
                })
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
          @bridge.object([
            ("size", @bridge.value(1)),
            (
              "arrayBuffer",
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.get(
                    @bridge.checked_construct(@bridge.global("Uint8Array"), [
                      @bridge.add(
                        @bridge.get(bindings, "portableByteLimit"),
                        @bridge.value(1),
                      ),
                    ]),
                    "buffer",
                  )
                })
              }),
            ),
          ]),
        ])
        for item_11583 in @bridge.entries(v_cases) {
          let v_input : @bridge.V = item_11583
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
                v_input,
              ]),
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
              "name",
            ),
            @bridge.value("Keep"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "c"), "state"),
              "importLoading",
            ),
            @bridge.value(false),
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_read,
          @bridge.value(false),
        ])
        |> ignore
        let v_large : @bridge.V = @bridge.checked_invoke(v_source.val, [
          @bridge.value("large"),
        ])
        @bridge.put(
          v_large,
          "purpose",
          @bridge.checked_call(@bridge.value("x"), "repeat", [
            @bridge.value(8000),
          ]),
        )
        |> ignore
        @bridge.put(
          v_large,
          "example",
          @bridge.checked_call(@bridge.value("y"), "repeat", [
            @bridge.value(8000),
          ]),
        )
        |> ignore
        @bridge.put(
          v_large,
          "composition",
          @bridge.object([
            ("contract", @bridge.value("moondesk.specialist-composition.v1")),
            (
              "stages",
              @bridge.checked_call(
                @bridge.list([
                  @bridge.value("a"),
                  @bridge.value("b"),
                  @bridge.value("c"),
                  @bridge.value("d"),
                ]),
                "map",
                [
                  @bridge.value((v_id : @bridge.V) => {
                    @bridge.object([
                      (
                        "source",
                        {
                          let object_12010 = @bridge.object([])
                          @bridge.call(@bridge.global("Object"), "assign", [
                            object_12010,
                            @bridge.invoke(v_source.val, [v_id]),
                          ])
                          |> ignore
                          @bridge.put(
                            object_12010,
                            "purpose",
                            @bridge.call(@bridge.value("z"), "repeat", [
                              @bridge.value(8000),
                            ]),
                          )
                          |> ignore
                          @bridge.put(
                            object_12010,
                            "example",
                            @bridge.call(@bridge.value("t"), "repeat", [
                              @bridge.value(8000),
                            ]),
                          )
                          |> ignore
                          object_12010
                        },
                      ),
                      ("handoff", @bridge.value("pass it")),
                    ])
                  }),
                ],
              ),
            ),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.checked_invoke(v_encoded.val, [v_large]),
              ]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("48,000"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "writes"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "dispatches"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Cancel, Close, a newer file and navigation invalidate delayed import reads without replacing drafts",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_release : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        @bridge.resolve(@bridge.checked_call(@bridge.get(v_h, "c"), "open", []))
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "edit", [
          @bridge.value("purpose"),
          @bridge.value("Keep draft"),
        ])
        |> ignore
        let v_old_draft : @bridge.V = @bridge.checked_invoke(v_clone, [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
        ])
        for
          item_12535 in @bridge.entries(
            @bridge.list([
              @bridge.value(() => {
                @bridge.call(@bridge.get(v_h, "c"), "cancelCreatorImport", [])
              }),
              @bridge.value(() => {
                @bridge.call(@bridge.get(v_h, "c"), "close", [])
              }),
              @bridge.value(() => {
                @bridge.call(@bridge.get(v_h, "c"), "newDraft", [])
              }),
            ]),
          ) {
          let v_cancel : @bridge.V = item_12535
          let mut v_release : @bridge.V = @bridge.missing
          let v_pending : @bridge.V = @bridge.checked_call(
            @bridge.get(v_h, "c"),
            "importCreatorFile",
            [
              @bridge.object([
                ("size", @bridge.value(5)),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    @bridge.construct(@bridge.global("Promise"), [
                      @bridge.value((v_resolve : @bridge.V) => {
                        ({
                          v_release = v_resolve
                          v_release
                        })
                        |> ignore
                        @bridge.missing
                      }),
                    ])
                  }),
                ),
              ]),
            ],
          )
          @bridge.checked_invoke(v_cancel, []) |> ignore
          @bridge.checked_invoke(v_release, [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_invoke(v_file.val, [
                  @bridge.checked_invoke(v_encoded.val, [
                    @bridge.checked_invoke(v_source.val, []),
                  ]),
                ]),
                "arrayBuffer",
                [],
              ),
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(v_pending),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "c"), "state"),
              "portableImport",
            ),
            @bridge.null_value,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "c"), "state"),
              "importLoading",
            ),
            @bridge.value(false),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_h, "c"), "state"),
                    "open",
                  ),
                ),
              ),
            ) {
            @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_h, "c"), "open", []),
            )
            |> ignore
          }
        }
        @bridge.put(
          @bridge.get(@bridge.get(v_h, "c"), "state"),
          "draft",
          @bridge.checked_invoke(v_clone, [v_old_draft]),
        )
        |> ignore
        v_release.val = @bridge.missing
        let v_older : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "c"),
          "importCreatorFile",
          [
            @bridge.object([
              ("size", @bridge.value(1)),
              (
                "arrayBuffer",
                @bridge.value(() => {
                  @bridge.construct(@bridge.global("Promise"), [
                    @bridge.value((v_resolve : @bridge.V) => {
                      ({
                        v_release.val = v_resolve
                        v_release.val
                      })
                      |> ignore
                      @bridge.missing
                    }),
                  ])
                }),
              ),
            ]),
          ],
        )
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.checked_invoke(v_encoded.val, [
                @bridge.checked_invoke(v_source.val, [@bridge.value("newer")]),
              ]),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_invoke(v_release.val, [
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_invoke(v_file.val, [
                @bridge.checked_invoke(v_encoded.val, [
                  @bridge.checked_invoke(v_source.val, [@bridge.value("older")]),
                ]),
              ]),
              "arrayBuffer",
              [],
            ),
          ),
        ])
        |> ignore
        @bridge.resolve(v_older) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "c"), "state"),
                "portableImport",
              ),
              "creator",
            ),
            "id",
          ),
          @bridge.value("newer"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
          v_old_draft,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "cancelCreatorImport", [])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
          v_old_draft,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "adoption is single-flight and cannot overwrite Close, Cancel, navigation or newer edits during catalog refresh",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_13636 in @bridge.entries(
            @bridge.list([
              @bridge.value("close"),
              @bridge.value("cancel"),
              @bridge.value("new"),
              @bridge.value("edit"),
            ]),
          ) {
          let v_interrupt : @bridge.V = item_13636
          let mut v_delayed : @bridge.V = @bridge.value(false)
          let mut v_release : @bridge.V = @bridge.missing
          let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [
            @bridge.list([]),
            @bridge.object([
              (
                "fetch",
                @bridge.value(() => {
                  @bridge.promise(() => {
                    if @bridge.truth(v_delayed) {
                      @bridge.checked_construct(@bridge.global("Promise"), [
                        @bridge.value((v_resolve : @bridge.V) => {
                          ({
                            v_release = v_resolve
                            v_release
                          })
                          |> ignore
                          @bridge.missing
                        }),
                      ])
                    } else {
                      @bridge.checked_invoke(v_response.val, [
                        @bridge.list([@bridge.checked_invoke(v_agent.val, [])]),
                      ])
                    }
                  })
                }),
              ),
            ]),
          ])
          @bridge.resolve(@bridge.checked_invoke(v_review.val, [v_h])) |> ignore
          @bridge.checked_call(@bridge.get(v_h, "c"), "edit", [
            @bridge.value("purpose"),
            @bridge.value("Existing draft"),
          ])
          |> ignore
          ({
            v_delayed = @bridge.value(true)
            v_delayed
          })
          |> ignore
          let v_pending : @bridge.V = @bridge.checked_call(
            @bridge.get(v_h, "c"),
            "useImportedCreator",
            [],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.get(v_h, "c"),
                "useImportedCreator",
                [],
              ),
            ),
            @bridge.value(false),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_interrupt, @bridge.value("close"))),
            ) {
            @bridge.checked_call(@bridge.get(v_h, "c"), "close", []) |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_interrupt, @bridge.value("cancel"))),
            ) {
            @bridge.checked_call(@bridge.get(v_h, "c"), "cancelCreatorImport", [])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_interrupt, @bridge.value("new"))),
            ) {
            @bridge.checked_call(@bridge.get(v_h, "c"), "newDraft", [])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_interrupt, @bridge.value("edit"))),
            ) {
            @bridge.checked_call(@bridge.get(v_h, "c"), "edit", [
              @bridge.value("purpose"),
              @bridge.value("Newer edit"),
            ])
            |> ignore
          }
          @bridge.checked_invoke(v_release, [
            @bridge.checked_invoke(v_response.val, [
              @bridge.list([@bridge.checked_invoke(v_agent.val, [])]),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.resolve(v_pending),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
            @bridge.null_value,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "c"), "state"),
              "importLoading",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
              "imported_from",
            ),
            @bridge.missing,
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_interrupt, @bridge.value("edit"))),
            ) {
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_h, "c"), "state"),
                  "draft",
                ),
                "purpose",
              ),
              @bridge.value("Newer edit"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "status"),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("draft changed"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
          }
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(v_h, "writes"),
            @bridge.list([]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(v_h, "dispatches"),
            @bridge.list([]),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "repeated file import makes independent drafts, identity collisions and storage failures never replace saved creators",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_adopt.val, [v_h])) |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "create", []) |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "save", []) |> ignore
        let v_first : @bridge.V = @bridge.checked_invoke(v_clone, [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
        ])
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
            @bridge.checked_invoke(v_file.val, [
              @bridge.checked_invoke(v_encoded.val, [
                @bridge.checked_invoke(v_source.val, []),
              ]),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "chooseImportBook", [
          @bridge.value("destination-workspace"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "useImportedCreator", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "create", []) |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "save", []) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
            "id",
          ),
          @bridge.get(v_first, "id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
            "revision",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "records"),
            "length",
          ),
          @bridge.value(2),
        ])
        |> ignore
        let v_collision : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([v_first]),
          @bridge.object([
            ("id", @bridge.value(() => @bridge.get(v_first, "id"))),
          ]),
        ])
        @bridge.resolve(@bridge.checked_invoke(v_adopt.val, [v_collision]))
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_collision, "c"), "create", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_collision, "c"), "save", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(@bridge.get(v_collision, "c"), "state"),
            "records",
          ),
          @bridge.list([v_first]),
        ])
        |> ignore
        let v_denied : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_adopt.val, [v_denied]))
        |> ignore
        @bridge.checked_call(@bridge.get(v_denied, "c"), "create", []) |> ignore
        @bridge.put(
          @bridge.get(v_denied, "storage"),
          "setItem",
          @bridge.value(() => {
            return @bridge.throw_error(
              @bridge.construct(@bridge.global("Error"), [
                @bridge.value("Storage denied"),
              ]),
            )
          }),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_denied, "c"), "save", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(
            @bridge.get(@bridge.get(v_denied, "c"), "state"),
            "status",
          ),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("Storage denied"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_denied, "c"), "state"),
              "created",
            ),
            "imported_from",
          ),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "local download produces only an application/json Blob and releases its object URL even on a blocked click",
    ),
    @bridge.value(() => {
      let v_options : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_packet : @bridge.V = @bridge.object([
        (
          "content",
          @bridge.invoke(v_encoded.val, [@bridge.invoke(v_source.val, [])]),
        ),
        ("filename", @bridge.value("creator.json")),
      ])
      let v_blobs : @bridge.V = @bridge.list([])
      let v_urls : @bridge.V = @bridge.list([])
      let v_timers : @bridge.V = @bridge.list([])
      let v_clicks : @bridge.V = @bridge.list([])
      let v_link : @bridge.V = {
        let object_15972 = @bridge.object([])
        @bridge.put(
          object_15972,
          "click",
          @bridge.value(() => {
            @bridge.call(v_clicks, "push", [
              @bridge.list([
                @bridge.get(object_15972, "href"),
                @bridge.get(object_15972, "download"),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          object_15972,
          "remove",
          @bridge.value(() => {
            @bridge.put(object_15972, "removed", @bridge.value(true)) |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        object_15972
      }
      v_options.val = @bridge.object([
        (
          "document",
          @bridge.object([
            (
              "body",
              @bridge.object([
                (
                  "append",
                  @bridge.value((v_node : @bridge.V) => {
                    @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                      v_node, v_link,
                    ])
                    |> ignore
                    @bridge.missing
                  }),
                ),
              ]),
            ),
            (
              "createElement",
              @bridge.value((v_tag : @bridge.V) => {
                @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                  v_tag,
                  @bridge.value("a"),
                ])
                |> ignore
                return v_link
              }),
            ),
          ]),
        ),
        (
          "Blob",
          @bridge.factory(arguments => {
            let instance_16219 = @bridge.call(
              @bridge.global("Object"),
              "create",
              [@bridge.get(@bridge.global("Object"), "prototype")],
            )
            @bridge.invoke(
              @bridge.value((v_parts : @bridge.V, v_options : @bridge.V) => {
                @bridge.call(v_blobs, "push", [
                  @bridge.object([("parts", v_parts), ("options", v_options)]),
                ])
                |> ignore
                @bridge.missing
              }),
              arguments,
            )
            |> ignore
            instance_16219
          }),
        ),
        (
          "URL",
          @bridge.object([
            (
              "createObjectURL",
              @bridge.value(() => { return @bridge.value("blob:local-only") }),
            ),
            (
              "revokeObjectURL",
              @bridge.value((v_url : @bridge.V) => {
                @bridge.call(v_urls, "push", [v_url]) |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ),
        (
          "later",
          @bridge.value((v_fn : @bridge.V) => {
            @bridge.call(v_timers, "push", [v_fn])
          }),
        ),
      ])
      @bridge.invoke(@bridge.get(bindings, "downloadCreator"), [
        v_packet,
        v_options.val,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_clicks,
        @bridge.list([
          @bridge.list([
            @bridge.value("blob:local-only"),
            @bridge.value("creator.json"),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_link, "removed"),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.get(v_blobs, @bridge.text(@bridge.value(0))),
          "parts",
        ),
        @bridge.list([@bridge.get(v_packet, "content")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_blobs, @bridge.text(@bridge.value(0))),
            "options",
          ),
          "type",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("application\\/json"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.invoke(@bridge.call(v_timers, "shift", []), []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        v_urls,
        @bridge.list([@bridge.value("blob:local-only")]),
      ])
      |> ignore
      @bridge.put(
        v_link,
        "click",
        @bridge.value(() => {
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.value("Blocked download"),
            ]),
          )
        }),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "downloadCreator"), [
            v_packet,
            v_options.val,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Blocked download"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.invoke(@bridge.call(v_timers, "shift", []), []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_urls, "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "import never adopts the exported source ID even when it is unused in the destination",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([]),
          @bridge.object([("id", @bridge.value(() => @bridge.value("source")))]),
        ])
        @bridge.resolve(@bridge.checked_invoke(v_adopt.val, [v_h])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "create", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("distinct identity"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_h, "writes"),
          @bridge.list([]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "catalog interruption retains review for explicit retry; prepared work blocks importing and export failure is honest",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_created : Ref[@bridge.V] = Ref(@bridge.missing)
        let mut v_offline : @bridge.V = @bridge.value(false)
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([]),
          @bridge.object([
            (
              "fetch",
              @bridge.value(() => {
                @bridge.promise(() => {
                  if @bridge.truth(v_offline) {
                    return @bridge.invalid(
                      @bridge.checked_construct(@bridge.global("Error"), [
                        @bridge.value("Catalog disconnected"),
                      ]),
                    )
                  }
                  return @bridge.checked_invoke(v_response.val, [
                    @bridge.list([@bridge.checked_invoke(v_agent.val, [])]),
                  ])
                })
              }),
            ),
          ]),
        ])
        @bridge.resolve(@bridge.checked_call(@bridge.get(v_h, "c"), "open", []))
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "edit", [
          @bridge.value("purpose"),
          @bridge.value("Keep original work"),
        ])
        |> ignore
        ({
          v_offline = @bridge.value(true)
          v_offline
        })
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.checked_invoke(v_encoded.val, [
                  @bridge.checked_invoke(v_source.val, []),
                ]),
              ]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("disconnected"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "c"), "state"),
                "portableImport",
              ),
              "creator",
            ),
            "id",
          ),
          @bridge.value("source"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
            "purpose",
          ),
          @bridge.value("Keep original work"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "close", []) |> ignore
        ({
          v_offline = @bridge.value(false)
          v_offline
        })
        |> ignore
        @bridge.resolve(@bridge.checked_call(@bridge.get(v_h, "c"), "open", []))
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "chooseImportBook", [
          @bridge.value("destination-workspace"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "useImportedCreator", []),
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "create", []) |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "save", []) |> ignore
        v_created.val = @bridge.checked_invoke(v_clone, [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "exportSaved", [
            @bridge.get(v_created.val, "id"),
            @bridge.value(() => {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value("Browser blocked the download"),
                ]),
              )
            }),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("blocked the download"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_h, "c"), "tryExample", []),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
              @bridge.checked_invoke(v_file.val, [
                @bridge.checked_invoke(v_encoded.val, [
                  @bridge.checked_invoke(v_source.val, [
                    @bridge.value("different"),
                  ]),
                ]),
              ]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "exportSaved", [
            @bridge.get(v_created.val, "id"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
          v_created.val,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "other-window saves still block saving a portable creator and leave both versions recoverable",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_adopt.val, [v_h])) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "create", []),
          @bridge.value(true),
        ])
        |> ignore
        let v_imported : @bridge.V = @bridge.checked_invoke(v_clone, [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
        ])
        let v_other : @bridge.V = {
          let object_18708 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_18708,
            @bridge.checked_invoke(v_source.val, [@bridge.value("other")]),
          ])
          |> ignore
          @bridge.put(
            object_18708,
            "book",
            {
              let object_18736 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_18736, v_book,
              ])
              |> ignore
              @bridge.put(
                object_18736,
                "workspace_id",
                @bridge.value("destination-workspace"),
              )
              |> ignore
              object_18736
            },
          )
          |> ignore
          object_18708
        }
        let v_external : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.object([
              ("contract", @bridge.value("moondesk.specialist-library.v1")),
              ("records", @bridge.list([v_other])),
            ]),
          ],
        )
        @bridge.checked_call(@bridge.get(v_h, "storage"), "setItem", [
          @bridge.get(v_h, "key"),
          v_external,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "save", []),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "status"),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("another window"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "storage"), "getItem", [
            @bridge.get(v_h, "key"),
          ]),
          v_external,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
          v_imported,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "close", []) |> ignore
        @bridge.resolve(@bridge.checked_call(@bridge.get(v_h, "c"), "open", []))
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "save", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "records"),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "id"),
                    @bridge.get(v_other, "id"),
                  ),
                )
              }),
            ],
          ),
          v_other,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a local variant of an imported creator records its immediate local source without relabeling it as foreign lineage",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
        @bridge.resolve(@bridge.checked_invoke(v_adopt.val, [v_h])) |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "create", []) |> ignore
        @bridge.checked_call(@bridge.get(v_h, "c"), "save", []) |> ignore
        let v_imported : @bridge.V = @bridge.checked_invoke(v_clone, [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "created"),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "forkSaved", [
            @bridge.get(v_imported, "id"),
          ]),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
            "imported_from",
          ),
          @bridge.missing,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "draft"),
              "variant",
            ),
            "source_id",
          ),
          @bridge.get(v_imported, "id"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "create", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(@bridge.get(v_h, "c"), "save", []),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.checked_call(
            @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "records"),
            "find",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "id"),
                    @bridge.get(v_imported, "id"),
                  ),
                )
              }),
            ],
          ),
          v_imported,
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "initial catalog loading cannot race an import adoption or read a file before the builder is ready",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let mut v_release : @bridge.V = @bridge.missing
        let mut v_read : @bridge.V = @bridge.value(false)
        let v_h : @bridge.V = @bridge.checked_invoke(v_setup.val, [
          @bridge.list([]),
          @bridge.object([
            (
              "fetch",
              @bridge.value(() => {
                @bridge.construct(@bridge.global("Promise"), [
                  @bridge.value((v_resolve : @bridge.V) => {
                    ({
                      v_release = v_resolve
                      v_release
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ])
              }),
            ),
          ]),
        ])
        let v_opening : @bridge.V = @bridge.checked_call(
          @bridge.get(v_h, "c"),
          "open",
          [],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_h, "c"), "importCreatorFile", [
              @bridge.object([
                ("size", @bridge.value(1)),
                (
                  "arrayBuffer",
                  @bridge.value(() => {
                    ({
                      v_read = @bridge.value(true)
                      v_read
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ),
              ]),
            ]),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_read,
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_h, "c"), "state"),
            "portableImport",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.checked_invoke(v_release, [
          @bridge.checked_invoke(v_response.val, [
            @bridge.list([@bridge.checked_invoke(v_agent.val, [])]),
          ]),
        ])
        |> ignore
        @bridge.resolve(v_opening) |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(@bridge.get(v_h, "c"), "state"), "loading"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
