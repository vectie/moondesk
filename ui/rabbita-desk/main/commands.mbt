///|
fn sync_activity_cmd(activity : Activity) -> @rabbita.Cmd {
  @cmd.custom_cmd(
    _ => browser_set_activity(activity_slug(activity)),
    kind=AfterRender,
  )
}

///|
#cfg(target="js")
fn browser_reload_preview() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_frame : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"browser-preview-frame\"]")],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLIFrameElement"), "prototype"),
                  "isPrototypeOf",
                  [v_frame],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.get(v_frame, "src"),
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "href",
          ),
        ])
        @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
          @bridge.value("_preview_reload"),
          @bridge.invoke(@bridge.global("String"), [
            @bridge.call(@bridge.global("Date"), "now", []),
          ]),
        ])
        |> ignore
        @bridge.put(v_frame, "src", @bridge.call(v_url, "toString", []))
        |> ignore
        let v_status : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"browser-preview-status\"]")],
        )
        if @bridge.truth(v_status) {
          @bridge.put(
            v_status,
            "textContent",
            @bridge.value("Reloading isolated preview"),
          )
          |> ignore
        }
        let v_host : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"browser-preview-host\"]")],
        )
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_host],
            ),
          ) {
          @bridge.put(
            @bridge.get(v_host, "dataset"),
            "evidenceState",
            @bridge.value("not-persisted"),
          )
          |> ignore
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn reload_browser_preview_cmd() -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => browser_reload_preview(), kind=AfterRender)
}

///|
#cfg(target="js")
fn browser_set_preview_viewport(viewport : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_viewport : @bridge.V) => {
        let v_host : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"browser-preview-host\"]")],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                  "isPrototypeOf",
                  [v_host],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_allowed : @bridge.V = @bridge.construct(@bridge.global("Set"), [
          @bridge.list([
            @bridge.value("desktop"),
            @bridge.value("tablet"),
            @bridge.value("mobile"),
          ]),
        ])
        @bridge.put(
          @bridge.get(v_host, "dataset"),
          "viewport",
          if @bridge.truth(@bridge.call(v_allowed, "has", [v_viewport])) {
            v_viewport
          } else {
            @bridge.value("desktop")
          },
        )
        |> ignore
        for
          item_275 in @bridge.entries(
            @bridge.call(v_host, "querySelectorAll", [
              @bridge.value("[data-browser-viewport]"),
            ]),
          ) {
          let v_button : @bridge.V = item_275
          @bridge.call(v_button, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(
                  @bridge.call(v_button, "getAttribute", [
                    @bridge.value("data-browser-viewport"),
                  ]),
                  @bridge.get(@bridge.get(v_host, "dataset"), "viewport"),
                ),
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(viewport)],
    ),
  )
}

///|
fn set_browser_preview_viewport_cmd(viewport : String) -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => browser_set_preview_viewport(viewport), kind=AfterRender)
}

///|
#cfg(target="js")
fn browser_capture_preview_evidence() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_frame : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"browser-preview-frame\"]")],
        )
        let v_status : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"browser-preview-status\"]")],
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
                    [v_frame],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_frame, "contentWindow")),
                )
              },
            ),
          ) {
          if @bridge.truth(v_status) {
            @bridge.put(
              v_status,
              "textContent",
              @bridge.value("Preview is not ready"),
            )
            |> ignore
          }
          return @bridge.missing
        }
        @bridge.call(@bridge.get(v_frame, "contentWindow"), "postMessage", [
          @bridge.object([
            ("protocol", @bridge.value("moondesk-preview-v1")),
            ("type", @bridge.value("snapshot-request")),
          ]),
          @bridge.value("*"),
        ])
        |> ignore
        let v_host : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"browser-preview-host\"]")],
        )
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_host],
            ),
          ) {
          @bridge.put(
            @bridge.get(v_host, "dataset"),
            "evidenceState",
            @bridge.value("prepared"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_host, "dataset"),
            "evidenceRequestId",
            @bridge.alternative(
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "crypto"),
                "randomUUID",
                [],
              ),
              () => {
                @bridge.value(
                  "browser-evidence-" +
                  @bridge.text(@bridge.call(@bridge.global("Date"), "now", [])) +
                  "-" +
                  @bridge.text(
                    @bridge.call(
                      @bridge.call(
                        @bridge.call(@bridge.global("Math"), "random", []),
                        "toString",
                        [@bridge.value(16)],
                      ),
                      "slice",
                      [@bridge.value(2)],
                    ),
                  ) +
                  "",
                )
              },
            ),
          )
          |> ignore
        }
        if @bridge.truth(v_status) {
          @bridge.put(
            v_status,
            "textContent",
            @bridge.value("Preparing observations · not persisted"),
          )
          |> ignore
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn capture_browser_preview_evidence_cmd() -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => browser_capture_preview_evidence(), kind=AfterRender)
}

///|
#cfg(target="js")
fn browser_request_host_control(control : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_control : @bridge.V) => {
        let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_allowed : @bridge.V = @bridge.construct(@bridge.global("Set"), [
          @bridge.list([
            @bridge.value("pause"),
            @bridge.value("stop"),
            @bridge.value("takeover"),
          ]),
        ])
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.call(v_allowed, "has", [v_control])),
            ),
          ) {
          return @bridge.missing
        }
        let v_banner : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"browser-operation-banner\"]")],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                    "isPrototypeOf",
                    [v_banner],
                  ),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(v_banner, "dataset"),
                      "hostAttached",
                    ),
                    @bridge.value("true"),
                  ),
                )
              },
            ),
          ) {
          let v_status : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "querySelector",
            [@bridge.value("[data-testid=\"browser-operation-status\"]")],
          )
          if @bridge.truth(v_status) {
            @bridge.put(
              v_status,
              "textContent",
              @bridge.value("No browser host is attached"),
            )
            |> ignore
          }
          return @bridge.missing
        }
        @bridge.call(@bridge.global("globalThis"), "dispatchEvent", [
          @bridge.construct(@bridge.global("CustomEvent"), [
            @bridge.value("moondesk-browser-control"),
            @bridge.object([
              (
                "detail",
                @bridge.object([
                  ("protocol", @bridge.value("moondesk-browser-host-v1")),
                  ("control", v_control),
                ]),
              ),
            ]),
          ]),
        ])
        |> ignore
        v_status.val = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"browser-operation-status\"]")],
        )
        if @bridge.truth(v_status.val) {
          @bridge.put(
            v_status.val,
            "textContent",
            @bridge.value("" + @bridge.text(v_control) + " requested"),
          )
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(control)],
    ),
  )
}

///|
fn request_browser_host_control_cmd(control : String) -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => browser_request_host_control(control), kind=AfterRender)
}

///|
#cfg(target="js")
fn browser_install_preview_observer(workspaces_url : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_workspaces_url : @bridge.V) => {
        let v_attach_native_capability : @bridge.V = @bridge.value(() => {
          let v_native_capabilities : @bridge.V = @bridge.get(
            @bridge.global("globalThis"),
            "__lepusaCapabilities",
          )
          let v_operation_banner : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "querySelector",
            [@bridge.value("[data-testid=\"browser-operation-banner\"]")],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.get(
                            @bridge.global("HTMLElement"),
                            "prototype",
                          ),
                          "isPrototypeOf",
                          [v_operation_banner],
                        ),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_native_capabilities, "protocol"),
                          @bridge.value("lepusa-native-capabilities-v1"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          v_native_capabilities, "frameTargetedBridgeReplies",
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
                        v_native_capabilities, "browserHostRouteAvailable",
                      ),
                      @bridge.value(true),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            @bridge.get(v_operation_banner, "dataset"),
            "nativeFrameTransport",
            @bridge.value("true"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_operation_banner, "dataset"),
            "browserHostRoute",
            @bridge.value("available"),
          )
          |> ignore
          let v_operation_status : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "querySelector",
            [@bridge.value("[data-testid=\"browser-operation-status\"]")],
          )
          if @bridge.truth(
              @bridge.and_then(v_operation_status, () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(v_operation_banner, "dataset"),
                      "hostAttached",
                    ),
                    @bridge.value("true"),
                  ),
                )
              }),
            ) {
            @bridge.put(
              v_operation_status,
              "textContent",
              @bridge.value(
                "Native visible-frame transport available · no agent worker attached",
              ),
            )
            |> ignore
          }
          @bridge.missing
        })
        @bridge.invoke(v_attach_native_capability, []) |> ignore
        if @bridge.truth(
            @bridge.get(
              @bridge.global("window"),
              "__moondeskPreviewObserverInstalled",
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(
          @bridge.global("window"),
          "__moondeskPreviewObserverInstalled",
          @bridge.value(true),
        )
        |> ignore
        @bridge.call(@bridge.global("globalThis"), "addEventListener", [
          @bridge.value("moondesk-browser-host-command"),
          @bridge.value((v_event : @bridge.V) => {
            let v_detail : Ref[@bridge.V] = Ref(@bridge.missing)
            v_detail.val = if @bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("CustomEvent"), "prototype"),
                  "isPrototypeOf",
                  [v_event],
                ),
              ) {
              @bridge.get(v_event, "detail")
            } else {
              @bridge.null_value
            }
            let v_frame : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-preview-frame\"]")],
            )
            let v_banner : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-operation-banner\"]")],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(!@bridge.truth(v_detail.val)),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(v_detail.val, "protocol"),
                                @bridge.value("moondesk-browser-host-v1"),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.get(
                                  @bridge.global("HTMLIFrameElement"),
                                  "prototype",
                                ),
                                "isPrototypeOf",
                                [v_frame],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_frame, "contentWindow")),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.get(
                              @bridge.global("HTMLElement"),
                              "prototype",
                            ),
                            "isPrototypeOf",
                            [v_banner],
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(v_banner, "dataset"),
                          "browserHostRoute",
                        ),
                        @bridge.value("available"),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            @bridge.call(@bridge.get(v_frame, "contentWindow"), "postMessage", [
              @bridge.object([
                ("protocol", @bridge.value("moondesk-preview-v1")),
                ("type", @bridge.value("host-command")),
                ("command", @bridge.get(v_detail.val, "command")),
              ]),
              @bridge.value("*"),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        let v_accepted_sources : @bridge.V = @bridge.value(() => {
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(@bridge.global("document"), "querySelectorAll", [
                    @bridge.value("[data-testid=\"browser-preview-frame\"]"),
                  ]),
                ]),
                "map",
                [
                  @bridge.value((v_frame : @bridge.V) => {
                    if @bridge.truth(
                        @bridge.call(
                          @bridge.get(
                            @bridge.global("HTMLIFrameElement"),
                            "prototype",
                          ),
                          "isPrototypeOf",
                          [v_frame],
                        ),
                      ) {
                      @bridge.get(v_frame, "contentWindow")
                    } else {
                      @bridge.null_value
                    }
                  }),
                ],
              ),
              "filter",
              [@bridge.global("Boolean")],
            ),
          ])
        })
        @bridge.call(@bridge.global("window"), "addEventListener", [
          @bridge.value("message"),
          @bridge.value((v_event : @bridge.V) => {
            let v_data : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.invoke(v_accepted_sources, []),
                      "has",
                      [@bridge.get(v_event, "source")],
                    ),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            v_data.val = @bridge.get(v_event, "data")
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_data.val)), () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_data.val, "protocol"),
                      @bridge.value("moondesk-preview-v1"),
                    ),
                  )
                }),
              ) {
              return @bridge.missing
            }
            let v_status : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-preview-status\"]")],
            )
            let v_console_out : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-console-output\"]")],
            )
            let v_runtime_out : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-runtime-output\"]")],
            )
            let v_network_out : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-network-output\"]")],
            )
            let v_accessibility_out : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-accessibility-output\"]")],
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_data.val, "type"),
                    @bridge.value("ready"),
                  ),
                ),
              ) {
              if @bridge.truth(v_status) {
                @bridge.put(
                  v_status,
                  "textContent",
                  @bridge.value("Ready · isolated local preview"),
                )
                |> ignore
              }
            } else if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_data.val, "type"),
                      @bridge.value("console"),
                    ),
                  ),
                  () => v_console_out,
                ),
              ) {
              @bridge.put(
                v_console_out,
                "textContent",
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.alternative(@bridge.get(v_data.val, "level"), () => {
                      @bridge.value("log")
                    }),
                  ) +
                  ": " +
                  @bridge.text(
                    @bridge.alternative(@bridge.get(v_data.val, "message"), () => {
                      @bridge.value("")
                    }),
                  ) +
                  "",
                ),
              )
              |> ignore
            } else if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_data.val, "type"),
                      @bridge.value("runtime"),
                    ),
                  ),
                  () => v_runtime_out,
                ),
              ) {
              @bridge.put(
                v_runtime_out,
                "textContent",
                @bridge.alternative(@bridge.get(v_data.val, "message"), () => {
                  @bridge.value("Runtime error")
                }),
              )
              |> ignore
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_data.val, "type"),
                    @bridge.value("snapshot"),
                  ),
                ),
              ) {
              let v_workspace_id : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_source_path : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_host : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "querySelector",
                [@bridge.value("[data-testid=\"browser-preview-host\"]")],
              )
              if @bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                    "isPrototypeOf",
                    [v_host],
                  ),
                ) {
                @bridge.put(
                  @bridge.get(v_host, "dataset"),
                  "evidenceState",
                  @bridge.value("prepared"),
                )
                |> ignore
              }
              if @bridge.truth(v_status) {
                @bridge.put(
                  v_status,
                  "textContent",
                  @bridge.value(
                    "Evidence request prepared · waiting for host receipt and persistence",
                  ),
                )
                |> ignore
              }
              if @bridge.truth(v_network_out) {
                @bridge.put(
                  v_network_out,
                  "textContent",
                  @bridge.alternative(
                    @bridge.call(
                      @bridge.alternative(
                        @bridge.get(v_data.val, "resources"),
                        () => @bridge.list([]),
                      ),
                      "join",
                      [@bridge.value("\n")],
                    ),
                    () => @bridge.value("No loaded subresources"),
                  ),
                )
                |> ignore
              }
              if @bridge.truth(v_accessibility_out) {
                @bridge.put(
                  v_accessibility_out,
                  "textContent",
                  @bridge.alternative(
                    @bridge.get(v_data.val, "accessibility"),
                    () => @bridge.value("No accessibility summary"),
                  ),
                )
                |> ignore
              }
              if @bridge.truth(
                  @bridge.and_then(v_runtime_out, () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_runtime_out, "textContent")),
                    )
                  }),
                ) {
                @bridge.put(
                  v_runtime_out,
                  "textContent",
                  @bridge.value("No runtime errors observed"),
                )
                |> ignore
              }
              if @bridge.truth(
                  @bridge.and_then(v_console_out, () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_console_out, "textContent")),
                    )
                  }),
                ) {
                @bridge.put(
                  v_console_out,
                  "textContent",
                  @bridge.value("No console output observed"),
                )
                |> ignore
              }
              v_workspace_id.val = if @bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                    "isPrototypeOf",
                    [v_host],
                  ),
                ) {
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_host, "dataset"), "workspaceId"),
                  () => @bridge.value(""),
                )
              } else {
                @bridge.value("")
              }
              v_source_path.val = if @bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                    "isPrototypeOf",
                    [v_host],
                  ),
                ) {
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_host, "dataset"), "sourcePath"),
                  () => @bridge.value(""),
                )
              } else {
                @bridge.value("")
              }
              let v_request_id : @bridge.V = if @bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                    "isPrototypeOf",
                    [v_host],
                  ),
                ) {
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(v_host, "dataset"),
                    "evidenceRequestId",
                  ),
                  () => @bridge.value(""),
                )
              } else {
                @bridge.value("")
              }
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(v_workspace_id.val, () => v_source_path.val),
                    () => v_request_id,
                  ),
                ) {
                @bridge.call(
                  @bridge.call(
                    @bridge.invoke(@bridge.global("fetch"), [
                      @bridge.value(
                        "" +
                        @bridge.text(v_workspaces_url) +
                        "/" +
                        @bridge.text(
                          @bridge.invoke(@bridge.global("encodeURIComponent"), [
                            v_workspace_id.val,
                          ]),
                        ) +
                        "/browser-evidence",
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
                              (
                                "protocol",
                                @bridge.value("moondesk-preview-evidence-v1"),
                              ),
                              ("request_id", v_request_id),
                              ("source_path", v_source_path.val),
                              (
                                "accessibility",
                                @bridge.invoke(@bridge.global("String"), [
                                  @bridge.alternative(
                                    @bridge.get(v_data.val, "accessibility"),
                                    () => @bridge.value(""),
                                  ),
                                ]),
                              ),
                              (
                                "resources",
                                if @bridge.truth(
                                    @bridge.call(
                                      @bridge.global("Array"),
                                      "isArray",
                                      [@bridge.get(v_data.val, "resources")],
                                    ),
                                  ) {
                                  @bridge.call(
                                    @bridge.get(v_data.val, "resources"),
                                    "map",
                                    [@bridge.global("String")],
                                  )
                                } else {
                                  @bridge.list([])
                                },
                              ),
                              (
                                "console",
                                @bridge.alternative(
                                  @bridge.get(v_console_out, "textContent"),
                                  () => @bridge.value(""),
                                ),
                              ),
                              (
                                "runtime",
                                @bridge.alternative(
                                  @bridge.get(v_runtime_out, "textContent"),
                                  () => @bridge.value(""),
                                ),
                              ),
                            ]),
                          ]),
                        ),
                      ]),
                    ]),
                    "then",
                    [
                      @bridge.value((v_response : @bridge.V) => {
                        @bridge.promise(() => {
                          let v_receipt : @bridge.V = @bridge.resolve(
                            @bridge.checked_call(
                              @bridge.checked_call(v_response, "json", []),
                              "catch",
                              [@bridge.value(() => @bridge.object([]))],
                            ),
                          )
                          if @bridge.truth(
                              @bridge.alternative(
                                @bridge.value(
                                  !@bridge.truth(@bridge.get(v_response, "ok")),
                                ),
                                () => {
                                  @bridge.value(
                                    !@bridge.equal(
                                      @bridge.get(v_receipt, "status"),
                                      @bridge.value("persisted"),
                                    ),
                                  )
                                },
                              ),
                            ) {
                            return @bridge.invalid(
                              @bridge.checked_construct(
                                @bridge.global("Error"),
                                [
                                  @bridge.alternative(
                                    @bridge.get(v_receipt, "message"),
                                    () => {
                                      @bridge.value(
                                        "HTTP " +
                                        @bridge.text(
                                          @bridge.get(v_response, "status"),
                                        ) +
                                        "",
                                      )
                                    },
                                  ),
                                ],
                              ),
                            )
                          }
                          @bridge.checked_call(
                            @bridge.global("globalThis"),
                            "dispatchEvent",
                            [
                              @bridge.checked_construct(
                                @bridge.global("CustomEvent"),
                                [
                                  @bridge.value(
                                    "moondesk-browser-evidence-status",
                                  ),
                                  @bridge.object([
                                    (
                                      "detail",
                                      @bridge.object([
                                        (
                                          "protocol",
                                          @bridge.value(
                                            "moondesk-browser-host-v1",
                                          ),
                                        ),
                                        ("state", @bridge.value("persisted")),
                                        (
                                          "hostReceiptId",
                                          @bridge.get(
                                            v_receipt, "host_receipt_id",
                                          ),
                                        ),
                                        (
                                          "evidenceRef",
                                          @bridge.get(v_receipt, "evidence_ref"),
                                        ),
                                      ]),
                                    ),
                                  ]),
                                ],
                              ),
                            ],
                          )
                          |> ignore
                          @bridge.missing
                        })
                      }),
                    ],
                  ),
                  "catch",
                  [
                    @bridge.value((v_error : @bridge.V) => {
                      @bridge.call(
                        @bridge.global("globalThis"),
                        "dispatchEvent",
                        [
                          @bridge.construct(@bridge.global("CustomEvent"), [
                            @bridge.value("moondesk-browser-evidence-status"),
                            @bridge.object([
                              (
                                "detail",
                                @bridge.object([
                                  (
                                    "protocol",
                                    @bridge.value("moondesk-browser-host-v1"),
                                  ),
                                  ("state", @bridge.value("failed")),
                                  (
                                    "reason",
                                    @bridge.invoke(@bridge.global("String"), [
                                      @bridge.alternative(
                                        @bridge.alternative(
                                          @bridge.get(v_error, "message"),
                                          () => v_error,
                                        ),
                                        () => {
                                          @bridge.value("persistence failed")
                                        },
                                      ),
                                    ]),
                                  ),
                                ]),
                              ),
                            ]),
                          ]),
                        ],
                      )
                      |> ignore
                      @bridge.missing
                    }),
                  ],
                )
                |> ignore
              }
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_data.val, "type"),
                    @bridge.value("host-result"),
                  ),
                ),
              ) {
              @bridge.call(@bridge.global("globalThis"), "dispatchEvent", [
                @bridge.construct(@bridge.global("CustomEvent"), [
                  @bridge.value("moondesk-browser-host-result"),
                  @bridge.object([
                    (
                      "detail",
                      @bridge.object([
                        ("protocol", @bridge.value("moondesk-browser-host-v1")),
                        (
                          "ok",
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_data.val, "ok"),
                              @bridge.value(true),
                            ),
                          ),
                        ),
                        (
                          "receipt",
                          @bridge.alternative(
                            @bridge.get(v_data.val, "receipt"),
                            () => @bridge.null_value,
                          ),
                        ),
                        (
                          "error",
                          @bridge.invoke(@bridge.global("String"), [
                            @bridge.alternative(
                              @bridge.get(v_data.val, "error"),
                              () => @bridge.value(""),
                            ),
                          ]),
                        ),
                      ]),
                    ),
                  ]),
                ]),
              ])
              |> ignore
              let v_operation_status : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "querySelector",
                [@bridge.value("[data-testid=\"browser-operation-status\"]")],
              )
              if @bridge.truth(v_operation_status) {
                @bridge.put(
                  v_operation_status,
                  "textContent",
                  if @bridge.truth(@bridge.get(v_data.val, "ok")) {
                    @bridge.value(
                      "Native browser action completed in visible frame",
                    )
                  } else {
                    @bridge.value(
                      "Native browser action failed · " +
                      @bridge.text(
                        @bridge.invoke(@bridge.global("String"), [
                          @bridge.alternative(
                            @bridge.get(v_data.val, "error"),
                            () => @bridge.value("unknown error"),
                          ),
                        ]),
                      ) +
                      "",
                    )
                  },
                )
                |> ignore
              }
              let v_host : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "querySelector",
                [@bridge.value("[data-testid=\"browser-preview-host\"]")],
              )
              let v_native_result : @bridge.V = @bridge.get(
                @bridge.get(v_data.val, "receipt"),
                "result",
              )
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_data.val, "ok"),
                          @bridge.value(true),
                        ),
                      ),
                      () => {
                        @bridge.call(
                          @bridge.get(
                            @bridge.global("HTMLElement"),
                            "prototype",
                          ),
                          "isPrototypeOf",
                          [v_host],
                        )
                      },
                    ),
                    () => @bridge.get(v_native_result, "screenshot_png_base64"),
                  ),
                ) {
                @bridge.call(
                  @bridge.call(
                    @bridge.invoke(@bridge.global("fetch"), [
                      @bridge.value(
                        "" +
                        @bridge.text(v_workspaces_url) +
                        "/" +
                        @bridge.text(
                          @bridge.invoke(@bridge.global("encodeURIComponent"), [
                            @bridge.alternative(
                              @bridge.get(
                                @bridge.get(v_host, "dataset"),
                                "workspaceId",
                              ),
                              () => @bridge.value(""),
                            ),
                          ]),
                        ) +
                        "/browser-evidence",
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
                              (
                                "protocol",
                                @bridge.value("moondesk-preview-evidence-v1"),
                              ),
                              (
                                "request_id",
                                @bridge.value(
                                  "native-" +
                                  @bridge.text(
                                    @bridge.invoke(@bridge.global("String"), [
                                      @bridge.alternative(
                                        @bridge.get(
                                          v_native_result, "request_id",
                                        ),
                                        () => {
                                          @bridge.call(
                                            @bridge.global("Date"),
                                            "now",
                                            [],
                                          )
                                        },
                                      ),
                                    ]),
                                  ) +
                                  "",
                                ),
                              ),
                              (
                                "source_path",
                                @bridge.alternative(
                                  @bridge.get(
                                    @bridge.get(v_host, "dataset"),
                                    "sourcePath",
                                  ),
                                  () => @bridge.value(""),
                                ),
                              ),
                              (
                                "native_host_receipt",
                                @bridge.get(v_data.val, "receipt"),
                              ),
                              (
                                "native_screenshot_png_base64",
                                @bridge.get(
                                  v_native_result, "screenshot_png_base64",
                                ),
                              ),
                              (
                                "accessibility",
                                @bridge.value(
                                  "Native browser action completed in exact visible frame",
                                ),
                              ),
                              ("resources", @bridge.list([])),
                            ]),
                          ]),
                        ),
                      ]),
                    ]),
                    "then",
                    [
                      @bridge.value((v_response : @bridge.V) => {
                        @bridge.promise(() => {
                          let v_receipt : @bridge.V = @bridge.resolve(
                            @bridge.checked_call(
                              @bridge.checked_call(v_response, "json", []),
                              "catch",
                              [@bridge.value(() => @bridge.object([]))],
                            ),
                          )
                          if @bridge.truth(
                              @bridge.alternative(
                                @bridge.alternative(
                                  @bridge.value(
                                    !@bridge.truth(
                                      @bridge.get(v_response, "ok"),
                                    ),
                                  ),
                                  () => {
                                    @bridge.value(
                                      !@bridge.equal(
                                        @bridge.get(v_receipt, "status"),
                                        @bridge.value("persisted"),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  @bridge.value(
                                    !@bridge.truth(
                                      @bridge.get(v_receipt, "screenshot_ref"),
                                    ),
                                  )
                                },
                              ),
                            ) {
                            return @bridge.invalid(
                              @bridge.checked_construct(
                                @bridge.global("Error"),
                                [
                                  @bridge.alternative(
                                    @bridge.get(v_receipt, "message"),
                                    () => {
                                      @bridge.value(
                                        "HTTP " +
                                        @bridge.text(
                                          @bridge.get(v_response, "status"),
                                        ) +
                                        "",
                                      )
                                    },
                                  ),
                                ],
                              ),
                            )
                          }
                          @bridge.checked_call(
                            @bridge.global("globalThis"),
                            "dispatchEvent",
                            [
                              @bridge.checked_construct(
                                @bridge.global("CustomEvent"),
                                [
                                  @bridge.value(
                                    "moondesk-browser-evidence-status",
                                  ),
                                  @bridge.object([
                                    (
                                      "detail",
                                      @bridge.object([
                                        (
                                          "protocol",
                                          @bridge.value(
                                            "moondesk-browser-host-v1",
                                          ),
                                        ),
                                        ("state", @bridge.value("persisted")),
                                        (
                                          "hostReceiptId",
                                          @bridge.get(
                                            v_receipt, "host_receipt_id",
                                          ),
                                        ),
                                        (
                                          "evidenceRef",
                                          @bridge.get(v_receipt, "evidence_ref"),
                                        ),
                                      ]),
                                    ),
                                  ]),
                                ],
                              ),
                            ],
                          )
                          |> ignore
                          @bridge.missing
                        })
                      }),
                    ],
                  ),
                  "catch",
                  [
                    @bridge.value((v_error : @bridge.V) => {
                      @bridge.call(
                        @bridge.global("globalThis"),
                        "dispatchEvent",
                        [
                          @bridge.construct(@bridge.global("CustomEvent"), [
                            @bridge.value("moondesk-browser-evidence-status"),
                            @bridge.object([
                              (
                                "detail",
                                @bridge.object([
                                  (
                                    "protocol",
                                    @bridge.value("moondesk-browser-host-v1"),
                                  ),
                                  ("state", @bridge.value("failed")),
                                  (
                                    "reason",
                                    @bridge.invoke(@bridge.global("String"), [
                                      @bridge.alternative(
                                        @bridge.alternative(
                                          @bridge.get(v_error, "message"),
                                          () => v_error,
                                        ),
                                        () => {
                                          @bridge.value(
                                            "native evidence persistence failed",
                                          )
                                        },
                                      ),
                                    ]),
                                  ),
                                ]),
                              ),
                            ]),
                          ]),
                        ],
                      )
                      |> ignore
                      @bridge.missing
                    }),
                  ],
                )
                |> ignore
              }
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(@bridge.global("globalThis"), "addEventListener", [
          @bridge.value("moondesk-browser-evidence-status"),
          @bridge.value((v_event : @bridge.V) => {
            let v_detail : Ref[@bridge.V] = Ref(@bridge.missing)
            v_detail.val = if @bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("CustomEvent"), "prototype"),
                  "isPrototypeOf",
                  [v_event],
                ),
              ) {
              @bridge.get(v_event, "detail")
            } else {
              @bridge.null_value
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_detail.val)),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_detail.val, "protocol"),
                        @bridge.value("moondesk-browser-host-v1"),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            let v_host : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-preview-host\"]")],
            )
            let v_status : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-preview-status\"]")],
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                      "isPrototypeOf",
                      [v_host],
                    ),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            let v_persisted : @bridge.V = @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_detail.val, "state"),
                        @bridge.value("persisted"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.value(
                            @bridge.kind(
                              @bridge.get(v_detail.val, "hostReceiptId"),
                            ),
                          ),
                          @bridge.value("string"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(v_detail.val, "hostReceiptId"),
                          "length",
                        ),
                        @bridge.value(0),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.kind(@bridge.get(v_detail.val, "evidenceRef")),
                      ),
                      @bridge.value("string"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(
                      @bridge.get(v_detail.val, "evidenceRef"),
                      "length",
                    ),
                    @bridge.value(0),
                    ">",
                  ),
                )
              },
            )
            if @bridge.truth(v_persisted) {
              @bridge.put(
                @bridge.get(v_host, "dataset"),
                "evidenceState",
                @bridge.value("persisted"),
              )
              |> ignore
              @bridge.put(
                @bridge.get(v_host, "dataset"),
                "hostReceiptId",
                @bridge.get(v_detail.val, "hostReceiptId"),
              )
              |> ignore
              @bridge.put(
                @bridge.get(v_host, "dataset"),
                "evidenceRef",
                @bridge.get(v_detail.val, "evidenceRef"),
              )
              |> ignore
              if @bridge.truth(v_status) {
                @bridge.put(
                  v_status,
                  "textContent",
                  @bridge.value(
                    "Evidence persisted · awaiting Bookkeeper review",
                  ),
                )
                |> ignore
              }
            } else {
              @bridge.put(
                @bridge.get(v_host, "dataset"),
                "evidenceState",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_detail.val, "state"),
                        @bridge.value("failed"),
                      ),
                    ),
                  ) {
                  @bridge.value("failed")
                } else {
                  @bridge.value("prepared")
                },
              )
              |> ignore
              @bridge.remove(@bridge.get(v_host, "dataset"), "hostReceiptId")
              |> ignore
              @bridge.remove(@bridge.get(v_host, "dataset"), "evidenceRef")
              |> ignore
              if @bridge.truth(v_status) {
                @bridge.put(
                  v_status,
                  "textContent",
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_detail.val, "state"),
                          @bridge.value("failed"),
                        ),
                      ),
                    ) {
                    @bridge.value(
                      "Evidence not persisted" +
                      @bridge.text(
                        if @bridge.truth(@bridge.get(v_detail.val, "reason")) {
                          @bridge.value(
                            " · " +
                            @bridge.text(@bridge.get(v_detail.val, "reason")) +
                            "",
                          )
                        } else {
                          @bridge.value("")
                        },
                      ) +
                      "",
                    )
                  } else {
                    @bridge.value("Evidence request prepared · not persisted")
                  },
                )
                |> ignore
              }
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(@bridge.global("globalThis"), "addEventListener", [
          @bridge.value("moondesk-browser-host-status"),
          @bridge.value((v_event : @bridge.V) => {
            let v_detail : Ref[@bridge.V] = Ref(@bridge.missing)
            v_detail.val = if @bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("CustomEvent"), "prototype"),
                  "isPrototypeOf",
                  [v_event],
                ),
              ) {
              @bridge.get(v_event, "detail")
            } else {
              @bridge.null_value
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_detail.val)),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_detail.val, "protocol"),
                        @bridge.value("moondesk-browser-host-v1"),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            let v_banner : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-operation-banner\"]")],
            )
            let v_status : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value("[data-testid=\"browser-operation-status\"]")],
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                      "isPrototypeOf",
                      [v_banner],
                    ),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              @bridge.get(v_banner, "dataset"),
              "hostAttached",
              @bridge.value("true"),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_banner, "dataset"),
              "operationState",
              @bridge.invoke(@bridge.global("String"), [
                @bridge.alternative(@bridge.get(v_detail.val, "state"), () => {
                  @bridge.value("unknown")
                }),
              ]),
            )
            |> ignore
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_detail.val, "state"),
                      @bridge.value("restarted"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_detail.val, "state"),
                        @bridge.value("disconnected"),
                      ),
                    )
                  },
                ),
              ) {
              let v_preview_host : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "querySelector",
                [@bridge.value("[data-testid=\"browser-preview-host\"]")],
              )
              let v_preview_status : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "querySelector",
                [@bridge.value("[data-testid=\"browser-preview-status\"]")],
              )
              if @bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                    "isPrototypeOf",
                    [v_preview_host],
                  ),
                ) {
                @bridge.put(
                  @bridge.get(v_preview_host, "dataset"),
                  "evidenceState",
                  @bridge.value("not-persisted"),
                )
                |> ignore
                @bridge.remove(
                  @bridge.get(v_preview_host, "dataset"),
                  "hostReceiptId",
                )
                |> ignore
                @bridge.remove(
                  @bridge.get(v_preview_host, "dataset"),
                  "evidenceRef",
                )
                |> ignore
              }
              if @bridge.truth(v_preview_status) {
                @bridge.put(
                  v_preview_status,
                  "textContent",
                  @bridge.value("Host restarted · evidence is not persisted"),
                )
                |> ignore
              }
            }
            if @bridge.truth(v_status) {
              @bridge.put(
                v_status,
                "textContent",
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.alternative(
                    @bridge.alternative(@bridge.get(v_detail.val, "label"), () => {
                      @bridge.get(v_detail.val, "state")
                    }),
                    () => @bridge.value("Browser host attached"),
                  ),
                ]),
              )
              |> ignore
            }
            for
              item_10660 in @bridge.entries(
                @bridge.call(v_banner, "querySelectorAll", [
                  @bridge.value("button[data-browser-control]"),
                ]),
              ) {
              let v_button : @bridge.V = item_10660
              if @bridge.truth(
                  @bridge.call(
                    @bridge.get(
                      @bridge.global("HTMLButtonElement"),
                      "prototype",
                    ),
                    "isPrototypeOf",
                    [v_button],
                  ),
                ) {
                @bridge.put(v_button, "disabled", @bridge.value(false))
                |> ignore
              }
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(workspaces_url)],
    ),
  )
}

///|
fn install_browser_preview_observer_cmd() -> @rabbita.Cmd {
  @cmd.custom_cmd(
    _ => {
      browser_install_preview_observer(
        @desk.desktop_api_url(["api", "workspaces"]),
      )
    },
    kind=AfterRender,
  )
}

///|
fn sync_shell_cmd(mode : WorkspaceMode, activity : Activity) -> @rabbita.Cmd {
  @cmd.custom_cmd(
    _ => {
      browser_set_activity(
        match mode {
          PackHome => "packs"
          Desk => "home"
          MoonWiki =>
            if activity == Files {
              "pages"
            } else {
              activity_slug(activity)
            }
          MoonCode => "code"
          RequestsWorkspace => "requests"
          RunsWorkspace => "runs"
          ReviewWorkspace => "review"
          PublishWorkspace => "publish"
          MoonFlow => "flow"
        },
      )
    },
    kind=AfterRender,
  )
}

///|
fn sync_activity_batch(activity : Activity, cmd : @rabbita.Cmd) -> @rabbita.Cmd {
  @rabbita.batch([cmd, sync_activity_cmd(activity)])
}

///|
fn sync_workspace_context_cmd(
  workspace_id : String,
  path : String,
) -> @rabbita.Cmd {
  @cmd.custom_cmd(
    _ => browser_set_workspace_context(workspace_id, path),
    kind=AfterRender,
  )
}

///|
fn sync_workspace_context_batch(
  workspace_id : String,
  path : String,
  cmd : @rabbita.Cmd,
) -> @rabbita.Cmd {
  @rabbita.batch([cmd, sync_workspace_context_cmd(workspace_id, path)])
}

///|
fn sync_mooncode_context_cmd(
  workspace_id : String,
  session_id : String,
) -> @rabbita.Cmd {
  @cmd.custom_cmd(
    _ => browser_set_mooncode_context(workspace_id, session_id),
    kind=AfterRender,
  )
}

///|
#cfg(target="js")
fn browser_close_desk_new_menu() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_menu : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"desk-new-menu\"]")],
        )
        if @bridge.truth(v_menu) {
          @bridge.call(v_menu, "removeAttribute", [@bridge.value("open")])
          |> ignore
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn close_desk_new_menu_cmd() -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => browser_close_desk_new_menu(), kind=AfterRender)
}

///|
#cfg(target="js")
fn browser_clear_mooncode_composer() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_input : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value("[data-testid=\"mooncode-input\"]")],
        )
        if @bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLTextAreaElement"), "prototype"),
              "isPrototypeOf",
              [v_input],
            ),
          ) {
          @bridge.put(v_input, "value", @bridge.value("")) |> ignore
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn clear_mooncode_composer_cmd() -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => browser_clear_mooncode_composer(), kind=AfterRender)
}

///|
fn sync_shell_batch(
  mode : WorkspaceMode,
  activity : Activity,
  cmd : @rabbita.Cmd,
) -> @rabbita.Cmd {
  @rabbita.batch([cmd, sync_shell_cmd(mode, activity)])
}

///|
#cfg(target="js")
fn send_browser_notification(title : String, body : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_title : @bridge.V, v_body : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Reflect"), "has", [
                  @bridge.global("window"),
                  @bridge.value("Notification"),
                ]),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_show : @bridge.V = @bridge.value(() => {
          @bridge.construct(@bridge.global("Notification"), [
            v_title,
            @bridge.object([("body", v_body)]),
          ])
        })
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.global("Notification"), "permission"),
                @bridge.value("granted"),
              ),
            ),
          ) {
          @bridge.invoke(v_show, []) |> ignore
        } else if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.global("Notification"), "permission"),
                @bridge.value("denied"),
              ),
            ),
          ) {
          @bridge.call(
            @bridge.call(@bridge.global("Notification"), "requestPermission", []),
            "then",
            [
              @bridge.value((v_permission : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_permission, @bridge.value("granted")),
                    ),
                  ) {
                  @bridge.invoke(v_show, []) |> ignore
                }
                @bridge.missing
              }),
            ],
          )
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(title), @bridge.value(body)],
    ),
  )
}

///|
#cfg(target="js")
fn browser_install_desk_location_enter(on_code_images : () -> Unit) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_on_code_images : @bridge.V) => {
        if @bridge.truth(
            @bridge.get(
              @bridge.global("window"),
              "__moondeskDeskLocationEnterInstalled",
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(
          @bridge.global("window"),
          "__moondeskDeskLocationEnterInstalled",
          @bridge.value(true),
        )
        |> ignore
        @bridge.call(@bridge.global("document"), "addEventListener", [
          @bridge.value("keydown"),
          @bridge.value((v_event : @bridge.V) => {
            let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(@bridge.get(v_event, "isComposing")) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Enter"),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            v_target.val = @bridge.get(v_event, "target")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                      "isPrototypeOf",
                      [v_target.val],
                    ),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_target.val, "dataset"), "testid"),
                    @bridge.value("desk-location-input"),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(v_event, "stopPropagation", []) |> ignore
            @bridge.method_if(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("[data-testid=\"desk-location-go\"]"),
              ]),
              "click",
              [],
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value(true),
        ])
        |> ignore
        let v_capture : @bridge.V = @bridge.value((
          v_files : @bridge.V,
          v_source : @bridge.V,
        ) => {
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_files, "length"))),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            @bridge.global("window"),
            "__moondeskPendingCodeImages",
            @bridge.object([("files", v_files), ("source", v_source)]),
          )
          |> ignore
          @bridge.invoke(@bridge.global("queueMicrotask"), [
            @bridge.value(() => @bridge.invoke(v_on_code_images, [])),
          ])
          |> ignore
          @bridge.missing
        })
        @bridge.call(@bridge.global("window"), "addEventListener", [
          @bridge.value("moondesk:code-images"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.invoke(v_capture, [
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_event, "detail"), "files"),
                  () => @bridge.list([]),
                ),
              ]),
              @bridge.alternative(
                @bridge.get(@bridge.get(v_event, "detail"), "source"),
                () => @bridge.value("capture"),
              ),
            ])
          }),
        ])
        |> ignore
        @bridge.call(@bridge.global("document"), "addEventListener", [
          @bridge.value("click"),
          @bridge.value((v_event : @bridge.V) => {
            let v_input : @bridge.V = @bridge.get(v_event, "target")
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.get(
                          @bridge.global("HTMLInputElement"),
                          "prototype",
                        ),
                        "isPrototypeOf",
                        [v_input],
                      ),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(@bridge.get(v_input, "dataset"), "testid"),
                        @bridge.value("mooncode-image-file-input"),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(v_input, "dataset"),
                      "mooncodeImageChangeReady",
                    ),
                    @bridge.value("true"),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              @bridge.get(v_input, "dataset"),
              "mooncodeImageChangeReady",
              @bridge.value("true"),
            )
            |> ignore
            @bridge.call(v_input, "addEventListener", [
              @bridge.value("change"),
              @bridge.value(() => {
                @bridge.invoke(v_capture, [
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.alternative(@bridge.get(v_input, "files"), () => {
                      @bridge.list([])
                    }),
                  ]),
                  @bridge.value("picker"),
                ])
                |> ignore
                @bridge.put(v_input, "value", @bridge.value("")) |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
            @bridge.missing
          }),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.global("document"), "addEventListener", [
          @bridge.value("paste"),
          @bridge.value((v_event : @bridge.V) => {
            let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_event, "target"), "dataset"),
                      "testid",
                    ),
                    @bridge.value("mooncode-input"),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            v_files.val = @bridge.call(
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_event, "clipboardData"), "files"),
                  () => @bridge.list([]),
                ),
              ]),
              "filter",
              [
                @bridge.value((v_file : @bridge.V) => {
                  @bridge.call(@bridge.get(v_file, "type"), "startsWith", [
                    @bridge.value("image/"),
                  ])
                }),
              ],
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_files.val, "length")),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.call(v_event, "stopPropagation", []) |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.method_if(
                      @bridge.get(v_event, "clipboardData"),
                      "getData",
                      [@bridge.value("text/plain")],
                    ),
                  ),
                ),
              ) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
            }
            @bridge.invoke(v_capture, [v_files.val, @bridge.value("paste")])
            |> ignore
            @bridge.missing
          }),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.global("document"), "addEventListener", [
          @bridge.value("dragover"),
          @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.call(
                      @bridge.get(@bridge.global("Element"), "prototype"),
                      "isPrototypeOf",
                      [@bridge.get(v_event, "target")],
                    ),
                    () => {
                      @bridge.call(@bridge.get(v_event, "target"), "closest", [
                        @bridge.value(".mooncode-composer"),
                      ])
                    },
                  ),
                  () => {
                    @bridge.method_if(
                      @bridge.get(@bridge.get(v_event, "dataTransfer"), "types"),
                      "includes",
                      [@bridge.value("Files")],
                    )
                  },
                ),
              ) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
            }
            @bridge.missing
          }),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.global("document"), "addEventListener", [
          @bridge.value("drop"),
          @bridge.value((v_event : @bridge.V) => {
            let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.get(@bridge.global("Element"), "prototype"),
                        "isPrototypeOf",
                        [@bridge.get(v_event, "target")],
                      ),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.get(v_event, "target"),
                          "closest",
                          [@bridge.value(".mooncode-composer")],
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            v_files.val = @bridge.call(@bridge.global("Array"), "from", [
              @bridge.alternative(
                @bridge.get(@bridge.get(v_event, "dataTransfer"), "files"),
                () => @bridge.list([]),
              ),
            ])
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_files.val, "length")),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(v_event, "stopPropagation", []) |> ignore
            @bridge.invoke(v_capture, [v_files.val, @bridge.value("drop")])
            |> ignore
            @bridge.missing
          }),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(on_code_images)],
    ),
  )
}

///|
fn install_desk_location_enter_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @cmd.custom_cmd(
    scheduler => {
      browser_install_desk_location_enter(() => {
        scheduler.add(dispatch(PickMoonCodeImages("pending")))
      })
    },
    kind=AfterRender,
  )
}

///|
#cfg(target="js")
fn browser_install_mooncode_enter_send() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.get(
              @bridge.global("window"),
              "__moondeskMoonCodeEnterSendInstalled",
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(
          @bridge.global("window"),
          "__moondeskMoonCodeEnterSendInstalled",
          @bridge.value(true),
        )
        |> ignore
        @bridge.call(@bridge.global("document"), "addEventListener", [
          @bridge.value("keydown"),
          @bridge.value((v_event : @bridge.V) => {
            let v_target : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(@bridge.get(v_event, "isComposing")) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("Enter"),
                    ),
                  ),
                  () => @bridge.get(v_event, "shiftKey"),
                ),
              ) {
              return @bridge.missing
            }
            v_target.val = @bridge.get(v_event, "target")
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                      "isPrototypeOf",
                      [v_target.val],
                    ),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_target.val, "dataset"), "testid"),
                    @bridge.value("mooncode-input"),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.call(v_event, "stopPropagation", []) |> ignore
            @bridge.method_if(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("[data-testid=\"mooncode-send\"]"),
              ]),
              "click",
              [],
            )
            |> ignore
            @bridge.missing
          }),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn browser_mooncode_prompt_value() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      let v_value : Ref[@bridge.V] = Ref(@bridge.missing)
      v_value.val = @bridge.or_else(
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("[data-testid=\"mooncode-input\"]"),
          ]),
          "value",
        ),
        () => @bridge.value(""),
      )
      return if @bridge.truth(
          @bridge.get(@bridge.global("window"), "__moonDeskComposeContext"),
        ) {
        @bridge.call(@bridge.global("window"), "__moonDeskComposeContext", [
          v_value.val,
        ])
      } else {
        v_value.val
      }
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn browser_read_mooncode_images(source : String) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_source : @bridge.V) => {
      @bridge.promise(() => {
        match
          @bridge.attempt_async(() => {
            let mut v_files : @bridge.V = @bridge.list([])
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_source, @bridge.value("pending"))),
              ) {
              let v_pending : @bridge.V = @bridge.get(
                @bridge.global("window"),
                "__moondeskPendingCodeImages",
              )
              if @bridge.truth(v_pending) {
                ({
                  v_files = @bridge.get(v_pending, "files")
                  v_files
                })
                |> ignore
              }
              @bridge.put(
                @bridge.global("window"),
                "__moondeskPendingCodeImages",
                @bridge.null_value,
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_files, "length"),
                    @bridge.value(4),
                    ">",
                  ),
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("Choose at most four images per turn."),
                  ]),
                ),
              )
            }
            let mut v_total : @bridge.V = @bridge.value(0)
            let v_images : @bridge.V = @bridge.list([])
            for item_364 in @bridge.entries(v_files) {
              let v_file : @bridge.V = item_364
              let v_media_type : @bridge.V = @bridge.alternative(
                @bridge.get(v_file, "type"),
                () => {
                  @bridge.get(
                    @bridge.object([
                      ("png", @bridge.value("image/png")),
                      ("jpg", @bridge.value("image/jpeg")),
                      ("jpeg", @bridge.value("image/jpeg")),
                      ("webp", @bridge.value("image/webp")),
                    ]),
                    @bridge.text(
                      @bridge.checked_method_if(
                        @bridge.checked_call(
                          @bridge.checked_call(
                            @bridge.get(v_file, "name"),
                            "split",
                            [@bridge.value(".")],
                          ),
                          "pop",
                          [],
                        ),
                        "toLowerCase",
                        [],
                      ),
                    ),
                  )
                },
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(
                        @bridge.list([
                          @bridge.value("image/png"),
                          @bridge.value("image/jpeg"),
                          @bridge.value("image/webp"),
                        ]),
                        "includes",
                        [v_media_type],
                      ),
                    ),
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("Use PNG, JPEG, or WebP images."),
                    ]),
                  ),
                )
              }
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(@bridge.get(v_file, "size"))),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_file, "size"),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(@bridge.value(8)) *
                                @bridge.number(@bridge.value(1024)),
                              ),
                            ) *
                            @bridge.number(@bridge.value(1024)),
                          ),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("Each image must be 8 MB or smaller."),
                    ]),
                  ),
                )
              }
              ({
                v_total = @bridge.add(v_total, @bridge.get(v_file, "size"))
                v_total
              })
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_total,
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(16)) *
                            @bridge.number(@bridge.value(1024)),
                          ),
                        ) *
                        @bridge.number(@bridge.value(1024)),
                      ),
                      ">",
                    ),
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("Images must total 16 MB or less."),
                    ]),
                  ),
                )
              }
              let v_url : @bridge.V = @bridge.resolve(
                @bridge.checked_construct(@bridge.global("Promise"), [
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
                          @bridge.or_else(@bridge.get(v_reader, "error"), () => {
                            @bridge.construct(@bridge.global("Error"), [
                              @bridge.value("Could not read image"),
                            ])
                          }),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.put(
                      v_reader,
                      "onload",
                      @bridge.value(() => {
                        @bridge.invoke(v_resolve, [
                          @bridge.invoke(@bridge.global("String"), [
                            @bridge.or_else(@bridge.get(v_reader, "result"), () => {
                              @bridge.value("")
                            }),
                          ]),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.call(v_reader, "readAsDataURL", [v_file]) |> ignore
                    @bridge.missing
                  }),
                ]),
              )
              let v_base64 : @bridge.V = @bridge.alternative(
                @bridge.get(
                  @bridge.checked_call(v_url, "split", [@bridge.value(",")]),
                  @bridge.text(@bridge.value(1)),
                ),
                () => @bridge.value(""),
              )
              @bridge.checked_call(v_images, "push", [
                @bridge.object([
                  ("type", @bridge.value("image")),
                  ("media_type", v_media_type),
                  ("data_base64", v_base64),
                  (
                    "name",
                    @bridge.checked_call(@bridge.get(v_file, "name"), "slice", [
                      @bridge.value(0),
                      @bridge.value(120),
                    ]),
                  ),
                ]),
              ])
              |> ignore
            }
            return Some(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  ("images", v_images),
                ]),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("ok", @bridge.value(false)),
                ("images", @bridge.list([])),
                (
                  "error",
                  @bridge.checked_invoke(@bridge.global("String"), [
                    @bridge.alternative(@bridge.get(v_error, "message"), () =>
                      v_error),
                  ]),
                ),
              ]),
            ])
          }
        }
        @bridge.missing
      })
    }),
    [@bridge.value(source)],
  ).cast()
}

///|
fn parse_browser_mooncode_images(text : String) -> Result[Array[Json], String] {
  let payload = @json.parse(text) catch {
    _ => return Err("Could not read selected images")
  }
  guard payload is Object(fields) else { return Err("Invalid image selection") }
  match fields.get("ok") {
    Some(True) =>
      match fields.get("images") {
        Some(Array(images)) => Ok(images)
        _ => Err("Invalid image selection")
      }
    _ =>
      match fields.get("error") {
        Some(String(error)) => Err(error)
        _ => Err("Could not read selected images")
      }
  }
}

///|
fn pick_mooncode_images_cmd(
  dispatch : Dispatch[Msg],
  source : String,
) -> @rabbita.Cmd {
  @rabbita.perform(fn(result) { dispatch(MoonCodeImagesPicked(result)) }, async fn() noraise {
    let text : String = browser_read_mooncode_images(source).wait().cast() catch {
        error => return Err("Could not read image: \{error}")
      }
    parse_browser_mooncode_images(text)
  })
}

///|
fn browser_source_path_value() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("[data-testid=\"source-path\"]"),
          ]),
          "value",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn install_mooncode_enter_send_cmd() -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => browser_install_mooncode_enter_send(), kind=AfterRender)
}

///|
#cfg(target="js")
fn browser_copy_text_to_clipboard(text : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_text : @bridge.V) => {
        let v_fallback : @bridge.V = @bridge.value(() => {
          let v_area : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("textarea")],
          )
          @bridge.put(v_area, "value", v_text) |> ignore
          @bridge.call(v_area, "setAttribute", [
            @bridge.value("readonly"),
            @bridge.value(""),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(v_area, "style"),
            "position",
            @bridge.value("fixed"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_area, "style"),
            "left",
            @bridge.value("-9999px"),
          )
          |> ignore
          @bridge.call(
            @bridge.get(@bridge.global("document"), "body"),
            "appendChild",
            [v_area],
          )
          |> ignore
          @bridge.call(v_area, "select", []) |> ignore
          {
            let outcome = @bridge.attempt(() => {
              @bridge.call(@bridge.global("document"), "execCommand", [
                @bridge.value("copy"),
              ])
              |> ignore
              None
            })
            @bridge.call(v_area, "remove", []) |> ignore
            match outcome {
              Ok(_) => ()
              Err(cause) => @bridge.throw_error(cause) |> ignore
            }
          }
          @bridge.missing
        })
        if @bridge.truth(
            @bridge.get(
              @bridge.get(@bridge.global("navigator"), "clipboard"),
              "writeText",
            ),
          ) {
          @bridge.call(
            @bridge.call(
              @bridge.get(@bridge.global("navigator"), "clipboard"),
              "writeText",
              [v_text],
            ),
            "catch",
            [v_fallback],
          )
          |> ignore
        } else {
          @bridge.invoke(v_fallback, []) |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(text)],
    ),
  )
}

///|
#cfg(not(target="js"))
fn browser_copy_text_to_clipboard(_text : String) -> Unit {
  ()
}

///|
fn copy_text_to_clipboard_cmd(text : String) -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => browser_copy_text_to_clipboard(text), kind=AfterRender)
}

///|
#cfg(target="js")
fn browser_pick_import_files() -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_read_file : @bridge.V = @bridge.value((
          v_file : @bridge.V,
          v_source : @bridge.V,
        ) => {
          @bridge.promise(() => {
            let v_text_like : @bridge.V = @bridge.alternative(
              @bridge.checked_call(@bridge.get(v_file, "type"), "startsWith", [
                @bridge.value("text/"),
              ]),
              () => {
                @bridge.checked_call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value(
                      "\\.(md|txt|json|mbt|js|ts|tsx|jsx|css|html|xml|yaml|yml|toml|csv)$",
                    ),
                    @bridge.value("i"),
                  ]),
                  "test",
                  [@bridge.get(v_file, "name")],
                )
              },
            )
            let v_content : @bridge.V = if @bridge.truth(v_text_like) {
              @bridge.resolve(@bridge.checked_call(v_file, "text", []))
            } else {
              @bridge.resolve(
                @bridge.checked_construct(@bridge.global("Promise"), [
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
                          @bridge.or_else(@bridge.get(v_reader, "error"), () => {
                            @bridge.construct(@bridge.global("Error"), [
                              @bridge.value("Failed to read file"),
                            ])
                          }),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.put(
                      v_reader,
                      "onload",
                      @bridge.value(() => {
                        @bridge.invoke(v_resolve, [
                          @bridge.invoke(@bridge.global("String"), [
                            @bridge.or_else(@bridge.get(v_reader, "result"), () => {
                              @bridge.value("")
                            }),
                          ]),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.call(v_reader, "readAsDataURL", [v_file]) |> ignore
                    @bridge.missing
                  }),
                ]),
              )
            }
            return @bridge.object([
              (
                "id",
                @bridge.value(
                  "" +
                  @bridge.text(v_source) +
                  ":" +
                  @bridge.text(
                    @bridge.alternative(
                      @bridge.get(v_file, "webkitRelativePath"),
                      () => @bridge.get(v_file, "name"),
                    ),
                  ) +
                  ":" +
                  @bridge.text(@bridge.get(v_file, "size")) +
                  ":" +
                  @bridge.text(@bridge.get(v_file, "lastModified")) +
                  "",
                ),
              ),
              (
                "name",
                @bridge.alternative(@bridge.get(v_file, "name"), () => {
                  @bridge.value("pasted-file")
                }),
              ),
              (
                "relative_path",
                @bridge.alternative(@bridge.get(v_file, "webkitRelativePath"), () => {
                  @bridge.value("")
                }),
              ),
              (
                "media_type",
                @bridge.alternative(@bridge.get(v_file, "type"), () => {
                  @bridge.value("application/octet-stream")
                }),
              ),
              ("content", v_content),
              ("source", v_source),
            ])
          })
        })
        match
          @bridge.attempt_async(() => {
            let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_input : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("input")],
            )
            @bridge.put(v_input, "type", @bridge.value("file")) |> ignore
            @bridge.put(v_input, "multiple", @bridge.value(true)) |> ignore
            v_files.val = @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.put(
                    v_input,
                    "onchange",
                    @bridge.value(() => {
                      @bridge.invoke(v_resolve, [
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.alternative(@bridge.get(v_input, "files"), () => {
                            @bridge.list([])
                          }),
                        ]),
                      ])
                    }),
                  )
                  |> ignore
                  @bridge.call(v_input, "click", []) |> ignore
                  @bridge.missing
                }),
              ]),
            )
            let v_loaded : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "all", [
                @bridge.checked_call(v_files.val, "map", [
                  @bridge.value((v_file : @bridge.V) => {
                    @bridge.invoke(v_read_file, [
                      v_file,
                      @bridge.value("picker"),
                    ])
                  }),
                ]),
              ]),
            )
            return Some(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  ("files", v_loaded),
                ]),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("ok", @bridge.value(false)),
                ("files", @bridge.list([])),
                (
                  "error",
                  @bridge.checked_invoke(@bridge.global("String"), [v_error]),
                ),
              ]),
            ])
          }
        }
        @bridge.missing
      })
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn browser_pick_library_folder() -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_bridge : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "lepusa",
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_bridge)), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(@bridge.get(v_bridge, "invoke"))),
                  @bridge.value("function"),
                ),
              )
            }),
          ) {
          return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("ok", @bridge.value(false)),
              ("path", @bridge.value("")),
              ("cancelled", @bridge.value(false)),
              (
                "error",
                @bridge.value(
                  "Choose library folder is available in the desktop app",
                ),
              ),
            ]),
          ])
        }
        match
          @bridge.attempt_async(() => {
            let v_cancelled : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
            let mut v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_bridge, "invoke", [
                @bridge.value("fileDialog.openDirectory"),
                @bridge.object([]),
              ]),
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(v_response)),
                    @bridge.value("string"),
                  ),
                ),
              ) {
              ({
                v_response = @bridge.checked_call(
                  @bridge.global("JSON"),
                  "parse",
                  [v_response],
                )
                v_response
              })
              |> ignore
            }
            v_cancelled.val = @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_response, "cancelled"),
                  @bridge.value(true),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_response, "status"),
                    @bridge.value("cancelled"),
                  ),
                )
              },
            )
            v_path.val = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(@bridge.get(v_response, "path"))),
                    @bridge.value("string"),
                  ),
                ),
              ) {
              @bridge.checked_call(@bridge.get(v_response, "path"), "trim", [])
            } else {
              @bridge.value("")
            }
            return Some(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  (
                    "ok",
                    @bridge.and_then(
                      @bridge.value(!@bridge.truth(v_cancelled.val)),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_path.val, "length"),
                            @bridge.value(0),
                            ">",
                          ),
                        )
                      },
                    ),
                  ),
                  ("path", v_path.val),
                  ("cancelled", v_cancelled.val),
                  (
                    "error",
                    if @bridge.truth(
                        @bridge.alternative(v_cancelled.val, () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_path.val, "length"),
                              @bridge.value(0),
                              ">",
                            ),
                          )
                        }),
                      ) {
                      @bridge.value("")
                    } else {
                      @bridge.value(
                        "The desktop folder picker did not return a folder",
                      )
                    },
                  ),
                ]),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("ok", @bridge.value(false)),
                ("path", @bridge.value("")),
                ("cancelled", @bridge.value(false)),
                (
                  "error",
                  @bridge.value(
                    "Could not choose a library folder: " +
                    @bridge.text(
                      @bridge.checked_invoke(@bridge.global("String"), [v_error]),
                    ) +
                    "",
                  ),
                ),
              ]),
            ])
          }
        }
        @bridge.missing
      })
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn browser_pick_import_folder() -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_read_file : @bridge.V = @bridge.value((
          v_file : @bridge.V,
          v_source : @bridge.V,
        ) => {
          @bridge.promise(() => {
            let v_text_like : @bridge.V = @bridge.alternative(
              @bridge.checked_call(@bridge.get(v_file, "type"), "startsWith", [
                @bridge.value("text/"),
              ]),
              () => {
                @bridge.checked_call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value(
                      "\\.(md|txt|json|mbt|js|ts|tsx|jsx|css|html|xml|yaml|yml|toml|csv)$",
                    ),
                    @bridge.value("i"),
                  ]),
                  "test",
                  [@bridge.get(v_file, "name")],
                )
              },
            )
            let v_content : @bridge.V = if @bridge.truth(v_text_like) {
              @bridge.resolve(@bridge.checked_call(v_file, "text", []))
            } else {
              @bridge.resolve(
                @bridge.checked_construct(@bridge.global("Promise"), [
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
                          @bridge.or_else(@bridge.get(v_reader, "error"), () => {
                            @bridge.construct(@bridge.global("Error"), [
                              @bridge.value("Failed to read file"),
                            ])
                          }),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.put(
                      v_reader,
                      "onload",
                      @bridge.value(() => {
                        @bridge.invoke(v_resolve, [
                          @bridge.invoke(@bridge.global("String"), [
                            @bridge.or_else(@bridge.get(v_reader, "result"), () => {
                              @bridge.value("")
                            }),
                          ]),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.call(v_reader, "readAsDataURL", [v_file]) |> ignore
                    @bridge.missing
                  }),
                ]),
              )
            }
            return @bridge.object([
              (
                "id",
                @bridge.value(
                  "" +
                  @bridge.text(v_source) +
                  ":" +
                  @bridge.text(
                    @bridge.alternative(
                      @bridge.get(v_file, "webkitRelativePath"),
                      () => @bridge.get(v_file, "name"),
                    ),
                  ) +
                  ":" +
                  @bridge.text(@bridge.get(v_file, "size")) +
                  ":" +
                  @bridge.text(@bridge.get(v_file, "lastModified")) +
                  "",
                ),
              ),
              (
                "name",
                @bridge.alternative(@bridge.get(v_file, "name"), () => {
                  @bridge.value("pasted-file")
                }),
              ),
              (
                "relative_path",
                @bridge.alternative(@bridge.get(v_file, "webkitRelativePath"), () => {
                  @bridge.value("")
                }),
              ),
              (
                "media_type",
                @bridge.alternative(@bridge.get(v_file, "type"), () => {
                  @bridge.value("application/octet-stream")
                }),
              ),
              ("content", v_content),
              ("source", v_source),
            ])
          })
        })
        match
          @bridge.attempt_async(() => {
            let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_input : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("input")],
            )
            @bridge.put(v_input, "type", @bridge.value("file")) |> ignore
            @bridge.put(v_input, "multiple", @bridge.value(true)) |> ignore
            @bridge.put(v_input, "webkitdirectory", @bridge.value(true))
            |> ignore
            @bridge.checked_call(v_input, "setAttribute", [
              @bridge.value("webkitdirectory"),
              @bridge.value(""),
            ])
            |> ignore
            v_files.val = @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.put(
                    v_input,
                    "onchange",
                    @bridge.value(() => {
                      @bridge.invoke(v_resolve, [
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.alternative(@bridge.get(v_input, "files"), () => {
                            @bridge.list([])
                          }),
                        ]),
                      ])
                    }),
                  )
                  |> ignore
                  @bridge.call(v_input, "click", []) |> ignore
                  @bridge.missing
                }),
              ]),
            )
            let v_loaded : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "all", [
                @bridge.checked_call(v_files.val, "map", [
                  @bridge.value((v_file : @bridge.V) => {
                    @bridge.invoke(v_read_file, [
                      v_file,
                      @bridge.value("folder-picker"),
                    ])
                  }),
                ]),
              ]),
            )
            return Some(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  ("files", v_loaded),
                ]),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("ok", @bridge.value(false)),
                ("files", @bridge.list([])),
                (
                  "error",
                  @bridge.checked_invoke(@bridge.global("String"), [v_error]),
                ),
              ]),
            ])
          }
        }
        @bridge.missing
      })
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn browser_pick_moonbook_archive() -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_read_file : @bridge.V = @bridge.value((v_file : @bridge.V) => {
          @bridge.promise(() => {
            let v_content : @bridge.V = @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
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
                        @bridge.or_else(@bridge.get(v_reader, "error"), () => {
                          @bridge.construct(@bridge.global("Error"), [
                            @bridge.value("Failed to read archive"),
                          ])
                        }),
                      ])
                    }),
                  )
                  |> ignore
                  @bridge.put(
                    v_reader,
                    "onload",
                    @bridge.value(() => {
                      @bridge.invoke(v_resolve, [
                        @bridge.invoke(@bridge.global("String"), [
                          @bridge.or_else(@bridge.get(v_reader, "result"), () => {
                            @bridge.value("")
                          }),
                        ]),
                      ])
                    }),
                  )
                  |> ignore
                  @bridge.call(v_reader, "readAsDataURL", [v_file]) |> ignore
                  @bridge.missing
                }),
              ]),
            )
            return @bridge.object([
              (
                "id",
                @bridge.value(
                  "moonbook-archive:" +
                  @bridge.text(@bridge.get(v_file, "name")) +
                  ":" +
                  @bridge.text(@bridge.get(v_file, "size")) +
                  ":" +
                  @bridge.text(@bridge.get(v_file, "lastModified")) +
                  "",
                ),
              ),
              (
                "name",
                @bridge.alternative(@bridge.get(v_file, "name"), () => {
                  @bridge.value("moonbook.zip")
                }),
              ),
              ("relative_path", @bridge.value("")),
              (
                "media_type",
                @bridge.alternative(@bridge.get(v_file, "type"), () => {
                  @bridge.value("application/zip")
                }),
              ),
              ("content", v_content),
              ("source", @bridge.value("moonbook-archive-picker")),
            ])
          })
        })
        match
          @bridge.attempt_async(() => {
            let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_input : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("input")],
            )
            @bridge.put(v_input, "type", @bridge.value("file")) |> ignore
            @bridge.put(
              v_input,
              "accept",
              @bridge.value(".zip,application/zip,application/x-zip-compressed"),
            )
            |> ignore
            v_files.val = @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.put(
                    v_input,
                    "onchange",
                    @bridge.value(() => {
                      @bridge.invoke(v_resolve, [
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.alternative(@bridge.get(v_input, "files"), () => {
                            @bridge.list([])
                          }),
                        ]),
                      ])
                    }),
                  )
                  |> ignore
                  @bridge.call(v_input, "click", []) |> ignore
                  @bridge.missing
                }),
              ]),
            )
            let v_file : @bridge.V = @bridge.get(
              v_files.val,
              @bridge.text(@bridge.value(0)),
            )
            let v_loaded : @bridge.V = if @bridge.truth(v_file) {
              @bridge.list([
                @bridge.resolve(@bridge.checked_invoke(v_read_file, [v_file])),
              ])
            } else {
              @bridge.list([])
            }
            return Some(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  ("files", v_loaded),
                ]),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("ok", @bridge.value(false)),
                ("files", @bridge.list([])),
                (
                  "error",
                  @bridge.checked_invoke(@bridge.global("String"), [v_error]),
                ),
              ]),
            ])
          }
        }
        @bridge.missing
      })
    }),
    [],
  ).cast()
}

///|
#cfg(target="js")
fn browser_install_import_capture(deliver : (String) -> Unit) -> Unit {
  @bridge.invoke(
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.put(
        @bridge.global("window"),
        "__moondeskImportState",
        @bridge.alternative(
          @bridge.get(@bridge.global("window"), "__moondeskImportState"),
          () => {
            @bridge.object([
              ("installed", @bridge.value(false)),
              ("queue", @bridge.list([])),
            ])
          },
        ),
      )
      // Replace the receiver on re-bootstrap without adding another drop or
      // paste listener. The queue is drained once per batch in every mode.
      @bridge.put(v_state, "deliver", @bridge.value(deliver)) |> ignore
      let v_notify : @bridge.V = @bridge.value(() => {
        @bridge.invoke(@bridge.global("queueMicrotask"), [
          @bridge.value(() => {
            let queue = @bridge.get(v_state, "queue")
            let count = @bridge.get(queue, "length")
            if @bridge.truth(count) {
              let files = @bridge.call(queue, "splice", [
                @bridge.value(0),
                count,
              ])
              let batch = @bridge.object([
                ("ok", @bridge.value(true)),
                ("files", files),
              ])
              @bridge.invoke(@bridge.get(v_state, "deliver"), [
                @bridge.call(@bridge.global("JSON"), "stringify", [batch]),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
      })
      let v_read_file : @bridge.V = @bridge.value((
        v_file : @bridge.V,
        v_source : @bridge.V,
      ) => {
        @bridge.promise(() => {
          let v_text_like : @bridge.V = @bridge.alternative(
            @bridge.checked_call(@bridge.get(v_file, "type"), "startsWith", [
              @bridge.value("text/"),
            ]),
            () => {
              @bridge.checked_call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value(
                    "\\.(md|txt|json|mbt|js|ts|tsx|jsx|css|html|xml|yaml|yml|toml|csv)$",
                  ),
                  @bridge.value("i"),
                ]),
                "test",
                [@bridge.get(v_file, "name")],
              )
            },
          )
          let v_content : @bridge.V = if @bridge.truth(v_text_like) {
            @bridge.resolve(@bridge.checked_call(v_file, "text", []))
          } else {
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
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
                        @bridge.or_else(@bridge.get(v_reader, "error"), () => {
                          @bridge.construct(@bridge.global("Error"), [
                            @bridge.value("Failed to read local file"),
                          ])
                        }),
                      ])
                    }),
                  )
                  |> ignore
                  @bridge.put(
                    v_reader,
                    "onload",
                    @bridge.value(() => {
                      @bridge.invoke(v_resolve, [
                        @bridge.invoke(@bridge.global("String"), [
                          @bridge.or_else(@bridge.get(v_reader, "result"), () => {
                            @bridge.value("")
                          }),
                        ]),
                      ])
                    }),
                  )
                  |> ignore
                  @bridge.call(v_reader, "readAsDataURL", [v_file]) |> ignore
                  @bridge.missing
                }),
              ]),
            )
          }
          return @bridge.object([
            (
              "id",
              @bridge.value(
                "" +
                @bridge.text(v_source) +
                ":" +
                @bridge.text(
                  @bridge.alternative(
                    @bridge.get(v_file, "webkitRelativePath"),
                    () => @bridge.get(v_file, "name"),
                  ),
                ) +
                ":" +
                @bridge.text(@bridge.get(v_file, "size")) +
                ":" +
                @bridge.text(@bridge.get(v_file, "lastModified")) +
                "",
              ),
            ),
            (
              "name",
              @bridge.alternative(@bridge.get(v_file, "name"), () => {
                @bridge.value(
                  "" +
                  @bridge.text(v_source) +
                  "-image-" +
                  @bridge.text(
                    @bridge.checked_call(@bridge.global("Date"), "now", []),
                  ) +
                  ".png",
                )
              }),
            ),
            (
              "relative_path",
              @bridge.alternative(@bridge.get(v_file, "webkitRelativePath"), () => {
                @bridge.value("")
              }),
            ),
            (
              "media_type",
              @bridge.alternative(@bridge.get(v_file, "type"), () => {
                @bridge.value("application/octet-stream")
              }),
            ),
            ("content", v_content),
            ("source", v_source),
          ])
        })
      })
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "installed"))),
        ) {
        let v_stop : @bridge.V = @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(v_event, "stopPropagation", []) |> ignore
          @bridge.missing
        })
        @bridge.call(@bridge.global("window"), "addEventListener", [
          @bridge.value("dragover"),
          v_stop,
        ])
        |> ignore
        @bridge.call(@bridge.global("window"), "addEventListener", [
          @bridge.value("drop"),
          @bridge.value((v_event : @bridge.V) => {
            let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
            @bridge.invoke(v_stop, [v_event]) |> ignore
            v_files.val = @bridge.call(@bridge.global("Array"), "from", [
              @bridge.alternative(
                @bridge.get(@bridge.get(v_event, "dataTransfer"), "files"),
                () => @bridge.list([]),
              ),
            ])
            @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.global("Promise"), "all", [
                  @bridge.call(v_files.val, "map", [
                    @bridge.value((v_file : @bridge.V) => {
                      @bridge.invoke(v_read_file, [
                        v_file,
                        @bridge.value("drop"),
                      ])
                    }),
                  ]),
                ]),
                "then",
                [
                  @bridge.value((v_loaded : @bridge.V) => {
                    if @bridge.truth(
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.value(
                                @bridge.kind(
                                  @bridge.get(
                                    @bridge.global("globalThis"),
                                    "__moondeskCapturedFilesReady",
                                  ),
                                ),
                              ),
                              @bridge.value("function"),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.call(
                                  @bridge.global("globalThis"),
                                  "__moondeskCapturedFilesReady",
                                  [v_loaded],
                                ),
                                @bridge.value(false),
                              ),
                            )
                          },
                        ),
                      ) {

                    } else {
                      @bridge.call(
                        @bridge.get(v_state, "queue"),
                        "push",
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            v_loaded,
                          ]),
                        ]),
                      )
                      |> ignore
                      @bridge.invoke(v_notify, []) |> ignore
                    }
                    @bridge.missing
                  }),
                ],
              ),
              "catch",
              [
                @bridge.value((v_error : @bridge.V) => {
                  @bridge.call(@bridge.get(v_state, "queue"), "push", [
                    @bridge.object([
                      (
                        "id",
                        @bridge.value(
                          "drop-error:" +
                          @bridge.text(
                            @bridge.call(@bridge.global("Date"), "now", []),
                          ) +
                          "",
                        ),
                      ),
                      ("name", @bridge.value("drop-error.txt")),
                      ("media_type", @bridge.value("text/plain")),
                      (
                        "content",
                        @bridge.invoke(@bridge.global("String"), [v_error]),
                      ),
                      ("source", @bridge.value("drop")),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_notify, []) |> ignore
                  @bridge.missing
                }),
              ],
            )
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(@bridge.global("window"), "addEventListener", [
          @bridge.value("paste"),
          @bridge.value((v_event : @bridge.V) => {
            let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
            v_files.val = @bridge.call(@bridge.global("Array"), "from", [
              @bridge.alternative(
                @bridge.get(@bridge.get(v_event, "clipboardData"), "files"),
                () => @bridge.list([]),
              ),
            ])
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_files.val, "length"),
                    @bridge.value(0),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.global("Promise"), "all", [
                  @bridge.call(v_files.val, "map", [
                    @bridge.value((v_file : @bridge.V) => {
                      @bridge.invoke(v_read_file, [
                        v_file,
                        @bridge.value("paste"),
                      ])
                    }),
                  ]),
                ]),
                "then",
                [
                  @bridge.value((v_loaded : @bridge.V) => {
                    if @bridge.truth(
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.value(
                                @bridge.kind(
                                  @bridge.get(
                                    @bridge.global("globalThis"),
                                    "__moondeskCapturedFilesReady",
                                  ),
                                ),
                              ),
                              @bridge.value("function"),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.call(
                                  @bridge.global("globalThis"),
                                  "__moondeskCapturedFilesReady",
                                  [v_loaded],
                                ),
                                @bridge.value(false),
                              ),
                            )
                          },
                        ),
                      ) {

                    } else {
                      @bridge.call(
                        @bridge.get(v_state, "queue"),
                        "push",
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            v_loaded,
                          ]),
                        ]),
                      )
                      |> ignore
                      @bridge.invoke(v_notify, []) |> ignore
                    }
                    @bridge.missing
                  }),
                ],
              ),
              "catch",
              [
                @bridge.value((v_error : @bridge.V) => {
                  @bridge.call(@bridge.get(v_state, "queue"), "push", [
                    @bridge.object([
                      (
                        "id",
                        @bridge.value(
                          "paste-error:" +
                          @bridge.text(
                            @bridge.call(@bridge.global("Date"), "now", []),
                          ) +
                          "",
                        ),
                      ),
                      ("name", @bridge.value("paste-error.txt")),
                      ("media_type", @bridge.value("text/plain")),
                      (
                        "content",
                        @bridge.invoke(@bridge.global("String"), [v_error]),
                      ),
                      ("source", @bridge.value("paste")),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_notify, []) |> ignore
                  @bridge.missing
                }),
              ],
            )
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.put(v_state, "installed", @bridge.value(true)) |> ignore
      }
      @bridge.missing
    }),
    [],
  )
  |> ignore
}

///|
fn notify_cmd(title : String, body : String) -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => send_browser_notification(title, body), kind=AfterRender)
}

///|
fn parse_browser_import_batch(
  text : String,
) -> Result[Array[LocalImportFile], String] {
  if text.trim().to_owned() == "" {
    return Ok([])
  }
  let json = @json.parse(text) catch {
    error => return Err("Failed to parse local import wrapper: \{error}")
  }
  let payload : BrowserLocalImportBatch = @json.from_json(json) catch {
    error => return Err("Failed to parse local import batch: \{error}")
  }
  match payload.error {
    Some(error) => Err(error)
    None =>
      if payload.ok {
        Ok(payload.files)
      } else {
        Err("Local file import failed")
      }
  }
}

///|
#derive(FromJson)
priv struct BrowserLibrarySelection {
  ok : Bool
  path : String
  cancelled : Bool
  error : String
}

///|
fn parse_browser_library_selection(text : String) -> Result[String, String] {
  let json = @json.parse(text) catch {
    error => return Err("Failed to read the selected library folder: \{error}")
  }
  let selection : BrowserLibrarySelection = @json.from_json(json) catch {
    error => return Err("Invalid library folder response: \{error}")
  }
  if selection.cancelled {
    Ok("")
  } else if selection.ok && selection.path.trim().to_owned() != "" {
    Ok(selection.path)
  } else if selection.error != "" {
    Err(selection.error)
  } else {
    Err("The desktop folder picker did not return a folder")
  }
}

///|
fn pick_library_folder_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @rabbita.perform(fn(result) { dispatch(LibraryFolderPicked(result)) }, async fn() noraise {
    let text : String = browser_pick_library_folder().wait().cast() catch {
        error => return Err("Could not choose a library folder: \{error}")
      }
    parse_browser_library_selection(text)
  })
}

///|
fn pick_import_files_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @rabbita.perform(fn(result) { dispatch(LocalFilesPicked(result)) }, async fn() noraise {
    let text : String = browser_pick_import_files().wait().cast() catch {
        error => return Err("Failed to read local files: \{error}")
      }
    parse_browser_import_batch(text)
  })
}

///|
fn pick_import_folder_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @rabbita.perform(fn(result) { dispatch(LocalFilesPicked(result)) }, async fn() noraise {
    let text : String = browser_pick_import_folder().wait().cast() catch {
        error => return Err("Failed to read local folder: \{error}")
      }
    parse_browser_import_batch(text)
  })
}

///|
fn pick_moonbook_folder_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @rabbita.perform(fn(result) { dispatch(LocalMoonBookFolderPicked(result)) }, async fn() noraise {
    let text : String = browser_pick_import_folder().wait().cast() catch {
        error => return Err("Failed to read MoonBook folder: \{error}")
      }
    parse_browser_import_batch(text)
  })
}

///|
fn pick_moonbook_archive_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @rabbita.perform(
    fn(result) { dispatch(LocalMoonBookArchivePicked(result)) },
    async fn() noraise {
      let text : String = browser_pick_moonbook_archive().wait().cast() catch {
          error => return Err("Failed to read MoonBook archive: \{error}")
        }
      match parse_browser_import_batch(text) {
        Ok(files) =>
          if files.length() == 0 {
            Err("No archive selected")
          } else {
            Ok(files[0])
          }
        Err(error) => Err(error)
      }
    },
  )
}

///|
fn install_import_capture_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @cmd.custom_cmd(
    scheduler => {
      browser_install_import_capture(batch => {
        scheduler.add(
          dispatch(LocalFilesPicked(parse_browser_import_batch(batch))),
        )
      })
    },
    kind=AfterRender,
  )
}
