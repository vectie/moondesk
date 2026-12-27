///|
fn sync_workspace_editor_context(model : Model) -> Model {
  {
    ..model,
    moonflow_retained: match model.moonflow_retained {
      Some(state) if !moonflow_retained_current(model, state) => None
      state => state
    },
    moonflow_single_step: match model.moonflow_single_step {
      Some(state) if state.workspace_id != model.selected_workspace_id => None
      state => state
    },
    source_pane: update_source_pane(
      model.source_pane,
      Rebind(model.selected_workspace_id, model.selected_mooncode_session_id),
    ),
    office_editor: update_office_editor(
      model.office_editor,
      OfficeRebind(model.selected_workspace_id),
    ),
    office_output: match model.office_output {
      Some(output) if output.path != model.selected_path ||
        output.workspace != model.selected_workspace_id => None
      state => state
    },
  }
}

///| Every root transition passes through this boundary, so identity-changing

///|
/// actions cannot forget to invalidate source requests.
fn update(
  dispatch : Dispatch[Msg],
  msg : Msg,
  model : Model,
) -> (@rabbita.Cmd, Model) {
  // These local events cannot change workspace, session or editor ownership.
  // The workspace bridge is already mounted. Binding it after every keydown
  // also asks Book, Desk and Office to scan and project the entire document.
  if model.workspace_mode == MoonCode && !work_handoff_active(model) {
    match msg {
      SourcePane(EditorDraft(_, _, _) as edit) =>
        return source_pane_action(dispatch, edit, model)
      SetMoonCodePrompt(_) =>
        return update_mooncode_session_actions(dispatch, msg, model)
      RefreshMoonCodeMetadata(_) | ResumeMoonCodeWatch(_, _) =>
        return update_mooncode_transport_actions(dispatch, msg, model)
      LoadedMoonCodeWatch(_, _, Heartbeat(..) | Duplicate(..)) =>
        return update_mooncode_session_results(dispatch, msg, model)
      LoadedMoonCodeWatch(_, _, Snapshot(..)) => {
        let (cmd, next) = update_mooncode_session_results(dispatch, msg, model)
        if same_watched_workspace_tasks(model, next) {
          return (cmd, next)
        }
        return (
          @rabbita.batch([
            cmd,
            workspace_features_bridge_cmd(
              dispatch,
              next.workspace_refresh_pending,
            ),
          ]),
          next,
        )
      }
      _ => ()
    }
  }
  let model = rebind_desk_quick_access(model, refresh_paths=false)
  if work_handoff_active(model) && work_handoff_blocks(msg) {
    return (@rabbita.none, model)
  }
  if work_handoff_active(model) &&
    (work_handoff_leaves(msg) || msg is WorkHandoff(Exit)) &&
    (
      !work_continuation_draft_allow_departure(model.work_handoff.continuation) ||
      !work_human_revision_allow_departure(model.work_handoff.human_revision)
    ) {
    return (@rabbita.none, model)
  }
  let leaving_handoff = work_handoff_active(model) && work_handoff_leaves(msg)
  let previous_model = model
  let model = portable_book_library_transition(msg, model)
  let model = agent_import_library_transition(msg, model)
  let model = if leaving_handoff {
    let (_, next) = update_work_handoff(dispatch, Exit, model)
    next
  } else {
    model
  }
  let (command, next) = match msg {
    ForgetResumableWork(scope, query) =>
      (@rabbita.none, forget_resumable_work(model, scope, Some(query)))
    ClearResumableWork(scope) =>
      (@rabbita.none, forget_resumable_work(model, scope, None))
    AgentImport(action) => update_agent_import(dispatch, action, model)
    PortableBook(action) => update_portable_book(dispatch, action, model)
    NativeWork(action) => update_native_work(dispatch, action, model)
    WorkHandoff(action) => update_work_handoff(dispatch, action, model)
    SourcePane(source_msg) => source_pane_action(dispatch, source_msg, model)
    OfficeEditor(office_msg) =>
      office_editor_action(dispatch, office_msg, model)
    OutputAction(action) => office_output_action(dispatch, action, model)
    Bootstrap => bootstrap_action(dispatch, model)
    RetryBootstrap => bootstrap_retry_action(dispatch, model)
    LoadedWorkspaceMetadata(_) => update_app_results(dispatch, msg, model)
    PickLibraryFolder => update_library_selection(dispatch, msg, model)
    LibraryFolderPicked(_) => update_library_selection(dispatch, msg, model)
    SelectedLibrary(_) => update_library_selection(dispatch, msg, model)
    RequestPackApps | LoadedPackApps(_, _) =>
      update_app_results(dispatch, msg, model)
    LoadedSpecialistCatalog(_, _) => update_app_results(dispatch, msg, model)
    LoadedMoonFlowCollaboration(_, _) =>
      update_app_results(dispatch, msg, model)
    LoadedWorkspaces(_) => {
      let (command, next) = update_app_results(dispatch, msg, model)
      let (source_command, opened) = open_initial_code_file(
        dispatch, model, next,
      )
      (@rabbita.batch([command, source_command]), opened)
    }
    RequestEntries(_, _) => update_app_results(dispatch, msg, model)
    LoadedEntries(_, _, _, _) => update_app_results(dispatch, msg, model)
    RequestPreview(_, _) => update_app_results(dispatch, msg, model)
    LoadedPreview(_, _, _, _) => update_app_results(dispatch, msg, model)
    RequestRuns(_) | LoadedRunsAt(_, _, _) | LoadedRuns(_) =>
      update_app_results(dispatch, msg, model)
    LoadedMoonFlowCapability(_) => update_app_results(dispatch, msg, model)
    LoadedMoonFlowRuns(_) => update_app_results(dispatch, msg, model)
    RequestMoonFlowRuns | LoadedMoonFlowRunsAt(_, _, _) =>
      update_app_results(dispatch, msg, model)
    LoadedMoonFlowComposition(_) => update_app_results(dispatch, msg, model)
    SavedMoonFlowComposition(_) => update_app_results(dispatch, msg, model)
    LoadedMoonFlowOperatorActions(_, _) =>
      update_app_results(dispatch, msg, model)
    ImportedMoonFlow(_) => update_app_results(dispatch, msg, model)
    ControlledMoonFlow(_) => update_app_results(dispatch, msg, model)
    ExecutedMoonFlowOperatorAction(_, _) =>
      update_app_results(dispatch, msg, model)
    LoadedTownMessages(_) => update_app_results(dispatch, msg, model)
    LoadedRequests(_) => update_app_results(dispatch, msg, model)
    LoadedStandingGoals(_) => update_app_results(dispatch, msg, model)
    LoadedAnalytics(_) => update_app_results(dispatch, msg, model)
    LoadedTownProgress(_) => update_app_results(dispatch, msg, model)
    LoadedMoonclawProgress(_, _) => update_app_results(dispatch, msg, model)
    LoadedEvents(_, _) => update_app_results(dispatch, msg, model)
    LoadedReviewItems(_) => update_app_results(dispatch, msg, model)
    LoadedSavedViews(_) => update_app_results(dispatch, msg, model)
    LoadedDaemonLifecycle(_) => update_app_results(dispatch, msg, model)
    LoadedPagesSearch(_) => update_app_results(dispatch, msg, model)
    LoadedDeskTrash(_) => update_app_results(dispatch, msg, model)
    LoadedBookBaseTypes(_) => update_app_results(dispatch, msg, model)
    LoadedBookPatterns(_) => update_app_results(dispatch, msg, model)
    CreatedBlankMoonBook(_) => update_app_results(dispatch, msg, model)
    ImportedMoonBook(_) => update_app_results(dispatch, msg, model)
    LocalMoonBookFolderPicked(_) => update_app_results(dispatch, msg, model)
    LocalMoonBookArchivePicked(_) => update_app_results(dispatch, msg, model)
    CreatedDeskEntry(_) => update_app_results(dispatch, msg, model)
    RenamedDeskEntry(_) => update_app_results(dispatch, msg, model)
    MovedDeskEntry(_) => update_app_results(dispatch, msg, model)
    CopiedDeskEntry(_) => update_app_results(dispatch, msg, model)
    TrashedDeskEntry(_) => update_app_results(dispatch, msg, model)
    RestoredDeskEntry(_) => update_app_results(dispatch, msg, model)
    ImportedDeskFiles(_) => update_app_results(dispatch, msg, model)
    SavedInbox(_) => update_app_results(dispatch, msg, model)
    SavedMarkdownEdit(_) => update_app_results(dispatch, msg, model)
    ImportedInbox(_) => update_app_results(dispatch, msg, model)
    SavedView(_) => update_app_results(dispatch, msg, model)
    SubmittedRequest(_) => update_app_results(dispatch, msg, model)
    SubmittedWikiChat(_, _) => update_wiki_chat(dispatch, msg, model)
    LoadedWikiChatEvents(_, _, _) => update_wiki_chat(dispatch, msg, model)
    SetWikiChatPrompt(_) => update_wiki_chat(dispatch, msg, model)
    SetWikiChatFileQuery(_) => update_wiki_chat(dispatch, msg, model)
    RunWikiChatFileSearch(_, _) => update_wiki_chat(dispatch, msg, model)
    LoadedWikiChatFileSearch(_, _) => update_wiki_chat(dispatch, msg, model)
    AttachWikiChatFile(_) => update_wiki_chat(dispatch, msg, model)
    WikiChatDropPath(_) => update_wiki_chat(dispatch, msg, model)
    WorkspaceFeature(_, _, _, _, _) =>
      update_workspace_features(dispatch, msg, model)
    CreatedStandingGoal(_) => update_app_results(dispatch, msg, model)
    DecidedReviewItem(_) => update_app_results(dispatch, msg, model)
    CreatedBookFromPattern(_) => update_app_results(dispatch, msg, model)
    ExportedAppToolPortable(_) => update_app_results(dispatch, msg, model)
    ExportedAllAppToolPortable(_) => update_app_results(dispatch, msg, model)
    DispatchedDaemon(_) => update_app_results(dispatch, msg, model)
    ManagedDaemon(_) => update_app_results(dispatch, msg, model)
    LoadedLaunchAgent(_) => update_app_results(dispatch, msg, model)
    ManagedLaunchAgent(_) => update_app_results(dispatch, msg, model)
    RevealedSelection(_) => update_app_results(dispatch, msg, model)
    LocalFilesPicked(_) => update_app_results(dispatch, msg, model)
    LoadedMoonClawDaemon(_) => update_mooncode_results(dispatch, msg, model)
    RefreshMoonCodeCapability =>
      (fetch_mooncode_capability_cmd(dispatch), model)
    LoadedMoonCodeCapability(_) => update_mooncode_results(dispatch, msg, model)
    ManagedMoonClaw(_) => update_mooncode_results(dispatch, msg, model)
    LoadedMoonClawModels(_) => update_mooncode_results(dispatch, msg, model)
    LoadedMoonClawAuth(_) => update_mooncode_results(dispatch, msg, model)
    StartedMoonClawCodexAuth(_) => update_mooncode_results(dispatch, msg, model)
    StartedMoonClawCopilotAuth(_) =>
      update_mooncode_results(dispatch, msg, model)
    SavedMoonClawOpenRouterKey(_) =>
      update_mooncode_results(dispatch, msg, model)
    LoadedBookSessions(_, _) | LoadedMoonCodeSessions(_) =>
      update_mooncode_results(dispatch, msg, model)
    LoadedMoonCodeSelectedSession(_, _) =>
      update_mooncode_results(dispatch, msg, model)
    LoadedMoonCodeArchivedSessions(_) =>
      update_mooncode_results(dispatch, msg, model)
    LoadedMoonCodeWatch(_, _, _) =>
      update_mooncode_results(dispatch, msg, model)
    CreatedMoonCodeSession(_, _) =>
      update_mooncode_results(dispatch, msg, model)
    CompletedMoonCodeCommand(_, _, _) =>
      update_mooncode_results(dispatch, msg, model)
    CompletedMoonCodeGuidance(_, _, _, _) =>
      update_mooncode_results(dispatch, msg, model)
    ManagedMoonCodeSession(_) => update_mooncode_results(dispatch, msg, model)
    SelectWorkspaceMode(_) => update_navigation_actions(dispatch, msg, model)
    ControlMoonFlow(_, _, _) =>
      update_workspace_surface_actions(dispatch, msg, model)
    ExecuteMoonFlowOperatorAction(_, _) =>
      update_workspace_surface_actions(dispatch, msg, model)
    PrepareMoonFlow => update_workspace_surface_actions(dispatch, msg, model)
    ToggleMoonFlowCompositionItem(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
    SaveMoonFlowComposition =>
      update_workspace_surface_actions(dispatch, msg, model)
    MoonFlowPlan(action) =>
      update_moonflow_plan_preparation(dispatch, action, model)
    MoonFlowSingleStep(action) =>
      update_moonflow_single_step(dispatch, action, model)
    MoonFlowRetained(action) =>
      update_moonflow_retained(dispatch, action, model)
    EditMoonFlowPlanField(_, _, _)
    | DuplicateMoonFlowPlanItem(_)
    | RemoveMoonFlowPlanItem(_)
    | SaveMoonFlowPlanDraft
    | ReopenMoonFlowPlanDraft => update_moonflow_plan_authoring(msg, model)
    FlowCanvasWheel(_) => update_workspace_surface_actions(dispatch, msg, model)
    FlowPanStart(_, _) => update_workspace_surface_actions(dispatch, msg, model)
    FlowPanMove(_, _) => update_workspace_surface_actions(dispatch, msg, model)
    FlowPanEnd => update_workspace_surface_actions(dispatch, msg, model)
    FlowNodeDragStart(_, _, _) =>
      update_workspace_surface_actions(dispatch, msg, model)
    FlowNodeKeyDown(_, _, _) =>
      update_workspace_surface_actions(dispatch, msg, model)
    FlowCanvasFit => update_workspace_surface_actions(dispatch, msg, model)
    FlowCanvasReset => update_workspace_surface_actions(dispatch, msg, model)
    SelectActivity(_) => update_navigation_actions(dispatch, msg, model)
    SelectWorkspace(_) => update_navigation_actions(dispatch, msg, model)
    OpenMoonBook(_, _) => update_navigation_actions(dispatch, msg, model)
    OpenWorkFile(_) | ReturnToWork =>
      update_navigation_actions(dispatch, msg, model)
    SelectPath(_) => update_navigation_actions(dispatch, msg, model)
    OpenDirectory(_) => update_navigation_actions(dispatch, msg, model)
    NavigateDeskBack => update_navigation_actions(dispatch, msg, model)
    NavigateDeskForward => update_navigation_actions(dispatch, msg, model)
    SetDeskLocationInput(_) => update_navigation_actions(dispatch, msg, model)
    OpenDeskLocation => update_navigation_actions(dispatch, msg, model)
    OpenQuickPath(_) => update_navigation_actions(dispatch, msg, model)
    OpenDeskQuickPath(scope, path) =>
      open_desk_quick_path_action(dispatch, model, scope, path)
    SelectSearchHit(_, _) => update_navigation_actions(dispatch, msg, model)
    ConfirmDiscardMarkdownNavigation =>
      update_navigation_actions(dispatch, msg, model)
    CancelDiscardMarkdownNavigation =>
      update_navigation_actions(dispatch, msg, model)
    SetNewBookName(_) => update_workspace_surface_actions(dispatch, msg, model)
    SetNewBookId(_) => update_workspace_surface_actions(dispatch, msg, model)
    CreateBlankMoonBook =>
      update_workspace_surface_actions(dispatch, msg, model)
    SetImportBookPath(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
    ImportMoonBook => update_workspace_surface_actions(dispatch, msg, model)
    PickImportMoonBookFolder =>
      update_workspace_surface_actions(dispatch, msg, model)
    PickImportMoonBookArchive =>
      update_workspace_surface_actions(dispatch, msg, model)
    ToggleCommand => update_navigation_actions(dispatch, msg, model)
    SetCommandQuery(_) => update_navigation_actions(dispatch, msg, model)
    SetRequestPrompt(_) => update_town_actions(dispatch, msg, model)
    RemoveRequestMaterial(_) => update_town_actions(dispatch, msg, model)
    RemoveWikiChatFile(_) => update_wiki_chat(dispatch, msg, model)
    SubmitRequest => update_town_actions(dispatch, msg, model)
    SubmitWikiChat => update_wiki_chat(dispatch, msg, model)
    PollWikiChatStream(_) => update_wiki_chat(dispatch, msg, model)
    SelectMoonCodeSession(_) => update_mooncode_actions(dispatch, msg, model)
    NewMoonCodeSession => update_mooncode_actions(dispatch, msg, model)
    SetMoonCodeSessionQuery(_) => update_mooncode_actions(dispatch, msg, model)
    BeginMoonCodeSessionRename(_) =>
      update_mooncode_actions(dispatch, msg, model)
    SetMoonCodeSessionTitleDraft(_) =>
      update_mooncode_actions(dispatch, msg, model)
    CancelMoonCodeSessionRename => update_mooncode_actions(dispatch, msg, model)
    SaveMoonCodeSessionRename(_) =>
      update_mooncode_actions(dispatch, msg, model)
    ArchiveMoonCodeSession(_) => update_mooncode_actions(dispatch, msg, model)
    RestoreMoonCodeSession(_) => update_mooncode_actions(dispatch, msg, model)
    RequestDeleteMoonCodeSession(_) =>
      update_mooncode_actions(dispatch, msg, model)
    CancelDeleteMoonCodeSession => update_mooncode_actions(dispatch, msg, model)
    ConfirmDeleteMoonCodeSession(_) =>
      update_mooncode_actions(dispatch, msg, model)
    SetMoonCodePrompt(_) => update_mooncode_actions(dispatch, msg, model)
    PickMoonCodeImages(_) => update_mooncode_actions(dispatch, msg, model)
    MoonCodeImagesPicked(_) => update_mooncode_actions(dispatch, msg, model)
    RemoveMoonCodeImage(_) => update_mooncode_actions(dispatch, msg, model)
    SetMoonCodeModel(_) => update_mooncode_actions(dispatch, msg, model)
    SetMoonCodeTaskIntent(_) => update_mooncode_actions(dispatch, msg, model)
    SetMoonCodeReasoningEffort(_) =>
      update_mooncode_actions(dispatch, msg, model)
    SendMoonCodeMessage(_) => update_mooncode_actions(dispatch, msg, model)
    SendMoonCodeGuidance(_) => update_mooncode_actions(dispatch, msg, model)
    RefreshGitRepositoryProjection(_)
    | SetGitChangeQuery(_)
    | SetGitChangeFilter(_)
    | LoadedGitRepositoryProjection(_, _, _)
    | OpenGitChange(_)
    | OpenGitLine(_, _)
    | OpenGitDiff(_)
    | RefreshGitDiff
    | LoadedGitDiff(_, _, _, _)
    | CloseGitDiff => update_mooncode_actions(dispatch, msg, model)
    SetGitHubInlineQuery(_) => update_mooncode_actions(dispatch, msg, model)
    SelectGitDiffHunk(_)
    | SelectGitDiffLine(_, _)
    | LoadedGitReview(_, _, _, _)
    | LoadedGitReviewProgress(_, _, _, _)
    | SetGitReviewNote(_)
    | SaveGitReview(_)
    | SavedGitReview(_, _, _, _) =>
      update_mooncode_actions(dispatch, msg, model)
    LoadedGitHubContext(_, _, _, _)
    | BeginGitHubComment(_)
    | OpenGitHubSavedDraft(_)
    | SetGitHubCommentDraft(_)
    | DiscardGitHubComment
    | SaveGitHubCommentDraft
    | SavedGitHubCommentDraft(_, _, _, _, _)
    | PublishGitHubComment
    | PublishedGitHubComment(_, _, _, _) =>
      update_mooncode_actions(dispatch, msg, model)
    ToggleMoonCodeSkills | RefreshMoonCodeSkills | LoadedMoonCodeSkills(_, _) =>
      update_mooncode_actions(dispatch, msg, model)
    ToggleMoonCodeJobs | RefreshMoonCodeJobs | LoadedMoonCodeJobs(_, _) =>
      update_mooncode_actions(dispatch, msg, model)
    ToggleMoonCodeSchedules
    | RefreshMoonCodeSchedules
    | LoadedMoonCodeSchedules(_, _, _)
    | MoonCodeSchedulesTimedOut(_, _)
    | SetMoonCodeScheduleId(_)
    | SetMoonCodeSchedulePrompt(_)
    | SetMoonCodeScheduleInterval(_)
    | CreateMoonCodeSchedule
    | SetMoonCodeScheduleEnabled(_, _)
    | SavedMoonCodeSchedule(_, _, _) =>
      update_mooncode_actions(dispatch, msg, model)
    CheckoutGitHubPull(_)
    | CheckedOutGitHubPull(_, _, _, _)
    | OpenCheckedOutGitHubPull
    | OpenGitHubInlineReview(_)
    | OpenGitHubSavedInlineDraft(_)
    | LoadedGitHubInlineReview(_, _, _, _)
    | CloseGitHubInlineReview
    | SelectGitHubInlineFile(_)
    | SelectGitHubInlineHunk(_)
    | SelectGitHubInlineLine(_, _, _)
    | SetGitHubInlineDraft(_)
    | DiscardGitHubInlineDraft
    | SaveGitHubInlineDraft
    | SavedGitHubInlineDraft(_, _, _, _, _)
    | PublishGitHubInlineComment
    | PublishedGitHubInlineComment(_, _, _, _, _) =>
      update_mooncode_actions(dispatch, msg, model)
    CopyMoonCodeText(_, _) => update_mooncode_actions(dispatch, msg, model)
    ClearMoonCodeCopy(_) => update_mooncode_actions(dispatch, msg, model)
    RetryMoonCodeTurn(_, _) => update_mooncode_actions(dispatch, msg, model)
    CancelMoonCodeWork(_, _) => update_mooncode_actions(dispatch, msg, model)
    DecideMoonCodeTool(_, _) => update_mooncode_actions(dispatch, msg, model)
    ToggleMoonCodeSandboxFile(_, _) =>
      update_mooncode_actions(dispatch, msg, model)
    PromoteMoonCodeSandboxReceipt(_) =>
      update_mooncode_actions(dispatch, msg, model)
    RecoverMoonCodeSandboxReceipt(_) =>
      update_mooncode_actions(dispatch, msg, model)
    CompletedMoonCodeSandboxPromotion(_, _, _) =>
      update_mooncode_actions(dispatch, msg, model)
    ManageMoonClaw(_) => update_mooncode_actions(dispatch, msg, model)
    RetryMoonClawStartupProbe => update_mooncode_actions(dispatch, msg, model)
    LoadEarlierMoonCodeMessages(_) =>
      update_mooncode_actions(dispatch, msg, model)
    StartMoonClawAuth(_) => update_mooncode_actions(dispatch, msg, model)
    CheckMoonClawSetup => update_mooncode_actions(dispatch, msg, model)
    SetMoonClawOpenRouterKey(_) => update_mooncode_actions(dispatch, msg, model)
    SaveMoonClawOpenRouterKey => update_mooncode_actions(dispatch, msg, model)
    RefreshMoonCodeMetadata(_) => update_mooncode_actions(dispatch, msg, model)
    ResumeMoonCodeWatch(_, _) => update_mooncode_actions(dispatch, msg, model)
    SetGoalTitle(_) => update_book_builder_actions(dispatch, msg, model)
    SetGoalCadenceTicks(_) => update_book_builder_actions(dispatch, msg, model)
    SetGoalReviewPolicy(_) => update_book_builder_actions(dispatch, msg, model)
    SetGoalSourcePolicy(_) => update_book_builder_actions(dispatch, msg, model)
    SetBookPatternBookId(_) => update_book_builder_actions(dispatch, msg, model)
    SetBookPatternTopic(_) => update_book_builder_actions(dispatch, msg, model)
    SetBookPatternPurpose(_) =>
      update_book_builder_actions(dispatch, msg, model)
    SetBookPatternWebsites(_) =>
      update_book_builder_actions(dispatch, msg, model)
    SetBookPatternCadenceMinutes(_) =>
      update_book_builder_actions(dispatch, msg, model)
    SetBookPatternSourcePolicy(_) =>
      update_book_builder_actions(dispatch, msg, model)
    SetBookPatternNotifyRule(_) =>
      update_book_builder_actions(dispatch, msg, model)
    SetBookPatternSkillPack(_) =>
      update_book_builder_actions(dispatch, msg, model)
    SetBookPatternAnalysisMethod(_) =>
      update_book_builder_actions(dispatch, msg, model)
    SelectBookBaseType(_) => update_book_builder_actions(dispatch, msg, model)
    SelectBookPattern(_) => update_book_builder_actions(dispatch, msg, model)
    CreateStandingGoal => update_book_builder_actions(dispatch, msg, model)
    CreateBookFromPattern => update_book_builder_actions(dispatch, msg, model)
    ExportAppToolPortable => update_book_builder_actions(dispatch, msg, model)
    ExportAllAppToolPortable =>
      update_book_builder_actions(dispatch, msg, model)
    ControlDaemonTick => update_daemon_actions(dispatch, msg, model)
    FetchDaemonLifecycle => update_daemon_actions(dispatch, msg, model)
    StartDaemon => update_daemon_actions(dispatch, msg, model)
    StopDaemon => update_daemon_actions(dispatch, msg, model)
    RestartDaemon => update_daemon_actions(dispatch, msg, model)
    EnableDaemonSupervision => update_daemon_actions(dispatch, msg, model)
    DisableDaemonSupervision => update_daemon_actions(dispatch, msg, model)
    InstallLaunchAgent => update_daemon_actions(dispatch, msg, model)
    UninstallLaunchAgent => update_daemon_actions(dispatch, msg, model)
    RevealSelection => update_daemon_actions(dispatch, msg, model)
    SetInboxTitle(_) => update_inbox_actions(dispatch, msg, model)
    SetInboxContent(_) => update_inbox_actions(dispatch, msg, model)
    SetImportUrl(_) => update_inbox_actions(dispatch, msg, model)
    SetImportNote(_) => update_inbox_actions(dispatch, msg, model)
    ImportUrlToInbox => update_inbox_actions(dispatch, msg, model)
    ImportLocalFiles => update_inbox_actions(dispatch, msg, model)
    LoadSelectionIntoInbox => update_inbox_actions(dispatch, msg, model)
    SaveInboxNote => update_inbox_actions(dispatch, msg, model)
    StartMarkdownEdit => update_workspace_surface_actions(dispatch, msg, model)
    SetMarkdownEditorContent(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
    CancelMarkdownEdit => update_workspace_surface_actions(dispatch, msg, model)
    SaveMarkdownEdit => update_workspace_surface_actions(dispatch, msg, model)
    StageSelectedLink => update_inbox_actions(dispatch, msg, model)
    SetSearchQuery(_) => update_workspace_surface_actions(dispatch, msg, model)
    ToggleAllBooks =>
      (@rabbita.none, { ..model, show_all_books: !model.show_all_books, })
    SetMoonBookQuery(query) =>
      (@rabbita.none, { ..model, moonbook_query: query, })
    SetPackInspection(inspection) =>
      (@rabbita.none, { ..model, pack_inspection: inspection, })
    SearchNow => update_workspace_surface_actions(dispatch, msg, model)
    SetDeskSort(_) => update_workspace_surface_actions(dispatch, msg, model)
    SetDeskFilterQuery(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
    SetDeskDensity(_) => update_workspace_surface_actions(dispatch, msg, model)
    ToggleDeskShowHidden =>
      update_workspace_surface_actions(dispatch, msg, model)
    DeskKeyDown(_, _, _) =>
      update_workspace_surface_actions(dispatch, msg, model)
    DeskMouseDown(_, _, _) =>
      update_workspace_surface_actions(dispatch, msg, model)
    ClearDeskSelection => update_workspace_surface_actions(dispatch, msg, model)
    SetDeskNewItemName(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
    CreateDeskFolder => update_workspace_surface_actions(dispatch, msg, model)
    CreateDeskMarkdown => update_workspace_surface_actions(dispatch, msg, model)
    ImportLocalFilesToDesk =>
      update_workspace_surface_actions(dispatch, msg, model)
    ImportLocalFolderToDesk =>
      update_workspace_surface_actions(dispatch, msg, model)
    StartDeskRename => update_workspace_surface_actions(dispatch, msg, model)
    CancelDeskRename => update_workspace_surface_actions(dispatch, msg, model)
    SetDeskRenameName(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
    RenameDeskSelection =>
      update_workspace_surface_actions(dispatch, msg, model)
    SetDeskMoveTargetDirectory(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
    MoveDeskSelection => update_workspace_surface_actions(dispatch, msg, model)
    CopyDeskSelection => update_workspace_surface_actions(dispatch, msg, model)
    CutDeskSelection => update_workspace_surface_actions(dispatch, msg, model)
    PasteDeskClipboard => update_workspace_surface_actions(dispatch, msg, model)
    CopyDeskPath => update_workspace_surface_actions(dispatch, msg, model)
    DuplicateDeskSelection =>
      update_workspace_surface_actions(dispatch, msg, model)
    TrashDeskSelection => update_workspace_surface_actions(dispatch, msg, model)
    RestoreLastTrashedDeskEntry =>
      update_workspace_surface_actions(dispatch, msg, model)
    RestoreDeskTrashEntry(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
    ToggleFavorite(_) => update_workspace_surface_actions(dispatch, msg, model)
    SetViewTitle(_) => update_workspace_surface_actions(dispatch, msg, model)
    RefreshSavedViews => update_workspace_surface_actions(dispatch, msg, model)
    SaveCurrentView => update_workspace_surface_actions(dispatch, msg, model)
    SetReviewDecisionNote(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
    DecideReviewItem(_, _) =>
      update_workspace_surface_actions(dispatch, msg, model)
    NotifyDaily => update_workspace_surface_actions(dispatch, msg, model)
    RefreshAll => update_workspace_surface_actions(dispatch, msg, model)
    ReloadBrowserPreview =>
      update_workspace_surface_actions(dispatch, msg, model)
    SetBrowserPreviewViewport(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
    CaptureBrowserPreviewEvidence =>
      update_workspace_surface_actions(dispatch, msg, model)
    FixBrowserPreviewInMoonCode =>
      update_workspace_surface_actions(dispatch, msg, model)
    RequestBrowserHostControl(_) =>
      update_workspace_surface_actions(dispatch, msg, model)
  }
  let (native_command, next) = sync_native_work_context(dispatch, next)
  let next = sync_desk_quick_access_transition(previous_model, next, msg)
  let next = sync_work_resume(previous_model, next, msg)
  let (portable_command, next) = sync_portable_book_context(dispatch, next)
  let (import_command, next) = sync_agent_import_context(dispatch, next)
  work_continuation_draft_unload_guard(
    work_handoff_active(next) &&
    work_continuation_draft_unsaved(next.work_handoff.continuation),
  )
  work_human_revision_unload_guard(
    work_handoff_active(next) && !next.work_handoff.human_revision.local_saved,
  )
  (
    @rabbita.batch([
      command,
      native_command,
      portable_command,
      import_command,
      if leaving_handoff {
        @rabbita.batch([handoff_departure_cmd(next), bootstrap_cmd(dispatch)])
      } else {
        @rabbita.none
      },
      sync_departed_session_context_cmd(previous_model, next),
      if work_handoff_active(next) ||
        (
          msg is LoadedMoonCodeWatch(_, _, Snapshot(..)) &&
          same_watched_workspace_tasks(previous_model, next)
        ) {
        @rabbita.none
      } else {
        workspace_features_bridge_cmd(dispatch, next.workspace_refresh_pending)
      },
    ]),
    sync_workspace_editor_context(next),
  )
}

///|
#cfg(target="js")
test {
  ignore(render_activity_rail)
  ignore(render_activity_pane)
  ignore(render_preview_center)
  ignore(fetch_workspaces_cmd)
  ignore(fetch_entries_cmd)
  ignore(fetch_preview_cmd)
  ignore(fetch_desk_trash_cmd)
  ignore(fetch_runs_cmd)
  ignore(fetch_messages_cmd)
  ignore(fetch_requests_cmd)
  ignore(fetch_standing_goals_cmd)
  ignore(fetch_analytics_cmd)
  ignore(fetch_town_progress_cmd)
  ignore(fetch_moonclaw_progress_cmd)
  ignore(fetch_town_events_cmd)
  ignore(fetch_events_cmd)
  ignore(fetch_saved_views_cmd)
  ignore(fetch_launch_agent_cmd)
  ignore(fetch_moonclaw_daemon_cmd)
  ignore(fetch_moonclaw_models_cmd)
  ignore(fetch_mooncode_sessions_cmd)
  ignore(fetch_book_patterns_cmd)
  ignore(save_inbox_cmd)
  ignore(save_markdown_cmd)
  ignore(import_url_cmd)
  ignore(import_local_file_cmd)
  ignore(save_view_cmd)
  ignore(create_blank_moonbook_cmd)
  ignore(import_moonbook_cmd)
  ignore(import_moonbook_archive_cmd)
  ignore(import_moonbook_folder_cmd)
  ignore(create_desk_entry_cmd)
  ignore(rename_desk_entry_cmd)
  ignore(move_desk_entry_cmd)
  ignore(paste_desk_clipboard_cmd)
  ignore(paste_desk_cut_cmd)
  ignore(copy_text_to_clipboard_cmd)
  ignore(trash_desk_entry_cmd)
  ignore(import_desk_local_files_cmd)
  ignore(restore_desk_entry_cmd)
  ignore(decide_review_item_cmd)
  ignore(submit_request_cmd)
  ignore(create_standing_goal_cmd)
  ignore(dispatch_daemon_cmd)
  ignore(set_daemon_supervision_cmd)
  ignore(manage_launch_agent_cmd)
  ignore(create_mooncode_session_cmd)
  ignore(schedule_mooncode_metadata_refresh)
  ignore(install_desk_location_enter_cmd)
  ignore(pick_import_files_cmd)
  ignore(pick_import_folder_cmd)
  ignore(pick_moonbook_folder_cmd)
  ignore(pick_moonbook_archive_cmd)
  ignore(reveal_selection_cmd)
  ignore(notify_cmd)
}
