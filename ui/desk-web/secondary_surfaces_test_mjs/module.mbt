///|
/// ui/rabbita-desk/secondary-surfaces.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_surface_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  v_surface_runtime.val = @bridge.value((
    v_file : @bridge.V,
    _v_exports : @bridge.V,
  ) => {
    let v_window : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_view : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
    v_draw.val = @bridge.value(() => {
      @bridge.call(v_view.val, "set_render", [
        @bridge.value(() => {
          @bridge.call(
            @bridge.get(@bridge.get(v_window.val, "document"), "body"),
            "replaceChildren",
            [@bridge.call(v_view.val, "renderPreferencesTab", [])],
          )
        }),
      ])
      |> ignore
      @bridge.invoke(@bridge.call(v_view.val, "get_render", []), []) |> ignore
      @bridge.missing
    })
    let v_dom : @bridge.V = @bridge.construct(@bridge.get(bindings, "JSDOM"), [
      @bridge.value("<main></main>"),
      @bridge.object([
        ("url", @bridge.value("http://localhost/?locale=zh-Hans")),
        ("runScripts", @bridge.value("outside-only")),
      ]),
    ])
    let group_826 : @bridge.V = v_dom
    v_window.val = @bridge.get(group_826, "window")
    let v_requests : @bridge.V = @bridge.list([])
    @bridge.put(
      v_window.val,
      "fetch",
      @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
        @bridge.construct(@bridge.global("Promise"), [
          @bridge.value((v_resolve : @bridge.V) => {
            @bridge.call(v_requests, "push", [
              @bridge.object([
                ("url", v_url),
                ("options", v_options),
                ("resolve", v_resolve),
              ]),
            ])
          }),
        ])
      }),
    )
    |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      v_window.val,
      @bridge.object([
        ("localDateTime", @bridge.get(bindings, "localDateTime")),
        ("zonedInputSeconds", @bridge.get(bindings, "zonedInputSeconds")),
        ("scheduleOccurrences", @bridge.get(bindings, "scheduleOccurrences")),
        ("iconMarkup", @bridge.get(bindings, "iconMarkup")),
        ("setIconButton", @bridge.get(bindings, "setIconButton")),
        ("syncKnowledgeActions", @bridge.get(bindings, "syncKnowledgeActions")),
        (
          "captureKnowledgeDraft",
          @bridge.get(bindings, "captureKnowledgeDraft"),
        ),
        ("requestAnimationFrame", @bridge.value(() => @bridge.missing)),
      ]),
    ])
    |> ignore
    v_view.val = @bridge.invoke(@bridge.get(bindings, "instantiate"), [
      v_file,
      v_window.val,
    ])
    @bridge.put(
      v_window.val,
      "surface",
      {
        let object_1334 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_1334,
          v_view.val,
        ])
        |> ignore
        @bridge.put(object_1334, "draw", v_draw.val) |> ignore
        @bridge.put(object_1334, "attach", v_draw.val) |> ignore
        @bridge.put(
          object_1334,
          "setWorkspace",
          @bridge.value((v_id : @bridge.V) => {
            @bridge.put(
              @bridge.call(v_view.val, "get_serverState", []),
              "workspace_id",
              v_id,
            )
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        object_1334
      },
    )
    |> ignore
    return @bridge.object([
      ("dom", v_dom),
      ("window", v_window.val),
      ("requests", v_requests),
      ("api", @bridge.get(v_window.val, "surface")),
    ])
  })
  let _v_read : @bridge.V = @bridge.value((v_file : @bridge.V) => {
    @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
      @bridge.construct(@bridge.global("URL"), [
        v_file,
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
      @bridge.value("utf8"),
    ])
  })
  let v_tick : @bridge.V = @bridge.value(() => {
    @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_resolve : @bridge.V) => {
        @bridge.invoke(@bridge.global("setTimeout"), [
          v_resolve,
          @bridge.value(0),
        ])
      }),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "calendar presents pending, error, retry and empty states in order",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_surface_runtime.val, [
          @bridge.value("./book-calendar-runtime.js"),
          @bridge.value("renderBookCalendar"),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.get(v_h, "api"),
              "renderBookCalendar",
              [
                @bridge.object([
                  ("workspace_id", @bridge.value("calendar-test")),
                ]),
              ],
            )
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "body",
              ),
              "append",
              [v_root],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[role=\"status\"]"),
                ]),
                "textContent",
              ),
              @bridge.value("Loading calendar…"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".document-tool-empty"),
              ]),
              @bridge.null_value,
              @bridge.value("pending is not an empty result"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolve",
              [@bridge.object([("ok", @bridge.value(false))])],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[role=\"status\"]"),
                ]),
                "textContent",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("could not be loaded"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".document-tool-empty"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("button[aria-label=\"Refresh\"]"),
              ]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([("events", @bridge.list([]))])
                      })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[role=\"status\"]"),
                ]),
                "textContent",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value(".document-tool-empty"),
                ]),
                "textContent",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("No upcoming events"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "setup failure ends loading and refresh recovers without showing stale failure",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_surface_runtime.val, [
          @bridge.value("./mooncode-setup-runtime.js"),
          @bridge.value("mount"),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.get(@bridge.get(v_h, "window"), "document"),
              "querySelector",
              [@bridge.value("main")],
            )
            @bridge.put(
              @bridge.get(v_root, "dataset"),
              "workspaceId",
              @bridge.value("setup-retry"),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(v_h, "api"), "mount", [v_root])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(v_root, "textContent"),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Loading setup"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[data-action=\"refresh\"]"),
                ]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(false)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => @bridge.object([]))
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(
              @bridge.get(bindings, "assert"),
              "doesNotMatch",
              [
                @bridge.get(v_root, "textContent"),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("Loading setup"),
                  @bridge.value(""),
                ]),
              ],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[data-setup-status]"),
                ]),
                "textContent",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("could not be loaded"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("[data-action=\"refresh\"]"),
              ]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(v_root, "textContent"),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("Loading setup"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([
                          ("skills", @bridge.list([])),
                          ("instructions", @bridge.value("Saved instructions")),
                        ])
                      })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(
              @bridge.get(bindings, "assert"),
              "doesNotMatch",
              [
                @bridge.get(v_root, "textContent"),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("Loading setup|could not be loaded"),
                  @bridge.value(""),
                ]),
              ],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.checked_call(v_root, "querySelector", [
                    @bridge.value("[data-setup-status]"),
                  ]),
                  "dataset",
                ),
                "error",
              ),
              @bridge.value("false"),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "room refresh clears an error even when the successful payload is unchanged",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_surface_runtime.val, [
          @bridge.value("./workspace-room-runtime.js"),
          @bridge.value("renderWorkspaceRoom"),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.get(v_h, "api"),
              "renderWorkspaceRoom",
              [@bridge.object([("workspace_id", @bridge.value("room-retry"))])],
            )
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "body",
              ),
              "append",
              [v_root],
            )
            |> ignore
            let v_payload : @bridge.V = @bridge.object([
              (
                "channels",
                @bridge.list([
                  @bridge.object([
                    ("id", @bridge.value("general")),
                    ("title", @bridge.value("General")),
                  ]),
                ]),
              ),
              ("messages", @bridge.list([])),
              ("presence", @bridge.list([])),
            ])
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => { return v_payload })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("[aria-label=\"Refresh\"]"),
              ]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".document-tool-empty"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "resolve",
              [@bridge.object([("ok", @bridge.value(false))])],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[role=\"status\"]"),
                ]),
                "textContent",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("could not be loaded"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".document-tool-empty"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("[aria-label=\"Refresh\"]"),
              ]),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(2)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => { return v_payload })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[role=\"status\"]"),
                ]),
                "textContent",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value(".document-tool-empty"),
                ]),
                "textContent",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("No messages"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[aria-label=\"Refresh\"]"),
                ]),
                "disabled",
              ),
              @bridge.value(false),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "room follows a channel selected during an earlier refresh without flashing emptiness",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_surface_runtime.val, [
          @bridge.value("./workspace-room-runtime.js"),
          @bridge.value("renderWorkspaceRoom"),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.get(v_h, "api"),
              "renderWorkspaceRoom",
              [
                @bridge.object([
                  ("workspace_id", @bridge.value("room-channels")),
                ]),
              ],
            )
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "body",
              ),
              "append",
              [v_root],
            )
            |> ignore
            let v_payload : @bridge.V = @bridge.object([
              (
                "channels",
                @bridge.list([
                  @bridge.object([
                    ("id", @bridge.value("general")),
                    ("title", @bridge.value("General")),
                  ]),
                  @bridge.object([
                    ("id", @bridge.value("design")),
                    ("title", @bridge.value("Design")),
                  ]),
                ]),
              ),
              ("messages", @bridge.list([])),
              ("presence", @bridge.list([])),
            ])
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => { return v_payload })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value("[aria-label=\"Refresh\"]"),
              ]),
              "click",
              [],
            )
            |> ignore
            let v_design : @bridge.V = @bridge.checked_call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.checked_call(v_root, "querySelectorAll", [
                      @bridge.value("button"),
                    ]),
                  ]),
                ]),
              ),
              "find",
              [
                @bridge.value((v_button : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_button, "textContent"),
                      @bridge.value("Design"),
                    ),
                  )
                }),
              ],
            )
            @bridge.checked_call(v_design, "click", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".document-tool-empty"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => { return v_payload })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_h, "requests"),
                  @bridge.text(@bridge.value(2)),
                ),
                "url",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("channel=design"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".document-tool-empty"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(2)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => { return v_payload })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.checked_call(v_root, "querySelectorAll", [
                          @bridge.value("button"),
                        ]),
                      ]),
                    ]),
                  ),
                  "find",
                  [
                    @bridge.value((v_button : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_button, "textContent"),
                          @bridge.value("Design"),
                        ),
                      )
                    }),
                  ],
                ),
                "getAttribute",
                [@bridge.value("aria-pressed")],
              ),
              @bridge.value("true"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".document-tool-empty"),
              ]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "background shell redraw retains local tool inputs, focus and scroll without reloading it",
    ),
    @bridge.value(() => {
      let v_h : @bridge.V = @bridge.invoke(v_surface_runtime.val, [
        @bridge.value("./workspace-features-runtime.js"),
        @bridge.value(
          "renderLocalTool, localToolPosition, restoreLocalToolPosition",
        ),
      ])
      {
        let outcome = @bridge.attempt(() => {
          let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_root : @bridge.V = @bridge.call(
            @bridge.get(@bridge.get(v_h, "window"), "document"),
            "querySelector",
            [@bridge.value("main")],
          )
          let mut v_loads : @bridge.V = @bridge.value(0)
          let v_create : @bridge.V = @bridge.value(() => {
            ({
              let prior = v_loads
              ({
                v_loads = @bridge.add(v_loads, @bridge.value(1))
                v_loads
              })
              |> ignore
              prior
            })
            |> ignore
            let v_body : @bridge.V = @bridge.call(
              @bridge.get(@bridge.get(v_h, "window"), "document"),
              "createElement",
              [@bridge.value("div")],
            )
            @bridge.call(v_body, "append", [
              @bridge.call(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "createElement",
                [@bridge.value("input")],
              ),
            ])
            |> ignore
            return v_body
          })
          let v_state : @bridge.V = @bridge.object([
            ("workspace_id", @bridge.value("book-a")),
            ("selected_document", @bridge.value("wiki/report.md")),
          ])
          v_body.val = @bridge.call(
            @bridge.get(v_h, "api"),
            "renderLocalTool",
            [v_state, @bridge.value("calendar"), v_create],
          )
          @bridge.call(v_root, "append", [v_body.val]) |> ignore
          let v_input : @bridge.V = @bridge.call(v_body.val, "querySelector", [
            @bridge.value("input"),
          ])
          @bridge.put(v_input, "value", @bridge.value("Unsent event")) |> ignore
          @bridge.call(v_input, "focus", []) |> ignore
          @bridge.put(v_body.val, "scrollTop", @bridge.value(240)) |> ignore
          let v_position : @bridge.V = @bridge.call(
            @bridge.get(v_h, "api"),
            "localToolPosition",
            [],
          )
          @bridge.call(v_root, "replaceChildren", []) |> ignore
          @bridge.call(v_root, "append", [
            @bridge.call(@bridge.get(v_h, "api"), "renderLocalTool", [
              {
                let object_7072 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_7072, v_state,
                ])
                |> ignore
                @bridge.put(
                  object_7072,
                  "code_status",
                  @bridge.value("poll updated"),
                )
                |> ignore
                object_7072
              },
              @bridge.value("calendar"),
              v_create,
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_h, "api"), "restoreLocalToolPosition", [
            v_position,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_loads,
            @bridge.value(1),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_h, "window"), "document"),
              "activeElement",
            ),
            v_input,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_input, "value"),
            @bridge.value("Unsent event"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_body.val, "scrollTop"),
            @bridge.value(240),
          ])
          |> ignore
          @bridge.call(v_root, "replaceChildren", [
            @bridge.call(@bridge.get(v_h, "api"), "renderLocalTool", [
              @bridge.object([("workspace_id", @bridge.value("book-b"))]),
              @bridge.value("calendar"),
              v_create,
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(v_h, "api"), "restoreLocalToolPosition", [
            v_position,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_loads,
            @bridge.value(2),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [@bridge.value("input")]),
              "value",
            ),
            @bridge.value(""),
          ])
          |> ignore
          None
        })
        @bridge.call(@bridge.get(@bridge.get(v_h, "dom"), "window"), "close", [])
        |> ignore
        match outcome {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.throw_error(failure)
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "document and workflow pickers keep file names and secondary actions local",
    ),
    @bridge.value(() => {
      let v_h : @bridge.V = @bridge.invoke(v_surface_runtime.val, [
        @bridge.value("./workspace-features-runtime.js"),
        @bridge.value("renderSearch"),
      ])
      {
        let outcome = @bridge.attempt(() => {
          for
            item_7794 in @bridge.entries(
              @bridge.list([
                @bridge.value("document"),
                @bridge.value("workflow"),
              ]),
            ) {
            let v_purpose : @bridge.V = item_7794
            let v_panel : @bridge.V = @bridge.call(
              @bridge.get(v_h, "api"),
              "renderSearch",
              [
                @bridge.object([
                  ("purpose", v_purpose),
                  ("mode", @bridge.value("files")),
                  ("query", @bridge.value("Skills")),
                  (
                    "hits",
                    @bridge.list([
                      @bridge.object([
                        ("title", @bridge.value("Skills")),
                        ("path", @bridge.value("Skills")),
                        ("kind", @bridge.value("text")),
                        ("workspace_name", @bridge.value("Review")),
                        ("workspace_id", @bridge.value("book")),
                      ]),
                    ]),
                  ),
                ]),
              ],
            )
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.call(v_panel, "querySelector", [
                @bridge.value(".universal-search-modes"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.call(v_panel, "querySelector", [
                @bridge.value(".universal-result-pin"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.call(v_panel, "querySelector", [
                    @bridge.value(".universal-result-main strong"),
                  ]),
                  "dataset",
                ),
                "i18nScope",
              ),
              @bridge.value("content"),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.call(v_panel, "querySelector", [
                  @bridge.value(".universal-result-main strong"),
                ]),
                "textContent",
              ),
              @bridge.value("Skills"),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.call(v_panel, "querySelector", [
                  @bridge.value(".universal-search-more"),
                ]),
                "open",
              ),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.call(
                @bridge.call(v_panel, "querySelector", [
                  @bridge.value(".universal-search-more summary"),
                ]),
                "getAttribute",
                [@bridge.value("aria-label")],
              ),
              @bridge.value("More file actions"),
            ])
            |> ignore
          }
          None
        })
        @bridge.call(@bridge.get(@bridge.get(v_h, "dom"), "window"), "close", [])
        |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "calendar requires a meaningful title and increasing times before saving",
    ),
    @bridge.value(() => {
      let v_h : @bridge.V = @bridge.invoke(v_surface_runtime.val, [
        @bridge.value("./book-calendar-runtime.js"),
        @bridge.value("renderBookCalendar"),
      ])
      {
        let outcome = @bridge.attempt(() => {
          let v_root : @bridge.V = @bridge.call(
            @bridge.get(v_h, "api"),
            "renderBookCalendar",
            [
              @bridge.object([
                ("workspace_id", @bridge.value("calendar-inputs")),
              ]),
            ],
          )
          @bridge.call(
            @bridge.call(
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_root, "querySelectorAll", [
                  @bridge.value("button"),
                ]),
              ]),
              "find",
              [
                @bridge.value((v_button : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_button, "textContent"),
                      @bridge.value("New event"),
                    ),
                  )
                }),
              ],
            ),
            "click",
            [],
          )
          |> ignore
          let group_8994 : @bridge.V = @bridge.call(
            v_root,
            "querySelectorAll",
            [@bridge.value("input")],
          )
          let v_title : @bridge.V = @bridge.get(group_8994, "0")
          let v_start : @bridge.V = @bridge.get(group_8994, "2")
          let v_end : @bridge.V = @bridge.get(group_8994, "3")
          let v_submit : @bridge.V = @bridge.call(v_root, "querySelector", [
            @bridge.value("button[type=\"submit\"]"),
          ])
          let v_input : @bridge.V = @bridge.value((
            v_node : @bridge.V,
            v_value : @bridge.V,
          ) => {
            @bridge.put(v_node, "value", v_value) |> ignore
            @bridge.call(v_node, "dispatchEvent", [
              @bridge.construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [@bridge.value("input")],
              ),
            ])
            |> ignore
            @bridge.missing
          })
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_submit, "disabled"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.invoke(v_input, [v_title, @bridge.value("  ")]) |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_submit, "disabled"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.invoke(v_input, [v_title, @bridge.value("Review report")])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_submit, "disabled"),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.invoke(v_input, [v_end, @bridge.get(v_start, "value")])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_submit, "disabled"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(
            @bridge.call(v_root, "querySelector", [@bridge.value("form")]),
            "dispatchEvent",
            [
              @bridge.construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [
                  @bridge.value("submit"),
                  @bridge.object([("cancelable", @bridge.value(true))]),
                ],
              ),
            ],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(@bridge.get(v_h, "requests"), "filter", [
                @bridge.value((v_request : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_request, "options"), "method"),
                      @bridge.value("POST"),
                    ),
                  )
                }),
              ]),
              "length",
            ),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.invoke(v_input, [v_end, @bridge.value("2099-12-31T23:59")])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_submit, "disabled"),
            @bridge.value(false),
          ])
          |> ignore
          None
        })
        @bridge.call(@bridge.get(@bridge.get(v_h, "dom"), "window"), "close", [])
        |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "knowledge operations enable only when their matching field has content",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [@bridge.value("<main></main>")],
      )
      {
        let outcome = @bridge.attempt(() => {
          let v_root : @bridge.V = @bridge.call(
            @bridge.get(@bridge.get(v_dom, "window"), "document"),
            "querySelector",
            [@bridge.value("main")],
          )
          @bridge.put(
            v_root,
            "innerHTML",
            @bridge.invoke(@bridge.get(bindings, "renderKnowledge"), [
              @bridge.object([
                ("workspaceId", @bridge.value("book")),
                ("data", @bridge.object([("knowledge", @bridge.list([]))])),
              ]),
            ]),
          )
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "syncKnowledgeActions"), [v_root])
          |> ignore
          for
            item_10089 in @bridge.entries(
              @bridge.list([
                @bridge.value("knowledge-index"),
                @bridge.value("knowledge-save"),
                @bridge.value("knowledge-search"),
              ]),
            ) {
            let v_action : @bridge.V = item_10089
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.call(v_root, "querySelector", [
                  @bridge.value(
                    "[data-action=\"" + @bridge.text(v_action) + "\"]",
                  ),
                ]),
                "disabled",
              ),
              @bridge.value(true),
            ])
            |> ignore
          }
          @bridge.put(
            @bridge.call(v_root, "querySelector", [
              @bridge.value("[name=\"knowledge-path\"]"),
            ]),
            "value",
            @bridge.value("Skills/report.md"),
          )
          |> ignore
          @bridge.put(
            @bridge.call(v_root, "querySelector", [
              @bridge.value("[name=\"knowledge-query\"]"),
            ]),
            "value",
            @bridge.value("  "),
          )
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "syncKnowledgeActions"), [v_root])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-action=\"knowledge-index\"]"),
              ]),
              "disabled",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-action=\"knowledge-search\"]"),
              ]),
              "disabled",
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.put(
            @bridge.call(v_root, "querySelector", [
              @bridge.value("[name=\"knowledge-text\"]"),
            ]),
            "value",
            @bridge.value("Original source text"),
          )
          |> ignore
          @bridge.put(
            @bridge.call(v_root, "querySelector", [
              @bridge.value("[name=\"knowledge-query\"]"),
            ]),
            "value",
            @bridge.value("Find source"),
          )
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "syncKnowledgeActions"), [v_root])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-action=\"knowledge-save\"]"),
              ]),
              "disabled",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-action=\"knowledge-search\"]"),
              ]),
              "disabled",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[name=\"knowledge-path\"]"),
              ]),
              "value",
            ),
            @bridge.value("Skills/report.md"),
          ])
          |> ignore
          None
        })
        @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "empty schedules offer a working results action after loading completes",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_surface_runtime.val, [
          @bridge.value("./task-schedule-runtime.js"),
          @bridge.value("renderTaskSchedules"),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            let mut v_chosen : @bridge.V = @bridge.value(0)
            let v_el : @bridge.V = @bridge.value((
              v_tag : @bridge.V,
              arg_1 : @bridge.V,
              arg_2 : @bridge.V,
            ) => {
              let v_class_name : @bridge.V = @bridge.defaulted(arg_1, () => {
                @bridge.value("")
              })
              let v_text : @bridge.V = @bridge.defaulted(arg_2, () => {
                @bridge.value("")
              })
              let v_node : @bridge.V = @bridge.call(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "createElement",
                [v_tag],
              )
              @bridge.put(v_node, "className", v_class_name) |> ignore
              @bridge.put(v_node, "textContent", v_text) |> ignore
              return v_node
            })
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.get(v_h, "api"),
              "renderTaskSchedules",
              [
                @bridge.object([
                  ("workspaceId", @bridge.value("schedule-empty")),
                ]),
                @bridge.object([
                  ("el", v_el),
                  (
                    "onChooseResult",
                    @bridge.value(() => {
                      ({
                        let prior = v_chosen
                        ({
                          v_chosen = @bridge.add(v_chosen, @bridge.value(1))
                          v_chosen
                        })
                        |> ignore
                        prior
                      })
                      |> ignore
                      @bridge.missing
                    }),
                  ),
                ]),
              ],
            )
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "body",
              ),
              "append",
              [v_root],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".document-tool-empty"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([("schedules", @bridge.list([]))])
                      })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value(".document-tool-empty"),
                ]),
                "textContent",
              ),
              @bridge.value("No scheduled work"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_root, "querySelectorAll", [
                    @bridge.value("button"),
                  ]),
                ]),
                "find",
                [
                  @bridge.value((v_button : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_button, "textContent"),
                        @bridge.value("View results"),
                      ),
                    )
                  }),
                ],
              ),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_chosen,
              @bridge.value(1),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a schedule exposes its last run only when it has a conversation to open",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_surface_runtime.val, [
          @bridge.value("./task-schedule-runtime.js"),
          @bridge.value("renderTaskSchedules"),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(
              @bridge.get(@bridge.get(v_h, "window"), "localStorage"),
              "setItem",
              [
                @bridge.value("moondesk.task-schedules.v1"),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    (
                      "missing",
                      @bridge.object([("title", @bridge.value("Missing"))]),
                    ),
                    (
                      "valid",
                      @bridge.object([("title", @bridge.value("Valid"))]),
                    ),
                  ]),
                ]),
              ],
            )
            |> ignore
            let v_opened : @bridge.V = @bridge.list([])
            let v_el : @bridge.V = @bridge.value((
              v_tag : @bridge.V,
              arg_1 : @bridge.V,
              arg_2 : @bridge.V,
            ) => {
              let v_class_name : @bridge.V = @bridge.defaulted(arg_1, () => {
                @bridge.value("")
              })
              let v_text : @bridge.V = @bridge.defaulted(arg_2, () => {
                @bridge.value("")
              })
              let v_node : @bridge.V = @bridge.call(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "createElement",
                [v_tag],
              )
              @bridge.put(v_node, "className", v_class_name) |> ignore
              @bridge.put(v_node, "textContent", v_text) |> ignore
              return v_node
            })
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.get(v_h, "api"),
              "renderTaskSchedules",
              [
                @bridge.object([("workspaceId", @bridge.value("run-links"))]),
                @bridge.object([
                  ("el", v_el),
                  (
                    "onOpenRun",
                    @bridge.value((v_id : @bridge.V) => {
                      @bridge.call(v_opened, "push", [v_id])
                    }),
                  ),
                ]),
              ],
            )
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([
                          (
                            "schedules",
                            @bridge.list([
                              @bridge.object([
                                ("id", @bridge.value("missing")),
                                ("book_id", @bridge.value("run-links")),
                                ("last_command_id", @bridge.value("command-a")),
                                ("session_id", @bridge.value("")),
                                ("next_due_at", @bridge.value(1)),
                              ]),
                              @bridge.object([
                                ("id", @bridge.value("valid")),
                                ("book_id", @bridge.value("run-links")),
                                ("last_command_id", @bridge.value("command-b")),
                                ("session_id", @bridge.value("chat-b")),
                                ("next_due_at", @bridge.value(1)),
                              ]),
                            ]),
                          ),
                        ])
                      })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            let v_links : @bridge.V = @bridge.checked_call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.checked_call(v_root, "querySelectorAll", [
                      @bridge.value("button"),
                    ]),
                  ]),
                ]),
              ),
              "filter",
              [
                @bridge.value((v_button : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_button, "textContent"),
                      @bridge.value("Open last run"),
                    ),
                  )
                }),
              ],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_links, "length"),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(v_links, @bridge.text(@bridge.value(0))),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_opened,
              @bridge.list([@bridge.value("chat-b")]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "room shows initial loading and preserves authored messages after load",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_surface_runtime.val, [
          @bridge.value("./workspace-room-runtime.js"),
          @bridge.value("renderWorkspaceRoom"),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.get(v_h, "api"),
              "renderWorkspaceRoom",
              [@bridge.object([("workspace_id", @bridge.value("room-test"))])],
            )
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "body",
              ),
              "append",
              [v_root],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[role=\"status\"]"),
                ]),
                "textContent",
              ),
              @bridge.value("Loading book room…"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_root, "querySelector", [
                @bridge.value(".document-tool-empty"),
              ]),
              @bridge.null_value,
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([
                          ("channels", @bridge.list([])),
                          ("presence", @bridge.list([])),
                          (
                            "messages",
                            @bridge.list([
                              @bridge.object([
                                ("id", @bridge.value("one")),
                                ("author", @bridge.value("Review")),
                                ("text", @bridge.value("Results")),
                                ("created_at", @bridge.value(1)),
                              ]),
                            ]),
                          ),
                        ])
                      })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(v_root, "querySelector", [
                  @bridge.value("[role=\"status\"]"),
                ]),
                "textContent",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.checked_call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.checked_call(v_root, "querySelectorAll", [
                        @bridge.value(
                          ".workspace-room-message [data-i18n-scope=\"content\"]",
                        ),
                      ]),
                    ]),
                  ]),
                ),
                "map",
                [
                  @bridge.value((v_node : @bridge.V) => {
                    @bridge.get(v_node, "textContent")
                  }),
                ],
              ),
              @bridge.list([@bridge.value("Review"), @bridge.value("Results")]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "room send and channel creation require a name and meaningful input",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_surface_runtime.val, [
          @bridge.value("./workspace-room-runtime.js"),
          @bridge.value("renderWorkspaceRoom"),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_root : @bridge.V = @bridge.checked_call(
              @bridge.get(v_h, "api"),
              "renderWorkspaceRoom",
              [
                @bridge.object([
                  ("workspace_id", @bridge.value("room-input-test")),
                ]),
              ],
            )
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "body",
              ),
              "append",
              [v_root],
            )
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([
                          ("channels", @bridge.list([])),
                          ("presence", @bridge.list([])),
                          ("messages", @bridge.list([])),
                        ])
                      })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            let v_submit : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value(".workspace-room-compose-actions button")],
            )
            let v_create : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value(".workspace-room-new-channel button")],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_submit, "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_create, "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            let v_name : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value(".workspace-room-profile input")],
            )
            @bridge.put(v_name, "value", @bridge.value("Local reviewer"))
            |> ignore
            @bridge.checked_call(v_name, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [@bridge.value("input")],
              ),
            ])
            |> ignore
            v_body.val = @bridge.checked_call(v_root, "querySelector", [
              @bridge.value("textarea"),
            ])
            @bridge.put(v_body.val, "value", @bridge.value("  ")) |> ignore
            @bridge.checked_call(v_body.val, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [@bridge.value("input")],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_submit, "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.put(
              v_body.val,
              "value",
              @bridge.value("An unsent question"),
            )
            |> ignore
            @bridge.checked_call(v_body.val, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [@bridge.value("input")],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_submit, "disabled"),
              @bridge.value(false),
            ])
            |> ignore
            let v_channel : @bridge.V = @bridge.checked_call(
              v_root,
              "querySelector",
              [@bridge.value(".workspace-room-new-channel input")],
            )
            @bridge.put(v_channel, "value", @bridge.value("Review")) |> ignore
            @bridge.checked_call(v_channel, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [@bridge.value("input")],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_create, "disabled"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(
                @bridge.checked_call(@bridge.get(v_h, "requests"), "slice", [
                  @bridge.value(1),
                ]),
                "every",
                [
                  @bridge.value((v_request : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.call(@bridge.global("JSON"), "parse", [
                            @bridge.get(
                              @bridge.get(v_request, "options"),
                              "body",
                            ),
                          ]),
                          "action",
                        ),
                        @bridge.value("presence"),
                      ),
                    )
                  }),
                ],
              ),
              @bridge.value("typing never posts a message or creates a channel"),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "preference load failure remains stable until explicit Refresh",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_surface_runtime.val, [
          @bridge.value("./workspace-features-runtime.js"),
          @bridge.value("preferences"),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(@bridge.get(v_h, "api"), "setWorkspace", [
              @bridge.value("preference-test"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(v_h, "api"), "attach", [])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "api"), "featureState"),
                "preferences_status",
              ),
              @bridge.value("Loading preferences…"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolve",
              [@bridge.object([("ok", @bridge.value(false))])],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(1),
              @bridge.value("failure must not cause a render/retry loop"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "api"), "featureState"),
                "preferences_status",
              ),
              @bridge.value("Preferences could not be loaded"),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.get(@bridge.get(v_h, "window"), "document"),
                "querySelector",
                [@bridge.value("button[aria-label=\"Refresh\"]")],
              ),
              "click",
              [],
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(2),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([("preferences", @bridge.list([]))])
                      })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(@bridge.get(v_h, "api"), "featureState"),
                "preferences_status",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(@bridge.get(v_h, "window"), "document"),
                  "querySelector",
                  [@bridge.value("select[aria-label=\"Preference type\"]")],
                ),
                "value",
              ),
              @bridge.value("preference"),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "preference inputs survive redraws and remain scoped to their book without saving",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_h : @bridge.V = @bridge.checked_invoke(v_surface_runtime.val, [
          @bridge.value("./workspace-features-runtime.js"),
          @bridge.value("preferences"),
        ])
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_call(@bridge.get(v_h, "api"), "setWorkspace", [
              @bridge.value("draft-A"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(v_h, "api"), "draw", []) |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(0)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([("preferences", @bridge.list([]))])
                      })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            let v_input : @bridge.V = @bridge.checked_call(
              @bridge.get(@bridge.get(v_h, "window"), "document"),
              "querySelector",
              [@bridge.value(".agent-preference-form input")],
            )
            let v_detail : @bridge.V = @bridge.checked_call(
              @bridge.get(@bridge.get(v_h, "window"), "document"),
              "querySelector",
              [@bridge.value(".agent-preference-form textarea")],
            )
            let v_save : @bridge.V = @bridge.checked_call(
              @bridge.get(@bridge.get(v_h, "window"), "document"),
              "querySelector",
              [@bridge.value("button[type=\"submit\"]")],
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_save, "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.put(v_input, "value", @bridge.value("Skills")) |> ignore
            @bridge.checked_call(v_input, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [
                  @bridge.value("input"),
                  @bridge.object([("bubbles", @bridge.value(true))]),
                ],
              ),
            ])
            |> ignore
            @bridge.put(v_detail, "value", @bridge.value("  ")) |> ignore
            @bridge.checked_call(v_detail, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [
                  @bridge.value("input"),
                  @bridge.object([("bubbles", @bridge.value(true))]),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_save, "disabled"),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.put(
              v_detail,
              "value",
              @bridge.value("Keep filenames intact"),
            )
            |> ignore
            @bridge.checked_call(v_detail, "dispatchEvent", [
              @bridge.checked_construct(
                @bridge.get(@bridge.get(v_h, "window"), "Event"),
                [
                  @bridge.value("input"),
                  @bridge.object([("bubbles", @bridge.value(true))]),
                ],
              ),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_save, "disabled"),
              @bridge.value(false),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(v_h, "api"), "draw", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(@bridge.get(v_h, "window"), "document"),
                  "querySelector",
                  [@bridge.value("input")],
                ),
                "value",
              ),
              @bridge.value("Skills"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(v_h, "api"), "setWorkspace", [
              @bridge.value("draft-B"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(v_h, "api"), "draw", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(@bridge.get(v_h, "window"), "document"),
                  "querySelector",
                  [@bridge.value("input")],
                ),
                "value",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(
              @bridge.get(
                @bridge.get(v_h, "requests"),
                @bridge.text(@bridge.value(1)),
              ),
              "resolve",
              [
                @bridge.object([
                  ("ok", @bridge.value(true)),
                  (
                    "json",
                    @bridge.value(() => {
                      @bridge.promise(() => {
                        @bridge.object([("preferences", @bridge.list([]))])
                      })
                    }),
                  ),
                ]),
              ],
            )
            |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_tick, [])) |> ignore
            @bridge.checked_call(@bridge.get(v_h, "api"), "setWorkspace", [
              @bridge.value("draft-A"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(v_h, "api"), "draw", []) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.checked_call(
                  @bridge.get(@bridge.get(v_h, "window"), "document"),
                  "querySelector",
                  [@bridge.value("textarea")],
                ),
                "value",
              ),
              @bridge.value("Keep filenames intact"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_h, "requests"), "length"),
              @bridge.value(3),
              @bridge.value("only the expected book reads occurred"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(@bridge.get(v_h, "requests"), "every", [
                @bridge.value((v_request : @bridge.V) => {
                  @bridge.call(
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.get(v_request, "url"),
                    ]),
                    "includes",
                    [@bridge.value("/api/preferences/agent-memory?")],
                  )
                }),
              ]),
            ])
            |> ignore
            None
          })
          @bridge.checked_call(
            @bridge.get(@bridge.get(v_h, "dom"), "window"),
            "close",
            [],
          )
          |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "setup save actions require the corresponding fields and allow clearing instructions",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value(
            "<input name=\"prompt-name\"><textarea name=\"prompt-text\"></textarea><button data-action=\"save-template\"></button>\n    <input name=\"preset-name\"><select name=\"preset-model\"><option value=\"model\">Model</option></select><button data-action=\"save-preset\"></button>\n    <textarea name=\"instructions\"></textarea><button data-action=\"save-instructions\"></button>",
          ),
        ],
      )
      {
        let outcome = @bridge.attempt(() => {
          let v_root : @bridge.V = @bridge.get(
            @bridge.get(@bridge.get(v_dom, "window"), "document"),
            "body",
          )
          @bridge.invoke(@bridge.get(bindings, "syncSetupActions"), [v_root])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-action=\"save-template\"]"),
              ]),
              "disabled",
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-action=\"save-preset\"]"),
              ]),
              "disabled",
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-action=\"save-instructions\"]"),
              ]),
              "disabled",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.put(
            @bridge.call(v_root, "querySelector", [
              @bridge.value("[name=\"prompt-name\"]"),
            ]),
            "value",
            @bridge.value("Review"),
          )
          |> ignore
          @bridge.put(
            @bridge.call(v_root, "querySelector", [
              @bridge.value("[name=\"prompt-text\"]"),
            ]),
            "value",
            @bridge.value("  "),
          )
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "syncSetupActions"), [v_root])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-action=\"save-template\"]"),
              ]),
              "disabled",
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.put(
            @bridge.call(v_root, "querySelector", [
              @bridge.value("[name=\"prompt-text\"]"),
            ]),
            "value",
            @bridge.value("Review the diff"),
          )
          |> ignore
          @bridge.put(
            @bridge.call(v_root, "querySelector", [
              @bridge.value("[name=\"preset-name\"]"),
            ]),
            "value",
            @bridge.value("Careful"),
          )
          |> ignore
          @bridge.invoke(@bridge.get(bindings, "syncSetupActions"), [v_root])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-action=\"save-template\"]"),
              ]),
              "disabled",
            ),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.call(v_root, "querySelector", [
                @bridge.value("[data-action=\"save-preset\"]"),
              ]),
              "disabled",
            ),
            @bridge.value(false),
          ])
          |> ignore
          None
        })
        @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
