///|
/// ui/desk-web/pages/desk-preview.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(
    @bridge.value(() => {
      let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_protocol : @bridge.V = @bridge.value("moondesk-preview-v1")
      let v_send : @bridge.V = @bridge.value((
        v_type : @bridge.V,
        arg_1 : @bridge.V,
      ) => {
        let v_detail : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.object([])
        })
        @bridge.call(@bridge.global("parent"), "postMessage", [
          {
            let object_124 = @bridge.object([])
            @bridge.put(object_124, "protocol", v_protocol) |> ignore
            @bridge.put(object_124, "type", v_type) |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_124, v_detail,
            ])
            |> ignore
            object_124
          },
          @bridge.value("*"),
        ])
      })
      let mut v_picking : @bridge.V = @bridge.value(false)
      let mut v_highlighted : @bridge.V = @bridge.null_value
      let mut v_previous_outline : @bridge.V = @bridge.value("")
      let v_clear_highlight : @bridge.V = @bridge.value(() => {
        if @bridge.truth(v_highlighted) {
          @bridge.put(
            @bridge.get(v_highlighted, "style"),
            "outline",
            v_previous_outline,
          )
          |> ignore
        }
        ({
          v_highlighted = @bridge.null_value
          v_highlighted
        })
        |> ignore
        @bridge.missing
      })
      @bridge.invoke(@bridge.global("addEventListener"), [
        @bridge.value("pointerover"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_picking)), () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.global("Element"), "prototype"),
                      "isPrototypeOf",
                      [@bridge.get(v_event, "target")],
                    ),
                  ),
                )
              }),
            ) {
            return @bridge.missing
          }
          @bridge.invoke(v_clear_highlight, []) |> ignore
          ({
            v_highlighted = @bridge.get(v_event, "target")
            v_highlighted
          })
          |> ignore
          ({
            v_previous_outline = @bridge.get(
              @bridge.get(v_highlighted, "style"),
              "outline",
            )
            v_previous_outline
          })
          |> ignore
          @bridge.put(
            @bridge.get(v_highlighted, "style"),
            "outline",
            @bridge.value("2px solid #2563eb"),
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.invoke(@bridge.global("addEventListener"), [
        @bridge.value("keydown"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.and_then(v_picking, () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Escape"),
                  ),
                )
              }),
            ) {
            ({
              v_picking = @bridge.value(false)
              v_picking
            })
            |> ignore
            @bridge.invoke(v_clear_highlight, []) |> ignore
            @bridge.invoke(v_send, [@bridge.value("element-pick-cancelled")])
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.invoke(@bridge.global("addEventListener"), [
        @bridge.value("click"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_picking)), () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.global("Element"), "prototype"),
                      "isPrototypeOf",
                      [@bridge.get(v_event, "target")],
                    ),
                  ),
                )
              }),
            ) {
            return @bridge.missing
          }
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(v_event, "stopImmediatePropagation", []) |> ignore
          let v_node : @bridge.V = @bridge.get(v_event, "target")
          ({
            v_picking = @bridge.value(false)
            v_picking
          })
          |> ignore
          @bridge.invoke(v_clear_highlight, []) |> ignore
          let v_selector : @bridge.V = if @bridge.truth(
              @bridge.get(v_node, "id"),
            ) {
            @bridge.add(
              @bridge.value("#"),
              @bridge.call(@bridge.global("CSS"), "escape", [
                @bridge.get(v_node, "id"),
              ]),
            )
          } else {
            @bridge.add(
              @bridge.call(@bridge.get(v_node, "tagName"), "toLowerCase", []),
              @bridge.call(
                @bridge.call(
                  @bridge.call(
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.get(v_node, "classList"),
                    ]),
                    "slice",
                    [@bridge.value(0), @bridge.value(3)],
                  ),
                  "map",
                  [
                    @bridge.value((v_name : @bridge.V) => {
                      @bridge.add(
                        @bridge.value("."),
                        @bridge.call(@bridge.global("CSS"), "escape", [v_name]),
                      )
                    }),
                  ],
                ),
                "join",
                [@bridge.value("")],
              ),
            )
          }
          @bridge.invoke(v_send, [
            @bridge.value("element-picked"),
            @bridge.object([
              ("selector", v_selector),
              (
                "text",
                @bridge.call(
                  @bridge.call(
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.alternative(
                        @bridge.alternative(@bridge.get(v_node, "innerText"), () => {
                          @bridge.get(v_node, "textContent")
                        }),
                        () => @bridge.value(""),
                      ),
                    ]),
                    "trim",
                    [],
                  ),
                  "slice",
                  [@bridge.value(0), @bridge.value(8000)],
                ),
              ),
              (
                "html",
                @bridge.call(@bridge.get(v_node, "outerHTML"), "slice", [
                  @bridge.value(0),
                  @bridge.value(12000),
                ]),
              ),
              (
                "role",
                @bridge.alternative(
                  @bridge.call(v_node, "getAttribute", [@bridge.value("role")]),
                  () => {
                    @bridge.call(
                      @bridge.get(v_node, "tagName"),
                      "toLowerCase",
                      [],
                    )
                  },
                ),
              ),
              (
                "label",
                @bridge.alternative(
                  @bridge.call(v_node, "getAttribute", [
                    @bridge.value("aria-label"),
                  ]),
                  () => @bridge.value(""),
                ),
              ),
              ("url", @bridge.get(@bridge.global("location"), "href")),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
        @bridge.value(true),
      ])
      |> ignore
      for
        item_1570 in @bridge.entries(
          @bridge.list([
            @bridge.value("log"),
            @bridge.value("info"),
            @bridge.value("warn"),
            @bridge.value("error"),
          ]),
        ) {
        let v_level : @bridge.V = item_1570
        let v_original : @bridge.V = @bridge.method_if(
          @bridge.get(@bridge.global("console"), @bridge.text(v_level)),
          "bind",
          [@bridge.global("console")],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_original))) {
          continue
        }
        @bridge.put(
          @bridge.global("console"),
          @bridge.text(v_level),
          @bridge.variadic(
            @bridge.value((v_args : @bridge.V) => {
              @bridge.invoke(
                v_original,
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_args]),
                ]),
              )
              |> ignore
              @bridge.invoke(v_send, [
                @bridge.value("console"),
                @bridge.object([
                  ("level", v_level),
                  (
                    "message",
                    @bridge.call(
                      @bridge.call(
                        @bridge.call(v_args, "map", [@bridge.global("String")]),
                        "join",
                        [@bridge.value(" ")],
                      ),
                      "slice",
                      [@bridge.value(0), @bridge.value(4000)],
                    ),
                  ),
                ]),
              ])
              |> ignore
              @bridge.missing
            }),
          ),
        )
        |> ignore
      }
      @bridge.invoke(@bridge.global("addEventListener"), [
        @bridge.value("error"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.invoke(v_send, [
            @bridge.value("runtime"),
            @bridge.object([
              (
                "message",
                @bridge.call(
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.alternative(@bridge.get(v_event, "message"), () => {
                      @bridge.value("Runtime error")
                    }),
                  ]),
                  "slice",
                  [@bridge.value(0), @bridge.value(4000)],
                ),
              ),
            ]),
          ])
        }),
      ])
      |> ignore
      @bridge.invoke(@bridge.global("addEventListener"), [
        @bridge.value("unhandledrejection"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.invoke(v_send, [
            @bridge.value("runtime"),
            @bridge.object([
              (
                "message",
                @bridge.call(
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.alternative(@bridge.get(v_event, "reason"), () => {
                      @bridge.value("Unhandled promise rejection")
                    }),
                  ]),
                  "slice",
                  [@bridge.value(0), @bridge.value(4000)],
                ),
              ),
            ]),
          ])
        }),
      ])
      |> ignore
      v_digest.val = @bridge.value((v_value : @bridge.V) => {
        @bridge.promise(() => {
          let v_bytes : @bridge.V = @bridge.checked_call(
            @bridge.checked_construct(@bridge.global("TextEncoder"), []),
            "encode",
            [@bridge.checked_invoke(@bridge.global("String"), [v_value])],
          )
          let v_hash : @bridge.V = @bridge.resolve(
            @bridge.checked_call(
              @bridge.get(@bridge.global("crypto"), "subtle"),
              "digest",
              [@bridge.value("SHA-256"), v_bytes],
            ),
          )
          return @bridge.checked_call(
            @bridge.checked_call(@bridge.global("Array"), "from", [
              @bridge.checked_construct(@bridge.global("Uint8Array"), [v_hash]),
              @bridge.value((v_byte : @bridge.V) => {
                @bridge.call(
                  @bridge.call(v_byte, "toString", [@bridge.value(16)]),
                  "padStart",
                  [@bridge.value(2), @bridge.value("0")],
                )
              }),
            ]),
            "join",
            [@bridge.value("")],
          )
        })
      })
      let v_invoke_browser_host : @bridge.V = @bridge.value((
        v_command : @bridge.V,
        v_payload : @bridge.V,
      ) => {
        @bridge.promise(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            @bridge.global("globalThis"),
                            "__lepusaCapabilities",
                          ),
                          "protocol",
                        ),
                        @bridge.value("lepusa-native-capabilities-v1"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(
                              @bridge.global("globalThis"),
                              "__lepusaCapabilities",
                            ),
                            "frameTargetedBridgeReplies",
                          ),
                          @bridge.value(true),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            @bridge.global("globalThis"),
                            "__lepusaCapabilities",
                          ),
                          "browserHostRouteAvailable",
                        ),
                        @bridge.value(true),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(
                        @bridge.kind(
                          @bridge.get(
                            @bridge.global("globalThis"),
                            "__lepusaInvoke",
                          ),
                        ),
                      ),
                      @bridge.value("function"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("native browser host route unavailable"),
              ]),
            )
          }
          let v_response : @bridge.V = @bridge.resolve(
            @bridge.checked_call(
              @bridge.global("globalThis"),
              "__lepusaInvoke",
              [
                @bridge.object([
                  (
                    "id",
                    @bridge.value(
                      "browser-host-" +
                      @bridge.text(v_command) +
                      "-" +
                      @bridge.text(
                        @bridge.alternative(
                          @bridge.checked_method_if(
                            @bridge.global("crypto"),
                            "randomUUID",
                            [],
                          ),
                          () => {
                            @bridge.checked_call(
                              @bridge.global("Date"),
                              "now",
                              [],
                            )
                          },
                        ),
                      ) +
                      "",
                    ),
                  ),
                  ("window_label", @bridge.value("main")),
                  ("plugin", @bridge.value("browserHost")),
                  ("command", v_command),
                  (
                    "payload",
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      v_payload,
                    ]),
                  ),
                ]),
              ],
            ),
          )
          return @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.checked_invoke(@bridge.global("String"), [
              @bridge.alternative(@bridge.get(v_response, "payload"), () => {
                @bridge.value("{}")
              }),
            ]),
          ])
        })
      })
      let v_resolve_semantic_target : @bridge.V = @bridge.value((
        v_target : @bridge.V,
      ) => {
        let v_role_name : @bridge.V = @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^role=([a-zA-Z0-9_-]+)\\[name='([^']+)'\\]$"),
            @bridge.value(""),
          ]),
          "exec",
          [
            @bridge.invoke(@bridge.global("String"), [
              @bridge.alternative(v_target, () => @bridge.value("")),
            ]),
          ],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_role_name))) {
          return @bridge.null_value
        }
        let group_3352 : @bridge.V = v_role_name
        let v_role : @bridge.V = @bridge.get(group_3352, "1")
        let v_name : @bridge.V = @bridge.get(group_3352, "2")
        let v_candidates : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_role, @bridge.value("button"))),
          ) {
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.global("document"), "querySelectorAll", [
              @bridge.value(
                "button,[role=\"button\"],input[type=\"button\"],input[type=\"submit\"]",
              ),
            ]),
          ])
        } else {
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.global("document"), "querySelectorAll", [
              @bridge.value(
                "[role=\"" +
                @bridge.text(
                  @bridge.call(@bridge.global("CSS"), "escape", [v_role]),
                ) +
                "\"]",
              ),
            ]),
          ])
        }
        return @bridge.alternative(
          @bridge.call(v_candidates, "find", [
            @bridge.value((v_node : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.call(
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.call(v_node, "getAttribute", [
                              @bridge.value("aria-label"),
                            ]),
                            () => @bridge.get(v_node, "textContent"),
                          ),
                          () => @bridge.get(v_node, "value"),
                        ),
                        () => @bridge.value(""),
                      ),
                    ]),
                    "trim",
                    [],
                  ),
                  v_name,
                ),
              )
            }),
          ]),
          () => @bridge.null_value,
        )
      })
      let v_execute_host_command : @bridge.V = @bridge.value((
        v_command : @bridge.V,
      ) => {
        @bridge.promise(() => {
          let v_ready : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_invoke_browser_host, [
              @bridge.value("execute"),
              v_command,
            ]),
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_ready, "status"),
                  @bridge.value("ready-in-originating-frame"),
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("native host did not authorize command"),
              ]),
            )
          }
          let v_before_state_digest : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_digest.val, [
              @bridge.get(
                @bridge.get(@bridge.global("document"), "documentElement"),
                "outerHTML",
              ),
            ]),
          )
          let v_target : @bridge.V = @bridge.checked_invoke(
            v_resolve_semantic_target,
            [@bridge.get(v_command, "semantic_target")],
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_target))) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("semantic target not found"),
              ]),
            )
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_command, "operation"),
                  @bridge.value("Click"),
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "unsupported native browser operation: " +
                  @bridge.text(@bridge.get(v_command, "operation")) +
                  "",
                ),
              ]),
            )
          }
          @bridge.checked_call(v_target, "click", []) |> ignore
          @bridge.resolve(
            @bridge.checked_construct(@bridge.global("Promise"), [
              @bridge.value((v_resolve : @bridge.V) => {
                @bridge.invoke(@bridge.global("requestAnimationFrame"), [
                  @bridge.value(() => {
                    @bridge.invoke(@bridge.global("requestAnimationFrame"), [
                      v_resolve,
                    ])
                  }),
                ])
              }),
            ]),
          )
          |> ignore
          let v_after_state_digest : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_digest.val, [
              @bridge.get(
                @bridge.get(@bridge.global("document"), "documentElement"),
                "outerHTML",
              ),
            ]),
          )
          let v_screenshot : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_invoke_browser_host, [
              @bridge.value("captureScreenshot"),
              @bridge.object([]),
            ]),
          )
          let v_completed : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_invoke_browser_host, [
              @bridge.value("complete"),
              @bridge.object([
                ("request_id", @bridge.get(v_command, "request_id")),
                ("session_id", @bridge.get(v_command, "session_id")),
                ("action_id", @bridge.get(v_command, "action_id")),
                ("code_revision", @bridge.get(v_command, "code_revision")),
                (
                  "authority_envelope_id",
                  @bridge.get(v_command, "authority_envelope_id"),
                ),
                (
                  "capability_digest",
                  @bridge.get(v_command, "capability_digest"),
                ),
                ("before_state_digest", v_before_state_digest),
                ("after_state_digest", v_after_state_digest),
                ("target_resolved", @bridge.value(true)),
                (
                  "observations",
                  @bridge.list([
                    @bridge.value("executed in exact originating Lepusa frame"),
                  ]),
                ),
                ("screenshot_kind", @bridge.get(v_screenshot, "kind")),
                (
                  "screenshot_byte_length",
                  @bridge.get(v_screenshot, "byte_length"),
                ),
                (
                  "screenshot_png_base64",
                  @bridge.get(v_screenshot, "png_base64"),
                ),
              ]),
            ]),
          )
          @bridge.checked_invoke(v_send, [
            @bridge.value("host-result"),
            @bridge.object([
              ("ok", @bridge.value(true)),
              ("receipt", v_completed),
            ]),
          ])
          |> ignore
          @bridge.missing
        })
      })
      @bridge.invoke(@bridge.global("addEventListener"), [
        @bridge.value("message"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_event, "source"),
                    @bridge.global("parent"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_event, "data"), "protocol"),
                      v_protocol,
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_event, "data"), "type"),
                    @bridge.value("pick-element"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_event, "data"), "type"),
                      @bridge.value("cancel-pick"),
                    ),
                  )
                },
              ),
            ) {
            ({
              v_picking = @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_event, "data"), "type"),
                  @bridge.value("pick-element"),
                ),
              )
              v_picking
            })
            |> ignore
            @bridge.invoke(v_clear_highlight, []) |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_event, "data"), "type"),
                  @bridge.value("ready-request"),
                ),
              ),
            ) {
            @bridge.invoke(v_send, [
              @bridge.value("ready"),
              @bridge.object([
                (
                  "title",
                  @bridge.alternative(
                    @bridge.get(@bridge.global("document"), "title"),
                    () => @bridge.value(""),
                  ),
                ),
              ]),
            ])
            |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_event, "data"), "type"),
                  @bridge.value("host-command"),
                ),
              ),
            ) {
            @bridge.call(
              @bridge.invoke(v_execute_host_command, [
                @bridge.get(@bridge.get(v_event, "data"), "command"),
              ]),
              "catch",
              [
                @bridge.value((v_error : @bridge.V) => {
                  @bridge.invoke(v_send, [
                    @bridge.value("host-result"),
                    @bridge.object([
                      ("ok", @bridge.value(false)),
                      (
                        "error",
                        @bridge.invoke(@bridge.global("String"), [
                          @bridge.alternative(@bridge.get(v_error, "message"), () =>
                            v_error),
                        ]),
                      ),
                    ]),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ],
            )
            |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_event, "data"), "type"),
                  @bridge.value("snapshot-request"),
                ),
              ),
            ) {
            return @bridge.missing
          }
          let v_resources : @bridge.V = @bridge.call(
            @bridge.call(
              @bridge.call(@bridge.global("performance"), "getEntriesByType", [
                @bridge.value("resource"),
              ]),
              "map",
              [
                @bridge.value((v_entry : @bridge.V) => {
                  match
                    @bridge.attempt(() => {
                      return Some(
                        @bridge.get(
                          @bridge.construct(@bridge.global("URL"), [
                            @bridge.get(v_entry, "name"),
                          ]),
                          "pathname",
                        ),
                      )
                    }) {
                    Ok(Some(result)) => return result
                    Ok(None) => ()
                    Err(_) => return @bridge.value("[unparseable resource]")
                  }
                  @bridge.missing
                }),
              ],
            ),
            "slice",
            [@bridge.value(0), @bridge.value(100)],
          )
          let v_landmarks : @bridge.V = @bridge.call(
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(@bridge.global("document"), "querySelectorAll", [
                @bridge.value("main,nav,header,footer,aside,[role]"),
              ]),
            ]),
            "map",
            [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.alternative(
                  @bridge.call(v_node, "getAttribute", [@bridge.value("role")]),
                  () => {
                    @bridge.call(
                      @bridge.get(v_node, "tagName"),
                      "toLowerCase",
                      [],
                    )
                  },
                )
              }),
            ],
          )
          let v_headings : @bridge.V = @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(@bridge.global("document"), "querySelectorAll", [
                    @bridge.value("h1,h2,h3,h4,h5,h6"),
                  ]),
                ]),
                "map",
                [
                  @bridge.value((v_node : @bridge.V) => {
                    @bridge.value(
                      "" +
                      @bridge.text(
                        @bridge.call(
                          @bridge.get(v_node, "tagName"),
                          "toLowerCase",
                          [],
                        ),
                      ) +
                      ": " +
                      @bridge.text(
                        @bridge.call(
                          @bridge.invoke(@bridge.global("String"), [
                            @bridge.alternative(
                              @bridge.get(v_node, "textContent"),
                              () => @bridge.value(""),
                            ),
                          ]),
                          "trim",
                          [],
                        ),
                      ) +
                      "",
                    )
                  }),
                ],
              ),
              "filter",
              [@bridge.global("Boolean")],
            ),
            "slice",
            [@bridge.value(0), @bridge.value(50)],
          )
          let v_unnamed_controls : @bridge.V = @bridge.get(
            @bridge.call(
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(@bridge.global("document"), "querySelectorAll", [
                  @bridge.value("button,input,select,textarea,a[href]"),
                ]),
              ]),
              "filter",
              [
                @bridge.value((v_node : @bridge.V) => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.invoke(@bridge.global("String"), [
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.call(v_node, "getAttribute", [
                                  @bridge.value("aria-label"),
                                ]),
                                () => @bridge.get(v_node, "textContent"),
                              ),
                              () => {
                                @bridge.call(v_node, "getAttribute", [
                                  @bridge.value("title"),
                                ])
                              },
                            ),
                            () => @bridge.value(""),
                          ),
                        ]),
                        "trim",
                        [],
                      ),
                    ),
                  )
                }),
              ],
            ),
            "length",
          )
          @bridge.invoke(v_send, [
            @bridge.value("snapshot"),
            @bridge.object([
              ("resources", v_resources),
              (
                "accessibility",
                @bridge.value(
                  "title: " +
                  @bridge.text(
                    @bridge.alternative(
                      @bridge.get(@bridge.global("document"), "title"),
                      () => @bridge.value("(none)"),
                    ),
                  ) +
                  "\nlandmarks: " +
                  @bridge.text(
                    @bridge.alternative(
                      @bridge.call(v_landmarks, "join", [@bridge.value(", ")]),
                      () => @bridge.value("(none)"),
                    ),
                  ) +
                  "\nheadings:\n" +
                  @bridge.text(
                    @bridge.alternative(
                      @bridge.call(v_headings, "join", [@bridge.value("\n")]),
                      () => @bridge.value("(none)"),
                    ),
                  ) +
                  "\nunnamed controls: " +
                  @bridge.text(v_unnamed_controls) +
                  "",
                ),
              ),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.invoke(v_send, [
        @bridge.value("ready"),
        @bridge.object([
          (
            "title",
            @bridge.alternative(
              @bridge.get(@bridge.global("document"), "title"),
              () => @bridge.value(""),
            ),
          ),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
    [],
  )
  |> ignore
  @bridge.object([])
}
