///|
fn update_mooncode_results(
  dispatch : Dispatch[Msg],
  msg : Msg,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  match msg {
    LoadedMoonClawDaemon(_)
    | LoadedMoonCodeCapability(_)
    | ManagedMoonClaw(_)
    | LoadedMoonClawModels(_)
    | LoadedMoonClawAuth(_)
    | StartedMoonClawCodexAuth(_)
    | StartedMoonClawCopilotAuth(_)
    | SavedMoonClawOpenRouterKey(_)
    | LoadedBookSessions(_, _)
    | LoadedMoonCodeSessions(_)
    | LoadedMoonCodeSelectedSession(_, _)
    | LoadedMoonCodeArchivedSessions(_)
    | LoadedMoonCodeWatch(_, _, _) =>
      update_mooncode_session_results(dispatch, msg, model)
    CreatedMoonCodeSession(_, _)
    | CompletedMoonCodeCommand(_, _, _)
    | CompletedMoonCodeGuidance(_, _, _, _)
    | ManagedMoonCodeSession(_) =>
      update_mooncode_session_results(dispatch, msg, model)
    _ => (@rabbita.none, model)
  }
}
