///|
/// ui/rabbita-desk/mooncode-setup-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_panels : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_retained_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_retained_field_names : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_default_loads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_escape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_template : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sections : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_setup_tab_for_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_close_setup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_normalize_skill_import : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_coding_preset : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_notify : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_capture_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_retain_coding_setup_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_restore_coding_setup_draft : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear_field_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_setup_actions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_skill_editor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_preset_editor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prompt_editor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_integrations_editor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_history_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mount : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_coding_setup_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  v_setup_tab_for_key.val = @bridge.value((
    v_current : @bridge.V,
    v_key : @bridge.V,
  ) => {
    let v_index : @bridge.V = @bridge.call(v_sections.val, "findIndex", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_1335 : @bridge.V = arg_0
        let v_id : @bridge.V = @bridge.get(group_1335, "0")
        @bridge.value(@bridge.equal(v_id, v_current))
      }),
    ])
    if @bridge.truth(@bridge.value(@bridge.equal(v_key, @bridge.value("Home")))) {
      return @bridge.get(
        @bridge.get(v_sections.val, @bridge.text(@bridge.value(0))),
        @bridge.text(@bridge.value(0)),
      )
    }
    if @bridge.truth(@bridge.value(@bridge.equal(v_key, @bridge.value("End")))) {
      return @bridge.get(
        @bridge.call(v_sections.val, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.text(@bridge.value(0)),
      )
    }
    let v_step : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.equal(v_key, @bridge.value("ArrowRight"))),
      ) {
      @bridge.value(1)
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_key, @bridge.value("ArrowLeft"))),
      ) {
      @bridge.value(-@bridge.number(@bridge.value(1)))
    } else {
      @bridge.value(0)
    }
    return if @bridge.truth(v_step) {
      @bridge.get(
        @bridge.get(
          v_sections.val,
          @bridge.text(
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.add(
                    @bridge.call(@bridge.environment(bindings, "Math"), "max", [
                      @bridge.value(0),
                      v_index,
                    ]),
                    v_step,
                  ),
                  @bridge.get(v_sections.val, "length"),
                ),
              ) %
              @bridge.number(@bridge.get(v_sections.val, "length")),
            ),
          ),
        ),
        @bridge.text(@bridge.value(0)),
      )
    } else {
      @bridge.null_value
    }
  })
  v_close_setup.val = @bridge.value((v_state : @bridge.V, arg_1 : @bridge.V) => {
    let v_restore_focus : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(true)
    })
    @bridge.invoke(v_retain_coding_setup_draft.val, [v_state]) |> ignore
    let v_trigger : @bridge.V = @bridge.method_if(
      @bridge.call(@bridge.get(v_state, "root"), "closest", [
        @bridge.value("[data-testid=\"mooncode-center\"]"),
      ]),
      "querySelector",
      [@bridge.value(".mooncode-skill-toggle")],
    )
    @bridge.method_if(v_trigger, "click", []) |> ignore
    if @bridge.truth(v_restore_focus) {
      @bridge.invoke(@bridge.environment(bindings, "requestAnimationFrame"), [
        @bridge.value(() => {
          if @bridge.truth(@bridge.get(v_trigger, "isConnected")) {
            @bridge.call(v_trigger, "focus", []) |> ignore
          } else {
            @bridge.method_if(
              @bridge.call(
                @bridge.environment(bindings, "document"),
                "querySelector",
                [@bridge.value(".mooncode-skill-toggle")],
              ),
              "focus",
              [],
            )
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_normalize_skill_import.val = @bridge.value((
    v_value : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_filename : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("skill.json")
    })
    let v_declared_name : @bridge.V = @bridge.method_if(
      @bridge.get(
        @bridge.call(v_value, "match", [
          @bridge.construct(@bridge.environment(bindings, "RegExp"), [
            @bridge.value("^name:\\s*[\"']?([^\\r\\n\"']+)[\"']?\\s*$"),
            @bridge.value("m"),
          ]),
        ]),
        @bridge.text(@bridge.value(1)),
      ),
      "trim",
      [],
    )
    let v_parsed : @bridge.V = if @bridge.truth(
        @bridge.call(@bridge.call(v_filename, "toLowerCase", []), "endsWith", [
          @bridge.value(".json"),
        ]),
      ) {
      @bridge.call(@bridge.environment(bindings, "JSON"), "parse", [v_value])
    } else {
      @bridge.object([
        (
          "id",
          @bridge.alternative(v_declared_name, () => {
            @bridge.call(
              @bridge.call(v_filename, "replace", [
                @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                  @bridge.value("\\.md$"),
                  @bridge.value("i"),
                ]),
                @bridge.value(""),
              ]),
              "replace",
              [
                @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                  @bridge.value("^skill$"),
                  @bridge.value("i"),
                ]),
                @bridge.value("imported-skill"),
              ],
            )
          }),
        ),
        (
          "files",
          @bridge.list([
            @bridge.object([
              ("path", @bridge.value("SKILL.md")),
              ("content", v_value),
            ]),
          ]),
        ),
      ])
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_parsed, "id"))),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [@bridge.get(v_parsed, "files")],
                  ),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_parsed, "files"), "some", [
                  @bridge.value((v_file : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_file, "path"),
                        @bridge.value("SKILL.md"),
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
        @bridge.construct(@bridge.environment(bindings, "Error"), [
          @bridge.value("Choose a skill bundle or a SKILL.md file."),
        ]),
      )
    }
    return @bridge.object([
      (
        "id",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.get(v_parsed, "id"),
        ]),
      ),
      (
        "files",
        @bridge.call(@bridge.get(v_parsed, "files"), "map", [
          @bridge.value((v_file : @bridge.V) => {
            @bridge.object([
              (
                "path",
                @bridge.invoke(@bridge.environment(bindings, "String"), [
                  @bridge.get(v_file, "path"),
                ]),
              ),
              (
                "content",
                @bridge.invoke(@bridge.environment(bindings, "String"), [
                  @bridge.or_else(@bridge.get(v_file, "content"), () => {
                    @bridge.value("")
                  }),
                ]),
              ),
            ])
          }),
        ]),
      ),
    ])
  })
  v_apply_coding_preset.val = @bridge.value((
    v_preset : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_scope : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.environment(bindings, "document")
    })
    let v_controls : @bridge.V = @bridge.call(v_scope, "querySelector", [
      @bridge.value("[data-runtime=\"mooncode-composer-controls-v1\"]"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_controls))) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.environment(bindings, "Error"), [
          @bridge.value("Open a coding conversation to apply this preset."),
        ]),
      )
    }
    let v_available : @bridge.V = @bridge.call(
      @bridge.alternative(
        @bridge.get(@bridge.get(v_controls, "dataset"), "models"),
        () => @bridge.value(""),
      ),
      "split",
      [@bridge.value("\n")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_available, "includes", [
              @bridge.get(v_preset, "model"),
            ]),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.environment(bindings, "Error"), [
          @bridge.value(
            "This model is not connected. Choose an available model and save a new preset.",
          ),
        ]),
      )
    }
    for
      item_3146 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value("model"), @bridge.get(v_preset, "model")]),
          @bridge.list([
            @bridge.value("reasoning"),
            @bridge.alternative(@bridge.get(v_preset, "reasoning"), () => {
              @bridge.value("none")
            }),
          ]),
          @bridge.list([
            @bridge.value("task-intent"),
            @bridge.alternative(@bridge.get(v_preset, "task_intent"), () => {
              @bridge.value("auto")
            }),
          ]),
        ]),
      ) {
      let group_3157 : @bridge.V = item_3146
      let v_key : @bridge.V = @bridge.get(group_3157, "0")
      let v_value : @bridge.V = @bridge.get(group_3157, "1")
      let v_input : @bridge.V = @bridge.call(v_controls, "querySelector", [
        @bridge.value(
          "[data-mooncode-control-sync=\"" + @bridge.text(v_key) + "\"]",
        ),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_input))) {
        continue
      }
      @bridge.put(v_input, "value", v_value) |> ignore
      @bridge.call(v_input, "dispatchEvent", [
        @bridge.construct(@bridge.environment(bindings, "Event"), [
          @bridge.value("input"),
          @bridge.object([("bubbles", @bridge.value(true))]),
        ]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_notify.val = @bridge.value((
    v_state : @bridge.V,
    v_message : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_error : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    @bridge.put(v_state, "message", v_message) |> ignore
    @bridge.put(v_state, "error", v_error) |> ignore
    let v_status : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.call(v_panels.val, "get", [@bridge.get(v_state, "root")]),
            v_state,
          ),
        ),
      ) {
      @bridge.call(@bridge.get(v_state, "root"), "querySelector", [
        @bridge.value("[data-setup-status]"),
      ])
    } else {
      @bridge.null_value
    }
    if @bridge.truth(v_status) {
      @bridge.put(v_status, "textContent", v_message) |> ignore
      @bridge.put(
        @bridge.get(v_status, "dataset"),
        "error",
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_error]),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_request.val = @bridge.value((v_state : @bridge.V, v_payload : @bridge.V) => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
          @bridge.value(
            "/api/mooncode/setup/" +
            @bridge.text(
              @bridge.checked_invoke(
                @bridge.environment(bindings, "encodeURIComponent"),
                [@bridge.get(v_state, "workspaceId")],
              ),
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
                @bridge.checked_call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [v_payload],
                ),
              ),
            ])
          } else {
            @bridge.missing
          },
        ]),
      )
      let v_result : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.environment(bindings, "Error"), [
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(@bridge.get(v_result, "error"))),
                    @bridge.value("string"),
                  ),
                ),
              ) {
              @bridge.get(v_result, "error")
            } else {
              @bridge.alternative(@bridge.get(v_result, "message"), () => {
                if @bridge.truth(v_payload) {
                  @bridge.value("Could not save coding setup.")
                } else {
                  @bridge.value(
                    "Coding setup could not be loaded. Try Refresh.",
                  )
                }
              })
            },
          ]),
        )
      }
      return v_result
    })
  })
  v_capture_draft.val = @bridge.value((v_state : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "captureKnowledgeDraft"), [v_state])
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(@bridge.get(v_state, "tab"), @bridge.value("skills")),
          ),
          () => @bridge.get(v_state, "draft"),
        ),
      ) {
      let v_id : @bridge.V = @bridge.call(
        @bridge.get(v_state, "root"),
        "querySelector",
        [@bridge.value("[name=\"skill-id\"]")],
      )
      let v_text : @bridge.V = @bridge.call(
        @bridge.get(v_state, "root"),
        "querySelector",
        [@bridge.value("[name=\"skill-content\"]")],
      )
      if @bridge.truth(v_id) {
        @bridge.put(
          @bridge.get(v_state, "draft"),
          "id",
          @bridge.get(v_id, "value"),
        )
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(v_text, () => {
            @bridge.get(
              @bridge.get(@bridge.get(v_state, "draft"), "files"),
              @bridge.text(@bridge.get(v_state, "fileIndex")),
            )
          }),
        ) {
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.get(v_state, "draft"), "files"),
            @bridge.text(@bridge.get(v_state, "fileIndex")),
          ),
          "content",
          @bridge.get(v_text, "value"),
        )
        |> ignore
      }
    }
    let v_instructions : @bridge.V = @bridge.call(
      @bridge.get(v_state, "root"),
      "querySelector",
      [@bridge.value("[name=\"instructions\"]")],
    )
    if @bridge.truth(v_instructions) {
      @bridge.put(v_state, "instructions", @bridge.get(v_instructions, "value"))
      |> ignore
    }
    let v_prompt_name : @bridge.V = @bridge.call(
      @bridge.get(v_state, "root"),
      "querySelector",
      [@bridge.value("[name=\"prompt-name\"]")],
    )
    let v_prompt_text : @bridge.V = @bridge.call(
      @bridge.get(v_state, "root"),
      "querySelector",
      [@bridge.value("[name=\"prompt-text\"]")],
    )
    if @bridge.truth(@bridge.and_then(v_prompt_name, () => v_prompt_text)) {
      @bridge.put(
        v_state,
        "promptDraft",
        @bridge.object([
          ("name", @bridge.get(v_prompt_name, "value")),
          ("text", @bridge.get(v_prompt_text, "value")),
        ]),
      )
      |> ignore
    }
    @bridge.put(
      v_state,
      "fieldDrafts",
      @bridge.alternative(@bridge.get(v_state, "fieldDrafts"), () => {
        @bridge.object([])
      }),
    )
    |> ignore
    for item_5100 in @bridge.entries(v_retained_field_names.val) {
      let v_name : @bridge.V = item_5100
      let v_input : @bridge.V = @bridge.call(
        @bridge.get(v_state, "root"),
        "querySelector",
        [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
      )
      if @bridge.truth(v_input) {
        @bridge.put(
          @bridge.get(v_state, "fieldDrafts"),
          @bridge.text(v_name),
          @bridge.get(v_input, "value"),
        )
        |> ignore
      }
    }
    @bridge.missing
  })
  v_retain_coding_setup_draft.val = @bridge.value((v_state : @bridge.V) => {
    @bridge.invoke(v_capture_draft.val, [v_state]) |> ignore
    let group_5342 : @bridge.V = v_state
    let _v_root : @bridge.V = @bridge.get(group_5342, "root")
    let v_snapshot : @bridge.V = @bridge.omit(group_5342, ["root"])
    @bridge.call(v_retained_drafts.val, "set", [
      @bridge.get(v_state, "workspaceId"),
      @bridge.invoke(@bridge.environment(bindings, "structuredClone"), [
        v_snapshot,
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  v_restore_coding_setup_draft.val = @bridge.value((v_root : @bridge.V) => {
    let v_saved : @bridge.V = @bridge.call(v_retained_drafts.val, "get", [
      @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
    ])
    return if @bridge.truth(v_saved) {
      let object_5568 = @bridge.object([])
      @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
        object_5568,
        @bridge.invoke(@bridge.environment(bindings, "structuredClone"), [
          v_saved,
        ]),
      ])
      |> ignore
      @bridge.put(object_5568, "loading", @bridge.value(false)) |> ignore
      @bridge.put(object_5568, "root", v_root) |> ignore
      object_5568
    } else {
      @bridge.object([
        ("root", v_root),
        (
          "workspaceId",
          @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
        ),
        ("tab", @bridge.value("skills")),
        ("fileIndex", @bridge.value(0)),
        ("draft", @bridge.null_value),
        ("data", @bridge.null_value),
        ("instructions", @bridge.value("")),
        ("message", @bridge.value("")),
        ("fieldDrafts", @bridge.object([])),
      ])
    }
  })
  v_clear_field_drafts.val = @bridge.value((
    v_state : @bridge.V,
    v_prefix : @bridge.V,
  ) => {
    for
      item_5820 in @bridge.entries(
        @bridge.call(@bridge.environment(bindings, "Object"), "keys", [
          @bridge.alternative(@bridge.get(v_state, "fieldDrafts"), () => {
            @bridge.object([])
          }),
        ]),
      ) {
      let v_name : @bridge.V = item_5820
      if @bridge.truth(@bridge.call(v_name, "startsWith", [v_prefix])) {
        @bridge.remove(
          @bridge.get(v_state, "fieldDrafts"),
          @bridge.text(v_name),
        )
        |> ignore
      }
    }
    @bridge.missing
  })
  v_sync_setup_actions.val = @bridge.value((v_root : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "syncKnowledgeActions"), [v_root])
    |> ignore
    for
      item_6012 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("save-template"),
            @bridge.list([
              @bridge.value("prompt-name"),
              @bridge.value("prompt-text"),
            ]),
          ]),
          @bridge.list([
            @bridge.value("save-preset"),
            @bridge.list([
              @bridge.value("preset-name"),
              @bridge.value("preset-model"),
            ]),
          ]),
          @bridge.list([
            @bridge.value("save-integration"),
            @bridge.list([
              @bridge.value("integration-id"),
              @bridge.value("integration-url"),
            ]),
          ]),
          @bridge.list([
            @bridge.value("add-file"),
            @bridge.list([@bridge.value("new-file-path")]),
          ]),
          @bridge.list([
            @bridge.value("save-skill"),
            @bridge.list([@bridge.value("skill-id")]),
          ]),
        ]),
      ) {
      let group_6023 : @bridge.V = item_6012
      let v_action : @bridge.V = @bridge.get(group_6023, "0")
      let v_fields : @bridge.V = @bridge.get(group_6023, "1")
      let v_control : @bridge.V = @bridge.call(v_root, "querySelector", [
        @bridge.value("[data-action=\"" + @bridge.text(v_action) + "\"]"),
      ])
      if @bridge.truth(v_control) {
        @bridge.put(
          v_control,
          "disabled",
          @bridge.call(v_fields, "some", [
            @bridge.value((v_name : @bridge.V) => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.method_if(
                    @bridge.get(
                      @bridge.call(v_root, "querySelector", [
                        @bridge.value("[name=\"" + @bridge.text(v_name) + "\"]"),
                      ]),
                      "value",
                    ),
                    "trim",
                    [],
                  ),
                ),
              )
            }),
          ]),
        )
        |> ignore
      }
    }
    @bridge.missing
  })
  v_skill_editor.val = @bridge.value((v_state : @bridge.V) => {
    let v_draft : Ref[@bridge.V] = Ref(@bridge.missing)
    v_draft.val = @bridge.get(v_state, "draft")
    let v_records : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_state, "data"), "skills"),
      () => @bridge.list([]),
    )
    return @bridge.value(
      "<div class=\"coding-setup-skill-grid" +
      @bridge.text(
        if @bridge.truth(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_draft.val)), () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_records, "length")))
            }),
          ) {
          @bridge.value(" is-empty")
        } else {
          @bridge.value("")
        },
      ) +
      "\"><aside aria-label=\"Skill library\"><button type=\"button\" data-action=\"new-skill\">" +
      @bridge.text(
        @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
          @bridge.value("plus"),
        ]),
      ) +
      "New skill</button>\n    <details class=\"coding-setup-import-options\"><summary>Import skill</summary><label class=\"coding-setup-import\">File<input type=\"file\" data-import accept=\".md,.json\" aria-label=\"Import skill file\"></label>\n    <label class=\"coding-setup-import\">Folder<input type=\"file\" data-import-folder webkitdirectory multiple aria-label=\"Import skill folder\"></label></details>\n    " +
      @bridge.text(
        @bridge.call(
          @bridge.call(v_records, "map", [
            @bridge.value((v_item : @bridge.V, v_index : @bridge.V) => {
              @bridge.value(
                "<button type=\"button\" class=\"coding-setup-skill" +
                @bridge.text(
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_draft.val, "id"),
                          @bridge.get(v_item, "id"),
                        ),
                      ),
                    ) {
                    @bridge.value(" selected")
                  } else {
                    @bridge.value("")
                  },
                ) +
                "\" data-action=\"select-skill\" data-index=\"" +
                @bridge.text(v_index) +
                "\"><span data-i18n-scope=\"content\">" +
                @bridge.text(
                  @bridge.invoke(v_escape.val, [@bridge.get(v_item, "id")]),
                ) +
                "</span><small>" +
                @bridge.text(
                  @bridge.get(@bridge.get(v_item, "files"), "length"),
                ) +
                " files</small></button>",
              )
            }),
          ]),
          "join",
          [@bridge.value("")],
        ),
      ) +
      "\n    </aside>\n    <div>" +
      @bridge.text(
        if @bridge.truth(v_draft.val) {
          @bridge.value(
            "<label>Skill folder<input name=\"skill-id\" value=\"" +
            @bridge.text(
              @bridge.invoke(v_escape.val, [@bridge.get(v_draft.val, "id")]),
            ) +
            "\" autocomplete=\"off\"></label>\n      <div class=\"coding-setup-filebar\"><label>File<select name=\"skill-file\">" +
            @bridge.text(
              @bridge.call(
                @bridge.call(@bridge.get(v_draft.val, "files"), "map", [
                  @bridge.value((v_file : @bridge.V, v_index : @bridge.V) => {
                    @bridge.value(
                      "<option value=\"" +
                      @bridge.text(v_index) +
                      "\"" +
                      @bridge.text(
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                v_index,
                                @bridge.get(v_state, "fileIndex"),
                              ),
                            ),
                          ) {
                          @bridge.value(" selected")
                        } else {
                          @bridge.value("")
                        },
                      ) +
                      ">" +
                      @bridge.text(
                        @bridge.invoke(v_escape.val, [
                          @bridge.get(v_file, "path"),
                        ]),
                      ) +
                      "</option>",
                    )
                  }),
                ]),
                "join",
                [@bridge.value("")],
              ),
            ) +
            "</select></label>\n      <label>New file path<input name=\"new-file-path\" placeholder=\"references/examples.md\"></label><button type=\"button\" data-action=\"add-file\">Add file</button><button type=\"button\" data-action=\"remove-file\"" +
            @bridge.text(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_draft.val, "files"),
                          @bridge.text(@bridge.get(v_state, "fileIndex")),
                        ),
                        "path",
                      ),
                      @bridge.value("SKILL.md"),
                    ),
                  ),
                ) {
                @bridge.value(" disabled")
              } else {
                @bridge.value("")
              },
            ) +
            ">Remove file</button></div>\n      <label>" +
            @bridge.text(
              @bridge.invoke(v_escape.val, [
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_draft.val, "files"),
                      @bridge.text(@bridge.get(v_state, "fileIndex")),
                    ),
                    "path",
                  ),
                  () => @bridge.value("File contents"),
                ),
              ]),
            ) +
            "<textarea name=\"skill-content\" spellcheck=\"false\" rows=\"16\">" +
            @bridge.text(
              @bridge.invoke(v_escape.val, [
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_draft.val, "files"),
                      @bridge.text(@bridge.get(v_state, "fileIndex")),
                    ),
                    "content",
                  ),
                  () => @bridge.value(""),
                ),
              ]),
            ) +
            "</textarea></label>\n      <div class=\"coding-setup-actions\"><button type=\"button\" data-action=\"save-skill\">Save and install</button><button type=\"button\" data-action=\"export-skill\">Export bundle</button>" +
            @bridge.text(
              if @bridge.truth(
                  @bridge.call(v_records, "some", [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "id"),
                          @bridge.get(v_draft.val, "id"),
                        ),
                      )
                    }),
                  ]),
                ) {
                @bridge.value(
                  "<button type=\"button\" data-action=\"remove-skill\">Uninstall skill</button>",
                )
              } else {
                @bridge.value("")
              },
            ) +
            "</div>\n      <p class=\"coding-setup-hint\">Available from the next coding turn.</p>",
          )
        } else if @bridge.truth(@bridge.get(v_records, "length")) {
          @bridge.value("<p>Select a skill to edit its files.</p>")
        } else {
          @bridge.value("")
        },
      ) +
      "</div></div>",
    )
  })
  v_preset_editor.val = @bridge.value((v_state : @bridge.V) => {
    let v_models : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_controls : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value("[data-runtime=\"mooncode-composer-controls-v1\"]")],
    )
    v_models.val = @bridge.call(
      @bridge.call(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_controls, "dataset"), "models"),
          () => @bridge.value(""),
        ),
        "split",
        [@bridge.value("\n")],
      ),
      "filter",
      [@bridge.environment(bindings, "Boolean")],
    )
    return @bridge.value(
      "\n    <div class=\"coding-setup-preset-form\"><label>Preset name<input name=\"preset-name\" placeholder=\"Careful review\"></label>\n    <label>Connected model<select name=\"preset-model\">" +
      @bridge.text(
        @bridge.call(
          @bridge.call(v_models.val, "map", [
            @bridge.value((v_model : @bridge.V) => {
              @bridge.value(
                "<option translate=\"no\"" +
                @bridge.text(
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          v_model,
                          @bridge.get(
                            @bridge.get(v_controls, "dataset"),
                            "selectedModel",
                          ),
                        ),
                      ),
                    ) {
                    @bridge.value(" selected")
                  } else {
                    @bridge.value("")
                  },
                ) +
                ">" +
                @bridge.text(@bridge.invoke(v_escape.val, [v_model])) +
                "</option>",
              )
            }),
          ]),
          "join",
          [@bridge.value("")],
        ),
      ) +
      "</select></label>\n    <label>Reasoning<select name=\"preset-reasoning\">" +
      @bridge.text(
        @bridge.call(
          @bridge.call(
            @bridge.list([
              @bridge.value("none"),
              @bridge.value("minimal"),
              @bridge.value("low"),
              @bridge.value("medium"),
              @bridge.value("high"),
              @bridge.value("xhigh"),
            ]),
            "map",
            [
              @bridge.value((v_value : @bridge.V) => {
                @bridge.value(
                  "<option value=\"" +
                  @bridge.text(v_value) +
                  "\"" +
                  @bridge.text(
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            v_value,
                            @bridge.get(
                              @bridge.get(v_controls, "dataset"),
                              "reasoning",
                            ),
                          ),
                        ),
                      ) {
                      @bridge.value(" selected")
                    } else {
                      @bridge.value("")
                    },
                  ) +
                  ">" +
                  @bridge.text(
                    @bridge.invoke(@bridge.get(bindings, "uiText"), [v_value]),
                  ) +
                  "</option>",
                )
              }),
            ],
          ),
          "join",
          [@bridge.value("")],
        ),
      ) +
      "</select></label>\n    <label>Task purpose<select name=\"preset-intent\"><option value=\"auto\">Automatic</option><option value=\"read_only\">Review only</option><option value=\"workspace_change\">Make changes</option></select></label>\n    <div class=\"coding-setup-form-actions\"><button type=\"button\" data-action=\"save-preset\"" +
      @bridge.text(
        if @bridge.truth(@bridge.get(v_models.val, "length")) {
          @bridge.value("")
        } else {
          @bridge.value(" disabled")
        },
      ) +
      ">Save preset</button><a class=\"button-secondary coding-setup-moongate-link\" href=\"http://127.0.0.1:15721/ui/rabbita#providers\" target=\"_blank\" rel=\"noopener noreferrer\" data-testid=\"moonclaw-open-moongate\" data-i18n=\"code.assistance_action_connect\">Open MoonGate</a></div></div>\n    " +
      @bridge.text(
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_models.val, "length"))),
          ) {
          @bridge.value(
            "<p>No models are connected. Connect a provider from the Code setup controls, then refresh this panel.</p>",
          )
        } else {
          @bridge.value("")
        },
      ) +
      "\n    <div class=\"coding-setup-presets\">" +
      @bridge.text(
        @bridge.call(
          @bridge.call(
            @bridge.alternative(
              @bridge.get(@bridge.get(v_state, "data"), "presets"),
              () => @bridge.list([]),
            ),
            "map",
            [
              @bridge.value((v_preset : @bridge.V, v_index : @bridge.V) => {
                @bridge.value(
                  "<article><div><strong>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [@bridge.get(v_preset, "name")]),
                  ) +
                  "</strong>" +
                  @bridge.text(
                    if @bridge.truth(@bridge.get(v_preset, "default")) {
                      @bridge.value(" · <span>Book default</span>")
                    } else {
                      @bridge.value("")
                    },
                  ) +
                  "<p>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [
                      @bridge.get(v_preset, "model"),
                    ]),
                  ) +
                  " · " +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.get(v_preset, "reasoning"),
                      ]),
                    ]),
                  ) +
                  " · " +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.object([
                              ("auto", @bridge.value("Automatic")),
                              ("read_only", @bridge.value("Review only")),
                              (
                                "workspace_change",
                                @bridge.value("Make changes"),
                              ),
                            ]),
                            @bridge.text(@bridge.get(v_preset, "task_intent")),
                          ),
                          () => @bridge.get(v_preset, "task_intent"),
                        ),
                      ]),
                    ]),
                  ) +
                  "</p></div><button type=\"button\" data-action=\"apply-preset\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\">Use preset</button><button type=\"button\" data-action=\"default-preset\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\">" +
                  @bridge.text(
                    if @bridge.truth(@bridge.get(v_preset, "default")) {
                      @bridge.value("Clear default")
                    } else {
                      @bridge.value("Use for new chats")
                    },
                  ) +
                  "</button><button type=\"button\" data-action=\"delete-preset\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\">Remove</button></article>",
                )
              }),
            ],
          ),
          "join",
          [@bridge.value("")],
        ),
      ) +
      "</div>",
    )
  })
  v_prompt_editor.val = @bridge.value((v_state : @bridge.V) => {
    return @bridge.value(
      "<label>Prompt name<input name=\"prompt-name\" value=\"" +
      @bridge.text(
        @bridge.invoke(v_escape.val, [
          @bridge.alternative(
            @bridge.get(@bridge.get(v_state, "promptDraft"), "name"),
            () => @bridge.value(""),
          ),
        ]),
      ) +
      "\" placeholder=\"Review before merge\"></label><label>Instructions<textarea name=\"prompt-text\" rows=\"8\">" +
      @bridge.text(
        @bridge.invoke(v_escape.val, [
          @bridge.alternative(
            @bridge.get(@bridge.get(v_state, "promptDraft"), "text"),
            () => @bridge.value(""),
          ),
        ]),
      ) +
      "</textarea></label><div class=\"coding-setup-form-actions\"><button type=\"button\" data-action=\"save-template\">Save prompt</button></div><div class=\"coding-setup-presets\">" +
      @bridge.text(
        @bridge.call(
          @bridge.call(
            @bridge.alternative(
              @bridge.get(@bridge.get(v_state, "data"), "templates"),
              () => @bridge.list([]),
            ),
            "map",
            [
              @bridge.value((v_item : @bridge.V, v_index : @bridge.V) => {
                @bridge.value(
                  "<article><div><strong>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [@bridge.get(v_item, "name")]),
                  ) +
                  "</strong><p>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [
                      @bridge.call(@bridge.get(v_item, "text"), "slice", [
                        @bridge.value(0),
                        @bridge.value(180),
                      ]),
                    ]),
                  ) +
                  "</p></div><button type=\"button\" data-action=\"use-template\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\">Add to conversation</button><button type=\"button\" data-action=\"edit-template\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\">Edit</button><button type=\"button\" data-action=\"delete-template\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\">Remove</button></article>",
                )
              }),
            ],
          ),
          "join",
          [@bridge.value("")],
        ),
      ) +
      "</div>",
    )
  })
  v_integrations_editor.val = @bridge.value((v_state : @bridge.V) => {
    let v_draft : @bridge.V = @bridge.alternative(
      @bridge.get(v_state, "integrationDraft"),
      () => @bridge.object([]),
    )
    return @bridge.value(
      "<div class=\"coding-setup-preset-form\">\n    <label>Connection name<input name=\"integration-id\" value=\"" +
      @bridge.text(
        @bridge.invoke(v_escape.val, [
          @bridge.alternative(@bridge.get(v_draft, "id"), () => {
            @bridge.value("")
          }),
        ]),
      ) +
      "\" placeholder=\"project-tools\"></label>\n    <label>MCP endpoint<input type=\"url\" name=\"integration-url\" value=\"" +
      @bridge.text(
        @bridge.invoke(v_escape.val, [
          @bridge.alternative(@bridge.get(v_draft, "url"), () => {
            @bridge.value("")
          }),
        ]),
      ) +
      "\" placeholder=\"https://example.com/mcp\"></label>\n    <label class=\"coding-setup-full-field\">Bearer token (optional)<input type=\"password\" name=\"integration-token\" autocomplete=\"new-password\" placeholder=\"" +
      @bridge.text(
        if @bridge.truth(@bridge.get(v_draft, "has_token")) {
          @bridge.value("Saved token — leave blank to keep")
        } else {
          @bridge.value("Optional access token")
        },
      ) +
      "\"></label>\n    <div class=\"coding-setup-form-actions\"><button type=\"button\" data-action=\"save-integration\">Save connection</button></div></div>\n    <details class=\"coding-setup-help\"><summary>Supported connections</summary><p>MCP HTTP endpoints with JSON or server-sent-event responses (2025-11-25 protocol). Save, then test to discover tools.</p></details>\n    <div class=\"coding-setup-presets\">" +
      @bridge.text(
        @bridge.call(
          @bridge.call(
            @bridge.alternative(
              @bridge.get(@bridge.get(v_state, "data"), "integrations"),
              () => @bridge.list([]),
            ),
            "map",
            [
              @bridge.value((v_item : @bridge.V, v_index : @bridge.V) => {
                @bridge.value(
                  "<article><div><strong>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [@bridge.get(v_item, "id")]),
                  ) +
                  "</strong><p>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [@bridge.get(v_item, "url")]),
                  ) +
                  "</p><span class=\"coding-setup-connection-state\">" +
                  @bridge.text(
                    @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
                      if @bridge.truth(@bridge.get(v_item, "enabled")) {
                        @bridge.value("plug")
                      } else {
                        @bridge.value("paused")
                      },
                    ]),
                  ) +
                  "" +
                  @bridge.text(
                    if @bridge.truth(@bridge.get(v_item, "enabled")) {
                      @bridge.value("Enabled")
                    } else {
                      @bridge.value("Paused")
                    },
                  ) +
                  "" +
                  @bridge.text(
                    if @bridge.truth(@bridge.get(v_item, "has_token")) {
                      @bridge.value(" · Token saved")
                    } else {
                      @bridge.value("")
                    },
                  ) +
                  "</span></div><button type=\"button\" data-action=\"test-integration\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\"" +
                  @bridge.text(
                    if @bridge.truth(@bridge.get(v_item, "enabled")) {
                      @bridge.value("")
                    } else {
                      @bridge.value(" disabled")
                    },
                  ) +
                  ">Test tools</button><button type=\"button\" data-action=\"edit-integration\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\">Edit</button><button type=\"button\" data-action=\"toggle-integration\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\">" +
                  @bridge.text(
                    if @bridge.truth(@bridge.get(v_item, "enabled")) {
                      @bridge.value("Pause")
                    } else {
                      @bridge.value("Enable")
                    },
                  ) +
                  "</button><button type=\"button\" data-action=\"remove-integration\" data-index=\"" +
                  @bridge.text(v_index) +
                  "\">Remove</button></article>",
                )
              }),
            ],
          ),
          "join",
          [@bridge.value("")],
        ),
      ) +
      "</div>" +
      @bridge.text(
        if @bridge.truth(@bridge.get(v_state, "integrationResult")) {
          @bridge.value(
            "<pre class=\"coding-setup-tool-result\">" +
            @bridge.text(
              @bridge.invoke(v_escape.val, [
                @bridge.get(v_state, "integrationResult"),
              ]),
            ) +
            "</pre>",
          )
        } else {
          @bridge.value("")
        },
      ) +
      "",
    )
  })
  v_history_view.val = @bridge.value((v_state : @bridge.V) => {
    let v_history : Ref[@bridge.V] = Ref(@bridge.missing)
    v_history.val = @bridge.alternative(
      @bridge.get(@bridge.get(v_state, "data"), "history"),
      () => @bridge.list([]),
    )
    return @bridge.value(
      "<details class=\"coding-setup-help\"><summary>About restoration</summary><p>Compare saved versions. Skills and instructions reopen as drafts; other settings restore immediately.</p><p>Restoring settings creates a new version. Connection tokens are kept separately and are not included in history.</p></details>" +
      @bridge.text(
        @bridge.alternative(
          @bridge.call(
            @bridge.call(v_history.val, "map", [
              @bridge.value((v_entry : @bridge.V, v_index : @bridge.V) => {
                let v_file_draft : @bridge.V = @bridge.call(
                  @bridge.list([
                    @bridge.value("skill"),
                    @bridge.value("instructions"),
                  ]),
                  "includes",
                  [@bridge.get(v_entry, "kind")],
                )
                let v_key : @bridge.V = if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "kind"),
                        @bridge.value("integrations"),
                      ),
                    ),
                  ) {
                  @bridge.value("servers")
                } else if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "kind"),
                        @bridge.value("embeddings"),
                      ),
                    ),
                  ) {
                  @bridge.value("configuration")
                } else {
                  @bridge.get(v_entry, "kind")
                }
                let v_before : @bridge.V = if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "kind"),
                        @bridge.value("skill"),
                      ),
                    ),
                  ) {
                  @bridge.get(v_entry, "previous_files")
                } else if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "kind"),
                        @bridge.value("instructions"),
                      ),
                    ),
                  ) {
                  @bridge.get(v_entry, "previous_content")
                } else {
                  @bridge.get(v_entry, "previous")
                }
                let v_after : @bridge.V = if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "kind"),
                        @bridge.value("skill"),
                      ),
                    ),
                  ) {
                  @bridge.get(v_entry, "files")
                } else if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "kind"),
                        @bridge.value("instructions"),
                      ),
                    ),
                  ) {
                  @bridge.get(v_entry, "content")
                } else {
                  @bridge.get(v_entry, @bridge.text(v_key))
                }
                let v_show : @bridge.V = @bridge.value((v_value : @bridge.V) => {
                  @bridge.invoke(v_escape.val, [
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
                      @bridge.call(
                        @bridge.environment(bindings, "JSON"),
                        "stringify",
                        [
                          @bridge.or_else(v_value, () => @bridge.list([])),
                          @bridge.null_value,
                          @bridge.value(2),
                        ],
                      )
                    },
                  ])
                })
                return @bridge.value(
                  "<article class=\"coding-setup-history\"><div><strong>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_entry, "kind"),
                              @bridge.value("skill"),
                            ),
                          ),
                        ) {
                        @bridge.get(v_entry, "id")
                      } else if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_entry, "kind"),
                              @bridge.value("instructions"),
                            ),
                          ),
                        ) {
                        @bridge.value("Book instructions")
                      } else if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_entry, "kind"),
                              @bridge.value("templates"),
                            ),
                          ),
                        ) {
                        @bridge.value("Saved prompts")
                      } else if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_entry, "kind"),
                              @bridge.value("integrations"),
                            ),
                          ),
                        ) {
                        @bridge.value("Integrations")
                      } else {
                        @bridge.value("Model presets")
                      },
                    ]),
                  ) +
                  "</strong><p>" +
                  @bridge.text(
                    @bridge.invoke(v_escape.val, [
                      @bridge.get(v_entry, "saved_at"),
                    ]),
                  ) +
                  "</p></div>" +
                  @bridge.text(
                    if @bridge.truth(v_file_draft) {
                      @bridge.value(
                        "<button type=\"button\" data-action=\"restore-version\" data-index=\"" +
                        @bridge.text(v_index) +
                        "\">Open saved version</button><button type=\"button\" data-action=\"restore-previous\" data-index=\"" +
                        @bridge.text(v_index) +
                        "\">Open previous version</button>",
                      )
                    } else {
                      @bridge.value(
                        "<button type=\"button\" data-action=\"restore-configuration\" data-index=\"" +
                        @bridge.text(v_index) +
                        "\">Restore saved version</button><button type=\"button\" data-action=\"restore-configuration-previous\" data-index=\"" +
                        @bridge.text(v_index) +
                        "\">Restore previous version</button>",
                      )
                    },
                  ) +
                  "<details class=\"coding-setup-version\"><summary>Compare changes</summary><div><section><h4>Before</h4><pre>" +
                  @bridge.text(@bridge.invoke(v_show, [v_before])) +
                  "</pre></section><section><h4>Saved version</h4><pre>" +
                  @bridge.text(@bridge.invoke(v_show, [v_after])) +
                  "</pre></section></div></details></article>",
                )
              }),
            ]),
            "join",
            [@bridge.value("")],
          ),
          () => @bridge.value("<p>Saved changes will appear here.</p>"),
        ),
      ) +
      "",
    )
  })
  v_render.val = @bridge.value((v_state : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_state, "root"), "isConnected"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.call(v_panels.val, "get", [@bridge.get(v_state, "root")]),
                v_state,
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_focused : @bridge.V = if @bridge.truth(
        @bridge.call(@bridge.get(v_state, "root"), "contains", [
          @bridge.get(
            @bridge.environment(bindings, "document"),
            "activeElement",
          ),
        ]),
      ) {
      @bridge.get(@bridge.environment(bindings, "document"), "activeElement")
    } else {
      @bridge.null_value
    }
    let v_focus_target : @bridge.V = if @bridge.truth(
        @bridge.get(@bridge.get(v_focused, "dataset"), "tab"),
      ) {
      @bridge.value(
        "[data-tab=\"" +
        @bridge.text(@bridge.get(@bridge.get(v_focused, "dataset"), "tab")) +
        "\"]",
      )
    } else if @bridge.truth(
        @bridge.get(@bridge.get(v_focused, "dataset"), "action"),
      ) {
      @bridge.value(
        "[data-action=\"" +
        @bridge.text(@bridge.get(@bridge.get(v_focused, "dataset"), "action")) +
        "\"]" +
        @bridge.text(
          if @bridge.truth(
              @bridge.value(
                @bridge.loose_equal(
                  @bridge.get(@bridge.get(v_focused, "dataset"), "index"),
                  @bridge.null_value,
                ),
              ),
            ) {
            @bridge.value("")
          } else {
            @bridge.value(
              "[data-index=\"" +
              @bridge.text(
                @bridge.get(@bridge.get(v_focused, "dataset"), "index"),
              ) +
              "\"]",
            )
          },
        ) +
        "",
      )
    } else {
      @bridge.null_value
    }
    let v_host : @bridge.V = @bridge.call(
      @bridge.get(v_state, "root"),
      "closest",
      [@bridge.value(".mooncode-skill-catalog")],
    )
    if @bridge.truth(v_host) {
      @bridge.call(@bridge.get(v_host, "classList"), "add", [
        @bridge.value("coding-setup-drawer"),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_host, "dataset"),
        "popup",
        @bridge.value("coding-setup"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_host, "dataset"),
        "popupTrigger",
        @bridge.value(".mooncode-skill-toggle"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_host, "dataset"),
        "popupFocusDismiss",
        @bridge.value("false"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_host, "dataset"),
        "setupTab",
        @bridge.get(v_state, "tab"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_host, "dataset"),
        "setupCatalogOpen",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
            @bridge.get(v_state, "catalogOpen"),
          ]),
        ]),
      )
      |> ignore
      @bridge.call(v_host, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("dialog"),
      ])
      |> ignore
      @bridge.call(v_host, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Coding setup"),
      ])
      |> ignore
      @bridge.call(v_host, "removeAttribute", [
        @bridge.value("data-i18n-aria-label"),
      ])
      |> ignore
    }
    let v_prefix : @bridge.V = @bridge.value(
      "coding-setup-" +
      @bridge.text(
        @bridge.invoke(@bridge.environment(bindings, "encodeURIComponent"), [
          @bridge.get(v_state, "workspaceId"),
        ]),
      ) +
      "",
    )
    let v_scope : @bridge.V = if @bridge.truth(
        @bridge.call(
          @bridge.list([@bridge.value("skills"), @bridge.value("integrations")]),
          "includes",
          [@bridge.get(v_state, "tab")],
        ),
      ) {
      @bridge.value("Shared across books in this MoonSuite")
    } else {
      @bridge.value("Applies to this book")
    }
    let v_counts : @bridge.V = @bridge.object([
      (
        "skills",
        @bridge.get(
          @bridge.get(@bridge.get(v_state, "data"), "skills"),
          "length",
        ),
      ),
      (
        "knowledge",
        @bridge.get(
          @bridge.get(@bridge.get(v_state, "data"), "knowledge"),
          "length",
        ),
      ),
      (
        "presets",
        @bridge.get(
          @bridge.get(@bridge.get(v_state, "data"), "presets"),
          "length",
        ),
      ),
      (
        "prompts",
        @bridge.get(
          @bridge.get(@bridge.get(v_state, "data"), "templates"),
          "length",
        ),
      ),
      (
        "integrations",
        @bridge.get(
          @bridge.get(@bridge.get(v_state, "data"), "integrations"),
          "length",
        ),
      ),
      (
        "history",
        @bridge.get(
          @bridge.get(@bridge.get(v_state, "data"), "history"),
          "length",
        ),
      ),
    ])
    @bridge.put(
      @bridge.get(v_state, "root"),
      "innerHTML",
      @bridge.value(
        "<section class=\"coding-setup\" aria-label=\"Coding setup\"><header><h3>" +
        @bridge.text(
          @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
            @bridge.value("settings"),
          ]),
        ) +
        "Coding setup</h3><div class=\"coding-setup-header-actions\"><details class=\"coding-setup-context\"><summary class=\"moon-icon-button\" title=\"" +
        @bridge.text(v_scope) +
        "\" aria-label=\"" +
        @bridge.text(v_scope) +
        "\">" +
        @bridge.text(
          @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
            @bridge.value("info"),
          ]),
        ) +
        "</summary><p>" +
        @bridge.text(v_scope) +
        "</p></details><button type=\"button\" class=\"moon-icon-button\" data-action=\"refresh\" title=\"Refresh setup\" aria-label=\"Refresh setup\">" +
        @bridge.text(
          @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
            @bridge.value("refresh"),
          ]),
        ) +
        "</button><button type=\"button\" class=\"moon-icon-button\" data-action=\"close\" data-popup-dismiss title=\"Close coding setup\" aria-label=\"Close coding setup\">" +
        @bridge.text(
          @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
            @bridge.value("close"),
          ]),
        ) +
        "</button></div></header>\n    <div class=\"coding-setup-tabs\" role=\"tablist\" aria-label=\"Coding setup sections\">" +
        @bridge.text(
          @bridge.call(
            @bridge.call(v_sections.val, "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_18247 : @bridge.V = arg_0
                let v_id : @bridge.V = @bridge.get(group_18247, "0")
                let v_label : @bridge.V = @bridge.get(group_18247, "1")
                let v_icon : @bridge.V = @bridge.get(group_18247, "2")
                @bridge.value(
                  "<button type=\"button\" id=\"" +
                  @bridge.text(v_prefix) +
                  "-" +
                  @bridge.text(v_id) +
                  "-tab\" data-tab=\"" +
                  @bridge.text(v_id) +
                  "\" role=\"tab\" aria-selected=\"" +
                  @bridge.text(
                    @bridge.value(
                      @bridge.equal(v_id, @bridge.get(v_state, "tab")),
                    ),
                  ) +
                  "\" aria-controls=\"" +
                  @bridge.text(v_prefix) +
                  "-panel\" tabindex=\"" +
                  @bridge.text(
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_id, @bridge.get(v_state, "tab")),
                        ),
                      ) {
                      @bridge.value("0")
                    } else {
                      @bridge.value("-1")
                    },
                  ) +
                  "\">" +
                  @bridge.text(
                    @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [v_icon]),
                  ) +
                  "<span>" +
                  @bridge.text(v_label) +
                  "</span>" +
                  @bridge.text(
                    if @bridge.truth(@bridge.get(v_counts, @bridge.text(v_id))) {
                      @bridge.value(
                        "<small>" +
                        @bridge.text(@bridge.get(v_counts, @bridge.text(v_id))) +
                        "</small>",
                      )
                    } else {
                      @bridge.value("")
                    },
                  ) +
                  "</button>",
                )
              }),
            ]),
            "join",
            [@bridge.value("")],
          ),
        ) +
        "</div>\n    <div class=\"coding-setup-content\" id=\"" +
        @bridge.text(v_prefix) +
        "-panel\" role=\"tabpanel\" aria-labelledby=\"" +
        @bridge.text(v_prefix) +
        "-" +
        @bridge.text(@bridge.get(v_state, "tab")) +
        "-tab\" tabindex=\"0\">\n    <p data-setup-status data-error=\"" +
        @bridge.text(
          @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
            @bridge.get(v_state, "error"),
          ]),
        ) +
        "\" role=\"status\" aria-live=\"polite\">" +
        @bridge.text(
          @bridge.invoke(v_escape.val, [
            @bridge.alternative(@bridge.get(v_state, "message"), () => {
              @bridge.value("")
            }),
          ]),
        ) +
        "</p>\n    " +
        @bridge.text(
          if @bridge.truth(
              @bridge.and_then(@bridge.get(v_state, "data"), () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_state, "tab"),
                    @bridge.value("knowledge"),
                  ),
                )
              }),
            ) {
            @bridge.invoke(
              @bridge.get(bindings, "renderKnowledgeEmbeddingSettings"),
              [v_state],
            )
          } else {
            @bridge.value("")
          },
        ) +
        "\n    " +
        @bridge.text(
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_state, "data"))),
            ) {
            if @bridge.truth(@bridge.get(v_state, "loading")) {
              @bridge.value("<p role=\"status\">Loading setup…</p>")
            } else {
              @bridge.value("")
            }
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state, "tab"),
                  @bridge.value("skills"),
                ),
              ),
            ) {
            @bridge.invoke(v_skill_editor.val, [v_state])
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state, "tab"),
                  @bridge.value("knowledge"),
                ),
              ),
            ) {
            @bridge.invoke(@bridge.get(bindings, "renderKnowledge"), [v_state])
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state, "tab"),
                  @bridge.value("presets"),
                ),
              ),
            ) {
            @bridge.invoke(v_preset_editor.val, [v_state])
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state, "tab"),
                  @bridge.value("prompts"),
                ),
              ),
            ) {
            @bridge.invoke(v_prompt_editor.val, [v_state])
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state, "tab"),
                  @bridge.value("integrations"),
                ),
              ),
            ) {
            @bridge.invoke(v_integrations_editor.val, [v_state])
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state, "tab"),
                  @bridge.value("history"),
                ),
              ),
            ) {
            @bridge.invoke(v_history_view.val, [v_state])
          } else {
            @bridge.value(
              "<label>Book instructions<textarea name=\"instructions\" rows=\"18\" spellcheck=\"false\">" +
              @bridge.text(
                @bridge.invoke(v_escape.val, [
                  @bridge.get(v_state, "instructions"),
                ]),
              ) +
              "</textarea></label><div class=\"coding-setup-actions\"><button type=\"button\" data-action=\"save-instructions\">Save instructions</button><span class=\"coding-setup-hint\">AGENTS.md · Used from the next turn</span></div>",
            )
          },
        ) +
        "\n    " +
        @bridge.text(
          if @bridge.truth(
              @bridge.and_then(@bridge.get(v_state, "data"), () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_state, "tab"),
                    @bridge.value("skills"),
                  ),
                )
              }),
            ) {
            @bridge.value(
              "<button type=\"button\" class=\"coding-setup-catalog-toggle\" data-action=\"toggle-catalog\" aria-expanded=\"" +
              @bridge.text(
                @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
                  @bridge.get(v_state, "catalogOpen"),
                ]),
              ) +
              "\">" +
              @bridge.text(
                @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
                  if @bridge.truth(@bridge.get(v_state, "catalogOpen")) {
                    @bridge.value("chevron-down")
                  } else {
                    @bridge.value("chevron-right")
                  },
                ]),
              ) +
              "Discovered skills</button>",
            )
          } else {
            @bridge.value("")
          },
        ) +
        "</div></section>",
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.call(@bridge.get(v_state, "root"), "querySelector", [
        @bridge.value("[data-action=\"refresh\"]"),
      ]),
      "disabled",
      @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
        @bridge.get(v_state, "loading"),
      ]),
    )
    |> ignore
    let v_action_icons : @bridge.V = @bridge.object([
      ("edit-template", @bridge.value("edit")),
      ("delete-template", @bridge.value("trash")),
      ("use-template", @bridge.value("chat")),
      ("delete-preset", @bridge.value("trash")),
      ("apply-preset", @bridge.value("check")),
      ("edit-integration", @bridge.value("edit")),
      ("remove-integration", @bridge.value("trash")),
      ("test-integration", @bridge.value("play")),
      ("toggle-integration", @bridge.value("paused")),
    ])
    for
      item_20306 in @bridge.entries(
        @bridge.call(@bridge.get(v_state, "root"), "querySelectorAll", [
          @bridge.value(".coding-setup-presets button[data-action]"),
        ]),
      ) {
      let v_control : @bridge.V = item_20306
      let v_action : Ref[@bridge.V] = Ref(@bridge.missing)
      v_action.val = @bridge.get(@bridge.get(v_control, "dataset"), "action")
      if @bridge.truth(@bridge.get(v_action_icons, @bridge.text(v_action.val))) {
        @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
          v_control,
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    v_action.val,
                    @bridge.value("toggle-integration"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_control, "textContent"),
                      @bridge.value("Enable"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.value("play")
          } else {
            @bridge.get(v_action_icons, @bridge.text(v_action.val))
          },
          @bridge.get(v_control, "textContent"),
        ])
        |> ignore
      }
    }
    for
      item_20625 in @bridge.entries(
        @bridge.call(@bridge.environment(bindings, "Object"), "entries", [
          @bridge.alternative(@bridge.get(v_state, "fieldDrafts"), () => {
            @bridge.object([])
          }),
        ]),
      ) {
      let group_20636 : @bridge.V = item_20625
      let v_name : @bridge.V = @bridge.get(group_20636, "0")
      let v_value : @bridge.V = @bridge.get(group_20636, "1")
      let v_input : @bridge.V = @bridge.call(
        @bridge.get(v_state, "root"),
        "querySelector",
        [@bridge.value("[name=\"" + @bridge.text(v_name) + "\"]")],
      )
      if @bridge.truth(v_input) {
        @bridge.put(v_input, "value", v_value) |> ignore
      }
    }
    @bridge.invoke(v_sync_setup_actions.val, [@bridge.get(v_state, "root")])
    |> ignore
    if @bridge.truth(v_focus_target) {
      @bridge.method_if(
        @bridge.call(@bridge.get(v_state, "root"), "querySelector", [
          v_focus_target,
        ]),
        "focus",
        [@bridge.object([("preventScroll", @bridge.value(true))])],
      )
      |> ignore
    }
    @bridge.missing
  })
  v_save.val = @bridge.value((
    v_state : @bridge.V,
    v_payload : @bridge.V,
    v_message : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
      v_workspace_id.val = @bridge.get(v_state, "workspaceId")
      @bridge.checked_invoke(v_notify.val, [v_state, @bridge.value("Saving…")])
      |> ignore
      let v_result : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_request.val, [v_state, v_payload]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              v_workspace_id.val,
              @bridge.get(v_state, "workspaceId"),
            ),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.put(v_state, "data", v_result) |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_payload, "action"),
              @bridge.value("save-integrations"),
            ),
          ),
        ) {
        @bridge.remove(
          @bridge.get(v_state, "fieldDrafts"),
          @bridge.text(@bridge.value("integration-token")),
        )
        |> ignore
      }
      @bridge.put(v_state, "message", v_message) |> ignore
      @bridge.checked_invoke(v_render.val, [v_state]) |> ignore
      @bridge.missing
    })
  })
  v_action.val = @bridge.value((v_state : @bridge.V, v_button : @bridge.V) => {
    @bridge.promise(() => {
      let v_index : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.checked_invoke(v_capture_draft.val, [v_state]) |> ignore
      if @bridge.truth(
          @bridge.checked_method_if(
            @bridge.get(@bridge.get(v_button, "dataset"), "action"),
            "startsWith",
            [@bridge.value("knowledge-")],
          ),
        ) {
        let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
        v_workspace_id.val = @bridge.get(v_state, "workspaceId")
        @bridge.checked_invoke(v_notify.val, [
          v_state,
          @bridge.value("Updating knowledge…"),
        ])
        |> ignore
        let v_message : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "knowledgeAction"), [
            v_state, v_button,
          ]),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                v_workspace_id.val,
                @bridge.get(v_state, "workspaceId"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_button, "dataset"), "action"),
                @bridge.value("knowledge-save-embeddings"),
              ),
            ),
          ) {
          @bridge.checked_invoke(v_clear_field_drafts.val, [
            v_state,
            @bridge.value("knowledge-embedding-"),
          ])
          |> ignore
        }
        @bridge.put(v_state, "message", v_message) |> ignore
        @bridge.checked_invoke(v_render.val, [v_state]) |> ignore
        return @bridge.missing
      }
      v_index.val = @bridge.checked_invoke(
        @bridge.environment(bindings, "Number"),
        [@bridge.get(@bridge.get(v_button, "dataset"), "index")],
      )
      let v_get : @bridge.V = @bridge.value((v_name : @bridge.V) => {
        @bridge.alternative(
          @bridge.get(
            @bridge.call(@bridge.get(v_state, "root"), "querySelector", [
              @bridge.value("[name=\"" + @bridge.text(v_name) + "\"]"),
            ]),
            "value",
          ),
          () => @bridge.value(""),
        )
      })
      let checked_21892 = @bridge.get(
        @bridge.get(v_button, "dataset"),
        "action",
      )
      if @bridge.equal(checked_21892, @bridge.value("close")) {
        @bridge.checked_invoke(v_close_setup.val, [
          v_state,
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_button, "dataset"), "popupRestoreFocus"),
              @bridge.value("false"),
            ),
          ),
        ])
        |> ignore
        return @bridge.missing
      } else if @bridge.equal(checked_21892, @bridge.value("toggle-catalog")) {
        @bridge.put(
          v_state,
          "catalogOpen",
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "catalogOpen"))),
        )
        |> ignore
      } else if @bridge.equal(checked_21892, @bridge.value("refresh")) {
        @bridge.resolve(@bridge.checked_invoke(v_load.val, [v_state])) |> ignore
        return @bridge.missing
      } else if @bridge.equal(checked_21892, @bridge.value("new-skill")) {
        @bridge.put(
          v_state,
          "draft",
          @bridge.object([
            ("id", @bridge.value("review-changes")),
            (
              "files",
              @bridge.list([
                @bridge.object([
                  ("path", @bridge.value("SKILL.md")),
                  ("content", v_template.val),
                ]),
              ]),
            ),
          ]),
        )
        |> ignore
        @bridge.put(v_state, "fileIndex", @bridge.value(0)) |> ignore
      } else if @bridge.equal(checked_21892, @bridge.value("select-skill")) {
        @bridge.put(
          v_state,
          "draft",
          @bridge.checked_invoke(
            @bridge.environment(bindings, "structuredClone"),
            [
              @bridge.get(
                @bridge.get(@bridge.get(v_state, "data"), "skills"),
                @bridge.text(v_index.val),
              ),
            ],
          ),
        )
        |> ignore
        @bridge.put(
          v_state,
          "fileIndex",
          @bridge.checked_call(@bridge.environment(bindings, "Math"), "max", [
            @bridge.value(0),
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_state, "draft"), "files"),
              "findIndex",
              [
                @bridge.value((v_file : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_file, "path"),
                      @bridge.value("SKILL.md"),
                    ),
                  )
                }),
              ],
            ),
          ]),
        )
        |> ignore
      } else if @bridge.equal(checked_21892, @bridge.value("add-file")) {
        let v_path : @bridge.V = @bridge.checked_call(
          @bridge.checked_invoke(v_get, [@bridge.value("new-file-path")]),
          "trim",
          [],
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_path)), () => {
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_state, "draft"), "files"),
                "some",
                [
                  @bridge.value((v_file : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_file, "path"), v_path),
                    )
                  }),
                ],
              )
            }),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.environment(bindings, "Error"), [
              @bridge.value("Choose a new relative file path."),
            ]),
          )
        }
        @bridge.checked_call(
          @bridge.get(@bridge.get(v_state, "draft"), "files"),
          "push",
          [@bridge.object([("path", v_path), ("content", @bridge.value(""))])],
        )
        |> ignore
        @bridge.put(
          v_state,
          "fileIndex",
          @bridge.value(
            @bridge.number(
              @bridge.get(
                @bridge.get(@bridge.get(v_state, "draft"), "files"),
                "length",
              ),
            ) -
            @bridge.number(@bridge.value(1)),
          ),
        )
        |> ignore
        @bridge.checked_invoke(v_clear_field_drafts.val, [
          v_state,
          @bridge.value("new-file-path"),
        ])
        |> ignore
      } else if @bridge.equal(checked_21892, @bridge.value("remove-file")) {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_state, "draft"), "files"),
                    @bridge.text(@bridge.get(v_state, "fileIndex")),
                  ),
                  "path",
                ),
                @bridge.value("SKILL.md"),
              ),
            ),
          ) {
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_state, "draft"), "files"),
            "splice",
            [@bridge.get(v_state, "fileIndex"), @bridge.value(1)],
          )
          |> ignore
          @bridge.put(v_state, "fileIndex", @bridge.value(0)) |> ignore
        }
      } else if @bridge.equal(checked_21892, @bridge.value("save-skill")) {
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          {
            let object_23021 = @bridge.object([])
            @bridge.put(object_23021, "action", @bridge.value("save-skill"))
            |> ignore
            @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
              object_23021,
              @bridge.get(v_state, "draft"),
            ])
            |> ignore
            object_23021
          },
          @bridge.value("Skill saved and available for the next coding turn"),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("remove-skill")) {
        let v_id : Ref[@bridge.V] = Ref(@bridge.missing)
        v_id.val = @bridge.get(@bridge.get(v_state, "draft"), "id")
        @bridge.put(v_state, "draft", @bridge.null_value) |> ignore
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("remove-skill")),
            ("id", v_id.val),
          ]),
          @bridge.value(
            "Skill uninstalled. Restore its previous version from History if needed.",
          ),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("export-skill")) {
        let v_url : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "URL"),
          "createObjectURL",
          [
            @bridge.checked_construct(@bridge.environment(bindings, "Blob"), [
              @bridge.list([
                @bridge.checked_call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    @bridge.get(v_state, "draft"),
                    @bridge.null_value,
                    @bridge.value(2),
                  ],
                ),
              ]),
              @bridge.object([("type", @bridge.value("application/json"))]),
            ]),
          ],
        )
        let v_link : @bridge.V = @bridge.checked_call(
          @bridge.environment(bindings, "document"),
          "createElement",
          [@bridge.value("a")],
        )
        @bridge.put(v_link, "href", v_url) |> ignore
        @bridge.put(
          v_link,
          "download",
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(@bridge.get(v_state, "draft"), "id")) +
            ".skill.json",
          ),
        )
        |> ignore
        @bridge.checked_call(v_link, "click", []) |> ignore
        @bridge.checked_invoke(@bridge.environment(bindings, "setTimeout"), [
          @bridge.value(() => {
            @bridge.call(
              @bridge.environment(bindings, "URL"),
              "revokeObjectURL",
              [v_url],
            )
          }),
          @bridge.value(1000),
        ])
        |> ignore
        return @bridge.missing
      } else if @bridge.equal(checked_21892, @bridge.value("save-instructions")) {
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("save-instructions")),
            ("content", @bridge.get(v_state, "instructions")),
          ]),
          @bridge.value("Book instructions saved"),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("save-integration")) {
        let v_item : @bridge.V = @bridge.object([
          (
            "id",
            @bridge.checked_call(
              @bridge.checked_invoke(v_get, [@bridge.value("integration-id")]),
              "trim",
              [],
            ),
          ),
          (
            "url",
            @bridge.checked_call(
              @bridge.checked_invoke(v_get, [@bridge.value("integration-url")]),
              "trim",
              [],
            ),
          ),
          (
            "token",
            @bridge.checked_invoke(v_get, [@bridge.value("integration-token")]),
          ),
          ("enabled", @bridge.value(true)),
        ])
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("save-integrations")),
            (
              "servers",
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                    @bridge.checked_call(
                      @bridge.get(@bridge.get(v_state, "data"), "integrations"),
                      "filter",
                      [
                        @bridge.value((v_server : @bridge.V) => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_server, "id"),
                              @bridge.get(v_item, "id"),
                            ),
                          )
                        }),
                      ],
                    ),
                  ]),
                  @bridge.list([v_item]),
                ]),
              ),
            ),
          ]),
          @bridge.value(
            "Integration saved. Test it to discover available tools.",
          ),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("edit-integration")) {
        @bridge.checked_invoke(v_clear_field_drafts.val, [
          v_state,
          @bridge.value("integration-"),
        ])
        |> ignore
        @bridge.put(
          v_state,
          "integrationDraft",
          {
            let object_24266 = @bridge.object([])
            @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
              object_24266,
              @bridge.get(
                @bridge.get(@bridge.get(v_state, "data"), "integrations"),
                @bridge.text(v_index.val),
              ),
            ])
            |> ignore
            object_24266
          },
        )
        |> ignore
      } else if @bridge.equal(
          checked_21892,
          @bridge.value("toggle-integration"),
        ) {
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("save-integrations")),
            (
              "servers",
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_state, "data"), "integrations"),
                "map",
                [
                  @bridge.value((v_item : @bridge.V, v_i : @bridge.V) => {
                    if @bridge.truth(
                        @bridge.value(@bridge.equal(v_i, v_index.val)),
                      ) {
                      let object_24456 = @bridge.object([])
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_24456, v_item],
                      )
                      |> ignore
                      @bridge.put(
                        object_24456,
                        "enabled",
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_item, "enabled")),
                        ),
                      )
                      |> ignore
                      object_24456
                    } else {
                      v_item
                    }
                  }),
                ],
              ),
            ),
          ]),
          @bridge.value("Integration updated"),
        ])
      } else if @bridge.equal(
          checked_21892,
          @bridge.value("remove-integration"),
        ) {
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("save-integrations")),
            (
              "servers",
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_state, "data"), "integrations"),
                "filter",
                [
                  @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                    @bridge.value(!@bridge.equal(v_i, v_index.val))
                  }),
                ],
              ),
            ),
          ]),
          @bridge.value("Integration removed"),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("test-integration")) {
        let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
        v_workspace_id.val = @bridge.get(v_state, "workspaceId")
        @bridge.checked_invoke(v_notify.val, [
          v_state,
          @bridge.value("Connecting and discovering tools…"),
        ])
        |> ignore
        let v_result : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_request.val, [
            v_state,
            @bridge.object([
              ("action", @bridge.value("test-integration")),
              (
                "server",
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_state, "data"), "integrations"),
                    @bridge.text(v_index.val),
                  ),
                  "id",
                ),
              ),
            ]),
          ]),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                v_workspace_id.val,
                @bridge.get(v_state, "workspaceId"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(
          v_state,
          "integrationResult",
          @bridge.checked_call(
            @bridge.environment(bindings, "JSON"),
            "stringify",
            [
              @bridge.get(v_result, "servers"),
              @bridge.null_value,
              @bridge.value(2),
            ],
          ),
        )
        |> ignore
        @bridge.put(
          v_state,
          "message",
          if @bridge.truth(@bridge.get(v_result, "ok")) {
            @bridge.value(
              "Connection works. These tools are available to MoonCode.",
            )
          } else {
            @bridge.value(
              "The connection needs attention. See the response below.",
            )
          },
        )
        |> ignore
      } else if @bridge.equal(checked_21892, @bridge.value("save-template")) {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_method_if(
                    @bridge.get(@bridge.get(v_state, "promptDraft"), "name"),
                    "trim",
                    [],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_method_if(
                      @bridge.get(@bridge.get(v_state, "promptDraft"), "text"),
                      "trim",
                      [],
                    ),
                  ),
                )
              },
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.environment(bindings, "Error"), [
              @bridge.value("Give this prompt a name and instructions."),
            ]),
          )
        }
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("save-templates")),
            (
              "templates",
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                    @bridge.checked_call(
                      @bridge.alternative(
                        @bridge.get(@bridge.get(v_state, "data"), "templates"),
                        () => @bridge.list([]),
                      ),
                      "filter",
                      [
                        @bridge.value((v_item : @bridge.V) => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_item, "name"),
                              @bridge.get(
                                @bridge.get(v_state, "promptDraft"),
                                "name",
                              ),
                            ),
                          )
                        }),
                      ],
                    ),
                  ]),
                  @bridge.list([@bridge.get(v_state, "promptDraft")]),
                ]),
              ),
            ),
          ]),
          @bridge.value("Prompt saved"),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("edit-template")) {
        @bridge.put(
          v_state,
          "promptDraft",
          {
            let object_25648 = @bridge.object([])
            @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
              object_25648,
              @bridge.get(
                @bridge.get(@bridge.get(v_state, "data"), "templates"),
                @bridge.text(v_index.val),
              ),
            ])
            |> ignore
            object_25648
          },
        )
        |> ignore
      } else if @bridge.equal(checked_21892, @bridge.value("delete-template")) {
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("save-templates")),
            (
              "templates",
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_state, "data"), "templates"),
                "filter",
                [
                  @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                    @bridge.value(!@bridge.equal(v_i, v_index.val))
                  }),
                ],
              ),
            ),
          ]),
          @bridge.value("Prompt removed"),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("use-template")) {
        let v_item : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_state, "data"), "templates"),
          @bridge.text(v_index.val),
        )
        @bridge.checked_call(
          @bridge.environment(bindings, "globalThis"),
          "dispatchEvent",
          [
            @bridge.checked_construct(
              @bridge.environment(bindings, "CustomEvent"),
              [
                @bridge.value("moondesk:add-context"),
                @bridge.object([
                  (
                    "detail",
                    @bridge.object([
                      ("kind", @bridge.value("prompt")),
                      ("label", @bridge.get(v_item, "name")),
                      ("text", @bridge.get(v_item, "text")),
                      ("workspaceId", @bridge.get(v_state, "workspaceId")),
                    ]),
                  ),
                ]),
              ],
            ),
          ],
        )
        |> ignore
        @bridge.checked_invoke(v_notify.val, [
          v_state,
          @bridge.value("Prompt added to conversation context"),
        ])
        |> ignore
        return @bridge.missing
      } else if @bridge.equal(checked_21892, @bridge.value("save-preset")) {
        let v_presets : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_preset : @bridge.V = @bridge.object([
          (
            "name",
            @bridge.checked_call(
              @bridge.checked_invoke(v_get, [@bridge.value("preset-name")]),
              "trim",
              [],
            ),
          ),
          (
            "model",
            @bridge.checked_invoke(v_get, [@bridge.value("preset-model")]),
          ),
          (
            "reasoning",
            @bridge.checked_invoke(v_get, [@bridge.value("preset-reasoning")]),
          ),
          (
            "task_intent",
            @bridge.checked_invoke(v_get, [@bridge.value("preset-intent")]),
          ),
        ])
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_preset, "name"))),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.environment(bindings, "Error"), [
              @bridge.value("Give your preset a name."),
            ]),
          )
        }
        v_presets.val = @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_state, "data"), "presets"),
                "filter",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_item, "name"),
                        @bridge.get(v_preset, "name"),
                      ),
                    )
                  }),
                ],
              ),
            ]),
            @bridge.list([v_preset]),
          ]),
        )
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("save-presets")),
            ("presets", v_presets.val),
          ]),
          @bridge.value("Model preset saved"),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("delete-preset")) {
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("save-presets")),
            (
              "presets",
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_state, "data"), "presets"),
                "filter",
                [
                  @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                    @bridge.value(!@bridge.equal(v_i, v_index.val))
                  }),
                ],
              ),
            ),
          ]),
          @bridge.value("Preset removed"),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("default-preset")) {
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            ("action", @bridge.value("save-presets")),
            (
              "presets",
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_state, "data"), "presets"),
                "map",
                [
                  @bridge.value((v_preset : @bridge.V, v_i : @bridge.V) => {
                    let object_26873 = @bridge.object([])
                    @bridge.call(
                      @bridge.environment(bindings, "Object"),
                      "assign",
                      [object_26873, v_preset],
                    )
                    |> ignore
                    @bridge.put(
                      object_26873,
                      "default",
                      @bridge.and_then(
                        @bridge.value(@bridge.equal(v_i, v_index.val)),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_preset, "default")),
                          )
                        },
                      ),
                    )
                    |> ignore
                    object_26873
                  }),
                ],
              ),
            ),
          ]),
          @bridge.value("Default for new coding chats updated"),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("apply-preset")) {
        @bridge.checked_invoke(v_apply_coding_preset.val, [
          @bridge.get(
            @bridge.get(@bridge.get(v_state, "data"), "presets"),
            @bridge.text(v_index.val),
          ),
        ])
        |> ignore
        @bridge.checked_invoke(v_notify.val, [
          v_state,
          @bridge.value(
            "Using " +
            @bridge.text(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_state, "data"), "presets"),
                  @bridge.text(v_index.val),
                ),
                "name",
              ),
            ) +
            " for the next request",
          ),
        ])
        |> ignore
        return @bridge.missing
      } else if @bridge.equal(
          checked_21892,
          @bridge.value("restore-configuration"),
        ) ||
        @bridge.equal(
          checked_21892,
          @bridge.value("restore-configuration-previous"),
        ) {
        let v_entry : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_state, "data"), "history"),
          @bridge.text(v_index.val),
        )
        let v_key : @bridge.V = if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_entry, "kind"),
                @bridge.value("integrations"),
              ),
            ),
          ) {
          @bridge.value("servers")
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_entry, "kind"),
                @bridge.value("embeddings"),
              ),
            ),
          ) {
          @bridge.value("configuration")
        } else {
          @bridge.get(v_entry, "kind")
        }
        let v_value : @bridge.V = if @bridge.truth(
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_button, "dataset"), "action"),
              "endsWith",
              [@bridge.value("-previous")],
            ),
          ) {
          @bridge.get(v_entry, "previous")
        } else {
          @bridge.get(v_entry, @bridge.text(v_key))
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_entry, "kind"),
                    @bridge.value("embeddings"),
                  ),
                ),
                () => v_value,
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(v_value)),
                    @bridge.value("object"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.checked_invoke(v_save.val, [
            v_state,
            {
              let object_27555 = @bridge.object([])
              @bridge.put(
                object_27555,
                "action",
                @bridge.value("save-embeddings"),
              )
              |> ignore
              @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
                object_27555, v_value,
              ])
              |> ignore
              object_27555
            },
            @bridge.value(
              "Embedding configuration restored. Re-index sources if the model changed.",
            ),
          ])
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(
                  @bridge.environment(bindings, "Array"),
                  "isArray",
                  [v_value],
                ),
              ),
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.environment(bindings, "Error"), [
              @bridge.value(
                "This historical version has no configuration snapshot.",
              ),
            ]),
          )
        }
        return @bridge.checked_invoke(v_save.val, [
          v_state,
          @bridge.object([
            (
              "action",
              @bridge.value(
                "save-" + @bridge.text(@bridge.get(v_entry, "kind")) + "",
              ),
            ),
            (@bridge.text(v_key), v_value),
          ]),
          @bridge.value("Configuration restored as a new version"),
        ])
      } else if @bridge.equal(checked_21892, @bridge.value("restore-version")) ||
        @bridge.equal(checked_21892, @bridge.value("restore-previous")) {
        let v_entry : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(v_state, "data"), "history"),
          @bridge.text(v_index.val),
        )
        let v_previous : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_button, "dataset"), "action"),
            @bridge.value("restore-previous"),
          ),
        )
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_entry, "kind"),
                @bridge.value("skill"),
              ),
            ),
          ) {
          @bridge.put(
            v_state,
            "draft",
            @bridge.object([
              ("id", @bridge.get(v_entry, "id")),
              (
                "files",
                @bridge.checked_invoke(
                  @bridge.environment(bindings, "structuredClone"),
                  [
                    if @bridge.truth(v_previous) {
                      @bridge.get(v_entry, "previous_files")
                    } else {
                      @bridge.get(v_entry, "files")
                    },
                  ],
                ),
              ),
            ]),
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_state, "draft"), "files"),
                    "length",
                  ),
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(
                @bridge.environment(bindings, "Error"),
                [@bridge.value("This skill did not exist before this version.")],
              ),
            )
          }
          @bridge.put(v_state, "fileIndex", @bridge.value(0)) |> ignore
          @bridge.put(v_state, "tab", @bridge.value("skills")) |> ignore
        } else {
          @bridge.put(
            v_state,
            "instructions",
            if @bridge.truth(v_previous) {
              @bridge.get(v_entry, "previous_content")
            } else {
              @bridge.get(v_entry, "content")
            },
          )
          |> ignore
          @bridge.put(v_state, "tab", @bridge.value("instructions")) |> ignore
        }
        @bridge.put(
          v_state,
          "message",
          @bridge.value(
            "Version opened as a draft. Review it, then save to restore.",
          ),
        )
        |> ignore
      }
      @bridge.checked_invoke(v_render.val, [v_state]) |> ignore
      @bridge.missing
    })
  })
  v_load.val = @bridge.value((v_state : @bridge.V) => {
    @bridge.promise(() => {
      let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(@bridge.get(v_state, "loading")) {
        return @bridge.missing
      }
      v_workspace_id.val = @bridge.get(v_state, "workspaceId")
      @bridge.put(v_state, "loading", @bridge.value(true)) |> ignore
      @bridge.put(v_state, "error", @bridge.value(false)) |> ignore
      @bridge.put(v_state, "message", @bridge.value("")) |> ignore
      @bridge.checked_invoke(v_render.val, [v_state]) |> ignore
      {
        defer {
          @bridge.put(v_state, "loading", @bridge.value(false)) |> ignore
          @bridge.checked_invoke(v_render.val, [v_state]) |> ignore
        }
        match
          @bridge.attempt_async(() => {
            let v_data : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_request.val, [v_state]),
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    v_workspace_id.val,
                    @bridge.get(v_state, "workspaceId"),
                  ),
                ),
              ) {
              return Some(@bridge.missing)
            }
            let v_first_load : @bridge.V = @bridge.value(
              !@bridge.truth(@bridge.get(v_state, "data")),
            )
            @bridge.put(v_state, "data", v_data) |> ignore
            if @bridge.truth(v_first_load) {
              @bridge.put(
                v_state,
                "instructions",
                @bridge.get(v_data, "instructions"),
              )
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(v_state, "error", @bridge.value(true)) |> ignore
            @bridge.put(v_state, "message", @bridge.get(v_error, "message"))
            |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_mount.val = @bridge.value((v_root : @bridge.V) => {
    let v_state : @bridge.V = @bridge.invoke(v_restore_coding_setup_draft.val, [
      v_root,
    ])
    @bridge.call(v_panels.val, "set", [v_root, v_state]) |> ignore
    @bridge.invoke(v_render.val, [v_state]) |> ignore
    @bridge.call(v_root, "addEventListener", [
      @bridge.value("input"),
      @bridge.value(() => @bridge.invoke(v_sync_setup_actions.val, [v_root])),
    ])
    |> ignore
    @bridge.call(v_root, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => @bridge.invoke(v_sync_setup_actions.val, [v_root])),
    ])
    |> ignore
    @bridge.call(v_root, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        let v_state : @bridge.V = @bridge.call(v_panels.val, "get", [v_root])
        let v_button : @bridge.V = @bridge.call(
          @bridge.get(v_event, "target"),
          "closest",
          [@bridge.value("button")],
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_button)), () => {
              @bridge.value(
                !@bridge.truth(@bridge.call(v_root, "contains", [v_button])),
              )
            }),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(@bridge.get(@bridge.get(v_button, "dataset"), "tab")) {
          @bridge.invoke(v_capture_draft.val, [v_state]) |> ignore
          @bridge.put(
            v_state,
            "tab",
            @bridge.get(@bridge.get(v_button, "dataset"), "tab"),
          )
          |> ignore
          @bridge.invoke(v_render.val, [v_state]) |> ignore
          @bridge.method_if(
            @bridge.call(v_root, "querySelector", [
              @bridge.value(
                "[data-tab=\"" +
                @bridge.text(@bridge.get(v_state, "tab")) +
                "\"]",
              ),
            ]),
            "focus",
            [],
          )
          |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.get(@bridge.get(v_button, "dataset"), "action"),
          ) {
          ({
            @bridge.call(
              @bridge.invoke(v_action.val, [v_state, v_button]),
              "catch",
              [
                @bridge.value((v_error : @bridge.V) => {
                  @bridge.invoke(v_notify.val, [
                    v_state,
                    @bridge.get(v_error, "message"),
                    @bridge.value(true),
                  ])
                }),
              ],
            )
            |> ignore
            @bridge.missing
          })
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_root, "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        let v_state : @bridge.V = @bridge.call(v_panels.val, "get", [v_root])
        let v_tab : @bridge.V = @bridge.call(
          @bridge.get(v_event, "target"),
          "closest",
          [@bridge.value("[role=\"tab\"]")],
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_tab)), () => {
              @bridge.value(
                !@bridge.truth(@bridge.call(v_root, "contains", [v_tab])),
              )
            }),
          ) {
          return @bridge.missing
        }
        let v_next : @bridge.V = @bridge.invoke(v_setup_tab_for_key.val, [
          @bridge.get(@bridge.get(v_tab, "dataset"), "tab"),
          @bridge.get(v_event, "key"),
        ])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_next))) {
          return @bridge.missing
        }
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.invoke(v_capture_draft.val, [v_state]) |> ignore
        @bridge.put(v_state, "tab", v_next) |> ignore
        @bridge.invoke(v_render.val, [v_state]) |> ignore
        @bridge.method_if(
          @bridge.call(v_root, "querySelector", [
            @bridge.value("[data-tab=\"" + @bridge.text(v_next) + "\"]"),
          ]),
          "focus",
          [],
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_root, "addEventListener", [
      @bridge.value("change"),
      @bridge.value((v_event : @bridge.V) => {
        let v_state : @bridge.V = @bridge.call(v_panels.val, "get", [v_root])
        let v_input : @bridge.V = @bridge.get(v_event, "target")
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_input, "name"),
                @bridge.value("skill-file"),
              ),
            ),
          ) {
          @bridge.invoke(v_capture_draft.val, [v_state]) |> ignore
          @bridge.put(
            v_state,
            "fileIndex",
            @bridge.invoke(@bridge.environment(bindings, "Number"), [
              @bridge.get(v_input, "value"),
            ]),
          )
          |> ignore
          @bridge.invoke(v_render.val, [v_state]) |> ignore
        }
        if @bridge.truth(
            @bridge.call(v_input, "matches", [
              @bridge.value("[data-import],[data-import-folder]"),
            ]),
          ) {
          ({
            @bridge.call(
              @bridge.invoke(
                @bridge.value(() => {
                  @bridge.promise(() => {
                    let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
                    let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
                    v_workspace_id.val = @bridge.get(v_state, "workspaceId")
                    @bridge.checked_invoke(v_capture_draft.val, [v_state])
                    |> ignore
                    v_files.val = @bridge.list(
                      @bridge.spread([
                        @bridge.call(
                          @bridge.environment(bindings, "Array"),
                          "from",
                          [
                            @bridge.alternative(@bridge.get(v_input, "files"), () => {
                              @bridge.list([])
                            }),
                          ],
                        ),
                      ]),
                    )
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_files.val, "length")),
                        ),
                      ) {
                      return @bridge.missing
                    }
                    if @bridge.truth(
                        @bridge.checked_call(v_input, "hasAttribute", [
                          @bridge.value("data-import-folder"),
                        ]),
                      ) {
                      let v_id : @bridge.V = @bridge.get(
                        @bridge.checked_call(
                          @bridge.get(
                            @bridge.get(
                              v_files.val,
                              @bridge.text(@bridge.value(0)),
                            ),
                            "webkitRelativePath",
                          ),
                          "split",
                          [@bridge.value("/")],
                        ),
                        @bridge.text(@bridge.value(0)),
                      )
                      @bridge.put(
                        v_state,
                        "draft",
                        @bridge.object([
                          ("id", v_id),
                          (
                            "files",
                            @bridge.resolve(
                              @bridge.checked_call(
                                @bridge.environment(bindings, "Promise"),
                                "all",
                                [
                                  @bridge.checked_call(v_files.val, "map", [
                                    @bridge.value((v_file : @bridge.V) => {
                                      @bridge.promise(() => {
                                        @bridge.object([
                                          (
                                            "path",
                                            @bridge.checked_call(
                                              @bridge.checked_call(
                                                @bridge.checked_call(
                                                  @bridge.get(
                                                    v_file, "webkitRelativePath",
                                                  ),
                                                  "split",
                                                  [@bridge.value("/")],
                                                ),
                                                "slice",
                                                [@bridge.value(1)],
                                              ),
                                              "join",
                                              [@bridge.value("/")],
                                            ),
                                          ),
                                          (
                                            "content",
                                            @bridge.resolve(
                                              @bridge.checked_call(
                                                v_file,
                                                "text",
                                                [],
                                              ),
                                            ),
                                          ),
                                        ])
                                      })
                                    }),
                                  ]),
                                ],
                              ),
                            ),
                          ),
                        ]),
                      )
                      |> ignore
                      if @bridge.truth(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_call(
                                @bridge.get(
                                  @bridge.get(v_state, "draft"),
                                  "files",
                                ),
                                "some",
                                [
                                  @bridge.value((v_file : @bridge.V) => {
                                    @bridge.value(
                                      @bridge.equal(
                                        @bridge.get(v_file, "path"),
                                        @bridge.value("SKILL.md"),
                                      ),
                                    )
                                  }),
                                ],
                              ),
                            ),
                          ),
                        ) {
                        return @bridge.invalid(
                          @bridge.checked_construct(
                            @bridge.environment(bindings, "Error"),
                            [@bridge.value("The folder needs a SKILL.md file.")],
                          ),
                        )
                      }
                    } else {
                      @bridge.put(
                        v_state,
                        "draft",
                        @bridge.checked_invoke(v_normalize_skill_import.val, [
                          @bridge.resolve(
                            @bridge.checked_call(
                              @bridge.get(
                                v_files.val,
                                @bridge.text(@bridge.value(0)),
                              ),
                              "text",
                              [],
                            ),
                          ),
                          @bridge.get(
                            @bridge.get(
                              v_files.val,
                              @bridge.text(@bridge.value(0)),
                            ),
                            "name",
                          ),
                        ]),
                      )
                      |> ignore
                    }
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.equal(
                            v_workspace_id.val,
                            @bridge.get(v_state, "workspaceId"),
                          ),
                        ),
                      ) {
                      @bridge.put(v_state, "draft", @bridge.null_value)
                      |> ignore
                      return @bridge.missing
                    }
                    @bridge.put(
                      v_state,
                      "fileIndex",
                      @bridge.checked_call(
                        @bridge.environment(bindings, "Math"),
                        "max",
                        [
                          @bridge.value(0),
                          @bridge.checked_call(
                            @bridge.get(@bridge.get(v_state, "draft"), "files"),
                            "findIndex",
                            [
                              @bridge.value((v_file : @bridge.V) => {
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_file, "path"),
                                    @bridge.value("SKILL.md"),
                                  ),
                                )
                              }),
                            ],
                          ),
                        ],
                      ),
                    )
                    |> ignore
                    @bridge.put(v_state, "tab", @bridge.value("skills"))
                    |> ignore
                    @bridge.put(
                      v_state,
                      "message",
                      @bridge.value(
                        "Imported as a draft. Review the files, then Save and install.",
                      ),
                    )
                    |> ignore
                    @bridge.checked_invoke(v_render.val, [v_state]) |> ignore
                    @bridge.missing
                  })
                }),
                [],
              ),
              "catch",
              [
                @bridge.value((v_error : @bridge.V) => {
                  @bridge.invoke(v_notify.val, [
                    v_state,
                    @bridge.get(v_error, "message"),
                    @bridge.value(true),
                  ])
                }),
              ],
            )
            |> ignore
            @bridge.missing
          })
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.invoke(v_load.val, [v_state]) |> ignore
    @bridge.invoke(@bridge.environment(bindings, "requestAnimationFrame"), [
      @bridge.value(() => {
        @bridge.method_if(
          @bridge.call(v_root, "querySelector", [
            @bridge.value("[role=\"tab\"][aria-selected=\"true\"]"),
          ]),
          "focus",
          [],
        )
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_install_coding_setup_runtime.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_scope : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.environment(bindings, "document")
    })
    let v_mounted : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "Set"),
      [],
    )
    let v_scan : @bridge.V = @bridge.value(() => {
      for item_31735 in @bridge.entries(v_mounted) {
        let v_root : @bridge.V = item_31735
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_root, "isConnected"))),
          ) {
          @bridge.invoke(v_retain_coding_setup_draft.val, [
            @bridge.call(v_panels.val, "get", [v_root]),
          ])
          |> ignore
          @bridge.call(v_mounted, "delete", [v_root]) |> ignore
        }
      }
      for
        item_31871 in @bridge.entries(
          @bridge.call(v_scope, "querySelectorAll", [
            @bridge.value("[data-testid=\"mooncode-center\"]"),
          ]),
        ) {
        let v_center : @bridge.V = item_31871
        let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
        v_workspace_id.val = @bridge.get(
          @bridge.get(v_center, "dataset"),
          "workspaceId",
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(v_workspace_id.val)),
              () => @bridge.get(@bridge.get(v_center, "dataset"), "sessionId"),
            ),
          ) {
          @bridge.call(v_default_loads.val, "delete", [v_center]) |> ignore
          continue
        }
        let v_controls : @bridge.V = @bridge.call(v_center, "querySelector", [
          @bridge.value("[data-runtime=\"mooncode-composer-controls-v1\"]"),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_controls, "dataset"), "models"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_default_loads.val, "get", [v_center]),
                    v_workspace_id.val,
                  ),
                )
              },
            ),
          ) {
          continue
        }
        @bridge.call(v_default_loads.val, "set", [v_center, v_workspace_id.val])
        |> ignore
        ({
          @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.environment(bindings, "fetch"), [
                @bridge.value(
                  "/api/mooncode/presets/" +
                  @bridge.text(
                    @bridge.invoke(
                      @bridge.environment(bindings, "encodeURIComponent"),
                      [v_workspace_id.val],
                    ),
                  ) +
                  "",
                ),
              ]),
              "then",
              [
                @bridge.value((v_response : @bridge.V) => {
                  @bridge.promise(() => {
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_response, "ok")),
                        ),
                      ) {
                      return @bridge.missing
                    }
                    let v_presets : @bridge.V = @bridge.resolve(
                      @bridge.checked_call(v_response, "json", []),
                    )
                    if @bridge.truth(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(
                                @bridge.get(v_center, "dataset"),
                                "workspaceId",
                              ),
                              v_workspace_id.val,
                            ),
                          ),
                          () => {
                            @bridge.get(
                              @bridge.get(v_center, "dataset"),
                              "sessionId",
                            )
                          },
                        ),
                      ) {
                      return @bridge.missing
                    }
                    let v_preset : @bridge.V = @bridge.checked_call(
                      v_presets,
                      "find",
                      [
                        @bridge.value((v_item : @bridge.V) => {
                          @bridge.get(v_item, "default")
                        }),
                      ],
                    )
                    if @bridge.truth(v_preset) {
                      @bridge.checked_invoke(v_apply_coding_preset.val, [
                        v_preset, v_center,
                      ])
                      |> ignore
                    }
                    @bridge.missing
                  })
                }),
              ],
            ),
            "catch",
            [@bridge.value(() => @bridge.missing)],
          )
          |> ignore
          @bridge.missing
        })
        |> ignore
      }
      for
        item_32809 in @bridge.entries(
          @bridge.call(v_scope, "querySelectorAll", [
            @bridge.value("[data-runtime=\"mooncode-setup-v1\"]"),
          ]),
        ) {
        let v_root : @bridge.V = item_32809
        @bridge.call(v_mounted, "add", [v_root]) |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_panels.val, "has", [v_root])),
            ),
          ) {
          @bridge.invoke(v_mount.val, [v_root]) |> ignore
        } else if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.call(v_panels.val, "get", [v_root]),
                  "workspaceId",
                ),
                @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
              ),
            ),
          ) {
          @bridge.invoke(v_retain_coding_setup_draft.val, [
            @bridge.call(v_panels.val, "get", [v_root]),
          ])
          |> ignore
          let v_state : @bridge.V = @bridge.invoke(
            v_restore_coding_setup_draft.val,
            [v_root],
          )
          @bridge.call(v_panels.val, "set", [v_root, v_state]) |> ignore
          @bridge.invoke(v_render.val, [v_state]) |> ignore
          @bridge.invoke(v_load.val, [v_state]) |> ignore
        }
      }
      @bridge.missing
    })
    @bridge.invoke(v_scan, []) |> ignore
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "MutationObserver"),
      [@observers.outside_transcript(v_scan)],
    )
    @bridge.call(v_observer, "observe", [
      @bridge.alternative(@bridge.get(v_scope, "body"), () => v_scope),
      @bridge.object([
        ("subtree", @bridge.value(true)),
        ("childList", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        (
          "attributeFilter",
          @bridge.list([
            @bridge.value("data-workspace-id"),
            @bridge.value("data-session-id"),
            @bridge.value("data-models"),
          ]),
        ),
      ]),
    ])
    |> ignore
    return @bridge.value(() => @bridge.call(v_observer, "disconnect", []))
  })
  v_panels.val = @bridge.construct(@bridge.environment(bindings, "WeakMap"), [])
  v_retained_drafts.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  v_retained_field_names.val = @bridge.list([
    @bridge.value("new-file-path"),
    @bridge.value("preset-name"),
    @bridge.value("preset-model"),
    @bridge.value("preset-reasoning"),
    @bridge.value("preset-intent"),
    @bridge.value("integration-id"),
    @bridge.value("integration-url"),
    @bridge.value("integration-token"),
    @bridge.value("knowledge-embedding-url"),
    @bridge.value("knowledge-embedding-model"),
    @bridge.value("knowledge-embedding-token"),
    @bridge.value("knowledge-query"),
  ])
  v_default_loads.val = @bridge.construct(
    @bridge.environment(bindings, "WeakMap"),
    [],
  )
  v_escape.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.or_else(v_value, () => @bridge.value("")),
      ]),
      "replace",
      [
        @bridge.construct(@bridge.environment(bindings, "RegExp"), [
          @bridge.value("[&<>\"']"),
          @bridge.value("g"),
        ]),
        @bridge.value((v_c : @bridge.V) => {
          @bridge.get(
            @bridge.object([
              ("&", @bridge.value("&amp;")),
              ("<", @bridge.value("&lt;")),
              (">", @bridge.value("&gt;")),
              ("\"", @bridge.value("&quot;")),
              ("'", @bridge.value("&#39;")),
            ]),
            @bridge.text(v_c),
          )
        }),
      ],
    )
  })
  v_template.val = @bridge.value(
    "---\nname: review-changes\ndescription: Review changes for correctness and clarity.\n---\n\n# Review changes\n\nDescribe when and how the agent should use this skill.\n",
  )
  v_sections.val = @bridge.list([
    @bridge.list([
      @bridge.value("skills"),
      @bridge.value("Skills"),
      @bridge.value("files"),
    ]),
    @bridge.list([
      @bridge.value("instructions"),
      @bridge.value("Instructions"),
      @bridge.value("book"),
    ]),
    @bridge.list([
      @bridge.value("knowledge"),
      @bridge.value("Knowledge"),
      @bridge.value("search"),
    ]),
    @bridge.list([
      @bridge.value("presets"),
      @bridge.value("Models"),
      @bridge.value("settings"),
    ]),
    @bridge.list([
      @bridge.value("prompts"),
      @bridge.value("Prompts"),
      @bridge.value("chat"),
    ]),
    @bridge.list([
      @bridge.value("integrations"),
      @bridge.value("Connections"),
      @bridge.value("plug"),
    ]),
    @bridge.list([
      @bridge.value("history"),
      @bridge.value("History"),
      @bridge.value("history"),
    ]),
  ])
  if @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.environment(bindings, "document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    @bridge.invoke(v_install_coding_setup_runtime.val, []) |> ignore
  }
  // Return instance-local diagnostics only to an explicitly supplied observer.
  let observer = @bridge.get(bindings, "observe")
  if @bridge.present(observer) {
    @bridge.invoke(observer, [@bridge.object([("mount", v_mount.val)])])
    |> ignore
  }

  @bridge.object([
    ("setupTabForKey", v_setup_tab_for_key.val),
    ("normalizeSkillImport", v_normalize_skill_import.val),
    ("applyCodingPreset", v_apply_coding_preset.val),
    ("retainCodingSetupDraft", v_retain_coding_setup_draft.val),
    ("restoreCodingSetupDraft", v_restore_coding_setup_draft.val),
    ("syncSetupActions", v_sync_setup_actions.val),
    ("installCodingSetupRuntime", v_install_coding_setup_runtime.val),
  ])
}
