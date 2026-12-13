///|
/// ui/rabbita-desk/workspace-room-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_rooms : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_active_room : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_refresh_timer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_profile_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_room_messages : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reaction_counts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_el : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_profile : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_workspace_room : Ref[@bridge.V] = Ref(@bridge.missing)
  v_room_messages.val = @bridge.value((
    v_messages : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_parent : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
    return @bridge.call(v_messages, "filter", [
      @bridge.value((v_message : @bridge.V) => {
        @bridge.value(
          @bridge.equal(
            @bridge.alternative(@bridge.get(v_message, "reply_to"), () => {
              @bridge.value("")
            }),
            v_parent,
          ),
        )
      }),
    ])
  })
  v_reaction_counts.val = @bridge.value((v_message : @bridge.V) => {
    return @bridge.call(
      @bridge.alternative(@bridge.get(v_message, "reactions"), () => {
        @bridge.list([])
      }),
      "reduce",
      [
        @bridge.value((v_counts : @bridge.V, v_item : @bridge.V) => {
          @bridge.put(
            v_counts,
            @bridge.text(@bridge.get(v_item, "reaction")),
            @bridge.add(
              @bridge.alternative(
                @bridge.get(
                  v_counts,
                  @bridge.text(@bridge.get(v_item, "reaction")),
                ),
                () => @bridge.value(0),
              ),
              @bridge.value(1),
            ),
          )
          |> ignore
          return v_counts
        }),
        @bridge.object([]),
      ],
    )
  })
  v_el.val = @bridge.value((
    v_tag : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_class_name : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("")
    })
    let v_text : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_node : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [v_tag],
    )
    @bridge.put(v_node, "className", v_class_name) |> ignore
    @bridge.put(v_node, "textContent", v_text) |> ignore
    return v_node
  })
  v_button.val = @bridge.value((v_label : @bridge.V, v_callback : @bridge.V) => {
    let v_node : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("button"),
      @bridge.value("secondary-button"),
      v_label,
    ])
    @bridge.put(v_node, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_node, "addEventListener", [
      @bridge.value("click"),
      v_callback,
    ])
    |> ignore
    return v_node
  })
  v_read_profile.val = @bridge.value(() => {
    match
      @bridge.attempt(() => {
        let v_stored : @bridge.V = @bridge.call(
          @bridge.environment(bindings, "JSON"),
          "parse",
          [
            @bridge.alternative(
              @bridge.call(
                @bridge.environment(bindings, "localStorage"),
                "getItem",
                [v_profile_key.val],
              ),
              () => @bridge.value("{}"),
            ),
          ],
        )
        if @bridge.truth(@bridge.get(v_stored, "id")) {
          return Some(v_stored)
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    return @bridge.object([
      (
        "id",
        @bridge.value(
          "person-" +
          @bridge.text(
            @bridge.alternative(
              @bridge.method_if(
                @bridge.get(
                  @bridge.environment(bindings, "globalThis"),
                  "crypto",
                ),
                "randomUUID",
                [],
              ),
              () => {
                @bridge.call(@bridge.environment(bindings, "Date"), "now", [])
              },
            ),
          ) +
          "",
        ),
      ),
      ("name", @bridge.value("")),
    ])
  })
  v_render_workspace_room.val = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_load : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_workspace_id : @bridge.V = @bridge.alternative(
      @bridge.get(v_state, "workspace_id"),
      () => @bridge.value(""),
    )
    let mut v_room : @bridge.V = @bridge.call(v_rooms.val, "get", [
      v_workspace_id,
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_room))) {
      ({
        v_room = @bridge.object([
          ("channel", @bridge.value("general")),
          (
            "payload",
            @bridge.object([
              ("channels", @bridge.list([])),
              ("messages", @bridge.list([])),
              ("presence", @bridge.list([])),
            ]),
          ),
          (
            "drafts",
            @bridge.construct(@bridge.environment(bindings, "Map"), []),
          ),
          ("profile", @bridge.invoke(v_read_profile.val, [])),
          ("loading", @bridge.value(false)),
          ("sending", @bridge.value(false)),
          ("error", @bridge.value("")),
          ("reply", @bridge.value("")),
          ("typingAt", @bridge.value(0)),
          ("attach", @bridge.value(false)),
        ])
        v_room
      })
      |> ignore
      @bridge.call(v_rooms.val, "set", [v_workspace_id, v_room]) |> ignore
    }
    let v_root : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content workspace-room"),
    ])
    @bridge.put(
      @bridge.get(v_root, "dataset"),
      "testid",
      @bridge.value("workspace-room"),
    )
    |> ignore
    ({
      v_active_room.val = @bridge.object([("root", v_root), ("room", v_room)])
      v_active_room.val
    })
    |> ignore
    let v_context : @bridge.V = @bridge.value(() => {
      @bridge.value(
        "" +
        @bridge.text(v_workspace_id) +
        ":" +
        @bridge.text(@bridge.get(v_room, "channel")) +
        "",
      )
    })
    v_load.val = @bridge.value((arg_0 : @bridge.V) => {
      let v_show_progress : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.value(false)
      })
      @bridge.promise(() => {
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
              @bridge.get(v_room, "loading")
            }),
          ) {
          return @bridge.missing
        }
        let v_requested : @bridge.V = @bridge.checked_invoke(v_context, [])
        let v_first_load : @bridge.V = @bridge.value(
          !@bridge.truth(@bridge.get(v_room, "loaded")),
        )
        let mut v_redraw : @bridge.V = @bridge.alternative(v_first_load, () =>
          v_show_progress)
        @bridge.put(v_room, "loading", @bridge.value(true)) |> ignore
        @bridge.put(v_room, "refreshing", v_show_progress) |> ignore
        if @bridge.truth(v_redraw) {
          @bridge.checked_invoke(v_draw.val, []) |> ignore
        }
        {
          defer {
            @bridge.put(v_room, "loading", @bridge.value(false)) |> ignore
            @bridge.put(v_room, "refreshing", @bridge.value(false)) |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    v_requested,
                    @bridge.checked_invoke(v_context, []),
                  ),
                ),
              ) {
              ({
                @bridge.checked_invoke(v_load.val, [@bridge.value(true)])
                |> ignore
                @bridge.missing
              })
              |> ignore
            } else if @bridge.truth(v_redraw) {
              @bridge.checked_invoke(v_draw.val, []) |> ignore
            }
          }
          match
            @bridge.attempt_async(() => {
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
                  @bridge.value(
                    "/api/document-room?workspace_id=" +
                    @bridge.text(
                      @bridge.checked_invoke(
                        @bridge.environment(bindings, "encodeURIComponent"),
                        [v_workspace_id],
                      ),
                    ) +
                    "&channel=" +
                    @bridge.text(
                      @bridge.checked_invoke(
                        @bridge.environment(bindings, "encodeURIComponent"),
                        [@bridge.get(v_room, "channel")],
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
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Error"),
                      [@bridge.value("Room could not be loaded. Try Refresh.")],
                    ),
                  ),
                )
              }
              let v_payload : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_response, "json", []),
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      v_requested,
                      @bridge.checked_invoke(v_context, []),
                    ),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              let v_changed : @bridge.V = @bridge.value(
                !@bridge.equal(
                  @bridge.checked_call(
                    @bridge.environment(bindings, "JSON"),
                    "stringify",
                    [@bridge.get(v_room, "payload")],
                  ),
                  @bridge.checked_call(
                    @bridge.environment(bindings, "JSON"),
                    "stringify",
                    [v_payload],
                  ),
                ),
              )
              ({
                v_redraw = @bridge.alternative(v_redraw, () => {
                  @bridge.alternative(v_changed, () => {
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "Boolean"),
                      [@bridge.get(v_room, "error")],
                    )
                  })
                })
                v_redraw
              })
              |> ignore
              @bridge.put(v_room, "payload", v_payload) |> ignore
              @bridge.put(v_room, "loaded", @bridge.value(true)) |> ignore
              @bridge.put(v_room, "error", @bridge.value("")) |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      v_requested,
                      @bridge.checked_invoke(v_context, []),
                    ),
                  ),
                ) {
                @bridge.put(v_room, "error", @bridge.get(v_error, "message"))
                |> ignore
                ({
                  v_redraw = @bridge.value(true)
                  v_redraw
                })
                |> ignore
              }
            }
          }
        }
        @bridge.missing
      })
    })
    let v_send : @bridge.V = @bridge.value((
      v_action : @bridge.V,
      arg_1 : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_fields : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.object([])
      })
      let v_quiet : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(false)
      })
      @bridge.promise(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(
                  @bridge.get(@bridge.get(v_room, "profile"), "name"),
                  "trim",
                  [],
                ),
              ),
            ),
          ) {
          @bridge.put(
            v_room,
            "error",
            @bridge.value("Enter your name to join the room."),
          )
          |> ignore
          @bridge.checked_invoke(v_draw.val, []) |> ignore
          return @bridge.value(false)
        }
        let v_requested : @bridge.V = @bridge.checked_invoke(v_context, [])
        if @bridge.truth(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_quiet)), () => {
              @bridge.get(v_room, "sending")
            }),
          ) {
          return @bridge.value(false)
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_quiet))) {
          @bridge.put(v_room, "sending", @bridge.value(true)) |> ignore
          @bridge.put(v_room, "error", @bridge.value("")) |> ignore
          @bridge.checked_invoke(v_draw.val, []) |> ignore
        }
        {
          defer (if @bridge.truth(@bridge.value(!@bridge.truth(v_quiet))) {
            @bridge.put(v_room, "sending", @bridge.value(false)) |> ignore
            @bridge.checked_invoke(v_draw.val, []) |> ignore
          })
          match
            @bridge.attempt_async(() => {
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
                  @bridge.value("/api/document-room"),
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
                      @bridge.checked_call(
                        @bridge.environment(bindings, "JSON"),
                        "stringify",
                        [
                          {
                            let object_3249 = @bridge.object([])
                            @bridge.put(
                              object_3249, "workspace_id", v_workspace_id,
                            )
                            |> ignore
                            @bridge.put(
                              object_3249,
                              "channel",
                              @bridge.get(v_room, "channel"),
                            )
                            |> ignore
                            @bridge.put(
                              object_3249,
                              "actor_id",
                              @bridge.get(@bridge.get(v_room, "profile"), "id"),
                            )
                            |> ignore
                            @bridge.put(
                              object_3249,
                              "author",
                              @bridge.checked_call(
                                @bridge.get(
                                  @bridge.get(v_room, "profile"),
                                  "name",
                                ),
                                "trim",
                                [],
                              ),
                            )
                            |> ignore
                            @bridge.put(object_3249, "action", v_action)
                            |> ignore
                            @bridge.call(
                              @bridge.environment(bindings, "Object"),
                              "assign",
                              [object_3249, v_fields],
                            )
                            |> ignore
                            object_3249
                          },
                        ],
                      ),
                    ),
                  ]),
                ]),
              )
              let v_payload : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_response, "json", []),
              )
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Error"),
                      [
                        @bridge.alternative(@bridge.get(v_payload, "message"), () => {
                          @bridge.value(
                            "Your message could not be sent. Your draft is kept.",
                          )
                        }),
                      ],
                    ),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      v_requested,
                      @bridge.checked_invoke(v_context, []),
                    ),
                  ),
                ) {
                @bridge.put(v_room, "payload", v_payload) |> ignore
              }
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              if @bridge.truth(@bridge.value(!@bridge.truth(v_quiet))) {
                @bridge.put(v_room, "error", @bridge.get(v_error, "message"))
                |> ignore
              }
              return @bridge.value(false)
            }
          }
        }
        @bridge.missing
      })
    })
    v_draw.val = @bridge.value(() => {
      let v_name : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_channels : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_channel_name : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_create : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_presence : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_messages : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_submit : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_sync_actions : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_error : Ref[@bridge.V] = Ref(@bridge.missing)
      v_sync_actions.val = @bridge.value(() => {
        @bridge.put(
          v_create.val,
          "disabled",
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_room, "sending"), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_name.val, "value"), "trim", []),
                ),
              )
            }),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(v_channel_name.val, "value"),
                    "trim",
                    [],
                  ),
                ),
              )
            },
          ),
        )
        |> ignore
        @bridge.put(
          v_submit.val,
          "disabled",
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_room, "sending"), () => {
                @bridge.value(!@bridge.truth(v_workspace_id))
              }),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_name.val, "value"), "trim", []),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_text.val, "value"), "trim", []),
                ),
              )
            },
          ),
        )
        |> ignore
        @bridge.missing
      })
      if @bridge.truth(
          @bridge.and_then(
            @bridge.call(v_root, "contains", [
              @bridge.get(
                @bridge.environment(bindings, "document"),
                "activeElement",
              ),
            ]),
            () => {
              @bridge.method_if(
                @bridge.get(
                  @bridge.environment(bindings, "document"),
                  "activeElement",
                ),
                "matches",
                [@bridge.value("textarea")],
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      @bridge.call(v_root, "replaceChildren", []) |> ignore
      let v_intro : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value("document-tool-intro secondary-tools"),
      ])
      let v_refresh : @bridge.V = @bridge.invoke(v_button.val, [
        @bridge.value(""),
        @bridge.value(() => @bridge.invoke(v_load.val, [@bridge.value(true)])),
      ])
      @bridge.put(v_refresh, "className", @bridge.value("moon-icon-button"))
      |> ignore
      @bridge.call(v_refresh, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Refresh"),
      ])
      |> ignore
      @bridge.put(v_refresh, "title", @bridge.value("Refresh")) |> ignore
      @bridge.put(
        v_refresh,
        "innerHTML",
        @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
          @bridge.value("refresh"),
        ]),
      )
      |> ignore
      @bridge.put(v_refresh, "disabled", @bridge.get(v_room, "loading"))
      |> ignore
      @bridge.call(v_intro, "append", [v_refresh]) |> ignore
      @bridge.call(v_root, "append", [v_intro]) |> ignore
      let v_identity : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("label"),
        @bridge.value("workspace-room-profile"),
      ])
      @bridge.call(v_identity, "append", [
        @bridge.invoke(v_el.val, [
          @bridge.value("span"),
          @bridge.value(""),
          @bridge.value("Your display name"),
        ]),
      ])
      |> ignore
      v_name.val = @bridge.invoke(v_el.val, [@bridge.value("input")])
      @bridge.put(
        v_name.val,
        "value",
        @bridge.get(@bridge.get(v_room, "profile"), "name"),
      )
      |> ignore
      @bridge.put(v_name.val, "placeholder", @bridge.value("Your name"))
      |> ignore
      @bridge.call(v_name.val, "addEventListener", [
        @bridge.value("input"),
        @bridge.value(() => {
          @bridge.put(
            @bridge.get(v_room, "profile"),
            "name",
            @bridge.get(v_name.val, "value"),
          )
          |> ignore
          @bridge.invoke(v_sync_actions.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_name.val, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.put(
            @bridge.get(v_room, "profile"),
            "name",
            @bridge.get(v_name.val, "value"),
          )
          |> ignore
          match
            @bridge.attempt(() => {
              @bridge.call(
                @bridge.environment(bindings, "localStorage"),
                "setItem",
                [
                  v_profile_key.val,
                  @bridge.call(
                    @bridge.environment(bindings, "JSON"),
                    "stringify",
                    [@bridge.get(v_room, "profile")],
                  ),
                ],
              )
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
          ({
            @bridge.invoke(v_send, [
              @bridge.value("presence"),
              @bridge.object([("typing", @bridge.value(false))]),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.missing
          })
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_identity, "append", [v_name.val]) |> ignore
      @bridge.call(v_root, "append", [v_identity]) |> ignore
      let v_channel_row : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value("workspace-room-channels"),
      ])
      v_channels.val = if @bridge.truth(
          @bridge.get(
            @bridge.get(@bridge.get(v_room, "payload"), "channels"),
            "length",
          ),
        ) {
        @bridge.get(@bridge.get(v_room, "payload"), "channels")
      } else {
        @bridge.list([
          @bridge.object([
            ("id", @bridge.value("general")),
            ("title", @bridge.value("General")),
          ]),
        ])
      }
      for item_5141 in @bridge.entries(v_channels.val) {
        let v_channel : @bridge.V = item_5141
        let v_tab : @bridge.V = @bridge.invoke(v_button.val, [
          @bridge.get(v_channel, "title"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_room, "channel"),
                    @bridge.get(v_channel, "id"),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(v_room, "channel", @bridge.get(v_channel, "id"))
            |> ignore
            @bridge.put(v_room, "reply", @bridge.value("")) |> ignore
            @bridge.put(v_room, "loaded", @bridge.value(false)) |> ignore
            @bridge.put(v_room, "error", @bridge.value("")) |> ignore
            @bridge.put(
              v_room,
              "payload",
              {
                let object_5376 = @bridge.object([])
                @bridge.call(
                  @bridge.environment(bindings, "Object"),
                  "assign",
                  [object_5376, @bridge.get(v_room, "payload")],
                )
                |> ignore
                @bridge.put(object_5376, "messages", @bridge.list([])) |> ignore
                @bridge.put(object_5376, "presence", @bridge.list([])) |> ignore
                object_5376
              },
            )
            |> ignore
            @bridge.invoke(v_draw.val, []) |> ignore
            ({
              @bridge.invoke(v_load.val, []) |> ignore
              @bridge.missing
            })
            |> ignore
            @bridge.missing
          }),
        ])
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_channel, "id"),
                @bridge.value("general"),
              ),
            ),
          ) {
          @bridge.invoke(@bridge.get(bindings, "userContent"), [v_tab])
          |> ignore
        }
        @bridge.call(v_tab, "setAttribute", [
          @bridge.value("aria-pressed"),
          @bridge.invoke(@bridge.environment(bindings, "String"), [
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_room, "channel"),
                @bridge.get(v_channel, "id"),
              ),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_channel_row, "append", [v_tab]) |> ignore
      }
      let v_channel_form : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("form"),
        @bridge.value("workspace-room-new-channel"),
      ])
      v_channel_name.val = @bridge.invoke(v_el.val, [@bridge.value("input")])
      @bridge.put(
        v_channel_name.val,
        "placeholder",
        @bridge.value("New channel"),
      )
      |> ignore
      @bridge.call(v_channel_name.val, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("New channel name"),
      ])
      |> ignore
      @bridge.put(v_channel_name.val, "required", @bridge.value(true)) |> ignore
      v_create.val = @bridge.invoke(v_el.val, [
        @bridge.value("button"),
        @bridge.value("secondary-button"),
        @bridge.value("Create channel"),
      ])
      @bridge.put(v_create.val, "type", @bridge.value("submit")) |> ignore
      @bridge.call(v_channel_name.val, "addEventListener", [
        @bridge.value("input"),
        @bridge.value(() => @bridge.invoke(v_sync_actions.val, [])),
      ])
      |> ignore
      @bridge.call(v_channel_form, "append", [v_channel_name.val, v_create.val])
      |> ignore
      @bridge.call(v_channel_form, "addEventListener", [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          ({
            @bridge.invoke(v_send, [
              @bridge.value("create-channel"),
              @bridge.object([
                ("title", @bridge.get(v_channel_name.val, "value")),
              ]),
            ])
            |> ignore
            @bridge.missing
          })
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      let v_channel_create : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("details"),
        @bridge.value("workspace-room-channel-create"),
      ])
      @bridge.call(v_channel_create, "append", [
        @bridge.invoke(v_el.val, [
          @bridge.value("summary"),
          @bridge.value(""),
          @bridge.value("New channel"),
        ]),
        v_channel_form,
      ])
      |> ignore
      @bridge.call(v_root, "append", [v_channel_row, v_channel_create])
      |> ignore
      let v_others : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(v_room, "payload"), "presence"),
        "filter",
        [
          @bridge.value((v_person : @bridge.V) => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_person, "actor_id"),
                @bridge.get(@bridge.get(v_room, "profile"), "id"),
              ),
            )
          }),
        ],
      )
      v_presence.val = @bridge.invoke(v_el.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        if @bridge.truth(@bridge.get(v_others, "length")) {
          @bridge.call(
            @bridge.call(v_others, "map", [
              @bridge.value((v_person : @bridge.V) => {
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_person, "author")) +
                    "" +
                    @bridge.text(
                      if @bridge.truth(@bridge.get(v_person, "typing")) {
                        @bridge.value(" is typing…")
                      } else {
                        @bridge.value(" is here")
                      },
                    ) +
                    "",
                  ),
                ])
              }),
            ]),
            "join",
            [@bridge.value(" · ")],
          )
        } else {
          @bridge.value("You are the first person here.")
        },
      ])
      @bridge.call(v_presence.val, "setAttribute", [
        @bridge.value("aria-live"),
        @bridge.value("polite"),
      ])
      |> ignore
      if @bridge.truth(@bridge.get(v_others, "length")) {
        @bridge.call(v_root, "append", [v_presence.val]) |> ignore
      }
      v_messages.val = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value("workspace-room-messages"),
      ])
      @bridge.call(v_messages.val, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("log"),
      ])
      |> ignore
      @bridge.call(v_messages.val, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Room messages"),
      ])
      |> ignore
      let v_render_message : @bridge.V = @bridge.value((
        v_message : @bridge.V,
        arg_1 : @bridge.V,
      ) => {
        let v_reply : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value(false)
        })
        let v_row : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("article"),
          @bridge.value(
            "workspace-room-message" +
            @bridge.text(
              if @bridge.truth(v_reply) {
                @bridge.value(" reply")
              } else {
                @bridge.value("")
              },
            ) +
            "",
          ),
        ])
        @bridge.call(v_row, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_el.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              @bridge.get(v_message, "author"),
            ]),
          ]),
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_el.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.get(v_message, "text"),
            ]),
          ]),
        ])
        |> ignore
        let v_date : @bridge.V = @bridge.construct(
          @bridge.environment(bindings, "Date"),
          [
            if @bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                    @bridge.value("^\\d+$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [
                    @bridge.invoke(@bridge.environment(bindings, "String"), [
                      @bridge.get(v_message, "created_at"),
                    ]),
                  ],
                ),
              ) {
              @bridge.invoke(@bridge.environment(bindings, "Number"), [
                @bridge.get(v_message, "created_at"),
              ])
            } else {
              @bridge.get(v_message, "created_at")
            },
          ],
        )
        if @bridge.truth(
            @bridge.call(@bridge.environment(bindings, "Number"), "isFinite", [
              @bridge.call(v_date, "getTime", []),
            ]),
          ) {
          @bridge.call(v_row, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("small"),
              @bridge.value(""),
              @bridge.call(v_date, "toLocaleString", [
                @bridge.invoke(@bridge.get(bindings, "uiLocale"), []),
              ]),
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_message, "document_path")) {
          @bridge.call(v_row, "append", [
            @bridge.invoke(@bridge.get(bindings, "userContent"), [
              @bridge.invoke(v_button.val, [
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value("Open"),
                    ]),
                  ) +
                  " " +
                  @bridge.text(@bridge.get(v_message, "document_path")) +
                  "",
                ),
                @bridge.value(() => {
                  @bridge.method_if(v_options, "openFile", [
                    @bridge.get(v_message, "document_path"),
                  ])
                }),
              ]),
            ]),
          ])
          |> ignore
        }
        let v_counts : @bridge.V = @bridge.invoke(v_reaction_counts.val, [
          v_message,
        ])
        let v_actions : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value("workspace-room-message-actions"),
        ])
        for
          item_7656 in @bridge.entries(
            @bridge.list([
              @bridge.list([@bridge.value("agree"), @bridge.value("Agree")]),
              @bridge.list([@bridge.value("thanks"), @bridge.value("Thanks")]),
              @bridge.list([
                @bridge.value("question"),
                @bridge.value("Question"),
              ]),
            ]),
          ) {
          let group_7667 : @bridge.V = item_7656
          let v_id : @bridge.V = @bridge.get(group_7667, "0")
          let v_label : @bridge.V = @bridge.get(group_7667, "1")
          let v_reaction : Ref[@bridge.V] = Ref(@bridge.missing)
          v_reaction.val = @bridge.invoke(v_button.val, [
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.invoke(@bridge.get(bindings, "uiText"), [v_label]),
              ) +
              "" +
              @bridge.text(
                if @bridge.truth(@bridge.get(v_counts, @bridge.text(v_id))) {
                  @bridge.value(
                    " " +
                    @bridge.text(@bridge.get(v_counts, @bridge.text(v_id))) +
                    "",
                  )
                } else {
                  @bridge.value("")
                },
              ) +
              "",
            ),
            @bridge.value(() => {
              @bridge.invoke(v_send, [
                @bridge.value("react"),
                @bridge.object([
                  ("message_id", @bridge.get(v_message, "id")),
                  ("reaction", v_id),
                ]),
              ])
            }),
          ])
          @bridge.call(v_reaction.val, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.environment(bindings, "String"), [
              @bridge.call(
                @bridge.alternative(@bridge.get(v_message, "reactions"), () => {
                  @bridge.list([])
                }),
                "some",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "actor_id"),
                          @bridge.get(@bridge.get(v_room, "profile"), "id"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(@bridge.get(v_item, "reaction"), v_id),
                        )
                      },
                    )
                  }),
                ],
              ),
            ]),
          ])
          |> ignore
          @bridge.call(v_actions, "append", [v_reaction.val]) |> ignore
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_reply))) {
          @bridge.call(v_actions, "append", [
            @bridge.invoke(v_button.val, [
              @bridge.value("Reply"),
              @bridge.value(() => {
                @bridge.put(v_room, "reply", @bridge.get(v_message, "id"))
                |> ignore
                @bridge.invoke(v_draw.val, []) |> ignore
                @bridge.method_if(
                  @bridge.call(v_root, "querySelector", [
                    @bridge.value("textarea"),
                  ]),
                  "focus",
                  [],
                )
                |> ignore
                @bridge.missing
              }),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("Add to task"),
            @bridge.value(() => {
              @bridge.call(
                @bridge.environment(bindings, "globalThis"),
                "dispatchEvent",
                [
                  @bridge.construct(
                    @bridge.environment(bindings, "CustomEvent"),
                    [
                      @bridge.value("moondesk:add-context"),
                      @bridge.object([
                        (
                          "detail",
                          @bridge.object([
                            ("kind", @bridge.value("discussion")),
                            (
                              "label",
                              @bridge.value(
                                "" +
                                @bridge.text(@bridge.get(v_message, "author")) +
                                " in " +
                                @bridge.text(
                                  @bridge.alternative(
                                    @bridge.get(
                                      @bridge.call(v_channels.val, "find", [
                                        @bridge.value((v_item : @bridge.V) => {
                                          @bridge.value(
                                            @bridge.equal(
                                              @bridge.get(v_item, "id"),
                                              @bridge.get(v_room, "channel"),
                                            ),
                                          )
                                        }),
                                      ]),
                                      "title",
                                    ),
                                    () => @bridge.value("Book room"),
                                  ),
                                ) +
                                "",
                              ),
                            ),
                            ("text", @bridge.get(v_message, "text")),
                            (
                              "path",
                              @bridge.alternative(
                                @bridge.get(v_message, "document_path"),
                                () => @bridge.value(""),
                              ),
                            ),
                            ("workspaceId", v_workspace_id),
                          ]),
                        ),
                      ]),
                    ],
                  ),
                ],
              )
            }),
          ]),
        ])
        |> ignore
        @bridge.call(v_row, "append", [v_actions]) |> ignore
        return v_row
      })
      for
        item_8612 in @bridge.entries(
          @bridge.invoke(v_room_messages.val, [
            @bridge.get(@bridge.get(v_room, "payload"), "messages"),
          ]),
        ) {
        let v_message : @bridge.V = item_8612
        @bridge.call(v_messages.val, "append", [
          @bridge.invoke(v_render_message, [v_message]),
        ])
        |> ignore
        for
          item_8725 in @bridge.entries(
            @bridge.invoke(v_room_messages.val, [
              @bridge.get(@bridge.get(v_room, "payload"), "messages"),
              @bridge.get(v_message, "id"),
            ]),
          ) {
          let v_reply : @bridge.V = item_8725
          @bridge.call(v_messages.val, "append", [
            @bridge.invoke(v_render_message, [v_reply, @bridge.value(true)]),
          ])
          |> ignore
        }
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_room, "payload"), "messages"),
                      "length",
                    ),
                  ),
                ),
                () => @bridge.get(v_room, "loaded"),
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_room, "loading")))
              },
            ),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_room, "error"))),
          ),
        ) {
        @bridge.call(v_messages.val, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value("document-tool-empty"),
            @bridge.value("No messages yet."),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_root, "append", [v_messages.val]) |> ignore
      let v_composer : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("form"),
        @bridge.value("workspace-room-composer"),
      ])
      if @bridge.truth(@bridge.get(v_room, "reply")) {
        let v_parent : @bridge.V = @bridge.call(
          @bridge.get(@bridge.get(v_room, "payload"), "messages"),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(v_room, "reply"),
                ),
              )
            }),
          ],
        )
        @bridge.call(v_composer, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.value(
              "Replying to " +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_parent, "author"), () => {
                  @bridge.value("discussion")
                }),
              ) +
              ": " +
              @bridge.text(
                @bridge.call(
                  @bridge.alternative(@bridge.get(v_parent, "text"), () => {
                    @bridge.value("")
                  }),
                  "slice",
                  [@bridge.value(0), @bridge.value(100)],
                ),
              ) +
              "",
            ),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("Cancel reply"),
            @bridge.value(() => {
              @bridge.put(v_room, "reply", @bridge.value("")) |> ignore
              @bridge.invoke(v_draw.val, []) |> ignore
              @bridge.missing
            }),
          ]),
        ])
        |> ignore
      }
      let v_draft_key : @bridge.V = @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_room, "channel")) +
        ":" +
        @bridge.text(@bridge.get(v_room, "reply")) +
        "",
      )
      let v_draft : @bridge.V = @bridge.alternative(
        @bridge.call(@bridge.get(v_room, "drafts"), "get", [v_draft_key]),
        () => {
          @bridge.object([
            ("text", @bridge.value("")),
            (
              "client_id",
              @bridge.value(
                "message-" +
                @bridge.text(
                  @bridge.alternative(
                    @bridge.method_if(
                      @bridge.get(
                        @bridge.environment(bindings, "globalThis"),
                        "crypto",
                      ),
                      "randomUUID",
                      [],
                    ),
                    () => {
                      @bridge.call(
                        @bridge.environment(bindings, "Date"),
                        "now",
                        [],
                      )
                    },
                  ),
                ) +
                "",
              ),
            ),
          ])
        },
      )
      @bridge.call(@bridge.get(v_room, "drafts"), "set", [v_draft_key, v_draft])
      |> ignore
      v_text.val = @bridge.invoke(v_el.val, [@bridge.value("textarea")])
      @bridge.put(v_text.val, "required", @bridge.value(true)) |> ignore
      @bridge.put(v_text.val, "value", @bridge.get(v_draft, "text")) |> ignore
      @bridge.call(v_text.val, "setAttribute", [
        @bridge.value("aria-label"),
        if @bridge.truth(@bridge.get(v_room, "reply")) {
          @bridge.value("Write a reply")
        } else {
          @bridge.value("Write a message")
        },
      ])
      |> ignore
      @bridge.put(
        v_text.val,
        "placeholder",
        if @bridge.truth(@bridge.get(v_room, "reply")) {
          @bridge.value("Write a reply…")
        } else {
          @bridge.value("Share an update or ask a question…")
        },
      )
      |> ignore
      @bridge.call(v_text.val, "addEventListener", [
        @bridge.value("input"),
        @bridge.value(() => {
          @bridge.put(v_draft, "text", @bridge.get(v_text.val, "value"))
          |> ignore
          @bridge.invoke(v_sync_actions.val, []) |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.call(
                  @bridge.get(@bridge.get(v_room, "profile"), "name"),
                  "trim",
                  [],
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(
                          @bridge.call(
                            @bridge.environment(bindings, "Date"),
                            "now",
                            [],
                          ),
                        ) -
                        @bridge.number(@bridge.get(v_room, "typingAt")),
                      ),
                      @bridge.value(5000),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            @bridge.put(
              v_room,
              "typingAt",
              @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
            )
            |> ignore
            ({
              @bridge.invoke(v_send, [
                @bridge.value("presence"),
                @bridge.object([
                  (
                    "typing",
                    @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
                      @bridge.call(@bridge.get(v_text.val, "value"), "trim", []),
                    ]),
                  ),
                ]),
                @bridge.value(true),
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
      @bridge.call(v_text.val, "addEventListener", [
        @bridge.value("blur"),
        @bridge.value(() => {
          @bridge.invoke(@bridge.environment(bindings, "setTimeout"), [
            v_draw.val,
            @bridge.value(100),
          ])
        }),
      ])
      |> ignore
      @bridge.call(v_composer, "append", [v_text.val]) |> ignore
      let v_composer_actions : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value("workspace-room-compose-actions"),
      ])
      if @bridge.truth(@bridge.get(v_state, "selected_document")) {
        let v_attach : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("label"),
        ])
        let v_checkbox : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("input"),
        ])
        @bridge.put(v_checkbox, "type", @bridge.value("checkbox")) |> ignore
        @bridge.put(v_checkbox, "checked", @bridge.get(v_room, "attach"))
        |> ignore
        @bridge.call(v_checkbox, "addEventListener", [
          @bridge.value("change"),
          @bridge.value(() => {
            @bridge.put(v_room, "attach", @bridge.get(v_checkbox, "checked"))
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_attach, "append", [
          v_checkbox,
          @bridge.call(
            @bridge.environment(bindings, "document"),
            "createTextNode",
            [
              @bridge.value(
                " Attach " +
                @bridge.text(@bridge.get(v_state, "selected_document")) +
                "",
              ),
            ],
          ),
        ])
        |> ignore
        @bridge.call(v_composer_actions, "append", [v_attach]) |> ignore
      }
      v_submit.val = @bridge.invoke(v_el.val, [
        @bridge.value("button"),
        @bridge.value("primary-button"),
        if @bridge.truth(@bridge.get(v_room, "sending")) {
          @bridge.value("Sending…")
        } else {
          @bridge.value("Send message")
        },
      ])
      @bridge.put(v_submit.val, "type", @bridge.value("submit")) |> ignore
      @bridge.put(
        v_submit.val,
        "disabled",
        @bridge.alternative(@bridge.get(v_room, "sending"), () => {
          @bridge.value(!@bridge.truth(v_workspace_id))
        }),
      )
      |> ignore
      @bridge.invoke(v_sync_actions.val, []) |> ignore
      @bridge.call(v_composer_actions, "append", [v_submit.val]) |> ignore
      @bridge.call(v_composer, "append", [v_composer_actions]) |> ignore
      @bridge.call(v_composer, "addEventListener", [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            v_text.val = @bridge.checked_call(
              @bridge.get(v_draft, "text"),
              "trim",
              [],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_text.val))) {
              return @bridge.missing
            }
            let v_reply_to : @bridge.V = @bridge.get(v_room, "reply")
            let v_saved : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_send, [
                @bridge.value("message"),
                @bridge.object([
                  ("text", v_text.val),
                  ("client_id", @bridge.get(v_draft, "client_id")),
                  ("reply_to", v_reply_to),
                  (
                    "document_path",
                    if @bridge.truth(@bridge.get(v_room, "attach")) {
                      @bridge.alternative(
                        @bridge.get(v_state, "selected_document"),
                        () => @bridge.value(""),
                      )
                    } else {
                      @bridge.value("")
                    },
                  ),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.and_then(v_saved, () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.checked_method_if(
                        @bridge.get(
                          @bridge.checked_call(
                            @bridge.get(v_room, "drafts"),
                            "get",
                            [v_draft_key],
                          ),
                          "text",
                        ),
                        "trim",
                        [],
                      ),
                      v_text.val,
                    ),
                  )
                }),
              ) {
              @bridge.checked_call(@bridge.get(v_room, "drafts"), "delete", [
                v_draft_key,
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_room, "reply"), v_reply_to),
                  ),
                ) {
                @bridge.put(v_room, "reply", @bridge.value("")) |> ignore
              }
              @bridge.checked_invoke(v_draw.val, []) |> ignore
            }
            @bridge.missing
          })
        }),
      ])
      |> ignore
      @bridge.call(v_root, "append", [v_composer]) |> ignore
      v_error.val = @bridge.invoke(v_el.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.alternative(@bridge.get(v_room, "error"), () => {
          if @bridge.truth(
              @bridge.and_then(@bridge.get(v_room, "loading"), () => {
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_room, "loaded"))),
                  () => @bridge.get(v_room, "refreshing"),
                )
              }),
            ) {
            @bridge.value("Loading book room…")
          } else {
            @bridge.value("")
          }
        }),
      ])
      @bridge.call(v_error.val, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      @bridge.call(v_root, "append", [v_error.val]) |> ignore
      @bridge.missing
    })
    @bridge.invoke(v_draw.val, []) |> ignore
    ({
      @bridge.invoke(v_load.val, []) |> ignore
      @bridge.missing
    })
    |> ignore
    @bridge.invoke(@bridge.environment(bindings, "clearInterval"), [
      v_refresh_timer.val,
    ])
    |> ignore
    ({
      v_refresh_timer.val = @bridge.invoke(
        @bridge.environment(bindings, "setInterval"),
        [
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_root, "isConnected")),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_active_room.val, "root"),
                          v_root,
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.environment(bindings, "document"),
                          "visibilityState",
                        ),
                        @bridge.value("hidden"),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            ({
              @bridge.invoke(v_load.val, []) |> ignore
              @bridge.missing
            })
            |> ignore
            if @bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.get(v_room, "profile"), "name"),
                  "trim",
                  [],
                ),
              ) {
              ({
                @bridge.invoke(v_send, [
                  @bridge.value("presence"),
                  @bridge.object([
                    (
                      "typing",
                      @bridge.value(
                        @bridge.compare(
                          @bridge.value(
                            @bridge.number(
                              @bridge.call(
                                @bridge.environment(bindings, "Date"),
                                "now",
                                [],
                              ),
                            ) -
                            @bridge.number(@bridge.get(v_room, "typingAt")),
                          ),
                          @bridge.value(8000),
                          "<",
                        ),
                      ),
                    ),
                  ]),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.missing
              })
              |> ignore
            }
            @bridge.missing
          }),
          @bridge.value(5000),
        ],
      )
      v_refresh_timer.val
    })
    |> ignore
    return v_root
  })
  v_rooms.val = @bridge.construct(@bridge.environment(bindings, "Map"), [])
  v_active_room.val = @bridge.null_value
  v_refresh_timer.val = @bridge.value(0)
  v_profile_key.val = @bridge.value("moondesk.room-profile.v1")
  @bridge.object([
    ("renderWorkspaceRoom", v_render_workspace_room.val),
    ("roomMessages", v_room_messages.val),
    ("reactionCounts", v_reaction_counts.val),
  ])
}
