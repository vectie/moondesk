///|
enum MoonCodeSessionEffect {
  MoonCodeFetchDaemon
  MoonCodeFetchModels
  MoonCodeFetchSessions(String)
  MoonCodeStartWatch
  MoonCodeSyncShell
}

///|
fn mooncode_session_effects_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  effects : Array[MoonCodeSessionEffect],
) -> @rabbita.Cmd {
  let cmds : Array[@rabbita.Cmd] = []
  for effect in effects {
    cmds.push(mooncode_session_effect_cmd(dispatch, model, effect))
  }
  @rabbita.batch(cmds)
}

///|
fn mooncode_session_effects_with_primary_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  primary : @rabbita.Cmd,
  effects : Array[MoonCodeSessionEffect],
) -> @rabbita.Cmd {
  let cmds : Array[@rabbita.Cmd] = [primary]
  for effect in effects {
    cmds.push(mooncode_session_effect_cmd(dispatch, model, effect))
  }
  @rabbita.batch(cmds)
}

///|
fn mooncode_session_effect_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  effect : MoonCodeSessionEffect,
) -> @rabbita.Cmd {
  match effect {
    MoonCodeFetchDaemon => fetch_moonclaw_daemon_cmd(dispatch)
    MoonCodeFetchModels => fetch_moonclaw_models_cmd(dispatch)
    MoonCodeFetchSessions(workspace_id) =>
      fetch_mooncode_sessions_cmd(dispatch, workspace_id)
    MoonCodeStartWatch => mooncode_watch_cmd(dispatch, model)
    MoonCodeSyncShell => sync_shell_cmd(MoonCode, model.activity)
  }
}

///|
fn mooncode_user_submit_effects() -> Array[MoonCodeSessionEffect] {
  [MoonCodeSyncShell]
}

///|
fn mooncode_after_user_submit_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  primary : @rabbita.Cmd,
) -> @rabbita.Cmd {
  mooncode_session_effects_with_primary_cmd(
    dispatch,
    model,
    @rabbita.batch([primary, clear_mooncode_composer_cmd()]),
    mooncode_user_submit_effects(),
  )
}

///|
fn browser_code_context_submitted(
  workspace : String,
  source_session : String,
  session : String,
  turn : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_workspace : @bridge.V,
        v_source_session : @bridge.V,
        v_session : @bridge.V,
        v_turn : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(@bridge.global("window"))),
                @bridge.value("undefined"),
              ),
            ),
          ) {
          @bridge.method_if(
            @bridge.global("window"),
            "__moonDeskContextSubmitted",
            [v_workspace, v_source_session, v_session, v_turn],
          )
          |> ignore
        }
        @bridge.missing
      }),
      [
        @bridge.value(workspace),
        @bridge.value(source_session),
        @bridge.value(session),
        @bridge.value(turn),
      ],
    ),
  )
}

///|
fn mooncode_session_mutation_effects(
  start_watch : Bool,
) -> Array[MoonCodeSessionEffect] {
  let effects = [MoonCodeFetchSessions("")]
  if start_watch {
    effects.push(MoonCodeStartWatch)
  }
  effects.push(MoonCodeSyncShell)
  effects
}

///|
fn mooncode_after_session_mutation_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  session_id : String,
  start_watch : Bool,
) -> @rabbita.Cmd {
  @rabbita.batch([
    mooncode_session_effects_cmd(
      dispatch,
      model,
      mooncode_session_mutation_effects(start_watch),
    ),
    sync_mooncode_context_cmd(model.selected_workspace_id, session_id),
  ])
}

///|
fn mooncode_metadata_refresh_effects() -> Array[MoonCodeSessionEffect] {
  [MoonCodeFetchDaemon, MoonCodeFetchModels, MoonCodeFetchSessions("")]
}

///|
fn mooncode_metadata_refresh_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
  _generation : Int32,
) -> @rabbita.Cmd {
  // An active stream already delivers the selected session. Keep the
  // lightweight listing for background tasks and recovery, but don't
  // reload providers and the archive every five seconds while typing.
  if model.workspace_mode == MoonCode &&
    model.selected_mooncode_session_id != "" &&
    model.mooncode_watch_status is ("watching-active" | "watching") &&
    model.moonclaw_daemon is Some(daemon) &&
    daemon.running &&
    !model.mooncode_models.is_empty() {
    return fetch_active_mooncode_sessions_cmd(dispatch, "")
  }
  mooncode_session_effects_cmd(
    dispatch,
    model,
    mooncode_metadata_refresh_effects(),
  )
}

///|
fn mooncode_selected_session_effects() -> Array[MoonCodeSessionEffect] {
  [MoonCodeStartWatch]
}

///|
fn mooncode_selected_session_cmd(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Cmd {
  mooncode_session_effects_cmd(
    dispatch,
    model,
    mooncode_selected_session_effects(),
  )
}
