///|
/// ui/rabbita-desk/mooncode-suggestions-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_records : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_record : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_persist : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current_input : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_moon_code_suggestions : Ref[@bridge.V] = Ref(@bridge.missing)
  v_read_record.val = @bridge.value((v_key : @bridge.V) => {
    if @bridge.truth(@bridge.call(v_records.val, "has", [v_key])) {
      return @bridge.call(v_records.val, "get", [v_key])
    }
    let mut v_record : @bridge.V = @bridge.object([
      ("signature", @bridge.value("")),
      ("items", @bridge.list([])),
      ("dismissed", @bridge.list([])),
      ("hidden", @bridge.value(false)),
    ])
    match
      @bridge.attempt(() => {
        let v_saved : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "parse",
          [@bridge.call(@bridge.global("localStorage"), "getItem", [v_key])],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(v_saved, () => {
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_saved, "items"),
                ])
              }),
              () => {
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_saved, "dismissed"),
                ])
              },
            ),
          ) {
          ({
            v_record = v_saved
            v_record
          })
          |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    @bridge.call(v_records.val, "set", [v_key, v_record]) |> ignore
    return v_record
  })
  v_persist.val = @bridge.value((v_key : @bridge.V, v_record : @bridge.V) => {
    @bridge.call(v_records.val, "set", [v_key, v_record]) |> ignore
    match
      @bridge.attempt(() => {
        @bridge.call(@bridge.global("localStorage"), "setItem", [
          v_key,
          @bridge.call(@bridge.global("JSON"), "stringify", [v_record]),
        ])
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    @bridge.missing
  })
  v_current_input.val = @bridge.value((v_root : @bridge.V) => {
    let v_messages : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_root, "querySelectorAll", [
            @bridge.value(".mooncode-message"),
          ]),
        ]),
      ]),
    )
    let v_assistant : @bridge.V = @bridge.call(
      @bridge.call(v_messages, "filter", [
        @bridge.value((v_message : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_message, "dataset"), "role"),
              @bridge.value("assistant"),
            ),
          )
        }),
      ]),
      "at",
      [@bridge.value(-@bridge.number(@bridge.value(1)))],
    )
    let v_user : @bridge.V = @bridge.call(
      @bridge.call(v_messages, "filter", [
        @bridge.value((v_message : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_message, "dataset"), "role"),
              @bridge.value("user"),
            ),
          )
        }),
      ]),
      "at",
      [@bridge.value(-@bridge.number(@bridge.value(1)))],
    )
    let v_latest_command : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_root, "querySelectorAll", [
                @bridge.value(".mooncode-tool-card"),
              ]),
            ]),
          ]),
        ),
        "filter",
        [
          @bridge.value((v_card : @bridge.V) => {
            @bridge.call(v_card, "querySelector", [
              @bridge.value(".mooncode-tool-section.command pre"),
            ])
          }),
        ],
      ),
      "at",
      [@bridge.value(-@bridge.number(@bridge.value(1)))],
    )
    let v_failure : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_latest_command, "dataset"), "state"),
            @bridge.value("failed"),
          ),
        ),
      ) {
      v_latest_command
    } else {
      @bridge.null_value
    }
    return @bridge.object([
      (
        "answer",
        @bridge.alternative(
          @bridge.method_if(
            @bridge.method_if(
              @bridge.get(
                @bridge.method_if(v_assistant, "querySelector", [
                  @bridge.value(".mooncode-message-body"),
                ]),
                "textContent",
              ),
              "trim",
              [],
            ),
            "slice",
            [@bridge.value(-@bridge.number(@bridge.value(6000)))],
          ),
          () => @bridge.value(""),
        ),
      ),
      (
        "user",
        @bridge.alternative(
          @bridge.method_if(
            @bridge.method_if(
              @bridge.get(
                @bridge.method_if(v_user, "querySelector", [
                  @bridge.value(".mooncode-message-body"),
                ]),
                "textContent",
              ),
              "trim",
              [],
            ),
            "slice",
            [@bridge.value(0), @bridge.value(1600)],
          ),
          () => @bridge.value(""),
        ),
      ),
      (
        "status",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_assistant, "dataset"), "status"),
          () => @bridge.value(""),
        ),
      ),
      (
        "failedCommand",
        @bridge.alternative(
          @bridge.method_if(
            @bridge.method_if(
              @bridge.get(
                @bridge.method_if(v_failure, "querySelector", [
                  @bridge.value(".mooncode-tool-section.command pre"),
                ]),
                "textContent",
              ),
              "trim",
              [],
            ),
            "slice",
            [@bridge.value(0), @bridge.value(2000)],
          ),
          () => @bridge.value(""),
        ),
      ),
      (
        "selectedPath",
        @bridge.alternative(
          @bridge.get(
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-runtime=\"mooncode-developer-tools-v1\"]"),
              ]),
              "dataset",
            ),
            "sourcePath",
          ),
          () => @bridge.value(""),
        ),
      ),
    ])
  })
  v_make_button.val = @bridge.value((
    v_text : @bridge.V,
    v_action : @bridge.V,
    v_title : @bridge.V,
  ) => {
    let v_button : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_button, "textContent", v_text) |> ignore
    if @bridge.truth(v_title) {
      @bridge.put(v_button, "title", v_title) |> ignore
    }
    @bridge.call(v_button, "addEventListener", [
      @bridge.value("click"),
      v_action,
    ])
    |> ignore
    return v_button
  })
  v_install_moon_code_suggestions.val = @bridge.value(() => {
    let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_root : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("[data-testid=\"mooncode-center\"]")],
    )
    let v_composer : @bridge.V = @bridge.method_if(v_root, "querySelector", [
      @bridge.value(".mooncode-composer"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_composer))) {
      return @bridge.missing
    }
    let v_input : @bridge.V = @bridge.invoke(v_current_input.val, [v_root])
    if @bridge.truth(
        @bridge.call(
          @bridge.list([
            @bridge.value("running"),
            @bridge.value("streaming"),
            @bridge.value("pending"),
          ]),
          "includes",
          [@bridge.get(v_input, "status")],
        ),
      ) {
      @bridge.method_if(
        @bridge.call(v_composer, "querySelector", [
          @bridge.value(".mooncode-suggestions"),
        ]),
        "remove",
        [],
      )
      |> ignore
      return @bridge.missing
    }
    let v_key : @bridge.V = @bridge.value(
      "moondesk.suggestions." +
      @bridge.text(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
          () => @bridge.value("general"),
        ),
      ) +
      "." +
      @bridge.text(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_root, "dataset"), "sessionId"),
          () => @bridge.value("new"),
        ),
      ) +
      "",
    )
    let v_signature : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "suggestionSignature"),
      [v_input],
    )
    let mut v_record : @bridge.V = @bridge.invoke(v_read_record.val, [v_key])
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_record, "signature"), v_signature),
        ),
      ) {
      ({
        v_record = @bridge.object([
          ("signature", v_signature),
          (
            "items",
            @bridge.invoke(@bridge.get(bindings, "conversationSuggestions"), [
              v_input,
            ]),
          ),
          ("dismissed", @bridge.list([])),
          ("hidden", @bridge.get(v_record, "hidden")),
        ])
        v_record
      })
      |> ignore
      @bridge.invoke(v_persist.val, [v_key, v_record]) |> ignore
    }
    let v_render_key : @bridge.V = @bridge.value(
      "" +
      @bridge.text(v_key) +
      ":" +
      @bridge.text(v_signature) +
      ":" +
      @bridge.text(@bridge.get(v_record, "hidden")) +
      ":" +
      @bridge.text(
        @bridge.call(@bridge.get(v_record, "dismissed"), "join", [
          @bridge.value(","),
        ]),
      ) +
      "",
    )
    let v_previous : @bridge.V = @bridge.call(v_composer, "querySelector", [
      @bridge.value(".mooncode-suggestions"),
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_previous, "dataset"), "renderKey"),
            v_render_key,
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.method_if(v_previous, "remove", []) |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.get(@bridge.get(v_record, "items"), "length")),
        ),
      ) {
      return @bridge.missing
    }
    let v_shell : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("section")],
    )
    @bridge.put(v_shell, "className", @bridge.value("mooncode-suggestions"))
    |> ignore
    @bridge.put(@bridge.get(v_shell, "dataset"), "renderKey", v_render_key)
    |> ignore
    @bridge.put(
      @bridge.get(v_shell, "dataset"),
      "testid",
      @bridge.value("mooncode-suggestions"),
    )
    |> ignore
    @bridge.call(v_shell, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Suggested next steps based on this conversation"),
    ])
    |> ignore
    let v_heading : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(
      v_heading,
      "className",
      @bridge.value("mooncode-suggestions-heading"),
    )
    |> ignore
    let v_toggle : @bridge.V = @bridge.invoke(v_make_button.val, [
      if @bridge.truth(@bridge.get(v_record, "hidden")) {
        @bridge.value("Show")
      } else {
        @bridge.value("Hide")
      },
      @bridge.value(() => {
        @bridge.put(
          v_record,
          "hidden",
          @bridge.value(!@bridge.truth(@bridge.get(v_record, "hidden"))),
        )
        |> ignore
        @bridge.invoke(v_persist.val, [v_key, v_record]) |> ignore
        @bridge.invoke(v_install_moon_code_suggestions.val, []) |> ignore
        @bridge.missing
      }),
    ])
    @bridge.call(v_toggle, "setAttribute", [
      @bridge.value("aria-expanded"),
      @bridge.invoke(@bridge.global("String"), [
        @bridge.value(!@bridge.truth(@bridge.get(v_record, "hidden"))),
      ]),
    ])
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
      v_toggle,
      if @bridge.truth(@bridge.get(v_record, "hidden")) {
        @bridge.value("chevron-down")
      } else {
        @bridge.value("chevron-up")
      },
      @bridge.invoke(@bridge.get(bindings, "uiText"), [
        if @bridge.truth(@bridge.get(v_record, "hidden")) {
          @bridge.value("Show suggestions")
        } else {
          @bridge.value("Hide suggestions")
        },
      ]),
    ])
    |> ignore
    @bridge.call(v_heading, "append", [v_toggle]) |> ignore
    @bridge.call(v_shell, "append", [v_heading]) |> ignore
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_record, "hidden"))),
      ) {
      let v_items : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.put(
        v_items,
        "className",
        @bridge.value("mooncode-suggestions-items"),
      )
      |> ignore
      for
        item_4016 in @bridge.entries(
          @bridge.call(@bridge.get(v_record, "items"), "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_record, "dismissed"), "includes", [
                    @bridge.get(v_item, "id"),
                  ]),
                ),
              )
            }),
          ]),
        ) {
        let v_suggestion : @bridge.V = item_4016
        let v_group : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("div")],
        )
        @bridge.put(v_group, "className", @bridge.value("mooncode-suggestion"))
        |> ignore
        let v_choose : @bridge.V = @bridge.invoke(v_make_button.val, [
          @bridge.get(v_suggestion, "label"),
          @bridge.value(() => {
            let v_field : @bridge.V = @bridge.call(v_root, "querySelector", [
              @bridge.value("[data-testid=\"mooncode-input\"]"),
            ])
            if @bridge.truth(@bridge.value(!@bridge.truth(v_field))) {
              return @bridge.missing
            }
            @bridge.put(
              v_field,
              "value",
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_field, "value")) +
                "" +
                @bridge.text(
                  if @bridge.truth(
                      @bridge.call(@bridge.get(v_field, "value"), "trim", []),
                    ) {
                    @bridge.value("\n\n")
                  } else {
                    @bridge.value("")
                  },
                ) +
                "" +
                @bridge.text(@bridge.get(v_suggestion, "text")) +
                "",
              ),
            )
            |> ignore
            @bridge.call(v_field, "dispatchEvent", [
              @bridge.construct(@bridge.global("InputEvent"), [
                @bridge.value("input"),
                @bridge.object([
                  ("bubbles", @bridge.value(true)),
                  ("composed", @bridge.value(true)),
                  ("inputType", @bridge.value("insertText")),
                  ("data", @bridge.get(v_suggestion, "text")),
                ]),
              ]),
            ])
            |> ignore
            @bridge.call(v_field, "focus", []) |> ignore
            @bridge.missing
          }),
          @bridge.get(v_suggestion, "reason"),
        ])
        let v_dismiss : @bridge.V = @bridge.invoke(v_make_button.val, [
          @bridge.value("×"),
          @bridge.value(() => {
            @bridge.call(@bridge.get(v_record, "dismissed"), "push", [
              @bridge.get(v_suggestion, "id"),
            ])
            |> ignore
            @bridge.invoke(v_persist.val, [v_key, v_record]) |> ignore
            @bridge.invoke(v_install_moon_code_suggestions.val, []) |> ignore
            @bridge.missing
          }),
        ])
        @bridge.put(
          v_dismiss,
          "className",
          @bridge.value("mooncode-suggestion-dismiss"),
        )
        |> ignore
        @bridge.call(v_dismiss, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value(
              "Dismiss " +
              @bridge.text(
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.get(v_suggestion, "label"),
                ]),
              ) +
              "",
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_group, "append", [v_choose, v_dismiss]) |> ignore
        @bridge.call(v_items, "append", [v_group]) |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_items, "children"), "length"),
            ),
          ),
        ) {
        @bridge.call(v_items, "append", [
          @bridge.invoke(v_make_button.val, [
            @bridge.value("Show suggestions again"),
            @bridge.value(() => {
              @bridge.put(v_record, "dismissed", @bridge.list([])) |> ignore
              @bridge.invoke(v_persist.val, [v_key, v_record]) |> ignore
              @bridge.invoke(v_install_moon_code_suggestions.val, []) |> ignore
              @bridge.missing
            }),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_shell, "append", [v_items]) |> ignore
    }
    v_field.val = @bridge.call(v_composer, "querySelector", [
      @bridge.value(".composer-field"),
    ])
    if @bridge.truth(v_field.val) {
      @bridge.call(v_field.val, "before", [v_shell]) |> ignore
    } else {
      @bridge.call(v_composer, "prepend", [v_shell]) |> ignore
    }
    @bridge.missing
  })
  v_records.val = @bridge.construct(@bridge.global("Map"), [])
  let mut v_scheduled : @bridge.V = @bridge.value(false)
  if @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.global("document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    @bridge.invoke(v_install_moon_code_suggestions.val, []) |> ignore
    @bridge.call(
      @bridge.construct(@bridge.global("MutationObserver"), [
        @bridge.value(() => {
          if @bridge.truth(v_scheduled) {
            return @bridge.missing
          }
          ({
            v_scheduled = @bridge.value(true)
            v_scheduled
          })
          |> ignore
          @bridge.invoke(@bridge.global("requestAnimationFrame"), [
            @bridge.value(() => {
              ({
                v_scheduled = @bridge.value(false)
                v_scheduled
              })
              |> ignore
              @bridge.invoke(v_install_moon_code_suggestions.val, []) |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.missing
        }),
      ]),
      "observe",
      [
        @bridge.get(@bridge.global("document"), "documentElement"),
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("subtree", @bridge.value(true)),
          ("attributes", @bridge.value(true)),
          (
            "attributeFilter",
            @bridge.list([
              @bridge.value("data-session-id"),
              @bridge.value("data-status"),
              @bridge.value("data-workspace-id"),
              @bridge.value("data-source-path"),
            ]),
          ),
        ]),
      ],
    )
    |> ignore
  }
  @bridge.object([
    ("installMoonCodeSuggestions", v_install_moon_code_suggestions.val),
  ])
}
