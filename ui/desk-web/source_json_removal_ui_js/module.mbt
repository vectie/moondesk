///|
/// ui/rabbita-desk/source-json-removal-ui.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_plans : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_json_removal_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reset_json_removal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_json_removal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_act_json_removal : Ref[@bridge.V] = Ref(@bridge.missing)
  v_create_json_removal_panel.val = @bridge.value((
    v_panel : @bridge.V,
    v_button : @bridge.V,
  ) => {
    @bridge.call(v_panel, "append", [
      @bridge.invoke(v_button, [
        @bridge.value("remove-review"),
        @bridge.value("Preview removal of displayed member or item"),
      ]),
      @bridge.invoke(v_button, [
        @bridge.value("remove-apply"),
        @bridge.value("Remove from draft"),
      ]),
      @bridge.invoke(v_button, [
        @bridge.value("remove-cancel"),
        @bridge.value("Cancel removal"),
      ]),
    ])
    |> ignore
    let v_preview : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("pre")],
    )
    @bridge.call(v_preview, "setAttribute", [
      @bridge.value("data-json-remove-preview"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.call(v_preview, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("JSON removal preview"),
    ])
    |> ignore
    @bridge.call(v_preview, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_preview, "style"),
      "whiteSpace",
      @bridge.value("pre-wrap"),
    )
    |> ignore
    @bridge.call(v_panel, "append", [v_preview]) |> ignore
    @bridge.put(
      @bridge.invoke(v_apply_button.val, [v_panel]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.missing
  })
  v_reset_json_removal.val = @bridge.value((v_panel : @bridge.V) => {
    @bridge.call(v_plans.val, "delete", [v_panel]) |> ignore
    @bridge.put(
      @bridge.invoke(v_field.val, [v_panel]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_apply_button.val, [v_panel]),
      "disabled",
      @bridge.value(true),
    )
    |> ignore
    @bridge.missing
  })
  v_sync_json_removal.val = @bridge.value((
    v_parts : @bridge.V,
    v_panel : @bridge.V,
    v_state : @bridge.V,
  ) => {
    let v_saved : @bridge.V = @bridge.call(v_plans.val, "get", [v_panel])
    if @bridge.truth(
        @bridge.and_then(v_saved, () => {
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_saved, "identity"),
                    @bridge.get(v_state, "identity"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_saved, "plan"), "text"),
                      @bridge.get(v_state, "text"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_saved, "plan"), "pointer"),
                    @bridge.get(v_state, "pointer"),
                  ),
                )
              },
            ),
            () => @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
          )
        }),
      ) {
      @bridge.invoke(v_reset_json_removal.val, [v_panel]) |> ignore
    }
    @bridge.put(
      @bridge.call(v_panel, "querySelector", [
        @bridge.value("[data-action=\"source-json-remove-review\"]"),
      ]),
      "disabled",
      @bridge.alternative(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_state, "node"))),
        ),
        () => @bridge.value(!@bridge.truth(@bridge.get(v_state, "pointer"))),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_apply_button.val, [v_panel]),
      "disabled",
      @bridge.alternative(
        @bridge.get(@bridge.get(v_parts, "editor"), "disabled"),
        () => {
          @bridge.value(
            !@bridge.truth(@bridge.call(v_plans.val, "has", [v_panel])),
          )
        },
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_act_json_removal.val = @bridge.value((
    v_parts : @bridge.V,
    v_panel : @bridge.V,
    v_state : @bridge.V,
    v_kind : @bridge.V,
  ) => {
    match
      @bridge.attempt(() => {
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("cancel"))),
          ) {
          @bridge.invoke(v_reset_json_removal.val, [v_panel]) |> ignore
          return Some(@bridge.missing)
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("review"))),
          ) {
          let v_plan : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "prepareJsonRemoval"),
            [
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
              @bridge.get(v_state, "pointer"),
            ],
          )
          @bridge.call(v_plans.val, "set", [
            v_panel,
            @bridge.object([
              ("identity", @bridge.get(v_state, "identity")),
              ("plan", v_plan),
            ]),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v_field.val, [v_panel]),
            "textContent",
            @bridge.add(
              @bridge.value(
                "Remove " +
                @bridge.text(@bridge.get(v_state, "pointer")) +
                " from the unsaved draft. Array positions after it shift down.\nBefore:\n" +
                @bridge.text(
                  @bridge.call(@bridge.get(v_plan, "before"), "slice", [
                    @bridge.value(0),
                    @bridge.value(4000),
                  ]),
                ) +
                "\nAfter:\n" +
                @bridge.text(
                  @bridge.call(@bridge.get(v_plan, "after"), "slice", [
                    @bridge.value(0),
                    @bridge.value(4000),
                  ]),
                ) +
                "",
              ),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_plan, "before"), "length"),
                      @bridge.value(4000),
                      ">",
                    ),
                  ),
                ) {
                @bridge.value(
                  "\nPreview shortened to 4,000 units; apply removes the complete member/item.",
                )
              } else {
                @bridge.value("")
              },
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v_apply_button.val, [v_panel]),
            "disabled",
            @bridge.value(false),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("apply"))),
          ) {
          let v_plan : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_saved : @bridge.V = @bridge.call(v_plans.val, "get", [v_panel])
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_saved)), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_saved, "identity"),
                    @bridge.get(v_state, "identity"),
                  ),
                )
              }),
            ) {
            return Some(
              @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value("Preview the removal first."),
                ]),
              ),
            )
          }
          v_plan.val = @bridge.get(v_saved, "plan")
          let v_output : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "applyJsonRemoval"),
            [
              v_plan.val,
              @bridge.get(@bridge.get(v_parts, "editor"), "value"),
              @bridge.get(v_state, "pointer"),
            ],
          )
          let v_selection : @bridge.V = @bridge.list([
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionStart"),
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionEnd"),
            @bridge.get(@bridge.get(v_parts, "editor"), "selectionDirection"),
          ])
          match
            @bridge.attempt(() => {
              @bridge.call(@bridge.get(v_parts, "editor"), "setRangeText", [
                @bridge.value(""),
                @bridge.get(v_plan.val, "start"),
                @bridge.get(v_plan.val, "end"),
                @bridge.value("select"),
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_parts, "editor"), "value"),
                      v_output,
                    ),
                  ),
                ) {
                return Some(
                  @bridge.throw_error(
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value(
                        "Editor did not retain the prepared removal.",
                      ),
                    ]),
                  ),
                )
              }
              None
            }) {
            Ok(Some(result)) => return Some(result)
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.put(
                @bridge.get(v_parts, "editor"),
                "value",
                @bridge.get(v_plan.val, "text"),
              )
              |> ignore
              @bridge.call(
                @bridge.get(v_parts, "editor"),
                "setSelectionRange",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_selection]),
                ]),
              )
              |> ignore
              return Some(@bridge.throw_error(v_error))
            }
          }
          @bridge.invoke(v_reset_json_removal.val, [v_panel]) |> ignore
          @bridge.put(
            v_state,
            "pointer",
            @bridge.get(v_plan.val, "parentPointer"),
          )
          |> ignore
          @bridge.put(
            @bridge.call(v_panel, "querySelector", [
              @bridge.value("[data-json-pointer]"),
            ]),
            "value",
            @bridge.get(v_state, "pointer"),
          )
          |> ignore
          @bridge.call(@bridge.get(v_parts, "editor"), "dispatchEvent", [
            @bridge.construct(@bridge.global("Event"), [
              @bridge.value("input"),
              @bridge.object([("bubbles", @bridge.value(true))]),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_parts, "editor"), "focus", []) |> ignore
          @bridge.put(
            @bridge.call(v_panel, "querySelector", [
              @bridge.value("[data-json-status]"),
            ]),
            "textContent",
            @bridge.value(
              "Removed from the unsaved draft. Use Undo or Save when ready.",
            ),
          )
          |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        @bridge.invoke(v_reset_json_removal.val, [v_panel]) |> ignore
        @bridge.put(
          @bridge.invoke(v_field.val, [v_panel]),
          "textContent",
          @bridge.get(v_error, "message"),
        )
        |> ignore
      }
    }
    @bridge.missing
  })
  v_plans.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_field.val = @bridge.value((v_panel : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-json-remove-preview]"),
    ])
  })
  v_apply_button.val = @bridge.value((v_panel : @bridge.V) => {
    @bridge.call(v_panel, "querySelector", [
      @bridge.value("[data-action=\"source-json-remove-apply\"]"),
    ])
  })
  @bridge.object([
    ("createJsonRemovalPanel", v_create_json_removal_panel.val),
    ("resetJsonRemoval", v_reset_json_removal.val),
    ("syncJsonRemoval", v_sync_json_removal.val),
    ("actJsonRemoval", v_act_json_removal.val),
  ])
}
