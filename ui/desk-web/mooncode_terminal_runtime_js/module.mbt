///|
/// ui/rabbita-desk/mooncode-terminal-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_books : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_report : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_active : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_disable : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sync_controls : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_session_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_add_session : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_poll : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_book : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_moon_code_terminal : Ref[@bridge.V] = Ref(@bridge.missing)
  v_request.val = @bridge.value((
    v_workspace_id : @bridge.V,
    arg_1 : @bridge.V,
    v_payload : @bridge.V,
    v_after : @bridge.V,
  ) => {
    let v_id : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
    @bridge.promise(() => {
      let v_url : @bridge.V = @bridge.value(
        "/api/workspaces/" +
        @bridge.text(
          @bridge.checked_invoke(
            @bridge.environment(bindings, "encodeURIComponent"),
            [v_workspace_id],
          ),
        ) +
        "/terminals" +
        @bridge.text(
          if @bridge.truth(v_id) {
            @bridge.value(
              "/" +
              @bridge.text(
                @bridge.checked_invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_id],
                ),
              ) +
              "",
            )
          } else {
            @bridge.value("")
          },
        ) +
        "" +
        @bridge.text(
          if @bridge.truth(
              @bridge.value(@bridge.loose_equal(v_after, @bridge.null_value)),
            ) {
            @bridge.value("")
          } else {
            @bridge.value("?after=" + @bridge.text(v_after) + "")
          },
        ) +
        "",
      )
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
          v_url,
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_payload, @bridge.missing)),
            ) {
            @bridge.object([])
          } else {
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
          },
        ]),
      )
      let v_data : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        let v_error : Ref[@bridge.V] = Ref(@bridge.missing)
        v_error.val = @bridge.checked_construct(
          @bridge.environment(bindings, "Error"),
          [
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_data, "error"), () => {
                @bridge.get(v_data, "message")
              }),
              () => {
                @bridge.value(
                  "Terminal request failed (" +
                  @bridge.text(@bridge.get(v_response, "status")) +
                  ")",
                )
              },
            ),
          ],
        )
        @bridge.put(v_error.val, "status", @bridge.get(v_response, "status"))
        |> ignore
        return @bridge.invalid(v_error.val)
      }
      return v_data
    })
  })
  v_element.val = @bridge.value((
    v_tag : @bridge.V,
    v_class_name : @bridge.V,
    v_text : @bridge.V,
  ) => {
    let v_node : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [v_tag],
    )
    @bridge.put(v_node, "className", v_class_name) |> ignore
    if @bridge.truth(v_text) {
      @bridge.put(v_node, "textContent", v_text) |> ignore
    }
    return v_node
  })
  v_button.val = @bridge.value((v_label : @bridge.V, v_action : @bridge.V) => {
    let v_node : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("mooncode-terminal-button"),
      v_label,
    ])
    @bridge.put(v_node, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_node, "title", v_label) |> ignore
    @bridge.call(v_node, "setAttribute", [@bridge.value("aria-label"), v_label])
    |> ignore
    @bridge.call(v_node, "addEventListener", [@bridge.value("click"), v_action])
    |> ignore
    return v_node
  })
  v_report.val = @bridge.value((v_book : @bridge.V, v_error : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "setUiText"), [
      @bridge.get(v_book, "status"),
      if @bridge.truth(
          @bridge.call(
            @bridge.get(@bridge.environment(bindings, "Error"), "prototype"),
            "isPrototypeOf",
            [v_error],
          ),
        ) {
        @bridge.get(v_error, "message")
      } else {
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_error])
      },
    ])
    |> ignore
    @bridge.put(
      v_book,
      "failed",
      @bridge.call(
        @bridge.get(@bridge.environment(bindings, "Error"), "prototype"),
        "isPrototypeOf",
        [v_error],
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_active.val = @bridge.value((v_book : @bridge.V) => {
    return @bridge.call(@bridge.get(v_book, "sessions"), "get", [
      @bridge.get(v_book, "selected"),
    ])
  })
  v_disable.val = @bridge.value((v_control : @bridge.V, v_value : @bridge.V) => {
    if @bridge.truth(
        @bridge.and_then(v_control, () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_control, "disabled"),
              @bridge.invoke(@bridge.environment(bindings, "Boolean"), [v_value]),
            ),
          )
        }),
      ) {
      @bridge.put(
        v_control,
        "disabled",
        @bridge.invoke(@bridge.environment(bindings, "Boolean"), [v_value]),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_sync_controls.val = @bridge.value((v_book : @bridge.V) => {
    let v_session : @bridge.V = @bridge.invoke(v_active.val, [v_book])
    for
      item_1793 in @bridge.entries(
        @bridge.alternative(@bridge.get(v_book, "sessionControls"), () => {
          @bridge.list([])
        }),
      ) {
      let v_control : @bridge.V = item_1793
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.get(v_book, "interrupt"),
                  @bridge.get(v_book, "send"),
                  @bridge.get(v_book, "previous"),
                  @bridge.get(v_book, "next"),
                ]),
                "includes",
                [v_control],
              ),
            ),
          ),
        ) {
        @bridge.invoke(v_disable.val, [
          v_control,
          @bridge.value(!@bridge.truth(v_session)),
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_disable.val, [
      @bridge.get(v_book, "interrupt"),
      @bridge.alternative(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_session)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_session, "status"),
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ),
          )
        }),
        () => @bridge.get(v_session, "ended"),
      ),
    ])
    |> ignore
    @bridge.invoke(v_disable.val, [
      @bridge.get(v_book, "send"),
      @bridge.value(
        !@bridge.truth(
          @bridge.method_if(
            @bridge.method_if(@bridge.get(v_session, "term"), "getSelection", []),
            "trim",
            [],
          ),
        ),
      ),
    ])
    |> ignore
    for
      item_2088 in @bridge.entries(
        @bridge.list([
          @bridge.get(v_book, "previous"),
          @bridge.get(v_book, "next"),
        ]),
      ) {
      let v_control : @bridge.V = item_2088
      @bridge.invoke(v_disable.val, [
        v_control,
        @bridge.alternative(@bridge.value(!@bridge.truth(v_session)), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.get(v_book, "search"), "value"),
                "trim",
                [],
              ),
            ),
          )
        }),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_session_status.val = @bridge.value((v_session : @bridge.V) => {
    return if @bridge.truth(v_session) {
      @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_session, "title")) +
        " · " +
        @bridge.text(
          @bridge.alternative(@bridge.get(v_session, "directory"), () => {
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Book root"),
            ])
          }),
        ) +
        " · " +
        @bridge.text(
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_session, "status"),
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ),
                ),
              ) {
              @bridge.value("Running")
            } else {
              @bridge.value(
                "Exited (" +
                @bridge.text(@bridge.get(v_session, "status")) +
                ")",
              )
            },
          ]),
        ) +
        "",
      )
    } else {
      @bridge.value("")
    }
  })
  v_fit.val = @bridge.value((v_book : @bridge.V, v_session : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_session)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_session, "host"), "isConnected"),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.call(
                    @bridge.get(v_session, "host"),
                    "getBoundingClientRect",
                    [],
                  ),
                  "width",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    match
      @bridge.attempt(() => {
        @bridge.call(@bridge.get(v_session, "fit"), "fit", []) |> ignore
        let v_size : @bridge.V = @bridge.value(
          "" +
          @bridge.text(@bridge.get(@bridge.get(v_session, "term"), "cols")) +
          ":" +
          @bridge.text(@bridge.get(@bridge.get(v_session, "term"), "rows")) +
          "",
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_session, "size"), v_size),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_session, "status"),
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ),
                )
              },
            ),
          ) {
          @bridge.put(v_session, "size", v_size) |> ignore
          @bridge.call(
            @bridge.invoke(v_request.val, [
              @bridge.get(v_book, "id"),
              @bridge.get(v_session, "id"),
              @bridge.object([
                ("action", @bridge.value("resize")),
                ("columns", @bridge.get(@bridge.get(v_session, "term"), "cols")),
                ("rows", @bridge.get(@bridge.get(v_session, "term"), "rows")),
              ]),
            ]),
            "catch",
            [
              @bridge.value((v_error : @bridge.V) => {
                @bridge.invoke(v_report.val, [v_book, v_error])
              }),
            ],
          )
          |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        @bridge.invoke(v_report.val, [v_book, v_error]) |> ignore
      }
    }
    @bridge.missing
  })
  v_select.val = @bridge.value((
    v_book : @bridge.V,
    v_id : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_focus_terminal : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(true)
    })
    let v_session : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.put(v_book, "selected", v_id) |> ignore
    @bridge.call(@bridge.environment(bindings, "sessionStorage"), "setItem", [
      @bridge.value(
        "moondesk.terminal." + @bridge.text(@bridge.get(v_book, "id")) + "",
      ),
      v_id,
    ])
    |> ignore
    for
      item_3036 in @bridge.entries(
        @bridge.call(@bridge.get(v_book, "sessions"), "values", []),
      ) {
      let v_session : @bridge.V = item_3036
      let v_selected : @bridge.V = @bridge.value(
        @bridge.equal(@bridge.get(v_session, "id"), v_id),
      )
      @bridge.put(
        @bridge.get(v_session, "host"),
        "hidden",
        @bridge.value(!@bridge.truth(v_selected)),
      )
      |> ignore
      @bridge.call(@bridge.get(v_session, "tab"), "setAttribute", [
        @bridge.value("aria-selected"),
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_selected]),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_session, "tab"),
        "tabIndex",
        if @bridge.truth(v_selected) {
          @bridge.value(0)
        } else {
          @bridge.value(-@bridge.number(@bridge.value(1)))
        },
      )
      |> ignore
    }
    v_session.val = @bridge.invoke(v_active.val, [v_book])
    @bridge.put(
      @bridge.get(v_book, "empty"),
      "hidden",
      @bridge.value(
        @bridge.compare(
          @bridge.get(@bridge.get(v_book, "sessions"), "size"),
          @bridge.value(0),
          ">",
        ),
      ),
    )
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "setUiText"), [
      @bridge.get(v_book, "status"),
      @bridge.invoke(v_session_status.val, [v_session.val]),
    ])
    |> ignore
    @bridge.put(v_book, "failed", @bridge.value(false)) |> ignore
    @bridge.invoke(v_sync_controls.val, [v_book]) |> ignore
    @bridge.call(@bridge.get(v_book, "actionsSummary"), "setAttribute", [
      @bridge.value("aria-disabled"),
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.value(!@bridge.truth(v_session.val)),
      ]),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_book, "actionsSummary"),
      "tabIndex",
      if @bridge.truth(v_session.val) {
        @bridge.value(0)
      } else {
        @bridge.value(-@bridge.number(@bridge.value(1)))
      },
    )
    |> ignore
    @bridge.put(@bridge.get(v_book, "actions"), "open", @bridge.value(false))
    |> ignore
    @bridge.invoke(@bridge.environment(bindings, "requestAnimationFrame"), [
      @bridge.value(() => {
        @bridge.invoke(v_fit.val, [v_book, v_session.val]) |> ignore
        if @bridge.truth(v_focus_terminal) {
          @bridge.method_if(@bridge.get(v_session.val, "term"), "focus", [])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_add_session.val = @bridge.value((v_book : @bridge.V, v_info : @bridge.V) => {
    if @bridge.truth(
        @bridge.call(@bridge.get(v_book, "sessions"), "has", [
          @bridge.get(v_info, "id"),
        ]),
      ) {
      return @bridge.call(@bridge.get(v_book, "sessions"), "get", [
        @bridge.get(v_info, "id"),
      ])
    }
    let v_term : @bridge.V = @bridge.construct(
      @bridge.get(bindings, "Terminal"),
      [
        @bridge.object([
          ("cursorBlink", @bridge.value(true)),
          ("scrollback", @bridge.value(10000)),
          ("fontSize", @bridge.value(13)),
          (
            "fontFamily",
            @bridge.value(
              "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            ),
          ),
          (
            "theme",
            @bridge.object([
              ("background", @bridge.value("#131822")),
              ("foreground", @bridge.value("#e3e8f0")),
              ("cursor", @bridge.value("#c8dbff")),
              ("selectionBackground", @bridge.value("#425576")),
            ]),
          ),
          ("allowProposedApi", @bridge.value(false)),
          ("screenReaderMode", @bridge.value(true)),
        ]),
      ],
    )
    let v_host : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-terminal-screen"),
    ])
    @bridge.call(v_host, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("tabpanel"),
    ])
    |> ignore
    @bridge.call(v_host, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.get(v_info, "title"),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_host, "dataset"),
      "terminalId",
      @bridge.get(v_info, "id"),
    )
    |> ignore
    @bridge.put(
      v_host,
      "id",
      @bridge.value(
        "terminal-screen-" +
        @bridge.text(
          @bridge.invoke(@bridge.environment(bindings, "encodeURIComponent"), [
            @bridge.get(v_book, "id"),
          ]),
        ) +
        "-" +
        @bridge.text(@bridge.get(v_info, "id")) +
        "",
      ),
    )
    |> ignore
    let v_tab : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.get(v_info, "title"),
      @bridge.value(() => {
        @bridge.invoke(v_select.val, [v_book, @bridge.get(v_info, "id")])
      }),
    ])
    @bridge.call(v_tab, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("tab"),
    ])
    |> ignore
    @bridge.put(
      v_tab,
      "id",
      @bridge.value(
        "terminal-tab-" +
        @bridge.text(
          @bridge.invoke(@bridge.environment(bindings, "encodeURIComponent"), [
            @bridge.get(v_book, "id"),
          ]),
        ) +
        "-" +
        @bridge.text(@bridge.get(v_info, "id")) +
        "",
      ),
    )
    |> ignore
    @bridge.call(v_tab, "setAttribute", [
      @bridge.value("aria-controls"),
      @bridge.get(v_host, "id"),
    ])
    |> ignore
    @bridge.call(v_host, "setAttribute", [
      @bridge.value("aria-labelledby"),
      @bridge.get(v_tab, "id"),
    ])
    |> ignore
    let v_fit_addon : @bridge.V = @bridge.construct(
      @bridge.get(bindings, "FitAddon"),
      [],
    )
    let v_search : @bridge.V = @bridge.construct(
      @bridge.get(bindings, "SearchAddon"),
      [],
    )
    @bridge.call(v_term, "loadAddon", [v_fit_addon]) |> ignore
    @bridge.call(v_term, "loadAddon", [v_search]) |> ignore
    @bridge.call(@bridge.get(v_book, "screens"), "append", [v_host]) |> ignore
    @bridge.call(@bridge.get(v_book, "tabs"), "append", [v_tab]) |> ignore
    @bridge.call(v_term, "open", [v_host]) |> ignore
    let v_terminal_input : @bridge.V = @bridge.call(v_host, "querySelector", [
      @bridge.value("textarea"),
    ])
    if @bridge.truth(v_terminal_input) {
      @bridge.call(v_terminal_input, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Terminal input"),
        ]),
      ])
      |> ignore
    }
    let v_session : @bridge.V = {
      let object_4988 = @bridge.object([])
      @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
        object_4988, v_info,
      ])
      |> ignore
      @bridge.put(object_4988, "term", v_term) |> ignore
      @bridge.put(object_4988, "host", v_host) |> ignore
      @bridge.put(object_4988, "tab", v_tab) |> ignore
      @bridge.put(object_4988, "fit", v_fit_addon) |> ignore
      @bridge.put(object_4988, "search", v_search) |> ignore
      @bridge.put(object_4988, "offset", @bridge.value("0")) |> ignore
      @bridge.put(object_4988, "size", @bridge.value("")) |> ignore
      @bridge.put(
        object_4988,
        "queue",
        @bridge.call(@bridge.environment(bindings, "Promise"), "resolve", []),
      )
      |> ignore
      @bridge.put(object_4988, "polling", @bridge.value(false)) |> ignore
      object_4988
    }
    @bridge.call(@bridge.get(v_book, "sessions"), "set", [
      @bridge.get(v_info, "id"),
      v_session,
    ])
    |> ignore
    @bridge.call(v_term, "onSelectionChange", [
      @bridge.value(() => @bridge.invoke(v_sync_controls.val, [v_book])),
    ])
    |> ignore
    @bridge.call(v_term, "onData", [
      @bridge.value((v_data : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_session, "status"),
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(
          v_session,
          "queue",
          @bridge.call(
            @bridge.call(@bridge.get(v_session, "queue"), "then", [
              @bridge.value(() => {
                @bridge.invoke(v_request.val, [
                  @bridge.get(v_book, "id"),
                  @bridge.get(v_info, "id"),
                  @bridge.object([
                    ("action", @bridge.value("input")),
                    ("data", v_data),
                  ]),
                ])
              }),
            ]),
            "catch",
            [
              @bridge.value((v_error : @bridge.V) => {
                @bridge.invoke(v_report.val, [v_book, v_error])
              }),
            ],
          ),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_term, "attachCustomKeyEventHandler", [
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.alternative(@bridge.get(v_event, "metaKey"), () => {
                  @bridge.get(v_event, "ctrlKey")
                }),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.call(@bridge.get(v_event, "key"), "toLowerCase", []),
                      @bridge.value("f"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "type"),
                    @bridge.value("keydown"),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(@bridge.get(v_book, "search"), "focus", []) |> ignore
          return @bridge.value(false)
        }
        return @bridge.value(true)
      }),
    ])
    |> ignore
    return v_session
  })
  v_poll.val = @bridge.value((v_book : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_book, "shell"), "isConnected"),
              ),
            ),
            () => {
              @bridge.get(@bridge.environment(bindings, "document"), "hidden")
            },
          ),
        ) {
        return @bridge.missing
      }
      for
        item_5747 in @bridge.entries(
          @bridge.checked_call(@bridge.get(v_book, "sessions"), "values", []),
        ) {
        let v_session : @bridge.V = item_5747
        if @bridge.truth(
            @bridge.alternative(@bridge.get(v_session, "polling"), () => {
              @bridge.get(v_session, "ended")
            }),
          ) {
          continue
        }
        @bridge.put(v_session, "polling", @bridge.value(true)) |> ignore
        defer {
          @bridge.put(v_session, "polling", @bridge.value(false)) |> ignore
          @bridge.checked_invoke(v_sync_controls.val, [v_book]) |> ignore
        }
        match
          @bridge.attempt_async(() => {
            let v_data : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_request.val, [
                @bridge.get(v_book, "id"),
                @bridge.get(v_session, "id"),
                @bridge.missing,
                @bridge.get(v_session, "offset"),
              ]),
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "BigInt"),
                      [@bridge.get(v_data, "start")],
                    ),
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "BigInt"),
                      [@bridge.get(v_session, "offset")],
                    ),
                    ">",
                  ),
                ),
              ) {
              @bridge.checked_call(@bridge.get(v_session, "term"), "write", [
                @bridge.value(
                  "\r\n[Older terminal output is no longer retained]\r\n",
                ),
              ])
              |> ignore
            }
            if @bridge.truth(@bridge.get(v_data, "output")) {
              let v_bytes : @bridge.V = @bridge.checked_call(
                @bridge.environment(bindings, "Uint8Array"),
                "from",
                [
                  @bridge.checked_invoke(
                    @bridge.environment(bindings, "atob"),
                    [@bridge.get(v_data, "output")],
                  ),
                  @bridge.value((v_character : @bridge.V) => {
                    @bridge.call(v_character, "charCodeAt", [@bridge.value(0)])
                  }),
                ],
              )
              @bridge.resolve(
                @bridge.checked_construct(
                  @bridge.environment(bindings, "Promise"),
                  [
                    @bridge.value((v_resolve : @bridge.V) => {
                      @bridge.call(@bridge.get(v_session, "term"), "write", [
                        v_bytes, v_resolve,
                      ])
                    }),
                  ],
                ),
              )
              |> ignore
            }
            @bridge.put(
              v_session,
              "offset",
              @bridge.checked_invoke(@bridge.environment(bindings, "String"), [
                @bridge.get(v_data, "next"),
              ]),
            )
            |> ignore
            @bridge.put(v_session, "status", @bridge.get(v_data, "status"))
            |> ignore
            if @bridge.truth(
                @bridge.and_then(@bridge.get(v_book, "failed"), () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_book, "selected"),
                      @bridge.get(v_session, "id"),
                    ),
                  )
                }),
              ) {
              @bridge.checked_invoke(@bridge.get(bindings, "setUiText"), [
                @bridge.get(v_book, "status"),
                @bridge.checked_invoke(v_session_status.val, [v_session]),
              ])
              |> ignore
              @bridge.put(v_book, "failed", @bridge.value(false)) |> ignore
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_data, "status"),
                      @bridge.value(-@bridge.number(@bridge.value(1))),
                    ),
                  ),
                  () => {
                    @bridge.value(!@bridge.truth(@bridge.get(v_data, "output")))
                  },
                ),
              ) {
              @bridge.put(v_session, "ended", @bridge.value(true)) |> ignore
              @bridge.checked_call(@bridge.get(v_session, "term"), "write", [
                @bridge.value(
                  "\r\n[Shell exited with code " +
                  @bridge.text(@bridge.get(v_data, "status")) +
                  "]\r\n",
                ),
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_book, "selected"),
                      @bridge.get(v_session, "id"),
                    ),
                  ),
                ) {
                @bridge.checked_invoke(v_report.val, [
                  v_book,
                  @bridge.value(
                    "Shell exited (" +
                    @bridge.text(@bridge.get(v_data, "status")) +
                    "). Open a new terminal to continue.",
                  ),
                ])
                |> ignore
              }
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_error, "status"),
                    @bridge.value(404),
                  ),
                ),
              ) {
              @bridge.put(v_session, "ended", @bridge.value(true)) |> ignore
              @bridge.put(v_session, "status", @bridge.value(0)) |> ignore
              @bridge.checked_call(@bridge.get(v_session, "term"), "write", [
                @bridge.value(
                  "\r\n[This terminal session has ended. Open a new terminal to continue.]\r\n",
                ),
              ])
              |> ignore
            }
            @bridge.checked_invoke(v_report.val, [v_book, v_error]) |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_refresh.val = @bridge.value((v_book : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(@bridge.get(v_book, "loading")) {
        return @bridge.missing
      }
      @bridge.put(v_book, "loading", @bridge.value(true)) |> ignore
      @bridge.put(@bridge.get(v_book, "empty"), "hidden", @bridge.value(true))
      |> ignore
      if @bridge.truth(@bridge.get(v_book, "refresh")) {
        @bridge.put(
          @bridge.get(v_book, "refresh"),
          "disabled",
          @bridge.value(true),
        )
        |> ignore
      }
      @bridge.checked_invoke(v_report.val, [
        v_book,
        @bridge.value("Loading terminals…"),
      ])
      |> ignore
      {
        defer {
          @bridge.put(v_book, "loading", @bridge.value(false)) |> ignore
          if @bridge.truth(@bridge.get(v_book, "refresh")) {
            @bridge.put(
              @bridge.get(v_book, "refresh"),
              "disabled",
              @bridge.value(false),
            )
            |> ignore
          }
        }
        match
          @bridge.attempt_async(() => {
            let v_data : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_request.val, [@bridge.get(v_book, "id")]),
            )
            for item_7353 in @bridge.entries(@bridge.get(v_data, "sessions")) {
              let v_info : @bridge.V = item_7353
              @bridge.checked_invoke(v_add_session.val, [v_book, v_info])
              |> ignore
            }
            let v_preferred : @bridge.V = @bridge.checked_call(
              @bridge.environment(bindings, "sessionStorage"),
              "getItem",
              [
                @bridge.value(
                  "moondesk.terminal." +
                  @bridge.text(@bridge.get(v_book, "id")) +
                  "",
                ),
              ],
            )
            @bridge.checked_invoke(v_select.val, [
              v_book,
              if @bridge.truth(
                  @bridge.checked_call(@bridge.get(v_book, "sessions"), "has", [
                    v_preferred,
                  ]),
                ) {
                v_preferred
              } else {
                @bridge.alternative(
                  @bridge.get(
                    @bridge.checked_call(
                      @bridge.checked_call(
                        @bridge.get(v_book, "sessions"),
                        "keys",
                        [],
                      ),
                      "next",
                      [],
                    ),
                    "value",
                  ),
                  () => @bridge.value(""),
                )
              },
            ])
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_poll.val, [v_book]))
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(
              @bridge.get(v_book, "empty"),
              "hidden",
              @bridge.value(true),
            )
            |> ignore
            @bridge.checked_invoke(v_report.val, [v_book, v_error]) |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_create_book.val = @bridge.value((v_workspace_id : @bridge.V) => {
    let v_search : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_book : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_new_terminal : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_find : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_previous : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_next : Ref[@bridge.V] = Ref(@bridge.missing)
    v_find.val = @bridge.value((arg_0 : @bridge.V) => {
      let v_previous : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.value(false)
      })
      let v_session : @bridge.V = @bridge.invoke(v_active.val, [v_book.val])
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_session)), () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_search.val, "value")))
          }),
        ) {
        return @bridge.missing
      }
      let v_found : @bridge.V = if @bridge.truth(v_previous) {
        @bridge.call(@bridge.get(v_session, "search"), "findPrevious", [
          @bridge.get(v_search.val, "value"),
        ])
      } else {
        @bridge.call(@bridge.get(v_session, "search"), "findNext", [
          @bridge.get(v_search.val, "value"),
        ])
      }
      @bridge.invoke(v_report.val, [
        v_book.val,
        if @bridge.truth(v_found) {
          @bridge.value(
            "Found “" +
            @bridge.text(@bridge.get(v_search.val, "value")) +
            "”",
          )
        } else {
          @bridge.value(
            "No match for “" +
            @bridge.text(@bridge.get(v_search.val, "value")) +
            "”",
          )
        },
      ])
      |> ignore
      @bridge.missing
    })
    let v_shell : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value("mooncode-interactive-terminal"),
    ])
    @bridge.put(
      @bridge.get(v_shell, "dataset"),
      "testid",
      @bridge.value("mooncode-interactive-terminal"),
    )
    |> ignore
    @bridge.call(v_shell, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Interactive terminals"),
    ])
    |> ignore
    let v_tabs : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-terminal-tabs"),
    ])
    @bridge.call(v_tabs, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("tablist"),
    ])
    |> ignore
    @bridge.call(v_tabs, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Terminals in this Book"),
    ])
    |> ignore
    let v_toolbar : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-terminal-toolbar"),
    ])
    let v_screens : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-terminal-screens"),
    ])
    let v_status : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("p"),
      @bridge.value("mooncode-terminal-status"),
      @bridge.value("Loading terminals…"),
    ])
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_empty : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-terminal-empty"),
      @bridge.value("Open a terminal to run commands in this book."),
    ])
    v_search.val = @bridge.invoke(v_element.val, [
      @bridge.value("input"),
      @bridge.value("mooncode-terminal-search"),
    ])
    @bridge.put(v_search.val, "type", @bridge.value("search")) |> ignore
    @bridge.put(v_search.val, "placeholder", @bridge.value("Find in terminal"))
    |> ignore
    @bridge.call(v_search.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Find in terminal output"),
    ])
    |> ignore
    @bridge.put(
      v_search.val,
      "title",
      @bridge.value("Find in terminal output (⌘/Ctrl+F)"),
    )
    |> ignore
    let v_directory : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("input"),
      @bridge.value("mooncode-terminal-directory"),
    ])
    @bridge.put(v_directory, "placeholder", @bridge.value("Book root"))
    |> ignore
    @bridge.call(v_directory, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Folder for new terminal, relative to this Book"),
    ])
    |> ignore
    @bridge.put(
      v_directory,
      "title",
      @bridge.value("Folder for new terminal, relative to this book"),
    )
    |> ignore
    let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("details"),
      @bridge.value("mooncode-terminal-actions"),
    ])
    let v_actions_summary : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("summary"),
      @bridge.value("mooncode-terminal-button"),
    ])
    @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
      v_actions_summary,
      @bridge.value("more"),
      @bridge.value("Terminal actions"),
    ])
    |> ignore
    @bridge.call(v_actions, "append", [v_actions_summary]) |> ignore
    @bridge.call(v_actions_summary, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.invoke(v_active.val, [v_book.val])),
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_actions, "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "key"),
                @bridge.value("Escape"),
              ),
            ),
          ) {
          @bridge.put(v_actions, "open", @bridge.value(false)) |> ignore
          @bridge.call(v_actions_summary, "focus", []) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    v_book.val = @bridge.object([
      ("id", v_workspace_id),
      ("shell", v_shell),
      ("tabs", v_tabs),
      ("screens", v_screens),
      ("status", v_status),
      ("empty", v_empty),
      ("search", v_search.val),
      ("sessions", @bridge.construct(@bridge.environment(bindings, "Map"), [])),
      ("selected", @bridge.value("")),
    ])
    v_new_terminal.val = @bridge.invoke(v_button.val, [
      @bridge.value("New terminal"),
      @bridge.value(() => {
        @bridge.promise(() => {
          @bridge.put(v_new_terminal.val, "disabled", @bridge.value(true))
          |> ignore
          @bridge.checked_invoke(v_report.val, [
            v_book.val,
            @bridge.value("Starting shell…"),
          ])
          |> ignore
          {
            defer @bridge.put(
                v_new_terminal.val,
                "disabled",
                @bridge.value(false),
              )
              |> ignore
            match
              @bridge.attempt_async(() => {
                let v_info : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_request.val, [
                    @bridge.get(v_book.val, "id"),
                    @bridge.value(""),
                    @bridge.object([
                      (
                        "directory",
                        @bridge.checked_call(
                          @bridge.get(v_directory, "value"),
                          "trim",
                          [],
                        ),
                      ),
                      ("columns", @bridge.value(100)),
                      ("rows", @bridge.value(30)),
                    ]),
                  ]),
                )
                @bridge.checked_invoke(v_add_session.val, [v_book.val, v_info])
                |> ignore
                @bridge.checked_invoke(v_select.val, [
                  v_book.val,
                  @bridge.get(v_info, "id"),
                ])
                |> ignore
                @bridge.checked_invoke(v_poll.val, [v_book.val]) |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_invoke(v_report.val, [v_book.val, v_error])
                |> ignore
              }
            }
          }
          @bridge.missing
        })
      }),
    ])
    @bridge.put(
      v_new_terminal.val,
      "innerHTML",
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
            @bridge.value("terminal"),
          ]),
        ) +
        "<span>New</span>",
      ),
    )
    |> ignore
    let v_interrupt : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("Interrupt"),
      @bridge.value(() => {
        let v_session : @bridge.V = @bridge.invoke(v_active.val, [v_book.val])
        if @bridge.truth(v_session) {
          @bridge.call(
            @bridge.invoke(v_request.val, [
              @bridge.get(v_book.val, "id"),
              @bridge.get(v_session, "id"),
              @bridge.object([("action", @bridge.value("interrupt"))]),
            ]),
            "catch",
            [
              @bridge.value((v_error : @bridge.V) => {
                @bridge.invoke(v_report.val, [v_book.val, v_error])
              }),
            ],
          )
          |> ignore
        }
        @bridge.missing
      }),
    ])
    @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
      v_interrupt,
      @bridge.value("stop"),
      @bridge.value("Interrupt command (Ctrl+C)"),
    ])
    |> ignore
    let v_rename : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("Rename"),
      @bridge.value(() => {
        let v_session : @bridge.V = @bridge.invoke(v_active.val, [v_book.val])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_session))) {
          return @bridge.missing
        }
        @bridge.put(v_actions, "open", @bridge.value(false)) |> ignore
        let v_input : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("input"),
          @bridge.value("mooncode-terminal-rename"),
        ])
        @bridge.put(v_input, "value", @bridge.get(v_session, "title")) |> ignore
        @bridge.call(v_input, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("Terminal name"),
        ])
        |> ignore
        @bridge.call(@bridge.get(v_session, "tab"), "replaceWith", [v_input])
        |> ignore
        @bridge.call(v_input, "focus", []) |> ignore
        @bridge.call(v_input, "select", []) |> ignore
        let mut v_finished : @bridge.V = @bridge.value(false)
        let v_finish : @bridge.V = @bridge.value((v_save : @bridge.V) => {
          @bridge.promise(() => {
            if @bridge.truth(v_finished) {
              return @bridge.missing
            }
            ({
              v_finished = @bridge.value(true)
              v_finished
            })
            |> ignore
            let v_title : @bridge.V = @bridge.checked_call(
              @bridge.get(v_input, "value"),
              "trim",
              [],
            )
            if @bridge.truth(@bridge.and_then(v_save, () => v_title)) {
              match
                @bridge.attempt_async(() => {
                  @bridge.resolve(
                    @bridge.checked_invoke(v_request.val, [
                      @bridge.get(v_book.val, "id"),
                      @bridge.get(v_session, "id"),
                      @bridge.object([
                        ("action", @bridge.value("rename")),
                        ("title", v_title),
                      ]),
                    ]),
                  )
                  |> ignore
                  @bridge.put(v_session, "title", v_title) |> ignore
                  @bridge.put(
                    @bridge.get(v_session, "tab"),
                    "textContent",
                    v_title,
                  )
                  |> ignore
                  @bridge.put(@bridge.get(v_session, "tab"), "title", v_title)
                  |> ignore
                  @bridge.checked_call(
                    @bridge.get(v_session, "tab"),
                    "setAttribute",
                    [@bridge.value("aria-label"), v_title],
                  )
                  |> ignore
                  @bridge.checked_call(
                    @bridge.get(v_session, "host"),
                    "setAttribute",
                    [@bridge.value("aria-label"), v_title],
                  )
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  @bridge.checked_invoke(v_report.val, [v_book.val, v_error])
                  |> ignore
                }
              }
            }
            @bridge.checked_call(v_input, "replaceWith", [
              @bridge.get(v_session, "tab"),
            ])
            |> ignore
            @bridge.checked_invoke(v_select.val, [
              v_book.val,
              @bridge.get(v_session, "id"),
            ])
            |> ignore
            @bridge.missing
          })
        })
        @bridge.call(v_input, "addEventListener", [
          @bridge.value("keydown"),
          @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("Enter"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_event, "key"),
                        @bridge.value("Escape"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
              @bridge.invoke(v_finish, [
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Enter"),
                  ),
                ),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_input, "addEventListener", [
          @bridge.value("blur"),
          @bridge.value(() => @bridge.invoke(v_finish, [@bridge.value(true)])),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    let v_close : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("Close terminal"),
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_session : @bridge.V = @bridge.checked_invoke(v_active.val, [
            v_book.val,
          ])
          if @bridge.truth(@bridge.value(!@bridge.truth(v_session))) {
            return @bridge.missing
          }
          @bridge.put(v_actions, "open", @bridge.value(false)) |> ignore
          match
            @bridge.attempt_async(() => {
              @bridge.resolve(
                @bridge.checked_invoke(v_request.val, [
                  @bridge.get(v_book.val, "id"),
                  @bridge.get(v_session, "id"),
                  @bridge.object([("action", @bridge.value("close"))]),
                ]),
              )
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_error, "status"),
                      @bridge.value(404),
                    ),
                  ),
                ) {
                @bridge.checked_invoke(v_report.val, [v_book.val, v_error])
                |> ignore
                return @bridge.missing
              }
            }
          }
          @bridge.put(v_session, "ended", @bridge.value(true)) |> ignore
          @bridge.checked_call(@bridge.get(v_session, "term"), "dispose", [])
          |> ignore
          @bridge.checked_call(@bridge.get(v_session, "host"), "remove", [])
          |> ignore
          @bridge.checked_call(@bridge.get(v_session, "tab"), "remove", [])
          |> ignore
          @bridge.checked_call(@bridge.get(v_book.val, "sessions"), "delete", [
            @bridge.get(v_session, "id"),
          ])
          |> ignore
          @bridge.checked_invoke(v_select.val, [
            v_book.val,
            @bridge.alternative(
              @bridge.get(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.get(v_book.val, "sessions"),
                    "keys",
                    [],
                  ),
                  "next",
                  [],
                ),
                "value",
              ),
              () => @bridge.value(""),
            ),
          ])
          |> ignore
          @bridge.missing
        })
      }),
    ])
    @bridge.put(
      v_close,
      "title",
      @bridge.value("End this shell and its foreground command"),
    )
    |> ignore
    let v_send : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("Ask about selection"),
      @bridge.value(() => {
        let v_session : @bridge.V = @bridge.invoke(v_active.val, [v_book.val])
        let v_text : @bridge.V = @bridge.method_if(
          @bridge.get(v_session, "term"),
          "getSelection",
          [],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_text))) {
          @bridge.invoke(v_report.val, [
            v_book.val,
            @bridge.value(
              "Select terminal output to attach it to your conversation.",
            ),
          ])
          |> ignore
          return @bridge.missing
        }
        @bridge.call(@bridge.environment(bindings, "window"), "dispatchEvent", [
          @bridge.construct(@bridge.environment(bindings, "CustomEvent"), [
            @bridge.value("moondesk:add-context"),
            @bridge.object([
              (
                "detail",
                @bridge.object([
                  ("kind", @bridge.value("terminal")),
                  ("label", @bridge.get(v_session, "title")),
                  ("text", v_text),
                  ("path", @bridge.get(v_session, "directory")),
                  ("workspaceId", @bridge.get(v_book.val, "id")),
                  ("action", @bridge.value("ask")),
                ]),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.invoke(v_report.val, [
          v_book.val,
          @bridge.value("Selected output added to the conversation."),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    @bridge.put(v_book.val, "interrupt", v_interrupt) |> ignore
    @bridge.put(v_book.val, "send", v_send) |> ignore
    @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
      v_send,
      @bridge.value("selection"),
      @bridge.value("Ask about selected output"),
    ])
    |> ignore
    @bridge.call(v_search.val, "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_event, "key"), @bridge.value("Enter")),
            ),
          ) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_find.val, [@bridge.get(v_event, "shiftKey")])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "key"),
                @bridge.value("Escape"),
              ),
            ),
          ) {
          @bridge.method_if(
            @bridge.get(@bridge.invoke(v_active.val, [v_book.val]), "term"),
            "focus",
            [],
          )
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_tabs, "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("ArrowLeft"),
                    @bridge.value("ArrowRight"),
                    @bridge.value("Home"),
                    @bridge.value("End"),
                  ]),
                  "includes",
                  [@bridge.get(v_event, "key")],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_event, "preventDefault", []) |> ignore
        let v_ids : @bridge.V = @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              @bridge.call(@bridge.get(v_book.val, "sessions"), "keys", []),
            ]),
          ]),
        )
        let v_index : @bridge.V = @bridge.call(v_ids, "indexOf", [
          @bridge.get(v_book.val, "selected"),
        ])
        @bridge.invoke(v_select.val, [
          v_book.val,
          @bridge.get(
            v_ids,
            @bridge.text(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("Home"),
                    ),
                  ),
                ) {
                @bridge.value(0)
              } else if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("End"),
                    ),
                  ),
                ) {
                @bridge.value(
                  @bridge.number(@bridge.get(v_ids, "length")) -
                  @bridge.number(@bridge.value(1)),
                )
              } else {
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.add(
                        v_index,
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_event, "key"),
                                @bridge.value("ArrowRight"),
                              ),
                            ),
                          ) {
                          @bridge.value(1)
                        } else {
                          @bridge.value(-@bridge.number(@bridge.value(1)))
                        },
                      ),
                      @bridge.get(v_ids, "length"),
                    ),
                  ) %
                  @bridge.number(@bridge.get(v_ids, "length")),
                )
              },
            ),
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.method_if(
          @bridge.get(@bridge.invoke(v_active.val, [v_book.val]), "tab"),
          "focus",
          [],
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    v_previous.val = @bridge.invoke(v_button.val, [
      @bridge.value("Previous match"),
      @bridge.value(() => @bridge.invoke(v_find.val, [@bridge.value(true)])),
    ])
    @bridge.put(v_previous.val, "textContent", @bridge.value("↑")) |> ignore
    v_next.val = @bridge.invoke(v_button.val, [
      @bridge.value("Next match"),
      @bridge.value(() => @bridge.invoke(v_find.val, [])),
    ])
    @bridge.put(v_next.val, "textContent", @bridge.value("↓")) |> ignore
    @bridge.put(v_book.val, "previous", v_previous.val) |> ignore
    @bridge.put(v_book.val, "next", v_next.val) |> ignore
    @bridge.call(v_search.val, "addEventListener", [
      @bridge.value("input"),
      @bridge.value(() => @bridge.invoke(v_sync_controls.val, [v_book.val])),
    ])
    |> ignore
    let v_reload : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("Refresh terminals"),
      @bridge.value(() => @bridge.invoke(v_refresh.val, [v_book.val])),
    ])
    @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
      v_reload,
      @bridge.value("refresh"),
      @bridge.value("Refresh terminals"),
    ])
    |> ignore
    @bridge.put(v_book.val, "refresh", v_reload) |> ignore
    let v_search_controls : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-terminal-search-controls"),
    ])
    @bridge.call(v_search_controls, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("search"),
    ])
    |> ignore
    @bridge.call(v_search_controls, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Search terminal output"),
    ])
    |> ignore
    @bridge.put(
      v_search_controls,
      "innerHTML",
      @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
        @bridge.value("search"),
      ]),
    )
    |> ignore
    @bridge.call(v_search_controls, "append", [
      v_search.val,
      v_previous.val,
      v_next.val,
    ])
    |> ignore
    let v_action_menu : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("mooncode-terminal-action-menu"),
    ])
    @bridge.call(v_action_menu, "append", [v_rename, v_close]) |> ignore
    @bridge.call(v_actions, "append", [v_action_menu]) |> ignore
    @bridge.put(
      v_book.val,
      "sessionControls",
      @bridge.list([
        v_interrupt,
        v_rename,
        v_close,
        v_send,
        v_search.val,
        v_previous.val,
        v_next.val,
      ]),
    )
    |> ignore
    @bridge.put(v_book.val, "actions", v_actions) |> ignore
    @bridge.put(v_book.val, "actionsSummary", v_actions_summary) |> ignore
    for
      item_14597 in @bridge.entries(@bridge.get(v_book.val, "sessionControls")) {
      let v_control : @bridge.V = item_14597
      @bridge.put(v_control, "disabled", @bridge.value(true)) |> ignore
    }
    @bridge.call(v_actions_summary, "setAttribute", [
      @bridge.value("aria-disabled"),
      @bridge.value("true"),
    ])
    |> ignore
    @bridge.put(
      v_actions_summary,
      "tabIndex",
      @bridge.value(-@bridge.number(@bridge.value(1))),
    )
    |> ignore
    @bridge.call(v_toolbar, "append", [
      v_directory,
      v_new_terminal.val,
      v_interrupt,
      v_send,
      v_actions,
      v_reload,
      v_search_controls,
    ])
    |> ignore
    @bridge.call(v_screens, "append", [v_empty]) |> ignore
    @bridge.call(v_shell, "append", [v_tabs, v_toolbar, v_screens, v_status])
    |> ignore
    @bridge.call(
      @bridge.construct(@bridge.environment(bindings, "ResizeObserver"), [
        @bridge.value(() => {
          @bridge.invoke(v_fit.val, [
            v_book.val,
            @bridge.invoke(v_active.val, [v_book.val]),
          ])
        }),
      ]),
      "observe",
      [v_screens],
    )
    |> ignore
    @bridge.call(v_books.val, "set", [v_workspace_id, v_book.val]) |> ignore
    @bridge.invoke(v_refresh.val, [v_book.val]) |> ignore
    return v_book.val
  })
  v_install_moon_code_terminal.val = @bridge.value((v_root : @bridge.V) => {
    let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_panel : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-developer-tool-panel=\"terminal\"]"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_panel))) {
      return @bridge.missing
    }
    v_workspace_id.val = @bridge.alternative(
      @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
      () => @bridge.value(""),
    )
    let v_existing : @bridge.V = @bridge.call(v_panel, "querySelector", [
      @bridge.value(".mooncode-interactive-terminal"),
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_existing, "dataset"), "workspaceId"),
            v_workspace_id.val,
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.method_if(v_existing, "remove", []) |> ignore
    if @bridge.truth(@bridge.value(!@bridge.truth(v_workspace_id.val))) {
      return @bridge.missing
    }
    let mut v_details : @bridge.V = @bridge.call(v_panel, "querySelector", [
      @bridge.value(".mooncode-terminal-agent-evidence"),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_details))) {
      ({
        v_details = @bridge.invoke(v_element.val, [
          @bridge.value("details"),
          @bridge.value("mooncode-terminal-agent-evidence"),
        ])
        v_details
      })
      |> ignore
      let v_summary : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("summary"),
        @bridge.value(""),
        @bridge.value("Agent command history"),
      ])
      let v_previous : @bridge.V = @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.environment(bindings, "Array"), "from", [
            @bridge.get(v_panel, "childNodes"),
          ]),
        ]),
      )
      @bridge.call(
        v_details,
        "append",
        @bridge.spread([
          @bridge.list([v_summary]),
          @bridge.call(@bridge.environment(bindings, "Array"), "from", [
            v_previous,
          ]),
        ]),
      )
      |> ignore
      @bridge.call(v_panel, "append", [v_details]) |> ignore
    }
    let v_book : @bridge.V = @bridge.alternative(
      @bridge.call(v_books.val, "get", [v_workspace_id.val]),
      () => @bridge.invoke(v_create_book.val, [v_workspace_id.val]),
    )
    @bridge.put(
      @bridge.get(@bridge.get(v_book, "shell"), "dataset"),
      "workspaceId",
      v_workspace_id.val,
    )
    |> ignore
    @bridge.call(v_panel, "prepend", [@bridge.get(v_book, "shell")]) |> ignore
    @bridge.invoke(@bridge.environment(bindings, "requestAnimationFrame"), [
      @bridge.value(() => {
        @bridge.invoke(v_fit.val, [
          v_book,
          @bridge.invoke(v_active.val, [v_book]),
        ])
      }),
    ])
    |> ignore
    @bridge.missing
  })
  v_books.val = @bridge.construct(@bridge.environment(bindings, "Map"), [])
  @bridge.invoke(@bridge.environment(bindings, "setInterval"), [
    @bridge.value(() => {
      for item_15986 in @bridge.entries(@bridge.call(v_books.val, "values", [])) {
        let v_book : @bridge.V = item_15986
        @bridge.invoke(v_poll.val, [v_book]) |> ignore
      }
      @bridge.missing
    }),
    @bridge.value(200),
  ])
  |> ignore
  if !@bridge.truth(@bridge.get(bindings, "defer_start")) &&
    @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.environment(bindings, "document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    @bridge.call(
      @bridge.construct(@bridge.environment(bindings, "MutationObserver"), [
        @bridge.value((records : @bridge.V) => {
          if @observers.transcript_only(records) {
            return @bridge.missing
          }
          for
            item_16114 in @bridge.entries(
              @bridge.call(
                @bridge.environment(bindings, "document"),
                "querySelectorAll",
                [
                  @bridge.value(
                    "[data-runtime=\"mooncode-developer-tools-v1\"]",
                  ),
                ],
              ),
            ) {
            let v_root : @bridge.V = item_16114
            @bridge.invoke(v_install_moon_code_terminal.val, [v_root]) |> ignore
          }
          @bridge.missing
        }),
      ]),
      "observe",
      [
        @bridge.get(
          @bridge.environment(bindings, "document"),
          "documentElement",
        ),
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("subtree", @bridge.value(true)),
          ("attributes", @bridge.value(true)),
          (
            "attributeFilter",
            @bridge.list([@bridge.value("data-workspace-id")]),
          ),
        ]),
      ],
    )
    |> ignore
  }
  // Return instance-local diagnostics only to an explicitly supplied observer.
  let observer = @bridge.get(bindings, "observe")
  if @bridge.present(observer) {
    @bridge.invoke(observer, [
      @bridge.object([
        ("createBook", v_create_book.val),
        ("addSession", v_add_session.val),
        ("select", v_select.val),
        ("syncControls", v_sync_controls.val),
      ]),
    ])
    |> ignore
  }

  @bridge.object([("installMoonCodeTerminal", v_install_moon_code_terminal.val)])
}
