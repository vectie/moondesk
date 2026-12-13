///|
/// ui/rabbita-desk/mooncode-browser-evidence-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__e_v_i_d_e_n_c_e__p_r_o_t_o_c_o_l : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__h_o_s_t__p_r_o_t_o_c_o_l : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__p_r_e_v_i_e_w__p_r_o_t_o_c_o_l : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_moon_code_browser_evidence_request_id : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_moon_code_browser_evidence_payload : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_apply_moon_code_browser_evidence_status : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_ensure_moon_code_browser_evidence_shell : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_install_moon_code_browser_evidence : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  v_moon_code_browser_evidence_request_id.val = @bridge.value(() => {
    return @bridge.alternative(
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
    )
  })
  v_moon_code_browser_evidence_payload.val = @bridge.value((
    v_root : @bridge.V,
    v_data : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_console_text : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("")
    })
    let v_runtime_text : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value("")
    })
    let v_resources : Ref[@bridge.V] = Ref(@bridge.missing)
    v_resources.val = if @bridge.truth(
        @bridge.call(@bridge.global("Array"), "isArray", [
          @bridge.get(v_data, "resources"),
        ]),
      ) {
      @bridge.call(@bridge.get(v_data, "resources"), "map", [
        @bridge.global("String"),
      ])
    } else {
      @bridge.list([])
    }
    return @bridge.object([
      ("protocol", v__e_v_i_d_e_n_c_e__p_r_o_t_o_c_o_l.val),
      (
        "request_id",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(
            @bridge.get(@bridge.get(v_root, "dataset"), "evidenceRequestId"),
            () => @bridge.value(""),
          ),
        ]),
      ),
      (
        "source_path",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(
            @bridge.get(@bridge.get(v_root, "dataset"), "sourcePath"),
            () => @bridge.value(""),
          ),
        ]),
      ),
      (
        "accessibility",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(@bridge.get(v_data, "accessibility"), () => {
            @bridge.value("")
          }),
        ]),
      ),
      ("resources", v_resources.val),
      (
        "console",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(v_console_text, () => @bridge.value("")),
        ]),
      ),
      (
        "runtime",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(v_runtime_text, () => @bridge.value("")),
        ]),
      ),
    ])
  })
  v_apply_moon_code_browser_evidence_status.val = @bridge.value((
    v_panel : @bridge.V,
    v_status : @bridge.V,
    v_detail : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                  "isPrototypeOf",
                  [v_panel],
                ),
              ),
            ),
            () => @bridge.value(!@bridge.truth(v_detail)),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_detail, "protocol"),
                v__h_o_s_t__p_r_o_t_o_c_o_l.val,
              ),
            )
          },
        ),
      ) {
      return @bridge.value(false)
    }
    let v_persisted : @bridge.V = @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_detail, "state"),
                @bridge.value("persisted"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.kind(@bridge.get(v_detail, "hostReceiptId")),
                  ),
                  @bridge.value("string"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_detail, "hostReceiptId"), "length"),
                @bridge.value(0),
                ">",
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(@bridge.get(v_detail, "evidenceRef"))),
              @bridge.value("string"),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.get(@bridge.get(v_detail, "evidenceRef"), "length"),
            @bridge.value(0),
            ">",
          ),
        )
      },
    )
    if @bridge.truth(v_persisted) {
      @bridge.put(
        @bridge.get(v_panel, "dataset"),
        "evidenceState",
        @bridge.value("persisted"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_panel, "dataset"),
        "hostReceiptId",
        @bridge.get(v_detail, "hostReceiptId"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_panel, "dataset"),
        "evidenceRef",
        @bridge.get(v_detail, "evidenceRef"),
      )
      |> ignore
      if @bridge.truth(v_status) {
        @bridge.put(
          v_status,
          "textContent",
          @bridge.value("Evidence persisted · awaiting Bookkeeper review"),
        )
        |> ignore
      }
      return @bridge.value(true)
    }
    @bridge.put(
      @bridge.get(v_panel, "dataset"),
      "evidenceState",
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_detail, "state"),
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
    @bridge.remove(@bridge.get(v_panel, "dataset"), "hostReceiptId") |> ignore
    @bridge.remove(@bridge.get(v_panel, "dataset"), "evidenceRef") |> ignore
    if @bridge.truth(v_status) {
      @bridge.put(
        v_status,
        "textContent",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_detail, "state"),
                @bridge.value("failed"),
              ),
            ),
          ) {
          @bridge.value(
            "Evidence not persisted" +
            @bridge.text(
              if @bridge.truth(@bridge.get(v_detail, "reason")) {
                @bridge.value(
                  " · " + @bridge.text(@bridge.get(v_detail, "reason")) + "",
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
    return @bridge.value(false)
  })
  v_ensure_moon_code_browser_evidence_shell.val = @bridge.value((
    v_panel : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.call(v_panel, "querySelector", [
          @bridge.value(
            "[data-testid=\"mooncode-developer-browser-prepare-evidence\"]",
          ),
        ]),
      ) {
      return @bridge.missing
    }
    let v_statusbar : @bridge.V = @bridge.call(v_panel, "querySelector", [
      @bridge.value(".mooncode-developer-browser-statusbar"),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_statusbar],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.call(v_statusbar, "insertAdjacentHTML", [
      @bridge.value("beforeend"),
      @bridge.value(
        "<button class=\"mooncode-developer-browser-button\" type=\"button\" data-testid=\"mooncode-developer-browser-prepare-evidence\" data-developer-browser-evidence=\"prepare\" disabled>Prepare evidence</button>",
      ),
    ])
    |> ignore
    @bridge.call(v_statusbar, "insertAdjacentHTML", [
      @bridge.value("afterend"),
      @bridge.value(
        "\n    <div class=\"mooncode-developer-browser-evidence\" data-evidence-state=\"not-persisted\">\n      <span data-testid=\"mooncode-developer-browser-evidence-status\" role=\"status\" aria-live=\"polite\">Evidence not prepared</span>\n      <details data-testid=\"mooncode-developer-browser-diagnostics\">\n        <summary>Diagnostics</summary>\n        <div class=\"mooncode-developer-browser-diagnostics-grid\">\n          <section><strong>Console</strong><pre data-testid=\"mooncode-developer-browser-console\">No console output observed</pre></section>\n          <section><strong>Runtime</strong><pre data-testid=\"mooncode-developer-browser-runtime\">No runtime errors observed</pre></section>\n          <section><strong>Network</strong><pre data-testid=\"mooncode-developer-browser-network\">No resources recorded</pre></section>\n          <section><strong>Accessibility</strong><pre data-testid=\"mooncode-developer-browser-accessibility\">Prepare evidence to inspect semantics</pre></section>\n        </div>\n      </details>\n    </div>",
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_install_moon_code_browser_evidence.val = @bridge.value((v_root : @bridge.V) => {
    let v_observer : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_root],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_panel : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-browser\"]"),
    ])
    let v_frame : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-browser-frame\"]"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("HTMLElement"), "prototype"),
                "isPrototypeOf",
                [v_panel],
              ),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("HTMLIFrameElement"), "prototype"),
                  "isPrototypeOf",
                  [v_frame],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    @bridge.method_if(v_root, "__moonCodeBrowserEvidenceCleanup", []) |> ignore
    @bridge.invoke(v_ensure_moon_code_browser_evidence_shell.val, [v_panel])
    |> ignore
    let v_prepare : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value(
        "[data-testid=\"mooncode-developer-browser-prepare-evidence\"]",
      ),
    ])
    let v_status : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value(
        "[data-testid=\"mooncode-developer-browser-evidence-status\"]",
      ),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLButtonElement"), "prototype"),
              "isPrototypeOf",
              [v_prepare],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.get(v_root, "dataset"),
      "browserEvidenceInstalled",
      @bridge.value("true"),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_panel, "dataset"),
      "evidenceState",
      @bridge.value("not-persisted"),
    )
    |> ignore
    @bridge.put(v_prepare, "disabled", @bridge.value(true)) |> ignore
    @bridge.remove(@bridge.get(v_prepare, "dataset"), "evidenceReady") |> ignore
    let v_console_out : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-browser-console\"]"),
    ])
    let v_runtime_out : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-browser-runtime\"]"),
    ])
    let v_network_out : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-browser-network\"]"),
    ])
    let v_accessibility_out : @bridge.V = @bridge.call(
      v_root,
      "querySelector",
      [
        @bridge.value(
          "[data-testid=\"mooncode-developer-browser-accessibility\"]",
        ),
      ],
    )
    let v_controller : @bridge.V = @bridge.construct(
      @bridge.global("AbortController"),
      [],
    )
    let v_options : @bridge.V = @bridge.object([
      ("signal", @bridge.get(v_controller, "signal")),
    ])
    let mut v_preview_ready : @bridge.V = @bridge.value(false)
    let v_request_preview_ready : @bridge.V = @bridge.value(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.get(@bridge.get(v_controller, "signal"), "aborted"),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_frame, "contentWindow")),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_frame, "src"),
                  @bridge.value("about:blank"),
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      @bridge.call(@bridge.get(v_frame, "contentWindow"), "postMessage", [
        @bridge.object([
          ("protocol", v__p_r_e_v_i_e_w__p_r_o_t_o_c_o_l.val),
          ("type", @bridge.value("ready-request")),
        ]),
        @bridge.value("*"),
      ])
      |> ignore
      @bridge.missing
    })
    @bridge.call(v_prepare, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_preview_ready))) {
          if @bridge.truth(v_status) {
            @bridge.put(
              v_status,
              "textContent",
              @bridge.value("Waiting for the isolated preview"),
            )
            |> ignore
          }
          @bridge.invoke(v_request_preview_ready, []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@bridge.get(v_frame, "contentWindow")),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_frame, "src"),
                    @bridge.value("about:blank"),
                  ),
                )
              },
            ),
          ) {
          if @bridge.truth(v_status) {
            @bridge.put(
              v_status,
              "textContent",
              @bridge.value(
                "Open a workspace preview before preparing evidence",
              ),
            )
            |> ignore
          }
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.get(v_root, "dataset"), "sourcePath"),
                  ),
                )
              },
            ),
          ) {
          if @bridge.truth(v_status) {
            @bridge.put(
              v_status,
              "textContent",
              @bridge.value("Evidence requires a workspace-backed preview"),
            )
            |> ignore
          }
          return @bridge.missing
        }
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "evidenceRequestId",
          @bridge.invoke(v_moon_code_browser_evidence_request_id.val, []),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_panel, "dataset"),
          "evidenceState",
          @bridge.value("prepared"),
        )
        |> ignore
        @bridge.remove(@bridge.get(v_panel, "dataset"), "evidenceRef") |> ignore
        @bridge.remove(@bridge.get(v_panel, "dataset"), "hostReceiptId")
        |> ignore
        if @bridge.truth(v_status) {
          @bridge.put(
            v_status,
            "textContent",
            @bridge.value("Preparing observations · not persisted"),
          )
          |> ignore
        }
        @bridge.call(@bridge.get(v_frame, "contentWindow"), "postMessage", [
          @bridge.object([
            ("protocol", v__p_r_e_v_i_e_w__p_r_o_t_o_c_o_l.val),
            ("type", @bridge.value("snapshot-request")),
          ]),
          @bridge.value("*"),
        ])
        |> ignore
        @bridge.missing
      }),
      v_options,
    ])
    |> ignore
    @bridge.call(@bridge.global("globalThis"), "addEventListener", [
      @bridge.value("message"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          let v_data : Ref[@bridge.V] = Ref(@bridge.missing)
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_event, "source"),
                  @bridge.get(v_frame, "contentWindow"),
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
                    v__p_r_e_v_i_e_w__p_r_o_t_o_c_o_l.val,
                  ),
                )
              }),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_data.val, "type"),
                  @bridge.value("ready"),
                ),
              ),
            ) {
            ({
              v_preview_ready = @bridge.value(true)
              v_preview_ready
            })
            |> ignore
            @bridge.put(v_prepare, "disabled", @bridge.value(false)) |> ignore
            @bridge.put(
              @bridge.get(v_prepare, "dataset"),
              "evidenceReady",
              @bridge.value("true"),
            )
            |> ignore
            if @bridge.truth(
                @bridge.and_then(v_status, () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_panel, "dataset"),
                        "evidenceState",
                      ),
                      @bridge.value("not-persisted"),
                    ),
                  )
                }),
              ) {
              @bridge.put(
                v_status,
                "textContent",
                @bridge.value("Preview ready · evidence not prepared"),
              )
              |> ignore
            }
            return @bridge.missing
          }
          if @bridge.truth(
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
            return @bridge.missing
          }
          if @bridge.truth(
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
              @bridge.checked_invoke(@bridge.global("String"), [
                @bridge.alternative(@bridge.get(v_data.val, "message"), () => {
                  @bridge.value("Runtime error")
                }),
              ]),
            )
            |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_data.val, "type"),
                  @bridge.value("snapshot"),
                ),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(v_network_out) {
            @bridge.put(
              v_network_out,
              "textContent",
              @bridge.alternative(
                @bridge.checked_call(
                  if @bridge.truth(
                      @bridge.checked_call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_data.val, "resources"),
                      ]),
                    ) {
                    @bridge.get(v_data.val, "resources")
                  } else {
                    @bridge.list([])
                  },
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
              @bridge.checked_invoke(@bridge.global("String"), [
                @bridge.alternative(@bridge.get(v_data.val, "accessibility"), () => {
                  @bridge.value("No accessibility summary")
                }),
              ]),
            )
            |> ignore
          }
          let v_payload : @bridge.V = @bridge.checked_invoke(
            v_moon_code_browser_evidence_payload.val,
            [
              v_root,
              v_data.val,
              @bridge.alternative(@bridge.get(v_console_out, "textContent"), () => {
                @bridge.value("")
              }),
              @bridge.alternative(@bridge.get(v_runtime_out, "textContent"), () => {
                @bridge.value("")
              }),
            ],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_payload, "request_id")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_payload, "source_path")),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(@bridge.get(v_root, "dataset"), "workspaceId"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(v_status) {
            @bridge.put(
              v_status,
              "textContent",
              @bridge.value(
                "Evidence request prepared · waiting for durable receipt",
              ),
            )
            |> ignore
          }
          match
            @bridge.attempt_async(() => {
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.global("fetch"), [
                  @bridge.value(
                    "/api/workspaces/" +
                    @bridge.text(
                      @bridge.checked_invoke(
                        @bridge.global("encodeURIComponent"),
                        [
                          @bridge.get(
                            @bridge.get(v_root, "dataset"),
                            "workspaceId",
                          ),
                        ],
                      ),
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
                      @bridge.checked_call(
                        @bridge.global("JSON"),
                        "stringify",
                        [v_payload],
                      ),
                    ),
                  ]),
                ]),
              )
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
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(v_receipt, "host_receipt_id"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_receipt, "evidence_ref")),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.alternative(@bridge.get(v_receipt, "message"), () => {
                        @bridge.value(
                          "HTTP " +
                          @bridge.text(@bridge.get(v_response, "status")) +
                          "",
                        )
                      }),
                    ]),
                  ),
                )
              }
              @bridge.checked_invoke(
                v_apply_moon_code_browser_evidence_status.val,
                [
                  v_panel,
                  v_status,
                  @bridge.object([
                    ("protocol", v__h_o_s_t__p_r_o_t_o_c_o_l.val),
                    ("state", @bridge.value("persisted")),
                    ("hostReceiptId", @bridge.get(v_receipt, "host_receipt_id")),
                    ("evidenceRef", @bridge.get(v_receipt, "evidence_ref")),
                  ]),
                ],
              )
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(
                v_apply_moon_code_browser_evidence_status.val,
                [
                  v_panel,
                  v_status,
                  @bridge.object([
                    ("protocol", v__h_o_s_t__p_r_o_t_o_c_o_l.val),
                    ("state", @bridge.value("failed")),
                    (
                      "reason",
                      @bridge.checked_invoke(@bridge.global("String"), [
                        @bridge.alternative(
                          @bridge.alternative(@bridge.get(v_error, "message"), () =>
                            v_error),
                          () => @bridge.value("persistence failed"),
                        ),
                      ]),
                    ),
                  ]),
                ],
              )
              |> ignore
            }
          }
          @bridge.missing
        })
      }),
      v_options,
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
        @bridge.invoke(v_apply_moon_code_browser_evidence_status.val, [
          v_panel,
          v_status,
          v_detail.val,
        ])
        |> ignore
        @bridge.missing
      }),
      v_options,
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
              @bridge.alternative(@bridge.value(!@bridge.truth(v_detail.val)), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_detail.val, "protocol"),
                    v__h_o_s_t__p_r_o_t_o_c_o_l.val,
                  ),
                )
              }),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_detail.val, "state"),
                    @bridge.value("restarted"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(
          @bridge.get(v_panel, "dataset"),
          "evidenceState",
          @bridge.value("not-persisted"),
        )
        |> ignore
        @bridge.remove(@bridge.get(v_panel, "dataset"), "evidenceRef") |> ignore
        @bridge.remove(@bridge.get(v_panel, "dataset"), "hostReceiptId")
        |> ignore
        if @bridge.truth(v_status) {
          @bridge.put(
            v_status,
            "textContent",
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.alternative(@bridge.get(v_detail.val, "label"), () => {
                  @bridge.value("Browser host restarted")
                }),
              ) +
              " · evidence not persisted",
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
      v_options,
    ])
    |> ignore
    @bridge.call(v_frame, "addEventListener", [
      @bridge.value("load"),
      @bridge.value(() => {
        ({
          v_preview_ready = @bridge.value(false)
          v_preview_ready
        })
        |> ignore
        @bridge.put(v_prepare, "disabled", @bridge.value(true)) |> ignore
        @bridge.remove(@bridge.get(v_prepare, "dataset"), "evidenceReady")
        |> ignore
        @bridge.invoke(v_request_preview_ready, []) |> ignore
        @bridge.invoke(@bridge.global("setTimeout"), [
          v_request_preview_ready,
          @bridge.value(50),
        ])
        |> ignore
        @bridge.missing
      }),
      v_options,
    ])
    |> ignore
    @bridge.invoke(v_request_preview_ready, []) |> ignore
    @bridge.invoke(@bridge.global("setTimeout"), [
      v_request_preview_ready,
      @bridge.value(50),
    ])
    |> ignore
    v_observer.val = @bridge.construct(@bridge.global("MutationObserver"), [
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(v_root, "isConnected")) {
          return @bridge.missing
        }
        @bridge.call(v_controller, "abort", []) |> ignore
        @bridge.call(v_observer.val, "disconnect", []) |> ignore
        @bridge.missing
      }),
    ])
    @bridge.call(v_observer.val, "observe", [
      @bridge.get(@bridge.global("document"), "documentElement"),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
      ]),
    ])
    |> ignore
    @bridge.put(
      v_root,
      "__moonCodeBrowserEvidenceCleanup",
      @bridge.value(() => {
        @bridge.put(v_prepare, "disabled", @bridge.value(true)) |> ignore
        @bridge.remove(@bridge.get(v_prepare, "dataset"), "evidenceReady")
        |> ignore
        @bridge.call(v_controller, "abort", []) |> ignore
        @bridge.call(v_observer.val, "disconnect", []) |> ignore
        @bridge.remove(v_root, "__moonCodeBrowserEvidenceCleanup") |> ignore
        @bridge.remove(
          @bridge.get(v_root, "dataset"),
          "browserEvidenceInstalled",
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.missing
  })
  v__e_v_i_d_e_n_c_e__p_r_o_t_o_c_o_l.val = @bridge.value(
    "moondesk-preview-evidence-v1",
  )
  v__h_o_s_t__p_r_o_t_o_c_o_l.val = @bridge.value("moondesk-browser-host-v1")
  v__p_r_e_v_i_e_w__p_r_o_t_o_c_o_l.val = @bridge.value("moondesk-preview-v1")
  @bridge.object([
    (
      "moonCodeBrowserEvidenceRequestId",
      v_moon_code_browser_evidence_request_id.val,
    ),
    ("moonCodeBrowserEvidencePayload", v_moon_code_browser_evidence_payload.val),
    (
      "applyMoonCodeBrowserEvidenceStatus",
      v_apply_moon_code_browser_evidence_status.val,
    ),
    ("installMoonCodeBrowserEvidence", v_install_moon_code_browser_evidence.val),
  ])
}
