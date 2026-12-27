///|
enum MoonCodeApprovalIntent {
  ApproveMoonCodeTool
  RejectMoonCodeTool
}

///|
#derive(Eq)
enum DeskSortKey {
  SortByName
  SortByKind
  SortByLayer
  SortByModified
  SortBySize
}

///|
#derive(Eq)
enum DeskDensity {
  DeskDensityComfortable
  DeskDensityCompact
}

///|
struct Model {
  workspace_refresh_pending : Ref[Bool]
  agent_import : AgentImportState
  portable_book : PortableBookState
  native_work : NativeWorkState
  work_handoff : WorkHandoffState
  source_pane : SourcePaneState
  office_editor : OfficeEditorState
  office_output : OfficeOutput?
  output_request : Int32
  bootstrapped : Bool
  workspace_mode : WorkspaceMode
  book_positions : Array[BookWorkPosition]
  work_return : WorkLocation?
  work_title : String
  activity : Activity
  command_open : Bool
  command_query : String
  loading : Bool
  host_status : String
  workspace_root_path : String
  workspace_suite_root_path : String
  workspace_library_path : String
  workspace_books_root_path : String
  moonsuite_products : Array[MoonSuiteProduct]
  pack_apps : Array[PackAppRecord]
  pack_catalog : PackCatalogState
  pack_catalog_generation : Int32
  agent_passports : Array[AgentPassportRecord]
  moonbook_query : String
  show_all_books : Bool
  recent_book_ids : Array[String]
  pack_inspection : PackInspection?
  collaboration_surface : CollaborationSurfaceProjection
  collaboration_status : String
  collaboration_message : String
  collaboration_next_action : String
  workspaces : Array[@desk.DeskWorkspace]
  workspace_catalog_state : SurfaceState?
  workspace_catalog_error : String
  selected_workspace_id : String
  requested_workspace_id : String
  new_book_name : String
  new_book_id : String
  new_book_status : String
  import_book_path : String
  import_book_status : String
  current_directory : String
  desk_location_input : String
  desk_filter_query : String
  desk_show_hidden : Bool
  desk_back_stack : Array[String]
  desk_forward_stack : Array[String]
  entries : Array[@desk.DeskFileEntry]
  desk_entries_state : SurfaceState?
  desk_entries_error : String
  desk_entries_request_generation : Int32
  desk_sort_key : DeskSortKey
  desk_sort_desc : Bool
  desk_density : DeskDensity
  desk_selected_paths : Array[String]
  desk_selection_anchor : String
  desk_new_item_name : String
  desk_new_item_status : String
  desk_rename_editing_path : String
  desk_rename_name : String
  desk_rename_status : String
  desk_move_target_directory : String
  desk_move_status : String
  desk_clipboard_paths : Array[String]
  desk_clipboard_workspace_id : String
  desk_clipboard_operation : String
  desk_clipboard_status : String
  desk_path_status : String
  desk_copy_status : String
  desk_trash_status : String
  desk_last_trash_path : String
  desk_trash_entries : Array[DeskTrashEntry]
  selected_path : String
  primary_preview_path : String
  preview : @desk.DeskPreview?
  preview_state : SurfaceState?
  preview_error : String
  preview_request_workspace_id : String
  preview_request_path : String
  preview_request_generation : Int32
  preview_status : String
  markdown_editor_path : String
  markdown_editor_content : String
  markdown_editor_original : String
  markdown_editor_status : String
  pending_markdown_navigation : PendingMarkdownNavigation
  request_prompt : String
  request_status : String
  request_material_paths : Array[String]
  request_material_status : String
  wiki_agent_task_id : String
  wiki_chat_entries : Array[WikiChatEntry]
  wiki_chat_file_paths : Array[String]
  wiki_chat_context_items : Array[WikiChatContextItem]
  wiki_chat_file_picker_open : Bool
  wiki_chat_file_query : String
  wiki_chat_file_results : Array[SearchHit]
  wiki_chat_file_search_status : String
  wiki_chat_file_search_generation : Int32
  wiki_chat_stream_task_id : String
  wiki_chat_stream_cursor : String
  requests : Array[RequestRecord]
  requests_state : SurfaceState?
  requests_error : String
  runs_state : SurfaceState?
  runs_error : String
  standing_goals : Array[StandingGoalRecord]
  analytics : TownAnalytics?
  town_progress : TownProgress?
  moonclaw_progress : MoonclawProgress?
  daemon_lifecycle : DaemonLifecycleResult?
  town_capability_probe_available : Bool
  launch_agent : LaunchAgentResult?
  moonclaw_daemon : MoonClawDaemonStatus?
  moonclaw_startup_probes : Int32
  mooncode_visible_window_session_id : String
  mooncode_visible_window_start : Int32
  mooncode_transcript_cache : MoonCodeTranscriptCache
  mooncode_capability : MoonCodeCapabilityState
  moonclaw_installing : Bool
  moonclaw_install_feedback : String
  moonclaw_operation : String
  moonclaw_operation_status : String
  moonclaw_operation_failed : Bool
  moonclaw_auth : MoonClawAuthStatus?
  moonclaw_codex_auth_flow : MoonClawCodexAuthFlow?
  moonclaw_copilot_auth_flow : MoonClawCopilotAuthFlow?
  moonclaw_auth_pending : String
  moonclaw_auth_status : String
  moonclaw_auth_feedback : String
  moonclaw_auth_failed : Bool
  moonclaw_setup_started : Bool
  moonclaw_openrouter_key : String
  mooncode_sessions : Array[MoonCodeSession]
  mooncode_sessions_state : SurfaceState?
  mooncode_sessions_error : String
  mooncode_selected_session_loading : Bool
  mooncode_auto_select_session : Bool
  mooncode_archived_sessions : Array[MoonCodeSession]
  selected_mooncode_session_id : String
  mooncode_session_query : String
  mooncode_session_editing_id : String
  mooncode_session_title_draft : String
  mooncode_session_delete_id : String
  mooncode_session_management_status : String
  mooncode_new_chat_active : Bool
  mooncode_prompt : String
  mooncode_images : Array[Json]
  mooncode_image_submit_pending : Bool
  mooncode_image_submit_revision : Int32
  mooncode_image_submit_prompt : String
  mooncode_draft_revision : Int32
  mooncode_model : String
  mooncode_models : Array[String]
  mooncode_image_models : Array[String]
  mooncode_task_intent : String
  mooncode_task_intent_submit_pending : Bool
  mooncode_reasoning_effort : String
  mooncode_web_search : Bool
  mooncode_composer_status : String
  mooncode_guidance_pending_session_id : String
  mooncode_guidance_feedback_session_id : String
  mooncode_guidance_feedback : String
  mooncode_skills_workspace_id : String
  mooncode_skills_visible : Bool
  mooncode_skills_loading : Bool
  mooncode_skills_error : String
  mooncode_skill_catalog : MoonCodeSkillCatalogProjection?
  mooncode_jobs_session_id : String
  mooncode_jobs_visible : Bool
  mooncode_jobs_loading : Bool
  mooncode_jobs_error : String
  mooncode_job_history : MoonCodeJobHistory?
  mooncode_schedules_visible : Bool
  mooncode_schedules_loading : Bool
  mooncode_schedules_saving : Bool
  mooncode_schedules_error : String
  mooncode_schedules_status : String
  mooncode_schedules_workspace_id : String
  mooncode_schedules_generation : Int32
  mooncode_schedule_state : MoonCodeScheduleState?
  mooncode_schedule_id_draft : String
  mooncode_schedule_prompt_draft : String
  mooncode_schedule_interval_draft : String
  git_projection_workspace_id : String
  git_projection_generation : Int32
  git_projection : GitRepositoryProjection?
  git_projection_loading : Bool
  git_projection_error : String
  git_change_query : String
  git_change_filter : String
  git_diff_path : String
  git_diff_workspace_id : String
  git_diff : GitDiffProjection?
  git_diff_loading : Bool
  git_diff_error : String
  git_diff_hunk_index : Int32
  git_diff_selected_side : String
  git_diff_selected_line : Int32
  git_review : GitReviewProjection?
  git_review_progress : GitReviewProgress?
  git_review_note : String
  git_review_loading : Bool
  git_review_saving : Bool
  git_review_error : String
  github_context : GitHubContextProjection?
  github_context_loading : Bool
  github_context_error : String
  github_checkout_workspace_id : String
  github_checkout_repository : String
  github_checkout_number : Int32
  github_checkout_head_oid : String
  github_checkout_pending : Bool
  github_checkout_status : String
  github_checkout_target_workspace_id : String
  github_comment_workspace_id : String
  github_comment_number : Int32
  github_comment_head : String
  github_comment_draft : String
  github_comment_saved : Bool
  github_comment_saving_draft : Bool
  github_comment_saving : Bool
  github_comment_error : String
  github_comment_published_url : String
  github_inline_workspace_id : String
  github_inline_number : Int32
  github_inline_review : GitHubInlineReviewProjection?
  github_inline_loading : Bool
  github_inline_error : String
  github_inline_query : String
  github_inline_path : String
  github_inline_hunk_index : Int32
  github_inline_hunk : String
  github_inline_side : String
  github_inline_line : Int32
  github_inline_draft : String
  github_inline_record : GitHubInlineDraftProjection?
  github_inline_saved : Bool
  github_inline_saving_draft : Bool
  github_inline_saving : Bool
  github_inline_published_url : String
  mooncode_copied_item_id : String
  mooncode_next_client_turn_index : Int32
  mooncode_optimistic_rows : Array[MoonCodeOptimisticRow]
  mooncode_metadata_generation : Int32
  mooncode_watch_generation : Int32
  mooncode_watch_cursor : @mooncode_core.MoonCodeWatchCursor
  mooncode_watch_status : String
  mooncode_watch_failure_count : Int32
  mooncode_sandbox_review_key : String
  mooncode_sandbox_selected_paths : Array[String]
  mooncode_sandbox_promotion_pending : Bool
  mooncode_sandbox_request_generation : Int32
  mooncode_sandbox_promotion_status : String
  mooncode_sandbox_locked_review_keys : Array[String]
  events : Array[DeskEvent]
  review_items : Array[ReviewItem]
  review_state : SurfaceState?
  publish_state : SurfaceState?
  publish_error : String
  review_decision_note : String
  review_decision_status : String
  town_messages : Array[TownMessage]
  runs_generation : Int32
  runs : Array[@desk.DeskRunProjection]
  moonflow_runs : Array[MoonFlowRunProjection]
  moonflow_single_step : MoonFlowSingleStepState?
  moonflow_retained : MoonFlowRetainedState?
  moonflow_runs_generation : Int32
  moonflow_status : String
  // Listing transport truth is owned separately from operation feedback.
  moonflow_runs_state : SurfaceState?
  moonflow_runs_error : String?
  moonflow_capability_evidence : MoonFlowCapabilityEvidence?
  moonflow_capability_error : String?
  moonflow_ingest_preparing : Bool
  moonflow_composition : MoonFlowComposition?
  moonflow_composition_status : String
  moonflow_composition_load_failed : Bool
  moonflow_composition_saving : Bool
  flow_canvas : FlowCanvasState
  moonflow_operator_actions : Array[MoonFlowOperatorActions]
  moonflow_operator_action_receipt : MoonFlowOperatorActionReceipt?
  moonflow_operator_action_status : String
  moonflow_operator_action_pending : String
  inbox_title : String
  inbox_content : String
  import_url : String
  import_note : String
  editing_inbox_path : String
  inbox_status : String
  pages_search : PagesSearchState
  favorites : Array[String]
  desk_quick_access_owner : String
  work_resume : WorkResumeState
  desk_quick_access_books : Array[DeskQuickAccessBook]
  desk_quick_access_directories : Array[String]
  saved_views : Array[SavedViewRecord]
  saved_views_state : SurfaceState?
  saved_views_error : String
  saved_view_action_status : String
  recent_paths : Array[String]
  view_title : String
  goal_title : String
  goal_cadence_ticks : String
  goal_review_policy : String
  goal_source_policy : String
  book_base_types : Array[BookBaseTypeRecord]
  selected_book_base_type : String
  book_patterns : Array[BookPatternRecord]
  selected_book_pattern_id : String
  book_pattern_book_id : String
  book_pattern_topic : String
  book_pattern_purpose : String
  book_pattern_websites : String
  book_pattern_cadence_minutes : String
  book_pattern_source_policy : String
  book_pattern_notify_rule : String
  book_pattern_skill_pack : String
  book_pattern_analysis_method : String
  book_pattern_last_book_id : String
  book_pattern_status : String
  dispatch_status : String
  daemon_status : String
  notification_status : String
}

///|
enum Msg {
  ForgetResumableWork(String, String)
  ClearResumableWork(String)
  AgentImport(AgentImportMsg)
  PortableBook(PortableBookMsg)
  NativeWork(NativeWorkMsg)
  WorkHandoff(WorkHandoffMsg)
  SourcePane(SourcePaneMsg)
  OfficeEditor(OfficeEditorMsg)
  OutputAction(OfficeOutputMsg)
  Bootstrap
  RetryBootstrap
  LoadedWorkspaceMetadata(Result[WorkspaceMetadata, String])
  PickLibraryFolder
  LibraryFolderPicked(Result[String, String])
  SelectedLibrary(Result[WorkspaceMetadata, String])
  RequestPackApps
  LoadedPackApps(Int32, Result[PackAppCatalog, String])
  LoadedSpecialistCatalog(String, Result[SpecialistAgentCatalog, String])
  LoadedMoonFlowCollaboration(
    String,
    Result[MoonFlowCollaborationReply, String],
  )
  LoadedWorkspaces(Result[Array[@desk.DeskWorkspace], String])
  RequestEntries(String, String)
  LoadedEntries(
    String,
    String,
    Int32,
    Result[Array[@desk.DeskFileEntry], String],
  )
  RequestPreview(String, String)
  LoadedPreview(String, String, Int32, Result[@desk.DeskPreview, String])
  RequestRuns(String)
  LoadedRunsAt(Int32, String, Result[Array[@desk.DeskRunProjection], String])
  LoadedRuns(Result[Array[@desk.DeskRunProjection], String])
  LoadedMoonFlowCapability(Result[MoonFlowCapabilityEvidence, String])
  LoadedMoonFlowRuns(Result[Array[MoonFlowRunProjection], String])
  RequestMoonFlowRuns
  LoadedMoonFlowRunsAt(
    Int32,
    String,
    Result[Array[MoonFlowRunProjection], String],
  )
  LoadedMoonFlowComposition(Result[MoonFlowComposition, String])
  SavedMoonFlowComposition(Result[MoonFlowComposition, String])
  LoadedMoonFlowOperatorActions(String, Result[MoonFlowOperatorActions, String])
  ImportedMoonFlow(Result[MoonFlowImportResult, String])
  ControlledMoonFlow(Result[MoonFlowRunControl, String])
  ExecutedMoonFlowOperatorAction(
    String,
    Result[MoonFlowOperatorActionReceipt, String],
  )
  LoadedTownMessages(Result[Array[TownMessage], String])
  LoadedRequests(Result[Array[RequestRecord], String])
  LoadedStandingGoals(Result[Array[StandingGoalRecord], String])
  LoadedAnalytics(Result[TownAnalytics, String])
  LoadedTownProgress(Result[TownProgress, String])
  LoadedMoonclawProgress(String, Result[MoonclawProgress, String])
  LoadedEvents(String, Result[Array[DeskEvent], String])
  LoadedReviewItems(Result[Array[ReviewItem], String])
  LoadedSavedViews(Result[Array[SavedViewRecord], String])
  LoadedPagesSearch(Result[PagesSearchResponse, String])
  LoadedDeskTrash(Result[Array[DeskTrashEntry], String])
  LoadedBookBaseTypes(Result[Array[BookBaseTypeRecord], String])
  LoadedBookPatterns(Result[Array[BookPatternRecord], String])
  CreatedBlankMoonBook(Result[CreatedWorkspace, String])
  ImportedMoonBook(Result[CreatedWorkspace, String])
  LocalMoonBookFolderPicked(Result[Array[LocalImportFile], String])
  LocalMoonBookArchivePicked(Result[LocalImportFile, String])
  CreatedDeskEntry(Result[DeskEntryCreated, String])
  RenamedDeskEntry(Result[DeskEntryRenamed, String])
  MovedDeskEntry(Result[DeskEntryMoved, String])
  CopiedDeskEntry(Result[DeskEntryCopied, String])
  TrashedDeskEntry(Result[DeskEntryTrashed, String])
  RestoredDeskEntry(Result[DeskEntryRestored, String])
  ImportedDeskFiles(Result[DeskFilesImported, String])
  SavedInbox(Result[InboxCreated, String])
  SavedMarkdownEdit(Result[MarkdownEditResult, String])
  ImportedInbox(Result[InboxImportResult, String])
  SavedView(Result[SavedViewRecord, String])
  SubmittedRequest(Result[RequestRecord, String])
  SubmittedWikiChat(String, Result[WikiChatSubmission, String])
  LoadedWikiChatEvents(String, String, Result[Array[Json], String])
  SetWikiChatPrompt(String)
  SetWikiChatFileQuery(String)
  RunWikiChatFileSearch(Int32, String)
  LoadedWikiChatFileSearch(Int32, Result[PagesSearchResponse, String])
  AttachWikiChatFile(String)
  WikiChatDropPath(String)
  WorkspaceFeature(String, String, String, String, String)
  CreatedStandingGoal(Result[StandingGoalRecord, String])
  DecidedReviewItem(Result[ReviewDecisionResult, String])
  CreatedBookFromPattern(Result[BookPatternCreationResult, String])
  ExportedAppToolPortable(Result[Json, String])
  ExportedAllAppToolPortable(Result[Json, String])
  DispatchedDaemon(Result[DaemonControlResult, String])
  LoadedDaemonLifecycle(Result[DaemonLifecycleResult, String])
  ManagedDaemon(Result[DaemonLifecycleResult, String])
  LoadedLaunchAgent(Result[LaunchAgentResult, String])
  ManagedLaunchAgent(Result[LaunchAgentResult, String])
  LoadedMoonClawDaemon(Result[MoonClawDaemonStatus, String])
  LoadedMoonCodeCapability(MoonCodeCapabilityState)
  RefreshMoonCodeCapability
  ManagedMoonClaw(Result[MoonClawDaemonStatus, String])
  LoadedMoonClawModels(Result[MoonClawModelsResult, String])
  LoadedMoonClawAuth(Result[MoonClawAuthStatus, String])
  StartedMoonClawCodexAuth(Result[MoonClawCodexAuthFlow, String])
  StartedMoonClawCopilotAuth(Result[MoonClawCopilotAuthFlow, String])
  SavedMoonClawOpenRouterKey(Result[MoonClawSetupResult, String])
  LoadedBookSessions(String, Result[Array[MoonCodeSession], String])
  LoadedMoonCodeSessions(Result[Array[MoonCodeSession], String])
  LoadedMoonCodeSelectedSession(String, Result[MoonCodeSession, String])
  LoadedMoonCodeArchivedSessions(Result[Array[MoonCodeSession], String])
  LoadedMoonCodeWatch(Int32, String, @mooncode_core.MoonCodeWatchResult)
  CreatedMoonCodeSession(String, Result[MoonCodeSession, String])
  CompletedMoonCodeCommand(String, String?, Result[MoonCodeSession, String])
  CompletedMoonCodeGuidance(
    String,
    String,
    Int32,
    Result[MoonCodeSession, String],
  )
  ManagedMoonCodeSession(
    Result[
      (
        @mooncode_core.MoonCodeLifecycleAction,
        @mooncode_core.MoonCodeSessionId,
        String,
        Bool,
        Bool,
      ),
      String,
    ],
  )
  RevealedSelection(Result[RevealResult, String])
  LocalFilesPicked(Result[Array[LocalImportFile], String])
  SelectWorkspaceMode(WorkspaceMode)
  ControlMoonFlow(String, String, String)
  ExecuteMoonFlowOperatorAction(String, String)
  PrepareMoonFlow
  ToggleMoonFlowCompositionItem(String)
  SaveMoonFlowComposition
  EditMoonFlowPlanField(String, String, String)
  DuplicateMoonFlowPlanItem(String)
  RemoveMoonFlowPlanItem(String)
  MoonFlowPlan(MoonFlowPlanMsg)
  MoonFlowSingleStep(MoonFlowSingleStepMsg)
  MoonFlowRetained(MoonFlowRetainedMsg)
  SaveMoonFlowPlanDraft
  ReopenMoonFlowPlanDraft
  FlowCanvasWheel(Double)
  FlowPanStart(Int32, Int32)
  FlowPanMove(Int32, Int32)
  FlowPanEnd
  FlowNodeDragStart(String, Int32, Int32)
  FlowNodeKeyDown(String, String, Bool)
  FlowCanvasFit
  FlowCanvasReset
  SelectActivity(Activity)
  SelectMoonCodeSession(String)
  NewMoonCodeSession
  SetMoonCodeSessionQuery(String)
  BeginMoonCodeSessionRename(String)
  SetMoonCodeSessionTitleDraft(String)
  CancelMoonCodeSessionRename
  SaveMoonCodeSessionRename(String)
  ArchiveMoonCodeSession(String)
  RestoreMoonCodeSession(String)
  RequestDeleteMoonCodeSession(String)
  CancelDeleteMoonCodeSession
  ConfirmDeleteMoonCodeSession(String)
  SetMoonCodePrompt(String)
  PickMoonCodeImages(String)
  MoonCodeImagesPicked(Result[Array[Json], String])
  RemoveMoonCodeImage(Int32)
  SetMoonCodeModel(String)
  SetMoonCodeTaskIntent(String)
  SetMoonCodeReasoningEffort(String)
  SendMoonCodeMessage(String)
  SendMoonCodeGuidance(String)
  RefreshGitRepositoryProjection(String)
  SetGitChangeQuery(String)
  SetGitChangeFilter(String)
  LoadedGitRepositoryProjection(
    String,
    Int32,
    Result[GitRepositoryProjection, String],
  )
  OpenGitChange(String)
  OpenGitLine(String, Int32)
  OpenGitDiff(String)
  RefreshGitDiff
  LoadedGitDiff(String, String, String, Result[GitDiffProjection, String])
  CloseGitDiff
  SelectGitDiffHunk(Int32)
  SelectGitDiffLine(String, Int32)
  LoadedGitReview(String, String, String, Result[GitReviewProjection, String])
  LoadedGitReviewProgress(
    String,
    Int32,
    String,
    Result[GitReviewProgress, String],
  )
  SetGitReviewNote(String)
  SaveGitReview(String)
  SavedGitReview(String, String, String, Result[Unit, String])
  LoadedGitHubContext(
    String,
    String,
    String,
    Result[GitHubContextProjection, String],
  )
  BeginGitHubComment(Int32)
  OpenGitHubSavedDraft(Int32)
  SetGitHubCommentDraft(String)
  DiscardGitHubComment
  SaveGitHubCommentDraft
  SavedGitHubCommentDraft(String, Int32, String, Bool, Result[Unit, String])
  PublishGitHubComment
  PublishedGitHubComment(String, Int32, String, Result[String, String])
  ToggleMoonCodeSkills
  RefreshMoonCodeSkills
  LoadedMoonCodeSkills(String, Result[MoonCodeSkillCatalogProjection, String])
  ToggleMoonCodeJobs
  RefreshMoonCodeJobs
  LoadedMoonCodeJobs(String, Result[MoonCodeJobHistory, String])
  ToggleMoonCodeSchedules
  RefreshMoonCodeSchedules
  LoadedMoonCodeSchedules(String, Int32, Result[MoonCodeScheduleState, String])
  MoonCodeSchedulesTimedOut(String, Int32)
  SetMoonCodeScheduleId(String)
  SetMoonCodeSchedulePrompt(String)
  SetMoonCodeScheduleInterval(String)
  CreateMoonCodeSchedule
  SetMoonCodeScheduleEnabled(String, Bool)
  SavedMoonCodeSchedule(String, Bool, Result[MoonCodeScheduleState, String])
  OpenGitHubInlineReview(Int32)
  CheckoutGitHubPull(Int32)
  CheckedOutGitHubPull(
    String,
    Int32,
    String,
    Result[GitHubCheckoutProjection, String],
  )
  OpenCheckedOutGitHubPull
  OpenGitHubSavedInlineDraft(GitHubInlineDraftProjection)
  LoadedGitHubInlineReview(
    String,
    Int32,
    String,
    Result[GitHubInlineReviewProjection, String],
  )
  CloseGitHubInlineReview
  SetGitHubInlineQuery(String)
  SelectGitHubInlineFile(String)
  SelectGitHubInlineHunk(Int32)
  SelectGitHubInlineLine(String, String, Int32)
  SetGitHubInlineDraft(String)
  DiscardGitHubInlineDraft
  SaveGitHubInlineDraft
  SavedGitHubInlineDraft(String, Int32, String, Bool, Result[Unit, String])
  PublishGitHubInlineComment
  PublishedGitHubInlineComment(
    String,
    Int32,
    String,
    String,
    Result[String, String],
  )
  CopyMoonCodeText(String, String)
  ClearMoonCodeCopy(String)
  RetryMoonCodeTurn(String, String)
  CancelMoonCodeWork(String, String)
  DecideMoonCodeTool(@mooncode_core.MoonCodeApproval, MoonCodeApprovalIntent)
  ToggleMoonCodeSandboxFile(@mooncode_core.MoonCodeSandboxReceipt, String)
  PromoteMoonCodeSandboxReceipt(@mooncode_core.MoonCodeSandboxReceipt)
  RecoverMoonCodeSandboxReceipt(@mooncode_core.MoonCodeSandboxReceipt)
  CompletedMoonCodeSandboxPromotion(
    String,
    Int32,
    Result[@mooncode_core.MoonCodeSandboxPromotionResult, String],
  )
  ManageMoonClaw(String)
  RetryMoonClawStartupProbe
  LoadEarlierMoonCodeMessages(String)
  StartMoonClawAuth(String)
  CheckMoonClawSetup
  SetMoonClawOpenRouterKey(String)
  SaveMoonClawOpenRouterKey
  RefreshMoonCodeMetadata(Int32)
  ResumeMoonCodeWatch(Int32, String)
  SelectWorkspace(String)
  OpenMoonBook(String, MoonBookAction)
  OpenWorkFile(String)
  ReturnToWork
  SelectPath(String)
  OpenDirectory(String)
  NavigateDeskBack
  NavigateDeskForward
  SetDeskLocationInput(String)
  OpenDeskLocation
  OpenQuickPath(String)
  OpenDeskQuickPath(String, String)
  SelectSearchHit(String, String)
  ConfirmDiscardMarkdownNavigation
  CancelDiscardMarkdownNavigation
  SetNewBookName(String)
  SetNewBookId(String)
  CreateBlankMoonBook
  SetImportBookPath(String)
  ImportMoonBook
  PickImportMoonBookFolder
  PickImportMoonBookArchive
  ToggleCommand
  SetCommandQuery(String)
  SetRequestPrompt(String)
  RemoveRequestMaterial(String)
  RemoveWikiChatFile(String)
  SubmitRequest
  SubmitWikiChat
  PollWikiChatStream(String)
  SetGoalTitle(String)
  SetGoalCadenceTicks(String)
  SetGoalReviewPolicy(String)
  SetGoalSourcePolicy(String)
  CreateStandingGoal
  SetBookPatternBookId(String)
  SetBookPatternTopic(String)
  SetBookPatternPurpose(String)
  SetBookPatternWebsites(String)
  SetBookPatternCadenceMinutes(String)
  SetBookPatternSourcePolicy(String)
  SetBookPatternNotifyRule(String)
  SetBookPatternSkillPack(String)
  SetBookPatternAnalysisMethod(String)
  SelectBookBaseType(String)
  SelectBookPattern(String)
  CreateBookFromPattern
  ExportAppToolPortable
  ExportAllAppToolPortable
  ControlDaemonTick
  FetchDaemonLifecycle
  StartDaemon
  StopDaemon
  RestartDaemon
  EnableDaemonSupervision
  DisableDaemonSupervision
  InstallLaunchAgent
  UninstallLaunchAgent
  RevealSelection
  SetInboxTitle(String)
  SetInboxContent(String)
  SetImportUrl(String)
  SetImportNote(String)
  ImportUrlToInbox
  ImportLocalFiles
  LoadSelectionIntoInbox
  SaveInboxNote
  StartMarkdownEdit
  SetMarkdownEditorContent(String)
  CancelMarkdownEdit
  SaveMarkdownEdit
  StageSelectedLink
  SetSearchQuery(String)
  SetMoonBookQuery(String)
  ToggleAllBooks
  SetPackInspection(PackInspection?)
  SearchNow
  SetDeskSort(DeskSortKey)
  SetDeskFilterQuery(String)
  SetDeskDensity(DeskDensity)
  ToggleDeskShowHidden
  DeskKeyDown(String, Bool, Bool)
  DeskMouseDown(String, Bool, Bool)
  ClearDeskSelection
  SetDeskNewItemName(String)
  CreateDeskFolder
  CreateDeskMarkdown
  ImportLocalFilesToDesk
  ImportLocalFolderToDesk
  StartDeskRename
  CancelDeskRename
  SetDeskRenameName(String)
  RenameDeskSelection
  SetDeskMoveTargetDirectory(String)
  MoveDeskSelection
  CopyDeskSelection
  CutDeskSelection
  PasteDeskClipboard
  CopyDeskPath
  DuplicateDeskSelection
  TrashDeskSelection
  RestoreLastTrashedDeskEntry
  RestoreDeskTrashEntry(String)
  ToggleFavorite(String)
  SetViewTitle(String)
  RefreshSavedViews
  SaveCurrentView
  SetReviewDecisionNote(String)
  DecideReviewItem(ReviewItem, String)
  NotifyDaily
  RefreshAll
  ReloadBrowserPreview
  SetBrowserPreviewViewport(String)
  CaptureBrowserPreviewEvidence
  FixBrowserPreviewInMoonCode
  RequestBrowserHostControl(String)
}
