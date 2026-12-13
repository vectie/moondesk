///|
/// ui/rabbita-desk/living-artifacts-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_artifact_message_contract : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_host_message_contract : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_living_artifact_path_prefix : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_living_artifact_transition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_living_artifact_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_living_artifact_message : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_living_artifact_bridge : Ref[@bridge.V] = Ref(@bridge.missing)
  v_living_artifact_transition.val = @bridge.value((
    v_records : @bridge.V,
    v_updated : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_updated, "id"))),
      ) {
      return v_records
    }
    return @bridge.list(
      @bridge.spread([
        @bridge.list([v_updated]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_records, "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(v_updated, "id"),
                ),
              )
            }),
          ]),
        ]),
      ]),
    )
  })
  v_living_artifact_path.val = @bridge.value((v_id : @bridge.V) => {
    return @bridge.value(
      "" +
      @bridge.text(v_living_artifact_path_prefix.val) +
      "" +
      @bridge.text(
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(v_id, () => @bridge.value("")),
        ]),
      ) +
      "/index.html",
    )
  })
  v_living_artifact_message.val = @bridge.value((
    v_value : @bridge.V,
    v_selected_path : @bridge.V,
  ) => {
    let v_command : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_label : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_value)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_value, "contract"),
              v_artifact_message_contract.val,
            ),
          )
        }),
      ) {
      return @bridge.null_value
    }
    let v_artifact_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(@bridge.get(v_value, "artifact_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_artifact_id)), () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_artifact_id, "length"),
                @bridge.value(400),
                ">",
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                v_selected_path,
                @bridge.invoke(v_living_artifact_path.val, [v_artifact_id]),
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_value, "type"), @bridge.value("ready")),
        ),
      ) {
      return @bridge.object([
        ("type", @bridge.value("ready")),
        ("artifact_id", v_artifact_id),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_value, "type"), @bridge.value("command")),
        ),
      ) {
      return @bridge.null_value
    }
    v_command.val = @bridge.invoke(@bridge.global("String"), [
      @bridge.alternative(@bridge.get(v_value, "command"), () => {
        @bridge.value("")
      }),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("add-item"),
                @bridge.value("toggle-item"),
                @bridge.value("set-value"),
              ]),
              "includes",
              [v_command.val],
            ),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    v_label.val = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(@bridge.get(v_value, "label"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    let v_item_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(@bridge.get(v_value, "item_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    let v_item_value : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(@bridge.get(v_value, "value"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_label.val, "length"),
                @bridge.value(500),
                ">",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_item_id, "length"),
                  @bridge.value(500),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_item_value, "length"),
                @bridge.value(4000),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_command.val, @bridge.value("add-item"))),
          () => @bridge.value(!@bridge.truth(v_label.val)),
        ),
      ) {
      return @bridge.null_value
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            !@bridge.equal(v_command.val, @bridge.value("add-item")),
          ),
          () => @bridge.value(!@bridge.truth(v_item_id)),
        ),
      ) {
      return @bridge.null_value
    }
    return @bridge.object([
      ("type", @bridge.value("command")),
      ("artifact_id", v_artifact_id),
      ("command", v_command.val),
      ("item_id", v_item_id),
      ("label", v_label.val),
      ("value", v_item_value),
    ])
  })
  v_install_living_artifact_bridge.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_1548 : @bridge.V = arg_0
    let v_get_state : @bridge.V = @bridge.get(group_1548, "getState")
    let v_on_saved : @bridge.V = @bridge.get(group_1548, "onSaved")
    let v_on_error : @bridge.V = @bridge.get(group_1548, "onError")
    let v_send_state : @bridge.V = @bridge.value((
      v_iframe : @bridge.V,
      v_artifact : @bridge.V,
    ) => {
      @bridge.method_if(@bridge.get(v_iframe, "contentWindow"), "postMessage", [
        @bridge.object([
          ("contract", v_host_message_contract.val),
          ("artifact_id", @bridge.get(v_artifact, "id")),
          ("artifact", v_artifact),
        ]),
        @bridge.value("*"),
      ])
      |> ignore
      @bridge.missing
    })
    let v_listener : @bridge.V = @bridge.value((v_event : @bridge.V) => {
      @bridge.promise(() => {
        let v_iframe : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"browser-preview-frame\"]")],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(
                      @bridge.global("HTMLIFrameElement"),
                      "prototype",
                    ),
                    "isPrototypeOf",
                    [v_iframe],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_event, "source"),
                    @bridge.get(v_iframe, "contentWindow"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_state : @bridge.V = @bridge.checked_invoke(v_get_state, [])
        let v_message : @bridge.V = @bridge.checked_invoke(
          v_living_artifact_message.val,
          [@bridge.get(v_event, "data"), @bridge.get(v_state, "selectedPath")],
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_message)), () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_state, "workspaceId")))
            }),
          ) {
          return @bridge.missing
        }
        match
          @bridge.attempt_async(() => {
            let v_response : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_artifact : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_message, "type"),
                    @bridge.value("ready"),
                  ),
                ),
              ) {
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.global("fetch"), [
                  @bridge.value(
                    "/api/living-artifacts?workspace_id=" +
                    @bridge.text(
                      @bridge.checked_invoke(
                        @bridge.global("encodeURIComponent"),
                        [@bridge.get(v_state, "workspaceId")],
                      ),
                    ) +
                    "&id=" +
                    @bridge.text(
                      @bridge.checked_invoke(
                        @bridge.global("encodeURIComponent"),
                        [@bridge.get(v_message, "artifact_id")],
                      ),
                    ) +
                    "",
                  ),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("load failed"),
                    ]),
                  ),
                )
              }
              let v_payload : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_response, "json", []),
              )
              let v_artifact : @bridge.V = if @bridge.truth(
                  @bridge.checked_call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_payload, "artifacts"),
                  ]),
                ) {
                @bridge.get(
                  @bridge.get(v_payload, "artifacts"),
                  @bridge.text(@bridge.value(0)),
                )
              } else {
                @bridge.null_value
              }
              if @bridge.truth(@bridge.value(!@bridge.truth(v_artifact))) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("artifact missing"),
                    ]),
                  ),
                )
              }
              @bridge.checked_invoke(v_send_state, [v_iframe, v_artifact])
              |> ignore
              @bridge.checked_invoke_if(v_on_saved, [v_artifact]) |> ignore
              return Some(@bridge.missing)
            }
            v_response.val = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value("/api/living-artifacts"),
                @bridge.object([
                  ("method", @bridge.value("POST")),
                  (
                    "headers",
                    @bridge.object([
                      ("content-type", @bridge.value("application/json")),
                    ]),
                  ),
                  (
                    "body",
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      @bridge.object([
                        ("action", @bridge.value("command")),
                        ("workspace_id", @bridge.get(v_state, "workspaceId")),
                        ("id", @bridge.get(v_message, "artifact_id")),
                        ("command", @bridge.get(v_message, "command")),
                        ("item_id", @bridge.get(v_message, "item_id")),
                        ("label", @bridge.get(v_message, "label")),
                        ("value", @bridge.get(v_message, "value")),
                      ]),
                    ]),
                  ),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response.val, "ok"))),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("save failed"),
                  ]),
                ),
              )
            }
            v_artifact.val = @bridge.resolve(
              @bridge.checked_call(v_response.val, "json", []),
            )
            @bridge.checked_invoke(v_send_state, [v_iframe, v_artifact.val])
            |> ignore
            @bridge.checked_invoke_if(v_on_saved, [v_artifact.val]) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.checked_invoke_if(v_on_error, [
              @bridge.checked_invoke(@bridge.global("String"), [v_error]),
            ])
            |> ignore
          }
        }
        @bridge.missing
      })
    })
    @bridge.call(@bridge.global("globalThis"), "addEventListener", [
      @bridge.value("message"),
      v_listener,
    ])
    |> ignore
    return @bridge.value(() => {
      @bridge.call(@bridge.global("globalThis"), "removeEventListener", [
        @bridge.value("message"),
        v_listener,
      ])
    })
  })
  v_artifact_message_contract.val = @bridge.value(
    "moondesk.living-artifact-message.v1",
  )
  v_host_message_contract.val = @bridge.value(
    "moondesk.living-artifact-host.v1",
  )
  v_living_artifact_path_prefix.val = @bridge.value(
    "book/site/generated/living/",
  )
  @bridge.object([
    ("installLivingArtifactBridge", v_install_living_artifact_bridge.val),
    ("livingArtifactMessage", v_living_artifact_message.val),
    ("livingArtifactPath", v_living_artifact_path.val),
    ("livingArtifactTransition", v_living_artifact_transition.val),
  ])
}
