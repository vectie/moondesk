///|
/// ui/rabbita-desk/bootstrap.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_app : @bridge.V = @bridge.call(
    @bridge.global("document"),
    "getElementById",
    [@bridge.value("app")],
  )
  if @bridge.truth(v_app) {
    @bridge.put(
      v_app,
      "innerHTML",
      @bridge.value(
        "\n    <div class=\"boot-shell\">\n      <div class=\"workspace-loading\" role=\"status\" aria-live=\"polite\">\n        <span class=\"workspace-loading-indicator\" aria-hidden=\"true\"></span>\n        <span>Loading workspace</span>\n      </div>\n    </div>\n  ",
      ),
    )
    |> ignore
  }
  let v_start_workspace : @bridge.V = @bridge.value(() => {
    ({
      @bridge.invoke(
        @bridge.get(bindings, "load:./quiet-controls-runtime.js"),
        [],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.invoke(
        @bridge.get(bindings, "load:./provider-connection-runtime.js"),
        [],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.invoke(@bridge.get(bindings, "load:./shell-runtime.js"), [])
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.invoke(
        @bridge.get(bindings, "load:./workspace-features-runtime.js"),
        [],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.invoke(
        @bridge.get(bindings, "load:./document-editing-runtime.js"),
        [],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.invoke(
        @bridge.get(bindings, "load:./mooncode-developer-tools-runtime.js"),
        [],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.invoke(
        @bridge.get(bindings, "load:./code-workbench-runtime.js"),
        [],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.call(
        @bridge.invoke(
          @bridge.get(bindings, "load:./workspace-columns-runtime.js"),
          [],
        ),
        "then",
        [
          @bridge.value((v_module : @bridge.V) => {
            @bridge.call(v_module, "installWorkspaceColumns", [])
          }),
        ],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.call(
        @bridge.invoke(
          @bridge.get(bindings, "load:./review-workflow-runtime.js"),
          [],
        ),
        "then",
        [
          @bridge.value((v_module : @bridge.V) => {
            @bridge.call(v_module, "installReviewWorkflow", [])
          }),
        ],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.invoke(
        @bridge.get(bindings, "load:./mooncode-setup-runtime.js"),
        [],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.call(
        @bridge.invoke(
          @bridge.get(bindings, "load:./mooncode-task-controls-runtime.js"),
          [],
        ),
        "then",
        [
          @bridge.value((v_module : @bridge.V) => {
            @bridge.call(v_module, "installMoonCodeTaskControls", [])
          }),
        ],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.invoke(
        @bridge.get(bindings, "load:./mooncode-calendar-runtime.js"),
        [],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.invoke(
        @bridge.get(bindings, "load:./mooncode-media-tools-runtime.js"),
        [],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    ({
      @bridge.call(
        @bridge.invoke(
          @bridge.get(bindings, "load:./workspace-motion-runtime.js"),
          [],
        ),
        "then",
        [
          @bridge.value((v_module : @bridge.V) => {
            @bridge.call(v_module, "installWorkspaceMotion", [])
          }),
        ],
      )
      |> ignore
      @bridge.missing
    })
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "requestWorkspaceFrame"), [
      @bridge.global("window"),
      @bridge.value(() => {
        ({
          @bridge.invoke(@bridge.get(bindings, "load:/main.js"), []) |> ignore
          @bridge.missing
        })
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  let v_show_handoff_progress : @bridge.V = @bridge.value((
    v_completed : @bridge.V,
    v_active : @bridge.V,
    v_detail : @bridge.V,
  ) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_app))) {
      return @bridge.missing
    }
    let mut v_panel : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("provider-handoff-progress")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_panel))) {
      @bridge.put(
        v_app,
        "innerHTML",
        @bridge.value(
          "\n      <div class=\"boot-shell\">\n        <div class=\"boot-panel handoff-panel\" id=\"provider-handoff-progress\">\n          <p class=\"eyebrow\">MoonDesk · LunaNexa</p>\n          <h1>Connecting your Code workspace</h1>\n          <p class=\"handoff-detail\" role=\"status\" aria-live=\"polite\"></p>\n          <div class=\"handoff-meter\" role=\"progressbar\" aria-label=\"Workspace connection\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"0\"><span></span></div>\n          <ol class=\"handoff-steps\"></ol>\n        </div>\n      </div>\n    ",
        ),
      )
      |> ignore
      ({
        v_panel = @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("provider-handoff-progress"),
        ])
        v_panel
      })
      |> ignore
    }
    @bridge.put(
      @bridge.call(v_panel, "querySelector", [@bridge.value(".handoff-detail")]),
      "textContent",
      v_detail,
    )
    |> ignore
    let v_meter : @bridge.V = @bridge.call(v_panel, "querySelector", [
      @bridge.value(".handoff-meter"),
    ])
    let v_percent : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "providerHandoffPercent"),
      [v_completed],
    )
    @bridge.call(v_meter, "setAttribute", [
      @bridge.value("aria-valuenow"),
      @bridge.invoke(@bridge.global("String"), [v_percent]),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(
        @bridge.call(v_meter, "querySelector", [@bridge.value("span")]),
        "style",
      ),
      "width",
      @bridge.value("" + @bridge.text(v_percent) + "%"),
    )
    |> ignore
    let v_list : @bridge.V = @bridge.call(v_panel, "querySelector", [
      @bridge.value(".handoff-steps"),
    ])
    @bridge.call(
      v_list,
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(@bridge.get(bindings, "providerHandoffSteps"), "map", [
            @bridge.value((v_label : @bridge.V, v_index : @bridge.V) => {
              let v_item : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "createElement",
                [@bridge.value("li")],
              )
              @bridge.put(v_item, "textContent", v_label) |> ignore
              @bridge.put(
                v_item,
                "className",
                if @bridge.truth(
                    @bridge.value(@bridge.compare(v_index, v_completed, "<")),
                  ) {
                  @bridge.value("is-complete")
                } else if @bridge.truth(
                    @bridge.value(@bridge.equal(v_index, v_active)),
                  ) {
                  @bridge.value("is-current")
                } else {
                  @bridge.value("")
                },
              )
              |> ignore
              return v_item
            }),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.missing
  })
  let v_consume_provider_handoff : @bridge.V = @bridge.value(() => {
    @bridge.promise(() => {
      let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_handoff : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "parseProviderHandoff"),
        [
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "hash",
          ),
        ],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_handoff))) {
        return @bridge.value(false)
      }
      @bridge.checked_call(@bridge.global("history"), "replaceState", [
        @bridge.null_value,
        @bridge.value(""),
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(@bridge.global("location"), "pathname")) +
          "" +
          @bridge.text(@bridge.get(@bridge.global("location"), "search")) +
          "",
        ),
      ])
      |> ignore
      @bridge.checked_invoke(v_show_handoff_progress, [
        @bridge.value(1),
        @bridge.value(1),
        @bridge.value(
          "Link checked. Verifying your account, lease and serving model…",
        ),
      ])
      |> ignore
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.value("/api/desktop/provider-handoff"),
          @bridge.checked_invoke(
            @bridge.get(bindings, "providerHandoffRequest"),
            [v_handoff],
          ),
        ]),
      )
      v_text.val = @bridge.resolve(@bridge.checked_call(v_response, "text", []))
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_text.val, "length"),
              @bridge.value(65536),
              ">",
            ),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("The provider response was too large."),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        let mut v_detail : @bridge.V = @bridge.value(
          "HTTP " + @bridge.text(@bridge.get(v_response, "status")) + "",
        )
        match
          @bridge.attempt(() => {
            ({
              v_detail = @bridge.alternative(
                @bridge.get(
                  @bridge.call(@bridge.global("JSON"), "parse", [v_text.val]),
                  "error",
                ),
                () => v_detail,
              )
              v_detail
            })
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [v_detail]),
        )
      }
      let v_result : @bridge.V = @bridge.checked_call(
        @bridge.global("JSON"),
        "parse",
        [v_text.val],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_result, "ok"), @bridge.value(true)),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_result, "status"),
                  @bridge.value("connected"),
                ),
              )
            },
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("MoonDesk could not verify the provider connection."),
          ]),
        )
      }
      @bridge.checked_invoke(v_show_handoff_progress, [
        @bridge.value(3),
        @bridge.value(3),
        @bridge.value(
          "Identity verified. MoonGate model route installed. Opening Code…",
        ),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_construct(@bridge.global("Promise"), [
          @bridge.value((v_resolve : @bridge.V) => {
            @bridge.invoke(@bridge.global("setTimeout"), [
              v_resolve,
              @bridge.value(250),
            ])
          }),
        ]),
      )
      |> ignore
      @bridge.checked_invoke(v_show_handoff_progress, [
        @bridge.value(4),
        @bridge.value(-@bridge.number(@bridge.value(1))),
        @bridge.value("Connection complete. Opening your workspace…"),
      ])
      |> ignore
      @bridge.checked_call(@bridge.global("location"), "replace", [
        @bridge.checked_invoke(@bridge.get(bindings, "connectedWorkspaceUrl"), [
          @bridge.get(@bridge.global("location"), "href"),
        ]),
      ])
      |> ignore
      return @bridge.value(true)
    })
  })
  @bridge.call(
    @bridge.call(@bridge.invoke(v_consume_provider_handoff, []), "then", [
      @bridge.value((v_navigating : @bridge.V) => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_navigating))) {
          @bridge.invoke(v_start_workspace, []) |> ignore
        }
        @bridge.missing
      }),
    ]),
    "catch",
    [
      @bridge.value((v_error : @bridge.V) => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_app))) {
          return @bridge.missing
        }
        @bridge.put(
          v_app,
          "innerHTML",
          @bridge.value(
            "\n      <div class=\"boot-shell\">\n        <div class=\"boot-panel\" role=\"alert\">\n          <p class=\"eyebrow\">Secure provider connection</p>\n          <h1>MoonDesk could not connect</h1>\n          <p>" +
            @bridge.text(
              @bridge.call(
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.alternative(@bridge.get(v_error, "message"), () =>
                    v_error),
                ]),
                "replace",
                [
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("[<>&\"']"),
                    @bridge.value("g"),
                  ]),
                  @bridge.value((v_character : @bridge.V) => {
                    @bridge.get(
                      @bridge.object([
                        ("<", @bridge.value("&lt;")),
                        (">", @bridge.value("&gt;")),
                        ("&", @bridge.value("&amp;")),
                        ("\"", @bridge.value("&quot;")),
                        ("'", @bridge.value("&#39;")),
                      ]),
                      @bridge.text(v_character),
                    )
                  }),
                ],
              ),
            ) +
            "</p>\n          <p>Ask your administrator to verify the pinned LunaNexa issuer and that MoonGate is running, then create a new connection from the enterprise portal.</p>\n          <button type=\"button\" id=\"continue-without-provider\">Open MoonDesk without connecting</button>\n        </div>\n      </div>\n    ",
          ),
        )
        |> ignore
        @bridge.method_if(
          @bridge.call(@bridge.global("document"), "getElementById", [
            @bridge.value("continue-without-provider"),
          ]),
          "addEventListener",
          [
            @bridge.value("click"),
            @bridge.value(() => {
              @bridge.invoke(v_start_workspace, []) |> ignore
              @bridge.missing
            }),
            @bridge.object([("once", @bridge.value(true))]),
          ],
        )
        |> ignore
        @bridge.missing
      }),
    ],
  )
  |> ignore
  @bridge.object([])
}
