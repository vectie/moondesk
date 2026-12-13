///|
/// ui/rabbita-desk/workspace-results-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_views : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_receipts_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run_file_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_library_history : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_el : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_result_inbox : Ref[@bridge.V] = Ref(@bridge.missing)
  v_run_file_action.val = @bridge.value((
    v_row : @bridge.V,
    v_file : @bridge.V,
    v_bundle : @bridge.V,
    v_options : @bridge.V,
    v_mark : @bridge.V,
  ) => {
    let v_line : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("div"),
      @bridge.value("result-file"),
    ])
    let v_retained : @bridge.V = @bridge.method_if(
      @bridge.get(v_bundle, "versions"),
      "find",
      [
        @bridge.value((v_v : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_v, "path"), @bridge.get(v_file, "path")),
          )
        }),
      ],
    )
    let v_open : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "userContent"),
      [
        @bridge.invoke(v_action.val, [
          @bridge.alternative(@bridge.get(v_file, "title"), () => {
            @bridge.get(v_file, "path")
          }),
          @bridge.value(() => {
            @bridge.invoke(v_mark, [v_bundle]) |> ignore
            if @bridge.truth(
                @bridge.and_then(v_retained, () => {
                  @bridge.get(v_options, "openVersions")
                }),
              ) {
              @bridge.call(v_options, "openVersions", [v_file, v_bundle])
              |> ignore
            } else {
              @bridge.call(v_options, "openFile", [
                @bridge.get(v_file, "path"),
                v_bundle,
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ]),
      ],
    )
    @bridge.put(v_open, "title", @bridge.get(v_file, "path")) |> ignore
    @bridge.call(v_line, "append", [v_open]) |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_retained)), () => {
            @bridge.get(v_options, "openVersions")
          }),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\\.(md|markdown|csv|tsv|tex)$"),
                @bridge.value("i"),
              ]),
              "test",
              [@bridge.get(v_file, "path")],
            )
          },
        ),
      ) {
      @bridge.call(v_line, "append", [
        @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
          @bridge.invoke(v_action.val, [
            @bridge.value("Versions and sources"),
            @bridge.value(() => {
              @bridge.call(v_options, "openVersions", [v_file, v_bundle])
            }),
          ]),
          @bridge.value("history"),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Versions and sources"),
          ]),
        ]),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(@bridge.get(v_options, "revise"), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.invoke(@bridge.get(bindings, "runtimeFile"), [v_file]),
            ),
          )
        }),
      ) {
      @bridge.call(v_line, "append", [
        @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
          @bridge.invoke(v_action.val, [
            @bridge.value("Revise"),
            @bridge.value(() => {
              @bridge.call(v_options, "revise", [v_bundle, v_file])
            }),
          ]),
          @bridge.value("edit"),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Revise"),
          ]),
        ]),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(v_retained, () => {
          @bridge.get(v_options, "downloadVersion")
        }),
      ) {
      @bridge.call(v_line, "append", [
        @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
          @bridge.invoke(v_action.val, [
            @bridge.value("Export selected version"),
            @bridge.value(() => {
              @bridge.call(v_options, "downloadVersion", [v_file, v_retained])
            }),
          ]),
          @bridge.value("download"),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Export selected version"),
          ]),
        ]),
      ])
      |> ignore
    } else if @bridge.truth(@bridge.get(v_options, "downloadFile")) {
      @bridge.call(v_line, "append", [
        @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
          @bridge.invoke(v_action.val, [
            @bridge.value("Download output"),
            @bridge.value(() => {
              @bridge.call(v_options, "downloadFile", [v_file])
            }),
          ]),
          @bridge.value("download"),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Download output"),
          ]),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_row, "append", [v_line]) |> ignore
    @bridge.missing
  })
  v_library_history.val = @bridge.value(() => {
    let v_section : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("details"),
      @bridge.value("result-library"),
    ])
    @bridge.call(v_section, "append", [
      @bridge.invoke(v_el.val, [
        @bridge.value("summary"),
        @bridge.value(""),
        @bridge.value("Library history"),
      ]),
    ])
    |> ignore
    let v_host : @bridge.V = @bridge.invoke(v_el.val, [@bridge.value("div")])
    @bridge.call(v_section, "append", [v_host]) |> ignore
    @bridge.call(v_section, "addEventListener", [
      @bridge.value("toggle"),
      @bridge.value(() => {
        @bridge.promise(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(@bridge.get(v_section, "open"))),
                () => @bridge.get(v_host, "childElementCount"),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_host,
            "textContent",
            @bridge.checked_invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Loading results…"),
            ]),
          )
          |> ignore
          match
            @bridge.attempt_async(() => {
              let v_res : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.global("fetch"), [
                  @bridge.value("/api/moonclaw/runs?history=all"),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_res, "ok"))),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_invoke(@bridge.global("Error"), []),
                  ),
                )
              }
              let v_runs : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_res, "json", []),
              )
              @bridge.put(
                v_host,
                "textContent",
                if @bridge.truth(@bridge.get(v_runs, "length")) {
                  @bridge.value("")
                } else {
                  @bridge.checked_invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value("No results match this view."),
                  ])
                },
              )
              |> ignore
              for item_2233 in @bridge.entries(v_runs) {
                let v_run : @bridge.V = item_2233
                let v_item : @bridge.V = @bridge.checked_invoke(v_el.val, [
                  @bridge.value("details"),
                ])
                let v_heading : @bridge.V = @bridge.checked_invoke(v_el.val, [
                  @bridge.value("summary"),
                ])
                @bridge.checked_call(v_heading, "append", [
                  @bridge.checked_invoke(@bridge.get(bindings, "userContent"), [
                    @bridge.checked_invoke(v_el.val, [
                      @bridge.value("strong"),
                      @bridge.value(""),
                      @bridge.alternative(@bridge.get(v_run, "summary"), () => {
                        @bridge.get(v_run, "run_id")
                      }),
                    ]),
                  ]),
                  @bridge.checked_invoke(v_el.val, [
                    @bridge.value("small"),
                    @bridge.value(""),
                    @bridge.alternative(@bridge.get(v_run, "book_id"), () => {
                      @bridge.checked_invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.value("Unassigned"),
                      ])
                    }),
                  ]),
                ])
                |> ignore
                @bridge.checked_call(v_item, "append", [
                  v_heading,
                  @bridge.checked_invoke(@bridge.get(bindings, "userContent"), [
                    @bridge.checked_invoke(v_el.val, [
                      @bridge.value("small"),
                      @bridge.value(""),
                      @bridge.get(v_run, "run_id"),
                    ]),
                  ]),
                ])
                |> ignore
                for
                  item_2546 in @bridge.entries(
                    @bridge.alternative(@bridge.get(v_run, "artifacts"), () => {
                      @bridge.list([])
                    }),
                  ) {
                  let v_file : @bridge.V = item_2546
                  let v_link : @bridge.V = @bridge.checked_invoke(
                    @bridge.get(bindings, "userContent"),
                    [
                      @bridge.checked_invoke(v_el.val, [
                        @bridge.value("a"),
                        @bridge.value(""),
                        @bridge.alternative(@bridge.get(v_file, "title"), () => {
                          @bridge.get(v_file, "path")
                        }),
                      ]),
                    ],
                  )
                  @bridge.put(
                    v_link,
                    "download",
                    @bridge.checked_call(
                      @bridge.checked_call(
                        @bridge.get(v_file, "path"),
                        "split",
                        [@bridge.value("/")],
                      ),
                      "pop",
                      [],
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    v_link,
                    "href",
                    @bridge.add(
                      @bridge.add(
                        @bridge.add(
                          @bridge.value("/api/moonclaw/runs/"),
                          @bridge.checked_invoke(
                            @bridge.global("encodeURIComponent"),
                            [@bridge.get(v_run, "run_id")],
                          ),
                        ),
                        @bridge.value("/artifacts?path="),
                      ),
                      @bridge.checked_invoke(
                        @bridge.global("encodeURIComponent"),
                        [@bridge.get(v_file, "path")],
                      ),
                    ),
                  )
                  |> ignore
                  @bridge.checked_call(v_item, "append", [v_link]) |> ignore
                }
                @bridge.checked_call(v_host, "append", [v_item]) |> ignore
              }
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) =>
              @bridge.put(
                v_host,
                "textContent",
                @bridge.checked_invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.value(
                    "Could not load library history. Reopen to retry.",
                  ),
                ]),
              )
              |> ignore
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    return v_section
  })
  v_el.val = @bridge.value((
    v_tag : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_class_name : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("")
    })
    let v_text : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_node : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    @bridge.put(v_node, "className", v_class_name) |> ignore
    @bridge.put(v_node, "textContent", v_text) |> ignore
    return v_node
  })
  v_action.val = @bridge.value((v_label : @bridge.V, v_on_click : @bridge.V) => {
    let v_button : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("button"),
      @bridge.value("secondary-button"),
      v_label,
    ])
    @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_button, "addEventListener", [
      @bridge.value("click"),
      v_on_click,
    ])
    |> ignore
    return v_button
  })
  v_render_result_inbox.val = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_receipts : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_key : @bridge.V = @bridge.alternative(
      @bridge.get(v_state, "workspace_id"),
      () => @bridge.value(""),
    )
    let v_scope : @bridge.V = @bridge.call(
      @bridge.global("JSON"),
      "stringify",
      [
        @bridge.list([
          @bridge.alternative(@bridge.get(v_state, "library_scope"), () => {
            @bridge.value("")
          }),
          v_key,
        ]),
      ],
    )
    let mut v_view : @bridge.V = @bridge.call(v_views.val, "get", [v_scope])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_view))) {
      ({
        v_view = @bridge.object([
          ("filter", @bridge.value("all")),
          ("query", @bridge.value("")),
          ("background", @bridge.list([])),
          ("codeSchedules", @bridge.list([])),
          ("loaded", @bridge.value(false)),
          ("loading", @bridge.value(false)),
          ("error", @bridge.value("")),
        ])
        v_view
      })
      |> ignore
      @bridge.call(v_views.val, "set", [v_scope, v_view]) |> ignore
    }
    if @bridge.truth(@bridge.get(v_options, "scheduled")) {
      @bridge.put(
        v_view,
        "background",
        @bridge.get(@bridge.get(v_options, "scheduled"), "receipts"),
      )
      |> ignore
      @bridge.put(
        v_view,
        "codeSchedules",
        @bridge.get(@bridge.get(v_options, "scheduled"), "schedules"),
      )
      |> ignore
      @bridge.put(v_view, "loaded", @bridge.value(true)) |> ignore
    }
    let v_root : @bridge.V = @bridge.invoke(v_el.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content result-inbox"),
    ])
    @bridge.put(
      @bridge.get(v_root, "dataset"),
      "testid",
      @bridge.value("result-inbox"),
    )
    |> ignore
    v_receipts.val = @bridge.object([])
    match
      @bridge.attempt(() => {
        ({
          v_receipts.val = @bridge.alternative(
            @bridge.get(
              @bridge.call(@bridge.global("JSON"), "parse", [
                @bridge.alternative(
                  @bridge.call(@bridge.global("localStorage"), "getItem", [
                    v_receipts_key.val,
                  ]),
                  () => @bridge.value("{}"),
                ),
              ]),
              @bridge.text(v_scope),
            ),
            () => @bridge.object([]),
          )
          v_receipts.val
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    let v_mark : @bridge.V = @bridge.value((v_bundle : @bridge.V) => {
      @bridge.put(
        v_receipts.val,
        @bridge.text(@bridge.get(v_bundle, "id")),
        @bridge.get(v_bundle, "revision"),
      )
      |> ignore
      match
        @bridge.attempt(() => {
          let v_all : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "parse",
            [
              @bridge.alternative(
                @bridge.call(@bridge.global("localStorage"), "getItem", [
                  v_receipts_key.val,
                ]),
                () => @bridge.value("{}"),
              ),
            ],
          )
          @bridge.put(v_all, @bridge.text(v_scope), v_receipts.val) |> ignore
          @bridge.call(@bridge.global("localStorage"), "setItem", [
            v_receipts_key.val,
            @bridge.call(@bridge.global("JSON"), "stringify", [v_all]),
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      @bridge.missing
    })
    let v_load : @bridge.V = @bridge.value(() => {
      @bridge.promise(() => {
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_key)), () => {
              @bridge.get(v_view, "loading")
            }),
          ) {
          return @bridge.missing
        }
        @bridge.put(v_view, "loading", @bridge.value(true)) |> ignore
        @bridge.put(v_view, "error", @bridge.value("")) |> ignore
        @bridge.checked_call(v_view, "draw", []) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_payload : Ref[@bridge.V] = Ref(@bridge.missing)
            let group_4504 : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.global("Promise"), "allSettled", [
                @bridge.list([
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    @bridge.value(
                      "/api/document-automation-results?workspace_id=" +
                      @bridge.text(
                        @bridge.checked_invoke(
                          @bridge.global("encodeURIComponent"),
                          [v_key],
                        ),
                      ) +
                      "",
                    ),
                  ]),
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    @bridge.value("/api/mooncode/schedules"),
                  ]),
                ]),
              ]),
            )
            let v_documents : @bridge.V = @bridge.get(group_4504, "0")
            let v_code : @bridge.V = @bridge.get(group_4504, "1")
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_code, "status"),
                      @bridge.value("fulfilled"),
                    ),
                  ),
                  () => @bridge.get(@bridge.get(v_code, "value"), "ok"),
                ),
              ) {
              let v_payload : @bridge.V = @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_code, "value"), "json", []),
              )
              @bridge.put(
                v_view,
                "codeSchedules",
                @bridge.checked_call(
                  @bridge.alternative(@bridge.get(v_payload, "schedules"), () => {
                    @bridge.list([])
                  }),
                  "filter",
                  [
                    @bridge.value((v_schedule : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(@bridge.get(v_schedule, "book_id"), v_key),
                      )
                    }),
                  ],
                ),
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_documents, "status"),
                    @bridge.value("fulfilled"),
                  ),
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("load failed"),
                  ]),
                ),
              )
            }
            let v_response : @bridge.V = @bridge.get(v_documents, "value")
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("load failed"),
                  ]),
                ),
              )
            }
            v_payload.val = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            @bridge.put(
              v_view,
              "background",
              if @bridge.truth(
                  @bridge.checked_call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_payload.val, "results"),
                  ]),
                ) {
                @bridge.get(v_payload.val, "results")
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            @bridge.checked_method_if(v_options, "onRefresh", [
              @bridge.get(v_view, "background"),
              @bridge.get(v_view, "codeSchedules"),
            ])
            |> ignore
            @bridge.put(v_view, "loaded", @bridge.value(true)) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) =>
            @bridge.put(
              v_view,
              "error",
              @bridge.value(
                "Scheduled results could not be loaded. Your existing work is still available.",
              ),
            )
            |> ignore
        }
        @bridge.put(v_view, "loading", @bridge.value(false)) |> ignore
        @bridge.checked_call(v_view, "draw", []) |> ignore
        @bridge.missing
      })
    })
    v_draw.val = @bridge.value(() => {
      @bridge.call(v_root, "replaceChildren", []) |> ignore
      let v_bundles : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "resultBundles"),
        [
          v_state,
          @bridge.get(v_options, "threads"),
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(v_view, "background"),
              ]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.invoke(@bridge.get(bindings, "linkedScheduleResults"), [
                  @bridge.get(v_view, "codeSchedules"),
                  @bridge.invoke(
                    @bridge.get(bindings, "taskScheduleBindings"),
                    [],
                  ),
                  v_key,
                ]),
              ]),
            ]),
          ),
          @bridge.get(v_view, "codeSchedules"),
        ],
      )
      let v_controls : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("div"),
        @bridge.value("result-inbox-controls"),
      ])
      let v_refresh : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "setIconButton"),
        [
          @bridge.invoke(v_action.val, [@bridge.value("Refresh"), v_load]),
          @bridge.value("refresh"),
          @bridge.value("Refresh"),
        ],
      )
      @bridge.put(v_refresh, "disabled", @bridge.get(v_view, "loading"))
      |> ignore
      if @bridge.truth(@bridge.get(v_bundles, "length")) {
        for
          item_5861 in @bridge.entries(
            @bridge.list([
              @bridge.list([@bridge.value("all"), @bridge.value("All results")]),
              @bridge.list([@bridge.value("unread"), @bridge.value("Unread")]),
              @bridge.list([
                @bridge.value("attention"),
                @bridge.value("Needs attention"),
              ]),
            ]),
          ) {
          let group_5872 : @bridge.V = item_5861
          let v_id : @bridge.V = @bridge.get(group_5872, "0")
          let v_label : @bridge.V = @bridge.get(group_5872, "1")
          let v_button : @bridge.V = @bridge.invoke(v_action.val, [
            v_label,
            @bridge.value(() => {
              @bridge.put(v_view, "filter", v_id) |> ignore
              @bridge.invoke(v_draw.val, []) |> ignore
              @bridge.missing
            }),
          ])
          @bridge.call(v_button, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(@bridge.equal(@bridge.get(v_view, "filter"), v_id)),
            ]),
          ])
          |> ignore
          @bridge.call(v_controls, "append", [v_button]) |> ignore
        }
      }
      let v_search : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_search, "type", @bridge.value("search")) |> ignore
      @bridge.put(
        v_search,
        "placeholder",
        @bridge.value("Find a result or file"),
      )
      |> ignore
      @bridge.call(v_search, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Find a result or file"),
      ])
      |> ignore
      @bridge.put(v_search, "value", @bridge.get(v_view, "query")) |> ignore
      @bridge.call(v_search, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.put(v_view, "query", @bridge.get(v_search, "value")) |> ignore
          @bridge.invoke(v_draw.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      if @bridge.truth(@bridge.get(v_bundles, "length")) {
        @bridge.call(v_controls, "append", [v_search]) |> ignore
      }
      @bridge.call(v_controls, "append", [v_refresh]) |> ignore
      @bridge.call(v_root, "append", [v_controls]) |> ignore
      let v_status : @bridge.V = @bridge.invoke(v_el.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.alternative(@bridge.get(v_view, "error"), () => {
          if @bridge.truth(@bridge.get(v_view, "loading")) {
            @bridge.value("Loading scheduled results…")
          } else {
            @bridge.value("")
          }
        }),
      ])
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      if @bridge.truth(@bridge.get(v_status, "textContent")) {
        @bridge.call(v_root, "append", [v_status]) |> ignore
      }
      let v_visible : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "filterResultBundles"),
        [
          v_bundles,
          @bridge.get(v_view, "filter"),
          @bridge.get(v_view, "query"),
          v_receipts.val,
        ],
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(!@bridge.truth(@bridge.get(v_visible, "length"))),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_view, "loading")))
              },
            ),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_view, "error"))),
          ),
        ) {
        @bridge.call(v_root, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("p"),
            @bridge.value("document-tool-empty"),
            if @bridge.truth(@bridge.get(v_bundles, "length")) {
              @bridge.value("No results match this view.")
            } else {
              @bridge.value(
                "Completed work and scheduled results will appear here with their output files.",
              )
            },
          ]),
        ])
        |> ignore
      }
      for item_7052 in @bridge.entries(v_visible) {
        let v_bundle : @bridge.V = item_7052
        let v_row : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("article"),
          @bridge.value(
            "result-bundle" +
            @bridge.text(
              if @bridge.truth(@bridge.get(v_bundle, "attention")) {
                @bridge.value(" needs-attention")
              } else {
                @bridge.value("")
              },
            ) +
            "",
          ),
        ])
        let v_heading : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value("result-bundle-heading"),
        ])
        @bridge.call(v_heading, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_el.val, [
              @bridge.value("h4"),
              @bridge.value(""),
              @bridge.get(v_bundle, "title"),
            ]),
          ]),
          @bridge.invoke(v_el.val, [
            @bridge.value("span"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          v_receipts.val,
                          @bridge.text(@bridge.get(v_bundle, "id")),
                        ),
                        @bridge.get(v_bundle, "revision"),
                      ),
                    ),
                  ) {
                  @bridge.add(
                    @bridge.invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value("Unread"),
                    ]),
                    @bridge.value(" · "),
                  )
                } else {
                  @bridge.value("")
                },
              ) +
              "" +
              @bridge.text(
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.get(v_bundle, "status"),
                ]),
              ) +
              "",
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_row, "append", [v_heading]) |> ignore
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_bundle, "workspace_id"), () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_bundle, "workspace_id"), v_key),
              )
            }),
          ) {
          let v_source : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("small"),
            @bridge.value("result-source"),
            @bridge.add(
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value("Shared from"),
              ]),
              @bridge.value(" "),
            ),
          ])
          @bridge.call(v_source, "append", [
            @bridge.invoke(@bridge.get(bindings, "userContent"), [
              @bridge.invoke(v_el.val, [
                @bridge.value("span"),
                @bridge.value(""),
                @bridge.get(v_bundle, "workspace_id"),
              ]),
            ]),
          ])
          |> ignore
          @bridge.call(v_row, "append", [v_source]) |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(@bridge.get(v_bundle, "summary"), () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_bundle, "summary"),
                    @bridge.get(v_bundle, "title"),
                  ),
                )
              }),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_bundle, "summary"),
                    @bridge.get(v_bundle, "status"),
                  ),
                )
              },
            ),
          ) {
          let v_preview : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("details"),
            @bridge.value("result-bundle-summary"),
          ])
          let v_toggle : @bridge.V = @bridge.invoke(v_el.val, [
            @bridge.value("summary"),
          ])
          @bridge.call(v_toggle, "append", [
            @bridge.invoke(@bridge.get(bindings, "userContent"), [
              @bridge.invoke(v_el.val, [
                @bridge.value("span"),
                @bridge.value("result-bundle-excerpt"),
                @bridge.get(v_bundle, "summary"),
              ]),
            ]),
            @bridge.invoke(v_el.val, [
              @bridge.value("span"),
              @bridge.value("result-bundle-details-label"),
              @bridge.value("Details"),
            ]),
          ])
          |> ignore
          @bridge.call(v_preview, "append", [
            v_toggle,
            @bridge.invoke(@bridge.get(bindings, "userContent"), [
              @bridge.invoke(v_el.val, [
                @bridge.value("p"),
                @bridge.value(""),
                @bridge.get(v_bundle, "summary"),
              ]),
            ]),
          ])
          |> ignore
          @bridge.call(v_row, "append", [v_preview]) |> ignore
        }
        if @bridge.truth(
            @bridge.invoke(@bridge.get(bindings, "resultTimestamp"), [
              @bridge.get(v_bundle, "created_at"),
            ]),
          ) {
          @bridge.call(v_row, "append", [
            @bridge.invoke(v_el.val, [
              @bridge.value("small"),
              @bridge.value(""),
              @bridge.call(
                @bridge.construct(@bridge.global("Date"), [
                  @bridge.invoke(@bridge.get(bindings, "resultTimestamp"), [
                    @bridge.get(v_bundle, "created_at"),
                  ]),
                ]),
                "toLocaleString",
                [@bridge.invoke(@bridge.get(bindings, "uiLocale"), [])],
              ),
            ]),
          ])
          |> ignore
        }
        let v_internal : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("details"),
          @bridge.value("result-runtime"),
        ])
        @bridge.call(v_internal, "append", [
          @bridge.invoke(v_el.val, [
            @bridge.value("summary"),
            @bridge.value(""),
            @bridge.value("Run details"),
          ]),
        ])
        |> ignore
        for item_8407 in @bridge.entries(@bridge.get(v_bundle, "artifacts")) {
          let v_file : @bridge.V = item_8407
          @bridge.invoke(v_run_file_action.val, [
            if @bridge.truth(
                @bridge.invoke(@bridge.get(bindings, "runtimeFile"), [v_file]),
              ) {
              v_internal
            } else {
              v_row
            },
            v_file,
            v_bundle,
            v_options,
            v_mark,
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_internal, "childElementCount"),
                @bridge.value(1),
                ">",
              ),
            ),
          ) {
          @bridge.call(v_row, "append", [v_internal]) |> ignore
        }
        let v_actions : @bridge.V = @bridge.invoke(v_el.val, [
          @bridge.value("div"),
          @bridge.value("result-bundle-actions"),
        ])
        let v_linked : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "hasConversation"),
          [v_bundle, @bridge.get(v_options, "threads")],
        )
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_options, "schedule"), () => v_linked),
          ) {
          @bridge.call(v_actions, "append", [
            @bridge.invoke(v_action.val, [
              @bridge.value("Schedule…"),
              @bridge.value(() => {
                @bridge.call(v_options, "schedule", [v_bundle])
              }),
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(v_linked) {
          @bridge.call(v_actions, "append", [
            @bridge.invoke(v_action.val, [
              @bridge.value("Open conversation"),
              @bridge.value(() => {
                @bridge.invoke(v_mark, [v_bundle]) |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_bundle, "conversation_kind"),
                        @bridge.value("code"),
                      ),
                    ),
                  ) {
                  @bridge.method_if(v_options, "openCodeSession", [
                    @bridge.get(v_bundle, "conversation_id"),
                  ])
                  |> ignore
                } else {
                  @bridge.method_if(v_options, "openConversation", [
                    @bridge.get(v_bundle, "conversation_id"),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_options, "openWork"), () => {
              @bridge.alternative(@bridge.get(v_bundle, "attention"), () => {
                @bridge.get(@bridge.get(v_bundle, "artifacts"), "length")
              })
            }),
          ) {
          @bridge.call(v_actions, "prepend", [
            @bridge.invoke(v_action.val, [
              @bridge.value("View work"),
              @bridge.value(() => {
                @bridge.invoke(v_mark, [v_bundle]) |> ignore
                @bridge.call(v_options, "openWork", [v_bundle]) |> ignore
                @bridge.missing
              }),
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_bundle, "code_session_id")) {
          @bridge.call(v_actions, "append", [
            @bridge.invoke(v_action.val, [
              @bridge.value("Open run"),
              @bridge.value(() => {
                @bridge.method_if(v_options, "openCodeSession", [
                  @bridge.get(v_bundle, "code_session_id"),
                ])
              }),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_action.val, [
            @bridge.value("Add to task"),
            @bridge.value(() => {
              @bridge.call(@bridge.global("globalThis"), "dispatchEvent", [
                @bridge.construct(@bridge.global("CustomEvent"), [
                  @bridge.value("moondesk:add-context"),
                  @bridge.object([
                    (
                      "detail",
                      @bridge.object([
                        ("kind", @bridge.value("result")),
                        ("label", @bridge.get(v_bundle, "title")),
                        ("workspaceId", v_key),
                        (
                          "text",
                          @bridge.call(
                            @bridge.list(
                              @bridge.spread([
                                @bridge.list([@bridge.get(v_bundle, "summary")]),
                                @bridge.call(@bridge.global("Array"), "from", [
                                  @bridge.call(
                                    @bridge.get(v_bundle, "artifacts"),
                                    "map",
                                    [
                                      @bridge.value((v_file : @bridge.V) => {
                                        @bridge.get(v_file, "path")
                                      }),
                                    ],
                                  ),
                                ]),
                              ]),
                            ),
                            "join",
                            [@bridge.value("\n")],
                          ),
                        ),
                      ]),
                    ),
                  ]),
                ]),
              ])
            }),
          ]),
        ])
        |> ignore
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_action.val, [
            @bridge.value("Export result"),
            @bridge.value(() => {
              @bridge.method_if(v_options, "exportBundle", [v_bundle])
            }),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  v_receipts.val,
                  @bridge.text(@bridge.get(v_bundle, "id")),
                ),
                @bridge.get(v_bundle, "revision"),
              ),
            ),
          ) {
          @bridge.call(v_actions, "append", [
            @bridge.invoke(v_action.val, [
              @bridge.value("Mark read"),
              @bridge.value(() => {
                @bridge.invoke(v_mark, [v_bundle]) |> ignore
                @bridge.invoke(v_draw.val, []) |> ignore
                @bridge.missing
              }),
            ]),
          ])
          |> ignore
        }
        let v_action_icons : @bridge.V = @bridge.object([
          ("Revise", @bridge.value("edit")),
          ("Download output", @bridge.value("download")),
          ("Schedule…", @bridge.value("calendar")),
          ("Open conversation", @bridge.value("chat")),
          ("Open run", @bridge.value("play")),
          ("Add to task", @bridge.value("attach")),
          ("Export result", @bridge.value("package")),
          ("Mark read", @bridge.value("check")),
        ])
        for item_10249 in @bridge.entries(@bridge.get(v_actions, "children")) {
          let v_button : @bridge.V = item_10249
          let v_label : @bridge.V = @bridge.get(v_button, "textContent")
          if @bridge.truth(@bridge.get(v_action_icons, @bridge.text(v_label))) {
            @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
              v_button,
              @bridge.get(v_action_icons, @bridge.text(v_label)),
              v_label,
            ])
            |> ignore
          }
        }
        @bridge.call(v_row, "append", [v_actions]) |> ignore
        @bridge.call(v_root, "append", [v_row]) |> ignore
      }
      @bridge.call(v_root, "append", [@bridge.invoke(v_library_history.val, [])])
      |> ignore
      @bridge.missing
    })
    @bridge.put(v_view, "draw", v_draw.val) |> ignore
    @bridge.invoke(v_draw.val, []) |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(!@bridge.truth(@bridge.get(v_view, "loaded"))),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_view, "loading"))),
          ),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_view, "error"))),
        ),
      ) {
      ({
        @bridge.invoke(v_load, []) |> ignore
        @bridge.missing
      })
      |> ignore
    }
    return v_root
  })
  v_views.val = @bridge.construct(@bridge.global("Map"), [])
  v_receipts_key.val = @bridge.value("moondesk.result-inbox.read.v1")
  @bridge.object([
    ("resultTimestamp", @bridge.get(bindings, "resultTimestamp")),
    ("resultBundles", @bridge.get(bindings, "resultBundles")),
    ("filterResultBundles", @bridge.get(bindings, "filterResultBundles")),
    ("renderResultInbox", v_render_result_inbox.val),
  ])
}
