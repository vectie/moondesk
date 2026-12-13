///|
fn fetch_work_handoff_cmd(
  dispatch : Dispatch[Msg],
  target : WorkHandoffTarget,
  generation : Int32,
  continuation_id~ : String = "",
  output~ : Json = Json::null(),
) -> @rabbita.Cmd {
  @http.get(
    work_output_read_url(
      work_continuation_read_url(
        work_handoff_read_url(
          target.session_id,
          target.command_id,
          target.book_root,
        ),
        continuation_id,
      ),
      output,
    ),
  ).expect_json(result => {
    dispatch(
      WorkHandoff(
        Resolved(
          generation,
          match result {
            Ok(json) => Ok(json)
            Err(error) => Err(error.to_string())
          },
        ),
      ),
    )
  })
}

///|
fn fetch_work_handoff_files_cmd(
  dispatch : Dispatch[Msg],
  canonical : WorkHandoffCanonical,
  generation : Int32,
  request : Int32,
  directory : String,
) -> @rabbita.Cmd {
  @http.get(@desk.workspace_entries_url(canonical.workspace_id, directory)).expect_json(result => {
      dispatch(
        WorkHandoff(
          FilesLoaded(
            generation,
            request,
            directory,
            http_result(
              result, "Could not read files in this workspace. Retry the folder.",
            ),
          ),
        ),
      )
    },
  )
}

///|
fn work_handoff_read_url(
  session : String,
  command : String,
  root : String,
) -> String {
  @desk.mooncode_work_handoff_url(session, command, root)
}

///|
#cfg(target="js")
fn handoff_sync_workspace(target : String, workspace : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_target : @bridge.V, v_workspace : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("globalThis"), "location"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.global("globalThis"), "history"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "href",
          ),
        ])
        let v_expected : @bridge.V = @bridge.construct(
          @bridge.global("URLSearchParams"),
          [v_target],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("work_task"),
                    @bridge.value("work_run"),
                    @bridge.value("session"),
                    @bridge.value("command"),
                    @bridge.value("book_root"),
                    @bridge.value("return_to"),
                  ]),
                  "every",
                  [
                    @bridge.value((v_key : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.alternative(
                            @bridge.call(
                              @bridge.get(v_url, "searchParams"),
                              "get",
                              [v_key],
                            ),
                            () => @bridge.value(""),
                          ),
                          @bridge.alternative(
                            @bridge.call(v_expected, "get", [v_key]),
                            () => @bridge.value(""),
                          ),
                        ),
                      )
                    }),
                  ],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
          @bridge.value("workspace"),
          v_workspace,
        ])
        |> ignore
        @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
          @bridge.value("activity"),
          @bridge.value("code"),
        ])
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.global("globalThis"), "history"),
          "replaceState",
          [@bridge.null_value, @bridge.value(""), @bridge.get(v_url, "href")],
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(target), @bridge.value(workspace)],
    ),
  )
}

///|
#cfg(target="js")
fn handoff_target_query(
  task : String,
  run : String,
  session : String,
  command : String,
  root : String,
  return_to : String,
) -> String {
  @bridge.invoke(
    @bridge.value((
      v_task : @bridge.V,
      v_run : @bridge.V,
      v_session : @bridge.V,
      v_command : @bridge.V,
      v_root : @bridge.V,
      v_return_to : @bridge.V,
    ) => {
      @bridge.call(
        @bridge.construct(@bridge.global("URLSearchParams"), [
          @bridge.object([
            ("work_task", v_task),
            ("work_run", v_run),
            ("session", v_session),
            ("command", v_command),
            ("book_root", v_root),
            ("return_to", v_return_to),
          ]),
        ]),
        "toString",
        [],
      )
    }),
    [
      @bridge.value(task),
      @bridge.value(run),
      @bridge.value(session),
      @bridge.value(command),
      @bridge.value(root),
      @bridge.value(return_to),
    ],
  ).cast()
}

///|
fn handoff_canonicalize_cmd(
  target : WorkHandoffTarget,
  canonical : WorkHandoffCanonical,
) -> @rabbita.Cmd {
  @cmd.custom_cmd(_ => {
    handoff_sync_workspace(
      handoff_target_query(
        target.task_id,
        target.run_id,
        target.session_id,
        target.command_id,
        target.book_root,
        target.return_to,
      ),
      canonical.workspace_id,
    )
  })
}

///|
fn handoff_departure_cmd(next : Model) -> @rabbita.Cmd {
  @rabbita.batch([
    @cmd.custom_cmd(_ => handoff_clear_navigation()),
    sync_mooncode_context_cmd(
      next.selected_workspace_id,
      next.selected_mooncode_session_id,
    ),
  ])
}

///|
#cfg(target="js")
fn handoff_clear_navigation() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_guard : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moondeskHumanRevisionUnload",
        )
        if @bridge.truth(
            @bridge.and_then(v_guard, () => {
              @bridge.get(@bridge.global("globalThis"), "removeEventListener")
            }),
          ) {
          @bridge.call(@bridge.global("globalThis"), "removeEventListener", [
            @bridge.value("beforeunload"),
            v_guard,
          ])
          |> ignore
          @bridge.remove(
            @bridge.global("globalThis"),
            "__moondeskHumanRevisionUnload",
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("globalThis"), "location"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.global("globalThis"), "history"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "href",
          ),
        ])
        for
          item_318 in @bridge.entries(
            @bridge.list([
              @bridge.value("work_task"),
              @bridge.value("work_run"),
              @bridge.value("work_mode"),
              @bridge.value("work_accepted"),
              @bridge.value("work_title"),
              @bridge.value("command"),
              @bridge.value("book_root"),
              @bridge.value("return_to"),
              @bridge.value("work_output_command"),
              @bridge.value("work_output_path"),
              @bridge.value("work_output_evidence"),
            ]),
          ) {
          let v_key : @bridge.V = item_318
          @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [v_key])
          |> ignore
        }
        @bridge.call(
          @bridge.get(@bridge.global("globalThis"), "history"),
          "replaceState",
          [@bridge.null_value, @bridge.value(""), @bridge.get(v_url, "href")],
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
#cfg(target="js")
fn work_output_read_url_raw(
  value : String,
  command : String,
  path : String,
  evidence : String,
) -> String {
  @bridge.invoke(
    @bridge.value((
      v_value : @bridge.V,
      v_command : @bridge.V,
      v_path : @bridge.V,
      v_evidence : @bridge.V,
    ) => {
      let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
        v_value,
        @bridge.value("https://desk.invalid"),
      ])
      for
        item_90 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("output_command"), v_command]),
            @bridge.list([@bridge.value("output_path"), v_path]),
            @bridge.list([@bridge.value("output_evidence"), v_evidence]),
          ]),
        ) {
        let group_101 : @bridge.V = item_90
        let v_key : @bridge.V = @bridge.get(group_101, "0")
        let v_value : @bridge.V = @bridge.get(group_101, "1")
        @bridge.call(@bridge.get(v_url, "searchParams"), "set", [v_key, v_value])
        |> ignore
      }
      return @bridge.add(
        @bridge.get(v_url, "pathname"),
        @bridge.get(v_url, "search"),
      )
    }),
    [
      @bridge.value(value),
      @bridge.value(command),
      @bridge.value(path),
      @bridge.value(evidence),
    ],
  ).cast()
}

///|
fn work_output_read_url(value : String, output : Json) -> String {
  if output is Null {
    value
  } else {
    work_output_read_url_raw(
      value,
      handoff_text(output, "command_id"),
      handoff_text(output, "path"),
      handoff_text(output, "evidence_id"),
    )
  }
}

///|
#cfg(target="js")
fn work_output_location_matches_raw(
  command : String,
  path : String,
  evidence : String,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_command : @bridge.V,
      v_path : @bridge.V,
      v_evidence : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.global("globalThis"), "location"),
            ),
          ),
        ) {
        return @bridge.value(true)
      }
      let v_p : @bridge.V = @bridge.construct(
        @bridge.global("URLSearchParams"),
        [
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "search",
          ),
        ],
      )
      return @bridge.call(
        @bridge.list([
          @bridge.list([@bridge.value("work_output_command"), v_command]),
          @bridge.list([@bridge.value("work_output_path"), v_path]),
          @bridge.list([@bridge.value("work_output_evidence"), v_evidence]),
        ]),
        "every",
        [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_237 : @bridge.V = arg_0
            let v_key : @bridge.V = @bridge.get(group_237, "0")
            let v_value : @bridge.V = @bridge.get(group_237, "1")
            @bridge.value(
              @bridge.equal(
                @bridge.alternative(@bridge.call(v_p, "get", [v_key]), () => {
                  @bridge.value("")
                }),
                v_value,
              ),
            )
          }),
        ],
      )
    }),
    [@bridge.value(command), @bridge.value(path), @bridge.value(evidence)],
  ).cast()
}

///|
fn work_output_location_matches(output : Json) -> Bool {
  work_output_location_matches_raw(
    handoff_text(output, "command_id"),
    handoff_text(output, "path"),
    handoff_text(output, "evidence_id"),
  )
}
