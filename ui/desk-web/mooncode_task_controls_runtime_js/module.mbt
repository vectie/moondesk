///|
/// ui/rabbita-desk/mooncode-task-controls-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_install_moon_code_task_controls : Ref[@bridge.V] = Ref(@bridge.missing)
  v_install_moon_code_task_controls.val = @bridge.value(() => {
    let v_mounted : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_mount : Ref[@bridge.V] = Ref(@bridge.missing)
    v_mount.val = @bridge.value((v_root : @bridge.V) => {
      let v_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_loading : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_revealed_questions : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_image_inputs : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_image_cache : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_inspection_failed : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_content : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_icon_button : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state_label : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_section : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_open_session : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_load_image : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
      v_load_image.val = @bridge.value((v_path : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_image_cache.val, "has", [v_path])),
            ),
          ) {
          @bridge.call(v_image_cache.val, "set", [
            v_path,
            @bridge.call(
              @bridge.call(
                @bridge.invoke(@bridge.global("fetch"), [
                  @bridge.value(
                    "/api/mooncode/sessions/" +
                    @bridge.text(
                      @bridge.invoke(@bridge.global("encodeURIComponent"), [
                        v_id.val,
                      ]),
                    ) +
                    "/task-controls",
                  ),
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
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.object([
                          ("action", @bridge.value("load_image")),
                          ("path", v_path),
                        ]),
                      ]),
                    ),
                  ]),
                ]),
                "then",
                [
                  @bridge.value((v_response : @bridge.V) => {
                    @bridge.promise(() => {
                      let v_image : @bridge.V = @bridge.resolve(
                        @bridge.checked_call(v_response, "json", []),
                      )
                      if @bridge.truth(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_response, "ok")),
                          ),
                        ) {
                        return @bridge.invalid(
                          @bridge.checked_construct(@bridge.global("Error"), [
                            @bridge.alternative(
                              @bridge.get(v_image, "message"),
                              () => @bridge.value("Could not load this image"),
                            ),
                          ]),
                        )
                      }
                      return v_image
                    })
                  }),
                ],
              ),
              "catch",
              [
                @bridge.value((v_error : @bridge.V) => {
                  @bridge.call(v_image_cache.val, "delete", [v_path]) |> ignore
                  return @bridge.throw_error(v_error)
                }),
              ],
            ),
          ])
          |> ignore
        }
        return @bridge.call(v_image_cache.val, "get", [v_path])
      })
      v_request.val = @bridge.value((
        v_payload : @bridge.V,
        arg_1 : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_success : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value("")
        })
        let v_silent : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value(false)
        })
        @bridge.promise(() => {
          if @bridge.truth(v_loading.val) {
            return @bridge.missing
          }
          ({
            v_loading.val = @bridge.value(true)
            v_loading.val
          })
          |> ignore
          @bridge.checked_call(v_root, "setAttribute", [
            @bridge.value("aria-busy"),
            @bridge.value("true"),
          ])
          |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_silent))) {
            @bridge.put(
              v_status.val,
              "textContent",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_payload, "action"),
                      @bridge.value("inspect"),
                    ),
                  ),
                ) {
                @bridge.value("Loading task…")
              } else {
                @bridge.value("Saving…")
              },
            )
            |> ignore
          }
          {
            defer {
              ({
                v_loading.val = @bridge.value(false)
                v_loading.val
              })
              |> ignore
              @bridge.checked_call(v_root, "removeAttribute", [
                @bridge.value("aria-busy"),
              ])
              |> ignore
            }
            match
              @bridge.attempt_async(() => {
                let v_response : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    @bridge.value(
                      "/api/mooncode/sessions/" +
                      @bridge.text(
                        @bridge.checked_invoke(
                          @bridge.global("encodeURIComponent"),
                          [v_id.val],
                        ),
                      ) +
                      "/task-controls",
                    ),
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
                          @bridge.global("JSON"),
                          "stringify",
                          [v_payload],
                        ),
                      ),
                    ]),
                  ]),
                )
                let v_data : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_response, "json", []),
                )
                if @bridge.truth(
                    @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  ) {
                  return Some(
                    @bridge.invalid(
                      @bridge.checked_construct(@bridge.global("Error"), [
                        @bridge.alternative(
                          @bridge.alternative(@bridge.get(v_data, "message"), () => {
                            @bridge.get(@bridge.get(v_data, "error"), "message")
                          }),
                          () => @bridge.value("Could not update this task"),
                        ),
                      ]),
                    ),
                  )
                }
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_root, "isConnected")),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.get(v_root, "dataset"),
                              "sessionId",
                            ),
                            v_id.val,
                          ),
                        )
                      },
                    ),
                  ) {
                  return Some(@bridge.missing)
                }
                ({
                  v_inspection_failed.val = @bridge.value(false)
                  v_inspection_failed.val
                })
                |> ignore
                ({
                  v_state.val = v_data
                  v_state.val
                })
                |> ignore
                if @bridge.truth(@bridge.get(v_data, "forked_from")) {
                  @bridge.put(
                    v_status.val,
                    "textContent",
                    @bridge.value("New conversation ready."),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_open_session.val, [
                    @bridge.get(v_data, "session_id"),
                    @bridge.alternative(@bridge.get(v_data, "draft"), () => {
                      @bridge.value("")
                    }),
                    @bridge.alternative(@bridge.get(v_data, "draft_images"), () => {
                      @bridge.list([])
                    }),
                  ])
                  |> ignore
                } else {
                  @bridge.checked_invoke(v_render.val, []) |> ignore
                  if @bridge.truth(@bridge.value(!@bridge.truth(v_silent))) {
                    @bridge.put(v_status.val, "textContent", v_success)
                    |> ignore
                  }
                }
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                ({
                  v_inspection_failed.val = @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_payload, "action"),
                      @bridge.value("inspect"),
                    ),
                  )
                  v_inspection_failed.val
                })
                |> ignore
                @bridge.put(
                  v_status.val,
                  "textContent",
                  @bridge.get(v_error, "message"),
                )
                |> ignore
                @bridge.checked_call(v_status.val, "setAttribute", [
                  @bridge.value("role"),
                  @bridge.value("alert"),
                ])
                |> ignore
              }
            }
          }
          @bridge.missing
        })
      })
      v_render.val = @bridge.value(() => {
        let v_queue : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_plan : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_title : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_context : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_measured : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_recap : Ref[@bridge.V] = Ref(@bridge.missing)
        @bridge.call(v_content.val, "replaceChildren", []) |> ignore
        @bridge.call(v_status.val, "setAttribute", [
          @bridge.value("role"),
          @bridge.value("status"),
        ])
        |> ignore
        let v_toolbar : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.null_value,
          @bridge.value("mooncode-task-actions"),
        ])
        @bridge.call(v_toolbar, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("Refresh"),
            @bridge.value(() => {
              @bridge.invoke(v_request.val, [
                @bridge.object([("action", @bridge.value("inspect"))]),
              ])
            }),
          ]),
        ])
        |> ignore
        @bridge.call(v_content.val, "append", [v_toolbar]) |> ignore
        for
          item_4777 in @bridge.entries(
            @bridge.alternative(@bridge.get(v_state.val, "questions"), () => {
              @bridge.list([])
            }),
          ) {
          let v_question : @bridge.V = item_4777
          let v_answer : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_card : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("section"),
            @bridge.null_value,
            @bridge.value("mooncode-task-question"),
          ])
          @bridge.call(v_card, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("h4"),
              @bridge.get(v_question, "question"),
            ]),
          ])
          |> ignore
          v_answer.val = @bridge.value((v_text : @bridge.V) => {
            @bridge.invoke(v_request.val, [
              @bridge.object([
                ("action", @bridge.value("answer_question")),
                ("question_id", @bridge.get(v_question, "question_id")),
                ("answer", v_text),
              ]),
              @bridge.value("Answer sent. Work will continue."),
            ])
          })
          let v_choices : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("div"),
            @bridge.null_value,
            @bridge.value("mooncode-task-actions"),
          ])
          for
            item_5184 in @bridge.entries(
              @bridge.alternative(@bridge.get(v_question, "options"), () => {
                @bridge.list([])
              }),
            ) {
            let v_option : @bridge.V = item_5184
            @bridge.call(v_choices, "append", [
              @bridge.invoke(v_button.val, [
                v_option,
                @bridge.value(() => @bridge.invoke(v_answer.val, [v_option])),
              ]),
            ])
            |> ignore
          }
          let group_5296 : @bridge.V = @bridge.invoke(v_field.val, [
            @bridge.value("Your answer"),
            @bridge.value(""),
            @bridge.value(2),
            @bridge.get(v_question, "question_id"),
          ])
          let v_label : @bridge.V = @bridge.get(group_5296, "0")
          let v_input : @bridge.V = @bridge.get(group_5296, "1")
          @bridge.call(v_card, "append", [
            v_choices,
            v_label,
            @bridge.invoke(v_button.val, [
              @bridge.value("Send answer"),
              @bridge.value(() => {
                @bridge.invoke(v_answer.val, [@bridge.get(v_input, "value")])
              }),
            ]),
          ])
          |> ignore
          @bridge.call(v_content.val, "append", [v_card]) |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_revealed_questions.val, "has", [
                    @bridge.get(v_question, "question_id"),
                  ]),
                ),
              ),
            ) {
            @bridge.call(v_revealed_questions.val, "add", [
              @bridge.get(v_question, "question_id"),
            ])
            |> ignore
            let v_inspector : @bridge.V = @bridge.call(v_root, "closest", [
              @bridge.value("details.code-task-inspector"),
            ])
            if @bridge.truth(v_inspector) {
              @bridge.put(v_inspector, "open", @bridge.value(true)) |> ignore
              @bridge.method_if(v_card, "scrollIntoView", [
                @bridge.object([("block", @bridge.value("nearest"))]),
              ])
              |> ignore
            }
          }
        }
        v_queue.val = @bridge.invoke(v_section.val, [
          @bridge.value(
            "Up next" +
            @bridge.text(
              if @bridge.truth(
                  @bridge.get(@bridge.get(v_state.val, "queue"), "length"),
                ) {
                @bridge.value(
                  " · " +
                  @bridge.text(
                    @bridge.get(@bridge.get(v_state.val, "queue"), "length"),
                  ) +
                  "",
                )
              } else {
                @bridge.value("")
              },
            ) +
            "",
          ),
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_state.val, "queue"), "length"),
              @bridge.value(0),
              ">",
            ),
          ),
        ])
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_state.val, "queue"), "length"),
              ),
            ),
          ) {
          @bridge.call(v_queue.val, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("No queued messages."),
            ]),
          ])
          |> ignore
        }
        @bridge.call(@bridge.get(v_state.val, "queue"), "forEach", [
          @bridge.value((v_item : @bridge.V, v_index : @bridge.V) => {
            let v_card : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("div"),
              @bridge.null_value,
              @bridge.value("mooncode-task-queue-item"),
            ])
            let group_6140 : @bridge.V = @bridge.invoke(v_field.val, [
              @bridge.value(
                "Message " +
                @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                "",
              ),
              @bridge.get(v_item, "message"),
              @bridge.value(3),
              @bridge.get(v_item, "id"),
            ])
            let v_label : @bridge.V = @bridge.get(group_6140, "0")
            let v_input : @bridge.V = @bridge.get(group_6140, "1")
            @bridge.call(v_card, "append", [v_label]) |> ignore
            if @bridge.truth(@bridge.get(v_item, "image_count")) {
              @bridge.call(v_card, "append", [
                @bridge.invoke(v_element.val, [
                  @bridge.value("small"),
                  @bridge.value(
                    "" +
                    @bridge.text(@bridge.get(v_item, "image_count")) +
                    " image attachment(s) retained",
                  ),
                ]),
              ])
              |> ignore
            }
            let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("div"),
              @bridge.null_value,
              @bridge.value("mooncode-task-actions"),
            ])
            @bridge.call(v_actions, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("Save edit"),
                @bridge.value(() => {
                  @bridge.invoke(v_request.val, [
                    @bridge.object([
                      ("action", @bridge.value("edit")),
                      ("target_command_id", @bridge.get(v_item, "id")),
                      ("message", @bridge.get(v_input, "value")),
                    ]),
                    @bridge.value("Queued message updated."),
                  ])
                }),
              ]),
            ])
            |> ignore
            let v_move : @bridge.V = @bridge.value((v_direction : @bridge.V) => {
              let v_order : @bridge.V = @bridge.call(
                @bridge.get(v_state.val, "queue"),
                "map",
                [@bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "id"))],
              )
              ({
                let targets_6680 = @bridge.list([
                  @bridge.get(
                    v_order,
                    @bridge.text(@bridge.add(v_index, v_direction)),
                  ),
                  @bridge.get(v_order, @bridge.text(v_index)),
                ])
                @bridge.put(
                  v_order,
                  @bridge.text(v_index),
                  @bridge.get(targets_6680, "0"),
                )
                |> ignore
                @bridge.put(
                  v_order,
                  @bridge.text(@bridge.add(v_index, v_direction)),
                  @bridge.get(targets_6680, "1"),
                )
                |> ignore
                targets_6680
              })
              |> ignore
              @bridge.invoke(v_request.val, [
                @bridge.object([
                  ("action", @bridge.value("reorder")),
                  ("order", v_order),
                ]),
                @bridge.value("Queue reordered."),
              ])
              |> ignore
              @bridge.missing
            })
            let v_up : @bridge.V = @bridge.invoke(v_button.val, [
              @bridge.value("Move up"),
              @bridge.value(() => {
                @bridge.invoke(v_move, [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ])
              }),
            ])
            @bridge.put(
              v_up,
              "disabled",
              @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            )
            |> ignore
            let v_down : @bridge.V = @bridge.invoke(v_button.val, [
              @bridge.value("Move down"),
              @bridge.value(() => @bridge.invoke(v_move, [@bridge.value(1)])),
            ])
            @bridge.put(
              v_down,
              "disabled",
              @bridge.value(
                @bridge.equal(
                  v_index,
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_state.val, "queue"), "length"),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ),
              ),
            )
            |> ignore
            let v_next : @bridge.V = @bridge.invoke(v_button.val, [
              @bridge.value("Send next"),
              @bridge.value(() => {
                @bridge.invoke(v_request.val, [
                  @bridge.object([
                    ("action", @bridge.value("reorder")),
                    (
                      "order",
                      @bridge.list(
                        @bridge.spread([
                          @bridge.list([@bridge.get(v_item, "id")]),
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(
                              @bridge.call(
                                @bridge.get(v_state.val, "queue"),
                                "filter",
                                [
                                  @bridge.value((v_row : @bridge.V) => {
                                    @bridge.value(
                                      !@bridge.equal(
                                        @bridge.get(v_row, "id"),
                                        @bridge.get(v_item, "id"),
                                      ),
                                    )
                                  }),
                                ],
                              ),
                              "map",
                              [
                                @bridge.value((v_row : @bridge.V) => {
                                  @bridge.get(v_row, "id")
                                }),
                              ],
                            ),
                          ]),
                        ]),
                      ),
                    ),
                  ]),
                  @bridge.value("This message will run next."),
                ])
              }),
            ])
            @bridge.put(
              v_next,
              "disabled",
              @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            )
            |> ignore
            let v_guide : @bridge.V = @bridge.invoke(v_button.val, [
              @bridge.value("Guide now"),
              @bridge.value(() => {
                @bridge.invoke(v_request.val, [
                  @bridge.object([
                    ("action", @bridge.value("guide_now")),
                    ("target_command_id", @bridge.get(v_item, "id")),
                    ("message", @bridge.get(v_input, "value")),
                  ]),
                  @bridge.value(
                    "Guidance accepted for the running task; it will apply at its next safe point.",
                  ),
                ])
              }),
            ])
            @bridge.put(
              v_guide,
              "disabled",
              @bridge.alternative(
                @bridge.invoke(@bridge.global("Boolean"), [
                  @bridge.get(v_item, "image_count"),
                ]),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.get(v_state.val, "context"),
                        "active_command_id",
                      ),
                    ),
                  )
                },
              ),
            )
            |> ignore
            @bridge.put(
              v_guide,
              "title",
              if @bridge.truth(@bridge.get(v_item, "image_count")) {
                @bridge.value(
                  "Use Send next to keep image attachments in their own turn.",
                )
              } else {
                @bridge.value(
                  "Turn this queued message into guidance for the running task.",
                )
              },
            )
            |> ignore
            @bridge.call(v_actions, "append", [
              v_next,
              v_guide,
              v_up,
              v_down,
              @bridge.invoke(v_button.val, [
                @bridge.value("Remove"),
                @bridge.value(() => {
                  @bridge.invoke(v_request.val, [
                    @bridge.object([
                      ("action", @bridge.value("remove")),
                      ("target_command_id", @bridge.get(v_item, "id")),
                    ]),
                    @bridge.value("Message removed from the queue."),
                  ])
                }),
              ]),
            ])
            |> ignore
            @bridge.call(v_card, "append", [v_actions]) |> ignore
            @bridge.call(v_queue.val, "append", [v_card]) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        let v_task : @bridge.V = @bridge.invoke(v_section.val, [
          @bridge.value("Working plan"),
          @bridge.invoke(@bridge.global("Boolean"), [
            @bridge.get(v_state.val, "plan"),
          ]),
        ])
        let group_8028 : @bridge.V = @bridge.invoke(v_field.val, [
          @bridge.value("Working plan"),
          @bridge.get(v_state.val, "plan"),
          @bridge.value(5),
        ])
        let v_plan_label : @bridge.V = @bridge.get(group_8028, "0")
        v_plan.val = @bridge.get(group_8028, "1")
        @bridge.call(v_task, "append", [
          v_plan_label,
          @bridge.invoke(v_button.val, [
            @bridge.value("Save plan"),
            @bridge.value(() => {
              @bridge.invoke(v_request.val, [
                @bridge.object([
                  ("action", @bridge.value("set_plan")),
                  ("plan", @bridge.get(v_plan.val, "value")),
                ]),
                @bridge.value("Plan saved for the next agent turn."),
              ])
            }),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("Implement this plan"),
            @bridge.value(() => {
              @bridge.promise(() => {
                @bridge.resolve(
                  @bridge.checked_invoke(v_request.val, [
                    @bridge.object([
                      ("action", @bridge.value("set_plan")),
                      ("plan", @bridge.get(v_plan.val, "value")),
                    ]),
                    @bridge.value("Plan saved."),
                  ]),
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.global("window"),
                  "dispatchEvent",
                  [
                    @bridge.checked_construct(@bridge.global("CustomEvent"), [
                      @bridge.value("moondesk:add-context"),
                      @bridge.object([
                        (
                          "detail",
                          @bridge.object([
                            ("kind", @bridge.value("plan")),
                            ("label", @bridge.value("Working plan")),
                            (
                              "text",
                              @bridge.value(
                                "Implement this plan:\n" +
                                @bridge.text(@bridge.get(v_plan.val, "value")) +
                                "",
                              ),
                            ),
                            ("action", @bridge.value("change")),
                          ]),
                        ),
                      ]),
                    ]),
                  ],
                )
                |> ignore
                @bridge.missing
              })
            }),
          ]),
        ])
        |> ignore
        let v_branches : @bridge.V = @bridge.invoke(v_section.val, [
          @bridge.value("Try another approach"),
        ])
        @bridge.call(v_branches, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "Branch from completed turns. This task keeps running.",
            ),
          ]),
        ])
        |> ignore
        let group_8711 : @bridge.V = @bridge.invoke(v_field.val, [
          @bridge.value("New chat title"),
          @bridge.value("Another approach"),
          @bridge.value(1),
        ])
        let v_title_label : @bridge.V = @bridge.get(group_8711, "0")
        v_title.val = @bridge.get(group_8711, "1")
        @bridge.call(v_branches, "append", [
          v_title_label,
          @bridge.invoke(v_button.val, [
            @bridge.value("Fork conversation"),
            @bridge.value(() => {
              @bridge.invoke(v_request.val, [
                @bridge.object([
                  ("action", @bridge.value("fork")),
                  (
                    "title",
                    @bridge.alternative(
                      @bridge.call(@bridge.get(v_title.val, "value"), "trim", []),
                      () => @bridge.value("Another approach"),
                    ),
                  ),
                ]),
              ])
            }),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("Ask a side question"),
            @bridge.value(() => {
              @bridge.invoke(v_request.val, [
                @bridge.object([
                  ("action", @bridge.value("fork")),
                  ("title", @bridge.value("Side question")),
                ]),
              ])
            }),
          ]),
        ])
        |> ignore
        let v_images : @bridge.V = @bridge.invoke(v_section.val, [
          @bridge.value("Create and edit images"),
        ])
        @bridge.call(v_images, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "Requires a provider with Responses image generation. Images save to artifacts/images in this book.",
            ),
          ]),
        ])
        |> ignore
        let v_image_model_label : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value("Image-capable model"),
          @bridge.value("mooncode-task-field"),
        ])
        let v_image_model : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("select")],
        )
        let v_available_models : @bridge.V = @bridge.alternative(
          @bridge.method_if(
            @bridge.method_if(
              @bridge.get(
                @bridge.get(
                  @bridge.call(@bridge.global("document"), "querySelector", [
                    @bridge.value(
                      "[data-testid=\"mooncode-composer-controls\"]",
                    ),
                  ]),
                  "dataset",
                ),
                "models",
              ),
              "split",
              [@bridge.value("\n")],
            ),
            "filter",
            [@bridge.global("Boolean")],
          ),
          () => @bridge.list([]),
        )
        for
          item_9516 in @bridge.entries(
            @bridge.construct(@bridge.global("Set"), [
              @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.list([
                      @bridge.get(@bridge.get(v_state.val, "context"), "model"),
                    ]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      v_available_models,
                    ]),
                  ]),
                ),
                "filter",
                [@bridge.global("Boolean")],
              ),
            ]),
          ) {
          let v_name : @bridge.V = item_9516
          let v_option : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("option"),
            v_name,
          ])
          @bridge.put(v_option, "value", v_name) |> ignore
          @bridge.call(v_image_model, "append", [v_option]) |> ignore
        }
        @bridge.put(
          v_image_model,
          "value",
          @bridge.alternative(
            @bridge.alternative(
              @bridge.call(v_drafts.val, "get", [
                @bridge.value("Image-capable model"),
              ]),
              () => @bridge.get(@bridge.get(v_state.val, "context"), "model"),
            ),
            () => @bridge.value(""),
          ),
        )
        |> ignore
        @bridge.call(v_image_model, "addEventListener", [
          @bridge.value("change"),
          @bridge.value(() => {
            @bridge.call(v_drafts.val, "set", [
              @bridge.value("Image-capable model"),
              @bridge.get(v_image_model, "value"),
            ])
          }),
        ])
        |> ignore
        @bridge.call(v_image_model_label, "append", [v_image_model]) |> ignore
        let group_9952 : @bridge.V = @bridge.invoke(v_field.val, [
          @bridge.value("Describe the image or the changes you want"),
          @bridge.value(""),
          @bridge.value(4),
        ])
        let v_image_prompt_label : @bridge.V = @bridge.get(group_9952, "0")
        let v_image_prompt : @bridge.V = @bridge.get(group_9952, "1")
        let v_upload_label : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value("Reference images"),
          @bridge.value("mooncode-task-field"),
        ])
        let v_upload : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("input")],
        )
        @bridge.put(v_upload, "type", @bridge.value("file")) |> ignore
        @bridge.put(
          v_upload,
          "accept",
          @bridge.value("image/png,image/jpeg,image/webp"),
        )
        |> ignore
        @bridge.put(v_upload, "multiple", @bridge.value(true)) |> ignore
        let v_read_image : @bridge.V = @bridge.value((v_file : @bridge.V) => {
          @bridge.construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
              let v_reader : @bridge.V = @bridge.construct(
                @bridge.global("FileReader"),
                [],
              )
              @bridge.put(
                v_reader,
                "onerror",
                @bridge.value(() => {
                  @bridge.invoke(v_reject, [
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("Could not read this image"),
                    ]),
                  ])
                }),
              )
              |> ignore
              @bridge.put(
                v_reader,
                "onload",
                @bridge.value(() => {
                  @bridge.invoke(v_resolve, [
                    @bridge.object([
                      ("type", @bridge.value("image")),
                      ("media_type", @bridge.get(v_file, "type")),
                      (
                        "name",
                        @bridge.alternative(@bridge.get(v_file, "name"), () => {
                          @bridge.value("reference.png")
                        }),
                      ),
                      (
                        "data_base64",
                        @bridge.get(
                          @bridge.call(
                            @bridge.invoke(@bridge.global("String"), [
                              @bridge.get(v_reader, "result"),
                            ]),
                            "split",
                            [@bridge.value(",")],
                          ),
                          @bridge.text(@bridge.value(1)),
                        ),
                      ),
                    ]),
                  ])
                }),
              )
              |> ignore
              @bridge.call(v_reader, "readAsDataURL", [v_file]) |> ignore
              @bridge.missing
            }),
          ])
        })
        @bridge.call(v_upload, "addEventListener", [
          @bridge.value("change"),
          @bridge.value(() => {
            @bridge.promise(() => {
              match
                @bridge.attempt_async(() => {
                  ({
                    v_image_inputs.val = @bridge.resolve(
                      @bridge.checked_call(@bridge.global("Promise"), "all", [
                        @bridge.checked_call(
                          @bridge.list(
                            @bridge.spread([
                              @bridge.call(@bridge.global("Array"), "from", [
                                @bridge.get(v_upload, "files"),
                              ]),
                            ]),
                          ),
                          "map",
                          [v_read_image],
                        ),
                      ]),
                    )
                    v_image_inputs.val
                  })
                  |> ignore
                  @bridge.put(
                    v_status.val,
                    "textContent",
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_image_inputs.val, "length")) +
                      " reference image(s) ready.",
                    ),
                  )
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  @bridge.put(
                    v_status.val,
                    "textContent",
                    @bridge.get(v_error, "message"),
                  )
                  |> ignore
                }
              }
              @bridge.missing
            })
          }),
        ])
        |> ignore
        @bridge.call(v_upload_label, "append", [v_upload]) |> ignore
        @bridge.call(v_images, "append", [
          v_image_model_label, v_image_prompt_label, v_upload_label,
        ])
        |> ignore
        if @bridge.truth(@bridge.get(v_image_inputs.val, "length")) {
          @bridge.call(v_images, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("small"),
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_image_inputs.val, "length")) +
                " reference image(s): " +
                @bridge.text(
                  @bridge.call(
                    @bridge.call(v_image_inputs.val, "map", [
                      @bridge.value((v_image : @bridge.V) => {
                        @bridge.get(v_image, "name")
                      }),
                    ]),
                    "join",
                    [@bridge.value(", ")],
                  ),
                ) +
                "",
              ),
            ]),
            @bridge.invoke(v_button.val, [
              @bridge.value("Clear reference images"),
              @bridge.value(() => {
                ({
                  v_image_inputs.val = @bridge.list([])
                  v_image_inputs.val
                })
                |> ignore
                @bridge.invoke(v_render.val, []) |> ignore
                @bridge.missing
              }),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_images, "append", [
          @bridge.invoke(v_button.val, [
            if @bridge.truth(@bridge.get(v_image_inputs.val, "length")) {
              @bridge.value("Generate edited image")
            } else {
              @bridge.value("Generate image")
            },
            @bridge.value(() => {
              @bridge.invoke(v_request.val, [
                @bridge.object([
                  ("action", @bridge.value("generate_image")),
                  ("prompt", @bridge.get(v_image_prompt, "value")),
                  ("model", @bridge.get(v_image_model, "value")),
                  ("images", v_image_inputs.val),
                ]),
                @bridge.value(
                  "Image generation started. You can keep working while it finishes.",
                ),
              ])
            }),
          ]),
        ])
        |> ignore
        for
          item_11595 in @bridge.entries(
            @bridge.alternative(@bridge.get(v_state.val, "image_jobs"), () => {
              @bridge.list([])
            }),
          ) {
          let v_job : @bridge.V = item_11595
          let v_card : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("div"),
            @bridge.null_value,
            @bridge.value("mooncode-task-image-job"),
          ])
          @bridge.call(v_card, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("strong"),
              @bridge.get(v_job, "prompt"),
            ]),
            @bridge.invoke(v_state_label.val, [
              @bridge.get(v_job, "status"),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_job, "status"),
                      @bridge.value("running"),
                    ),
                  ),
                ) {
                @bridge.value("Creating image…")
              } else {
                @bridge.get(v_job, "status")
              },
            ]),
          ])
          |> ignore
          if @bridge.truth(@bridge.get(v_job, "message")) {
            @bridge.call(v_card, "append", [
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.get(v_job, "message"),
              ]),
            ])
            |> ignore
          }
          for
            item_11914 in @bridge.entries(
              @bridge.alternative(@bridge.get(v_job, "paths"), () => {
                @bridge.list([])
              }),
            ) {
            let v_path : @bridge.V = item_11914
            let v_preview : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("img")],
            )
            @bridge.put(v_preview, "alt", @bridge.get(v_job, "prompt"))
            |> ignore
            @bridge.put(v_preview, "loading", @bridge.value("lazy")) |> ignore
            let v_download : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("a"),
              @bridge.value("Download PNG"),
            ])
            @bridge.put(
              v_download,
              "download",
              @bridge.call(
                @bridge.call(v_path, "split", [@bridge.value("/")]),
                "pop",
                [],
              ),
            )
            |> ignore
            @bridge.call(
              @bridge.call(@bridge.invoke(v_load_image.val, [v_path]), "then", [
                @bridge.value((v_image : @bridge.V) => {
                  let v_url : @bridge.V = @bridge.value(
                    "data:" +
                    @bridge.text(@bridge.get(v_image, "media_type")) +
                    ";base64," +
                    @bridge.text(@bridge.get(v_image, "data_base64")) +
                    "",
                  )
                  @bridge.put(v_preview, "src", v_url) |> ignore
                  @bridge.put(v_download, "href", v_url) |> ignore
                  @bridge.missing
                }),
              ]),
              "catch",
              [
                @bridge.value((v_error : @bridge.V) => {
                  @bridge.put(v_preview, "alt", @bridge.get(v_error, "message"))
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
            |> ignore
            @bridge.call(v_card, "append", [
              v_preview,
              v_download,
              @bridge.invoke(v_button.val, [
                @bridge.value("Edit this image"),
                @bridge.value(() => {
                  @bridge.promise(() => {
                    match
                      @bridge.attempt_async(() => {
                        let v_image : @bridge.V = @bridge.resolve(
                          @bridge.checked_invoke(v_load_image.val, [v_path]),
                        )
                        ({
                          v_image_inputs.val = @bridge.list([
                            @bridge.object([
                              ("type", @bridge.value("image")),
                              (
                                "name",
                                @bridge.checked_call(
                                  @bridge.checked_call(v_path, "split", [
                                    @bridge.value("/"),
                                  ]),
                                  "pop",
                                  [],
                                ),
                              ),
                              ("media_type", @bridge.get(v_image, "media_type")),
                              (
                                "data_base64",
                                @bridge.get(v_image, "data_base64"),
                              ),
                            ]),
                          ])
                          v_image_inputs.val
                        })
                        |> ignore
                        @bridge.checked_call(v_drafts.val, "set", [
                          @bridge.value(
                            "Describe the image or the changes you want",
                          ),
                          @bridge.value(""),
                        ])
                        |> ignore
                        @bridge.checked_invoke(v_render.val, []) |> ignore
                        @bridge.put(
                          v_status.val,
                          "textContent",
                          @bridge.value(
                            "Image selected. Describe what you want to change.",
                          ),
                        )
                        |> ignore
                        None
                      }) {
                      Ok(Some(result)) => return result
                      Ok(None) => ()
                      Err(failure) => {
                        let v_error : @bridge.V = failure
                        @bridge.put(
                          v_status.val,
                          "textContent",
                          @bridge.get(v_error, "message"),
                        )
                        |> ignore
                      }
                    }
                    @bridge.missing
                  })
                }),
              ]),
              @bridge.invoke(v_button.val, [
                @bridge.value("Use in task"),
                @bridge.value(() => {
                  @bridge.call(@bridge.global("window"), "dispatchEvent", [
                    @bridge.construct(@bridge.global("CustomEvent"), [
                      @bridge.value("moondesk:add-context"),
                      @bridge.object([
                        (
                          "detail",
                          @bridge.object([
                            ("kind", @bridge.value("image")),
                            ("label", v_path),
                            ("path", v_path),
                            (
                              "text",
                              @bridge.value(
                                "Use the generated image at " +
                                @bridge.text(v_path) +
                                ".",
                              ),
                            ),
                            ("action", @bridge.value("change")),
                          ]),
                        ),
                      ]),
                    ]),
                  ])
                }),
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_images, "append", [v_card]) |> ignore
        }
        let v_team : @bridge.V = if @bridge.truth(
            @bridge.get(@bridge.get(v_state.val, "workers"), "length"),
          ) {
          @bridge.invoke(v_section.val, [
            @bridge.value("Agent team"),
            @bridge.value(true),
          ])
        } else {
          @bridge.null_value
        }
        for item_13266 in @bridge.entries(@bridge.get(v_state.val, "workers")) {
          let v_worker : @bridge.V = item_13266
          let v_card : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("div"),
            @bridge.null_value,
            @bridge.value("mooncode-task-queue-item"),
          ])
          @bridge.call(v_card, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("strong"),
              @bridge.get(v_worker, "worker_id"),
            ]),
            @bridge.invoke(v_state_label.val, [@bridge.get(v_worker, "status")]),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.get(@bridge.get(v_worker, "result"), "answer"),
            ) {
            @bridge.call(v_card, "append", [
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.get(@bridge.get(v_worker, "result"), "answer"),
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_card, "append", [
            @bridge.invoke(v_icon_button.val, [
              @bridge.value("chat"),
              @bridge.value(
                "Open " +
                @bridge.text(@bridge.get(v_worker, "worker_id")) +
                " chat",
              ),
              @bridge.value(() => {
                @bridge.invoke(v_open_session.val, [
                  @bridge.get(v_worker, "child_session_id"),
                ])
              }),
            ]),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_worker, "terminal"))),
            ) {
            let group_13706 : @bridge.V = @bridge.invoke(v_field.val, [
              @bridge.value(
                "Guide " + @bridge.text(@bridge.get(v_worker, "worker_id")) + "",
              ),
              @bridge.value(""),
              @bridge.value(2),
            ])
            let v_guidance_label : @bridge.V = @bridge.get(group_13706, "0")
            let v_guidance : @bridge.V = @bridge.get(group_13706, "1")
            @bridge.call(v_card, "append", [
              v_guidance_label,
              @bridge.invoke(v_button.val, [
                @bridge.value("Send guidance"),
                @bridge.value(() => {
                  @bridge.invoke(v_request.val, [
                    @bridge.object([
                      ("action", @bridge.value("guide_worker")),
                      ("worker_id", @bridge.get(v_worker, "worker_id")),
                      ("message", @bridge.get(v_guidance, "value")),
                    ]),
                    @bridge.value("Guidance sent."),
                  ])
                }),
              ]),
              @bridge.invoke(v_icon_button.val, [
                @bridge.value("stop"),
                @bridge.value(
                  "Stop " +
                  @bridge.text(@bridge.get(v_worker, "worker_id")) +
                  "",
                ),
                @bridge.value(() => {
                  @bridge.invoke(v_request.val, [
                    @bridge.object([
                      ("action", @bridge.value("stop_worker")),
                      ("worker_id", @bridge.get(v_worker, "worker_id")),
                    ]),
                    @bridge.value("Stop requested."),
                  ])
                }),
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_team, "append", [v_card]) |> ignore
        }
        v_context.val = @bridge.invoke(v_section.val, [
          @bridge.value("Context and recap"),
        ])
        @bridge.call(v_context.val, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "Book: " +
              @bridge.text(
                @bridge.get(@bridge.get(v_state.val, "context"), "book_root"),
              ) +
              "",
            ),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "Model: " +
              @bridge.text(
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_state.val, "context"), "model"),
                  () => @bridge.value("Choose a model in the composer"),
                ),
              ) +
              "",
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_context.val, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.get(
                  @bridge.get(v_state.val, "context"),
                  "message_count",
                ),
              ) +
              " messages in this chat",
            ),
          ]),
        ])
        |> ignore
        let v_turns : @bridge.V = @bridge.alternative(
          @bridge.get(@bridge.get(v_state.val, "context"), "conversation"),
          () => @bridge.list([]),
        )
        v_measured.val = @bridge.call(
          @bridge.call(v_turns, "map", [
            @bridge.value((v_turn : @bridge.V) => @bridge.get(v_turn, "usage")),
          ]),
          "filter",
          [
            @bridge.value((v_usage : @bridge.V) => {
              @bridge.get(v_usage, "measured")
            }),
          ],
        )
        if @bridge.truth(@bridge.get(v_measured.val, "length")) {
          @bridge.call(v_context.val, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(
                "Recorded usage: " +
                @bridge.text(
                  @bridge.call(
                    @bridge.call(v_measured.val, "reduce", [
                      @bridge.value((v_sum : @bridge.V, v_usage : @bridge.V) => {
                        @bridge.add(v_sum, @bridge.get(v_usage, "input_tokens"))
                      }),
                      @bridge.value(0),
                    ]),
                    "toLocaleString",
                    [],
                  ),
                ) +
                " input · " +
                @bridge.text(
                  @bridge.call(
                    @bridge.call(v_measured.val, "reduce", [
                      @bridge.value((v_sum : @bridge.V, v_usage : @bridge.V) => {
                        @bridge.add(
                          v_sum,
                          @bridge.get(v_usage, "output_tokens"),
                        )
                      }),
                      @bridge.value(0),
                    ]),
                    "toLocaleString",
                    [],
                  ),
                ) +
                " output tokens",
              ),
            ]),
          ])
          |> ignore
        }
        for item_14837 in @bridge.entries(v_turns) {
          let v_turn : @bridge.V = item_14837
          let v_user : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_row : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("div"),
            @bridge.null_value,
            @bridge.value("mooncode-task-recap"),
          ])
          v_user.val = @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.get(@bridge.get(v_turn, "user"), "content"),
                () => @bridge.get(@bridge.get(v_turn, "user"), "message"),
              ),
              () => @bridge.get(@bridge.get(v_turn, "user"), "text"),
            ),
            () => @bridge.value(""),
          )
          let v_answer : @bridge.V = @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.get(@bridge.get(v_turn, "assistant"), "content"),
                () => @bridge.get(@bridge.get(v_turn, "assistant"), "message"),
              ),
              () => @bridge.get(@bridge.get(v_turn, "assistant"), "text"),
            ),
            () => @bridge.value(""),
          )
          @bridge.call(v_row, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("strong"),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(@bridge.kind(v_user.val)),
                      @bridge.value("string"),
                    ),
                  ),
                ) {
                v_user.val
              } else {
                @bridge.value("Attached context")
              },
            ]),
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(@bridge.kind(v_answer)),
                      @bridge.value("string"),
                    ),
                  ),
                ) {
                v_answer
              } else {
                @bridge.value("")
              },
            ]),
            @bridge.invoke(v_state_label.val, [
              @bridge.get(v_turn, "status"),
              @bridge.get(v_turn, "status"),
              @bridge.value("small"),
            ]),
          ])
          |> ignore
          @bridge.call(v_row, "append", [
            @bridge.invoke(v_button.val, [
              @bridge.value("Edit and retry from here"),
              @bridge.value(() => {
                @bridge.invoke(v_request.val, [
                  @bridge.object([
                    ("action", @bridge.value("fork")),
                    ("before_command_id", @bridge.get(v_turn, "command_id")),
                    ("title", @bridge.value("Revised approach")),
                  ]),
                ])
              }),
            ]),
          ])
          |> ignore
          @bridge.call(v_context.val, "append", [v_row]) |> ignore
        }
        let group_15516 : @bridge.V = @bridge.invoke(v_field.val, [
          @bridge.value("Working recap"),
          @bridge.alternative(@bridge.get(v_state.val, "recap"), () => {
            @bridge.value("")
          }),
          @bridge.value(5),
        ])
        let v_recap_label : @bridge.V = @bridge.get(group_15516, "0")
        v_recap.val = @bridge.get(group_15516, "1")
        @bridge.call(v_context.val, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(
              "Future turns use this recap in place of earlier context. Your full history stays available.",
            ),
          ]),
          v_recap_label,
          @bridge.invoke(v_button.val, [
            @bridge.value("Use recap for future turns"),
            @bridge.value(() => {
              @bridge.invoke(v_request.val, [
                @bridge.object([
                  ("action", @bridge.value("save_recap")),
                  ("message", @bridge.get(v_recap.val, "value")),
                ]),
                @bridge.value(
                  "Recap saved. Future turns keep the recap and newer messages.",
                ),
              ])
            }),
          ]),
        ])
        |> ignore
        let v_memory : @bridge.V = @bridge.invoke(v_section.val, [
          @bridge.value("Personal preferences"),
        ])
        @bridge.call(v_memory, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("Applies to coding chats across all books."),
          ]),
        ])
        |> ignore
        let group_16034 : @bridge.V = @bridge.invoke(v_field.val, [
          @bridge.value("What should the agent remember about how you work?"),
          @bridge.alternative(@bridge.get(v_state.val, "personal_memory"), () => {
            @bridge.value("")
          }),
          @bridge.value(5),
        ])
        let v_memory_label : @bridge.V = @bridge.get(group_16034, "0")
        let v_memory_input : @bridge.V = @bridge.get(group_16034, "1")
        @bridge.call(v_memory, "append", [
          v_memory_label,
          @bridge.invoke(v_button.val, [
            @bridge.value("Save preferences"),
            @bridge.value(() => {
              @bridge.invoke(v_request.val, [
                @bridge.object([
                  ("action", @bridge.value("save_memory")),
                  ("memory", @bridge.get(v_memory_input, "value")),
                ]),
                @bridge.value("Personal preferences saved."),
              ])
            }),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("Clear preferences"),
            @bridge.value(() => {
              @bridge.call(v_drafts.val, "delete", [
                @bridge.value(
                  "What should the agent remember about how you work?",
                ),
              ])
              |> ignore
              @bridge.invoke(v_request.val, [
                @bridge.object([
                  ("action", @bridge.value("save_memory")),
                  ("memory", @bridge.value("")),
                ]),
                @bridge.value("Personal preferences cleared."),
              ])
              |> ignore
              @bridge.missing
            }),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
      v_id.val = @bridge.get(@bridge.get(v_root, "dataset"), "sessionId")
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_id.val)), () => {
            @bridge.value(
              @bridge.equal(
                @bridge.call(v_mounted.val, "get", [v_root]),
                v_id.val,
              ),
            )
          }),
        ) {
        return @bridge.missing
      }
      @bridge.call(v_mounted.val, "set", [v_root, v_id.val]) |> ignore
      v_state.val = @bridge.null_value
      v_loading.val = @bridge.value(false)
      v_drafts.val = @bridge.construct(@bridge.global("Map"), [])
      let v_sections : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      v_revealed_questions.val = @bridge.construct(@bridge.global("Set"), [])
      v_image_inputs.val = @bridge.list([])
      v_image_cache.val = @bridge.construct(@bridge.global("Map"), [])
      v_inspection_failed.val = @bridge.value(false)
      v_status.val = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("p"),
      ])
      @bridge.put(
        v_status.val,
        "className",
        @bridge.value("mooncode-task-feedback"),
      )
      |> ignore
      @bridge.call(v_status.val, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      v_content.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.call(v_root, "replaceChildren", [v_status.val, v_content.val])
      |> ignore
      v_element.val = @bridge.value((
        v_tag : @bridge.V,
        v_text : @bridge.V,
        v_class_name : @bridge.V,
      ) => {
        let v_el : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [v_tag],
        )
        if @bridge.truth(
            @bridge.value(!@bridge.loose_equal(v_text, @bridge.null_value)),
          ) {
          @bridge.put(v_el, "textContent", v_text) |> ignore
        }
        if @bridge.truth(v_class_name) {
          @bridge.put(v_el, "className", v_class_name) |> ignore
        }
        return v_el
      })
      v_button.val = @bridge.value((v_text : @bridge.V, v_action : @bridge.V) => {
        let v_el : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          v_text,
        ])
        @bridge.put(v_el, "type", @bridge.value("button")) |> ignore
        @bridge.call(v_el, "addEventListener", [
          @bridge.value("click"),
          v_action,
        ])
        |> ignore
        return v_el
      })
      v_icon_button.val = @bridge.value((
        v_icon : @bridge.V,
        v_label : @bridge.V,
        v_action : @bridge.V,
      ) => {
        @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
          @bridge.invoke(v_button.val, [v_label, v_action]),
          v_icon,
          v_label,
        ])
      })
      v_state_label.val = @bridge.value((
        v_value : @bridge.V,
        arg_1 : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_label : @bridge.V = @bridge.defaulted(arg_1, () => v_value)
        let v_tag : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value("p")
        })
        let v_row : @bridge.V = @bridge.invoke(v_element.val, [
          v_tag,
          @bridge.null_value,
          @bridge.value("mooncode-task-status"),
        ])
        let v_icon : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "statusIconName"),
          [v_value],
        )
        if @bridge.truth(v_icon) {
          @bridge.put(
            v_row,
            "innerHTML",
            @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [v_icon]),
          )
          |> ignore
        }
        @bridge.call(v_row, "append", [
          @bridge.call(@bridge.global("document"), "createTextNode", [
            @bridge.value(
              "" +
              @bridge.text(
                if @bridge.truth(v_icon) {
                  @bridge.value(" ")
                } else {
                  @bridge.value("")
                },
              ) +
              "" +
              @bridge.text(
                @bridge.alternative(v_label, () => {
                  @bridge.value("Status unavailable")
                }),
              ) +
              "",
            ),
          ]),
        ])
        |> ignore
        return v_row
      })
      v_field.val = @bridge.value((
        v_label : @bridge.V,
        arg_1 : @bridge.V,
        arg_2 : @bridge.V,
        arg_3 : @bridge.V,
      ) => {
        let v_value : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value("")
        })
        let v_rows : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(3))
        let v_key : @bridge.V = @bridge.defaulted(arg_3, () => v_label)
        let v_wrap : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          v_label,
          @bridge.value("mooncode-task-field"),
        ])
        let v_input : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("textarea")],
        )
        @bridge.put(
          v_input,
          "value",
          if @bridge.truth(@bridge.call(v_drafts.val, "has", [v_key])) {
            @bridge.call(v_drafts.val, "get", [v_key])
          } else {
            v_value
          },
        )
        |> ignore
        @bridge.put(v_input, "rows", v_rows) |> ignore
        @bridge.call(v_input, "addEventListener", [
          @bridge.value("input"),
          @bridge.value(() => {
            @bridge.call(v_drafts.val, "set", [
              v_key,
              @bridge.get(v_input, "value"),
            ])
          }),
        ])
        |> ignore
        @bridge.call(v_wrap, "append", [v_input]) |> ignore
        return @bridge.list([v_wrap, v_input])
      })
      v_section.val = @bridge.value((v_title : @bridge.V, arg_1 : @bridge.V) => {
        let v_open : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value(false)
        })
        let v_details : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("details")],
        )
        let v_key : @bridge.V = @bridge.get(
          @bridge.call(v_title, "split", [@bridge.value(" · ")]),
          @bridge.text(@bridge.value(0)),
        )
        @bridge.put(
          v_details,
          "open",
          if @bridge.truth(@bridge.call(v_sections, "has", [v_key])) {
            @bridge.call(v_sections, "get", [v_key])
          } else {
            v_open
          },
        )
        |> ignore
        @bridge.call(v_details, "addEventListener", [
          @bridge.value("toggle"),
          @bridge.value(() => {
            @bridge.call(v_sections, "set", [
              v_key,
              @bridge.get(v_details, "open"),
            ])
          }),
        ])
        |> ignore
        @bridge.call(v_details, "append", [
          @bridge.invoke(v_element.val, [@bridge.value("summary"), v_title]),
        ])
        |> ignore
        @bridge.call(v_content.val, "append", [v_details]) |> ignore
        return v_details
      })
      v_open_session.val = @bridge.value((
        v_session_id : @bridge.V,
        arg_1 : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_draft : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value("")
        })
        let v_images : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.list([])
        })
        @bridge.call(@bridge.global("window"), "dispatchEvent", [
          @bridge.construct(@bridge.global("CustomEvent"), [
            @bridge.value("moondesk:open-code-session"),
            @bridge.object([
              (
                "detail",
                @bridge.object([
                  ("sessionId", v_session_id),
                  ("draft", v_draft),
                  ("images", v_images),
                ]),
              ),
            ]),
          ]),
        ])
      })
      @bridge.invoke(v_request.val, [
        @bridge.object([("action", @bridge.value("inspect"))]),
      ])
      |> ignore
      v_refresh.val = @bridge.invoke(@bridge.global("setInterval"), [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_root, "isConnected")),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_root, "dataset"), "sessionId"),
                      v_id.val,
                    ),
                  )
                },
              ),
            ) {
            @bridge.invoke(@bridge.global("clearInterval"), [v_refresh.val])
            |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(!@bridge.truth(v_inspection_failed.val)),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(v_root, "contains", [
                          @bridge.get(
                            @bridge.global("document"),
                            "activeElement",
                          ),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(@bridge.global("document"), "hidden"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.invoke(v_request.val, [
              @bridge.object([("action", @bridge.value("inspect"))]),
              @bridge.value(""),
              @bridge.value(true),
            ])
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.value(5000),
      ])
      @bridge.missing
    })
    v_mounted.val = @bridge.construct(@bridge.global("WeakMap"), [])
    let v_scan : @bridge.V = @bridge.value(() => {
      @bridge.call(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-mooncode-task-controls]"),
        ]),
        "forEach",
        [v_mount.val],
      )
    })
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.global("MutationObserver"),
      [@observers.outside_transcript(v_scan)],
    )
    @bridge.call(v_observer, "observe", [
      @bridge.get(@bridge.global("document"), "body"),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        ("attributeFilter", @bridge.list([@bridge.value("data-session-id")])),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_scan, []) |> ignore
    return @bridge.value(() => @bridge.call(v_observer, "disconnect", []))
  })
  @bridge.object([
    ("installMoonCodeTaskControls", v_install_moon_code_task_controls.val),
  ])
}
