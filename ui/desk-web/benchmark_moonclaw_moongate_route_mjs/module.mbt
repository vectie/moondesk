///|
/// scripts/benchmark_moonclaw_moongate_route.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_listen : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_close : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_script_root : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "dirname"),
      [
        @bridge.checked_invoke(@bridge.get(bindings, "fileURLToPath"), [
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
      ],
    )
    let v_moondesk_root : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "resolve"),
      [v_script_root, @bridge.value("..")],
    )
    let v_default_moon_claw_root : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "resolve"),
      [v_moondesk_root, @bridge.value("../moonclaw")],
    )
    let v_moonclaw_root : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "resolve"),
      [
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "env"),
            "MOONCLAW_ROOT",
          ),
          () => v_default_moon_claw_root,
        ),
      ],
    )
    let v_candidate_bins : @bridge.V = @bridge.checked_call(
      @bridge.list([
        @bridge.get(
          @bridge.get(@bridge.global("process"), "env"),
          "MOONCLAW_BIN",
        ),
        @bridge.checked_invoke(@bridge.get(bindings, "join"), [
          v_moonclaw_root,
          @bridge.value("_build/native/release/build/cmd/main/main.exe"),
        ]),
        @bridge.checked_invoke(@bridge.get(bindings, "join"), [
          v_moonclaw_root,
          @bridge.value("_build/native/debug/build/cmd/main/main.exe"),
        ]),
        @bridge.checked_invoke(@bridge.get(bindings, "join"), [
          v_moonclaw_root,
          @bridge.value(
            "_build/native/release/build/vectie/moonclaw/cmd/main/main.exe",
          ),
        ]),
        @bridge.checked_invoke(@bridge.get(bindings, "join"), [
          v_moonclaw_root,
          @bridge.value(
            "_build/native/debug/build/vectie/moonclaw/cmd/main/main.exe",
          ),
        ]),
      ]),
      "filter",
      [@bridge.global("Boolean")],
    )
    let v_moonclaw_bin : @bridge.V = @bridge.checked_call(
      v_candidate_bins,
      "find",
      [@bridge.get(bindings, "existsSync")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_moonclaw_bin))) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "MoonClaw binary not found; build ../moonclaw or set MOONCLAW_BIN",
          ),
        ]),
      )
    }
    let v_candidate_moon_desk_bins : @bridge.V = @bridge.checked_call(
      @bridge.list([
        @bridge.get(
          @bridge.get(@bridge.global("process"), "env"),
          "MOONDESK_BIN",
        ),
        @bridge.checked_invoke(@bridge.get(bindings, "join"), [
          v_moondesk_root,
          @bridge.value("_build/native/release/build/cmd/main/main.exe"),
        ]),
        @bridge.checked_invoke(@bridge.get(bindings, "join"), [
          v_moondesk_root,
          @bridge.value("_build/native/debug/build/cmd/main/main.exe"),
        ]),
      ]),
      "filter",
      [@bridge.global("Boolean")],
    )
    let v_moondesk_bin : @bridge.V = @bridge.checked_call(
      v_candidate_moon_desk_bins,
      "find",
      [@bridge.get(bindings, "existsSync")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_moondesk_bin))) {
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "MoonDesk binary not found; build this repository or set MOONDESK_BIN",
          ),
        ]),
      )
    }
    @bridge.checked_invoke(@bridge.get(bindings, "mkdirSync"), [
      @bridge.checked_invoke(@bridge.get(bindings, "join"), [
        v_moondesk_root,
        @bridge.value("_build"),
      ]),
      @bridge.object([("recursive", @bridge.value(true))]),
    ])
    |> ignore
    let v_temporary_root : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "realpathSync"),
      [
        @bridge.checked_invoke(@bridge.get(bindings, "mkdtempSync"), [
          @bridge.checked_invoke(@bridge.get(bindings, "join"), [
            v_moondesk_root,
            @bridge.value("_build/routing-benchmark-"),
          ]),
        ]),
      ],
    )
    let v_suite_root : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "join"),
      [v_temporary_root, @bridge.value("suite")],
    )
    let v_app_data_root : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "join"),
      [v_temporary_root, @bridge.value("app-data")],
    )
    let v_control_root : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "join"),
      [v_app_data_root, @bridge.value("control/execution-sandbox")],
    )
    let v_control_path : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "join"),
      [v_control_root, @bridge.value("control.json")],
    )
    let v_daemon_info_path : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "join"),
      [v_suite_root, @bridge.value(".moonsuite/products/moonclaw/daemon.json")],
    )
    let v_instance_id : @bridge.V = @bridge.value(
      "0123456789abcdef0123456789abcdef",
    )
    let v_auth_token : @bridge.V = @bridge.checked_call(
      @bridge.value("a"),
      "repeat",
      [@bridge.value(64)],
    )
    @bridge.checked_invoke(@bridge.get(bindings, "mkdirSync"), [
      @bridge.checked_invoke(@bridge.get(bindings, "join"), [
        v_suite_root,
        @bridge.value(".moonsuite"),
      ]),
      @bridge.object([("recursive", @bridge.value(true))]),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "mkdirSync"), [
      v_control_root,
      @bridge.object([
        ("recursive", @bridge.value(true)),
        ("mode", @bridge.value(448)),
      ]),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "writeFileSync"), [
      v_control_path,
      @bridge.checked_call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("protocol_version", @bridge.value(1)),
          ("instance_id", v_instance_id),
          ("auth_token", v_auth_token),
          ("workspace_id", @bridge.value("routing-benchmark")),
          ("workspace_root", v_suite_root),
        ]),
      ]),
      @bridge.object([("mode", @bridge.value(384))]),
    ])
    |> ignore
    let mut v_moon_gate_requests : @bridge.V = @bridge.value(0)
    let v_moon_gate : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "createServer"),
      [
        @bridge.value((v_request : @bridge.V, v_response : @bridge.V) => {
          ({
            v_moon_gate_requests = @bridge.add(
              v_moon_gate_requests,
              @bridge.value(1),
            )
            v_moon_gate_requests
          })
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_request, "url"),
                  @bridge.value("/openclaw/v1/models"),
                ),
              ),
            ) {
            @bridge.call(v_response, "writeHead", [
              @bridge.value(200),
              @bridge.object([
                ("content-type", @bridge.value("application/json")),
              ]),
            ])
            |> ignore
            @bridge.call(v_response, "end", [
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  (
                    "data",
                    @bridge.list([
                      @bridge.object([
                        ("id", @bridge.value("benchmark-model")),
                        ("context_window", @bridge.value(128000)),
                      ]),
                    ]),
                  ),
                ]),
              ]),
            ])
            |> ignore
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_request, "url"),
                  @bridge.value("/health"),
                ),
              ),
            ) {
            @bridge.call(v_response, "writeHead", [
              @bridge.value(200),
              @bridge.object([
                ("content-type", @bridge.value("application/json")),
              ]),
            ])
            |> ignore
            @bridge.call(v_response, "end", [
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.object([("ready", @bridge.value(true))]),
              ]),
            ])
            |> ignore
            return @bridge.missing
          }
          @bridge.call(
            @bridge.call(v_response, "writeHead", [@bridge.value(404)]),
            "end",
            [],
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    v_listen.val = @bridge.value((v_server : @bridge.V) => {
      @bridge.construct(@bridge.global("Promise"), [
        @bridge.value((v_resolve_listen : @bridge.V, v_reject : @bridge.V) => {
          @bridge.call(v_server, "once", [@bridge.value("error"), v_reject])
          |> ignore
          @bridge.call(v_server, "listen", [
            @bridge.value(0),
            @bridge.value("127.0.0.1"),
            @bridge.value(() => {
              @bridge.invoke(v_resolve_listen, [
                @bridge.get(@bridge.call(v_server, "address", []), "port"),
              ])
            }),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
    })
    v_close.val = @bridge.value((v_server : @bridge.V) => {
      @bridge.construct(@bridge.global("Promise"), [
        @bridge.value((v_resolve_close : @bridge.V, v_reject : @bridge.V) => {
          @bridge.call(v_server, "close", [
            @bridge.value((v_error : @bridge.V) => {
              if @bridge.truth(v_error) {
                @bridge.invoke(v_reject, [v_error])
              } else {
                @bridge.invoke(v_resolve_close, [])
              }
            }),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
    })
    let v_reserve_port : @bridge.V = @bridge.value(() => {
      @bridge.promise(() => {
        let v_server : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "createServer"),
          [],
        )
        let v_port : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_listen.val, [v_server]),
        )
        @bridge.resolve(@bridge.checked_invoke(v_close.val, [v_server]))
        |> ignore
        return v_port
      })
    })
    let v_wait : @bridge.V = @bridge.value((v_milliseconds : @bridge.V) => {
      @bridge.construct(@bridge.global("Promise"), [
        @bridge.value((v_resolve_wait : @bridge.V) => {
          @bridge.invoke(@bridge.global("setTimeout"), [
            v_resolve_wait, v_milliseconds,
          ])
        }),
      ])
    })
    let v_percentile : @bridge.V = @bridge.value((
      v_values : @bridge.V,
      v_fraction : @bridge.V,
    ) => {
      let v_sorted : @bridge.V = @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_values]),
          ]),
        ),
        "sort",
        [
          @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
            @bridge.value(@bridge.number(v_left) - @bridge.number(v_right))
          }),
        ],
      )
      return @bridge.get(
        v_sorted,
        @bridge.text(
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(
              @bridge.number(@bridge.get(v_sorted, "length")) -
              @bridge.number(@bridge.value(1)),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "ceil", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_sorted, "length")) *
                    @bridge.number(v_fraction),
                  ),
                ]),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ]),
        ),
      )
    })
    let v_summary : @bridge.V = @bridge.value((
      v_name : @bridge.V,
      v_timings : @bridge.V,
      v_elapsed_ms : @bridge.V,
    ) => {
      @bridge.object([
        ("case", v_name),
        ("requests", @bridge.get(v_timings, "length")),
        (
          "p50_ms",
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.call(
              @bridge.invoke(v_percentile, [v_timings, @bridge.value(0.5)]),
              "toFixed",
              [@bridge.value(3)],
            ),
          ]),
        ),
        (
          "p95_ms",
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.call(
              @bridge.invoke(v_percentile, [v_timings, @bridge.value(0.95)]),
              "toFixed",
              [@bridge.value(3)],
            ),
          ]),
        ),
        (
          "p99_ms",
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.call(
              @bridge.invoke(v_percentile, [v_timings, @bridge.value(0.99)]),
              "toFixed",
              [@bridge.value(3)],
            ),
          ]),
        ),
        (
          "throughput_rps",
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.call(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_timings, "length")) *
                    @bridge.number(@bridge.value(1000)),
                  ),
                ) /
                @bridge.number(v_elapsed_ms),
              ),
              "toFixed",
              [@bridge.value(1)],
            ),
          ]),
        ),
      ])
    })
    let mut v_moonclaw : @bridge.V = @bridge.missing
    let mut v_moondesk : @bridge.V = @bridge.missing
    let mut v_stderr : @bridge.V = @bridge.value("")
    let mut v_moondesk_stderr : @bridge.V = @bridge.value("")
    {
      let outcome = @bridge.attempt_async(() => {
        let v_moon_gate_port : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_listen.val, [v_moon_gate]),
        )
        @bridge.checked_invoke(@bridge.get(bindings, "writeFileSync"), [
          @bridge.checked_invoke(@bridge.get(bindings, "join"), [
            v_suite_root,
            @bridge.value(".moonsuite/suite-status.json"),
          ]),
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moon.suite.status.v2")),
              ("service", @bridge.value("moongate")),
              ("status", @bridge.value("running")),
              ("ready", @bridge.value(true)),
              (
                "manifest",
                @bridge.object([
                  ("contract", @bridge.value("moon.suite.service.v1")),
                  ("service", @bridge.value("moongate")),
                  (
                    "baseUrl",
                    @bridge.value(
                      "http://127.0.0.1:" + @bridge.text(v_moon_gate_port) + "",
                    ),
                  ),
                  ("defaultModel", @bridge.value("benchmark-model")),
                ]),
              ),
            ]),
          ]),
        ])
        |> ignore
        ({
          v_moonclaw = @bridge.checked_invoke(@bridge.get(bindings, "spawn"), [
            v_moonclaw_bin,
            @bridge.list([
              @bridge.value("daemon"),
              @bridge.value("--port"),
              @bridge.value("0"),
              @bridge.value("--serve"),
              v_suite_root,
            ]),
            @bridge.object([
              ("cwd", v_moonclaw_root),
              (
                "env",
                {
                  let object_4776 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_4776,
                    @bridge.get(@bridge.global("process"), "env"),
                  ])
                  |> ignore
                  @bridge.put(
                    object_4776, "LEPUSA_APP_DATA_DIR", v_app_data_root,
                  )
                  |> ignore
                  @bridge.put(
                    object_4776, "MOONDESK_EXECUTION_SANDBOX_CONFIG", v_control_path,
                  )
                  |> ignore
                  object_4776
                },
              ),
              (
                "stdio",
                @bridge.list([
                  @bridge.value("ignore"),
                  @bridge.value("ignore"),
                  @bridge.value("pipe"),
                ]),
              ),
            ]),
          ])
          v_moonclaw
        })
        |> ignore
        @bridge.checked_call(@bridge.get(v_moonclaw, "stderr"), "on", [
          @bridge.value("data"),
          @bridge.value((v_chunk : @bridge.V) => {
            ({
              v_stderr = @bridge.call(
                @bridge.add(v_stderr, @bridge.call(v_chunk, "toString", [])),
                "slice",
                [@bridge.value(-@bridge.number(@bridge.value(8000)))],
              )
              v_stderr
            })
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        let v_deadline : @bridge.V = @bridge.add(
          @bridge.checked_call(@bridge.get(bindings, "performance"), "now", []),
          @bridge.value(15000),
        )
        while @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(
                        @bridge.get(bindings, "existsSync"),
                        [v_daemon_info_path],
                      ),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(
                          @bridge.get(bindings, "performance"),
                          "now",
                          [],
                        ),
                        v_deadline,
                        "<",
                      ),
                    )
                  },
                ),
              ) {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_moonclaw, "exitCode"),
                  @bridge.null_value,
                ),
              ),
            ) {
            return Some(
              @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "MoonClaw exited during startup (" +
                    @bridge.text(@bridge.get(v_moonclaw, "exitCode")) +
                    "): " +
                    @bridge.text(v_stderr) +
                    "",
                  ),
                ]),
              ),
            )
          }
          @bridge.resolve(@bridge.checked_invoke(v_wait, [@bridge.value(25)]))
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_invoke(@bridge.get(bindings, "existsSync"), [
                  v_daemon_info_path,
                ]),
              ),
            ),
          ) {
          return Some(
            @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "MoonClaw daemon info was not written: " +
                  @bridge.text(v_stderr) +
                  "",
                ),
              ]),
            ),
          )
        }
        let v_daemon_info : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.checked_invoke(@bridge.get(bindings, "readFileSync"), [
              v_daemon_info_path,
              @bridge.value("utf8"),
            ]),
          ],
        )
        let v_endpoint : @bridge.V = @bridge.value(
          "http://127.0.0.1:" +
          @bridge.text(@bridge.get(v_daemon_info, "port")) +
          "/v1/moongate-route",
        )
        let v_headers : @bridge.V = @bridge.object([
          ("x-moonclaw-execution-token", v_auth_token),
          ("x-moonclaw-instance-id", v_instance_id),
        ])
        let v_probe : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
          @bridge.promise(() => {
            let v_request_headers : @bridge.V = @bridge.defaulted(arg_0, () =>
              v_headers)
            let v_started : @bridge.V = @bridge.checked_call(
              @bridge.get(bindings, "performance"),
              "now",
              [],
            )
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                v_endpoint,
                @bridge.object([("headers", v_request_headers)]),
              ]),
            )
            let v_payload : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            return @bridge.object([
              (
                "elapsed",
                @bridge.value(
                  @bridge.number(
                    @bridge.checked_call(
                      @bridge.get(bindings, "performance"),
                      "now",
                      [],
                    ),
                  ) -
                  @bridge.number(v_started),
                ),
              ),
              ("response", v_response),
              ("payload", v_payload),
            ])
          })
        })
        let v_moondesk_port : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_reserve_port, []),
        )
        ({
          v_moondesk = @bridge.checked_invoke(@bridge.get(bindings, "spawn"), [
            v_moondesk_bin,
            @bridge.list([
              @bridge.value("serve"),
              v_suite_root,
              @bridge.value("--ui"),
              @bridge.checked_invoke(@bridge.get(bindings, "join"), [
                v_moondesk_root,
                @bridge.value("ui/rabbita-desk/dist"),
              ]),
              @bridge.value("--host"),
              @bridge.value("127.0.0.1"),
              @bridge.value("--port"),
              @bridge.checked_invoke(@bridge.global("String"), [v_moondesk_port]),
            ]),
            @bridge.object([
              ("cwd", v_moondesk_root),
              (
                "env",
                {
                  let object_6297 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_6297,
                    @bridge.get(@bridge.global("process"), "env"),
                  ])
                  |> ignore
                  @bridge.put(
                    object_6297, "LEPUSA_APP_DATA_DIR", v_app_data_root,
                  )
                  |> ignore
                  @bridge.put(
                    object_6297, "MOONDESK_EXECUTION_SANDBOX_CONFIG", v_control_path,
                  )
                  |> ignore
                  object_6297
                },
              ),
              (
                "stdio",
                @bridge.list([
                  @bridge.value("ignore"),
                  @bridge.value("ignore"),
                  @bridge.value("pipe"),
                ]),
              ),
            ]),
          ])
          v_moondesk
        })
        |> ignore
        @bridge.checked_call(@bridge.get(v_moondesk, "stderr"), "on", [
          @bridge.value("data"),
          @bridge.value((v_chunk : @bridge.V) => {
            ({
              v_moondesk_stderr = @bridge.call(
                @bridge.add(
                  v_moondesk_stderr,
                  @bridge.call(v_chunk, "toString", []),
                ),
                "slice",
                [@bridge.value(-@bridge.number(@bridge.value(8000)))],
              )
              v_moondesk_stderr
            })
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        let v_moondesk_base : @bridge.V = @bridge.value(
          "http://127.0.0.1:" + @bridge.text(v_moondesk_port) + "",
        )
        let v_moondesk_deadline : @bridge.V = @bridge.add(
          @bridge.checked_call(@bridge.get(bindings, "performance"), "now", []),
          @bridge.value(15000),
        )
        let mut v_moondesk_healthy : @bridge.V = @bridge.value(false)
        while @bridge.truth(
                @bridge.and_then(
                  @bridge.value(!@bridge.truth(v_moondesk_healthy)),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.checked_call(
                          @bridge.get(bindings, "performance"),
                          "now",
                          [],
                        ),
                        v_moondesk_deadline,
                        "<",
                      ),
                    )
                  },
                ),
              ) {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_moondesk, "exitCode"),
                  @bridge.null_value,
                ),
              ),
            ) {
            return Some(
              @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "MoonDesk exited during startup (" +
                    @bridge.text(@bridge.get(v_moondesk, "exitCode")) +
                    "): " +
                    @bridge.text(v_moondesk_stderr) +
                    "",
                  ),
                ]),
              ),
            )
          }
          match
            @bridge.attempt_async(() => {
              let v_health : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.global("fetch"), [
                  @bridge.value(
                    "" + @bridge.text(v_moondesk_base) + "/__moondesk_health",
                  ),
                ]),
              )
              ({
                v_moondesk_healthy = @bridge.get(v_health, "ok")
                v_moondesk_healthy
              })
              |> ignore
              None
            }) {
            Ok(Some(result)) => return Some(result)
            Ok(None) => ()
            Err(_) =>
              @bridge.resolve(
                @bridge.checked_invoke(v_wait, [@bridge.value(25)]),
              )
              |> ignore
          }
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_moondesk_healthy))) {
          return Some(
            @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value(
                  "MoonDesk did not become healthy: " +
                  @bridge.text(v_moondesk_stderr) +
                  "",
                ),
              ]),
            ),
          )
        }
        let v_desk_probe : @bridge.V = @bridge.value(() => {
          @bridge.promise(() => {
            let v_started : @bridge.V = @bridge.checked_call(
              @bridge.get(bindings, "performance"),
              "now",
              [],
            )
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                @bridge.value(
                  "" + @bridge.text(v_moondesk_base) + "/api/moonclaw/models",
                ),
              ]),
            )
            let v_payload : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            return @bridge.object([
              (
                "elapsed",
                @bridge.value(
                  @bridge.number(
                    @bridge.checked_call(
                      @bridge.get(bindings, "performance"),
                      "now",
                      [],
                    ),
                  ) -
                  @bridge.number(v_started),
                ),
              ),
              ("response", v_response),
              ("payload", v_payload),
            ])
          })
        })
        {
          let mut v_index : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_index, @bridge.value(10), "<"),
                  ),
                ) {
            let v_warm : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_probe, []),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_warm, "response"), "status"),
              @bridge.value(200),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_warm, "payload"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_warm, "payload"), "contract"),
              @bridge.value("moonclaw.moongate-route.v1"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_warm, "payload"), "ready"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_warm, "payload"), "default_model"),
              @bridge.value("moongate/benchmark-model"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(@bridge.get(v_warm, "payload"), "traffic_path"),
              @bridge.list([
                @bridge.value("moondesk"),
                @bridge.value("moonclaw"),
                @bridge.value("moongate"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_warm, "response"), "headers"),
                "get",
                [@bridge.value("x-moonclaw-instance-id")],
              ),
              v_instance_id,
            ])
            |> ignore
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
        }
        let v_sequential : @bridge.V = @bridge.list([])
        let v_sequential_started : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "performance"),
          "now",
          [],
        )
        {
          let mut v_index : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_index, @bridge.value(200), "<"),
                  ),
                ) {
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_probe, []),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_result, "payload"), "ready"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(v_sequential, "push", [
              @bridge.get(v_result, "elapsed"),
            ])
            |> ignore
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
        }
        let v_sequential_elapsed : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.checked_call(@bridge.get(bindings, "performance"), "now", []),
          ) -
          @bridge.number(v_sequential_started),
        )
        let v_concurrent : @bridge.V = @bridge.list([])
        let v_concurrent_started : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "performance"),
          "now",
          [],
        )
        {
          let mut v_batch : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_batch, @bridge.value(10), "<"),
                  ),
                ) {
            let v_results : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "all", [
                @bridge.checked_call(@bridge.global("Array"), "from", [
                  @bridge.object([("length", @bridge.value(20))]),
                  @bridge.value(() => @bridge.invoke(v_probe, [])),
                ]),
              ]),
            )
            for item_8545 in @bridge.entries(v_results) {
              let v_result : @bridge.V = item_8545
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(@bridge.get(v_result, "payload"), "ready"),
                @bridge.value(true),
              ])
              |> ignore
              @bridge.checked_call(v_concurrent, "push", [
                @bridge.get(v_result, "elapsed"),
              ])
              |> ignore
            }
            ({
              v_batch = @bridge.add(v_batch, @bridge.value(1))
              v_batch
            })
            |> ignore
          }
        }
        let v_concurrent_elapsed : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.checked_call(@bridge.get(bindings, "performance"), "now", []),
          ) -
          @bridge.number(v_concurrent_started),
        )
        let v_desk_sequential : @bridge.V = @bridge.list([])
        let v_desk_sequential_started : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "performance"),
          "now",
          [],
        )
        {
          let mut v_index : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_index, @bridge.value(100), "<"),
                  ),
                ) {
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_desk_probe, []),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_result, "response"), "status"),
              @bridge.value(200),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_result, "payload"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_result, "payload"), "ok"),
              @bridge.value(true),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_result, "payload"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_result, "payload"), "models"),
                "map",
                [
                  @bridge.value((v_model : @bridge.V) => {
                    @bridge.get(v_model, "name")
                  }),
                ],
              ),
              @bridge.list([@bridge.value("moongate/benchmark-model")]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.get(@bridge.get(v_result, "payload"), "route"),
                "traffic_path",
              ),
              @bridge.list([
                @bridge.value("moondesk"),
                @bridge.value("moonclaw"),
                @bridge.value("moongate"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(v_desk_sequential, "push", [
              @bridge.get(v_result, "elapsed"),
            ])
            |> ignore
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
        }
        let v_desk_sequential_elapsed : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.checked_call(@bridge.get(bindings, "performance"), "now", []),
          ) -
          @bridge.number(v_desk_sequential_started),
        )
        let v_desk_concurrent : @bridge.V = @bridge.list([])
        let v_desk_concurrent_started : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "performance"),
          "now",
          [],
        )
        {
          let mut v_batch : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(@bridge.compare(v_batch, @bridge.value(5), "<")),
                ) {
            let v_results : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "all", [
                @bridge.checked_call(@bridge.global("Array"), "from", [
                  @bridge.object([("length", @bridge.value(20))]),
                  @bridge.value(() => @bridge.invoke(v_desk_probe, [])),
                ]),
              ]),
            )
            for item_9649 in @bridge.entries(v_results) {
              let v_result : @bridge.V = item_9649
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(@bridge.get(v_result, "payload"), "ok"),
                @bridge.value(true),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_result, "payload"),
                ]),
              ])
              |> ignore
              @bridge.checked_call(v_desk_concurrent, "push", [
                @bridge.get(v_result, "elapsed"),
              ])
              |> ignore
            }
            ({
              v_batch = @bridge.add(v_batch, @bridge.value(1))
              v_batch
            })
            |> ignore
          }
        }
        let v_desk_concurrent_elapsed : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.checked_call(@bridge.get(bindings, "performance"), "now", []),
          ) -
          @bridge.number(v_desk_concurrent_started),
        )
        let v_invalid_auth : @bridge.V = @bridge.list([])
        let v_invalid_auth_started : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "performance"),
          "now",
          [],
        )
        {
          let mut v_index : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_index, @bridge.value(50), "<"),
                  ),
                ) {
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_probe, [
                @bridge.object([
                  (
                    "x-moonclaw-execution-token",
                    @bridge.checked_call(@bridge.value("b"), "repeat", [
                      @bridge.value(64),
                    ]),
                  ),
                  ("x-moonclaw-instance-id", v_instance_id),
                ]),
              ]),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_result, "response"), "status"),
              @bridge.value(401),
            ])
            |> ignore
            @bridge.checked_call(v_invalid_auth, "push", [
              @bridge.get(v_result, "elapsed"),
            ])
            |> ignore
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
        }
        let v_invalid_auth_elapsed : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.checked_call(@bridge.get(bindings, "performance"), "now", []),
          ) -
          @bridge.number(v_invalid_auth_started),
        )
        @bridge.resolve(@bridge.checked_invoke(v_close.val, [v_moon_gate]))
        |> ignore
        let v_unavailable : @bridge.V = @bridge.list([])
        let v_unavailable_started : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "performance"),
          "now",
          [],
        )
        {
          let mut v_index : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_index, @bridge.value(30), "<"),
                  ),
                ) {
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_probe, []),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_result, "response"), "status"),
              @bridge.value(200),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_result, "payload"), "ready"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_result, "payload"), "default_model"),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(v_unavailable, "push", [
              @bridge.get(v_result, "elapsed"),
            ])
            |> ignore
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
        }
        let v_unavailable_elapsed : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.checked_call(@bridge.get(bindings, "performance"), "now", []),
          ) -
          @bridge.number(v_unavailable_started),
        )
        let v_desk_unavailable : @bridge.V = @bridge.list([])
        let v_desk_unavailable_started : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "performance"),
          "now",
          [],
        )
        {
          let mut v_index : @bridge.V = @bridge.value(0)
          while @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_index, @bridge.value(10), "<"),
                  ),
                ) {
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_desk_probe, []),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_result, "response"), "status"),
              @bridge.value(200),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_result, "payload"), "ok"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(@bridge.get(v_result, "payload"), "models"),
              @bridge.list([]),
            ])
            |> ignore
            @bridge.checked_call(v_desk_unavailable, "push", [
              @bridge.get(v_result, "elapsed"),
            ])
            |> ignore
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
        }
        let v_desk_unavailable_elapsed : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.checked_call(@bridge.get(bindings, "performance"), "now", []),
          ) -
          @bridge.number(v_desk_unavailable_started),
        )
        let v_cases : @bridge.V = @bridge.list([
          @bridge.checked_invoke(v_summary, [
            @bridge.value("sequential-live-route"),
            v_sequential,
            v_sequential_elapsed,
          ]),
          @bridge.checked_invoke(v_summary, [
            @bridge.value("concurrent-live-route"),
            v_concurrent,
            v_concurrent_elapsed,
          ]),
          @bridge.checked_invoke(v_summary, [
            @bridge.value("moondesk-sequential-live-route"),
            v_desk_sequential,
            v_desk_sequential_elapsed,
          ]),
          @bridge.checked_invoke(v_summary, [
            @bridge.value("moondesk-concurrent-live-route"),
            v_desk_concurrent,
            v_desk_concurrent_elapsed,
          ]),
          @bridge.checked_invoke(v_summary, [
            @bridge.value("invalid-control-token"),
            v_invalid_auth,
            v_invalid_auth_elapsed,
          ]),
          @bridge.checked_invoke(v_summary, [
            @bridge.value("moongate-unavailable"),
            v_unavailable,
            v_unavailable_elapsed,
          ]),
          @bridge.checked_invoke(v_summary, [
            @bridge.value("moondesk-moongate-unavailable"),
            v_desk_unavailable,
            v_desk_unavailable_elapsed,
          ]),
        ])
        let v_limits : @bridge.V = @bridge.object([
          ("sequential_live_route_p95_ms", @bridge.value(10)),
          ("concurrent_live_route_p95_ms", @bridge.value(50)),
          ("moondesk_sequential_live_route_p95_ms", @bridge.value(25)),
          ("moondesk_concurrent_live_route_p95_ms", @bridge.value(100)),
          ("invalid_control_token_p95_ms", @bridge.value(10)),
          ("moongate_unavailable_p95_ms", @bridge.value(1000)),
          ("moondesk_moongate_unavailable_p95_ms", @bridge.value(1200)),
        ])
        let v_benchmark_evidence : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "stringify",
          [v_cases],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_cases, @bridge.text(@bridge.value(0))),
                "p95_ms",
              ),
              @bridge.get(v_limits, "sequential_live_route_p95_ms"),
              "<=",
            ),
          ),
          v_benchmark_evidence,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_cases, @bridge.text(@bridge.value(1))),
                "p95_ms",
              ),
              @bridge.get(v_limits, "concurrent_live_route_p95_ms"),
              "<=",
            ),
          ),
          v_benchmark_evidence,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_cases, @bridge.text(@bridge.value(2))),
                "p95_ms",
              ),
              @bridge.get(v_limits, "moondesk_sequential_live_route_p95_ms"),
              "<=",
            ),
          ),
          v_benchmark_evidence,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_cases, @bridge.text(@bridge.value(3))),
                "p95_ms",
              ),
              @bridge.get(v_limits, "moondesk_concurrent_live_route_p95_ms"),
              "<=",
            ),
          ),
          v_benchmark_evidence,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_cases, @bridge.text(@bridge.value(4))),
                "p95_ms",
              ),
              @bridge.get(v_limits, "invalid_control_token_p95_ms"),
              "<=",
            ),
          ),
          v_benchmark_evidence,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_cases, @bridge.text(@bridge.value(5))),
                "p95_ms",
              ),
              @bridge.get(v_limits, "moongate_unavailable_p95_ms"),
              "<=",
            ),
          ),
          v_benchmark_evidence,
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_cases, @bridge.text(@bridge.value(6))),
                "p95_ms",
              ),
              @bridge.get(v_limits, "moondesk_moongate_unavailable_p95_ms"),
              "<=",
            ),
          ),
          v_benchmark_evidence,
        ])
        |> ignore
        @bridge.checked_call(@bridge.global("console"), "log", [
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("contract", @bridge.value("moondesk.routing-benchmark.v1")),
              ("moondesk_binary", v_moondesk_bin),
              ("moonclaw_binary", v_moonclaw_bin),
              (
                "traffic_path",
                @bridge.list([
                  @bridge.value("moondesk"),
                  @bridge.value("moonclaw"),
                  @bridge.value("moongate"),
                ]),
              ),
              (
                "correctness",
                @bridge.object([
                  ("authenticated_instance_binding", @bridge.value(true)),
                  ("direct_provider_models_exposed", @bridge.value(false)),
                  ("invalid_auth_rejected", @bridge.value(true)),
                  ("moongate_failure_closed", @bridge.value(true)),
                ]),
              ),
              ("moonGate_requests", v_moon_gate_requests),
              ("limits", v_limits),
              ("cases", v_cases),
            ]),
          ]),
        ])
        |> ignore
        None
      })
      if @bridge.truth(@bridge.get(v_moon_gate, "listening")) {
        @bridge.resolve(@bridge.checked_invoke(v_close.val, [v_moon_gate]))
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(v_moondesk, () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_moondesk, "exitCode"),
                @bridge.null_value,
              ),
            )
          }),
        ) {
        @bridge.checked_call(v_moondesk, "kill", [@bridge.value("SIGTERM")])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.global("Promise"), "race", [
            @bridge.list([
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve_exit : @bridge.V) => {
                  @bridge.call(v_moondesk, "once", [
                    @bridge.value("exit"),
                    v_resolve_exit,
                  ])
                }),
              ]),
              @bridge.checked_invoke(v_wait, [@bridge.value(2000)]),
            ]),
          ]),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_moondesk, "exitCode"),
                @bridge.null_value,
              ),
            ),
          ) {
          @bridge.checked_call(v_moondesk, "kill", [@bridge.value("SIGKILL")])
          |> ignore
        }
      }
      if @bridge.truth(
          @bridge.and_then(v_moonclaw, () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_moonclaw, "exitCode"),
                @bridge.null_value,
              ),
            )
          }),
        ) {
        @bridge.checked_call(v_moonclaw, "kill", [@bridge.value("SIGTERM")])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.global("Promise"), "race", [
            @bridge.list([
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve_exit : @bridge.V) => {
                  @bridge.call(v_moonclaw, "once", [
                    @bridge.value("exit"),
                    v_resolve_exit,
                  ])
                }),
              ]),
              @bridge.checked_invoke(v_wait, [@bridge.value(2000)]),
            ]),
          ]),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_moonclaw, "exitCode"),
                @bridge.null_value,
              ),
            ),
          ) {
          @bridge.checked_call(v_moonclaw, "kill", [@bridge.value("SIGKILL")])
          |> ignore
        }
      }
      @bridge.checked_invoke(@bridge.get(bindings, "rmSync"), [
        v_temporary_root,
        @bridge.object([
          ("recursive", @bridge.value(true)),
          ("force", @bridge.value(true)),
        ]),
      ])
      |> ignore
      match outcome {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => return @bridge.invalid(failure)
      }
    }
    @bridge.object([])
  })
}
