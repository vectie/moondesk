///|
/// scripts/mooncode_live_runtime_smoke_lib.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_repo_root : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_moon_bin : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_moonclaw_bin : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_moonclaw_root : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ui_dist : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_host : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_suite_root : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pids : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_assert : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_accepted_command_id : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sleep : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_random_port : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_suite_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_log_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_spawn_logged : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_process_still_running : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_wait_for : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request_json : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fetch_canonical_session : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_json_file : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_write_moon_claw_service_config : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start_moon_claw : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start_moondesk : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cleanup_processes : Ref[@bridge.V] = Ref(@bridge.missing)
  v_assert.val = @bridge.value((v_condition : @bridge.V, v_message : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_condition))) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [v_message]),
      )
    }
    @bridge.missing
  })
  v_accepted_command_id.val = @bridge.value((v_payload : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_payload)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(v_payload)),
              @bridge.value("object"),
            ),
          )
        }),
      ) {
      return @bridge.value("")
    }
    return @bridge.alternative(
      @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_payload, "command_id"), () => {
            @bridge.get(@bridge.get(v_payload, "mooncode_turn"), "command_id")
          }),
          () => @bridge.get(v_payload, "turn_id"),
        ),
        () => {
          @bridge.get(
            @bridge.method_if(
              @bridge.get(
                @bridge.get(v_payload, "mooncode_conversation"),
                "turns",
              ),
              "at",
              [@bridge.value(-@bridge.number(@bridge.value(1)))],
            ),
            "command_id",
          )
        },
      ),
      () => @bridge.value(""),
    )
  })
  v_sleep.val = @bridge.value((v_ms : @bridge.V) => {
    return @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_resolve : @bridge.V) => {
        @bridge.invoke(@bridge.global("setTimeout"), [v_resolve, v_ms])
      }),
    ])
  })
  v_random_port.val = @bridge.value((v_base : @bridge.V) => {
    return @bridge.add(
      v_base,
      @bridge.call(@bridge.global("Math"), "floor", [
        @bridge.value(
          @bridge.number(@bridge.call(@bridge.global("Math"), "random", [])) *
          @bridge.number(@bridge.value(1000)),
        ),
      ]),
    )
  })
  v_suite_path.val = @bridge.variadic(
    @bridge.value((v_parts : @bridge.V) => {
      return @bridge.call(
        @bridge.get(bindings, "path"),
        "join",
        @bridge.spread([
          @bridge.list([v_suite_root.val]),
          @bridge.call(@bridge.global("Array"), "from", [v_parts]),
        ]),
      )
    }),
  )
  v_log_path.val = @bridge.value((v_name : @bridge.V) => {
    return @bridge.call(@bridge.get(bindings, "path"), "join", [
      v_suite_root.val,
      @bridge.value("" + @bridge.text(v_name) + ".log"),
    ])
  })
  v_spawn_logged.val = @bridge.value((
    v_label : @bridge.V,
    v_command : @bridge.V,
    v_args : @bridge.V,
    v_cwd : @bridge.V,
  ) => {
    let v_stdout : @bridge.V = @bridge.call(
      @bridge.get(bindings, "fs"),
      "openSync",
      [
        @bridge.invoke(v_log_path.val, [
          @bridge.value("" + @bridge.text(v_label) + ".out"),
        ]),
        @bridge.value("a"),
      ],
    )
    let v_stderr : @bridge.V = @bridge.call(
      @bridge.get(bindings, "fs"),
      "openSync",
      [
        @bridge.invoke(v_log_path.val, [
          @bridge.value("" + @bridge.text(v_label) + ".err"),
        ]),
        @bridge.value("a"),
      ],
    )
    let v_child : @bridge.V = @bridge.invoke(@bridge.get(bindings, "spawn"), [
      v_command,
      v_args,
      @bridge.object([
        ("cwd", v_cwd),
        ("stdio", @bridge.list([@bridge.value("ignore"), v_stdout, v_stderr])),
      ]),
    ])
    @bridge.call(v_pids.val, "push", [v_child]) |> ignore
    return v_child
  })
  v_process_still_running.val = @bridge.value((v_child : @bridge.V) => {
    return @bridge.and_then(
      @bridge.value(
        @bridge.loose_equal(
          @bridge.get(v_child, "exitCode"),
          @bridge.null_value,
        ),
      ),
      () => {
        @bridge.value(
          @bridge.loose_equal(
            @bridge.get(v_child, "signalCode"),
            @bridge.null_value,
          ),
        )
      },
    )
  })
  v_wait_for.val = @bridge.value((
    v_label : @bridge.V,
    v_fn : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_timeout_ms : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(30000)
      })
      let v_deadline : @bridge.V = @bridge.add(
        @bridge.checked_call(@bridge.global("Date"), "now", []),
        v_timeout_ms,
      )
      let mut v_last : @bridge.V = @bridge.missing
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Date"), "now", []),
                  v_deadline,
                  "<",
                ),
              ),
            ) {
        ({
          v_last = @bridge.resolve(@bridge.checked_invoke(v_fn, []))
          v_last
        })
        |> ignore
        if @bridge.truth(v_last) {
          return v_last
        }
        @bridge.resolve(
          @bridge.checked_invoke(v_sleep.val, [@bridge.value(100)]),
        )
        |> ignore
      }
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value(
            "Timed out waiting for " +
            @bridge.text(v_label) +
            "; last=" +
            @bridge.text(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [v_last]),
            ) +
            "",
          ),
        ]),
      )
    })
  })
  v_request_json.val = @bridge.value((
    v_url : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.object([])
      })
      let v_expected : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.list([@bridge.value(200)])
      })
      let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          v_url,
          {
            let object_2317 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_2317, v_options,
            ])
            |> ignore
            @bridge.put(
              object_2317,
              "headers",
              {
                let object_2348 = @bridge.object([])
                @bridge.put(
                  object_2348,
                  "content-type",
                  @bridge.value("application/json"),
                )
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_2348,
                  @bridge.alternative(@bridge.get(v_options, "headers"), () => {
                    @bridge.object([])
                  }),
                ])
                |> ignore
                object_2348
              },
            )
            |> ignore
            object_2317
          },
        ]),
      )
      v_text.val = @bridge.resolve(@bridge.checked_call(v_response, "text", []))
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
          ({
            v_body = @bridge.object([("text", v_text.val)])
            v_body
          })
          |> ignore
      }
      @bridge.checked_invoke(v_assert.val, [
        @bridge.checked_call(v_expected, "includes", [
          @bridge.get(v_response, "status"),
        ]),
        @bridge.value(
          "HTTP " +
          @bridge.text(@bridge.get(v_response, "status")) +
          " for " +
          @bridge.text(v_url) +
          ": " +
          @bridge.text(v_text.val) +
          "",
        ),
      ])
      |> ignore
      return v_body
    })
  })
  v_fetch_canonical_session.val = @bridge.value((
    v_base : @bridge.V,
    v_session_id : @bridge.V,
  ) => {
    @bridge.promise(() => {
      return @bridge.resolve(
        @bridge.checked_invoke(v_request_json.val, [
          @bridge.value(
            "" +
            @bridge.text(v_base) +
            "/api/mooncode/sessions/" +
            @bridge.text(
              @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                v_session_id,
              ]),
            ) +
            "?format=chat",
          ),
        ]),
      )
    })
  })
  v_read_json_file.val = @bridge.value((v_file : @bridge.V) => {
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.call(@bridge.get(bindings, "fs"), "readFileSync", [
              v_file,
              @bridge.value("utf8"),
            ]),
          ]),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    @bridge.missing
  })
  v_write_moon_claw_service_config.val = @bridge.value(() => {
    let v_service_path : @bridge.V = @bridge.invoke(v_suite_path.val, [
      @bridge.value(".moonsuite/products/moonclaw/service.json"),
    ])
    @bridge.call(@bridge.get(bindings, "fs"), "mkdirSync", [
      @bridge.call(@bridge.get(bindings, "path"), "dirname", [v_service_path]),
      @bridge.object([("recursive", @bridge.value(true))]),
    ])
    |> ignore
    let v_portable : @bridge.V = @bridge.value(
      !@bridge.equal(v_moonclaw_bin.val, @bridge.value("")),
    )
    @bridge.call(@bridge.get(bindings, "fs"), "writeFileSync", [
      v_service_path,
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("kind", @bridge.value("moondesk-moonclaw-service.v1")),
              (
                "cwd",
                if @bridge.truth(v_portable) {
                  v_suite_root.val
                } else {
                  v_moonclaw_root.val
                },
              ),
              (
                "daemon",
                @bridge.object([
                  (
                    "command",
                    if @bridge.truth(v_portable) {
                      v_moonclaw_bin.val
                    } else {
                      v_moon_bin.val
                    },
                  ),
                  (
                    "args",
                    if @bridge.truth(v_portable) {
                      @bridge.list([
                        @bridge.value("daemon"),
                        @bridge.value("--port"),
                        @bridge.value("0"),
                        @bridge.value("--serve"),
                        v_suite_root.val,
                      ])
                    } else {
                      @bridge.list([
                        @bridge.value("run"),
                        @bridge.value("cmd/main"),
                        @bridge.value("--"),
                        @bridge.value("daemon"),
                        @bridge.value("--port"),
                        @bridge.value("0"),
                        @bridge.value("--serve"),
                        v_suite_root.val,
                      ])
                    },
                  ),
                ]),
              ),
            ]),
            @bridge.null_value,
            @bridge.value(2),
          ]),
        ) +
        "\n",
      ),
    ])
    |> ignore
    @bridge.missing
  })
  v_start_moon_claw.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_portable : @bridge.V = @bridge.value(
        !@bridge.equal(v_moonclaw_bin.val, @bridge.value("")),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_portable))) {
        @bridge.checked_invoke(v_assert.val, [
          @bridge.checked_call(@bridge.get(bindings, "fs"), "existsSync", [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_moonclaw_root.val,
              @bridge.value("moon.mod"),
            ]),
          ]),
          @bridge.value(
            "MoonClaw checkout not found: " +
            @bridge.text(v_moonclaw_root.val) +
            "",
          ),
        ])
        |> ignore
      }
      @bridge.checked_invoke(v_write_moon_claw_service_config.val, []) |> ignore
      let v_child : @bridge.V = @bridge.checked_invoke(v_spawn_logged.val, [
        @bridge.value("moonclaw"),
        if @bridge.truth(v_portable) {
          v_moonclaw_bin.val
        } else {
          v_moon_bin.val
        },
        if @bridge.truth(v_portable) {
          @bridge.list([
            @bridge.value("daemon"),
            @bridge.value("--port"),
            @bridge.value("0"),
            @bridge.value("--serve"),
            v_suite_root.val,
          ])
        } else {
          @bridge.list([
            @bridge.value("run"),
            @bridge.value("cmd/main"),
            @bridge.value("--"),
            @bridge.value("daemon"),
            @bridge.value("--port"),
            @bridge.value("0"),
            @bridge.value("--serve"),
            v_suite_root.val,
          ])
        },
        if @bridge.truth(v_portable) {
          v_suite_root.val
        } else {
          v_moonclaw_root.val
        },
      ])
      let v_info_path : @bridge.V = @bridge.checked_invoke(v_suite_path.val, [
        @bridge.value(".moonsuite/products/moonclaw/daemon.json"),
      ])
      let v_info : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_wait_for.val, [
          @bridge.value("MoonClaw daemon info"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_process_still_running.val, [v_child]),
                  ),
                ),
              ) {
              return @bridge.throw_error(
                @bridge.construct(@bridge.global("Error"), [
                  @bridge.value(
                    "MoonClaw daemon exited early; see " +
                    @bridge.text(
                      @bridge.invoke(v_log_path.val, [
                        @bridge.value("moonclaw.err"),
                      ]),
                    ) +
                    "",
                  ),
                ]),
              )
            }
            let v_parsed : @bridge.V = @bridge.invoke(v_read_json_file.val, [
              v_info_path,
            ])
            return if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_parsed, "port"),
                      @bridge.value(0),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_parsed, "pid"),
                        @bridge.value(0),
                        ">",
                      ),
                    )
                  },
                ),
              ) {
              v_parsed
            } else {
              @bridge.null_value
            }
          }),
          @bridge.value(60000),
        ]),
      )
      let v_base : @bridge.V = @bridge.value(
        "http://localhost:" + @bridge.text(@bridge.get(v_info, "port")) + "",
      )
      @bridge.resolve(
        @bridge.checked_invoke(v_wait_for.val, [
          @bridge.value("MoonClaw native capabilities"),
          @bridge.value(() => {
            @bridge.promise(() => {
              match
                @bridge.attempt_async(() => {
                  let v_capabilities : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_request_json.val, [
                      @bridge.value(
                        "" + @bridge.text(v_base) + "/v1/code/capabilities",
                      ),
                    ]),
                  )
                  return Some(
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_capabilities, "native_runtime_ready"),
                            @bridge.value(true),
                          ),
                        ),
                      ) {
                      v_capabilities
                    } else {
                      @bridge.null_value
                    },
                  )
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(_) => return @bridge.null_value
              }
              @bridge.missing
            })
          }),
          @bridge.value(30000),
        ]),
      )
      |> ignore
      return @bridge.object([("base", v_base), ("info", v_info)])
    })
  })
  v_start_moondesk.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.checked_invoke(v_assert.val, [
        @bridge.checked_call(@bridge.get(bindings, "fs"), "existsSync", [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_ui_dist.val,
            @bridge.value("index.html"),
          ]),
        ]),
        @bridge.value("UI dist not found: " + @bridge.text(v_ui_dist.val) + ""),
      ])
      |> ignore
      let v_port : @bridge.V = @bridge.checked_invoke(
        @bridge.global("Number"),
        [
          @bridge.alternative(
            @bridge.get(@bridge.get(@bridge.global("process"), "env"), "PORT"),
            () => {
              @bridge.checked_invoke(v_random_port.val, [@bridge.value(5600)])
            },
          ),
        ],
      )
      let v_child : @bridge.V = @bridge.checked_invoke(v_spawn_logged.val, [
        @bridge.value("moondesk"),
        v_moon_bin.val,
        @bridge.list([
          @bridge.value("run"),
          @bridge.value("cmd/main"),
          @bridge.value("--"),
          @bridge.value("serve"),
          v_suite_root.val,
          @bridge.value("--ui"),
          v_ui_dist.val,
          @bridge.value("--host"),
          v_host.val,
          @bridge.value("--port"),
          @bridge.checked_invoke(@bridge.global("String"), [v_port]),
        ]),
        v_repo_root.val,
      ])
      let v_base : @bridge.V = @bridge.value(
        "http://" + @bridge.text(v_host.val) + ":" + @bridge.text(v_port) + "",
      )
      @bridge.resolve(
        @bridge.checked_invoke(v_wait_for.val, [
          @bridge.value("MoonDesk health"),
          @bridge.value(() => {
            @bridge.promise(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(v_process_still_running.val, [
                        v_child,
                      ]),
                    ),
                  ),
                ) {
                return @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value(
                      "MoonDesk exited early; see " +
                      @bridge.text(
                        @bridge.checked_invoke(v_log_path.val, [
                          @bridge.value("moondesk.err"),
                        ]),
                      ) +
                      "",
                    ),
                  ]),
                )
              }
              match
                @bridge.attempt_async(() => {
                  let v_response : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(@bridge.global("fetch"), [
                      @bridge.value(
                        "" + @bridge.text(v_base) + "/__moondesk_health",
                      ),
                    ]),
                  )
                  return Some(@bridge.get(v_response, "ok"))
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(_) => return @bridge.value(false)
              }
              @bridge.missing
            })
          }),
          @bridge.value(30000),
        ]),
      )
      |> ignore
      return @bridge.object([("base", v_base)])
    })
  })
  v_cleanup_processes.val = @bridge.value(() => {
    for item_5754 in @bridge.entries(@bridge.call(v_pids.val, "reverse", [])) {
      let v_child : @bridge.V = item_5754
      if @bridge.truth(@bridge.invoke(v_process_still_running.val, [v_child])) {
        @bridge.call(v_child, "kill", []) |> ignore
      }
    }
    @bridge.missing
  })
  v_repo_root.val = @bridge.call(@bridge.get(bindings, "path"), "resolve", [
    @bridge.call(@bridge.get(bindings, "path"), "dirname", [
      @bridge.get(
        @bridge.construct(@bridge.global("URL"), [
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
        "pathname",
      ),
    ]),
    @bridge.value(".."),
  ])
  let v_workspace_root : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "resolve",
    [v_repo_root.val, @bridge.value("..")],
  )
  v_moon_bin.val = @bridge.alternative(
    @bridge.alternative(
      @bridge.get(@bridge.get(@bridge.global("process"), "env"), "MOON_BIN"),
      () => @bridge.get(@bridge.get(@bridge.global("process"), "env"), "MOON"),
    ),
    () => @bridge.value("moon"),
  )
  v_moonclaw_bin.val = @bridge.alternative(
    @bridge.get(@bridge.get(@bridge.global("process"), "env"), "MOONCLAW_BIN"),
    () => @bridge.value(""),
  )
  v_moonclaw_root.val = @bridge.call(@bridge.get(bindings, "path"), "resolve", [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "MOONCLAW_ROOT",
      ),
      () => {
        @bridge.call(@bridge.get(bindings, "path"), "join", [
          v_workspace_root,
          @bridge.value("moonclaw"),
        ])
      },
    ),
  ])
  v_ui_dist.val = @bridge.call(@bridge.get(bindings, "path"), "resolve", [
    @bridge.alternative(
      @bridge.get(@bridge.get(@bridge.global("process"), "env"), "UI_DIST"),
      () => {
        @bridge.call(@bridge.get(bindings, "path"), "join", [
          v_repo_root.val,
          @bridge.value("ui/rabbita-desk/dist"),
        ])
      },
    ),
  ])
  v_host.val = @bridge.value("127.0.0.1")
  v_suite_root.val = @bridge.call(@bridge.get(bindings, "fs"), "mkdtempSync", [
    @bridge.call(@bridge.get(bindings, "path"), "join", [
      v_repo_root.val,
      @bridge.value("_build/mooncode-live-runtime-"),
    ]),
  ])
  v_pids.val = @bridge.list([])
  @bridge.object([
    ("repoRoot", v_repo_root.val),
    ("workspaceRoot", v_workspace_root),
    ("moonBin", v_moon_bin.val),
    ("moonclawBin", v_moonclaw_bin.val),
    ("moonclawRoot", v_moonclaw_root.val),
    ("uiDist", v_ui_dist.val),
    ("host", v_host.val),
    ("suiteRoot", v_suite_root.val),
    ("assert", v_assert.val),
    ("acceptedCommandId", v_accepted_command_id.val),
    ("sleep", v_sleep.val),
    ("suitePath", v_suite_path.val),
    ("logPath", v_log_path.val),
    ("processStillRunning", v_process_still_running.val),
    ("waitFor", v_wait_for.val),
    ("requestJson", v_request_json.val),
    ("fetchCanonicalSession", v_fetch_canonical_session.val),
    ("startMoonClaw", v_start_moon_claw.val),
    ("startMoondesk", v_start_moondesk.val),
    ("cleanupProcesses", v_cleanup_processes.val),
  ])
}
