///|
/// scripts/mooncode_http_method_contract_smoke.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_find_allowed_methods : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_route_methods : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_instantiate_route_path : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_unsupported_method : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_request_method_contract405 : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_run_smoke : Ref[@bridge.V] = Ref(@bridge.missing)
    v_find_allowed_methods.val = @bridge.value((v_value : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_value)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_value)),
                @bridge.value("object"),
              ),
            )
          }),
        ) {
        return @bridge.null_value
      }
      if @bridge.truth(
          @bridge.call(@bridge.global("Array"), "isArray", [
            @bridge.get(v_value, "allowed_methods"),
          ]),
        ) {
        return @bridge.get(v_value, "allowed_methods")
      }
      for
        item_339 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "values", [v_value]),
        ) {
        let v_nested : @bridge.V = item_339
        let v_found : @bridge.V = @bridge.invoke(v_find_allowed_methods.val, [
          v_nested,
        ])
        if @bridge.truth(v_found) {
          return v_found
        }
      }
      return @bridge.null_value
    })
    v_route_methods.val = @bridge.value((v_contract : @bridge.V) => {
      @bridge.invoke(@bridge.get(bindings, "assert"), [
        @bridge.and_then(
          @bridge.call(@bridge.global("Array"), "isArray", [
            @bridge.get(v_contract, "methods"),
          ]),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_contract, "methods"), "length"),
                @bridge.value(0),
                ">",
              ),
            )
          },
        ),
        @bridge.value(
          "Route contract has no methods: " +
          @bridge.text(
            @bridge.call(@bridge.global("JSON"), "stringify", [v_contract]),
          ) +
          "",
        ),
      ])
      |> ignore
      return @bridge.call(
        @bridge.call(@bridge.get(v_contract, "methods"), "map", [
          @bridge.value((v_method : @bridge.V) => {
            @bridge.call(
              @bridge.invoke(@bridge.global("String"), [v_method]),
              "trim",
              [],
            )
          }),
        ]),
        "filter",
        [@bridge.global("Boolean")],
      )
    })
    v_instantiate_route_path.val = @bridge.value((
      v_path : @bridge.V,
      v_session_id : @bridge.V,
    ) => {
      return @bridge.call(v_path, "replaceAll", [
        @bridge.value("<session-id>"),
        @bridge.invoke(@bridge.global("encodeURIComponent"), [v_session_id]),
      ])
    })
    v_unsupported_method.val = @bridge.value((v_methods : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_methods, "includes", [@bridge.value("GET")]),
            ),
          ),
        ) {
        return @bridge.value("GET")
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_methods, "includes", [@bridge.value("POST")]),
            ),
          ),
        ) {
        return @bridge.value("POST")
      }
      return @bridge.value("PUT")
    })
    v_request_method_contract405.val = @bridge.value((
      v_url : @bridge.V,
      v_method : @bridge.V,
      v_expected_methods : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_response : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            v_url,
            @bridge.object([("method", v_method)]),
          ]),
        )
        v_text.val = @bridge.resolve(
          @bridge.checked_call(v_response, "text", []),
        )
        let mut v_body : @bridge.V = @bridge.object([])
        match
          @bridge.attempt(() => {
            ({
              v_body = if @bridge.truth(v_text.val) {
                @bridge.call(@bridge.global("JSON"), "parse", [v_text.val])
              } else {
                @bridge.object([])
              }
              v_body
            })
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) =>
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "Expected JSON 405 body for " +
                  @bridge.text(v_method) +
                  " " +
                  @bridge.text(v_url) +
                  ": " +
                  @bridge.text(v_text.val) +
                  "",
                ),
              ]),
            )
        }
        let v_expected_allow : @bridge.V = @bridge.checked_call(
          v_expected_methods,
          "join",
          [@bridge.value(", ")],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(@bridge.get(v_response, "status"), @bridge.value(405)),
          ),
          @bridge.value(
            "Expected HTTP 405 for " +
            @bridge.text(v_method) +
            " " +
            @bridge.text(v_url) +
            ", got " +
            @bridge.text(@bridge.get(v_response, "status")) +
            ": " +
            @bridge.text(v_text.val) +
            "",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.checked_call(@bridge.get(v_response, "headers"), "get", [
                @bridge.value("allow"),
              ]),
              v_expected_allow,
            ),
          ),
          @bridge.value(
            "Allow header mismatch for " +
            @bridge.text(v_method) +
            " " +
            @bridge.text(v_url) +
            ": " +
            @bridge.text(
              @bridge.checked_call(@bridge.get(v_response, "headers"), "get", [
                @bridge.value("allow"),
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_allowed_methods : @bridge.V = @bridge.checked_invoke(
          v_find_allowed_methods.val,
          [v_body],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_allowed_methods,
              ]),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_expected_methods,
              ]),
            ),
          ),
          @bridge.value(
            "allowed_methods mismatch for " +
            @bridge.text(v_method) +
            " " +
            @bridge.text(v_url) +
            ": " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [v_body]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_body, "ok"), @bridge.value(false)),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_body, "status"),
                      @bridge.value("error"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_body, "api_contract"),
                    @bridge.value("moonsuite.phase6.v1"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_body, "next_action"),
                  @bridge.value("inspect_request"),
                ),
              )
            },
          ),
          @bridge.value(
            "405 body lost API contract fields for " +
            @bridge.text(v_method) +
            " " +
            @bridge.text(v_url) +
            ": " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [v_body]),
            ) +
            "",
          ),
        ])
        |> ignore
        @bridge.missing
      })
    })
    v_run_smoke.val = @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "startMoonClaw"), []),
        )
        |> ignore
        let v_moondesk : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "startMoondesk"), []),
        )
        let v_capabilities : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_moondesk, "base")) +
              "/api/mooncode/capabilities",
            ),
          ]),
        )
        let v_route_contracts : @bridge.V = @bridge.get(
          v_capabilities, "desktop_route_contracts",
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.and_then(
            @bridge.checked_call(@bridge.global("Array"), "isArray", [
              v_route_contracts,
            ]),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_route_contracts, "length"),
                  @bridge.value(7),
                ),
              )
            },
          ),
          @bridge.value(
            "Capabilities did not publish desktop route contracts: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_capabilities,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_created : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_moondesk, "base")) +
              "/api/mooncode/sessions",
            ),
            @bridge.object([
              ("method", @bridge.value("POST")),
              (
                "body",
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    (
                      "title",
                      @bridge.value("MoonCode - HTTP Method Contract Smoke"),
                    ),
                    (
                      "message",
                      @bridge.value(
                        "Create a session before probing method contracts.",
                      ),
                    ),
                    (
                      "client_turn_id",
                      @bridge.value("http-method-contract-client-turn-1"),
                    ),
                    ("model", @bridge.value("codex/gpt-5.4")),
                    ("web_search", @bridge.value(false)),
                    (
                      "runtime_tool_calls",
                      @bridge.list([
                        @bridge.object([
                          ("tool", @bridge.value("finish")),
                          (
                            "arguments",
                            @bridge.object([
                              (
                                "answer",
                                @bridge.value(
                                  "HTTP method contract session ready.",
                                ),
                              ),
                            ]),
                          ),
                        ]),
                      ]),
                    ),
                  ]),
                ]),
              ),
            ]),
          ]),
        )
        let v_session_id : @bridge.V = @bridge.get(v_created, "id")
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          v_session_id,
          @bridge.value(
            "Created session did not return id: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_created,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_head_status : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_moondesk, "base")) +
              "/api/mooncode/status",
            ),
            @bridge.object([("method", @bridge.value("HEAD"))]),
          ]),
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_head_status, "status"),
              @bridge.value(200),
            ),
          ),
          @bridge.value(
            "HEAD /api/mooncode/status should be accepted, got " +
            @bridge.text(@bridge.get(v_head_status, "status")) +
            "",
          ),
        ])
        |> ignore
        let v_checked_routes : @bridge.V = @bridge.list([])
        for item_3573 in @bridge.entries(v_route_contracts) {
          let v_contract : @bridge.V = item_3573
          let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
          v_path.val = @bridge.checked_invoke(@bridge.global("String"), [
            @bridge.alternative(@bridge.get(v_contract, "path"), () => {
              @bridge.value("")
            }),
          ])
          @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
            @bridge.checked_call(v_path.val, "startsWith", [
              @bridge.value("/api/mooncode/"),
            ]),
            @bridge.value(
              "Unexpected desktop route path: " +
              @bridge.text(
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_contract,
                ]),
              ) +
              "",
            ),
          ])
          |> ignore
          let v_methods : @bridge.V = @bridge.checked_invoke(
            v_route_methods.val,
            [v_contract],
          )
          let v_method : @bridge.V = @bridge.checked_invoke(
            v_unsupported_method.val,
            [v_methods],
          )
          @bridge.resolve(
            @bridge.checked_invoke(v_request_method_contract405.val, [
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_moondesk, "base")) +
                "" +
                @bridge.text(
                  @bridge.checked_invoke(v_instantiate_route_path.val, [
                    v_path.val,
                    v_session_id,
                  ]),
                ) +
                "",
              ),
              v_method,
              v_methods,
            ]),
          )
          |> ignore
          @bridge.checked_call(v_checked_routes, "push", [
            @bridge.value(
              "" +
              @bridge.text(v_method) +
              " " +
              @bridge.text(v_path.val) +
              " -> 405",
            ),
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("ok", @bridge.value(true)),
              ("suite_root", @bridge.get(bindings, "suiteRoot")),
              ("moondesk", @bridge.get(v_moondesk, "base")),
              ("session_id", v_session_id),
              ("checked_route_count", @bridge.get(v_checked_routes, "length")),
              (
                "checked",
                @bridge.list(
                  @bridge.spread([
                    @bridge.list([@bridge.value("HEAD /api/mooncode/status")]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      v_checked_routes,
                    ]),
                  ]),
                ),
              ),
            ]),
            @bridge.null_value,
            @bridge.value(2),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    })
    {
      let outcome = @bridge.attempt_async(() => {
        @bridge.resolve(@bridge.checked_invoke(v_run_smoke.val, [])) |> ignore
        None
      })
      @bridge.checked_invoke(@bridge.get(bindings, "cleanupProcesses"), [])
      |> ignore
      match outcome {
        Ok(_) => ()
        Err(cause) => @bridge.throw_error(cause) |> ignore
      }
    }
    @bridge.object([])
  })
}
