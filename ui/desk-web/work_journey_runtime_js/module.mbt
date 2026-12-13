///|
/// ui/rabbita-desk/work-journey-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_panel_groups : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_work_panel_items : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_coding_task_presets : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_merge_task_threads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_position : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_artifacts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_sources : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_result_package : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_file_url : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_download_task_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_task_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_pack_workspace : Ref[@bridge.V] = Ref(@bridge.missing)
  v_work_panel_items.val = @bridge.value((v_active : @bridge.V) => {
    return @bridge.alternative(
      @bridge.call(v_panel_groups.val, "find", [
        @bridge.value((v_group : @bridge.V) => {
          @bridge.call(v_group, "some", [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_575 : @bridge.V = arg_0
              let v_id : @bridge.V = @bridge.get(group_575, "0")
              @bridge.value(@bridge.equal(v_id, v_active))
            }),
          ])
        }),
      ]),
      () => @bridge.get(v_panel_groups.val, @bridge.text(@bridge.value(0))),
    )
  })
  v_task_draft.val = @bridge.value((
    v_prompt : @bridge.V,
    v_kind : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_title : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_text : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(v_prompt, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    return @bridge.object([
      ("prompt", v_text),
      (
        "kind",
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("code"))),
          ) {
          @bridge.value("code")
        } else {
          @bridge.value("document")
        },
      ),
      (
        "title",
        @bridge.alternative(v_title, () => {
          @bridge.call(
            @bridge.get(
              @bridge.call(v_text, "split", [@bridge.value("\n")]),
              @bridge.text(@bridge.value(0)),
            ),
            "slice",
            [@bridge.value(0), @bridge.value(72)],
          )
        }),
      ),
    ])
  })
  // it, including an unsent draft, without replacing newer server messages.
  v_merge_task_threads.val = @bridge.value((
    v_remote : @bridge.V,
    v_local : @bridge.V,
  ) => {
    let v_saved : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.call(v_local, "map", [
        @bridge.value((v_thread : @bridge.V) => {
          @bridge.list([@bridge.get(v_thread, "id"), v_thread])
        }),
      ]),
    ])
    let v_merged : @bridge.V = @bridge.call(v_remote, "map", [
      @bridge.value((v_thread : @bridge.V) => {
        let object_1743 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_1743, v_thread])
        |> ignore
        @bridge.put(
          object_1743,
          "position",
          @bridge.alternative(
            @bridge.get(
              @bridge.call(v_saved, "get", [@bridge.get(v_thread, "id")]),
              "position",
            ),
            () => @bridge.get(v_thread, "position"),
          ),
        )
        |> ignore
        object_1743
      }),
    ])
    let v_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.call(v_merged, "map", [
        @bridge.value((v_thread : @bridge.V) => @bridge.get(v_thread, "id")),
      ]),
    ])
    return @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_merged]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_local, "filter", [
              @bridge.value((v_thread : @bridge.V) => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_ids, "has", [@bridge.get(v_thread, "id")]),
                  ),
                )
              }),
            ]),
          ]),
        ]),
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_b, "position"), "updated_at"),
                  () => @bridge.get(v_b, "updated_at"),
                ),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_a, "position"), "updated_at"),
                  () => @bridge.get(v_a, "updated_at"),
                ),
              ]),
            ),
          )
        }),
      ],
    )
  })
  v_task_position.val = @bridge.value((v_state : @bridge.V, arg_1 : @bridge.V) => {
    let v_previous : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    return {
      let object_2126 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_2126, v_previous])
      |> ignore
      @bridge.put(
        object_2126,
        "title",
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_state, "work_title"), () => {
            @bridge.get(v_previous, "title")
          }),
          () => @bridge.value(""),
        ),
      )
      |> ignore
      @bridge.put(
        object_2126,
        "prompt",
        @bridge.alternative(@bridge.get(v_state, "request_prompt"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      @bridge.put(
        object_2126,
        "status",
        @bridge.alternative(@bridge.get(v_state, "request_status"), () => {
          @bridge.value("ready")
        }),
      )
      |> ignore
      @bridge.put(
        object_2126,
        "cursor",
        @bridge.alternative(@bridge.get(v_state, "chat_revision"), () => {
          @bridge.value("start")
        }),
      )
      |> ignore
      @bridge.put(
        object_2126,
        "files",
        @bridge.alternative(@bridge.get(v_state, "task_files"), () => {
          @bridge.list([])
        }),
      )
      |> ignore
      @bridge.put(
        object_2126,
        "context",
        @bridge.alternative(@bridge.get(v_state, "task_context"), () => {
          @bridge.list([])
        }),
      )
      |> ignore
      @bridge.put(
        object_2126,
        "materials",
        @bridge.alternative(@bridge.get(v_state, "task_materials"), () => {
          @bridge.list([])
        }),
      )
      |> ignore
      @bridge.put(
        object_2126,
        "directory",
        @bridge.alternative(@bridge.get(v_state, "current_directory"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      @bridge.put(
        object_2126,
        "filter",
        @bridge.alternative(@bridge.get(v_state, "directory_filter"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      @bridge.put(
        object_2126,
        "document",
        @bridge.alternative(@bridge.get(v_state, "selected_document"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      object_2126
    }
  })
  v_task_artifacts.val = @bridge.value((v_thread : @bridge.V) => {
    let v_files : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for
      item_2640 in @bridge.entries(
        @bridge.alternative(@bridge.get(v_thread, "chat"), () => {
          @bridge.list([])
        }),
      ) {
      let v_entry : @bridge.V = item_2640
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.value("artifact_ref"),
                  @bridge.value("background_result"),
                ]),
                "includes",
                [@bridge.get(v_entry, "role")],
              ),
            ),
          ),
        ) {
        continue
      }
      match
        @bridge.attempt(() => {
          let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_value : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "parse",
            [@bridge.get(v_entry, "content")],
          )
          v_path.val = @bridge.alternative(
            @bridge.get(v_value, "workspace_path"),
            () => @bridge.get(v_value, "path"),
          )
          if @bridge.truth(v_path.val) {
            @bridge.call(v_files, "set", [
              v_path.val,
              @bridge.object([
                ("path", v_path.val),
                (
                  "title",
                  @bridge.alternative(
                    @bridge.alternative(@bridge.get(v_value, "label"), () => {
                      @bridge.get(v_value, "title")
                    }),
                    () => {
                      @bridge.call(
                        @bridge.call(v_path.val, "split", [@bridge.value("/")]),
                        "pop",
                        [],
                      )
                    },
                  ),
                ),
              ]),
            ])
            |> ignore
          }
          for
            item_2978 in @bridge.entries(
              @bridge.alternative(@bridge.get(v_value, "output_paths"), () => {
                @bridge.list([])
              }),
            ) {
            let v_output : @bridge.V = item_2978
            @bridge.call(v_files, "set", [
              v_output,
              @bridge.object([
                ("path", v_output),
                (
                  "title",
                  @bridge.call(
                    @bridge.call(v_output, "split", [@bridge.value("/")]),
                    "pop",
                    [],
                  ),
                ),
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
    }
    return @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_files, "values", []),
        ]),
      ]),
    )
  })
  v_task_sources.val = @bridge.value((v_thread : @bridge.V) => {
    let v_sources : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.call(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_thread, "position"), "files"),
          () => @bridge.list([]),
        ),
        "map",
        [
          @bridge.value((v_path : @bridge.V) => {
            @bridge.list([
              v_path,
              @bridge.object([
                ("path", v_path),
                (
                  "title",
                  @bridge.call(
                    @bridge.call(v_path, "split", [@bridge.value("/")]),
                    "pop",
                    [],
                  ),
                ),
                ("kind", @bridge.value("workspace")),
              ]),
            ])
          }),
        ],
      ),
    ])
    for
      item_3322 in @bridge.entries(
        @bridge.alternative(@bridge.get(v_thread, "chat"), () => {
          @bridge.list([])
        }),
      ) {
      let v_entry : @bridge.V = item_3322
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_entry, "role"),
              @bridge.value("source_ref"),
            ),
          ),
        ) {
        continue
      }
      match
        @bridge.attempt(() => {
          let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_value : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "parse",
            [@bridge.get(v_entry, "content")],
          )
          v_path.val = @bridge.alternative(
            @bridge.alternative(@bridge.get(v_value, "workspace_path"), () => {
              @bridge.get(v_value, "path")
            }),
            () => @bridge.get(v_value, "url"),
          )
          if @bridge.truth(v_path.val) {
            @bridge.call(v_sources, "set", [
              v_path.val,
              @bridge.object([
                ("path", v_path.val),
                (
                  "title",
                  @bridge.alternative(@bridge.get(v_value, "label"), () => {
                    @bridge.call(
                      @bridge.call(v_path.val, "split", [@bridge.value("/")]),
                      "pop",
                      [],
                    )
                  }),
                ),
                (
                  "kind",
                  if @bridge.truth(@bridge.get(v_value, "url")) {
                    @bridge.value("web")
                  } else {
                    @bridge.value("workspace")
                  },
                ),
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
    }
    return @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_sources, "values", []),
        ]),
      ]),
    )
  })
  v_task_result_package.val = @bridge.value((
    v_state : @bridge.V,
    v_bundle : @bridge.V,
    v_thread : @bridge.V,
  ) => {
    return @bridge.object([
      ("contract", @bridge.value("moondesk.work-package.v1")),
      ("title", @bridge.get(v_bundle, "title")),
      (
        "workspace",
        @bridge.alternative(@bridge.get(v_state, "workspace"), () => {
          @bridge.value("")
        }),
      ),
      (
        "selected_document",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_bundle, "artifacts"),
                @bridge.text(@bridge.value(0)),
              ),
              "path",
            ),
            () => @bridge.get(v_thread, "document"),
          ),
          () => @bridge.value(""),
        ),
      ),
      (
        "chat",
        @bridge.alternative(@bridge.get(v_thread, "chat"), () => {
          @bridge.list([])
        }),
      ),
      (
        "conversations",
        if @bridge.truth(v_thread) {
          @bridge.list([v_thread])
        } else {
          @bridge.list([])
        },
      ),
      ("runs", @bridge.list([v_bundle])),
      ("sources", @bridge.invoke(v_task_sources.val, [v_thread])),
      ("reviews", @bridge.list([])),
      ("warnings", @bridge.list([])),
    ])
  })
  v_task_file_url.val = @bridge.value((
    v_workspace_id : @bridge.V,
    v_path : @bridge.V,
  ) => {
    return @bridge.value(
      "/api/workspaces/" +
      @bridge.text(
        @bridge.invoke(@bridge.global("encodeURIComponent"), [v_workspace_id]),
      ) +
      "/file/" +
      @bridge.text(
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.global("String"), [v_path]),
              "split",
              [@bridge.value("/")],
            ),
            "map",
            [@bridge.global("encodeURIComponent")],
          ),
          "join",
          [@bridge.value("/")],
        ),
      ) +
      "",
    )
  })
  v_download_task_file.val = @bridge.value((
    v_workspace_id : @bridge.V,
    v_file : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.checked_invoke(v_task_file_url.val, [
            v_workspace_id,
            @bridge.get(v_file, "path"),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("This output could not be downloaded. Try again."),
          ]),
        )
      }
      let v_url : @bridge.V = @bridge.checked_call(
        @bridge.global("URL"),
        "createObjectURL",
        [@bridge.resolve(@bridge.checked_call(v_response, "blob", []))],
      )
      let v_link : @bridge.V = @bridge.checked_call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("a")],
      )
      @bridge.put(v_link, "href", v_url) |> ignore
      @bridge.put(
        v_link,
        "download",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.checked_call(
              @bridge.checked_call(@bridge.get(v_file, "path"), "split", [
                @bridge.value("/"),
              ]),
              "pop",
              [],
            ),
            () => @bridge.get(v_file, "title"),
          ),
          () => @bridge.value("output"),
        ),
      )
      |> ignore
      @bridge.checked_call(
        @bridge.get(@bridge.global("document"), "body"),
        "append",
        [v_link],
      )
      |> ignore
      @bridge.checked_call(v_link, "click", []) |> ignore
      @bridge.checked_invoke(@bridge.global("setTimeout"), [
        @bridge.value(() => {
          @bridge.call(v_link, "remove", []) |> ignore
          @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
          |> ignore
          @bridge.missing
        }),
        @bridge.value(1000),
      ])
      |> ignore
      @bridge.missing
    })
  })
  v_render_task_draft.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_4845 : @bridge.V = arg_0
    let v_draft : @bridge.V = @bridge.get(group_4845, "draft")
    let v_workspace : @bridge.V = @bridge.get(group_4845, "workspace")
    let v_on_continue : @bridge.V = @bridge.get(group_4845, "onContinue")
    let v_on_preset : @bridge.V = @bridge.get(group_4845, "onPreset")
    let v_on_kind_change : @bridge.V = @bridge.get(group_4845, "onKindChange")
    let v_el : @bridge.V = @bridge.get(group_4845, "el")
    let v_form : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("form"),
      @bridge.value("task-start-form"),
    ])
    let v_label : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("label"),
      @bridge.value(""),
      @bridge.value("What do you want to produce?"),
    ])
    let v_input : @bridge.V = @bridge.invoke(v_el, [@bridge.value("textarea")])
    @bridge.put(v_input, "name", @bridge.value("goal")) |> ignore
    @bridge.put(v_input, "rows", @bridge.value(3)) |> ignore
    @bridge.put(
      v_input,
      "value",
      @bridge.alternative(@bridge.get(v_draft, "prompt"), () => {
        @bridge.value("")
      }),
    )
    |> ignore
    @bridge.put(
      v_input,
      "placeholder",
      @bridge.value("Describe a result, a change, or a question…"),
    )
    |> ignore
    @bridge.call(v_label, "append", [v_input]) |> ignore
    let v_tools : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("div"),
      @bridge.value("task-start-controls"),
    ])
    let v_mode : @bridge.V = @bridge.invoke(v_el, [@bridge.value("select")])
    @bridge.call(v_mode, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Working view"),
    ])
    |> ignore
    for
      item_5340 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("document"),
            @bridge.value("Book · documents & research"),
          ]),
          @bridge.list([
            @bridge.value("code"),
            @bridge.value("Code · software"),
          ]),
        ]),
      ) {
      let group_5351 : @bridge.V = item_5340
      let v_value : @bridge.V = @bridge.get(group_5351, "0")
      let v_text : @bridge.V = @bridge.get(group_5351, "1")
      let v_option : @bridge.V = @bridge.invoke(v_el, [
        @bridge.value("option"),
        @bridge.value(""),
        v_text,
      ])
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.call(v_mode, "append", [v_option]) |> ignore
    }
    @bridge.put(
      v_mode,
      "value",
      @bridge.alternative(@bridge.get(v_draft, "kind"), () => {
        @bridge.value("document")
      }),
    )
    |> ignore
    let v_next : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("button"),
      @bridge.value("primary-button"),
      @bridge.value("Continue"),
    ])
    @bridge.put(v_next, "type", @bridge.value("submit")) |> ignore
    @bridge.put(
      v_next,
      "disabled",
      @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace)), () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.get(v_input, "value"), "trim", []),
          ),
        )
      }),
    )
    |> ignore
    @bridge.call(v_input, "addEventListener", [
      @bridge.value("input"),
      @bridge.value(() => {
        @bridge.put(v_draft, "prompt", @bridge.get(v_input, "value")) |> ignore
        @bridge.put(
          v_next,
          "disabled",
          @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_input, "value"), "trim", []),
              ),
            )
          }),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_mode, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        @bridge.put(v_draft, "kind", @bridge.get(v_mode, "value")) |> ignore
        @bridge.invoke_if(v_on_kind_change, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_tools, "append", [v_mode, v_next]) |> ignore
    @bridge.call(v_form, "append", [v_label, v_tools]) |> ignore
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_next, "disabled"))),
          ) {
          @bridge.invoke(v_on_continue, [
            @bridge.invoke(v_task_draft.val, [
              @bridge.get(v_input, "value"),
              @bridge.get(v_mode, "value"),
              @bridge.get(v_draft, "title"),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    let v_presets : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("div"),
      @bridge.value("task-start-presets"),
    ])
    for item_6185 in @bridge.entries(v_coding_task_presets.val) {
      let v_preset : @bridge.V = item_6185
      let v_button : @bridge.V = @bridge.invoke(v_el, [
        @bridge.value("button"),
        @bridge.value("task-start-preset"),
        @bridge.get(v_preset, "title"),
      ])
      @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
      @bridge.call(v_button, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => @bridge.invoke(v_on_preset, [v_preset])),
      ])
      |> ignore
      @bridge.call(v_presets, "append", [v_button]) |> ignore
    }
    let v_root : @bridge.V = @bridge.invoke(v_el, [
      @bridge.value("div"),
      @bridge.value("task-start-draft"),
    ])
    @bridge.call(v_root, "append", [v_form]) |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_draft, "kind"), @bridge.value("code")),
        ),
      ) {
      @bridge.call(v_root, "append", [v_presets]) |> ignore
    }
    return v_root
  })
  // not replace the user's MoonDesk conversation or its drafts.
  v_install_pack_workspace.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_6722 : @bridge.V = arg_0
    let v_on_results : @bridge.V = @bridge.get(group_6722, "onResults")
    let v_on_attach : @bridge.V = @bridge.get(group_6722, "onAttach")
    let v_get_origin : @bridge.V = @bridge.get(group_6722, "getOrigin")
    let v_on_return : @bridge.V = @bridge.get(group_6722, "onReturn")
    let v_on_import : @bridge.V = @bridge.get(group_6722, "onImport")
    let mut v_surface : @bridge.V = @bridge.null_value
    let mut v_opener : @bridge.V = @bridge.null_value
    let mut v_catalog : @bridge.V = @bridge.null_value
    let v_close : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
      let v_restore : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.value(true)
      })
      if @bridge.truth(@bridge.value(!@bridge.truth(v_surface))) {
        return @bridge.missing
      }
      if @bridge.truth(v_catalog) {
        @bridge.put(v_catalog, "inert", @bridge.value(false)) |> ignore
      }
      ({
        v_catalog = @bridge.null_value
        v_catalog
      })
      |> ignore
      @bridge.method_if(v_surface, "remove", []) |> ignore
      ({
        v_surface = @bridge.null_value
        v_surface
      })
      |> ignore
      if @bridge.truth(
          @bridge.and_then(v_restore, () => @bridge.get(v_opener, "isConnected")),
        ) {
        @bridge.call(v_opener, "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
      }
      ({
        v_opener = @bridge.null_value
        v_opener
      })
      |> ignore
      @bridge.missing
    })
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        let v_origin : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_link : @bridge.V = @bridge.method_if(
          @bridge.get(v_event, "target"),
          "closest",
          [
            @bridge.value(
              "a[data-testid=\"pack-open\"], a[data-testid=\"template-start\"]",
            ),
          ],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(@bridge.value(!@bridge.truth(v_link)), () => {
                      @bridge.get(v_event, "metaKey")
                    }),
                    () => @bridge.get(v_event, "ctrlKey"),
                  ),
                  () => @bridge.get(v_event, "shiftKey"),
                ),
                () => @bridge.get(v_event, "altKey"),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_event, "button"),
                    @bridge.value(0),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.get(v_link, "href"),
          @bridge.get(@bridge.global("location"), "href"),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_url, "origin"),
                  @bridge.get(@bridge.global("location"), "origin"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_url, "pathname"), "startsWith", [
                      @bridge.value("/pack-apps/"),
                    ]),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.invoke(v_close, [@bridge.value(false)]) |> ignore
        ({
          v_opener = v_link
          v_opener
        })
        |> ignore
        ({
          v_catalog = @bridge.call(v_link, "closest", [
            @bridge.value(".pack-home-main"),
          ])
          v_catalog
        })
        |> ignore
        if @bridge.truth(v_catalog) {
          @bridge.put(v_catalog, "inert", @bridge.value(true)) |> ignore
        }
        v_origin.val = @bridge.invoke_if(v_get_origin, [])
        let v_book : @bridge.V = @bridge.alternative(
          @bridge.get(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value(
                ".work-book-switcher summary > span:not(.moon-icon)",
              ),
            ]),
            "textContent",
          ),
          () => @bridge.value("MoonBook"),
        )
        let v_title : @bridge.V = @bridge.alternative(
          @bridge.alternative(
            @bridge.get(
              @bridge.method_if(
                @bridge.call(v_link, "closest", [
                  @bridge.value("article, .pack-inspector"),
                ]),
                "querySelector",
                [@bridge.value("h2,h3")],
              ),
              "textContent",
            ),
            () => {
              @bridge.method_if(
                @bridge.call(v_link, "getAttribute", [
                  @bridge.value("aria-label"),
                ]),
                "replace",
                [
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^(Open |打开 )"),
                    @bridge.value(""),
                  ]),
                  @bridge.value(""),
                ],
              )
            },
          ),
          () => @bridge.value("App"),
        )
        let v_el : @bridge.V = @bridge.value((
          v_tag : @bridge.V,
          arg_1 : @bridge.V,
        ) => {
          let v_text : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.value("")
          })
          let v_node : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [v_tag],
          )
          @bridge.put(v_node, "textContent", v_text) |> ignore
          return v_node
        })
        ({
          v_surface = @bridge.invoke(v_el, [@bridge.value("section")])
          v_surface
        })
        |> ignore
        @bridge.put(v_surface, "className", @bridge.value("pack-app-workspace"))
        |> ignore
        @bridge.call(v_surface, "setAttribute", [
          @bridge.value("aria-label"),
          v_title,
        ])
        |> ignore
        let v_header : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("header"),
        ])
        let v_back : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("button"),
          @bridge.value("← Packs"),
        ])
        @bridge.put(v_back, "type", @bridge.value("button")) |> ignore
        @bridge.call(v_back, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("Back to Packs"),
        ])
        |> ignore
        @bridge.call(v_back, "addEventListener", [
          @bridge.value("click"),
          v_close,
        ])
        |> ignore
        let v_identity : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("strong"),
          v_title,
        ])
        @bridge.put(v_identity, "title", v_title) |> ignore
        let v_context : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("span"),
          @bridge.alternative(@bridge.get(v_origin.val, "title"), () => v_book),
        ])
        @bridge.put(
          @bridge.get(v_identity, "dataset"),
          "i18nScope",
          @bridge.value("content"),
        )
        |> ignore
        if @bridge.truth(@bridge.get(v_origin.val, "title")) {
          @bridge.put(
            @bridge.get(v_context, "dataset"),
            "i18nScope",
            @bridge.value("content"),
          )
          |> ignore
        }
        @bridge.put(
          v_context,
          "title",
          @bridge.value(
            "" +
            @bridge.text(v_book) +
            " · " +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_origin.val, "title"), () => {
                @bridge.value("New task")
              }),
            ) +
            "",
          ),
        )
        |> ignore
        let v_return_task : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("button"),
          @bridge.value("Return to task"),
        ])
        @bridge.put(v_return_task, "type", @bridge.value("button")) |> ignore
        @bridge.call(v_return_task, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_close, []) |> ignore
            @bridge.invoke_if(v_on_return, [v_origin.val]) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        let v_attach : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("button"),
          @bridge.value("Attach file…"),
        ])
        @bridge.put(v_attach, "type", @bridge.value("button")) |> ignore
        @bridge.put(
          v_attach,
          "title",
          @bridge.value("Return to this book and choose a saved output"),
        )
        |> ignore
        @bridge.call(v_attach, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_close, []) |> ignore
            @bridge.invoke(v_on_attach, []) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        let v_results : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("button"),
          @bridge.value("Results"),
        ])
        @bridge.put(v_results, "type", @bridge.value("button")) |> ignore
        @bridge.call(v_results, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.invoke(v_close, []) |> ignore
            @bridge.invoke(v_on_results, []) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        let v_external : @bridge.V = @bridge.invoke(v_el, [
          @bridge.value("a"),
          @bridge.value("↗"),
        ])
        @bridge.put(v_external, "href", @bridge.get(v_url, "href")) |> ignore
        @bridge.put(v_external, "target", @bridge.value("_blank")) |> ignore
        @bridge.put(v_external, "rel", @bridge.value("noopener")) |> ignore
        @bridge.call(v_external, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value(
            "Open " + @bridge.text(v_title) + " in a separate window",
          ),
        ])
        |> ignore
        @bridge.call(v_header, "append", [
          v_back, v_identity, v_context, v_return_task, v_attach, v_results, v_external,
        ])
        |> ignore
        let v_frame : @bridge.V = @bridge.invoke(v_el, [@bridge.value("iframe")])
        @bridge.put(v_frame, "src", @bridge.get(v_url, "href")) |> ignore
        @bridge.put(v_frame, "title", v_title) |> ignore
        @bridge.call(v_surface, "append", [v_header, v_frame]) |> ignore
        @bridge.call(
          @bridge.get(@bridge.global("document"), "body"),
          "append",
          [v_surface],
        )
        |> ignore
        @bridge.call(v_back, "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.call(@bridge.get(v_url, "pathname"), "includes", [
              @bridge.value("/moonfish/"),
            ]),
          ) {
          @bridge.put(v_attach, "textContent", @bridge.value("Use output…"))
          |> ignore
          let v_old_attach : @bridge.V = @bridge.call(v_attach, "cloneNode", [
            @bridge.value(true),
          ])
          @bridge.call(v_attach, "replaceWith", [v_old_attach]) |> ignore
          @bridge.call(v_old_attach, "addEventListener", [
            @bridge.value("click"),
            @bridge.value(() => {
              @bridge.promise(() => {
                let v_host : @bridge.V = v_surface
                @bridge.checked_method_if(
                  @bridge.checked_call(v_host, "querySelector", [
                    @bridge.value(".pack-output-picker"),
                  ]),
                  "remove",
                  [],
                )
                |> ignore
                let v_picker : @bridge.V = @bridge.checked_invoke(v_el, [
                  @bridge.value("section"),
                ])
                @bridge.put(
                  v_picker,
                  "className",
                  @bridge.value("pack-output-picker"),
                )
                |> ignore
                @bridge.checked_call(v_picker, "setAttribute", [
                  @bridge.value("aria-label"),
                  @bridge.value("App outputs"),
                ])
                |> ignore
                let v_status : @bridge.V = @bridge.checked_invoke(v_el, [
                  @bridge.value("p"),
                  @bridge.value("Loading outputs…"),
                ])
                @bridge.checked_call(v_status, "setAttribute", [
                  @bridge.value("role"),
                  @bridge.value("status"),
                ])
                |> ignore
                @bridge.checked_call(v_picker, "append", [v_status]) |> ignore
                @bridge.checked_call(v_host, "append", [v_picker]) |> ignore
                match
                  @bridge.attempt_async(() => {
                    let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
                    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
                    let v_api : @bridge.V = @bridge.checked_construct(
                      @bridge.global("URL"),
                      [@bridge.value("apps/moonfish/api/v1/"), v_url],
                    )
                    let v_response : @bridge.V = @bridge.resolve(
                      @bridge.checked_invoke(@bridge.global("fetch"), [
                        @bridge.checked_construct(@bridge.global("URL"), [
                          @bridge.value("bootstrap"),
                          v_api,
                        ]),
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
                              "Outputs could not be loaded. Try again.",
                            ),
                          ]),
                        ),
                      )
                    }
                    let v_payload : @bridge.V = @bridge.resolve(
                      @bridge.checked_call(v_response, "json", []),
                    )
                    v_files.val = @bridge.checked_call(
                      @bridge.checked_call(
                        @bridge.alternative(@bridge.get(v_payload, "files"), () => {
                          @bridge.list([])
                        }),
                        "filter",
                        [
                          @bridge.value((v_file : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_file, "kind"),
                                @bridge.value("export"),
                              ),
                            )
                          }),
                        ],
                      ),
                      "sort",
                      [
                        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                          @bridge.call(
                            @bridge.invoke(@bridge.global("String"), [
                              @bridge.alternative(@bridge.get(v_b, "created"), () => {
                                @bridge.value("")
                              }),
                            ]),
                            "localeCompare",
                            [
                              @bridge.invoke(@bridge.global("String"), [
                                @bridge.alternative(
                                  @bridge.get(v_a, "created"),
                                  () => @bridge.value(""),
                                ),
                              ]),
                            ],
                          )
                        }),
                      ],
                    )
                    let mut v_current_ids : @bridge.V = @bridge.checked_construct(
                      @bridge.global("Set"),
                      [],
                    )
                    match
                      @bridge.attempt(() => {
                        ({
                          v_current_ids = @bridge.construct(
                            @bridge.global("Set"),
                            [
                              @bridge.call(
                                @bridge.list(
                                  @bridge.spread([
                                    @bridge.call(
                                      @bridge.global("Array"),
                                      "from",
                                      [
                                        @bridge.call(
                                          @bridge.get(
                                            v_frame, "contentDocument",
                                          ),
                                          "querySelectorAll",
                                          [
                                            @bridge.value(
                                              ".answer-result-file[data-preview-file]",
                                            ),
                                          ],
                                        ),
                                      ],
                                    ),
                                  ]),
                                ),
                                "map",
                                [
                                  @bridge.value((v_button : @bridge.V) => {
                                    @bridge.get(
                                      @bridge.get(v_button, "dataset"),
                                      "previewFile",
                                    )
                                  }),
                                ],
                              ),
                            ],
                          )
                          v_current_ids
                        })
                        |> ignore
                        None
                      }) {
                      Ok(Some(result)) => return Some(result)
                      Ok(None) => ()
                      Err(_) => ()
                    }
                    let v_current : @bridge.V = @bridge.checked_call(
                      v_files.val,
                      "filter",
                      [
                        @bridge.value((v_file : @bridge.V) => {
                          @bridge.call(v_current_ids, "has", [
                            @bridge.get(v_file, "id"),
                          ])
                        }),
                      ],
                    )
                    @bridge.put(
                      v_status,
                      "textContent",
                      if @bridge.truth(@bridge.get(v_files.val, "length")) {
                        if @bridge.truth(@bridge.get(v_current, "length")) {
                          @bridge.value("This conversation’s outputs")
                        } else {
                          @bridge.value("Recent outputs")
                        }
                      } else {
                        @bridge.value(
                          "No outputs yet. Create a result in the app first.",
                        )
                      },
                    )
                    |> ignore
                    let v_search : @bridge.V = @bridge.checked_invoke(v_el, [
                      @bridge.value("input"),
                    ])
                    @bridge.put(v_search, "type", @bridge.value("search"))
                    |> ignore
                    @bridge.put(
                      v_search,
                      "placeholder",
                      @bridge.value("Find an output"),
                    )
                    |> ignore
                    @bridge.checked_call(v_search, "setAttribute", [
                      @bridge.value("aria-label"),
                      @bridge.value("Find an app output"),
                    ])
                    |> ignore
                    let v_list : @bridge.V = @bridge.checked_invoke(v_el, [
                      @bridge.value("div"),
                    ])
                    let mut v_show_all : @bridge.V = @bridge.value(
                      !@bridge.truth(@bridge.get(v_current, "length")),
                    )
                    let mut v_limit : @bridge.V = @bridge.value(20)
                    @bridge.checked_call(v_picker, "append", [v_search, v_list])
                    |> ignore
                    v_draw.val = @bridge.value(() => {
                      @bridge.call(v_list, "replaceChildren", []) |> ignore
                      let v_query : @bridge.V = @bridge.call(
                        @bridge.call(
                          @bridge.get(v_search, "value"),
                          "toLocaleLowerCase",
                          [],
                        ),
                        "trim",
                        [],
                      )
                      let v_matches : @bridge.V = @bridge.call(
                        if @bridge.truth(
                            @bridge.alternative(v_query, () => v_show_all),
                          ) {
                          v_files.val
                        } else {
                          v_current
                        },
                        "filter",
                        [
                          @bridge.value((v_file : @bridge.V) => {
                            @bridge.alternative(
                              @bridge.value(!@bridge.truth(v_query)),
                              () => {
                                @bridge.call(
                                  @bridge.call(
                                    @bridge.get(v_file, "name"),
                                    "toLocaleLowerCase",
                                    [],
                                  ),
                                  "includes",
                                  [v_query],
                                )
                              },
                            )
                          }),
                        ],
                      )
                      for
                        item_11646 in @bridge.entries(
                          @bridge.call(v_matches, "slice", [
                            @bridge.value(0),
                            v_limit,
                          ]),
                        ) {
                        let v_file : @bridge.V = item_11646
                        let v_use : @bridge.V = @bridge.invoke(v_el, [
                          @bridge.value("button"),
                          @bridge.alternative(@bridge.get(v_file, "name"), () => {
                            @bridge.get(v_file, "id")
                          }),
                        ])
                        @bridge.put(v_use, "type", @bridge.value("button"))
                        |> ignore
                        @bridge.put(
                          v_use,
                          "title",
                          @bridge.value(
                            "" +
                            @bridge.text(@bridge.get(v_file, "name")) +
                            " · " +
                            @bridge.text(
                              @bridge.alternative(
                                @bridge.get(v_file, "created"),
                                () => @bridge.value(""),
                              ),
                            ) +
                            "",
                          ),
                        )
                        |> ignore
                        @bridge.call(v_use, "addEventListener", [
                          @bridge.value("click"),
                          @bridge.value(() => {
                            @bridge.promise(() => {
                              @bridge.put(
                                v_use,
                                "disabled",
                                @bridge.value(true),
                              )
                              |> ignore
                              @bridge.put(
                                v_status,
                                "textContent",
                                @bridge.value("Adding to task…"),
                              )
                              |> ignore
                              match
                                @bridge.attempt_async(() => {
                                  let v_blob : Ref[@bridge.V] = Ref(
                                    @bridge.missing,
                                  )
                                  let v_download : @bridge.V = @bridge.resolve(
                                    @bridge.checked_invoke(
                                      @bridge.global("fetch"),
                                      [
                                        @bridge.checked_construct(
                                          @bridge.global("URL"),
                                          [
                                            @bridge.value(
                                              "files/" +
                                              @bridge.text(
                                                @bridge.checked_invoke(
                                                  @bridge.global(
                                                    "encodeURIComponent",
                                                  ),
                                                  [@bridge.get(v_file, "id")],
                                                ),
                                              ) +
                                              "",
                                            ),
                                            v_api,
                                          ],
                                        ),
                                      ],
                                    ),
                                  )
                                  if @bridge.truth(
                                      @bridge.value(
                                        !@bridge.truth(
                                          @bridge.get(v_download, "ok"),
                                        ),
                                      ),
                                    ) {
                                    return Some(
                                      @bridge.invalid(
                                        @bridge.checked_construct(
                                          @bridge.global("Error"),
                                          [
                                            @bridge.value(
                                              "This output could not be read.",
                                            ),
                                          ],
                                        ),
                                      ),
                                    )
                                  }
                                  v_blob.val = @bridge.resolve(
                                    @bridge.checked_call(v_download, "blob", []),
                                  )
                                  let v_content : @bridge.V = @bridge.resolve(
                                    @bridge.checked_construct(
                                      @bridge.global("Promise"),
                                      [
                                        @bridge.value((
                                          v_resolve : @bridge.V,
                                          v_reject : @bridge.V,
                                        ) => {
                                          let v_reader : @bridge.V = @bridge.construct(
                                            @bridge.global("FileReader"),
                                            [],
                                          )
                                          @bridge.put(
                                            v_reader,
                                            "onload",
                                            @bridge.value(() => {
                                              @bridge.invoke(v_resolve, [
                                                @bridge.get(v_reader, "result"),
                                              ])
                                            }),
                                          )
                                          |> ignore
                                          @bridge.put(
                                            v_reader, "onerror", v_reject,
                                          )
                                          |> ignore
                                          @bridge.call(
                                            v_reader,
                                            "readAsDataURL",
                                            [v_blob.val],
                                          )
                                          |> ignore
                                          @bridge.missing
                                        }),
                                      ],
                                    ),
                                  )
                                  if @bridge.truth(
                                      @bridge.value(
                                        !@bridge.equal(v_surface, v_host),
                                      ),
                                    ) {
                                    return Some(@bridge.missing)
                                  }
                                  @bridge.resolve(
                                    @bridge.checked_invoke(v_on_import, [
                                      v_origin.val,
                                      @bridge.object([
                                        ("name", @bridge.get(v_file, "name")),
                                        (
                                          "media_type",
                                          @bridge.get(v_blob.val, "type"),
                                        ),
                                        ("content", v_content),
                                      ]),
                                    ]),
                                  )
                                  |> ignore
                                  if @bridge.truth(
                                      @bridge.value(
                                        @bridge.equal(v_surface, v_host),
                                      ),
                                    ) {
                                    @bridge.checked_invoke(v_close, [])
                                    |> ignore
                                  }
                                  None
                                }) {
                                Ok(Some(result)) => return result
                                Ok(None) => ()
                                Err(failure) => {
                                  let v_error : @bridge.V = failure
                                  @bridge.put(
                                    v_status,
                                    "textContent",
                                    @bridge.alternative(
                                      @bridge.get(v_error, "message"),
                                      () => {
                                        @bridge.value(
                                          "The output could not be added. Try again.",
                                        )
                                      },
                                    ),
                                  )
                                  |> ignore
                                  @bridge.put(
                                    v_use,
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
                        |> ignore
                        @bridge.call(v_list, "append", [v_use]) |> ignore
                      }
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_matches, "length"),
                              v_limit,
                              ">",
                            ),
                          ),
                        ) {
                        let v_more : @bridge.V = @bridge.invoke(v_el, [
                          @bridge.value("button"),
                          @bridge.value("Show more"),
                        ])
                        @bridge.put(v_more, "type", @bridge.value("button"))
                        |> ignore
                        @bridge.put(
                          v_more,
                          "onclick",
                          @bridge.value(() => {
                            ({
                              v_limit = @bridge.add(v_limit, @bridge.value(20))
                              v_limit
                            })
                            |> ignore
                            @bridge.invoke(v_draw.val, []) |> ignore
                            @bridge.missing
                          }),
                        )
                        |> ignore
                        @bridge.call(v_list, "append", [v_more]) |> ignore
                      }
                      @bridge.missing
                    })
                    @bridge.put(
                      v_search,
                      "oninput",
                      @bridge.value(() => {
                        ({
                          v_limit = @bridge.value(20)
                          v_limit
                        })
                        |> ignore
                        @bridge.invoke(v_draw.val, []) |> ignore
                        @bridge.missing
                      }),
                    )
                    |> ignore
                    if @bridge.truth(@bridge.get(v_current, "length")) {
                      let v_all : @bridge.V = @bridge.checked_invoke(v_el, [
                        @bridge.value("button"),
                        @bridge.value("Browse all outputs"),
                      ])
                      @bridge.put(v_all, "type", @bridge.value("button"))
                      |> ignore
                      @bridge.put(
                        v_all,
                        "onclick",
                        @bridge.value(() => {
                          ({
                            v_show_all = @bridge.value(true)
                            v_show_all
                          })
                          |> ignore
                          @bridge.put(
                            v_status,
                            "textContent",
                            @bridge.value("Recent outputs"),
                          )
                          |> ignore
                          @bridge.call(v_all, "remove", []) |> ignore
                          @bridge.invoke(v_draw.val, []) |> ignore
                          @bridge.missing
                        }),
                      )
                      |> ignore
                      @bridge.checked_call(v_picker, "append", [v_all])
                      |> ignore
                    }
                    @bridge.checked_invoke(v_draw.val, []) |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(failure) => {
                    let v_error : @bridge.V = failure
                    @bridge.put(
                      v_status,
                      "textContent",
                      @bridge.get(v_error, "message"),
                    )
                    |> ignore
                  }
                }
                let v_cancel : @bridge.V = @bridge.checked_invoke(v_el, [
                  @bridge.value("button"),
                  @bridge.value("Close"),
                ])
                @bridge.put(v_cancel, "type", @bridge.value("button")) |> ignore
                @bridge.checked_call(v_cancel, "addEventListener", [
                  @bridge.value("click"),
                  @bridge.value(() => @bridge.call(v_picker, "remove", [])),
                ])
                |> ignore
                @bridge.checked_call(v_picker, "append", [v_cancel]) |> ignore
                @bridge.missing
              })
            }),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.method_if(@bridge.get(v_event, "target"), "closest", [
              @bridge.value(
                ".primary-nav-desktop button, .primary-nav-compact-menu button, .work-book-option, .work-shortcuts button",
              ),
            ]),
          ) {
          @bridge.invoke(v_close, [@bridge.value(false)]) |> ignore
        }
        if @bridge.truth(
            @bridge.method_if(@bridge.get(v_event, "target"), "closest", [
              @bridge.value(".work-book-option, .work-tools-options button"),
            ]),
          ) {
          @bridge.method_if(
            @bridge.call(@bridge.get(v_event, "target"), "closest", [
              @bridge.value("details"),
            ]),
            "removeAttribute",
            [@bridge.value("open")],
          )
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Escape"),
                ),
              ),
              () => v_surface,
            ),
          ) {
          @bridge.invoke(v_close, []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_panel_groups.val = @bridge.list([
    @bridge.list([
      @bridge.list([@bridge.value("review"), @bridge.value("Review")]),
      @bridge.list([@bridge.value("sources"), @bridge.value("Sources")]),
      @bridge.list([@bridge.value("history"), @bridge.value("History")]),
      @bridge.list([@bridge.value("packs"), @bridge.value("Checks")]),
    ]),
    @bridge.list([
      @bridge.list([@bridge.value("results"), @bridge.value("Results")]),
      @bridge.list([@bridge.value("artifacts"), @bridge.value("Artifacts")]),
      @bridge.list([@bridge.value("schedules"), @bridge.value("Schedules")]),
    ]),
    @bridge.list([
      @bridge.list([@bridge.value("threads"), @bridge.value("Recent tasks")]),
    ]),
    @bridge.list([
      @bridge.list([
        @bridge.value("versions"),
        @bridge.value("Versions and sources"),
      ]),
    ]),
    @bridge.list([
      @bridge.list([@bridge.value("room"), @bridge.value("Book room")]),
    ]),
    @bridge.list([
      @bridge.list([@bridge.value("calendar"), @bridge.value("Calendar")]),
    ]),
    @bridge.list([
      @bridge.list([@bridge.value("inbox"), @bridge.value("Inbox")]),
    ]),
    @bridge.list([
      @bridge.list([@bridge.value("learning"), @bridge.value("Learning")]),
    ]),
    @bridge.list([
      @bridge.list([@bridge.value("preferences"), @bridge.value("Preferences")]),
    ]),
    @bridge.list([
      @bridge.list([@bridge.value("tasks"), @bridge.value("Start a task")]),
    ]),
    @bridge.list([
      @bridge.list([
        @bridge.value("research"),
        @bridge.value("Research Structure"),
      ]),
    ]),
  ])
  v_coding_task_presets.val = @bridge.list([
    @bridge.object([
      ("id", @bridge.value("fix-bug")),
      ("title", @bridge.value("Fix a bug")),
      (
        "prompt",
        @bridge.value(
          "Investigate and fix this bug. Reproduce the issue, make a focused change, and verify the result.\n\nBug: ",
        ),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("build-feature")),
      ("title", @bridge.value("Build a feature")),
      (
        "prompt",
        @bridge.value(
          "Implement this feature. Follow the existing product and code conventions, then show the result and verify the main user journey.\n\nFeature: ",
        ),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("review-code")),
      ("title", @bridge.value("Review code")),
      (
        "prompt",
        @bridge.value(
          "Review the code for actionable correctness and product issues. Explain findings with file locations and suggested fixes.\n\nScope: ",
        ),
      ),
    ]),
  ])
  @bridge.object([
    ("workPanelItems", v_work_panel_items.val),
    ("codingTaskPresets", v_coding_task_presets.val),
    ("taskDraft", v_task_draft.val),
    ("mergeTaskThreads", v_merge_task_threads.val),
    ("taskPosition", v_task_position.val),
    ("taskArtifacts", v_task_artifacts.val),
    ("taskSources", v_task_sources.val),
    ("taskResultPackage", v_task_result_package.val),
    ("taskFileUrl", v_task_file_url.val),
    ("downloadTaskFile", v_download_task_file.val),
    ("renderTaskDraft", v_render_task_draft.val),
    ("installPackWorkspace", v_install_pack_workspace.val),
  ])
}
