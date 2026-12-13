///|
fn fetch_workspaces_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.workspaces_url()).expect_json(result => {
    dispatch(
      LoadedWorkspaces(http_result(result, "Invalid workspace registry")),
    )
  })
}

///|
fn fetch_workspace_metadata_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.workspace_metadata_url()).expect_json(result => {
    dispatch(
      LoadedWorkspaceMetadata(http_result(result, "Invalid workspace metadata")),
    )
  })
}

///|
fn fetch_pack_apps_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  dispatch(RequestPackApps)
}

///|
fn fetch_pack_apps_at_cmd(
  dispatch : Dispatch[Msg],
  generation : Int32,
) -> @rabbita.Cmd {
  @http.get(@desk.desktop_api_url(["api", "desktop", "pack-apps"])).expect_json(result => {
      dispatch(
        LoadedPackApps(
          generation,
          http_result(result, "Invalid installed pack catalog"),
        ),
      )
    },
  )
}

///|
fn fetch_moonflow_collaboration_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
) -> @rabbita.Cmd {
  if workspace_id == "" {
    @rabbita.none
  } else {
    @http.get(
      @desk.desktop_api_url(["api", "moonflow", "collaboration", workspace_id]),
    ).expect_json(result => {
      dispatch(
        LoadedMoonFlowCollaboration(
          workspace_id,
          http_result(result, "Invalid MoonFlow collaboration response"),
        ),
      )
    })
  }
}

///|
fn fetch_entries_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
  path : String,
) -> @rabbita.Cmd {
  @rabbita.delay(dispatch(RequestEntries(workspace_id, path)), 0)
}

///|
fn perform_fetch_entries_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
  path : String,
  generation : Int32,
) -> @rabbita.Cmd {
  @http.get(workspace_entries_url(workspace_id, path)).expect_json(result => {
    dispatch(
      LoadedEntries(
        workspace_id,
        path,
        generation,
        http_result(result, "Invalid entry listing"),
      ),
    )
  })
}

///|
fn fetch_preview_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
  path : String,
) -> @rabbita.Cmd {
  @rabbita.delay(dispatch(RequestPreview(workspace_id, path)), 0)
}

///|
fn perform_fetch_preview_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
  path : String,
  generation : Int32,
) -> @rabbita.Cmd {
  @http.get(workspace_preview_url(workspace_id, path)).expect_json(result => {
    dispatch(
      LoadedPreview(
        workspace_id,
        path,
        generation,
        http_result(result, "Preview is not available"),
      ),
    )
  })
}

///| Fetch a preview for the source pane while preserving the complete request

///| identity captured when the command was created. The source-pane reducer uses

///|
/// that identity to discard stale responses.
fn fetch_source_pane_preview_cmd(
  dispatch : Dispatch[Msg],
  identity : SourcePaneRequestIdentity,
) -> @rabbita.Cmd {
  @http.get(workspace_preview_url(identity.workspace_id, identity.path)).expect_json(result => {
      let preview : Result[@desk.DeskPreview, String] = http_result(
        result, "Preview is not available",
      )
      dispatch(SourcePane(PreviewResult(identity, preview)))
    },
  )
}

///|
fn fetch_desk_trash_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
) -> @rabbita.Cmd {
  @http.get(@desk.workspace_endpoint_url(workspace_id, "trash")).expect_json(result => {
    dispatch(LoadedDeskTrash(http_result(result, "Invalid Desk trash listing")))
  })
}

///|
fn fetch_runs_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
) -> @rabbita.Cmd {
  dispatch(RequestRuns(workspace_id))
}

///|
fn fetch_runs_at_cmd(
  dispatch : Dispatch[Msg],
  generation : Int32,
  workspace_id : String,
) -> @rabbita.Cmd {
  @http.get(@desk.moonclaw_workspace_url("runs", workspace_id)).expect_json(result => {
    dispatch(
      LoadedRunsAt(
        generation,
        workspace_id,
        http_result(result, "Invalid MoonClaw run listing"),
      ),
    )
  })
}

///|
fn fetch_moonflow_runs_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  dispatch(RequestMoonFlowRuns)
}

///|
fn fetch_moonflow_runs_at_cmd(
  dispatch : Dispatch[Msg],
  generation : Int32,
  workspace_id : String,
) -> @rabbita.Cmd {
  @http.get(@desk.desktop_api_url(["api", "moonflow", "runs"])).expect_json(result => {
    dispatch(
      LoadedMoonFlowRunsAt(
        generation,
        workspace_id,
        http_result(result, "Invalid MoonFlow run listing"),
      ),
    )
  })
}

///|
fn fetch_moonflow_capability_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.desktop_api_url(["api", "moonflow", "capability"])).expect_json(result => {
      dispatch(
        LoadedMoonFlowCapability(
          http_result(result, "Flow readiness is unavailable"),
        ),
      )
    },
  )
}

///|
fn fetch_moonflow_composition_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
) -> @rabbita.Cmd {
  @http.post(@desk.desktop_api_url(["api", "moonflow", "composition"]))
  .with_json({ "action": "load", "workspace_id": workspace_id })
  .expect_json(result => {
    dispatch(
      LoadedMoonFlowComposition(
        http_result(result, "Executable composition is not available"),
      ),
    )
  })
}

///|
fn fetch_moonflow_operator_actions_cmd(
  dispatch : Dispatch[Msg],
  run_id : String,
) -> @rabbita.Cmd {
  @http.get(
    @desk.desktop_api_url(["api", "moonflow", "runs", run_id, "actions"]),
  ).expect_json(result => {
    dispatch(
      LoadedMoonFlowOperatorActions(
        run_id,
        http_result(result, "Invalid MoonFlow operator action catalog"),
      ),
    )
  })
}

///|
#derive(FromJson)
struct MoonFlowBrowserResponse {
  ok : Bool
  body : String
  error : String
}

///|
#cfg(target="js")
fn browser_import_selected_moonflow(
  url : String,
  workspace_id : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_url : @bridge.V, v_workspace_id : @bridge.V) => {
      @bridge.promise(() => {
        let v_controller : @bridge.V = @bridge.checked_construct(
          @bridge.global("AbortController"),
          [],
        )
        let v_timeout : @bridge.V = @bridge.checked_invoke(
          @bridge.global("setTimeout"),
          [
            @bridge.value(() => @bridge.call(v_controller, "abort", [])),
            @bridge.value(30000),
          ],
        )
        {
          defer @bridge.checked_invoke(@bridge.global("clearTimeout"), [
              v_timeout,
            ])
            |> ignore
          match
            @bridge.attempt_async(() => {
              let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.global("fetch"), [
                  v_url,
                  @bridge.object([
                    ("method", @bridge.value("POST")),
                    (
                      "headers",
                      @bridge.object([
                        ("content-type", @bridge.value("application/json")),
                      ]),
                    ),
                    (
                      "body",
                      @bridge.checked_call(
                        @bridge.global("JSON"),
                        "stringify",
                        [@bridge.object([("workspace_id", v_workspace_id)])],
                      ),
                    ),
                    ("signal", @bridge.get(v_controller, "signal")),
                  ]),
                ]),
              )
              v_body.val = @bridge.resolve(
                @bridge.checked_call(v_response, "text", []),
              )
              let mut v_payload : @bridge.V = @bridge.null_value
              match
                @bridge.attempt(() => {
                  ({
                    v_payload = @bridge.call(@bridge.global("JSON"), "parse", [
                      v_body.val,
                    ])
                    v_payload
                  })
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return Some(result)
                Ok(None) => ()
                Err(_) => ()
              }
              if @bridge.truth(
                  @bridge.and_then(@bridge.get(v_response, "ok"), () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_payload, "ok"),
                        @bridge.value(true),
                      ),
                    )
                  }),
                ) {
                @bridge.checked_invoke(@bridge.global("setTimeout"), [
                  @bridge.value(() => {
                    let v_flow : @bridge.V = @bridge.call(
                      @bridge.global("document"),
                      "querySelector",
                      [@bridge.value("[data-testid=\"mode-flow\"]")],
                    )
                    if @bridge.truth(
                        @bridge.call(
                          @bridge.get(
                            @bridge.global("HTMLButtonElement"),
                            "prototype",
                          ),
                          "isPrototypeOf",
                          [v_flow],
                        ),
                      ) {
                      @bridge.call(v_flow, "click", []) |> ignore
                    }
                    @bridge.missing
                  }),
                  @bridge.value(0),
                ])
                |> ignore
              }
              return Some(
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("ok", @bridge.get(v_response, "ok")),
                    ("body", v_body.val),
                    (
                      "error",
                      if @bridge.truth(@bridge.get(v_response, "ok")) {
                        @bridge.value("")
                      } else {
                        @bridge.value(
                          "MoonFlow request failed with HTTP " +
                          @bridge.text(@bridge.get(v_response, "status")) +
                          "",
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
              let v_message : @bridge.V = if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_error, "name"),
                      @bridge.value("AbortError"),
                    ),
                  ),
                ) {
                @bridge.value("MoonFlow preparation exceeded 30 seconds")
              } else {
                @bridge.value(
                  "Could not prepare MoonFlow: " +
                  @bridge.text(
                    @bridge.checked_invoke(@bridge.global("String"), [v_error]),
                  ) +
                  "",
                )
              }
              return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("ok", @bridge.value(false)),
                  ("body", @bridge.value("")),
                  ("error", v_message),
                ]),
              ])
            }
          }
        }
        @bridge.missing
      })
    }),
    [@bridge.value(url), @bridge.value(workspace_id)],
  ).cast()
}

///|
fn import_selected_moonflow_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
) -> @rabbita.Cmd {
  @rabbita.perform(fn(result) { dispatch(ImportedMoonFlow(result)) }, async fn() noraise {
    let text : String = browser_import_selected_moonflow(
        @desk.desktop_api_url(["api", "moonflow", "runs", "import-selected"]),
        workspace_id,
      )
      .wait()
      .cast() catch {
        error => return Err("Could not prepare MoonFlow: \{error}")
      }
    let envelope : MoonFlowBrowserResponse = @json.from_json(@json.parse(text)) catch {
      error => return Err("Invalid MoonFlow transport response: \{error}")
    }
    if !envelope.ok {
      return Err(envelope.error)
    }
    let result : MoonFlowImportResult = @json.from_json(
      @json.parse(envelope.body),
    ) catch {
      error => return Err("Invalid MoonFlow import response: \{error}")
    }
    Ok(result)
  })
}

///|
fn fetch_messages_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.town_endpoint_url("messages")).expect_json(result => {
    dispatch(
      LoadedTownMessages(http_result(result, "Invalid town message stream")),
    )
  })
}

///|
fn fetch_requests_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.town_endpoint_url("requests")).expect_json(result => {
    dispatch(LoadedRequests(http_result(result, "Invalid request ledger")))
  })
}

///|
fn fetch_standing_goals_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.town_endpoint_url("standing-goals")).expect_json(result => {
    dispatch(
      LoadedStandingGoals(http_result(result, "Invalid standing goal registry")),
    )
  })
}

///|
fn fetch_analytics_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.town_endpoint_url("analytics")).expect_json(result => {
    dispatch(LoadedAnalytics(http_result(result, "Invalid town analytics")))
  })
}

///|
fn fetch_town_progress_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.town_endpoint_url("progress")).expect_json(result => {
    dispatch(LoadedTownProgress(http_result(result, "Invalid town progress")))
  })
}

///|
fn fetch_moonclaw_progress_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
) -> @rabbita.Cmd {
  @http.get(@desk.moonclaw_workspace_url("progress", workspace_id)).expect_json(result => {
      dispatch(
        LoadedMoonclawProgress(
          workspace_id,
          http_result(result, "Invalid MoonClaw progress"),
        ),
      )
    },
  )
}

///|
fn fetch_events_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
) -> @rabbita.Cmd {
  @http.get(@desk.moonclaw_workspace_url("events", workspace_id)).expect_json(result => {
    dispatch(
      LoadedEvents(workspace_id, http_result(result, "Invalid event stream")),
    )
  })
}

///|
fn fetch_town_events_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.town_endpoint_url("events")).expect_json(result => {
    dispatch(LoadedEvents("", http_result(result, "Invalid town event stream")))
  })
}

///|
fn fetch_review_items_cmd(
  dispatch : Dispatch[Msg],
  workspace_id : String,
) -> @rabbita.Cmd {
  @http.get(@desk.review_items_url(workspace_id)).expect_json(result => {
    dispatch(LoadedReviewItems(http_result(result, "Invalid review queue")))
  })
}

///|
fn fetch_saved_views_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.preferences_views_url()).expect_json(result => {
    dispatch(LoadedSavedViews(http_result(result, "Invalid saved views")))
  })
}

///|
fn fetch_daemon_lifecycle_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.town_endpoint_url("daemon/status")).expect_json(result => {
    dispatch(
      LoadedDaemonLifecycle(
        http_result(result, "Invalid daemon lifecycle status"),
      ),
    )
  })
}

///|
fn fetch_launch_agent_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.town_endpoint_url("daemon/launch-agent")).expect_json(result => {
    dispatch(
      LoadedLaunchAgent(http_result(result, "Invalid LaunchAgent status")),
    )
  })
}

///|
fn fetch_search_cmd(
  dispatch : Dispatch[Msg],
  query : String,
  workspace_id~ : String = "",
  mode~ : String = "files",
) -> @rabbita.Cmd {
  let options : Array[(String, String)] = [
    ("contract", "pages-search.v1"),
    ("mode", mode),
  ]
  if workspace_id != "" {
    options.push(("workspace", workspace_id))
  }
  @http.get(@desk.search_url(query) + "&" + @desk.desktop_api_query(options)).expect_json(result => {
      dispatch(
        LoadedPagesSearch(
          http_result(result, "The search response could not be read"),
        ),
      )
    },
  )
}

///|
fn fetch_book_patterns_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.books_endpoint_url("patterns")).expect_json(result => {
    dispatch(
      LoadedBookPatterns(http_result(result, "Invalid book pattern catalog")),
    )
  })
}

///|
fn fetch_book_base_types_cmd(dispatch : Dispatch[Msg]) -> @rabbita.Cmd {
  @http.get(@desk.books_endpoint_url("base-types")).expect_json(result => {
    dispatch(
      LoadedBookBaseTypes(http_result(result, "Invalid book base-type catalog")),
    )
  })
}
