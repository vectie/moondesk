///|
/// scripts/desktop_api_http_method_contract_smoke.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_find_allowed_methods : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_route_methods : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_instantiate_desktop_route_path : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_unsupported_method : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_capability_string_array : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_assert_includes_all : Ref[@bridge.V] = Ref(@bridge.missing)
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
        item_322 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "values", [v_value]),
        ) {
        let v_nested : @bridge.V = item_322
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
    v_instantiate_desktop_route_path.val = @bridge.value((v_path : @bridge.V) => {
      return @bridge.call(
        @bridge.call(
          @bridge.call(v_path, "replaceAll", [
            @bridge.value("<workspace-id>"),
            @bridge.invoke(@bridge.global("encodeURIComponent"), [
              @bridge.value("book-contract-smoke"),
            ]),
          ]),
          "replaceAll",
          [
            @bridge.value("<run-id>"),
            @bridge.invoke(@bridge.global("encodeURIComponent"), [
              @bridge.value("run-contract-smoke"),
            ]),
          ],
        ),
        "replaceAll",
        [@bridge.value("<path>"), @bridge.value("docs/contract-smoke.md")],
      )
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
    v_capability_string_array.val = @bridge.value((
      v_capabilities : @bridge.V,
      v_field : @bridge.V,
    ) => {
      let v_value : @bridge.V = @bridge.get(
        v_capabilities,
        @bridge.text(v_field),
      )
      @bridge.invoke(@bridge.get(bindings, "assert"), [
        @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
        @bridge.value(
          "Desktop capabilities did not publish " +
          @bridge.text(v_field) +
          ": " +
          @bridge.text(
            @bridge.call(@bridge.global("JSON"), "stringify", [v_capabilities]),
          ) +
          "",
        ),
      ])
      |> ignore
      return @bridge.call(v_value, "map", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.invoke(@bridge.global("String"), [v_item])
        }),
      ])
    })
    v_assert_includes_all.val = @bridge.value((
      v_haystack : @bridge.V,
      v_needles : @bridge.V,
      v_label : @bridge.V,
    ) => {
      for item_1497 in @bridge.entries(v_needles) {
        let v_needle : @bridge.V = item_1497
        @bridge.invoke(@bridge.get(bindings, "assert"), [
          @bridge.call(v_haystack, "includes", [v_needle]),
          @bridge.value(
            "" +
            @bridge.text(v_label) +
            " is missing " +
            @bridge.text(v_needle) +
            ": " +
            @bridge.text(
              @bridge.call(@bridge.global("JSON"), "stringify", [v_haystack]),
            ) +
            "",
          ),
        ])
        |> ignore
      }
      @bridge.missing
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
        let v_moondesk : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "startMoondesk"), []),
        )
        let v_capabilities : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "requestJson"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_moondesk, "base")) +
              "/api/desktop/capabilities",
            ),
          ]),
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_capabilities, "component"),
                  @bridge.value("moondesk-desktop-api"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_capabilities, "kind"),
                    @bridge.value("moondesk-desktop-api-capabilities.v1"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_capabilities, "api_contract"),
                  @bridge.value("moonsuite.phase6.v1"),
                ),
              )
            },
          ),
          @bridge.value(
            "Desktop capabilities payload lost contract fields: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_capabilities,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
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
                @bridge.compare(
                  @bridge.get(v_route_contracts, "length"),
                  @bridge.value(40),
                  ">",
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
        let v_endpoints : @bridge.V = @bridge.checked_call(
          v_route_contracts,
          "map",
          [
            @bridge.value((v_contract : @bridge.V) => {
              @bridge.invoke(@bridge.global("String"), [
                @bridge.alternative(@bridge.get(v_contract, "path"), () => {
                  @bridge.value("")
                }),
              ])
            }),
          ],
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.checked_call(v_endpoints, "includes", [
            @bridge.value("/api/desktop/capabilities"),
          ]),
          @bridge.value("Capabilities route must publish itself"),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.checked_call(v_endpoints, "includes", [
            @bridge.value("/api/town/dispatch"),
          ]),
          @bridge.value(
            "Active town dispatch route is missing from desktop route contracts",
          ),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(v_endpoints, "includes", [
                @bridge.value("/api/town/control"),
              ]),
            ),
          ),
          @bridge.value("Retired town control route must not be published"),
        ])
        |> ignore
        let v_portable_snapshot_routes : @bridge.V = @bridge.checked_invoke(
          v_capability_string_array.val,
          [v_capabilities, @bridge.value("portable_api_snapshot_routes")],
        )
        let v_portable_workspace_content_routes : @bridge.V = @bridge.checked_invoke(
          v_capability_string_array.val,
          [
            v_capabilities,
            @bridge.value("portable_api_workspace_content_routes"),
          ],
        )
        let v_portable_supported_patterns : @bridge.V = @bridge.checked_invoke(
          v_capability_string_array.val,
          [
            v_capabilities,
            @bridge.value("portable_api_supported_route_patterns"),
          ],
        )
        @bridge.checked_invoke(v_assert_includes_all.val, [
          v_portable_snapshot_routes,
          @bridge.list([
            @bridge.value("/api/workspaces"),
            @bridge.value("/api/books/patterns"),
            @bridge.value("/api/books/base-types"),
            @bridge.value("/api/books/template-registry"),
          ]),
          @bridge.value("portable_api_snapshot_routes"),
        ])
        |> ignore
        @bridge.checked_invoke(v_assert_includes_all.val, [
          v_portable_workspace_content_routes,
          @bridge.list([
            @bridge.value("/api/workspaces/<workspace-id>/entries"),
            @bridge.value("/api/workspaces/<workspace-id>/preview"),
            @bridge.value("/api/workspaces/<workspace-id>/raw"),
            @bridge.value("/api/workspaces/<workspace-id>/file/<path>"),
            @bridge.value("/api/workspaces/<workspace-id>/site/<path>"),
          ]),
          @bridge.value("portable_api_workspace_content_routes"),
        ])
        |> ignore
        @bridge.checked_invoke(v_assert_includes_all.val, [
          v_portable_supported_patterns,
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                v_portable_snapshot_routes,
              ]),
              @bridge.call(@bridge.global("Array"), "from", [
                v_portable_workspace_content_routes,
              ]),
            ]),
          ),
          @bridge.value("portable_api_supported_route_patterns"),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(
                  v_portable_supported_patterns,
                  "includes",
                  [@bridge.value("/api/town/progress")],
                ),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(
                    v_portable_supported_patterns,
                    "includes",
                    [@bridge.value("/api/town/dispatch")],
                  ),
                ),
              )
            },
          ),
          @bridge.value(
            "portable_api_supported_route_patterns must stay offline-only: " +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_portable_supported_patterns,
              ]),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_head_capabilities : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_moondesk, "base")) +
              "/api/desktop/capabilities",
            ),
            @bridge.object([("method", @bridge.value("HEAD"))]),
          ]),
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_head_capabilities, "status"),
              @bridge.value(200),
            ),
          ),
          @bridge.value(
            "HEAD /api/desktop/capabilities should be accepted, got " +
            @bridge.text(@bridge.get(v_head_capabilities, "status")) +
            "",
          ),
        ])
        |> ignore
        let v_retired_control : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_moondesk, "base")) +
              "/api/town/control",
            ),
            @bridge.object([("method", @bridge.value("POST"))]),
          ]),
        )
        @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_retired_control, "status"),
              @bridge.value(404),
            ),
          ),
          @bridge.value(
            "POST /api/town/control should stay retired, got " +
            @bridge.text(@bridge.get(v_retired_control, "status")) +
            "",
          ),
        ])
        |> ignore
        let v_checked_routes : @bridge.V = @bridge.list([])
        for item_5801 in @bridge.entries(v_route_contracts) {
          let v_contract : @bridge.V = item_5801
          let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
          v_path.val = @bridge.checked_invoke(@bridge.global("String"), [
            @bridge.alternative(@bridge.get(v_contract, "path"), () => {
              @bridge.value("")
            }),
          ])
          @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
            @bridge.checked_call(v_path.val, "startsWith", [
              @bridge.value("/api/"),
            ]),
            @bridge.value(
              "Unexpected desktop route path: " + @bridge.text(v_path.val) + "",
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
                  @bridge.checked_invoke(v_instantiate_desktop_route_path.val, [
                    v_path.val,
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
              ("checked_route_count", @bridge.get(v_checked_routes, "length")),
              (
                "checked",
                @bridge.list(
                  @bridge.spread([
                    @bridge.list([
                      @bridge.value("HEAD /api/desktop/capabilities"),
                    ]),
                    @bridge.list([
                      @bridge.value("portable API route contract publication"),
                    ]),
                    @bridge.list([
                      @bridge.value("POST /api/town/control -> 404"),
                    ]),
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
