///|
/// ui/rabbita-desk/workspace-features-runtime.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_root_selector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_recipe_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_book_panels : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_preference_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_learning_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_book_work_origins : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_seen_task_outputs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_result_inbox_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_result_inbox_promise : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_schedule_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_schedule_promise : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_workspace_room_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_workspace_room_promise : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_book_calendar_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_book_calendar_promise : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_local_tool_view : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_version_target : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_version_focus : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_versions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_versions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_local_tool : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_local_tool_position : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_restore_local_tool_position : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_document_table_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_document_table_promise : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_server_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_learning_request_generation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_captured_learning : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_thread_persistence_fingerprint : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_draft_task_id : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending_task_scroll : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending_task_transition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last_history_persistence_fingerprint : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_restored_document_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_server_threads_by_workspace : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_server_thread_loads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending_conversation_writes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_writing_conversations : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_conversation_conflicts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending_conversation_write_timer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_chat_enhancement_signatures : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_living_artifact_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_living_artifact_runtime_promise : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dispose_living_artifact_bridge : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_feature_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_storage_keys : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_check_packs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__review_package_max_conversation_entries : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__review_package_entry_max_chars : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_is_living_artifact_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ensure_living_artifact_runtime : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_read_stored : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_write_stored : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_viewer_id : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bounded_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_learning_proposal_transition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_learning_proposal_counts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_learning_book_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_learning_request_matches : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current_captured_work : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_same_captured_binding : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_captured_learning_is_current : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_captured_learning_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_captured_learning : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_captured_learning_proposals : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_captured_learning_proposal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_emit_captured_learning : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_recipe_missing_fields : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source_subscription_transition : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source_subscription_counts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_should_restore_document_thread : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_room_projection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_package_from_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_html_escape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_package_html : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_download_review_package : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_conversation_persistence_fingerprint : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_chat_projection_fingerprint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_has_non_whitespace_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_chat_projection_ready : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_chat_entry_from_node : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_project_chat_from_dom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_typed_source_entries : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_typed_location_label : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_document_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current_threads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_normalize_document_paths : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_artifact_paths_from_chat : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_thread_matches_document : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_normalize_server_thread : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_server_threads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_queue_server_conversation_write : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_flush_conversation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_server_conversation_record : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enabled_pack_ids : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_queued_followup_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_queued_followups : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scheduled_work : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_schedule_generation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_schedule_scope : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scheduled_receipts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_document_automation_results : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_queued_followups : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_schedule_server_followup_save : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_merge_followup_queues : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_flush_server_followup_save : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_agent_preferences : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_agent_preference : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_learning_proposals : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_learning_proposal : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_task_recipes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start_task_recipe : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_source_subscriptions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_source_subscription : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_setup_source_subscription : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_living_artifacts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_living_artifact : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_document_review_threads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_document_review_thread : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mark_document_reviews_read : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_queue_followup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_task_is_busy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_should_auto_send_followup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_maybe_send_next_followup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_persist_enabled_pack_ids : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_persist_current_thread : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_update_thread : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_maybe_restore_current_thread : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_restore_task : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_forward : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_import_captured_files : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pin : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_emit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_utility_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_heading : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_purpose_title : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_mode_label : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_empty : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_file_results : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_work_results : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_search : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_synthesis : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source_entries : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_markers : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_jump_to_marker : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_snapshot_fingerprint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_persist_office_history : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current_history : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_category : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_history_changes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_review_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_current_work : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_visit_scope : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_visits : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_remember_visit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current_work_rows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_threads_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_sources_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_history_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_packs_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_inbox_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_preferences_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_learning_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_captured_learning : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_task_recipes_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_living_artifacts_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_toolbox : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_results_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_task_result : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_task_schedules_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_task_schedule_summary : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_room_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_book_calendar_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_office_review_value : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_office_review_changes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_office_reviews : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_automation_cards : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_queued_followups : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_try_select_typed_location : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_typed_chat_fragments : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_document_map : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enhance_chat_messages : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selection_anchor_from_target : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_capture_document_selection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_selection_toolbar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_task_outputs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_work_package_from_state : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_observer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install : Ref[@bridge.V] = Ref(@bridge.missing)
  wire_open_versions(
    bindings, v_open_versions, v_feature_state, v_version_target, v_version_focus,
    v_local_tool_view, v_emit,
  )
  wire_render_versions(
    bindings, v_render_versions, v_version_target, v_render_local_tool, v_element,
    v_current_threads, v_forward, v_feature_state,
  )
  wire_render_local_tool(bindings, v_render_local_tool, v_local_tool_view)
  wire_local_tool_position(bindings, v_local_tool_position, v_local_tool_view)
  wire_restore_local_tool_position(
    v_restore_local_tool_position, v_local_tool_view,
  )
  wire_is_living_artifact_path(bindings, v_is_living_artifact_path)
  wire_ensure_living_artifact_runtime(
    bindings, v_ensure_living_artifact_runtime, v_living_artifact_runtime_promise,
    v_living_artifact_runtime, v_dispose_living_artifact_bridge, v_server_state,
    v_feature_state, v_render,
  )
  wire_read_stored(bindings, v_read_stored)
  wire_write_stored(bindings, v_write_stored)
  wire_review_viewer_id(
    bindings, v_review_viewer_id, v_read_stored, v_storage_keys, v_write_stored,
  )
  wire_bounded_text(bindings, v_bounded_text)
  wire_learning_proposal_transition(bindings, v_learning_proposal_transition)
  wire_learning_proposal_counts(bindings, v_learning_proposal_counts)
  wire_learning_book_state(v_learning_book_state)
  wire_learning_request_matches(bindings, v_learning_request_matches)
  wire_current_captured_work(bindings, v_current_captured_work, v_root_selector)
  wire_same_captured_binding(bindings, v_same_captured_binding)
  wire_captured_learning_is_current(
    v_captured_learning_is_current, v_captured_learning, v_same_captured_binding,
    v_current_captured_work,
  )
  wire_captured_learning_source(bindings, v_captured_learning_source)
  wire_open_captured_learning(
    bindings, v_open_captured_learning, v_current_captured_work, v_same_captured_binding,
    v_captured_learning_source, v_captured_learning_is_current, v_captured_learning,
    v_feature_state, v_load_captured_learning_proposals, v_render,
  )
  wire_load_captured_learning_proposals(
    bindings, v_load_captured_learning_proposals, v_captured_learning_is_current,
    v_render,
  )
  wire_save_captured_learning_proposal(
    bindings, v_save_captured_learning_proposal, v_captured_learning_is_current,
    v_learning_proposal_transition, v_learning_book_state, v_render,
  )
  wire_emit_captured_learning(
    v_emit_captured_learning, v_captured_learning, v_captured_learning_is_current,
    v_load_captured_learning_proposals, v_save_captured_learning_proposal, v_render,
  )
  wire_task_recipe_missing_fields(bindings, v_task_recipe_missing_fields)
  wire_source_subscription_transition(
    bindings, v_source_subscription_transition,
  )
  wire_source_subscription_counts(bindings, v_source_subscription_counts)
  wire_should_restore_document_thread(
    bindings, v_should_restore_document_thread,
  )
  wire_review_room_projection(bindings, v_review_room_projection)
  wire_review_package_from_state(
    bindings, v_review_package_from_state, v_review_room_projection, v__review_package_max_conversation_entries,
    v__review_package_entry_max_chars, v_bounded_text,
  )
  wire_html_escape(bindings, v_html_escape)
  wire_review_package_html(bindings, v_review_package_html, v_html_escape)
  wire_download_review_package(
    bindings, v_download_review_package, v_review_package_from_state, v_server_state,
    v_feature_state, v_source_entries, v_review_package_html,
  )
  wire_conversation_persistence_fingerprint(
    bindings, v_conversation_persistence_fingerprint,
  )
  wire_chat_projection_fingerprint(bindings, v_chat_projection_fingerprint)
  wire_has_non_whitespace_text(v_has_non_whitespace_text)
  wire_chat_projection_ready(v_chat_projection_ready)
  wire_chat_entry_from_node(
    bindings, v_chat_entry_from_node, v_has_non_whitespace_text,
  )
  wire_project_chat_from_dom(
    bindings, v_project_chat_from_dom, v_chat_projection_fingerprint, v_chat_entry_from_node,
  )
  wire_typed_source_entries(bindings, v_typed_source_entries)
  wire_typed_location_label(bindings, v_typed_location_label)
  wire_document_key(v_document_key, v_server_state)
  wire_current_threads(
    bindings, v_current_threads, v_server_state, v_read_stored, v_storage_keys, v_server_threads_by_workspace,
  )
  wire_normalize_document_paths(bindings, v_normalize_document_paths)
  wire_artifact_paths_from_chat(bindings, v_artifact_paths_from_chat)
  wire_thread_matches_document(bindings, v_thread_matches_document)
  wire_normalize_server_thread(
    bindings, v_normalize_server_thread, v_normalize_document_paths,
  )
  wire_load_server_threads(
    bindings, v_load_server_threads, v_server_state, v_server_thread_loads, v_normalize_server_thread,
    v_server_threads_by_workspace, v_restored_document_keys, v_document_key, v_render,
  )
  wire_queue_server_conversation_write(
    bindings, v_queue_server_conversation_write, v_conversation_conflicts, v_pending_conversation_writes,
    v_pending_conversation_write_timer, v_flush_conversation,
  )
  wire_flush_conversation(
    bindings, v_flush_conversation, v_pending_conversation_writes, v_writing_conversations,
    v_read_stored, v_storage_keys, v_server_threads_by_workspace, v_normalize_server_thread,
    v_write_stored, v_conversation_conflicts, v_server_state, v_render,
  )
  wire_server_conversation_record(
    bindings, v_server_conversation_record, v_normalize_document_paths, v_artifact_paths_from_chat,
    v_server_state,
  )
  wire_enabled_pack_ids(
    bindings, v_enabled_pack_ids, v_read_stored, v_storage_keys, v_server_state,
  )
  wire_queued_followup_key(v_queued_followup_key, v_server_state)
  wire_load_queued_followups(
    bindings, v_load_queued_followups, v_read_stored, v_storage_keys, v_feature_state,
    v_queued_followup_key, v_server_state, v_write_stored, v_schedule_server_followup_save,
    v_render,
  )
  wire_schedule_scope(bindings, v_schedule_scope, v_server_state)
  wire_scheduled_receipts(
    bindings, v_scheduled_receipts, v_scheduled_work, v_schedule_scope, v_task_schedule_runtime,
    v_server_state,
  )
  wire_load_document_automation_results(
    bindings, v_load_document_automation_results, v_server_state, v_schedule_scope,
    v_schedule_generation, v_feature_state, v_draft_task_id, v_scheduled_work, v_task_schedule_runtime,
    v_root_selector, v_scheduled_receipts, v_forward, v_current_threads, v_render,
  )
  wire_save_queued_followups(
    v_save_queued_followups, v_read_stored, v_storage_keys, v_queued_followup_key,
    v_feature_state, v_write_stored, v_schedule_server_followup_save,
  )
  wire_schedule_server_followup_save(
    bindings, v_schedule_server_followup_save, v_server_state, v_feature_state, v_flush_server_followup_save,
  )
  wire_merge_followup_queues(bindings, v_merge_followup_queues)
  wire_flush_server_followup_save(
    bindings, v_flush_server_followup_save, v_feature_state, v_server_state, v_merge_followup_queues,
    v_render,
  )
  wire_load_agent_preferences(
    bindings, v_load_agent_preferences, v_server_state, v_feature_state, v_schedule_scope,
    v_preference_drafts, v_render,
  )
  wire_save_agent_preference(
    bindings, v_save_agent_preference, v_server_state, v_feature_state, v_render,
    v_preference_drafts,
  )
  wire_load_learning_proposals(
    bindings, v_load_learning_proposals, v_server_state, v_learning_request_generation,
    v_feature_state, v_learning_drafts, v_learning_request_matches, v_render,
  )
  wire_save_learning_proposal(
    bindings, v_save_learning_proposal, v_server_state, v_learning_request_generation,
    v_feature_state, v_learning_request_matches, v_learning_proposal_transition,
    v_learning_drafts, v_learning_book_state, v_render,
  )
  wire_load_task_recipes(
    bindings, v_load_task_recipes, v_feature_state, v_render,
  )
  wire_start_task_recipe(
    bindings, v_start_task_recipe, v_server_state, v_feature_state, v_task_recipe_missing_fields,
    v_render, v_persist_current_thread, v_forward,
  )
  wire_load_source_subscriptions(
    bindings, v_load_source_subscriptions, v_server_state, v_feature_state, v_render,
  )
  wire_save_source_subscription(
    bindings, v_save_source_subscription, v_feature_state, v_server_state, v_source_subscription_transition,
    v_render, v_setup_source_subscription,
  )
  wire_setup_source_subscription(
    bindings, v_setup_source_subscription, v_feature_state, v_server_state, v_source_subscription_transition,
    v_render,
  )
  wire_load_living_artifacts(
    bindings, v_load_living_artifacts, v_server_state, v_feature_state, v_ensure_living_artifact_runtime,
    v_render,
  )
  wire_create_living_artifact(
    bindings, v_create_living_artifact, v_feature_state, v_server_state, v_living_artifact_runtime,
    v_forward, v_render,
  )
  wire_load_document_review_threads(
    bindings, v_load_document_review_threads, v_server_state, v_feature_state, v_review_viewer_id,
    v_render,
  )
  wire_save_document_review_thread(
    bindings, v_save_document_review_thread, v_document_key, v_feature_state, v_server_state,
    v_review_viewer_id, v_read_stored, v_load_document_review_threads, v_render,
  )
  wire_mark_document_reviews_read(
    v_mark_document_reviews_read, v_server_state, v_save_document_review_thread,
    v_review_viewer_id,
  )
  wire_queue_followup(
    bindings, v_queue_followup, v_feature_state, v_save_queued_followups, v_forward,
    v_render,
  )
  wire_task_is_busy(bindings, v_task_is_busy, v_server_state)
  wire_should_auto_send_followup(v_should_auto_send_followup)
  wire_maybe_send_next_followup(
    bindings, v_maybe_send_next_followup, v_task_is_busy, v_feature_state, v_save_queued_followups,
    v_forward,
  )
  wire_persist_enabled_pack_ids(
    bindings, v_persist_enabled_pack_ids, v_read_stored, v_storage_keys, v_server_state,
    v_write_stored,
  )
  wire_persist_current_thread(
    bindings, v_persist_current_thread, v_pending_task_transition, v_server_state,
    v_draft_task_id, v_conversation_conflicts, v_current_threads, v_feature_state,
    v_conversation_persistence_fingerprint, v_last_thread_persistence_fingerprint,
    v_read_stored, v_storage_keys, v_bounded_text, v_normalize_document_paths, v_artifact_paths_from_chat,
    v_write_stored, v_server_threads_by_workspace, v_server_conversation_record,
    v_queue_server_conversation_write,
  )
  wire_update_thread(
    bindings, v_update_thread, v_read_stored, v_storage_keys, v_server_state, v_write_stored,
    v_current_threads, v_server_threads_by_workspace, v_queue_server_conversation_write,
    v_server_conversation_record,
  )
  wire_maybe_restore_current_thread(
    bindings, v_maybe_restore_current_thread, v_server_state, v_document_key, v_should_restore_document_thread,
    v_restored_document_keys, v_current_threads, v_thread_matches_document, v_restore_task,
  )
  wire_restore_task(
    bindings, v_restore_task, v_conversation_conflicts, v_server_state, v_pending_task_transition,
    v_feature_state, v_pending_task_scroll, v_forward,
  )
  wire_forward(bindings, v_forward, v_pending_task_transition)
  wire_import_captured_files(
    bindings, v_import_captured_files, v_server_state, v_forward,
  )
  wire_pin(v_pin, v_feature_state, v_render)
  wire_emit(
    bindings, v_emit, v_emit_captured_learning, v_feature_state, v_local_tool_view,
    v_version_target, v_version_focus, v_render, v_load_agent_preferences, v_load_learning_proposals,
    v_load_task_recipes, v_load_source_subscriptions, v_load_living_artifacts, v_load_document_review_threads,
    v_persist_current_thread, v_draft_task_id, v_restored_document_keys, v_document_key,
    v_forward, v_current_threads, v_restore_task, v_update_thread, v_bounded_text,
    v_save_queued_followups, v_save_agent_preference, v_preference_drafts, v_server_state,
    v_learning_drafts, v_save_learning_proposal, v_setup_source_subscription, v_create_living_artifact,
    v_save_document_review_thread, v_download_review_package, v_mark_document_reviews_read,
    v_try_select_typed_location, v_read_stored, v_storage_keys, v_write_stored, v_jump_to_marker,
    v_enabled_pack_ids, v_persist_enabled_pack_ids, v_check_packs, v_pin,
  )
  wire_element(bindings, v_element)
  wire_button(bindings, v_button, v_element, v_emit)
  wire_utility_button(bindings, v_utility_button, v_button)
  wire_heading(v_heading, v_element)
  wire_purpose_title(v_purpose_title)
  wire_mode_label(v_mode_label)
  wire_render_empty(bindings, v_render_empty, v_element, v_button)
  wire_render_file_results(
    bindings, v_render_file_results, v_render_empty, v_element, v_button,
  )
  wire_render_work_results(
    bindings, v_render_work_results, v_current_threads, v_element, v_button,
  )
  wire_render_search(
    bindings, v_render_search, v_element, v_emit, v_purpose_title, v_utility_button,
    v_button, v_mode_label, v_render_work_results, v_render_file_results,
  )
  wire_render_synthesis(
    v_render_synthesis, v_element, v_heading, v_button, v_emit,
  )
  wire_source_entries(
    bindings, v_source_entries, v_server_state, v_typed_source_entries, v_feature_state,
    v_bounded_text,
  )
  wire_review_markers(
    bindings, v_review_markers, v_server_state, v_read_stored, v_storage_keys, v_office_review_changes,
    v_source_entries,
  )
  wire_jump_to_marker(bindings, v_jump_to_marker)
  wire_snapshot_fingerprint(bindings, v_snapshot_fingerprint)
  wire_persist_office_history(
    bindings, v_persist_office_history, v_server_state, v_last_history_persistence_fingerprint,
    v_read_stored, v_storage_keys, v_document_key, v_bounded_text, v_snapshot_fingerprint,
    v_write_stored,
  )
  wire_current_history(
    bindings, v_current_history, v_read_stored, v_storage_keys, v_document_key,
  )
  wire_change_category(v_change_category)
  wire_history_changes(bindings, v_history_changes, v_change_category)
  wire_render_review_tab(
    bindings, v_render_review_tab, v_element, v_load_document_review_threads, v_review_markers,
    v_feature_state, v_utility_button, v_review_room_projection, v_document_key,
    v_save_document_review_thread, v_button,
  )
  wire_open_current_work(
    v_open_current_work, v_feature_state, v_emit, v_forward, v_open_versions, v_open_task_result,
    v_render,
  )
  wire_remember_visit(
    bindings, v_remember_visit, v_visit_scope, v_read_stored, v_visits, v_write_stored,
  )
  wire_current_work_rows(
    bindings, v_current_work_rows, v_server_state, v_visits, v_current_threads, v_scheduled_receipts,
    v_scheduled_work, v_schedule_scope,
  )
  wire_render_threads_tab(
    bindings, v_render_threads_tab, v_element, v_button, v_current_threads, v_current_work_rows,
    v_open_current_work, v_emit, v_feature_state,
  )
  wire_render_sources_tab(
    bindings, v_render_sources_tab, v_element, v_load_source_subscriptions, v_utility_button,
    v_feature_state, v_button, v_save_source_subscription, v_source_subscription_counts,
    v_source_entries,
  )
  wire_render_history_tab(
    bindings, v_render_history_tab, v_element, v_current_history, v_emit, v_feature_state,
    v_button, v_history_changes, v_bounded_text,
  )
  wire_render_packs_tab(
    bindings, v_render_packs_tab, v_element, v_enabled_pack_ids, v_check_packs, v_utility_button,
    v_server_state,
  )
  wire_render_inbox_tab(
    bindings, v_render_inbox_tab, v_element, v_utility_button, v_button,
  )
  wire_render_preferences_tab(
    bindings, v_render_preferences_tab, v_load_agent_preferences, v_element, v_utility_button,
    v_feature_state, v_button, v_server_state, v_preference_drafts, v_save_agent_preference,
    v_open_versions,
  )
  wire_render_learning_tab(
    bindings, v_render_learning_tab, v_load_captured_learning_proposals, v_load_learning_proposals,
    v_feature_state, v_button, v_element, v_captured_learning_is_current, v_learning_drafts,
    v_server_state, v_save_captured_learning_proposal, v_save_learning_proposal,
    v_learning_proposal_counts, v_learning_book_state,
  )
  wire_render_captured_learning(
    v_render_captured_learning, v_emit, v_element, v_heading, v_button, v_render_learning_tab,
  )
  wire_render_task_recipes_tab(
    bindings, v_render_task_recipes_tab, v_load_task_recipes, v_element, v_feature_state,
    v_server_state, v_task_drafts, v_persist_current_thread, v_draft_task_id, v_forward,
    v_render, v_button, v_recipe_drafts, v_start_task_recipe,
  )
  wire_render_living_artifacts_tab(
    bindings, v_render_living_artifacts_tab, v_element, v_load_living_artifacts,
    v_button, v_feature_state, v_create_living_artifact,
  )
  wire_render_toolbox(
    bindings, v_render_toolbox, v_feature_state, v_element, v_emit, v_server_state,
    v_version_target, v_utility_button, v_button, v_render_review_tab, v_render_results_tab,
    v_render_task_schedules_tab, v_render_room_tab, v_render_book_calendar_tab, v_render_task_recipes_tab,
    v_render_living_artifacts_tab, v_render_threads_tab, v_render_sources_tab, v_render_versions,
    v_render_history_tab, v_render_packs_tab, v_render_learning_tab, v_render_preferences_tab,
    v_render_inbox_tab, v_render_local_tool, v_render, v_forward,
  )
  wire_render_results_tab(
    bindings, v_render_results_tab, v_feature_state, v_element, v_task_schedule_runtime,
    v_render, v_load_document_automation_results, v_current_threads, v_open_current_work,
    v_open_task_result, v_open_versions, v_server_state, v_scheduled_receipts, v_scheduled_work,
    v_result_inbox_runtime, v_result_inbox_promise, v_schedule_scope, v_emit, v_forward,
    v_restore_task,
  )
  wire_open_task_result(
    bindings, v_open_task_result, v_current_threads, v_feature_state, v_restore_task,
    v_forward, v_render,
  )
  wire_render_task_schedules_tab(
    bindings, v_render_task_schedules_tab, v_feature_state, v_render_results_tab,
    v_task_schedule_runtime, v_task_schedule_promise, v_render, v_element, v_draft_task_id,
    v_load_document_automation_results, v_forward, v_current_threads,
  )
  wire_render_task_schedule_summary(
    bindings, v_render_task_schedule_summary, v_task_schedule_runtime, v_server_state,
    v_draft_task_id,
  )
  wire_render_room_tab(
    bindings, v_render_room_tab, v_workspace_room_runtime, v_workspace_room_promise,
    v_render, v_element, v_render_local_tool, v_forward,
  )
  wire_render_book_calendar_tab(
    bindings, v_render_book_calendar_tab, v_book_calendar_runtime, v_book_calendar_promise,
    v_render, v_element, v_render_local_tool, v_forward,
  )
  wire_office_review_value(bindings, v_office_review_value)
  wire_office_review_changes(v_office_review_changes)
  wire_render_office_reviews(
    bindings, v_render_office_reviews, v_office_review_changes, v_element, v_office_review_value,
    v_button,
  )
  wire_render_automation_cards(
    bindings, v_render_automation_cards, v_element, v_button,
  )
  wire_render_queued_followups(
    bindings, v_render_queued_followups, v_feature_state, v_element, v_emit, v_button,
  )
  wire_try_select_typed_location(
    bindings, v_try_select_typed_location, v_server_state, v_feature_state,
  )
  wire_render_typed_chat_fragments(
    bindings, v_render_typed_chat_fragments, v_feature_state, v_try_select_typed_location,
    v_element, v_typed_location_label, v_button, v_server_state, v_current_threads,
    v_scheduled_receipts, v_scheduled_work, v_open_current_work, v_emit,
  )
  wire_render_document_map(
    bindings, v_render_document_map, v_review_markers, v_element, v_button,
  )
  wire_enhance_chat_messages(
    bindings, v_enhance_chat_messages, v_chat_enhancement_signatures, v_element,
    v_button, v_utility_button, v_source_entries,
  )
  wire_selection_anchor_from_target(
    bindings, v_selection_anchor_from_target, v_bounded_text, v_server_state,
  )
  wire_capture_document_selection(
    bindings, v_capture_document_selection, v_selection_anchor_from_target, v_feature_state,
    v_render,
  )
  wire_render_selection_toolbar(
    bindings, v_render_selection_toolbar, v_feature_state, v_element, v_button,
  )
  wire_render(
    bindings, v_render, v_root_selector, v_server_state, v_version_target, v_version_focus,
    v_local_tool_view, v_feature_state, v_chat_projection_ready, v_project_chat_from_dom,
    v_chat_projection_fingerprint, v_book_work_origins, v_read_stored, v_draft_task_id,
    v_pending_task_transition, v_book_panels, v_last_thread_persistence_fingerprint,
    v_pending_task_scroll, v_document_table_runtime, v_document_table_promise, v_captured_learning,
    v_captured_learning_is_current, v_load_queued_followups, v_schedule_scope, v_load_document_automation_results,
    v_load_server_threads, v_maybe_restore_current_thread, v_persist_current_thread,
    v_write_stored, v_persist_office_history, v_remember_visit, v_current_work_rows,
    v_open_current_work, v_is_living_artifact_path, v_ensure_living_artifact_runtime,
    v_local_tool_position, v_conversation_conflicts, v_element, v_restore_task, v_render_search,
    v_render_synthesis, v_render_captured_learning, v_render_toolbox, v_restore_local_tool_position,
    v_render_selection_toolbar, v_render_office_reviews, v_render_automation_cards,
    v_render_queued_followups, v_render_typed_chat_fragments, v_task_is_busy, v_should_auto_send_followup,
    v_maybe_send_next_followup, v_render_document_map, v_enhance_chat_messages, v_render_task_outputs,
    v_render_task_schedule_summary,
  )
  wire_render_task_outputs(
    bindings, v_render_task_outputs, v_server_state, v_draft_task_id, v_seen_task_outputs,
    v_forward, v_element, v_open_task_result, v_feature_state, v_render, v_current_threads,
    v_emit, v_task_schedule_runtime, v_scheduled_work, v_read_stored,
  )
  wire_work_package_from_state(
    bindings, v_work_package_from_state, v_server_state, v_current_threads, v_feature_state,
    v_source_entries, v_current_history, v_enabled_pack_ids,
  )
  wire_install(
    bindings, v_install, v_server_state, v_draft_task_id, v_read_stored, v_storage_keys,
    v_write_stored, v_persist_current_thread, v_book_work_origins, v_current_threads,
    v_forward, v_restore_task, v_feature_state, v_load_document_review_threads, v_observer,
    v_task_is_busy, v_queue_followup, v_open_versions, v_capture_document_selection,
    v_captured_learning, v_emit, v_render, v_captured_learning_is_current,
  )
  let mut v_specialist_builder_promise : @bridge.V = @bridge.null_value
  v_root_selector.val = @bridge.value(
    "[data-testid=\"workspace-feature-overlays\"]",
  )
  v_task_drafts.val = @bridge.construct(@bridge.environment(bindings, "Map"), [])
  v_recipe_drafts.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  v_book_panels.val = @bridge.construct(@bridge.environment(bindings, "Map"), [])
  v_preference_drafts.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  v_learning_drafts.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  v_book_work_origins.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  v_seen_task_outputs.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  v_result_inbox_runtime.val = @bridge.null_value
  v_result_inbox_promise.val = @bridge.null_value
  v_task_schedule_runtime.val = @bridge.null_value
  v_task_schedule_promise.val = @bridge.null_value
  v_workspace_room_runtime.val = @bridge.null_value
  v_workspace_room_promise.val = @bridge.null_value
  v_book_calendar_runtime.val = @bridge.null_value
  v_book_calendar_promise.val = @bridge.null_value
  v_local_tool_view.val = @bridge.null_value
  v_version_target.val = @bridge.null_value
  v_version_focus.val = @bridge.null_value
  v_document_table_runtime.val = @bridge.null_value
  v_document_table_promise.val = @bridge.null_value
  v_server_state.val = @bridge.object([])
  v_learning_request_generation.val = @bridge.value(0)
  v_captured_learning.val = @bridge.null_value
  v_last_thread_persistence_fingerprint.val = @bridge.value("")
  v_draft_task_id.val = @bridge.value("")
  v_pending_task_scroll.val = @bridge.null_value
  v_pending_task_transition.val = @bridge.null_value
  v_last_history_persistence_fingerprint.val = @bridge.value("")
  v_restored_document_keys.val = @bridge.construct(
    @bridge.environment(bindings, "Set"),
    [],
  )
  v_server_threads_by_workspace.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  v_server_thread_loads.val = @bridge.construct(
    @bridge.environment(bindings, "Set"),
    [],
  )
  v_pending_conversation_writes.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  v_writing_conversations.val = @bridge.construct(
    @bridge.environment(bindings, "Set"),
    [],
  )
  v_conversation_conflicts.val = @bridge.construct(
    @bridge.environment(bindings, "Map"),
    [],
  )
  v_pending_conversation_write_timer.val = @bridge.value(0)
  v_chat_enhancement_signatures.val = @bridge.construct(
    @bridge.environment(bindings, "WeakMap"),
    [],
  )
  v_living_artifact_runtime.val = @bridge.null_value
  v_living_artifact_runtime_promise.val = @bridge.null_value
  v_dispose_living_artifact_bridge.val = @bridge.null_value
  v_feature_state.val = @bridge.object([
    ("search_open", @bridge.value(false)),
    ("purpose", @bridge.value("open")),
    ("mode", @bridge.value("files")),
    ("query", @bridge.value("")),
    ("synthesis_open", @bridge.value(false)),
    (
      "synthesis_title",
      @bridge.invoke(@bridge.get(bindings, "uiText"), [
        @bridge.value("New synthesis"),
      ]),
    ),
    ("synthesis_status", @bridge.value("")),
    ("synthesis", @bridge.list([])),
    ("export_status", @bridge.value("")),
    ("toolbox_open", @bridge.value(false)),
    ("toolbox_tab", @bridge.value("review")),
    ("active_anchor", @bridge.null_value),
    ("selection_toolbar", @bridge.null_value),
    ("thread_status", @bridge.value("")),
    ("queued_followups", @bridge.list([])),
    ("followup_identity", @bridge.value("")),
    ("followup_loaded_for", @bridge.value("")),
    ("followup_revision", @bridge.value(0)),
    ("followup_save_timer", @bridge.value(0)),
    ("followup_save_inflight", @bridge.value(false)),
    ("followup_save_dirty", @bridge.value(false)),
    ("last_task_busy", @bridge.null_value),
    ("suppress_followup_auto_once", @bridge.value(false)),
    ("background_results_identity", @bridge.value("")),
    ("background_results_timer", @bridge.value(0)),
    (
      "background_result_ids",
      @bridge.construct(@bridge.environment(bindings, "Set"), []),
    ),
    ("preferences", @bridge.list([])),
    ("preferences_loaded_for", @bridge.value("")),
    ("preferences_status", @bridge.value("")),
    ("preference_draft", @bridge.null_value),
    ("learning_proposals", @bridge.list([])),
    ("learning_loaded_for", @bridge.value("")),
    ("learning_status", @bridge.value("")),
    ("learning_draft", @bridge.null_value),
    ("task_recipes", @bridge.list([])),
    ("task_recipes_loaded", @bridge.value(false)),
    ("task_recipe_selected", @bridge.value("")),
    ("task_recipe_status", @bridge.value("")),
    ("source_subscriptions", @bridge.list([])),
    ("source_subscriptions_loaded_for", @bridge.value("")),
    ("source_subscription_status", @bridge.value("")),
    ("source_subscription_draft", @bridge.null_value),
    ("living_artifacts", @bridge.list([])),
    ("living_artifacts_loaded_for", @bridge.value("")),
    ("living_artifact_status", @bridge.value("")),
    ("living_artifact_draft", @bridge.null_value),
    ("review_threads", @bridge.list([])),
    (
      "review_counts",
      @bridge.object([
        ("open", @bridge.value(0)),
        ("unread", @bridge.value(0)),
        ("required", @bridge.value(0)),
        ("pinned", @bridge.value(0)),
      ]),
    ),
    ("review_participants", @bridge.list([])),
    ("review_threads_loaded_for", @bridge.value("")),
    ("review_thread_status", @bridge.value("")),
    (
      "review_drafts",
      @bridge.construct(@bridge.environment(bindings, "Map"), []),
    ),
    ("review_filter", @bridge.value("all")),
    (
      "dismissed_fragments",
      @bridge.construct(@bridge.environment(bindings, "Set"), []),
    ),
    ("pending_source_location", @bridge.null_value),
    ("history_status", @bridge.value("")),
    ("compare_left", @bridge.value("")),
    ("compare_right", @bridge.value("")),
    ("compare_filter", @bridge.value("all")),
    (
      "reviewed_markers",
      @bridge.construct(@bridge.environment(bindings, "Set"), []),
    ),
  ])
  v_storage_keys.val = @bridge.object([
    ("threads", @bridge.value("moondesk.document-threads.v1")),
    ("history", @bridge.value("moondesk.document-history.v1")),
    ("packs", @bridge.value("moondesk.check-packs.v1")),
    ("reviewed", @bridge.value("moondesk.reviewed-markers.v1")),
    ("followups", @bridge.value("moondesk.queued-followups.v1")),
    ("reviewViewer", @bridge.value("moondesk.review-viewer.v1")),
  ])
  v_check_packs.val = @bridge.list([
    @bridge.object([
      ("id", @bridge.value("document-quality")),
      ("title", @bridge.value("Document quality")),
      (
        "description",
        @bridge.value(
          "Check clarity, contradictions, missing context, and unsupported claims.",
        ),
      ),
      (
        "reads",
        @bridge.value("The selected document and explicitly attached sources"),
      ),
      ("warns", @bridge.value("Only when a material issue needs your decision")),
      (
        "prompt",
        @bridge.value(
          "Check this document for clarity, contradictions, missing context, and unsupported claims. Suggest focused improvements and interrupt me only for material warnings.",
        ),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("spreadsheet-consistency")),
      ("title", @bridge.value("Spreadsheet consistency")),
      (
        "description",
        @bridge.value(
          "Check formulas, outliers, inconsistent labels, and incomplete ranges.",
        ),
      ),
      ("reads", @bridge.value("The selected spreadsheet and its formulas")),
      (
        "warns",
        @bridge.value(
          "Broken formulas, material outliers, or ambiguous assumptions",
        ),
      ),
      (
        "prompt",
        @bridge.value(
          "Check this spreadsheet for formula consistency, outliers, inconsistent labels, and incomplete ranges. Preserve valid formulas and report only actionable warnings.",
        ),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("citation-audit")),
      ("title", @bridge.value("Citation audit")),
      (
        "description",
        @bridge.value("Trace important claims to workspace or web evidence."),
      ),
      (
        "reads",
        @bridge.value(
          "The selected document, attached workspace sources, and approved web search",
        ),
      ),
      ("warns", @bridge.value("Important claims without adequate support")),
      (
        "prompt",
        @bridge.value(
          "Audit the important claims in this document. Trace each material claim to workspace or web evidence, distinguish fact from inference, and return a concise citation report.",
        ),
      ),
    ]),
    @bridge.object([
      ("id", @bridge.value("presentation-polish")),
      ("title", @bridge.value("Presentation polish")),
      (
        "description",
        @bridge.value(
          "Check narrative flow, slide density, repetition, and executive readability.",
        ),
      ),
      (
        "reads",
        @bridge.value("The selected presentation and its visible slide content"),
      ),
      (
        "warns",
        @bridge.value("Only structural problems that weaken the presentation"),
      ),
      (
        "prompt",
        @bridge.value(
          "Review this presentation for narrative flow, slide density, repetition, and executive readability. Propose a concise improvement plan and only surface material warnings.",
        ),
      ),
    ]),
  ])
  v__review_package_max_conversation_entries.val = @bridge.value(80)
  v__review_package_entry_max_chars.val = @bridge.value(48000)
  v_scheduled_work.val = @bridge.null_value
  v_schedule_generation.val = @bridge.value(0)
  v_visit_scope.val = @bridge.value("")
  v_visits.val = @bridge.list([])
  @bridge.put(
    @bridge.environment(bindings, "globalThis"),
    "__moondeskWorkspaceFeatureSignal",
    @bridge.value((v_action : @bridge.V, arg_1 : @bridge.V) => {
      let v_value : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(
                @bridge.kind(@bridge.environment(bindings, "document")),
              ),
              @bridge.value("undefined"),
            ),
          ),
        ) {
        @bridge.invoke(v_render.val, []) |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action, @bridge.value("open-specialist")),
          ),
        ) {
        ({
          v_specialist_builder_promise = @bridge.alternative(
            v_specialist_builder_promise,
            () => {
              @bridge.invoke(
                @bridge.get(bindings, "load:./specialist-builder.js"),
                [],
              )
            },
          )
          v_specialist_builder_promise
        })
        |> ignore
        @bridge.call(
          @bridge.call(v_specialist_builder_promise, "then", [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.call(v_module, "openSpecialistBuilder", [
                @bridge.object([
                  ("scope", @bridge.get(v_server_state.val, "library_scope")),
                ]),
              ])
            }),
          ]),
          "catch",
          [
            @bridge.value((v_error : @bridge.V) => {
              ({
                v_specialist_builder_promise = @bridge.null_value
                v_specialist_builder_promise
              })
              |> ignore
              @bridge.call(@bridge.environment(bindings, "console"), "error", [
                v_error,
              ])
              |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(v_action, @bridge.value("specialist-prepared")),
            ),
            () => {
              @bridge.value(
                @bridge.equal(v_action, @bridge.value("specialist-error")),
              )
            },
          ),
        ) {
        @bridge.method_if(v_specialist_builder_promise, "then", [
          @bridge.value((v_module : @bridge.V) => {
            @bridge.call(v_module, "receiveSpecialistSignal", [
              v_action, v_value,
            ])
          }),
        ])
        |> ignore
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(v_action, @bridge.value("teach-captured-work")),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_action,
                  @bridge.value("review-captured-learning"),
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(v_open_captured_learning.val, [v_action, v_value])
        |> ignore
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_action, @bridge.value("open-search"))),
        ) {
        @bridge.put(v_feature_state.val, "search_open", @bridge.value(true))
        |> ignore
        @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(false))
        |> ignore
        @bridge.put(
          v_feature_state.val,
          "purpose",
          @bridge.alternative(v_value, () => @bridge.value("open")),
        )
        |> ignore
        @bridge.put(
          v_feature_state.val,
          "mode",
          if @bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.value("document"),
                  @bridge.value("workflow"),
                  @bridge.value("attach"),
                ]),
                "includes",
                [v_value],
              ),
            ) {
            @bridge.value("files")
          } else {
            @bridge.get(v_feature_state.val, "mode")
          },
        )
        |> ignore
        @bridge.put(
          v_feature_state.val,
          "query",
          @bridge.alternative(@bridge.get(v_server_state.val, "query"), () => {
            @bridge.value("")
          }),
        )
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action, @bridge.value("open-synthesis")),
          ),
        ) {
        @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
        |> ignore
        @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(true))
        |> ignore
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_action, @bridge.value("open-toolbox"))),
        ) {
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_value, @bridge.value("versions"))),
          ) {
          return @bridge.invoke(v_open_versions.val, [])
        }
        @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
        |> ignore
        @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(false))
        |> ignore
        @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(true))
        |> ignore
        @bridge.invoke(v_emit.val, [
          @bridge.value("toolbox-tab"),
          @bridge.alternative(v_value, () => @bridge.value("review")),
        ])
        |> ignore
        return @bridge.missing
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_action, @bridge.value("open-recipe"))),
        ) {
        @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
        |> ignore
        @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(false))
        |> ignore
        @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(true))
        |> ignore
        @bridge.put(v_feature_state.val, "toolbox_tab", @bridge.value("tasks"))
        |> ignore
        @bridge.put(
          v_feature_state.val,
          "task_recipe_selected",
          @bridge.value(""),
        )
        |> ignore
        @bridge.put(
          v_feature_state.val,
          "task_recipe_status",
          @bridge.value(""),
        )
        |> ignore
        @bridge.invoke(v_load_task_recipes.val, []) |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action, @bridge.value("code-task-draft")),
          ),
        ) {
        @bridge.call(
          @bridge.environment(bindings, "globalThis"),
          "dispatchEvent",
          [
            @bridge.construct(@bridge.environment(bindings, "CustomEvent"), [
              @bridge.value("moondesk:task-draft"),
              @bridge.object([
                (
                  "detail",
                  @bridge.object([
                    ("prompt", v_value),
                    (
                      "workspaceId",
                      @bridge.get(v_server_state.val, "workspace_id"),
                    ),
                  ]),
                ),
              ]),
            ]),
          ],
        )
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action, @bridge.value("code-add-context")),
          ),
        ) {
        match
          @bridge.attempt(() => {
            @bridge.call(
              @bridge.environment(bindings, "globalThis"),
              "dispatchEvent",
              [
                @bridge.construct(
                  @bridge.environment(bindings, "CustomEvent"),
                  [
                    @bridge.value("moondesk:add-context"),
                    @bridge.object([
                      (
                        "detail",
                        @bridge.call(
                          @bridge.environment(bindings, "JSON"),
                          "parse",
                          [v_value],
                        ),
                      ),
                    ]),
                  ],
                ),
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action, @bridge.value("synthesis-error")),
          ),
        ) {
        @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(true))
        |> ignore
        @bridge.put(v_feature_state.val, "synthesis_status", v_value) |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action, @bridge.value("followup-submitted")),
          ),
        ) {
        @bridge.invoke(v_emit.val, [
          @bridge.value("followup-submitted"),
          v_value,
        ])
        |> ignore
        return @bridge.missing
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action, @bridge.value("followup-failed")),
          ),
        ) {
        @bridge.invoke(v_emit.val, [@bridge.value("followup-failed"), v_value])
        |> ignore
        return @bridge.missing
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_action, @bridge.value("export"))),
        ) {
        match
          @bridge.attempt(() => {
            @bridge.method_if(
              @bridge.environment(bindings, "globalThis"),
              "__moondeskDownloadWorkPackage",
              [
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [@bridge.invoke(v_work_package_from_state.val, [])],
                ),
              ],
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "export_status",
              @bridge.value("Work Package download started"),
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(
              v_feature_state.val,
              "export_status",
              @bridge.value("Work Package download could not start"),
            )
            |> ignore
            @bridge.call(@bridge.environment(bindings, "console"), "error", [
              v_error,
            ])
            |> ignore
          }
        }
      }
      @bridge.invoke(v_render.val, []) |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  for
    item_216860 in @bridge.entries(
      @bridge.alternative(
        @bridge.get(
          @bridge.environment(bindings, "globalThis"),
          "__moondeskPendingWorkspaceFeatureSignals",
        ),
        () => @bridge.list([]),
      ),
    ) {
    let group_216871 : @bridge.V = item_216860
    let v_action : @bridge.V = @bridge.get(group_216871, "0")
    let v_value : @bridge.V = @bridge.get(group_216871, "1")
    @bridge.call(
      @bridge.environment(bindings, "globalThis"),
      "__moondeskWorkspaceFeatureSignal",
      [v_action, v_value],
    )
    |> ignore
  }
  @bridge.put(
    @bridge.environment(bindings, "globalThis"),
    "__moondeskPendingWorkspaceFeatureSignals",
    @bridge.list([]),
  )
  |> ignore
  v_observer.val = if @bridge.truth(
      @bridge.value(
        @bridge.equal(
          @bridge.value(
            @bridge.kind(@bridge.environment(bindings, "MutationObserver")),
          ),
          @bridge.value("function"),
        ),
      ),
    ) {
    @bridge.construct(@bridge.environment(bindings, "MutationObserver"), [
      @bridge.value((v_records : @bridge.V) => {
        if @observers.transcript_only(v_records) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.call(v_records, "some", [
              @bridge.value((v_record : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_record, "type"),
                        @bridge.value("attributes"),
                      ),
                    ),
                  ) {
                  return @bridge.value(true)
                }
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_record, "type"),
                        @bridge.value("childList"),
                      ),
                    ),
                  ) {
                  return @bridge.value(false)
                }
                if @bridge.truth(
                    @bridge.method_if(
                      @bridge.get(v_record, "target"),
                      "matches",
                      [@bridge.value("[data-testid=\"wiki-chat-thread\"]")],
                    ),
                  ) {
                  return @bridge.value(true)
                }
                return @bridge.call(
                  @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                    @bridge.get(v_record, "addedNodes"),
                  ]),
                  "some",
                  [
                    @bridge.value((v_node : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.call(
                          @bridge.get(
                            @bridge.environment(bindings, "Element"),
                            "prototype",
                          ),
                          "isPrototypeOf",
                          [v_node],
                        ),
                        () => {
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.alternative(
                                  @bridge.alternative(
                                    @bridge.alternative(
                                      @bridge.alternative(
                                        @bridge.alternative(
                                          @bridge.alternative(
                                            @bridge.call(v_node, "matches", [
                                              v_root_selector.val,
                                            ]),
                                            () => {
                                              @bridge.call(
                                                v_node,
                                                "querySelector",
                                                [v_root_selector.val],
                                              )
                                            },
                                          ),
                                          () => {
                                            @bridge.call(v_node, "matches", [
                                              @bridge.value(
                                                "[data-testid=\"wiki-chat-thread\"]",
                                              ),
                                            ])
                                          },
                                        ),
                                        () => {
                                          @bridge.call(
                                            v_node,
                                            "querySelector",
                                            [
                                              @bridge.value(
                                                "[data-testid=\"wiki-chat-thread\"]",
                                              ),
                                            ],
                                          )
                                        },
                                      ),
                                      () => {
                                        @bridge.call(v_node, "matches", [
                                          @bridge.value(
                                            "[data-testid=\"desk-current-work\"]",
                                          ),
                                        ])
                                      },
                                    ),
                                    () => {
                                      @bridge.call(v_node, "querySelector", [
                                        @bridge.value(
                                          "[data-testid=\"desk-current-work\"]",
                                        ),
                                      ])
                                    },
                                  ),
                                  () => {
                                    @bridge.call(v_node, "matches", [
                                      @bridge.value(
                                        "[data-testid=\"office-change-review-host\"]",
                                      ),
                                    ])
                                  },
                                ),
                                () => {
                                  @bridge.call(v_node, "querySelector", [
                                    @bridge.value(
                                      "[data-testid=\"office-change-review-host\"]",
                                    ),
                                  ])
                                },
                              ),
                              () => {
                                @bridge.call(v_node, "matches", [
                                  @bridge.value(
                                    "[data-testid=\"automation-card-host\"]",
                                  ),
                                ])
                              },
                            ),
                            () => {
                              @bridge.call(v_node, "querySelector", [
                                @bridge.value(
                                  "[data-testid=\"automation-card-host\"]",
                                ),
                              ])
                            },
                          )
                        },
                      )
                    }),
                  ],
                )
              }),
            ]),
          ) {
          @bridge.invoke(@bridge.environment(bindings, "queueMicrotask"), [
            v_render.val,
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
  } else {
    @bridge.null_value
  }
  @bridge.put(
    @bridge.environment(bindings, "globalThis"),
    "__moondeskDownloadWorkPackage",
    @bridge.value((v_payload : @bridge.V) => {
      let v_data : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "JSON"),
        "parse",
        [v_payload],
      )
      let v_esc : @bridge.V = @bridge.value((v_value : @bridge.V) => {
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "String"), [
            @bridge.or_else(v_value, () => @bridge.value("")),
          ]),
          "replace",
          [
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value("[&<>\"']"),
              @bridge.value("g"),
            ]),
            @bridge.value((v_character : @bridge.V) => {
              @bridge.get(
                @bridge.object([
                  ("&", @bridge.value("&amp;")),
                  ("<", @bridge.value("&lt;")),
                  (">", @bridge.value("&gt;")),
                  ("\"", @bridge.value("&quot;")),
                  ("'", @bridge.value("&#39;")),
                ]),
                @bridge.text(v_character),
              )
            }),
          ],
        )
      })
      let v_section : @bridge.V = @bridge.value((
        v_title : @bridge.V,
        v_rows : @bridge.V,
        v_render_row : @bridge.V,
      ) => {
        if @bridge.truth(@bridge.get(v_rows, "length")) {
          @bridge.value(
            "<section><h2>" +
            @bridge.text(@bridge.invoke(v_esc, [v_title])) +
            "</h2>" +
            @bridge.text(
              @bridge.call(
                @bridge.call(v_rows, "map", [v_render_row]),
                "join",
                [@bridge.value("")],
              ),
            ) +
            "</section>",
          )
        } else {
          @bridge.value("")
        }
      })
      let v_html : @bridge.V = @bridge.value(
        "<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width\"><title>" +
        @bridge.text(@bridge.invoke(v_esc, [@bridge.get(v_data, "title")])) +
        "</title><style>\nbody{font:15px/1.55 Inter,system-ui,sans-serif;max-width:920px;margin:0 auto;padding:48px 28px;color:#1f2937;background:#fff}header{border-bottom:2px solid #dbe4ee;padding-bottom:22px;margin-bottom:30px}h1{font-size:30px;margin:0 0 8px}h2{font-size:18px;margin-top:34px}article,.row{padding:12px 0;border-bottom:1px solid #e6ebf0}.meta{color:#667085;font-size:13px}.user{background:#f3f7fd;padding:12px;border-radius:8px}.warning{border-left:3px solid #b7791f;padding-left:12px}code{font-family:ui-monospace,monospace}@media print{body{padding:18px}}</style></head><body>\n<header><div class=\"meta\">MoonDesk Work Package · " +
        @bridge.text(@bridge.invoke(v_esc, [@bridge.get(v_data, "contract")])) +
        "</div><h1>" +
        @bridge.text(@bridge.invoke(v_esc, [@bridge.get(v_data, "title")])) +
        "</h1><div class=\"meta\">Document: " +
        @bridge.text(
          @bridge.invoke(v_esc, [
            @bridge.alternative(@bridge.get(v_data, "selected_document"), () => {
              @bridge.value("None selected")
            }),
          ]),
        ) +
        "</div></header>\n\t" +
        @bridge.text(
          @bridge.invoke(v_section, [
            @bridge.value("Conversation"),
            @bridge.get(v_data, "chat"),
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                "<article class=\"" +
                @bridge.text(
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_row, "role"),
                          @bridge.value("user"),
                        ),
                      ),
                    ) {
                    @bridge.value("user")
                  } else {
                    @bridge.value("")
                  },
                ) +
                "\"><strong>" +
                @bridge.text(
                  @bridge.invoke(v_esc, [
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_row, "role"),
                            @bridge.value("user"),
                          ),
                        ),
                      ) {
                      @bridge.value("You")
                    } else {
                      @bridge.value("MoonDesk")
                    },
                  ]),
                ) +
                "</strong><div>" +
                @bridge.text(
                  @bridge.call(
                    @bridge.invoke(v_esc, [@bridge.get(v_row, "content")]),
                    "replace",
                    [
                      @bridge.construct(
                        @bridge.environment(bindings, "RegExp"),
                        [@bridge.value("\\n"), @bridge.value("g")],
                      ),
                      @bridge.value("<br>"),
                    ],
                  ),
                ) +
                "</div></article>",
              )
            }),
          ]),
        ) +
        "\n\t" +
        @bridge.text(
          @bridge.invoke(v_section, [
            @bridge.value("Conversation archive"),
            @bridge.get(v_data, "conversations"),
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                "<div class=\"row\"><strong>" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "title")]),
                ) +
                "</strong><div class=\"meta\">" +
                @bridge.text(
                  @bridge.invoke(v_esc, [
                    @bridge.alternative(@bridge.get(v_row, "document"), () => {
                      @bridge.value("Workspace")
                    }),
                  ]),
                ) +
                " · " +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "updated_at")]),
                ) +
                "" +
                @bridge.text(
                  if @bridge.truth(@bridge.get(v_row, "archived")) {
                    @bridge.value(" · Archived")
                  } else {
                    @bridge.value("")
                  },
                ) +
                "</div></div>",
              )
            }),
          ]),
        ) +
        "\n" +
        @bridge.text(
          @bridge.invoke(v_section, [
            @bridge.value("Completed work"),
            @bridge.get(v_data, "runs"),
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                "<div class=\"row\"><strong>" +
                @bridge.text(
                  @bridge.invoke(v_esc, [
                    @bridge.alternative(@bridge.get(v_row, "summary"), () => {
                      @bridge.get(v_row, "id")
                    }),
                  ]),
                ) +
                "</strong><div class=\"meta\">" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "status")]),
                ) +
                " · " +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "phase")]),
                ) +
                "</div>" +
                @bridge.text(
                  @bridge.call(
                    @bridge.call(
                      @bridge.alternative(@bridge.get(v_row, "artifacts"), () => {
                        @bridge.list([])
                      }),
                      "map",
                      [
                        @bridge.value((v_artifact : @bridge.V) => {
                          @bridge.value(
                            "<div><code>" +
                            @bridge.text(
                              @bridge.invoke(v_esc, [
                                @bridge.get(v_artifact, "path"),
                              ]),
                            ) +
                            "</code> — " +
                            @bridge.text(
                              @bridge.invoke(v_esc, [
                                @bridge.get(v_artifact, "title"),
                              ]),
                            ) +
                            "</div>",
                          )
                        }),
                      ],
                    ),
                    "join",
                    [@bridge.value("")],
                  ),
                ) +
                "</div>",
              )
            }),
          ]),
        ) +
        "\n" +
        @bridge.text(
          @bridge.invoke(v_section, [
            @bridge.value("Review decisions"),
            @bridge.get(v_data, "reviews"),
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                "<div class=\"row\"><strong>" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "title")]),
                ) +
                "</strong><div>" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "detail")]),
                ) +
                "</div><div class=\"meta\">" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "status")]),
                ) +
                " · " +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "path")]),
                ) +
                "</div></div>",
              )
            }),
          ]),
        ) +
        "\n\t" +
        @bridge.text(
          @bridge.invoke(v_section, [
            @bridge.value("Pinned sources"),
            @bridge.get(v_data, "sources"),
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                "<div class=\"row\"><strong>" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "title")]),
                ) +
                "</strong><div class=\"meta\">" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "kind")]),
                ) +
                " · " +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "path")]),
                ) +
                "</div></div>",
              )
            }),
          ]),
        ) +
        "\n\t" +
        @bridge.text(
          @bridge.invoke(v_section, [
            @bridge.value("Evidence"),
            @bridge.get(v_data, "evidence"),
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                "<div class=\"row\"><strong>" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "label")]),
                ) +
                "</strong><div class=\"meta\">" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "type")]),
                ) +
                " · " +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "value")]),
                ) +
                "</div></div>",
              )
            }),
          ]),
        ) +
        "\n\t" +
        @bridge.text(
          @bridge.invoke(v_section, [
            @bridge.value("Document history"),
            @bridge.get(v_data, "document_history"),
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                "<div class=\"row\"><strong>" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "label")]),
                ) +
                "</strong><div class=\"meta\">" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "kind")]),
                ) +
                " · " +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "created_at")]),
                ) +
                " · " +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "baseline")]),
                ) +
                "</div></div>",
              )
            }),
          ]),
        ) +
        "\n" +
        @bridge.text(
          @bridge.invoke(v_section, [
            @bridge.value("Warnings"),
            @bridge.get(v_data, "warnings"),
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                "<div class=\"row warning\"><strong>" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "title")]),
                ) +
                "</strong><div>" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "detail")]),
                ) +
                "</div><div class=\"meta\">" +
                @bridge.text(
                  @bridge.invoke(v_esc, [@bridge.get(v_row, "path")]),
                ) +
                "</div></div>",
              )
            }),
          ]),
        ) +
        "\n</body></html>",
      )
      let v_blob : @bridge.V = @bridge.construct(
        @bridge.environment(bindings, "Blob"),
        [
          @bridge.list([v_html]),
          @bridge.object([("type", @bridge.value("text/html;charset=utf-8"))]),
        ],
      )
      let v_url : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "URL"),
        "createObjectURL",
        [v_blob],
      )
      let v_link : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "document"),
        "createElement",
        [@bridge.value("a")],
      )
      let v_stem : @bridge.V = @bridge.alternative(
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.environment(bindings, "String"), [
                @bridge.alternative(@bridge.get(v_data, "workspace"), () => {
                  @bridge.value("moondesk-work")
                }),
              ]),
              "toLowerCase",
              [],
            ),
            "replace",
            [
              @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                @bridge.value("[^a-z0-9]+"),
                @bridge.value("g"),
              ]),
              @bridge.value("-"),
            ],
          ),
          "replace",
          [
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value("^-|-$"),
              @bridge.value("g"),
            ]),
            @bridge.value(""),
          ],
        ),
        () => @bridge.value("moondesk-work"),
      )
      @bridge.put(v_link, "href", v_url) |> ignore
      @bridge.put(
        v_link,
        "download",
        @bridge.value("" + @bridge.text(v_stem) + "-work-package.html"),
      )
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.environment(bindings, "document"), "body"),
        "append",
        [v_link],
      )
      |> ignore
      @bridge.call(v_link, "click", []) |> ignore
      @bridge.invoke(@bridge.environment(bindings, "setTimeout"), [
        @bridge.value(() => {
          @bridge.call(v_link, "remove", []) |> ignore
          @bridge.call(
            @bridge.environment(bindings, "URL"),
            "revokeObjectURL",
            [v_url],
          )
          |> ignore
          @bridge.missing
        }),
        @bridge.value(1000),
      ])
      |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  if !@bridge.truth(@bridge.get(bindings, "defer_start")) &&
    @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.environment(bindings, "document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    @bridge.put(
      @bridge.environment(bindings, "globalThis"),
      "__moondeskCapturedFilesReady",
      @bridge.value((v_files : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.environment(bindings, "document"),
                  "querySelector",
                  [@bridge.value(".wiki-focus-workspace")],
                ),
              ),
            ),
          ) {
          return @bridge.value(false)
        }
        ({
          @bridge.invoke(v_import_captured_files.val, [v_files]) |> ignore
          @bridge.missing
        })
        |> ignore
        return @bridge.value(true)
      }),
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "globalThis"),
      "addEventListener",
      [@bridge.value("moondesk-workspace-features-ready"), v_render.val],
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.environment(bindings, "document"), "readyState"),
            @bridge.value("loading"),
          ),
        ),
      ) {
      @bridge.call(
        @bridge.environment(bindings, "document"),
        "addEventListener",
        [
          @bridge.value("DOMContentLoaded"),
          v_install.val,
          @bridge.object([("once", @bridge.value(true))]),
        ],
      )
      |> ignore
    } else {
      @bridge.invoke(v_install.val, []) |> ignore
    }
  }
  if @bridge.truth(
      @bridge.value(
        @bridge.equal(
          @bridge.value(
            @bridge.kind(
              @bridge.get(
                @bridge.environment(bindings, "globalThis"),
                "addEventListener",
              ),
            ),
          ),
          @bridge.value("function"),
        ),
      ),
    ) {
    @bridge.call(
      @bridge.environment(bindings, "globalThis"),
      "addEventListener",
      [
        @bridge.value("moondesk:docx-chat-action"),
        @bridge.value((v_event : @bridge.V) => {
          let v_detail : Ref[@bridge.V] = Ref(@bridge.missing)
          v_detail.val = @bridge.get(v_event, "detail")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_detail.val)),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_detail.val, "type"),
                        @bridge.value("add-context"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_detail.val, "item")),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.invoke(v_forward.val, [
            @bridge.value("add-context"),
            @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
              @bridge.get(v_detail.val, "item"),
            ]),
          ])
          |> ignore
          if @bridge.truth(@bridge.get(v_detail.val, "focusChat")) {
            let v_input : @bridge.V = @bridge.call(
              @bridge.environment(bindings, "document"),
              "querySelector",
              [
                @bridge.value(
                  ".wiki-chat-composer textarea, .wiki-chat-composer input",
                ),
              ],
            )
            if @bridge.truth(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "HTMLElement"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [v_input],
                ),
              ) {
              @bridge.call(v_input, "focus", []) |> ignore
            }
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
  }
  // Return instance-local diagnostics only to an explicitly supplied observer.
  let observer = @bridge.get(bindings, "observe")
  if @bridge.present(observer) {
    @bridge.invoke(observer, [
      @bridge.object([
        ("featureState", v_feature_state.val),
        ("renderPreferencesTab", v_render_preferences_tab.val),
        ("renderLocalTool", v_render_local_tool.val),
        ("localToolPosition", v_local_tool_position.val),
        ("restoreLocalToolPosition", v_restore_local_tool_position.val),
        ("renderSearch", v_render_search.val),
        ("renderLearningTab", v_render_learning_tab.val),
        ("persistCurrentThread", v_persist_current_thread.val),
        ("currentThreads", v_current_threads.val),
        ("pendingConversationWrites", v_pending_conversation_writes.val),
        ("maybeRestoreCurrentThread", v_maybe_restore_current_thread.val),
        ("loadServerThreads", v_load_server_threads.val),
        ("emit", v_emit.val),
        ("render", v_render.val),
        ("install", v_install.val),
        ("restoreTask", v_restore_task.val),
        ("normalizeServerThread", v_normalize_server_thread.val),
        ("serverThreadsByWorkspace", v_server_threads_by_workspace.val),
        ("flushConversation", v_flush_conversation.val),
        ("readStored", v_read_stored.val),
        ("storageKeys", v_storage_keys.val),
        ("get_serverState", @bridge.value(() => { return v_server_state.val })),
        (
          "set_serverState",
          @bridge.value((next : @bridge.V) => v_server_state.val = next),
        ),
        (
          "get_pendingTaskTransition",
          @bridge.value(() => { return v_pending_task_transition.val }),
        ),
        (
          "set_pendingTaskTransition",
          @bridge.value((next : @bridge.V) => {
            v_pending_task_transition.val = next
          }),
        ),
        (
          "get_lastThreadPersistenceFingerprint",
          @bridge.value(() => {
            return v_last_thread_persistence_fingerprint.val
          }),
        ),
        (
          "set_lastThreadPersistenceFingerprint",
          @bridge.value((next : @bridge.V) => {
            v_last_thread_persistence_fingerprint.val = next
          }),
        ),
        (
          "get_pendingConversationWriteTimer",
          @bridge.value(() => { return v_pending_conversation_write_timer.val }),
        ),
        (
          "get_capturedLearning",
          @bridge.value(() => { return v_captured_learning.val }),
        ),
        (
          "get_pendingTaskScroll",
          @bridge.value(() => { return v_pending_task_scroll.val }),
        ),
        ("get_render", @bridge.value(() => { return v_render.val })),
        ("set_render", @bridge.value((next : @bridge.V) => v_render.val = next)),
      ]),
    ])
    |> ignore
  }

  @bridge.object([
    ("boundedText", v_bounded_text.val),
    ("changeCategory", v_change_category.val),
    ("chatProjectionFingerprint", v_chat_projection_fingerprint.val),
    ("chatProjectionReady", v_chat_projection_ready.val),
    (
      "conversationPersistenceFingerprint",
      v_conversation_persistence_fingerprint.val,
    ),
    ("historyChanges", v_history_changes.val),
    ("learningProposalCounts", v_learning_proposal_counts.val),
    ("learningBookState", v_learning_book_state.val),
    ("learningRequestMatches", v_learning_request_matches.val),
    ("learningProposalTransition", v_learning_proposal_transition.val),
    ("mergeFollowupQueues", v_merge_followup_queues.val),
    ("modeLabel", v_mode_label.val),
    ("officeReviewChanges", v_office_review_changes.val),
    ("projectChatFromDom", v_project_chat_from_dom.val),
    ("reviewPackageFromState", v_review_package_from_state.val),
    ("reviewPackageHtml", v_review_package_html.val),
    ("reviewRoomProjection", v_review_room_projection.val),
    ("shouldAutoSendFollowup", v_should_auto_send_followup.val),
    ("shouldRestoreDocumentThread", v_should_restore_document_thread.val),
    ("sourceSubscriptionCounts", v_source_subscription_counts.val),
    ("sourceSubscriptionTransition", v_source_subscription_transition.val),
    ("taskRecipeMissingFields", v_task_recipe_missing_fields.val),
    ("typedSourceEntries", v_typed_source_entries.val),
    ("typedLocationLabel", v_typed_location_label.val),
  ])
}

///|
fn wire_open_versions(
  bindings : @bridge.V,
  v_open_versions : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_version_target : Ref[@bridge.V],
  v_version_focus : Ref[@bridge.V],
  v_local_tool_view : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
) -> Unit {
  v_open_versions.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_target : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.object([]))
    let v_from : @bridge.V = if @bridge.truth(
        @bridge.and_then(@bridge.get(v_feature_state.val, "toolbox_open"), () => {
          @bridge.call(
            @bridge.list([
              @bridge.value("results"),
              @bridge.value("preferences"),
            ]),
            "includes",
            [@bridge.get(v_feature_state.val, "toolbox_tab")],
          )
        }),
      ) {
      @bridge.get(v_feature_state.val, "toolbox_tab")
    } else {
      @bridge.value("")
    }
    ({
      v_version_target.val = {
        let object_1383 = @bridge.object([])
        @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
          object_1383, v_target,
        ])
        |> ignore
        @bridge.put(object_1383, "from", v_from) |> ignore
        object_1383
      }
      v_version_target.val
    })
    |> ignore
    ({
      v_version_focus.val = @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.environment(bindings, "document"),
              "activeElement",
            ),
            "shadowRoot",
          ),
          "activeElement",
        ),
        () => {
          @bridge.get(
            @bridge.environment(bindings, "document"),
            "activeElement",
          )
        },
      )
      v_version_focus.val
    })
    |> ignore
    ({
      v_local_tool_view.val = @bridge.null_value
      v_local_tool_view.val
    })
    |> ignore
    @bridge.put(v_feature_state.val, "selection_toolbar", @bridge.null_value)
    |> ignore
    @bridge.invoke(v_emit.val, [
      @bridge.value("toolbox-tab"),
      @bridge.value("versions"),
    ])
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_render_versions(
  bindings : @bridge.V,
  v_render_versions : Ref[@bridge.V],
  v_version_target : Ref[@bridge.V],
  v_render_local_tool : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
) -> Unit {
  v_render_versions.val = @bridge.value((v_state : @bridge.V) => {
    let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_target : @bridge.V = @bridge.alternative(v_version_target.val, () => {
      @bridge.object([])
    })
    v_path.val = @bridge.alternative(@bridge.get(v_target, "path"), () => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_state, "workspace_mode"),
              @bridge.value("Code"),
            ),
          ),
        ) {
        @bridge.get(v_state, "opened_source")
      } else {
        @bridge.get(v_state, "selected_document")
      }
    })
    return @bridge.invoke(v_render_local_tool.val, [
      {
        let object_1800 = @bridge.object([])
        @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
          object_1800, v_state,
        ])
        |> ignore
        @bridge.put(object_1800, "selected_document", v_path.val) |> ignore
        object_1800
      },
      @bridge.value("versions"),
      @bridge.value(() => {
        let v_host : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("document-tool-content work-versions"),
        ])
        @bridge.put(
          v_host,
          "textContent",
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Loading…"),
          ]),
        )
        |> ignore
        let v_thread : @bridge.V = @bridge.call(
          @bridge.invoke(v_current_threads.val, []),
          "find",
          [
            @bridge.value((v_t : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_t, "id"),
                  @bridge.alternative(@bridge.get(v_target, "task"), () => {
                    @bridge.get(v_state, "task_id")
                  }),
                ),
              )
            }),
          ],
        )
        @bridge.call(
          @bridge.call(
            @bridge.invoke(
              @bridge.get(bindings, "load:./work-version-runtime.js"),
              [],
            ),
            "then",
            [
              @bridge.value((v_runtime : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_host, "isConnected")),
                    ),
                  ) {
                  return @bridge.missing
                }
                @bridge.call(v_runtime, "renderVersions", [
                  v_host,
                  {
                    let object_2185 = @bridge.object([])
                    @bridge.call(
                      @bridge.environment(bindings, "Object"),
                      "assign",
                      [object_2185, v_target],
                    )
                    |> ignore
                    @bridge.put(object_2185, "path", v_path.val) |> ignore
                    @bridge.put(
                      object_2185,
                      "workspace",
                      @bridge.get(v_state, "workspace_id"),
                    )
                    |> ignore
                    @bridge.put(
                      object_2185,
                      "task",
                      @bridge.alternative(@bridge.get(v_target, "task"), () => {
                        @bridge.get(v_state, "task_id")
                      }),
                    )
                    |> ignore
                    @bridge.put(
                      object_2185,
                      "editable",
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_state, "workspace_mode"),
                                @bridge.value("Wiki"),
                              ),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.get(v_state, "editing_document"),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_target, "run")),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              v_path.val,
                              @bridge.get(v_state, "selected_document"),
                            ),
                          )
                        },
                      ),
                    )
                    |> ignore
                    @bridge.put(
                      object_2185,
                      "sources",
                      @bridge.list(
                        @bridge.spread([
                          @bridge.call(
                            @bridge.environment(bindings, "Array"),
                            "from",
                            [
                              @bridge.call(
                                @bridge.invoke(
                                  @bridge.get(bindings, "taskSources"),
                                  [v_thread],
                                ),
                                "map",
                                [
                                  @bridge.value((v_s : @bridge.V) => {
                                    @bridge.get(v_s, "path")
                                  }),
                                ],
                              ),
                            ],
                          ),
                          @bridge.call(
                            @bridge.environment(bindings, "Array"),
                            "from",
                            [
                              @bridge.alternative(
                                @bridge.get(v_state, "task_files"),
                                () => @bridge.list([]),
                              ),
                            ],
                          ),
                          @bridge.call(
                            @bridge.environment(bindings, "Array"),
                            "from",
                            [
                              @bridge.alternative(
                                @bridge.get(v_state, "recent_paths"),
                                () => @bridge.list([]),
                              ),
                            ],
                          ),
                        ]),
                      ),
                    )
                    |> ignore
                    @bridge.put(
                      object_2185,
                      "refresh",
                      @bridge.value(() => {
                        @bridge.invoke(v_forward.val, [
                          @bridge.value("refresh-work-version"),
                          @bridge.get(v_state, "workspace_id"),
                          v_path.val,
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.put(
                      object_2185,
                      "preferencesChanged",
                      @bridge.value(() => {
                        @bridge.put(
                          v_feature_state.val,
                          "preferences_loaded_for",
                          @bridge.value(""),
                        )
                        |> ignore
                        @bridge.missing
                      }),
                    )
                    |> ignore
                    object_2185
                  },
                ])
                |> ignore
                @bridge.missing
              }),
            ],
          ),
          "catch",
          [
            @bridge.value(() => {
              @bridge.put(
                v_host,
                "textContent",
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.value("Could not load versions. Reopen to retry."),
                ]),
              )
              |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
        return v_host
      }),
    ])
  })
}

///|
fn wire_render_local_tool(
  bindings : @bridge.V,
  v_render_local_tool : Ref[@bridge.V],
  v_local_tool_view : Ref[@bridge.V],
) -> Unit {
  v_render_local_tool.val = @bridge.value((
    v_state : @bridge.V,
    v_tab : @bridge.V,
    v_create : @bridge.V,
  ) => {
    let v_key : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "JSON"),
      "stringify",
      [
        @bridge.list([
          @bridge.get(v_state, "workspace_id"),
          v_tab,
          @bridge.alternative(@bridge.get(v_state, "selected_document"), () => {
            @bridge.value("")
          }),
        ]),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_local_tool_view.val, "key"), v_key),
        ),
      ) {
      ({
        v_local_tool_view.val = @bridge.object([
          ("key", v_key),
          ("body", @bridge.invoke(v_create, [])),
        ])
        v_local_tool_view.val
      })
      |> ignore
    }
    return @bridge.get(v_local_tool_view.val, "body")
  })
}

///|
fn wire_local_tool_position(
  bindings : @bridge.V,
  v_local_tool_position : Ref[@bridge.V],
  v_local_tool_view : Ref[@bridge.V],
) -> Unit {
  v_local_tool_position.val = @bridge.value(() => {
    let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
    v_body.val = @bridge.get(v_local_tool_view.val, "body")
    return if @bridge.truth(@bridge.get(v_body.val, "isConnected")) {
      @bridge.object([
        ("body", v_body.val),
        ("top", @bridge.get(v_body.val, "scrollTop")),
        (
          "focused",
          if @bridge.truth(
              @bridge.call(v_body.val, "contains", [
                @bridge.get(
                  @bridge.environment(bindings, "document"),
                  "activeElement",
                ),
              ]),
            ) {
            @bridge.get(
              @bridge.environment(bindings, "document"),
              "activeElement",
            )
          } else {
            @bridge.null_value
          },
        ),
      ])
    } else {
      @bridge.null_value
    }
  })
}

///|
fn wire_restore_local_tool_position(
  v_restore_local_tool_position : Ref[@bridge.V],
  v_local_tool_view : Ref[@bridge.V],
) -> Unit {
  v_restore_local_tool_position.val = @bridge.value((v_position : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_position)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_position, "body"), "isConnected"),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_position, "body"),
                @bridge.get(v_local_tool_view.val, "body"),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.get(@bridge.get(v_position, "focused"), "isConnected"),
      ) {
      @bridge.call(@bridge.get(v_position, "focused"), "focus", [
        @bridge.object([("preventScroll", @bridge.value(true))]),
      ])
      |> ignore
    }
    @bridge.put(
      @bridge.get(v_position, "body"),
      "scrollTop",
      @bridge.get(v_position, "top"),
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_is_living_artifact_path(
  bindings : @bridge.V,
  v_is_living_artifact_path : Ref[@bridge.V],
) -> Unit {
  v_is_living_artifact_path.val = @bridge.value((v_path : @bridge.V) => {
    return @bridge.call(
      @bridge.construct(@bridge.environment(bindings, "RegExp"), [
        @bridge.value(
          "^book\\/site\\/generated\\/living\\/[^/]+\\/index\\.html$",
        ),
        @bridge.value(""),
      ]),
      "test",
      [
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(v_path, () => @bridge.value("")),
        ]),
      ],
    )
  })
}

///|
fn wire_ensure_living_artifact_runtime(
  bindings : @bridge.V,
  v_ensure_living_artifact_runtime : Ref[@bridge.V],
  v_living_artifact_runtime_promise : Ref[@bridge.V],
  v_living_artifact_runtime : Ref[@bridge.V],
  v_dispose_living_artifact_bridge : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_ensure_living_artifact_runtime.val = @bridge.value(() => {
    if @bridge.truth(v_living_artifact_runtime_promise.val) {
      return v_living_artifact_runtime_promise.val
    }
    ({
      v_living_artifact_runtime_promise.val = @bridge.call(
        @bridge.call(
          @bridge.invoke(
            @bridge.get(bindings, "load:./living-artifacts-runtime.js"),
            [],
          ),
          "then",
          [
            @bridge.value((v_module : @bridge.V) => {
              ({
                v_living_artifact_runtime.val = v_module
                v_living_artifact_runtime.val
              })
              |> ignore
              @bridge.invoke_if(v_dispose_living_artifact_bridge.val, [])
              |> ignore
              ({
                v_dispose_living_artifact_bridge.val = @bridge.call(
                  v_module,
                  "installLivingArtifactBridge",
                  [
                    @bridge.object([
                      (
                        "getState",
                        @bridge.value(() => {
                          @bridge.object([
                            (
                              "workspaceId",
                              @bridge.invoke(
                                @bridge.environment(bindings, "String"),
                                [
                                  @bridge.alternative(
                                    @bridge.get(
                                      v_server_state.val,
                                      "workspace_id",
                                    ),
                                    () => @bridge.value(""),
                                  ),
                                ],
                              ),
                            ),
                            (
                              "selectedPath",
                              @bridge.invoke(
                                @bridge.environment(bindings, "String"),
                                [
                                  @bridge.alternative(
                                    @bridge.get(
                                      v_server_state.val,
                                      "selected_document",
                                    ),
                                    () => @bridge.value(""),
                                  ),
                                ],
                              ),
                            ),
                          ])
                        }),
                      ),
                      (
                        "onSaved",
                        @bridge.value((v_artifact : @bridge.V) => {
                          @bridge.put(
                            v_feature_state.val,
                            "living_artifacts",
                            @bridge.call(v_module, "livingArtifactTransition", [
                              @bridge.get(
                                v_feature_state.val,
                                "living_artifacts",
                              ),
                              v_artifact,
                            ]),
                          )
                          |> ignore
                          @bridge.put(
                            v_feature_state.val,
                            "living_artifact_status",
                            @bridge.value("Saved in this MoonBook"),
                          )
                          |> ignore
                          @bridge.invoke(v_render.val, []) |> ignore
                          @bridge.missing
                        }),
                      ),
                      (
                        "onError",
                        @bridge.value(() => {
                          @bridge.put(
                            v_feature_state.val,
                            "living_artifact_status",
                            @bridge.value(
                              "This artifact could not be synchronized",
                            ),
                          )
                          |> ignore
                          @bridge.invoke(v_render.val, []) |> ignore
                          @bridge.missing
                        }),
                      ),
                    ]),
                  ],
                )
                v_dispose_living_artifact_bridge.val
              })
              |> ignore
              @bridge.invoke(v_render.val, []) |> ignore
              return v_module
            }),
          ],
        ),
        "catch",
        [
          @bridge.value((v_error : @bridge.V) => {
            ({
              v_living_artifact_runtime_promise.val = @bridge.null_value
              v_living_artifact_runtime_promise.val
            })
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "living_artifact_status",
              @bridge.value("Living artifacts could not be loaded"),
            )
            |> ignore
            @bridge.call(@bridge.environment(bindings, "console"), "error", [
              v_error,
            ])
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            return @bridge.throw_error(v_error)
          }),
        ],
      )
      v_living_artifact_runtime_promise.val
    })
    |> ignore
    return v_living_artifact_runtime_promise.val
  })
}

///|
fn wire_read_stored(
  bindings : @bridge.V,
  v_read_stored : Ref[@bridge.V],
) -> Unit {
  v_read_stored.val = @bridge.value((v_key : @bridge.V, v_fallback : @bridge.V) => {
    match
      @bridge.attempt(() => {
        let v_value : @bridge.V = @bridge.call(
          @bridge.environment(bindings, "JSON"),
          "parse",
          [
            @bridge.alternative(
              @bridge.method_if(
                @bridge.get(
                  @bridge.environment(bindings, "globalThis"),
                  "localStorage",
                ),
                "getItem",
                [v_key],
              ),
              () => @bridge.value("null"),
            ),
          ],
        )
        return Some(@bridge.or_else(v_value, () => v_fallback))
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return v_fallback
    }
    @bridge.missing
  })
}

///|
fn wire_write_stored(
  bindings : @bridge.V,
  v_write_stored : Ref[@bridge.V],
) -> Unit {
  v_write_stored.val = @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
    match
      @bridge.attempt(() => {
        @bridge.method_if(
          @bridge.get(
            @bridge.environment(bindings, "globalThis"),
            "localStorage",
          ),
          "setItem",
          [
            v_key,
            @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
              v_value,
            ]),
          ],
        )
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    @bridge.missing
  })
}

///|
fn wire_review_viewer_id(
  bindings : @bridge.V,
  v_review_viewer_id : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
) -> Unit {
  v_review_viewer_id.val = @bridge.value(() => {
    let v_existing : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(
          @bridge.invoke(v_read_stored.val, [
            @bridge.get(v_storage_keys.val, "reviewViewer"),
            @bridge.value(""),
          ]),
          () => @bridge.value(""),
        ),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(v_existing) {
      return v_existing
    }
    let v_value : @bridge.V = @bridge.value(
      "viewer-" +
      @bridge.text(
        @bridge.alternative(
          @bridge.method_if(
            @bridge.get(@bridge.environment(bindings, "globalThis"), "crypto"),
            "randomUUID",
            [],
          ),
          () => {
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
              ) +
              "-" +
              @bridge.text(
                @bridge.call(
                  @bridge.call(
                    @bridge.call(
                      @bridge.environment(bindings, "Math"),
                      "random",
                      [],
                    ),
                    "toString",
                    [@bridge.value(36)],
                  ),
                  "slice",
                  [@bridge.value(2)],
                ),
              ) +
              "",
            )
          },
        ),
      ) +
      "",
    )
    @bridge.invoke(v_write_stored.val, [
      @bridge.get(v_storage_keys.val, "reviewViewer"),
      v_value,
    ])
    |> ignore
    return v_value
  })
}

///|
fn wire_bounded_text(
  bindings : @bridge.V,
  v_bounded_text : Ref[@bridge.V],
) -> Unit {
  v_bounded_text.val = @bridge.value((v_value : @bridge.V, arg_1 : @bridge.V) => {
    let v_limit : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(2400))
    let v_text : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(v_value, () => @bridge.value("")),
        ]),
        "replace",
        [
          @bridge.construct(@bridge.environment(bindings, "RegExp"), [
            @bridge.value("\\s+"),
            @bridge.value("g"),
          ]),
          @bridge.value(" "),
        ],
      ),
      "trim",
      [],
    )
    return if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_text, "length"), v_limit, "<="),
        ),
      ) {
      v_text
    } else {
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.call(v_text, "slice", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_limit) - @bridge.number(@bridge.value(1)),
            ),
          ]),
        ) +
        "…",
      )
    }
  })
}

///|
fn wire_learning_proposal_transition(
  bindings : @bridge.V,
  v_learning_proposal_transition : Ref[@bridge.V],
) -> Unit {
  v_learning_proposal_transition.val = @bridge.value((
    v_records : @bridge.V,
    v_updated : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_updated, "id"))),
      ) {
      return v_records
    }
    return @bridge.list(
      @bridge.spread([
        @bridge.list([v_updated]),
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.call(v_records, "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(v_updated, "id"),
                ),
              )
            }),
          ]),
        ]),
      ]),
    )
  })
}

///|
fn wire_learning_proposal_counts(
  bindings : @bridge.V,
  v_learning_proposal_counts : Ref[@bridge.V],
) -> Unit {
  v_learning_proposal_counts.val = @bridge.value((v_records : @bridge.V) => {
    return @bridge.call(v_records, "reduce", [
      @bridge.value((v_counts : @bridge.V, v_item : @bridge.V) => {
        let object_10971 = @bridge.object([])
        @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
          object_10971, v_counts,
        ])
        |> ignore
        @bridge.put(
          object_10971,
          @bridge.text(@bridge.get(v_item, "status")),
          @bridge.add(
            @bridge.alternative(
              @bridge.get(v_counts, @bridge.text(@bridge.get(v_item, "status"))),
              () => @bridge.value(0),
            ),
            @bridge.value(1),
          ),
        )
        |> ignore
        object_10971
      }),
      @bridge.object([
        ("proposed", @bridge.value(0)),
        ("accepted", @bridge.value(0)),
        ("rejected", @bridge.value(0)),
      ]),
    ])
  })
}

///|
fn wire_learning_book_state(v_learning_book_state : Ref[@bridge.V]) -> Unit {
  v_learning_book_state.val = @bridge.value((v_record : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_record, "status"),
            @bridge.value("accepted"),
          ),
        ),
      ) {
      return @bridge.object([
        (
          "label",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "status"),
                  @bridge.value("proposed"),
                ),
              ),
            ) {
            @bridge.value("Review")
          } else {
            @bridge.get(v_record, "status")
          },
        ),
        ("action", @bridge.value("")),
        (
          "message",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "status"),
                  @bridge.value("rejected"),
                ),
              ),
            ) {
            @bridge.value("Proposal dismissed")
          } else {
            @bridge.value("Waiting for your review")
          },
        ),
      ])
    }
    let v_persistence : @bridge.V = @bridge.get(v_record, "book_learning")
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_persistence, "status"),
            @bridge.value("unsupported"),
          ),
        ),
      ) {
      return @bridge.object([
        ("label", @bridge.value("Desk only")),
        ("action", @bridge.value("")),
        (
          "message",
          @bridge.value(
            "Accepted for Desk guidance, but not saved to a Book. Select a MoonBook workspace to teach portable lessons.",
          ),
        ),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_persistence, "status"),
            @bridge.value("persisted"),
          ),
        ),
      ) {
      return @bridge.object([
        ("label", @bridge.value("Saved to book")),
        ("action", @bridge.value("")),
        ("message", @bridge.value("Saved to this book’s portable learning")),
      ])
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_persistence))) {
      return @bridge.object([
        ("label", @bridge.value("Desk only")),
        ("action", @bridge.value("Save to book")),
        (
          "message",
          @bridge.value(
            "Accepted in Desk. Save this lesson to the book to make it portable.",
          ),
        ),
      ])
    }
    return @bridge.object([
      ("label", @bridge.value("Book save incomplete")),
      ("action", @bridge.value("Retry book save")),
      (
        "message",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_persistence, "error"),
                @bridge.value("learning_book_content_conflict"),
              ),
            ),
          ) {
          @bridge.value(
            "Accepted in Desk, but the book contains different content for this lesson. Nothing was overwritten.",
          )
        } else {
          @bridge.value(
            "Accepted in Desk, but not yet saved to the book. Retry the book save.",
          )
        },
      ),
    ])
  })
}

///|
fn wire_learning_request_matches(
  bindings : @bridge.V,
  v_learning_request_matches : Ref[@bridge.V],
) -> Unit {
  v_learning_request_matches.val = @bridge.value((
    v_request : @bridge.V,
    v_workspace_id : @bridge.V,
    v_generation : @bridge.V,
  ) => {
    return @bridge.and_then(
      @bridge.value(
        @bridge.equal(
          @bridge.get(v_request, "workspaceId"),
          @bridge.call(
            @bridge.invoke(@bridge.environment(bindings, "String"), [
              @bridge.alternative(v_workspace_id, () => @bridge.value("")),
            ]),
            "trim",
            [],
          ),
        ),
      ),
      () => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_request, "generation"), v_generation),
        )
      },
    )
  })
}

///|
fn wire_current_captured_work(
  bindings : @bridge.V,
  v_current_captured_work : Ref[@bridge.V],
  v_root_selector : Ref[@bridge.V],
) -> Unit {
  v_current_captured_work.val = @bridge.value(() => {
    match
      @bridge.attempt(() => {
        let v_root : @bridge.V = @bridge.call(
          @bridge.environment(bindings, "document"),
          "querySelector",
          [v_root_selector.val],
        )
        let v_binding : @bridge.V = @bridge.get(
          @bridge.call(@bridge.environment(bindings, "JSON"), "parse", [
            @bridge.alternative(
              @bridge.get(@bridge.get(v_root, "dataset"), "state"),
              () => @bridge.value("{}"),
            ),
          ]),
          "captured_work",
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_binding, "active"),
                      @bridge.value(true),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_binding, "phase"),
                        @bridge.value("ready"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.environment(bindings, "Number"),
                        "isSafeInteger",
                        [@bridge.get(v_binding, "generation")],
                      ),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_binding, "generation"),
                    @bridge.value(0),
                    "<",
                  ),
                )
              },
            ),
          ) {
          return Some(@bridge.null_value)
        }
        for
          item_12730 in @bridge.entries(
            @bridge.list([
              @bridge.value("binding_key"),
              @bridge.value("workspace_id"),
              @bridge.value("book_root"),
              @bridge.value("session_id"),
              @bridge.value("original_command_id"),
              @bridge.value("task_id"),
              @bridge.value("run_id"),
              @bridge.value("target_query"),
            ]),
          ) {
          let v_key : @bridge.V = item_12730
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(
                      @bridge.kind(@bridge.get(v_binding, @bridge.text(v_key))),
                    ),
                    @bridge.value("string"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.get(v_binding, @bridge.text(v_key)),
                        "trim",
                        [],
                      ),
                    ),
                  )
                },
              ),
            ) {
            return Some(@bridge.null_value)
          }
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.environment(bindings, "globalThis"),
                  "location",
                ),
              ),
            ),
          ) {
          return Some(@bridge.null_value)
        }
        let v_actual : @bridge.V = @bridge.construct(
          @bridge.environment(bindings, "URLSearchParams"),
          [
            @bridge.get(
              @bridge.get(
                @bridge.environment(bindings, "globalThis"),
                "location",
              ),
              "search",
            ),
          ],
        )
        let v_expected : @bridge.V = @bridge.construct(
          @bridge.environment(bindings, "URLSearchParams"),
          [@bridge.get(v_binding, "target_query")],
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
                            @bridge.call(v_actual, "get", [v_key]),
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
          return Some(@bridge.null_value)
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.list([
                      @bridge.value("work_output_command"),
                      @bridge.value("command_id"),
                    ]),
                    @bridge.list([
                      @bridge.value("work_output_path"),
                      @bridge.value("path"),
                    ]),
                    @bridge.list([
                      @bridge.value("work_output_evidence"),
                      @bridge.value("evidence_id"),
                    ]),
                  ]),
                  "every",
                  [
                    @bridge.value((arg_0 : @bridge.V) => {
                      let group_13438 : @bridge.V = arg_0
                      let v_key : @bridge.V = @bridge.get(group_13438, "0")
                      let v_field : @bridge.V = @bridge.get(group_13438, "1")
                      @bridge.value(
                        @bridge.equal(
                          @bridge.alternative(
                            @bridge.call(v_actual, "get", [v_key]),
                            () => @bridge.value(""),
                          ),
                          @bridge.alternative(
                            @bridge.get(
                              @bridge.get(v_binding, "output_hint"),
                              @bridge.text(v_field),
                            ),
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
          return Some(@bridge.null_value)
        }
        return Some(v_binding)
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.null_value
    }
    @bridge.missing
  })
}

///|
fn wire_same_captured_binding(
  bindings : @bridge.V,
  v_same_captured_binding : Ref[@bridge.V],
) -> Unit {
  v_same_captured_binding.val = @bridge.value((
    v_left : @bridge.V,
    v_right : @bridge.V,
  ) => {
    return @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
      @bridge.and_then(
        @bridge.and_then(@bridge.and_then(v_left, () => v_right), () => {
          @bridge.call(
            @bridge.list([
              @bridge.value("binding_key"),
              @bridge.value("generation"),
              @bridge.value("workspace_id"),
              @bridge.value("book_root"),
              @bridge.value("session_id"),
              @bridge.value("original_command_id"),
              @bridge.value("task_id"),
              @bridge.value("run_id"),
              @bridge.value("target_query"),
            ]),
            "every",
            [
              @bridge.value((v_key : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_left, @bridge.text(v_key)),
                    @bridge.get(v_right, @bridge.text(v_key)),
                  ),
                )
              }),
            ],
          )
        }),
        () => {
          @bridge.call(
            @bridge.list([
              @bridge.value("command_id"),
              @bridge.value("path"),
              @bridge.value("evidence_id"),
            ]),
            "every",
            [
              @bridge.value((v_key : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.alternative(
                      @bridge.get(
                        @bridge.get(v_left, "output_hint"),
                        @bridge.text(v_key),
                      ),
                      () => @bridge.value(""),
                    ),
                    @bridge.alternative(
                      @bridge.get(
                        @bridge.get(v_right, "output_hint"),
                        @bridge.text(v_key),
                      ),
                      () => @bridge.value(""),
                    ),
                  ),
                )
              }),
            ],
          )
        },
      ),
    ])
  })
}

///|
fn wire_captured_learning_is_current(
  v_captured_learning_is_current : Ref[@bridge.V],
  v_captured_learning : Ref[@bridge.V],
  v_same_captured_binding : Ref[@bridge.V],
  v_current_captured_work : Ref[@bridge.V],
) -> Unit {
  v_captured_learning_is_current.val = @bridge.value((v_context : @bridge.V) => {
    return @bridge.and_then(
      @bridge.value(@bridge.equal(v_context, v_captured_learning.val)),
      () => {
        @bridge.invoke(v_same_captured_binding.val, [
          @bridge.get(v_context, "binding"),
          @bridge.invoke(v_current_captured_work.val, []),
        ])
      },
    )
  })
}

///|
fn wire_captured_learning_source(
  bindings : @bridge.V,
  v_captured_learning_source : Ref[@bridge.V],
) -> Unit {
  v_captured_learning_source.val = @bridge.value((
    v_binding : @bridge.V,
    v_source : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_source)), () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.value(
                          @bridge.kind(@bridge.get(v_source, "command_id")),
                        ),
                        @bridge.value("string"),
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.get(v_source, "command_id"),
                          "trim",
                          [],
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(
                        @bridge.kind(@bridge.get(v_source, "turn_id")),
                      ),
                      @bridge.value("string"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_source, "turn_id"), "trim", []),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(@bridge.get(v_source, "content"))),
                  @bridge.value("string"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_source, "content"), "trim", []),
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    let v_identities : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.value("Workspace"),
        @bridge.get(v_binding, "workspace_id"),
      ]),
      @bridge.list([
        @bridge.value("Book root"),
        @bridge.get(v_binding, "book_root"),
      ]),
      @bridge.list([
        @bridge.value("Session"),
        @bridge.get(v_binding, "session_id"),
      ]),
      @bridge.list([
        @bridge.value("Original command"),
        @bridge.get(v_binding, "original_command_id"),
      ]),
      @bridge.list([
        @bridge.value("Source command"),
        @bridge.get(v_source, "command_id"),
      ]),
      @bridge.list([@bridge.value("Turn"), @bridge.get(v_source, "turn_id")]),
      @bridge.list([@bridge.value("Item"), @bridge.get(v_source, "item_id")]),
      @bridge.list([
        @bridge.value("Client turn"),
        @bridge.get(v_source, "client_turn_id"),
      ]),
      @bridge.list([
        @bridge.value("Conversation revision"),
        @bridge.get(v_source, "conversation_revision"),
      ]),
      @bridge.list([
        @bridge.value("Continuation"),
        @bridge.get(v_source, "continuation_id"),
      ]),
    ])
    if @bridge.truth(
        @bridge.call(v_identities, "some", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_14888 : @bridge.V = arg_0
            let v_value : @bridge.V = @bridge.get(group_14888, "1")
            @bridge.and_then(
              @bridge.value(!@bridge.loose_equal(v_value, @bridge.null_value)),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("string"),
                        @bridge.value("number"),
                      ]),
                      "includes",
                      [@bridge.value(@bridge.kind(v_value))],
                    ),
                  ),
                )
              },
            )
          }),
        ]),
      ) {
      return @bridge.null_value
    }
    let v_header : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.value("Captured work learning source\n"),
        @bridge.call(
          @bridge.call(
            @bridge.call(v_identities, "filter", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_15055 : @bridge.V = arg_0
                let v_value : @bridge.V = @bridge.get(group_15055, "1")
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.loose_equal(v_value, @bridge.null_value),
                  ),
                  () => {
                    @bridge.value(!@bridge.equal(v_value, @bridge.value("")))
                  },
                )
              }),
            ]),
            "map",
            [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_15110 : @bridge.V = arg_0
                let v_label : @bridge.V = @bridge.get(group_15110, "0")
                let v_value : @bridge.V = @bridge.get(group_15110, "1")
                @bridge.value(
                  "" +
                  @bridge.text(v_label) +
                  ": " +
                  @bridge.text(
                    @bridge.call(
                      @bridge.environment(bindings, "JSON"),
                      "stringify",
                      [v_value],
                    ),
                  ) +
                  "",
                )
              }),
            ],
          ),
          "join",
          [@bridge.value("\n")],
        ),
      ),
      @bridge.value("\n\nAnswer excerpt:\n"),
    )
    let v_marker : @bridge.V = @bridge.value(
      "\n[Answer excerpt truncated; source identity retained]",
    )
    let v_available : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(8000)) -
      @bridge.number(@bridge.get(v_header, "length")),
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(v_available, @bridge.get(v_marker, "length"), "<"),
        ),
      ) {
      return @bridge.null_value
    }
    let mut v_excerpt : @bridge.V = @bridge.get(v_source, "content")
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_excerpt, "length"), v_available, ">"),
        ),
      ) {
      ({
        v_excerpt = @bridge.add(
          @bridge.call(
            @bridge.call(v_excerpt, "slice", [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_available) -
                @bridge.number(@bridge.get(v_marker, "length")),
              ),
            ]),
            "replace",
            [
              @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                @bridge.value("[\\uD800-\\uDBFF]$"),
                @bridge.value(""),
              ]),
              @bridge.value(""),
            ],
          ),
          v_marker,
        )
        v_excerpt
      })
      |> ignore
    }
    return @bridge.add(v_header, v_excerpt)
  })
}

///|
fn wire_open_captured_learning(
  bindings : @bridge.V,
  v_open_captured_learning : Ref[@bridge.V],
  v_current_captured_work : Ref[@bridge.V],
  v_same_captured_binding : Ref[@bridge.V],
  v_captured_learning_source : Ref[@bridge.V],
  v_captured_learning_is_current : Ref[@bridge.V],
  v_captured_learning : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_load_captured_learning_proposals : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_open_captured_learning.val = @bridge.value((
    v_action : @bridge.V,
    v_value : @bridge.V,
  ) => {
    let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
    let mut v_payload : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_payload = @bridge.call(
            @bridge.environment(bindings, "JSON"),
            "parse",
            [v_value],
          )
          v_payload
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.missing
    }
    let v_binding : @bridge.V = @bridge.invoke(v_current_captured_work.val, [])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.invoke(v_same_captured_binding.val, [
              @bridge.get(v_payload, "binding"),
              v_binding,
            ]),
          ),
        ),
      ) {
      return @bridge.missing
    }
    v_source.val = if @bridge.truth(
        @bridge.value(
          @bridge.equal(v_action, @bridge.value("teach-captured-work")),
        ),
      ) {
      @bridge.invoke(v_captured_learning_source.val, [
        v_binding,
        @bridge.get(v_payload, "source"),
      ])
    } else {
      @bridge.value("")
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_source.val, @bridge.null_value)),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.invoke(v_captured_learning_is_current.val, [
              v_captured_learning.val,
            ]),
          ),
        ),
      ) {
      ({
        v_captured_learning.val = @bridge.object([
          ("binding", v_binding),
          ("open", @bridge.value(false)),
          (
            "drafts",
            @bridge.construct(@bridge.environment(bindings, "Map"), []),
          ),
          ("learning_draft", @bridge.null_value),
          ("learning_proposals", @bridge.list([])),
          ("learning_loaded_for", @bridge.value("")),
          ("learning_status", @bridge.value("")),
          ("request_generation", @bridge.value(0)),
          ("load_inflight", @bridge.value(false)),
          ("save_inflight", @bridge.value(false)),
          ("save_uncertain", @bridge.value(false)),
        ])
        v_captured_learning.val
      })
      |> ignore
    }
    let v_context : @bridge.V = v_captured_learning.val
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(v_source.val, () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_context, "save_inflight")),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_context, "save_uncertain")),
            )
          },
        ),
      ) {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_context, "drafts"), "has", [
                v_source.val,
              ]),
            ),
          ),
        ) {
        @bridge.call(@bridge.get(v_context, "drafts"), "set", [
          v_source.val,
          @bridge.object([
            ("kind", @bridge.value("knowledge")),
            ("detail", @bridge.value("")),
            ("source", v_source.val),
          ]),
        ])
        |> ignore
      }
      @bridge.put(
        v_context,
        "learning_draft",
        @bridge.call(@bridge.get(v_context, "drafts"), "get", [v_source.val]),
      )
      |> ignore
    }
    @bridge.put(v_context, "open", @bridge.value(true)) |> ignore
    @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
    |> ignore
    @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(false))
    |> ignore
    @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(false))
    |> ignore
    @bridge.invoke(v_load_captured_learning_proposals.val, [v_context])
    |> ignore
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
}

///|
fn wire_load_captured_learning_proposals(
  bindings : @bridge.V,
  v_load_captured_learning_proposals : Ref[@bridge.V],
  v_captured_learning_is_current : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_load_captured_learning_proposals.val = @bridge.value((
    v_context : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_reload : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_captured_learning_is_current.val, [v_context]),
                ),
              ),
              () => @bridge.get(v_context, "save_inflight"),
            ),
            () => @bridge.get(v_context, "load_inflight"),
          ),
          () => {
            @bridge.and_then(@bridge.value(!@bridge.truth(v_reload)), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_context, "learning_loaded_for"),
                  @bridge.get(@bridge.get(v_context, "binding"), "binding_key"),
                ),
              )
            })
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_workspace_id : @bridge.V = @bridge.get(
      @bridge.get(v_context, "binding"),
      "workspace_id",
    )
    let v_generation : @bridge.V = @bridge.put(
      v_context,
      "request_generation",
      @bridge.add(
        @bridge.get(v_context, "request_generation"),
        @bridge.value(1),
      ),
    )
    @bridge.put(v_context, "load_inflight", @bridge.value(true)) |> ignore
    @bridge.put(
      v_context,
      "learning_loaded_for",
      @bridge.get(@bridge.get(v_context, "binding"), "binding_key"),
    )
    |> ignore
    @bridge.put(
      v_context,
      "learning_status",
      @bridge.value("Loading learning…"),
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value(
              "/api/learning-proposals?workspace_id=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_workspace_id],
                ),
              ) +
              "",
            ),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("load failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_payload : @bridge.V) => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_captured_learning_is_current.val, [
                        v_context,
                      ]),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        v_generation,
                        @bridge.get(v_context, "request_generation"),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_payload, "workspace_id"),
                      v_workspace_id,
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.environment(bindings, "Array"),
                          "isArray",
                          [@bridge.get(v_payload, "proposals")],
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.throw_error(
                @bridge.construct(@bridge.environment(bindings, "Error"), [
                  @bridge.value("invalid learning response"),
                ]),
              )
            }
            @bridge.put(v_context, "load_inflight", @bridge.value(false))
            |> ignore
            @bridge.put(
              v_context,
              "learning_proposals",
              @bridge.call(@bridge.get(v_payload, "proposals"), "filter", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "workspace_id"),
                          v_workspace_id,
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.value(
                              @bridge.kind(@bridge.get(v_item, "id")),
                            ),
                            @bridge.value("string"),
                          ),
                        )
                      },
                    ),
                    () => @bridge.get(v_item, "id"),
                  )
                }),
              ]),
            )
            |> ignore
            @bridge.put(v_context, "learning_status", @bridge.value(""))
            |> ignore
            if @bridge.truth(@bridge.get(v_context, "save_uncertain")) {
              let v_draft : @bridge.V = @bridge.get(v_context, "learning_draft")
              let v_found : @bridge.V = @bridge.and_then(v_draft, () => {
                @bridge.call(
                  @bridge.get(v_context, "learning_proposals"),
                  "some",
                  [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_item, "kind"),
                              @bridge.get(v_draft, "kind"),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_item, "detail"),
                                @bridge.call(
                                  @bridge.get(v_draft, "detail"),
                                  "trim",
                                  [],
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_item, "source"),
                              @bridge.call(
                                @bridge.get(v_draft, "source"),
                                "trim",
                                [],
                              ),
                            ),
                          )
                        },
                      )
                    }),
                  ],
                )
              })
              if @bridge.truth(v_found) {
                @bridge.call(@bridge.get(v_context, "drafts"), "delete", [
                  @bridge.get(v_draft, "source"),
                ])
                |> ignore
                @bridge.put(v_context, "learning_draft", @bridge.null_value)
                |> ignore
              }
              @bridge.put(
                v_context,
                "learning_status",
                if @bridge.truth(v_found) {
                  @bridge.value(
                    "The previously submitted proposal is saved. Review it below.",
                  )
                } else {
                  @bridge.value(
                    "Learning reloaded. Check the saved proposals before retrying any unconfirmed save.",
                  )
                },
              )
              |> ignore
              @bridge.put(v_context, "save_uncertain", @bridge.value(false))
              |> ignore
            }
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_captured_learning_is_current.val, [
                      v_context,
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      v_generation,
                      @bridge.get(v_context, "request_generation"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(v_context, "load_inflight", @bridge.value(false))
          |> ignore
          @bridge.put(
            v_context,
            "learning_status",
            if @bridge.truth(@bridge.get(v_context, "save_uncertain")) {
              @bridge.value(
                "Save is still unconfirmed. Learning Review could not be loaded. Use Reload before retrying.",
              )
            } else {
              @bridge.value(
                "Learning Review could not be loaded. Use Reload to try again.",
              )
            },
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_save_captured_learning_proposal(
  bindings : @bridge.V,
  v_save_captured_learning_proposal : Ref[@bridge.V],
  v_captured_learning_is_current : Ref[@bridge.V],
  v_learning_proposal_transition : Ref[@bridge.V],
  v_learning_book_state : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_save_captured_learning_proposal.val = @bridge.value((
    v_context : @bridge.V,
    v_record : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_draft : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.null_value)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_captured_learning_is_current.val, [v_context]),
                ),
              ),
              () => @bridge.get(v_context, "load_inflight"),
            ),
            () => @bridge.get(v_context, "save_inflight"),
          ),
          () => @bridge.get(v_context, "save_uncertain"),
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_record, "action"),
            @bridge.value("propose"),
          ),
        ),
      ) {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_draft)), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_context, "learning_draft"),
                  v_draft,
                ),
              )
            }),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_record, "detail"), "trim", []),
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
    } else if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.get(v_context, "learning_proposals"), "some", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "id"),
                    @bridge.get(v_record, "id"),
                  ),
                )
              }),
            ]),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_workspace_id : @bridge.V = @bridge.get(
      @bridge.get(v_context, "binding"),
      "workspace_id",
    )
    let v_generation : @bridge.V = @bridge.put(
      v_context,
      "request_generation",
      @bridge.add(
        @bridge.get(v_context, "request_generation"),
        @bridge.value(1),
      ),
    )
    @bridge.put(v_context, "save_inflight", @bridge.value(true)) |> ignore
    @bridge.put(
      v_context,
      "learning_status",
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_record, "action"),
              @bridge.value("propose"),
            ),
          ),
        ) {
        @bridge.value("Saving proposal…")
      } else {
        @bridge.value("Saving decision…")
      },
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value("/api/learning-proposals"),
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
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    {
                      let object_19704 = @bridge.object([])
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_19704, v_record],
                      )
                      |> ignore
                      @bridge.put(object_19704, "workspace_id", v_workspace_id)
                      |> ignore
                      object_19704
                    },
                  ],
                ),
              ),
            ]),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("save failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_saved : @bridge.V) => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.invoke(v_captured_learning_is_current.val, [
                        v_context,
                      ]),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        v_generation,
                        @bridge.get(v_context, "request_generation"),
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            let v_expected_status : @bridge.V = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "action"),
                    @bridge.value("propose"),
                  ),
                ),
              ) {
              @bridge.value("proposed")
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "action"),
                    @bridge.value("reject"),
                  ),
                ),
              ) {
              @bridge.value("rejected")
            } else {
              @bridge.value("accepted")
            }
            let v_matches_submitted : @bridge.V = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "action"),
                    @bridge.value("propose"),
                  ),
                ),
              ) {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_saved, "kind"),
                      @bridge.get(v_record, "kind"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_saved, "detail"),
                        @bridge.call(@bridge.get(v_record, "detail"), "trim", []),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_saved, "source"),
                      @bridge.call(
                        @bridge.invoke(
                          @bridge.environment(bindings, "String"),
                          [
                            @bridge.alternative(
                              @bridge.get(v_record, "source"),
                              () => @bridge.value(""),
                            ),
                          ],
                        ),
                        "trim",
                        [],
                      ),
                    ),
                  )
                },
              )
            } else {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_saved, "id"),
                  @bridge.get(v_record, "id"),
                ),
              )
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.value(
                              @bridge.kind(@bridge.get(v_saved, "id")),
                            ),
                            @bridge.value("string"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(@bridge.get(v_saved, "id"), "trim", []),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_saved, "workspace_id"),
                            v_workspace_id,
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_saved, "status"),
                          v_expected_status,
                        ),
                      )
                    },
                  ),
                  () => @bridge.value(!@bridge.truth(v_matches_submitted)),
                ),
              ) {
              return @bridge.throw_error(
                @bridge.construct(@bridge.environment(bindings, "Error"), [
                  @bridge.value("invalid learning response"),
                ]),
              )
            }
            @bridge.put(v_context, "save_inflight", @bridge.value(false))
            |> ignore
            @bridge.put(
              v_context,
              "learning_proposals",
              @bridge.invoke(v_learning_proposal_transition.val, [
                @bridge.get(v_context, "learning_proposals"),
                v_saved,
              ]),
            )
            |> ignore
            if @bridge.truth(
                @bridge.and_then(v_draft, () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_context, "learning_draft"),
                      v_draft,
                    ),
                  )
                }),
              ) {
              @bridge.call(@bridge.get(v_context, "drafts"), "delete", [
                @bridge.get(v_draft, "source"),
              ])
              |> ignore
              @bridge.put(v_context, "learning_draft", @bridge.null_value)
              |> ignore
            }
            @bridge.put(
              v_context,
              "learning_status",
              @bridge.get(
                @bridge.invoke(v_learning_book_state.val, [v_saved]),
                "message",
              ),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_captured_learning_is_current.val, [
                      v_context,
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      v_generation,
                      @bridge.get(v_context, "request_generation"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(v_context, "save_inflight", @bridge.value(false))
          |> ignore
          @bridge.put(v_context, "save_uncertain", @bridge.value(true))
          |> ignore
          @bridge.put(
            v_context,
            "learning_status",
            @bridge.value(
              "Save could not be confirmed. Your draft is kept. Use Reload to check saved proposals before retrying; nothing is automatically resubmitted.",
            ),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
}

///|
fn wire_emit_captured_learning(
  v_emit_captured_learning : Ref[@bridge.V],
  v_captured_learning : Ref[@bridge.V],
  v_captured_learning_is_current : Ref[@bridge.V],
  v_load_captured_learning_proposals : Ref[@bridge.V],
  v_save_captured_learning_proposal : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_emit_captured_learning.val = @bridge.value((
    v_action : @bridge.V,
    v_binding_key : @bridge.V,
    v_id : @bridge.V,
  ) => {
    let v_context : @bridge.V = v_captured_learning.val
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.invoke(v_captured_learning_is_current.val, [v_context]),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_context, "binding"), "binding_key"),
                v_binding_key,
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(v_action, @bridge.value("captured-learning-close")),
        ),
      ) {
      @bridge.put(v_context, "open", @bridge.value(false)) |> ignore
    } else if @bridge.truth(@bridge.get(v_context, "save_inflight")) {
      return @bridge.missing
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(v_action, @bridge.value("captured-learning-cancel")),
        ),
      ) {
      if @bridge.truth(@bridge.get(v_context, "learning_draft")) {
        @bridge.call(@bridge.get(v_context, "drafts"), "delete", [
          @bridge.get(@bridge.get(v_context, "learning_draft"), "source"),
        ])
        |> ignore
      }
      @bridge.put(v_context, "learning_draft", @bridge.null_value) |> ignore
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(v_action, @bridge.value("captured-learning-reload")),
        ),
      ) {
      @bridge.invoke(v_load_captured_learning_proposals.val, [
        v_context,
        @bridge.value(true),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(v_action, @bridge.value("captured-learning-new")),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_context, "save_uncertain")),
            )
          },
        ),
      ) {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_context, "drafts"), "has", [
                @bridge.value(""),
              ]),
            ),
          ),
        ) {
        @bridge.call(@bridge.get(v_context, "drafts"), "set", [
          @bridge.value(""),
          @bridge.object([
            ("kind", @bridge.value("preference")),
            ("detail", @bridge.value("")),
            ("source", @bridge.value("")),
          ]),
        ])
        |> ignore
      }
      @bridge.put(
        v_context,
        "learning_draft",
        @bridge.call(@bridge.get(v_context, "drafts"), "get", [
          @bridge.value(""),
        ]),
      )
      |> ignore
    } else if @bridge.truth(
        @bridge.call(
          @bridge.list([
            @bridge.value("captured-learning-accept"),
            @bridge.value("captured-learning-reject"),
            @bridge.value("captured-learning-persist"),
          ]),
          "includes",
          [v_action],
        ),
      ) {
      @bridge.invoke(v_save_captured_learning_proposal.val, [
        v_context,
        @bridge.object([
          (
            "action",
            @bridge.call(v_action, "replace", [
              @bridge.value("captured-learning-"),
              @bridge.value(""),
            ]),
          ),
          ("id", v_id),
        ]),
      ])
      |> ignore
      return @bridge.missing
    }
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
}

///|
fn wire_task_recipe_missing_fields(
  bindings : @bridge.V,
  v_task_recipe_missing_fields : Ref[@bridge.V],
) -> Unit {
  v_task_recipe_missing_fields.val = @bridge.value((
    v_recipe : @bridge.V,
    v_inputs : @bridge.V,
  ) => {
    return @bridge.call(
      @bridge.call(
        @bridge.alternative(@bridge.get(v_recipe, "fields"), () => {
          @bridge.list([])
        }),
        "filter",
        [
          @bridge.value((v_field : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_field, "required"),
                  @bridge.value(true),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.invoke(@bridge.environment(bindings, "String"), [
                        @bridge.alternative(
                          @bridge.get(
                            v_inputs,
                            @bridge.text(@bridge.get(v_field, "key")),
                          ),
                          () => @bridge.value(""),
                        ),
                      ]),
                      "trim",
                      [],
                    ),
                  ),
                )
              },
            )
          }),
        ],
      ),
      "map",
      [@bridge.value((v_field : @bridge.V) => @bridge.get(v_field, "key"))],
    )
  })
}

///|
fn wire_source_subscription_transition(
  bindings : @bridge.V,
  v_source_subscription_transition : Ref[@bridge.V],
) -> Unit {
  v_source_subscription_transition.val = @bridge.value((
    v_records : @bridge.V,
    v_updated : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_updated, "id"))),
      ) {
      return v_records
    }
    return @bridge.list(
      @bridge.spread([
        @bridge.list([v_updated]),
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.call(v_records, "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(v_updated, "id"),
                ),
              )
            }),
          ]),
        ]),
      ]),
    )
  })
}

///|
fn wire_source_subscription_counts(
  bindings : @bridge.V,
  v_source_subscription_counts : Ref[@bridge.V],
) -> Unit {
  v_source_subscription_counts.val = @bridge.value((v_records : @bridge.V) => {
    return @bridge.call(v_records, "reduce", [
      @bridge.value((v_counts : @bridge.V, v_item : @bridge.V) => {
        let object_22846 = @bridge.object([])
        @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
          object_22846, v_counts,
        ])
        |> ignore
        @bridge.put(
          object_22846,
          @bridge.text(@bridge.get(v_item, "status")),
          @bridge.add(
            @bridge.alternative(
              @bridge.get(v_counts, @bridge.text(@bridge.get(v_item, "status"))),
              () => @bridge.value(0),
            ),
            @bridge.value(1),
          ),
        )
        |> ignore
        object_22846
      }),
      @bridge.object([
        ("active", @bridge.value(0)),
        ("needs_setup", @bridge.value(0)),
      ]),
    ])
  })
}

///|
fn wire_should_restore_document_thread(
  bindings : @bridge.V,
  v_should_restore_document_thread : Ref[@bridge.V],
) -> Unit {
  v_should_restore_document_thread.val = @bridge.value((
    v_task_id : @bridge.V,
    v_chat_count : @bridge.V,
    v_already_handled : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_draft_prompt : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value("")
    })
    let v_has_draft_context : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value(false)
    })
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.invoke(@bridge.environment(bindings, "String"), [
                    @bridge.alternative(v_task_id, () => @bridge.value("")),
                  ]),
                  "trim",
                  [],
                ),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.invoke(@bridge.environment(bindings, "Number"), [
                    v_chat_count,
                  ]),
                  @bridge.value(0),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(v_already_handled, @bridge.value(true)),
            )
          },
        ),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.invoke(@bridge.environment(bindings, "String"), [
                  @bridge.alternative(v_draft_prompt, () => @bridge.value("")),
                ]),
                "trim",
                [],
              ),
            ),
          )
        },
      ),
      () => {
        @bridge.value(!@bridge.equal(v_has_draft_context, @bridge.value(true)))
      },
    )
  })
}

///|
fn wire_review_room_projection(
  bindings : @bridge.V,
  v_review_room_projection : Ref[@bridge.V],
) -> Unit {
  v_review_room_projection.val = @bridge.value((
    v_records : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_supplied_participants : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.list([])
    })
    let v_threads : @bridge.V = @bridge.call(v_records, "filter", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_item, "kind"), @bridge.value("thread")),
        )
      }),
    ])
    let v_participants : @bridge.V = @bridge.list([])
    for
      item_23396 in @bridge.entries(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              v_supplied_participants,
            ]),
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              @bridge.call(v_records, "flatMap", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.list([
                    @bridge.get(v_item, "author"),
                    @bridge.get(v_item, "assigned_to"),
                  ])
                }),
              ]),
            ]),
          ]),
        ),
      ) {
      let v_value : @bridge.V = item_23396
      let v_participant : @bridge.V = @bridge.call(
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(v_value, () => @bridge.value("")),
        ]),
        "trim",
        [],
      )
      if @bridge.truth(
          @bridge.and_then(v_participant, () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_participants, "includes", [v_participant]),
              ),
            )
          }),
        ) {
        @bridge.call(v_participants, "push", [v_participant]) |> ignore
      }
    }
    return @bridge.object([
      ("participants", v_participants),
      (
        "threads",
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              @bridge.call(v_threads, "filter", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "pinned"),
                      @bridge.value(true),
                    ),
                  )
                }),
              ]),
            ]),
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              @bridge.call(v_threads, "filter", [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_item, "pinned"),
                      @bridge.value(true),
                    ),
                  )
                }),
              ]),
            ]),
          ]),
        ),
      ),
    ])
  })
}

///|
fn wire_review_package_from_state(
  bindings : @bridge.V,
  v_review_package_from_state : Ref[@bridge.V],
  v_review_room_projection : Ref[@bridge.V],
  v__review_package_max_conversation_entries : Ref[@bridge.V],
  v__review_package_entry_max_chars : Ref[@bridge.V],
  v_bounded_text : Ref[@bridge.V],
) -> Unit {
  v_review_package_from_state.val = @bridge.value((
    v_state : @bridge.V,
    v_records : @bridge.V,
    v_evidence : @bridge.V,
    v_prepared_at : @bridge.V,
  ) => {
    let v_room : @bridge.V = @bridge.invoke(v_review_room_projection.val, [
      v_records,
    ])
    let v_replies : @bridge.V = @bridge.call(v_records, "filter", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_item, "kind"), @bridge.value("reply")),
        )
      }),
    ])
    return @bridge.object([
      ("contract", @bridge.value("moondesk.review-package.v1")),
      (
        "title",
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.alternative(@bridge.get(v_state, "workspace"), () => {
              @bridge.value("MoonDesk workspace")
            }),
          ) +
          " — Review Package",
        ),
      ),
      (
        "workspace",
        @bridge.alternative(@bridge.get(v_state, "workspace"), () => {
          @bridge.value("MoonDesk workspace")
        }),
      ),
      (
        "document",
        @bridge.alternative(@bridge.get(v_state, "selected_document"), () => {
          @bridge.value("")
        }),
      ),
      ("prepared_at", v_prepared_at),
      (
        "conversation",
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.alternative(@bridge.get(v_state, "chat"), () => {
                @bridge.list([])
              }),
              "filter",
              [
                @bridge.value((v_entry : @bridge.V) => {
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "role"),
                        @bridge.value("user"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_entry, "role"),
                          @bridge.value("assistant"),
                        ),
                      )
                    },
                  )
                }),
              ],
            ),
            "slice",
            [
              @bridge.value(
                -@bridge.number(v__review_package_max_conversation_entries.val),
              ),
            ],
          ),
          "map",
          [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.object([
                ("role", @bridge.get(v_entry, "role")),
                (
                  "content",
                  @bridge.call(
                    @bridge.invoke(@bridge.environment(bindings, "String"), [
                      @bridge.alternative(@bridge.get(v_entry, "content"), () => {
                        @bridge.value("")
                      }),
                    ]),
                    "slice",
                    [@bridge.value(0), v__review_package_entry_max_chars.val],
                  ),
                ),
              ])
            }),
          ],
        ),
      ),
      (
        "discussions",
        @bridge.call(@bridge.get(v_room, "threads"), "map", [
          @bridge.value((v_thread : @bridge.V) => {
            @bridge.object([
              ("id", @bridge.get(v_thread, "id")),
              (
                "anchor",
                @bridge.alternative(@bridge.get(v_thread, "anchor_label"), () => {
                  @bridge.value("Document")
                }),
              ),
              (
                "detail",
                @bridge.invoke(v_bounded_text.val, [
                  @bridge.get(v_thread, "detail"),
                  v__review_package_entry_max_chars.val,
                ]),
              ),
              (
                "assigned_to",
                @bridge.alternative(@bridge.get(v_thread, "assigned_to"), () => {
                  @bridge.value("")
                }),
              ),
              (
                "status",
                @bridge.alternative(@bridge.get(v_thread, "status"), () => {
                  @bridge.value("open")
                }),
              ),
              (
                "pinned",
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_thread, "pinned"),
                    @bridge.value(true),
                  ),
                ),
              ),
              (
                "replies",
                @bridge.call(
                  @bridge.call(v_replies, "filter", [
                    @bridge.value((v_reply : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_reply, "thread_id"),
                          @bridge.get(v_thread, "id"),
                        ),
                      )
                    }),
                  ]),
                  "map",
                  [
                    @bridge.value((v_reply : @bridge.V) => {
                      @bridge.object([
                        (
                          "author",
                          @bridge.alternative(@bridge.get(v_reply, "author"), () => {
                            @bridge.value("Reply")
                          }),
                        ),
                        (
                          "detail",
                          @bridge.invoke(v_bounded_text.val, [
                            @bridge.get(v_reply, "detail"),
                            v__review_package_entry_max_chars.val,
                          ]),
                        ),
                      ])
                    }),
                  ],
                ),
              ),
            ])
          }),
        ]),
      ),
      (
        "evidence",
        @bridge.call(
          @bridge.alternative(v_evidence, () => @bridge.list([])),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.object([
                (
                  "label",
                  @bridge.invoke(v_bounded_text.val, [
                    @bridge.get(v_item, "label"),
                    @bridge.value(240),
                  ]),
                ),
                (
                  "type",
                  @bridge.alternative(@bridge.get(v_item, "type"), () => {
                    @bridge.value("source")
                  }),
                ),
                (
                  "value",
                  @bridge.invoke(v_bounded_text.val, [
                    @bridge.get(v_item, "value"),
                    @bridge.value(4096),
                  ]),
                ),
              ])
            }),
          ],
        ),
      ),
    ])
  })
}

///|
fn wire_html_escape(
  bindings : @bridge.V,
  v_html_escape : Ref[@bridge.V],
) -> Unit {
  v_html_escape.val = @bridge.value((v_value : @bridge.V) => {
    return @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.or_else(v_value, () => @bridge.value("")),
      ]),
      "replace",
      [
        @bridge.construct(@bridge.environment(bindings, "RegExp"), [
          @bridge.value("[&<>\"']"),
          @bridge.value("g"),
        ]),
        @bridge.value((v_character : @bridge.V) => {
          @bridge.get(
            @bridge.object([
              ("&", @bridge.value("&amp;")),
              ("<", @bridge.value("&lt;")),
              (">", @bridge.value("&gt;")),
              ("\"", @bridge.value("&quot;")),
              ("'", @bridge.value("&#39;")),
            ]),
            @bridge.text(v_character),
          )
        }),
      ],
    )
  })
}

///|
fn wire_review_package_html(
  bindings : @bridge.V,
  v_review_package_html : Ref[@bridge.V],
  v_html_escape : Ref[@bridge.V],
) -> Unit {
  v_review_package_html.val = @bridge.value((v_data : @bridge.V) => {
    let v_discussion : @bridge.V = @bridge.value((v_item : @bridge.V) => {
      @bridge.value(
        "<article class=\"discussion" +
        @bridge.text(
          if @bridge.truth(@bridge.get(v_item, "pinned")) {
            @bridge.value(" pinned")
          } else {
            @bridge.value("")
          },
        ) +
        "\"><div class=\"discussion-heading\"><strong>" +
        @bridge.text(
          @bridge.invoke(v_html_escape.val, [@bridge.get(v_item, "anchor")]),
        ) +
        "</strong><span>" +
        @bridge.text(
          if @bridge.truth(@bridge.get(v_item, "pinned")) {
            @bridge.value("Pinned decision")
          } else {
            @bridge.invoke(v_html_escape.val, [@bridge.get(v_item, "status")])
          },
        ) +
        "</span></div><p>" +
        @bridge.text(
          @bridge.invoke(v_html_escape.val, [@bridge.get(v_item, "detail")]),
        ) +
        "</p><div class=\"meta\">" +
        @bridge.text(
          if @bridge.truth(@bridge.get(v_item, "assigned_to")) {
            @bridge.value(
              "Assigned to " +
              @bridge.text(
                @bridge.invoke(v_html_escape.val, [
                  @bridge.get(v_item, "assigned_to"),
                ]),
              ) +
              " · ",
            )
          } else {
            @bridge.value("")
          },
        ) +
        "" +
        @bridge.text(
          @bridge.invoke(v_html_escape.val, [@bridge.get(v_item, "status")]),
        ) +
        "</div>" +
        @bridge.text(
          @bridge.call(
            @bridge.call(
              @bridge.alternative(@bridge.get(v_item, "replies"), () => {
                @bridge.list([])
              }),
              "map",
              [
                @bridge.value((v_reply : @bridge.V) => {
                  @bridge.value(
                    "<blockquote><strong>" +
                    @bridge.text(
                      @bridge.invoke(v_html_escape.val, [
                        @bridge.get(v_reply, "author"),
                      ]),
                    ) +
                    "</strong><br>" +
                    @bridge.text(
                      @bridge.invoke(v_html_escape.val, [
                        @bridge.get(v_reply, "detail"),
                      ]),
                    ) +
                    "</blockquote>",
                  )
                }),
              ],
            ),
            "join",
            [@bridge.value("")],
          ),
        ) +
        "</article>",
      )
    })
    let v_section : @bridge.V = @bridge.value((
      v_title : @bridge.V,
      v_rows : @bridge.V,
      v_render_row : @bridge.V,
    ) => {
      if @bridge.truth(@bridge.get(v_rows, "length")) {
        @bridge.value(
          "<section><h2>" +
          @bridge.text(@bridge.invoke(v_html_escape.val, [v_title])) +
          "</h2>" +
          @bridge.text(
            @bridge.call(@bridge.call(v_rows, "map", [v_render_row]), "join", [
              @bridge.value(""),
            ]),
          ) +
          "</section>",
        )
      } else {
        @bridge.value("")
      }
    })
    return @bridge.value(
      "<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width\"><title>" +
      @bridge.text(
        @bridge.invoke(v_html_escape.val, [@bridge.get(v_data, "title")]),
      ) +
      "</title><style>\nbody{font:15px/1.55 Inter,system-ui,sans-serif;max-width:900px;margin:0 auto;padding:46px 26px;color:#1f2937;background:#fff}header{border-bottom:2px solid #dbe4ee;padding-bottom:20px;margin-bottom:28px}h1{font-size:28px;margin:0 0 8px}h2{font-size:18px;margin-top:32px}.meta{color:#667085;font-size:12px}.discussion,.message,.evidence{padding:12px;border:1px solid #e0e7ef;border-radius:9px;margin:8px 0}.discussion.pinned{border-color:#8baacb;background:#f5f9fe}.discussion-heading{display:flex;justify-content:space-between;gap:12px}.discussion-heading span{color:#58708a;font-size:11px;font-weight:700}blockquote{margin:10px 0 0 18px;padding-left:10px;border-left:2px solid #cbd8e6}.user{background:#f3f7fd}@media print{body{padding:18px}}</style></head><body>\n<header><div class=\"meta\">MoonDesk Review Package · " +
      @bridge.text(
        @bridge.invoke(v_html_escape.val, [@bridge.get(v_data, "contract")]),
      ) +
      " · " +
      @bridge.text(
        @bridge.invoke(v_html_escape.val, [@bridge.get(v_data, "prepared_at")]),
      ) +
      "</div><h1>" +
      @bridge.text(
        @bridge.invoke(v_html_escape.val, [@bridge.get(v_data, "title")]),
      ) +
      "</h1><div class=\"meta\">Document: " +
      @bridge.text(
        @bridge.invoke(v_html_escape.val, [
          @bridge.alternative(@bridge.get(v_data, "document"), () => {
            @bridge.value("Workspace")
          }),
        ]),
      ) +
      "</div><p>Review the pinned decisions and open discussions. Return comments with the document anchor and discussion wording so they can be resolved in the MoonDesk Review Room.</p></header>\n" +
      @bridge.text(
        @bridge.invoke(v_section, [
          @bridge.value("Pinned decisions"),
          @bridge.method_if(@bridge.get(v_data, "discussions"), "filter", [
            @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "pinned")),
          ]),
          v_discussion,
        ]),
      ) +
      "\n" +
      @bridge.text(
        @bridge.invoke(v_section, [
          @bridge.value("Open discussions"),
          @bridge.method_if(@bridge.get(v_data, "discussions"), "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(!@bridge.truth(@bridge.get(v_item, "pinned")))
            }),
          ]),
          v_discussion,
        ]),
      ) +
      "\n" +
      @bridge.text(
        @bridge.invoke(v_section, [
          @bridge.value("Conversation excerpt"),
          @bridge.get(v_data, "conversation"),
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              "<article class=\"message " +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "role"),
                        @bridge.value("user"),
                      ),
                    ),
                  ) {
                  @bridge.value("user")
                } else {
                  @bridge.value("")
                },
              ) +
              "\"><strong>" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "role"),
                        @bridge.value("user"),
                      ),
                    ),
                  ) {
                  @bridge.value("You")
                } else {
                  @bridge.value("MoonDesk")
                },
              ) +
              "</strong><p>" +
              @bridge.text(
                @bridge.call(
                  @bridge.invoke(v_html_escape.val, [
                    @bridge.get(v_item, "content"),
                  ]),
                  "replace",
                  [
                    @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                      @bridge.value("\\n"),
                      @bridge.value("g"),
                    ]),
                    @bridge.value("<br>"),
                  ],
                ),
              ) +
              "</p></article>",
            )
          }),
        ]),
      ) +
      "\n" +
      @bridge.text(
        @bridge.invoke(v_section, [
          @bridge.value("Evidence"),
          @bridge.get(v_data, "evidence"),
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              "<div class=\"evidence\"><strong>" +
              @bridge.text(
                @bridge.invoke(v_html_escape.val, [@bridge.get(v_item, "label")]),
              ) +
              "</strong><div class=\"meta\">" +
              @bridge.text(
                @bridge.invoke(v_html_escape.val, [@bridge.get(v_item, "type")]),
              ) +
              " · " +
              @bridge.text(
                @bridge.invoke(v_html_escape.val, [@bridge.get(v_item, "value")]),
              ) +
              "</div></div>",
            )
          }),
        ]),
      ) +
      "\n</body></html>",
    )
  })
}

///|
fn wire_download_review_package(
  bindings : @bridge.V,
  v_download_review_package : Ref[@bridge.V],
  v_review_package_from_state : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_source_entries : Ref[@bridge.V],
  v_review_package_html : Ref[@bridge.V],
) -> Unit {
  v_download_review_package.val = @bridge.value(() => {
    let v_data : @bridge.V = @bridge.invoke(v_review_package_from_state.val, [
      v_server_state.val,
      @bridge.get(v_feature_state.val, "review_threads"),
      @bridge.invoke(v_source_entries.val, [v_server_state.val]),
      @bridge.call(
        @bridge.construct(@bridge.environment(bindings, "Date"), []),
        "toISOString",
        [],
      ),
    ])
    let v_blob : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "Blob"),
      [
        @bridge.list([@bridge.invoke(v_review_package_html.val, [v_data])]),
        @bridge.object([("type", @bridge.value("text/html;charset=utf-8"))]),
      ],
    )
    let v_url : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "URL"),
      "createObjectURL",
      [v_blob],
    )
    let v_link : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [@bridge.value("a")],
    )
    let v_stem : @bridge.V = @bridge.alternative(
      @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.invoke(@bridge.environment(bindings, "String"), [
              @bridge.alternative(@bridge.get(v_data, "workspace"), () => {
                @bridge.value("moondesk-review")
              }),
            ]),
            "toLowerCase",
            [],
          ),
          "replace",
          [
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value("[^a-z0-9]+"),
              @bridge.value("g"),
            ]),
            @bridge.value("-"),
          ],
        ),
        "replace",
        [
          @bridge.construct(@bridge.environment(bindings, "RegExp"), [
            @bridge.value("^-|-$"),
            @bridge.value("g"),
          ]),
          @bridge.value(""),
        ],
      ),
      () => @bridge.value("moondesk-review"),
    )
    @bridge.put(v_link, "href", v_url) |> ignore
    @bridge.put(
      v_link,
      "download",
      @bridge.value("" + @bridge.text(v_stem) + "-review-package.html"),
    )
    |> ignore
    @bridge.call(
      @bridge.get(@bridge.environment(bindings, "document"), "body"),
      "append",
      [v_link],
    )
    |> ignore
    @bridge.call(v_link, "click", []) |> ignore
    @bridge.invoke(@bridge.environment(bindings, "setTimeout"), [
      @bridge.value(() => {
        @bridge.call(v_link, "remove", []) |> ignore
        @bridge.call(@bridge.environment(bindings, "URL"), "revokeObjectURL", [
          v_url,
        ])
        |> ignore
        @bridge.missing
      }),
      @bridge.value(1000),
    ])
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_conversation_persistence_fingerprint(
  bindings : @bridge.V,
  v_conversation_persistence_fingerprint : Ref[@bridge.V],
) -> Unit {
  v_conversation_persistence_fingerprint.val = @bridge.value((
    v_task_id : @bridge.V,
    v_document_path : @bridge.V,
    v_status : @bridge.V,
    v_chat : @bridge.V,
  ) => {
    let v_content : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_last : @bridge.V = @bridge.alternative(
      @bridge.get(
        v_chat,
        @bridge.text(
          @bridge.value(
            @bridge.number(@bridge.get(v_chat, "length")) -
            @bridge.number(@bridge.value(1)),
          ),
        ),
      ),
      () => @bridge.object([]),
    )
    v_content.val = @bridge.invoke(@bridge.environment(bindings, "String"), [
      @bridge.alternative(@bridge.get(v_last, "content"), () => {
        @bridge.value("")
      }),
    ])
    return @bridge.call(
      @bridge.list([
        v_task_id,
        v_document_path,
        v_status,
        @bridge.get(v_chat, "length"),
        @bridge.alternative(@bridge.get(v_last, "role"), () => @bridge.value("")),
        @bridge.get(v_content.val, "length"),
        @bridge.call(v_content.val, "slice", [
          @bridge.value(0),
          @bridge.value(32),
        ]),
        @bridge.call(v_content.val, "slice", [
          @bridge.value(-@bridge.number(@bridge.value(64))),
        ]),
      ]),
      "join",
      [@bridge.value("|")],
    )
  })
}

///|
fn wire_chat_projection_fingerprint(
  bindings : @bridge.V,
  v_chat_projection_fingerprint : Ref[@bridge.V],
) -> Unit {
  v_chat_projection_fingerprint.val = @bridge.value((v_state : @bridge.V) => {
    return @bridge.call(
      @bridge.list([
        @bridge.alternative(@bridge.get(v_state, "task_id"), () => {
          @bridge.value("")
        }),
        @bridge.alternative(
          @bridge.invoke(@bridge.environment(bindings, "Number"), [
            @bridge.get(v_state, "chat_count"),
          ]),
          () => @bridge.value(0),
        ),
        @bridge.alternative(@bridge.get(v_state, "chat_revision"), () => {
          @bridge.value("")
        }),
        @bridge.alternative(@bridge.get(v_state, "chat_tail_role"), () => {
          @bridge.value("")
        }),
        @bridge.alternative(
          @bridge.invoke(@bridge.environment(bindings, "Number"), [
            @bridge.get(v_state, "chat_tail_bytes"),
          ]),
          () => @bridge.value(0),
        ),
      ]),
      "join",
      [@bridge.value("|")],
    )
  })
}

///|
fn wire_has_non_whitespace_text(
  v_has_non_whitespace_text : Ref[@bridge.V],
) -> Unit {
  v_has_non_whitespace_text.val = @bridge.value((v_content : @bridge.V) => {
    return @bridge.alternative(
      @bridge.and_then(
        @bridge.value(@bridge.compare(v_content, @bridge.value("!"), ">=")),
        () => @bridge.value(@bridge.compare(v_content, @bridge.value(""), "<")),
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.get(@bridge.call(v_content, "trim", []), "length"),
            @bridge.value(0),
            ">",
          ),
        )
      },
    )
  })
  // an edit, even when the same book already has a local conversation cache.
}

///|
fn wire_chat_projection_ready(v_chat_projection_ready : Ref[@bridge.V]) -> Unit {
  v_chat_projection_ready.val = @bridge.value((
    v_state : @bridge.V,
    v_thread : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_state, "workspace_mode"),
            @bridge.value("Wiki"),
          ),
        ),
      ) {
      return @bridge.value(true)
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_thread))) {
      return @bridge.and_then(
        @bridge.value(!@bridge.truth(@bridge.get(v_state, "chat_count"))),
        () => @bridge.value(!@bridge.truth(@bridge.get(v_state, "task_id"))),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.get(v_thread, "dataset"), "chatProjection"),
            @bridge.get(v_state, "chat_projection_key"),
          ),
        ),
      ) {
      return @bridge.value(false)
    }
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_state, "chat_count"))),
      ) {
      return @bridge.value(
        !@bridge.truth(@bridge.get(@bridge.get(v_thread, "children"), "length")),
      )
    }
    return @bridge.alternative(
      @bridge.value(
        @bridge.compare(
          @bridge.get(@bridge.get(v_thread, "children"), "length"),
          @bridge.value(0),
          ">",
        ),
      ),
      () => {
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(@bridge.get(v_state, "chat_count"), @bridge.value(1)),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_state, "chat_tail_bytes")),
            )
          },
        )
      },
    )
  })
}

///|
fn wire_chat_entry_from_node(
  bindings : @bridge.V,
  v_chat_entry_from_node : Ref[@bridge.V],
  v_has_non_whitespace_text : Ref[@bridge.V],
) -> Unit {
  v_chat_entry_from_node.val = @bridge.value((v_node : @bridge.V) => {
    let v_role : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_content : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_node],
            ),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.call(@bridge.get(v_node, "classList"), "contains", [
            @bridge.value("wiki-chat-fragment"),
          ]),
          () => {
            @bridge.and_then(
              @bridge.get(@bridge.get(v_node, "dataset"), "kind"),
              () => @bridge.get(@bridge.get(v_node, "dataset"), "payload"),
            )
          },
        ),
      ) {
      let v_role : @bridge.V = @bridge.call(
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(
            @bridge.get(@bridge.get(v_node, "dataset"), "kind"),
            () => @bridge.value(""),
          ),
        ]),
        "trim",
        [],
      )
      let v_content : @bridge.V = @bridge.invoke(
        @bridge.environment(bindings, "String"),
        [
          @bridge.alternative(
            @bridge.get(@bridge.get(v_node, "dataset"), "payload"),
            () => @bridge.value(""),
          ),
        ],
      )
      return if @bridge.truth(@bridge.and_then(v_role, () => v_content)) {
        @bridge.object([("role", v_role), ("content", v_content)])
      } else {
        @bridge.null_value
      }
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.get(v_node, "classList"), "contains", [
              @bridge.value("wiki-chat-message"),
            ]),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    v_role.val = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(
          @bridge.get(@bridge.get(v_node, "dataset"), "chatRole"),
          () => @bridge.value(""),
        ),
      ]),
      "trim",
      [],
    )
    v_content.val = @bridge.alternative(
      @bridge.alternative(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_node, "dataset"), "markdownRaw"),
          () => {
            @bridge.get(
              @bridge.call(v_node, "querySelector", [
                @bridge.value(":scope > .wiki-chat-markdown"),
              ]),
              "textContent",
            )
          },
        ),
        () => {
          @bridge.get(
            @bridge.call(v_node, "querySelector", [@bridge.value(":scope > p")]),
            "textContent",
          )
        },
      ),
      () => @bridge.value(""),
    )
    return if @bridge.truth(
        @bridge.and_then(v_role.val, () => {
          @bridge.invoke(v_has_non_whitespace_text.val, [v_content.val])
        }),
      ) {
      @bridge.object([("role", v_role.val), ("content", v_content.val)])
    } else {
      @bridge.null_value
    }
  })
}

///|
fn wire_project_chat_from_dom(
  bindings : @bridge.V,
  v_project_chat_from_dom : Ref[@bridge.V],
  v_chat_projection_fingerprint : Ref[@bridge.V],
  v_chat_entry_from_node : Ref[@bridge.V],
) -> Unit {
  v_project_chat_from_dom.val = @bridge.value((
    v_state : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_previous_chat : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.list([])
    })
    let v_previous_fingerprint : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("")
    })
    let v_fingerprint : @bridge.V = @bridge.invoke(
      v_chat_projection_fingerprint.val,
      [v_state],
    )
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_fingerprint, v_previous_fingerprint)),
      ) {
      return v_previous_chat
    }
    let v_thread : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value("[data-testid=\"wiki-chat-thread\"]")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_thread],
            ),
          ),
        ),
      ) {
      return v_previous_chat
    }
    // A streaming revision changes the final message. Avoid copying and
    // classifying every child before reading it. The caller scopes history
    // to the same task. Mixed threads still use the filtered path below.
    let children = @bridge.get(v_thread, "children")
    let count = @bridge.get(v_previous_chat, "length")
    if @bridge.truth(count) &&
      @bridge.equal(
        @bridge.get(v_state, "chat_tail_role"),
        @bridge.value("assistant-stream"),
      ) &&
      @bridge.equal(count, @bridge.get(v_state, "chat_count")) &&
      @bridge.equal(count, @bridge.get(children, "length")) {
      let last : Int32 = count.cast()
      let node = children.get_with_index(last - 1)
      if @bridge.equal(
          @bridge.get(@bridge.get(node, "dataset"), "chatRole"),
          @bridge.value("assistant-stream"),
        ) {
        let entry = @bridge.invoke(v_chat_entry_from_node.val, [node])
        if !@bridge.truth(entry) {
          return v_previous_chat
        }
        let next = @bridge.call(v_previous_chat, "slice", [])
        next.set_with_index(last - 1, entry)
        return next
      }
    }
    let v_nodes : @bridge.V = @bridge.call(
      @bridge.call(@bridge.environment(bindings, "Array"), "from", [children]),
      "filter",
      [
        @bridge.value((v_node : @bridge.V) => {
          @bridge.alternative(
            @bridge.alternative(
              @bridge.method_if(@bridge.get(v_node, "classList"), "contains", [
                @bridge.value("wiki-chat-message"),
              ]),
              () => {
                @bridge.method_if(
                  @bridge.get(v_node, "classList"),
                  "contains",
                  [@bridge.value("wiki-chat-fragment")],
                )
              },
            ),
            () => {
              @bridge.and_then(
                @bridge.get(@bridge.get(v_node, "dataset"), "kind"),
                () => @bridge.get(@bridge.get(v_node, "dataset"), "payload"),
              )
            },
          )
        }),
      ],
    )
    let v_expected_count : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "Math"),
      "max",
      [
        @bridge.value(0),
        @bridge.alternative(
          @bridge.invoke(@bridge.environment(bindings, "Number"), [
            @bridge.get(v_state, "chat_count"),
          ]),
          () => @bridge.value(0),
        ),
      ],
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                v_expected_count,
                @bridge.get(v_previous_chat, "length"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_nodes, "length"), v_expected_count),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(v_expected_count, @bridge.value(0), ">"),
            )
          },
        ),
      ) {
      let v_tail : @bridge.V = @bridge.invoke(v_chat_entry_from_node.val, [
        @bridge.call(v_nodes, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
      ])
      return if @bridge.truth(v_tail) {
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              @bridge.call(v_previous_chat, "slice", [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
            ]),
            @bridge.list([v_tail]),
          ]),
        )
      } else {
        v_previous_chat
      }
    }
    return @bridge.call(
      @bridge.call(v_nodes, "map", [v_chat_entry_from_node.val]),
      "filter",
      [@bridge.environment(bindings, "Boolean")],
    )
  })
}

///|
fn wire_typed_source_entries(
  bindings : @bridge.V,
  v_typed_source_entries : Ref[@bridge.V],
) -> Unit {
  v_typed_source_entries.val = @bridge.value((v_chat : @bridge.V) => {
    let v_sources : @bridge.V = @bridge.list([])
    for
      item_32251 in @bridge.entries(
        @bridge.call(
          @bridge.alternative(v_chat, () => @bridge.list([])),
          "entries",
          [],
        ),
      ) {
      let group_32262 : @bridge.V = item_32251
      let v_message_index : @bridge.V = @bridge.get(group_32262, "0")
      let v_entry : @bridge.V = @bridge.get(group_32262, "1")
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_entry, "role"),
                @bridge.value("source_ref"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_entry, "role"),
                  @bridge.value("artifact_ref"),
                ),
              )
            },
          ),
        ) {
        continue
      }
      let mut should_continue_32396 = false
      match
        @bridge.attempt(() => {
          let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_value : @bridge.V = @bridge.call(
            @bridge.environment(bindings, "JSON"),
            "parse",
            [
              @bridge.invoke(@bridge.environment(bindings, "String"), [
                @bridge.alternative(@bridge.get(v_entry, "content"), () => {
                  @bridge.value("")
                }),
              ]),
            ],
          )
          v_path.val = @bridge.invoke(@bridge.environment(bindings, "String"), [
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_value, "workspace_path"), () => {
                @bridge.get(v_value, "path")
              }),
              () => @bridge.value(""),
            ),
          ])
          if @bridge.truth(@bridge.value(!@bridge.truth(v_path.val))) {
            should_continue_32396 = true
            return None
          }
          @bridge.call(v_sources, "push", [
            @bridge.object([
              (
                "type",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "role"),
                        @bridge.value("artifact_ref"),
                      ),
                    ),
                  ) {
                  @bridge.value("artifact")
                } else {
                  @bridge.value("workspace")
                },
              ),
              (
                "label",
                @bridge.invoke(@bridge.environment(bindings, "String"), [
                  @bridge.alternative(
                    @bridge.alternative(@bridge.get(v_value, "label"), () => {
                      @bridge.call(
                        @bridge.call(v_path.val, "split", [@bridge.value("/")]),
                        "pop",
                        [],
                      )
                    }),
                    () => @bridge.value("Source"),
                  ),
                ]),
              ),
              ("value", v_path.val),
              (
                "location",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "role"),
                        @bridge.value("source_ref"),
                      ),
                    ),
                  ) {
                  v_value
                } else {
                  @bridge.null_value
                },
              ),
              ("message_index", v_message_index),
            ]),
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      if should_continue_32396 {
        continue
      }
    }
    return v_sources
  })
}

///|
fn wire_typed_location_label(
  bindings : @bridge.V,
  v_typed_location_label : Ref[@bridge.V],
) -> Unit {
  v_typed_location_label.val = @bridge.value((v_value : @bridge.V) => {
    let v_details : @bridge.V = @bridge.list([])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(@bridge.environment(bindings, "Number"), [
              @bridge.get(v_value, "page"),
            ]),
            @bridge.value(0),
            ">",
          ),
        ),
      ) {
      @bridge.call(v_details, "push", [
        @bridge.value(
          "page " +
          @bridge.text(
            @bridge.invoke(@bridge.environment(bindings, "Number"), [
              @bridge.get(v_value, "page"),
            ]),
          ) +
          "",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(@bridge.environment(bindings, "Number"), [
              @bridge.get(v_value, "slide"),
            ]),
            @bridge.value(0),
            ">",
          ),
        ),
      ) {
      @bridge.call(v_details, "push", [
        @bridge.value(
          "slide " +
          @bridge.text(
            @bridge.invoke(@bridge.environment(bindings, "Number"), [
              @bridge.get(v_value, "slide"),
            ]),
          ) +
          "",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_value, "sheet")) {
      @bridge.call(v_details, "push", [
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.get(v_value, "sheet"),
        ]),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_value, "cell_range")) {
      @bridge.call(v_details, "push", [
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.get(v_value, "cell_range"),
        ]),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_value, "section")) {
      @bridge.call(v_details, "push", [
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.get(v_value, "section"),
        ]),
      ])
      |> ignore
    }
    return @bridge.call(v_details, "join", [@bridge.value(" · ")])
  })
}

///|
fn wire_document_key(
  v_document_key : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
) -> Unit {
  v_document_key.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_state : @bridge.V = @bridge.defaulted(arg_0, () => v_server_state.val)
    return @bridge.value(
      "" +
      @bridge.text(
        @bridge.alternative(@bridge.get(v_state, "workspace_id"), () => {
          @bridge.value("workspace")
        }),
      ) +
      "::" +
      @bridge.text(
        @bridge.alternative(@bridge.get(v_state, "selected_document"), () => {
          @bridge.value("workspace")
        }),
      ) +
      "",
    )
  })
}

///|
fn wire_current_threads(
  bindings : @bridge.V,
  v_current_threads : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_server_threads_by_workspace : Ref[@bridge.V],
) -> Unit {
  v_current_threads.val = @bridge.value(() => {
    let v_workspace_id : @bridge.V = @bridge.alternative(
      @bridge.get(v_server_state.val, "workspace_id"),
      () => @bridge.value("workspace"),
    )
    let v_all : @bridge.V = @bridge.invoke(v_read_stored.val, [
      @bridge.get(v_storage_keys.val, "threads"),
      @bridge.object([]),
    ])
    let v_local : @bridge.V = if @bridge.truth(
        @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
          @bridge.get(v_all, @bridge.text(v_workspace_id)),
        ]),
      ) {
      @bridge.get(v_all, @bridge.text(v_workspace_id))
    } else {
      @bridge.list([])
    }
    if @bridge.truth(
        @bridge.call(v_server_threads_by_workspace.val, "has", [v_workspace_id]),
      ) {
      return @bridge.invoke(@bridge.get(bindings, "mergeTaskThreads"), [
        @bridge.call(v_server_threads_by_workspace.val, "get", [v_workspace_id]),
        v_local,
      ])
    }
    return v_local
  })
}

///|
fn wire_normalize_document_paths(
  bindings : @bridge.V,
  v_normalize_document_paths : Ref[@bridge.V],
) -> Unit {
  v_normalize_document_paths.val = @bridge.variadic(
    @bridge.value((v_sources : @bridge.V) => {
      let v_add : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_seen : @bridge.V = @bridge.construct(
        @bridge.environment(bindings, "Set"),
        [],
      )
      let v_out : @bridge.V = @bridge.list([])
      v_add.val = @bridge.value((v_value : @bridge.V) => {
        let v_clean : @bridge.V = @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "String"), [
            @bridge.alternative(v_value, () => @bridge.value("")),
          ]),
          "trim",
          [],
        )
        if @bridge.truth(
            @bridge.and_then(v_clean, () => {
              @bridge.value(
                !@bridge.truth(@bridge.call(v_seen, "has", [v_clean])),
              )
            }),
          ) {
          @bridge.call(v_seen, "add", [v_clean]) |> ignore
          @bridge.call(v_out, "push", [v_clean]) |> ignore
        }
        @bridge.missing
      })
      for item_34059 in @bridge.entries(v_sources) {
        let v_source : @bridge.V = item_34059
        if @bridge.truth(
            @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
              v_source,
            ]),
          ) {
          for item_34130 in @bridge.entries(v_source) {
            let v_item : @bridge.V = item_34130
            @bridge.invoke(v_add.val, [v_item]) |> ignore
          }
        } else if @bridge.truth(v_source) {
          @bridge.invoke(v_add.val, [v_source]) |> ignore
        }
      }
      return v_out
    }),
  )
}

///|
fn wire_artifact_paths_from_chat(
  bindings : @bridge.V,
  v_artifact_paths_from_chat : Ref[@bridge.V],
) -> Unit {
  v_artifact_paths_from_chat.val = @bridge.value((v_chat : @bridge.V) => {
    let v_out : @bridge.V = @bridge.list([])
    for
      item_34294 in @bridge.entries(
        if @bridge.truth(
            @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
              v_chat,
            ]),
          ) {
          v_chat
        } else {
          @bridge.list([])
        },
      ) {
      let v_entry : @bridge.V = item_34294
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_entry, "role"),
              @bridge.value("artifact_ref"),
            ),
          ),
        ) {
        continue
      }
      match
        @bridge.attempt(() => {
          let v_parsed : @bridge.V = @bridge.call(
            @bridge.environment(bindings, "JSON"),
            "parse",
            [
              @bridge.invoke(@bridge.environment(bindings, "String"), [
                @bridge.alternative(@bridge.get(v_entry, "content"), () => {
                  @bridge.value("{}")
                }),
              ]),
            ],
          )
          if @bridge.truth(@bridge.get(v_parsed, "path")) {
            @bridge.call(v_out, "push", [
              @bridge.invoke(@bridge.environment(bindings, "String"), [
                @bridge.get(v_parsed, "path"),
              ]),
            ])
            |> ignore
          }
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
    }
    return v_out
  })
}

///|
fn wire_thread_matches_document(
  bindings : @bridge.V,
  v_thread_matches_document : Ref[@bridge.V],
) -> Unit {
  v_thread_matches_document.val = @bridge.value((
    v_thread : @bridge.V,
    v_document_path : @bridge.V,
  ) => {
    let v_target : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(v_document_path, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_target))) {
      return @bridge.value(
        @bridge.equal(
          @bridge.alternative(@bridge.get(v_thread, "document"), () => {
            @bridge.value("")
          }),
          @bridge.value(""),
        ),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.alternative(@bridge.get(v_thread, "document"), () => {
              @bridge.value("")
            }),
            v_target,
          ),
        ),
      ) {
      return @bridge.value(true)
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
            @bridge.get(v_thread, "documents"),
          ]),
          () => {
            @bridge.call(@bridge.get(v_thread, "documents"), "includes", [
              v_target,
            ])
          },
        ),
      ) {
      return @bridge.value(true)
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
            @bridge.get(@bridge.get(v_thread, "position"), "files"),
          ]),
          () => {
            @bridge.call(
              @bridge.get(@bridge.get(v_thread, "position"), "files"),
              "includes",
              [v_target],
            )
          },
        ),
      ) {
      return @bridge.value(true)
    }
    return @bridge.value(false)
  })
}

///|
fn wire_normalize_server_thread(
  bindings : @bridge.V,
  v_normalize_server_thread : Ref[@bridge.V],
  v_normalize_document_paths : Ref[@bridge.V],
) -> Unit {
  v_normalize_server_thread.val = @bridge.value((v_record : @bridge.V) => {
    return @bridge.object([
      (
        "id",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_record, "conversation_id"), () => {
              @bridge.get(v_record, "id")
            }),
            () => @bridge.value(""),
          ),
        ]),
      ),
      (
        "title",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(@bridge.get(v_record, "title"), () => {
            @bridge.value("Document conversation")
          }),
        ]),
      ),
      (
        "document",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(@bridge.get(v_record, "document_path"), () => {
            @bridge.value("")
          }),
        ]),
      ),
      (
        "documents",
        @bridge.invoke(v_normalize_document_paths.val, [
          @bridge.get(v_record, "document_path"),
          @bridge.get(v_record, "document_paths"),
        ]),
      ),
      (
        "baseline",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(@bridge.get(v_record, "document_baseline"), () => {
            @bridge.value("")
          }),
        ]),
      ),
      (
        "updated_at",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.call(@bridge.environment(bindings, "Date"), "parse", [
              @bridge.alternative(@bridge.get(v_record, "updated_at"), () => {
                @bridge.value("")
              }),
            ]),
            () => {
              @bridge.invoke(@bridge.environment(bindings, "Number"), [
                @bridge.get(v_record, "updated_at"),
              ])
            },
          ),
          () => @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
        ),
      ),
      (
        "status",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(@bridge.get(v_record, "status"), () => {
            @bridge.value("ready")
          }),
        ]),
      ),
      (
        "archived",
        @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
          @bridge.get(v_record, "archived"),
        ]),
      ),
      (
        "revision",
        @bridge.alternative(
          @bridge.invoke(@bridge.environment(bindings, "Number"), [
            @bridge.get(v_record, "revision"),
          ]),
          () => @bridge.value(0),
        ),
      ),
      (
        "chat",
        if @bridge.truth(
            @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
              @bridge.get(v_record, "entries"),
            ]),
          ) {
          @bridge.get(v_record, "entries")
        } else {
          @bridge.list([])
        },
      ),
    ])
  })
}

///|
fn wire_load_server_threads(
  bindings : @bridge.V,
  v_load_server_threads : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_server_thread_loads : Ref[@bridge.V],
  v_normalize_server_thread : Ref[@bridge.V],
  v_server_threads_by_workspace : Ref[@bridge.V],
  v_restored_document_keys : Ref[@bridge.V],
  v_document_key : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_load_server_threads.val = @bridge.value(() => {
    let v_workspace_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
          @bridge.call(v_server_thread_loads.val, "has", [v_workspace_id])
        }),
      ) {
      return @bridge.missing
    }
    @bridge.call(v_server_thread_loads.val, "add", [v_workspace_id]) |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value(
              "/api/document-conversations?workspace_id=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_workspace_id],
                ),
              ) +
              "",
            ),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("conversation load failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_payload : @bridge.V) => {
            let v_records : @bridge.V = if @bridge.truth(
                @bridge.call(
                  @bridge.environment(bindings, "Array"),
                  "isArray",
                  [@bridge.get(v_payload, "conversations")],
                ),
              ) {
              @bridge.call(
                @bridge.call(@bridge.get(v_payload, "conversations"), "map", [
                  v_normalize_server_thread.val,
                ]),
                "filter",
                [
                  @bridge.value((v_thread : @bridge.V) => {
                    @bridge.get(v_thread, "id")
                  }),
                ],
              )
            } else {
              @bridge.list([])
            }
            @bridge.call(v_server_threads_by_workspace.val, "set", [
              v_workspace_id, v_records,
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_server_state.val, "workspace_id"),
                    v_workspace_id,
                  ),
                ),
              ) {
              @bridge.call(v_restored_document_keys.val, "delete", [
                @bridge.invoke(v_document_key.val, []),
              ])
              |> ignore
              @bridge.invoke(v_render.val, []) |> ignore
            }
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          @bridge.call(v_server_thread_loads.val, "delete", [v_workspace_id])
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_queue_server_conversation_write(
  bindings : @bridge.V,
  v_queue_server_conversation_write : Ref[@bridge.V],
  v_conversation_conflicts : Ref[@bridge.V],
  v_pending_conversation_writes : Ref[@bridge.V],
  v_pending_conversation_write_timer : Ref[@bridge.V],
  v_flush_conversation : Ref[@bridge.V],
) -> Unit {
  v_queue_server_conversation_write.val = @bridge.value((v_record : @bridge.V) => {
    let v_key : @bridge.V = @bridge.value(
      "" +
      @bridge.text(@bridge.get(v_record, "workspace_id")) +
      "::" +
      @bridge.text(@bridge.get(v_record, "conversation_id")) +
      "",
    )
    if @bridge.truth(@bridge.call(v_conversation_conflicts.val, "has", [v_key])) {
      return @bridge.missing
    }
    @bridge.call(v_pending_conversation_writes.val, "set", [v_key, v_record])
    |> ignore
    @bridge.call(@bridge.environment(bindings, "globalThis"), "clearTimeout", [
      v_pending_conversation_write_timer.val,
    ])
    |> ignore
    ({
      v_pending_conversation_write_timer.val = @bridge.call(
        @bridge.environment(bindings, "globalThis"),
        "setTimeout",
        [
          @bridge.value(() => {
            for
              item_36881 in @bridge.entries(
                @bridge.call(v_pending_conversation_writes.val, "keys", []),
              ) {
              let v_pending : @bridge.V = item_36881
              ({
                @bridge.invoke(v_flush_conversation.val, [v_pending]) |> ignore
                @bridge.missing
              })
              |> ignore
            }
            @bridge.missing
          }),
          @bridge.value(500),
        ],
      )
      v_pending_conversation_write_timer.val
    })
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_flush_conversation(
  bindings : @bridge.V,
  v_flush_conversation : Ref[@bridge.V],
  v_pending_conversation_writes : Ref[@bridge.V],
  v_writing_conversations : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_server_threads_by_workspace : Ref[@bridge.V],
  v_normalize_server_thread : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
  v_conversation_conflicts : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_flush_conversation.val = @bridge.value((v_key : @bridge.V) => {
    @bridge.promise(() => {
      let v_next : @bridge.V = @bridge.checked_call(
        v_pending_conversation_writes.val,
        "get",
        [v_key],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_next)), () => {
            @bridge.checked_call(v_writing_conversations.val, "has", [v_key])
          }),
        ) {
        return @bridge.missing
      }
      @bridge.checked_call(v_writing_conversations.val, "add", [v_key])
      |> ignore
      @bridge.checked_call(v_pending_conversation_writes.val, "delete", [v_key])
      |> ignore
      let v_workspace : @bridge.V = @bridge.get(v_next, "workspace_id")
      {
        defer {
          @bridge.checked_call(v_writing_conversations.val, "delete", [v_key])
          |> ignore
          if @bridge.truth(
              @bridge.checked_call(v_pending_conversation_writes.val, "has", [
                v_key,
              ]),
            ) {
            ({
              @bridge.checked_invoke(v_flush_conversation.val, [v_key])
              |> ignore
              @bridge.missing
            })
            |> ignore
          }
        }
        match
          @bridge.attempt_async(() => {
            let v_threads : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
                @bridge.value("/api/document-conversations"),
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
                      @bridge.environment(bindings, "JSON"),
                      "stringify",
                      [v_next],
                    ),
                  ),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_response, "status"),
                        @bridge.value(409),
                      ),
                    )
                  },
                ),
              ) {
              return Some(@bridge.missing)
            }
            let v_payload : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            let v_all : @bridge.V = @bridge.checked_invoke(v_read_stored.val, [
              @bridge.get(v_storage_keys.val, "threads"),
              @bridge.object([]),
            ])
            let v_local : @bridge.V = @bridge.alternative(
              @bridge.get(v_all, @bridge.text(v_workspace)),
              () => @bridge.list([]),
            )
            v_threads.val = @bridge.alternative(
              @bridge.checked_call(v_server_threads_by_workspace.val, "get", [
                v_workspace,
              ]),
              () => @bridge.list([]),
            )
            let v_current : @bridge.V = @bridge.checked_call(
              v_threads.val,
              "find",
              [
                @bridge.value((v_thread : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_thread, "id"),
                      @bridge.get(v_next, "conversation_id"),
                    ),
                  )
                }),
              ],
            )
            let v_others : @bridge.V = @bridge.checked_call(
              v_threads.val,
              "filter",
              [
                @bridge.value((v_thread : @bridge.V) => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_thread, "id"),
                      @bridge.get(v_next, "conversation_id"),
                    ),
                  )
                }),
              ],
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_response, "status"),
                    @bridge.value(409),
                  ),
                ),
              ) {
              @bridge.checked_call(
                v_pending_conversation_writes.val,
                "delete",
                [v_key],
              )
              |> ignore
              let v_remote : @bridge.V = @bridge.and_then(
                @bridge.get(v_payload, "conversation"),
                () => {
                  @bridge.checked_invoke(v_normalize_server_thread.val, [
                    @bridge.get(v_payload, "conversation"),
                  ])
                },
              )
              if @bridge.truth(v_current) {
                let v_copy : @bridge.V = {
                  let object_38134 = @bridge.object([])
                  @bridge.call(
                    @bridge.environment(bindings, "Object"),
                    "assign",
                    [object_38134, v_current],
                  )
                  |> ignore
                  @bridge.put(
                    object_38134,
                    "id",
                    @bridge.add(
                      @bridge.value("draft-"),
                      @bridge.checked_call(
                        @bridge.get(
                          @bridge.environment(bindings, "globalThis"),
                          "crypto",
                        ),
                        "randomUUID",
                        [],
                      ),
                    ),
                  )
                  |> ignore
                  @bridge.put(object_38134, "draft", @bridge.value(true))
                  |> ignore
                  @bridge.put(object_38134, "archived", @bridge.value(false))
                  |> ignore
                  @bridge.put(object_38134, "revision", @bridge.value(0))
                  |> ignore
                  @bridge.put(
                    object_38134,
                    "title",
                    @bridge.add(
                      @bridge.add(
                        @bridge.get(v_current, "title"),
                        @bridge.value(" · "),
                      ),
                      @bridge.checked_invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.value("Local copy"),
                      ]),
                    ),
                  )
                  |> ignore
                  object_38134
                }
                @bridge.put(
                  v_all,
                  @bridge.text(v_workspace),
                  @bridge.checked_call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.list([v_copy]),
                        @bridge.call(
                          @bridge.environment(bindings, "Array"),
                          "from",
                          [
                            @bridge.checked_call(v_local, "filter", [
                              @bridge.value((v_thread : @bridge.V) => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.get(v_thread, "id"),
                                    @bridge.get(v_current, "id"),
                                  ),
                                )
                              }),
                            ]),
                          ],
                        ),
                      ]),
                    ),
                    "slice",
                    [@bridge.value(0), @bridge.value(24)],
                  ),
                )
                |> ignore
                @bridge.checked_invoke(v_write_stored.val, [
                  @bridge.get(v_storage_keys.val, "threads"),
                  v_all,
                ])
                |> ignore
                @bridge.checked_call(v_conversation_conflicts.val, "set", [
                  v_key, v_copy,
                ])
                |> ignore
                @bridge.checked_call(v_server_threads_by_workspace.val, "set", [
                  v_workspace,
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(
                        @bridge.environment(bindings, "Array"),
                        "from",
                        [
                          if @bridge.truth(v_remote) {
                            @bridge.list([v_remote])
                          } else {
                            @bridge.list([])
                          },
                        ],
                      ),
                      @bridge.list([v_copy]),
                      @bridge.call(
                        @bridge.environment(bindings, "Array"),
                        "from",
                        [v_others],
                      ),
                    ]),
                  ),
                ])
                |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        v_workspace,
                        @bridge.get(v_server_state.val, "workspace_id"),
                      ),
                    ),
                  ) {
                  @bridge.checked_invoke(v_render.val, []) |> ignore
                }
              }
              return Some(@bridge.missing)
            }
            let v_saved : @bridge.V = @bridge.checked_invoke(
              v_normalize_server_thread.val,
              [v_payload],
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_saved, "id"),
                    @bridge.get(v_next, "conversation_id"),
                  ),
                ),
              ) {
              return Some(@bridge.missing)
            }
            let v_queued : @bridge.V = @bridge.checked_call(
              v_pending_conversation_writes.val,
              "get",
              [v_key],
            )
            if @bridge.truth(v_queued) {
              @bridge.put(
                v_queued,
                "expected_revision",
                @bridge.get(v_saved, "revision"),
              )
              |> ignore
            }
            let v_latest : @bridge.V = if @bridge.truth(
                @bridge.and_then(v_queued, () => v_current),
              ) {
              let object_38925 = @bridge.object([])
              @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
                object_38925, v_current,
              ])
              |> ignore
              @bridge.put(
                object_38925,
                "revision",
                @bridge.get(v_saved, "revision"),
              )
              |> ignore
              object_38925
            } else {
              v_saved
            }
            @bridge.checked_call(v_server_threads_by_workspace.val, "set", [
              v_workspace,
              @bridge.list(
                @bridge.spread([
                  @bridge.list([v_latest]),
                  @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                    v_others,
                  ]),
                ]),
              ),
            ])
            |> ignore
            let v_cached : @bridge.V = @bridge.checked_call(v_local, "find", [
              @bridge.value((v_thread : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_thread, "id"),
                    @bridge.get(v_saved, "id"),
                  ),
                )
              }),
            ])
            if @bridge.truth(v_cached) {
              @bridge.put(
                v_cached,
                "revision",
                @bridge.get(v_saved, "revision"),
              )
              |> ignore
              @bridge.checked_invoke(v_write_stored.val, [
                @bridge.get(v_storage_keys.val, "threads"),
                v_all,
              ])
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      @bridge.missing
    })
  })
}

///|
fn wire_server_conversation_record(
  bindings : @bridge.V,
  v_server_conversation_record : Ref[@bridge.V],
  v_normalize_document_paths : Ref[@bridge.V],
  v_artifact_paths_from_chat : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
) -> Unit {
  v_server_conversation_record.val = @bridge.value((
    v_thread : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_action : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("upsert")
    })
    let v_document_paths : @bridge.V = @bridge.invoke(
      v_normalize_document_paths.val,
      [
        @bridge.get(v_thread, "document"),
        @bridge.get(v_thread, "documents"),
        @bridge.get(@bridge.get(v_thread, "position"), "document"),
        @bridge.get(@bridge.get(v_thread, "position"), "files"),
        @bridge.invoke(v_artifact_paths_from_chat.val, [
          @bridge.get(v_thread, "chat"),
        ]),
      ],
    )
    return @bridge.object([
      ("action", v_action),
      (
        "workspace_id",
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ),
      ("conversation_id", @bridge.get(v_thread, "id")),
      (
        "document_path",
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_thread, "document"), () => {
            @bridge.get(v_document_paths, @bridge.text(@bridge.value(0)))
          }),
          () => @bridge.value(""),
        ),
      ),
      ("document_paths", v_document_paths),
      (
        "document_baseline",
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_thread, "baseline"), () => {
            @bridge.get(@bridge.get(v_server_state.val, "office"), "baseline")
          }),
          () => @bridge.value(""),
        ),
      ),
      (
        "title",
        @bridge.alternative(@bridge.get(v_thread, "title"), () => {
          @bridge.value("Document conversation")
        }),
      ),
      (
        "status",
        @bridge.alternative(@bridge.get(v_thread, "status"), () => {
          @bridge.value("ready")
        }),
      ),
      (
        "archived",
        @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
          @bridge.get(v_thread, "archived"),
        ]),
      ),
      (
        "expected_revision",
        @bridge.alternative(
          @bridge.invoke(@bridge.environment(bindings, "Number"), [
            @bridge.get(v_thread, "revision"),
          ]),
          () => @bridge.value(0),
        ),
      ),
      (
        "entries",
        @bridge.call(
          @bridge.call(
            @bridge.alternative(@bridge.get(v_thread, "chat"), () => {
              @bridge.list([])
            }),
            "slice",
            [@bridge.value(-@bridge.number(@bridge.value(240)))],
          ),
          "map",
          [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.object([
                (
                  "role",
                  @bridge.invoke(@bridge.environment(bindings, "String"), [
                    @bridge.alternative(@bridge.get(v_entry, "role"), () => {
                      @bridge.value("")
                    }),
                  ]),
                ),
                (
                  "content",
                  @bridge.call(
                    @bridge.invoke(@bridge.environment(bindings, "String"), [
                      @bridge.alternative(@bridge.get(v_entry, "content"), () => {
                        @bridge.value("")
                      }),
                    ]),
                    "slice",
                    [@bridge.value(0), @bridge.value(240000)],
                  ),
                ),
              ])
            }),
          ],
        ),
      ),
    ])
  })
}

///|
fn wire_enabled_pack_ids(
  bindings : @bridge.V,
  v_enabled_pack_ids : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
) -> Unit {
  v_enabled_pack_ids.val = @bridge.value(() => {
    let v_stored : @bridge.V = @bridge.invoke(v_read_stored.val, [
      @bridge.get(v_storage_keys.val, "packs"),
      @bridge.object([]),
    ])
    if @bridge.truth(
        @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
          v_stored,
        ]),
      ) {
      return @bridge.construct(@bridge.environment(bindings, "Set"), [v_stored])
    }
    return @bridge.construct(@bridge.environment(bindings, "Set"), [
      @bridge.alternative(
        @bridge.get(
          v_stored,
          @bridge.text(
            @bridge.alternative(
              @bridge.get(v_server_state.val, "workspace_id"),
              () => @bridge.value("workspace"),
            ),
          ),
        ),
        () => @bridge.list([]),
      ),
    ])
  })
}

///|
fn wire_queued_followup_key(
  v_queued_followup_key : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
) -> Unit {
  v_queued_followup_key.val = @bridge.value(() => {
    return @bridge.value(
      "" +
      @bridge.text(
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("workspace")
        }),
      ) +
      "::" +
      @bridge.text(
        @bridge.alternative(@bridge.get(v_server_state.val, "task_id"), () => {
          @bridge.value("new")
        }),
      ) +
      "",
    )
  })
}

///|
fn wire_load_queued_followups(
  bindings : @bridge.V,
  v_load_queued_followups : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_queued_followup_key : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
  v_schedule_server_followup_save : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_load_queued_followups.val = @bridge.value(() => {
    let v_stored : @bridge.V = @bridge.invoke(v_read_stored.val, [
      @bridge.get(v_storage_keys.val, "followups"),
      @bridge.object([]),
    ])
    @bridge.put(
      v_feature_state.val,
      "queued_followups",
      if @bridge.truth(
          @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
            @bridge.get(
              v_stored,
              @bridge.text(@bridge.invoke(v_queued_followup_key.val, [])),
            ),
          ]),
        ) {
        @bridge.get(
          v_stored,
          @bridge.text(@bridge.invoke(v_queued_followup_key.val, [])),
        )
      } else {
        @bridge.list([])
      },
    )
    |> ignore
    @bridge.put(v_feature_state.val, "followup_revision", @bridge.value(0))
    |> ignore
    let v_workspace_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    let v_conversation_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "task_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    let v_identity : @bridge.V = @bridge.value(
      "" +
      @bridge.text(v_workspace_id) +
      "::" +
      @bridge.text(v_conversation_id) +
      "",
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
            @bridge.value(!@bridge.truth(v_conversation_id))
          }),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_feature_state.val, "followup_loaded_for"),
                v_identity,
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(v_feature_state.val, "followup_loaded_for", v_identity)
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value(
              "/api/document-followups?workspace_id=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_workspace_id],
                ),
              ) +
              "&conversation_id=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_conversation_id],
                ),
              ) +
              "",
            ),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("follow-up load failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_queue : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(
                      "" +
                      @bridge.text(
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "workspace_id"),
                          () => @bridge.value(""),
                        ),
                      ) +
                      "::" +
                      @bridge.text(
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "task_id"),
                          () => @bridge.value(""),
                        ),
                      ) +
                      "",
                    ),
                    v_identity,
                  ),
                ),
              ) {
              return @bridge.missing
            }
            let v_remote : @bridge.V = if @bridge.truth(
                @bridge.call(
                  @bridge.environment(bindings, "Array"),
                  "isArray",
                  [@bridge.get(v_queue, "items")],
                ),
              ) {
              @bridge.call(
                @bridge.call(@bridge.get(v_queue, "items"), "map", [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.object([
                      (
                        "id",
                        @bridge.invoke(
                          @bridge.environment(bindings, "String"),
                          [
                            @bridge.alternative(@bridge.get(v_item, "id"), () => {
                              @bridge.value("")
                            }),
                          ],
                        ),
                      ),
                      (
                        "text",
                        @bridge.invoke(
                          @bridge.environment(bindings, "String"),
                          [
                            @bridge.alternative(@bridge.get(v_item, "text"), () => {
                              @bridge.value("")
                            }),
                          ],
                        ),
                      ),
                      (
                        "state",
                        @bridge.invoke(
                          @bridge.environment(bindings, "String"),
                          [
                            @bridge.alternative(@bridge.get(v_item, "state"), () => {
                              @bridge.value("draft")
                            }),
                          ],
                        ),
                      ),
                      (
                        "created_at",
                        @bridge.invoke(
                          @bridge.environment(bindings, "String"),
                          [
                            @bridge.alternative(
                              @bridge.get(v_item, "created_at"),
                              () => @bridge.value(""),
                            ),
                          ],
                        ),
                      ),
                    ])
                  }),
                ]),
                "filter",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.and_then(@bridge.get(v_item, "id"), () => {
                      @bridge.get(v_item, "text")
                    })
                  }),
                ],
              )
            } else {
              @bridge.list([])
            }
            @bridge.put(
              v_feature_state.val,
              "followup_revision",
              @bridge.alternative(
                @bridge.invoke(@bridge.environment(bindings, "Number"), [
                  @bridge.get(v_queue, "revision"),
                ]),
                () => @bridge.value(0),
              ),
            )
            |> ignore
            if @bridge.truth(@bridge.get(v_remote, "length")) {
              @bridge.put(v_feature_state.val, "queued_followups", v_remote)
              |> ignore
              let v_all : @bridge.V = @bridge.invoke(v_read_stored.val, [
                @bridge.get(v_storage_keys.val, "followups"),
                @bridge.object([]),
              ])
              @bridge.put(
                v_all,
                @bridge.text(@bridge.invoke(v_queued_followup_key.val, [])),
                v_remote,
              )
              |> ignore
              @bridge.invoke(v_write_stored.val, [
                @bridge.get(v_storage_keys.val, "followups"),
                v_all,
              ])
              |> ignore
            } else if @bridge.truth(
                @bridge.get(
                  @bridge.get(v_feature_state.val, "queued_followups"),
                  "length",
                ),
              ) {
              @bridge.invoke(v_schedule_server_followup_save.val, []) |> ignore
            }
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          @bridge.put(
            v_feature_state.val,
            "followup_loaded_for",
            @bridge.value(""),
          )
          |> ignore
          @bridge.put(
            v_feature_state.val,
            "thread_status",
            @bridge.value("Follow-ups are available offline; sync will retry."),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_schedule_scope(
  bindings : @bridge.V,
  v_schedule_scope : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
) -> Unit {
  v_schedule_scope.val = @bridge.value(() => {
    return @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
      @bridge.list([
        @bridge.get(v_server_state.val, "library_scope"),
        @bridge.get(v_server_state.val, "workspace_id"),
        @bridge.get(v_server_state.val, "workspace_path"),
      ]),
    ])
  })
}

///|
fn wire_scheduled_receipts(
  bindings : @bridge.V,
  v_scheduled_receipts : Ref[@bridge.V],
  v_scheduled_work : Ref[@bridge.V],
  v_schedule_scope : Ref[@bridge.V],
  v_task_schedule_runtime : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
) -> Unit {
  v_scheduled_receipts.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_scheduled_work.val, "scope"),
            @bridge.invoke(v_schedule_scope.val, []),
          ),
        ),
      ) {
      return @bridge.list([])
    }
    return @bridge.list(
      @bridge.spread([
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.get(v_scheduled_work.val, "receipts"),
        ]),
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.alternative(
            @bridge.method_if(
              v_task_schedule_runtime.val,
              "linkedScheduleResults",
              [
                @bridge.get(v_scheduled_work.val, "schedules"),
                @bridge.call(
                  v_task_schedule_runtime.val,
                  "taskScheduleBindings",
                  [@bridge.get(v_scheduled_work.val, "schedules")],
                ),
                @bridge.get(v_server_state.val, "workspace_id"),
              ],
            ),
            () => @bridge.list([]),
          ),
        ]),
      ]),
    )
  })
}

///|
fn wire_load_document_automation_results(
  bindings : @bridge.V,
  v_load_document_automation_results : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_schedule_scope : Ref[@bridge.V],
  v_schedule_generation : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_draft_task_id : Ref[@bridge.V],
  v_scheduled_work : Ref[@bridge.V],
  v_task_schedule_runtime : Ref[@bridge.V],
  v_root_selector : Ref[@bridge.V],
  v_scheduled_receipts : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_load_document_automation_results.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_schedules : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_receipts : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_workspace_id : @bridge.V = @bridge.get(
        v_server_state.val,
        "workspace_id",
      )
      let v_scope : @bridge.V = @bridge.checked_invoke(v_schedule_scope.val, [])
      let v_generation : @bridge.V = {
        v_schedule_generation.val = @bridge.add(
          v_schedule_generation.val,
          @bridge.value(1),
        )
        v_schedule_generation.val
      }
      @bridge.checked_call(
        @bridge.environment(bindings, "globalThis"),
        "clearTimeout",
        [@bridge.get(v_feature_state.val, "background_results_timer")],
      )
      |> ignore
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_server_state.val, "task_id")),
                  ),
                  () => @bridge.value(!@bridge.truth(v_draft_task_id.val)),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_server_state.val, "workspace_mode"),
                      @bridge.value("Desk"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(v_feature_state.val, "toolbox_open"),
                  ),
                )
              },
            )
          }),
        ) {
        return @bridge.missing
      }
      let v_previous : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_scheduled_work.val, "scope"), v_scope),
          ),
        ) {
        v_scheduled_work.val
      } else {
        @bridge.null_value
      }
      let group_43425 : @bridge.V = @bridge.resolve(
        @bridge.checked_call(
          @bridge.environment(bindings, "Promise"),
          "allSettled",
          [
            @bridge.list([
              @bridge.checked_call(
                @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
                  @bridge.add(
                    @bridge.value(
                      "/api/document-automation-results?workspace_id=",
                    ),
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "encodeURIComponent"),
                      [v_workspace_id],
                    ),
                  ),
                ]),
                "then",
                [
                  @bridge.value((v_r : @bridge.V) => {
                    if @bridge.truth(@bridge.get(v_r, "ok")) {
                      @bridge.call(v_r, "json", [])
                    } else {
                      @bridge.null_value
                    }
                  }),
                ],
              ),
              @bridge.checked_call(
                @bridge.invoke(
                  @bridge.get(bindings, "load:./task-schedule-runtime.js"),
                  [],
                ),
                "then",
                [
                  @bridge.value((v_runtime : @bridge.V) => {
                    @bridge.promise(() => {
                      ({
                        v_task_schedule_runtime.val = v_runtime
                        v_task_schedule_runtime.val
                      })
                      |> ignore
                      let v_response : @bridge.V = @bridge.resolve(
                        @bridge.checked_invoke(
                          @bridge.environment(bindings, "fetch"),
                          [@bridge.value("/api/mooncode/schedules")],
                        ),
                      )
                      return if @bridge.truth(@bridge.get(v_response, "ok")) {
                        @bridge.checked_call(v_response, "json", [])
                      } else {
                        @bridge.null_value
                      }
                    })
                  }),
                ],
              ),
            ]),
          ],
        ),
      )
      let v_documents : @bridge.V = @bridge.get(group_43425, "0")
      let v_scheduled : @bridge.V = @bridge.get(group_43425, "1")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  v_scope,
                  @bridge.checked_invoke(v_schedule_scope.val, []),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(v_generation, v_schedule_generation.val),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_method_if(
                    @bridge.get(
                      @bridge.environment(bindings, "globalThis"),
                      "document",
                    ),
                    "querySelector",
                    [v_root_selector.val],
                  ),
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      v_schedules.val = @bridge.alternative(
        @bridge.checked_method_if(
          @bridge.get(@bridge.get(v_scheduled, "value"), "schedules"),
          "filter",
          [
            @bridge.value((v_s : @bridge.V) => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_s, "book_id"), v_workspace_id),
              )
            }),
          ],
        ),
        () => @bridge.list([]),
      )
      v_receipts.val = @bridge.alternative(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_documents, "value"), "results"),
          () => @bridge.get(v_previous, "receipts"),
        ),
        () => @bridge.list([]),
      )
      if @bridge.truth(@bridge.get(v_scheduled, "value")) {
        @bridge.checked_call(
          v_task_schedule_runtime.val,
          "rememberTaskSchedules",
          [v_workspace_id, v_schedules.val],
        )
        |> ignore
      }
      ({
        v_scheduled_work.val = @bridge.object([
          ("scope", v_scope),
          ("receipts", v_receipts.val),
          ("schedules", v_schedules.val),
        ])
        v_scheduled_work.val
      })
      |> ignore
      let v_conversation_id : @bridge.V = @bridge.alternative(
        @bridge.get(v_server_state.val, "task_id"),
        () => v_draft_task_id.val,
      )
      let v_recent : @bridge.V = @bridge.checked_construct(
        @bridge.environment(bindings, "Map"),
        [],
      )
      for
        item_44343 in @bridge.entries(
          @bridge.checked_invoke(v_scheduled_receipts.val, []),
        ) {
        let v_result : @bridge.V = item_44343
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_conversation_id)),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_result, "conversation_id"),
                        v_conversation_id,
                      ),
                    )
                  },
                ),
                () => @bridge.value(!@bridge.truth(@bridge.get(v_result, "id"))),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_result, "conversation_kind"),
                    @bridge.value("code"),
                  ),
                )
              },
            ),
          ) {
          continue
        }
        let v_key : @bridge.V = @bridge.alternative(
          @bridge.get(v_result, "goal_id"),
          () => @bridge.get(v_result, "id"),
        )
        let v_last : @bridge.V = @bridge.checked_call(v_recent, "get", [v_key])
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_last)), () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "resultTimestamp"),
                    [@bridge.get(v_result, "created_at")],
                  ),
                  @bridge.checked_invoke(
                    @bridge.get(bindings, "resultTimestamp"),
                    [@bridge.get(v_last, "created_at")],
                  ),
                  ">=",
                ),
              )
            }),
          ) {
          @bridge.checked_call(v_recent, "set", [v_key, v_result]) |> ignore
        }
      }
      let v_unseen : @bridge.V = @bridge.checked_call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              @bridge.checked_call(v_recent, "values", []),
            ]),
          ]),
        ),
        "filter",
        [
          @bridge.value((v_result : @bridge.V) => {
            if @bridge.truth(
                @bridge.call(
                  @bridge.get(v_feature_state.val, "background_result_ids"),
                  "has",
                  [@bridge.get(v_result, "id")],
                ),
              ) {
              return @bridge.value(false)
            }
            @bridge.call(
              @bridge.get(v_feature_state.val, "background_result_ids"),
              "add",
              [@bridge.get(v_result, "id")],
            )
            |> ignore
            if @bridge.truth(
                @bridge.and_then(@bridge.get(v_result, "warning"), () => {
                  @bridge.get(v_result, "goal_id")
                }),
              ) {
              let v_last : @bridge.V = @bridge.call(
                @bridge.call(
                  @bridge.call(
                    @bridge.call(
                      @bridge.alternative(
                        @bridge.get(v_server_state.val, "chat"),
                        () => @bridge.list([]),
                      ),
                      "filter",
                      [
                        @bridge.value((v_entry : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_entry, "role"),
                              @bridge.value("background_result"),
                            ),
                          )
                        }),
                      ],
                    ),
                    "map",
                    [
                      @bridge.value((v_entry : @bridge.V) => {
                        match
                          @bridge.attempt(() => {
                            return Some(
                              @bridge.call(
                                @bridge.environment(bindings, "JSON"),
                                "parse",
                                [@bridge.get(v_entry, "content")],
                              ),
                            )
                          }) {
                          Ok(Some(result)) => return result
                          Ok(None) => ()
                          Err(_) => return @bridge.object([])
                        }
                        @bridge.missing
                      }),
                    ],
                  ),
                  "reverse",
                  [],
                ),
                "find",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "goal_id"),
                        @bridge.get(v_result, "goal_id"),
                      ),
                    )
                  }),
                ],
              )
              if @bridge.truth(
                  @bridge.and_then(@bridge.get(v_last, "warning"), () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_last, "decision"),
                        @bridge.get(v_result, "decision"),
                      ),
                    )
                  }),
                ) {
                return @bridge.value(false)
              }
            }
            return @bridge.value(true)
          }),
        ],
      )
      if @bridge.truth(@bridge.get(v_unseen, "length")) {
        @bridge.checked_invoke(v_forward.val, [
          @bridge.value("append-background-results"),
          @bridge.checked_call(
            @bridge.environment(bindings, "JSON"),
            "stringify",
            [v_unseen],
          ),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.checked_call(
                @bridge.environment(bindings, "JSON"),
                "stringify",
                [v_previous],
              ),
              @bridge.checked_call(
                @bridge.environment(bindings, "JSON"),
                "stringify",
                [v_scheduled_work.val],
              ),
            ),
          ),
        ) {
        let v_current : @bridge.V = @bridge.get(
          v_feature_state.val,
          "result_run",
        )
        if @bridge.truth(@bridge.get(v_current, "goal_id")) {
          let v_latest : @bridge.V = @bridge.checked_call(
            @bridge.checked_invoke(@bridge.get(bindings, "resultBundles"), [
              v_server_state.val,
              @bridge.checked_invoke(v_current_threads.val, []),
              @bridge.checked_invoke(v_scheduled_receipts.val, []),
              v_schedules.val,
            ]),
            "find",
            [
              @bridge.value((v_b : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_b, "goal_id"),
                    @bridge.get(v_current, "goal_id"),
                  ),
                )
              }),
            ],
          )
          if @bridge.truth(v_latest) {
            @bridge.put(v_feature_state.val, "result_run", v_latest) |> ignore
          }
        }
        @bridge.checked_invoke(v_render.val, []) |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(v_generation, v_schedule_generation.val),
            ),
            () => {
              @bridge.alternative(
                @bridge.alternative(@bridge.get(v_schedules.val, "length"), () =>
                  v_conversation_id),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_server_state.val, "workspace_mode"),
                      @bridge.value("Desk"),
                    ),
                  )
                },
              )
            },
          ),
        ) {
        @bridge.put(
          v_feature_state.val,
          "background_results_timer",
          @bridge.checked_call(
            @bridge.environment(bindings, "globalThis"),
            "setTimeout",
            [v_load_document_automation_results.val, @bridge.value(30000)],
          ),
        )
        |> ignore
        @bridge.checked_method_if(
          @bridge.get(v_feature_state.val, "background_results_timer"),
          "unref",
          [],
        )
        |> ignore
      }
      @bridge.missing
    })
  })
}

///|
fn wire_save_queued_followups(
  v_save_queued_followups : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_queued_followup_key : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
  v_schedule_server_followup_save : Ref[@bridge.V],
) -> Unit {
  v_save_queued_followups.val = @bridge.value(() => {
    let v_stored : @bridge.V = @bridge.invoke(v_read_stored.val, [
      @bridge.get(v_storage_keys.val, "followups"),
      @bridge.object([]),
    ])
    @bridge.put(
      v_stored,
      @bridge.text(@bridge.invoke(v_queued_followup_key.val, [])),
      @bridge.get(v_feature_state.val, "queued_followups"),
    )
    |> ignore
    @bridge.invoke(v_write_stored.val, [
      @bridge.get(v_storage_keys.val, "followups"),
      v_stored,
    ])
    |> ignore
    @bridge.invoke(v_schedule_server_followup_save.val, []) |> ignore
    @bridge.missing
  })
}

///|
fn wire_schedule_server_followup_save(
  bindings : @bridge.V,
  v_schedule_server_followup_save : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_flush_server_followup_save : Ref[@bridge.V],
) -> Unit {
  v_schedule_server_followup_save.val = @bridge.value(() => {
    let v_workspace_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    let v_conversation_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "task_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
          @bridge.value(!@bridge.truth(v_conversation_id))
        }),
      ) {
      return @bridge.missing
    }
    @bridge.put(v_feature_state.val, "followup_save_dirty", @bridge.value(true))
    |> ignore
    @bridge.call(@bridge.environment(bindings, "globalThis"), "clearTimeout", [
      @bridge.get(v_feature_state.val, "followup_save_timer"),
    ])
    |> ignore
    @bridge.put(
      v_feature_state.val,
      "followup_save_timer",
      @bridge.call(@bridge.environment(bindings, "globalThis"), "setTimeout", [
        v_flush_server_followup_save.val,
        @bridge.value(120),
      ]),
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_merge_followup_queues(
  bindings : @bridge.V,
  v_merge_followup_queues : Ref[@bridge.V],
) -> Unit {
  v_merge_followup_queues.val = @bridge.value((
    v_remote : @bridge.V,
    v_local : @bridge.V,
  ) => {
    let v_local_by_id : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "Map"),
      [
        @bridge.call(v_local, "map", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.list([@bridge.get(v_item, "id"), v_item])
          }),
        ]),
      ],
    )
    let v_merged : @bridge.V = @bridge.call(v_remote, "map", [
      @bridge.value((v_item : @bridge.V) => {
        @bridge.alternative(
          @bridge.call(v_local_by_id, "get", [@bridge.get(v_item, "id")]),
          () => v_item,
        )
      }),
    ])
    let v_remote_ids : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "Set"),
      [
        @bridge.call(v_remote, "map", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
        ]),
      ],
    )
    @bridge.call(
      v_merged,
      "push",
      @bridge.spread([
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.call(v_local, "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_remote_ids, "has", [@bridge.get(v_item, "id")]),
                ),
              )
            }),
          ]),
        ]),
      ]),
    )
    |> ignore
    return @bridge.call(v_merged, "slice", [@bridge.value(0), @bridge.value(64)])
  })
}

///|
fn wire_flush_server_followup_save(
  bindings : @bridge.V,
  v_flush_server_followup_save : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_merge_followup_queues : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_flush_server_followup_save.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.get(v_feature_state.val, "followup_save_inflight"),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(v_feature_state.val, "followup_save_dirty"),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_workspace_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    let v_conversation_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "task_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
          @bridge.value(!@bridge.truth(v_conversation_id))
        }),
      ) {
      return @bridge.missing
    }
    let v_identity : @bridge.V = @bridge.value(
      "" +
      @bridge.text(v_workspace_id) +
      "::" +
      @bridge.text(v_conversation_id) +
      "",
    )
    @bridge.put(
      v_feature_state.val,
      "followup_save_dirty",
      @bridge.value(false),
    )
    |> ignore
    @bridge.put(
      v_feature_state.val,
      "followup_save_inflight",
      @bridge.value(true),
    )
    |> ignore
    let v_items : @bridge.V = @bridge.call(
      @bridge.get(v_feature_state.val, "queued_followups"),
      "map",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.object([
            ("id", @bridge.get(v_item, "id")),
            ("text", @bridge.get(v_item, "text")),
            (
              "state",
              @bridge.alternative(@bridge.get(v_item, "state"), () => {
                @bridge.value("draft")
              }),
            ),
            (
              "created_at",
              @bridge.alternative(@bridge.get(v_item, "created_at"), () => {
                @bridge.value("")
              }),
            ),
          ])
        }),
      ],
    )
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value("/api/document-followups"),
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
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    @bridge.object([
                      ("workspace_id", v_workspace_id),
                      ("conversation_id", v_conversation_id),
                      ("task_id", v_conversation_id),
                      (
                        "expected_revision",
                        @bridge.get(v_feature_state.val, "followup_revision"),
                      ),
                      ("items", v_items),
                    ]),
                  ],
                ),
              ),
            ]),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              @bridge.promise(() => {
                let v_payload : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_response, "json", []),
                    "catch",
                    [@bridge.value(() => @bridge.object([]))],
                  ),
                )
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_response, "status"),
                          @bridge.value(409),
                        ),
                      ),
                      () => @bridge.get(v_payload, "queue"),
                    ),
                  ) {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.value(
                            "" +
                            @bridge.text(
                              @bridge.alternative(
                                @bridge.get(v_server_state.val, "workspace_id"),
                                () => @bridge.value(""),
                              ),
                            ) +
                            "::" +
                            @bridge.text(
                              @bridge.alternative(
                                @bridge.get(v_server_state.val, "task_id"),
                                () => @bridge.value(""),
                              ),
                            ) +
                            "",
                          ),
                          v_identity,
                        ),
                      ),
                    ) {
                    let v_remote : @bridge.V = if @bridge.truth(
                        @bridge.checked_call(
                          @bridge.environment(bindings, "Array"),
                          "isArray",
                          [
                            @bridge.get(
                              @bridge.get(v_payload, "queue"),
                              "items",
                            ),
                          ],
                        ),
                      ) {
                      @bridge.get(@bridge.get(v_payload, "queue"), "items")
                    } else {
                      @bridge.list([])
                    }
                    @bridge.put(
                      v_feature_state.val,
                      "queued_followups",
                      @bridge.checked_invoke(v_merge_followup_queues.val, [
                        v_remote,
                        @bridge.get(v_feature_state.val, "queued_followups"),
                      ]),
                    )
                    |> ignore
                    @bridge.put(
                      v_feature_state.val,
                      "followup_revision",
                      @bridge.alternative(
                        @bridge.checked_invoke(
                          @bridge.environment(bindings, "Number"),
                          [
                            @bridge.get(
                              @bridge.get(v_payload, "queue"),
                              "revision",
                            ),
                          ],
                        ),
                        () => @bridge.value(0),
                      ),
                    )
                    |> ignore
                    @bridge.put(
                      v_feature_state.val,
                      "followup_save_dirty",
                      @bridge.value(true),
                    )
                    |> ignore
                    @bridge.put(
                      v_feature_state.val,
                      "thread_status",
                      @bridge.value(
                        "Follow-ups changed elsewhere; MoonDesk merged the independent drafts.",
                      ),
                    )
                    |> ignore
                  }
                  return @bridge.missing
                }
                if @bridge.truth(
                    @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  ) {
                  return @bridge.invalid(
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Error"),
                      [@bridge.value("follow-up save failed")],
                    ),
                  )
                }
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.value(
                          "" +
                          @bridge.text(
                            @bridge.alternative(
                              @bridge.get(v_server_state.val, "workspace_id"),
                              () => @bridge.value(""),
                            ),
                          ) +
                          "::" +
                          @bridge.text(
                            @bridge.alternative(
                              @bridge.get(v_server_state.val, "task_id"),
                              () => @bridge.value(""),
                            ),
                          ) +
                          "",
                        ),
                        v_identity,
                      ),
                    ),
                  ) {
                  @bridge.put(
                    v_feature_state.val,
                    "followup_revision",
                    @bridge.alternative(
                      @bridge.checked_invoke(
                        @bridge.environment(bindings, "Number"),
                        [@bridge.get(v_payload, "revision")],
                      ),
                      () => {
                        @bridge.get(v_feature_state.val, "followup_revision")
                      },
                    ),
                  )
                  |> ignore
                }
                @bridge.missing
              })
            }),
          ],
        ),
        "catch",
        [
          @bridge.value(() => {
            @bridge.put(
              v_feature_state.val,
              "followup_save_dirty",
              @bridge.value(true),
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "thread_status",
              @bridge.value("Follow-up sync will retry."),
            )
            |> ignore
            @bridge.missing
          }),
        ],
      ),
      "finally",
      [
        @bridge.value(() => {
          @bridge.put(
            v_feature_state.val,
            "followup_save_inflight",
            @bridge.value(false),
          )
          |> ignore
          if @bridge.truth(
              @bridge.get(v_feature_state.val, "followup_save_dirty"),
            ) {
            @bridge.put(
              v_feature_state.val,
              "followup_save_timer",
              @bridge.call(
                @bridge.environment(bindings, "globalThis"),
                "setTimeout",
                [v_flush_server_followup_save.val, @bridge.value(250)],
              ),
            )
            |> ignore
          }
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_load_agent_preferences(
  bindings : @bridge.V,
  v_load_agent_preferences : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_schedule_scope : Ref[@bridge.V],
  v_preference_drafts : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_load_agent_preferences.val = @bridge.value(() => {
    let v_workspace_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_feature_state.val, "preferences_loaded_for"),
              v_workspace_id,
            ),
          )
        }),
      ) {
      return @bridge.missing
    }
    let v_scope : @bridge.V = @bridge.invoke(v_schedule_scope.val, [])
    @bridge.put(v_feature_state.val, "preferences", @bridge.list([])) |> ignore
    @bridge.put(
      v_feature_state.val,
      "preference_draft",
      @bridge.alternative(
        @bridge.call(v_preference_drafts.val, "get", [v_workspace_id]),
        () => @bridge.null_value,
      ),
    )
    |> ignore
    @bridge.put(v_feature_state.val, "preferences_loaded_for", v_workspace_id)
    |> ignore
    @bridge.put(
      v_feature_state.val,
      "preferences_status",
      @bridge.value("Loading preferences…"),
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value(
              "/api/preferences/agent-memory?workspace_id=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_workspace_id],
                ),
              ) +
              "",
            ),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("load failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_payload : @bridge.V) => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      v_scope,
                      @bridge.invoke(v_schedule_scope.val, []),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          v_feature_state.val,
                          "preferences_loaded_for",
                        ),
                        v_workspace_id,
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              v_feature_state.val,
              "preferences",
              if @bridge.truth(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [@bridge.get(v_payload, "preferences")],
                  ),
                ) {
                @bridge.get(v_payload, "preferences")
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "preferences_status",
              @bridge.value(""),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  v_scope,
                  @bridge.invoke(v_schedule_scope.val, []),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_feature_state.val,
            "preferences_status",
            @bridge.value("Preferences could not be loaded"),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_save_agent_preference(
  bindings : @bridge.V,
  v_save_agent_preference : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_preference_drafts : Ref[@bridge.V],
) -> Unit {
  v_save_agent_preference.val = @bridge.value((v_record : @bridge.V) => {
    let v_workspace_id : @bridge.V = @bridge.get(
      v_server_state.val,
      "workspace_id",
    )
    @bridge.put(
      v_feature_state.val,
      "preferences_status",
      @bridge.value("Saving…"),
    )
    |> ignore
    let v_existing : @bridge.V = @bridge.call(
      @bridge.get(v_feature_state.val, "preferences"),
      "find",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.and_then(@bridge.get(v_item, "id"), () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(v_record, "id"),
              ),
            )
          })
        }),
      ],
    )
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value("/api/preferences/agent-memory"),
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
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    {
                      let object_50629 = @bridge.object([])
                      @bridge.put(
                        object_50629,
                        "workspace_id",
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "workspace_id"),
                          () => @bridge.value(""),
                        ),
                      )
                      |> ignore
                      @bridge.put(
                        object_50629,
                        "expected_revision",
                        @bridge.alternative(
                          @bridge.invoke(
                            @bridge.environment(bindings, "Number"),
                            [@bridge.get(v_existing, "revision")],
                          ),
                          () => @bridge.value(0),
                        ),
                      )
                      |> ignore
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_50629, v_record],
                      )
                      |> ignore
                      object_50629
                    },
                  ],
                ),
              ),
            ]),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              @bridge.promise(() => {
                let v_payload : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_response, "json", []),
                    "catch",
                    [@bridge.value(() => @bridge.object([]))],
                  ),
                )
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_server_state.val, "workspace_id"),
                        v_workspace_id,
                      ),
                    ),
                  ) {
                  return @bridge.null_value
                }
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_response, "status"),
                          @bridge.value(409),
                        ),
                      ),
                      () => @bridge.get(v_payload, "preference"),
                    ),
                  ) {
                  @bridge.put(
                    v_feature_state.val,
                    "preferences",
                    @bridge.list(
                      @bridge.spread([
                        @bridge.list([@bridge.get(v_payload, "preference")]),
                        @bridge.call(
                          @bridge.environment(bindings, "Array"),
                          "from",
                          [
                            @bridge.checked_call(
                              @bridge.get(v_feature_state.val, "preferences"),
                              "filter",
                              [
                                @bridge.value((v_item : @bridge.V) => {
                                  @bridge.value(
                                    !@bridge.equal(
                                      @bridge.get(v_item, "id"),
                                      @bridge.get(
                                        @bridge.get(v_payload, "preference"),
                                        "id",
                                      ),
                                    ),
                                  )
                                }),
                              ],
                            ),
                          ],
                        ),
                      ]),
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    v_feature_state.val,
                    "preference_draft",
                    {
                      let object_51192 = @bridge.object([])
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_51192, @bridge.get(v_payload, "preference")],
                      )
                      |> ignore
                      object_51192
                    },
                  )
                  |> ignore
                  @bridge.put(
                    v_feature_state.val,
                    "preferences_status",
                    @bridge.value(
                      "This preference changed elsewhere. Review the latest version before saving.",
                    ),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_render.val, []) |> ignore
                  return @bridge.null_value
                }
                if @bridge.truth(
                    @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  ) {
                  return @bridge.invalid(
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Error"),
                      [@bridge.value("save failed")],
                    ),
                  )
                }
                return v_payload
              })
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_saved : @bridge.V) => {
            if @bridge.truth(@bridge.value(!@bridge.truth(v_saved))) {
              return @bridge.missing
            }
            @bridge.call(v_preference_drafts.val, "delete", [v_workspace_id])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_server_state.val, "workspace_id"),
                    v_workspace_id,
                  ),
                ),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(@bridge.get(v_saved, "forgotten")) {
              @bridge.put(
                v_feature_state.val,
                "preferences",
                @bridge.call(
                  @bridge.get(v_feature_state.val, "preferences"),
                  "filter",
                  [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_item, "id"),
                          @bridge.get(v_saved, "id"),
                        ),
                      )
                    }),
                  ],
                ),
              )
              |> ignore
            } else {
              @bridge.put(
                v_feature_state.val,
                "preferences",
                @bridge.list(
                  @bridge.spread([
                    @bridge.list([v_saved]),
                    @bridge.call(
                      @bridge.environment(bindings, "Array"),
                      "from",
                      [
                        @bridge.call(
                          @bridge.get(v_feature_state.val, "preferences"),
                          "filter",
                          [
                            @bridge.value((v_item : @bridge.V) => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(v_item, "id"),
                                  @bridge.get(v_saved, "id"),
                                ),
                              )
                            }),
                          ],
                        ),
                      ],
                    ),
                  ]),
                ),
              )
              |> ignore
            }
            @bridge.put(
              v_feature_state.val,
              "preferences_status",
              @bridge.value("Saved"),
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "preference_draft",
              @bridge.null_value,
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_server_state.val, "workspace_id"),
                  v_workspace_id,
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_feature_state.val,
            "preferences_status",
            @bridge.value("Preference could not be saved"),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_load_learning_proposals(
  bindings : @bridge.V,
  v_load_learning_proposals : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_learning_request_generation : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_learning_drafts : Ref[@bridge.V],
  v_learning_request_matches : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_load_learning_proposals.val = @bridge.value(() => {
    let v_workspace_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_workspace_id))) {
      ({
        v_learning_request_generation.val = @bridge.add(
          v_learning_request_generation.val,
          @bridge.value(1),
        )
        v_learning_request_generation.val
      })
      |> ignore
      @bridge.put(v_feature_state.val, "learning_proposals", @bridge.list([]))
      |> ignore
      @bridge.put(v_feature_state.val, "learning_loaded_for", @bridge.value(""))
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_feature_state.val, "learning_loaded_for"),
            v_workspace_id,
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(
      v_feature_state.val,
      "learning_draft",
      @bridge.alternative(
        @bridge.call(v_learning_drafts.val, "get", [v_workspace_id]),
        () => @bridge.null_value,
      ),
    )
    |> ignore
    @bridge.put(v_feature_state.val, "learning_proposals", @bridge.list([]))
    |> ignore
    @bridge.put(v_feature_state.val, "learning_loaded_for", v_workspace_id)
    |> ignore
    @bridge.put(
      v_feature_state.val,
      "learning_status",
      @bridge.value("Loading learning…"),
    )
    |> ignore
    let v_request : @bridge.V = @bridge.object([
      ("workspaceId", v_workspace_id),
      (
        "generation",
        {
          v_learning_request_generation.val = @bridge.add(
            v_learning_request_generation.val,
            @bridge.value(1),
          )
          v_learning_request_generation.val
        },
      ),
    ])
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value(
              "/api/learning-proposals?workspace_id=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_workspace_id],
                ),
              ) +
              "",
            ),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("load failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_payload : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_learning_request_matches.val, [
                      v_request,
                      @bridge.get(v_server_state.val, "workspace_id"),
                      v_learning_request_generation.val,
                    ]),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              v_feature_state.val,
              "learning_proposals",
              if @bridge.truth(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [@bridge.get(v_payload, "proposals")],
                  ),
                ) {
                @bridge.get(v_payload, "proposals")
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "learning_status",
              @bridge.value(""),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_learning_request_matches.val, [
                    v_request,
                    @bridge.get(v_server_state.val, "workspace_id"),
                    v_learning_request_generation.val,
                  ]),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_feature_state.val,
            "learning_status",
            @bridge.value(
              "Learning Review could not be loaded. Use Reload to try again.",
            ),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_save_learning_proposal(
  bindings : @bridge.V,
  v_save_learning_proposal : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_learning_request_generation : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_learning_request_matches : Ref[@bridge.V],
  v_learning_proposal_transition : Ref[@bridge.V],
  v_learning_drafts : Ref[@bridge.V],
  v_learning_book_state : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_save_learning_proposal.val = @bridge.value((v_record : @bridge.V) => {
    let v_workspace_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    let v_request : @bridge.V = @bridge.object([
      ("workspaceId", v_workspace_id),
      (
        "generation",
        {
          v_learning_request_generation.val = @bridge.add(
            v_learning_request_generation.val,
            @bridge.value(1),
          )
          v_learning_request_generation.val
        },
      ),
    ])
    @bridge.put(
      v_feature_state.val,
      "learning_status",
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_record, "action"),
              @bridge.value("propose"),
            ),
          ),
        ) {
        @bridge.value("Saving proposal…")
      } else {
        @bridge.value("Saving decision…")
      },
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value("/api/learning-proposals"),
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
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    {
                      let object_53905 = @bridge.object([])
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_53905, v_record],
                      )
                      |> ignore
                      @bridge.put(object_53905, "workspace_id", v_workspace_id)
                      |> ignore
                      object_53905
                    },
                  ],
                ),
              ),
            ]),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("save failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_saved : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_learning_request_matches.val, [
                      v_request,
                      @bridge.get(v_server_state.val, "workspace_id"),
                      v_learning_request_generation.val,
                    ]),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              v_feature_state.val,
              "learning_proposals",
              @bridge.invoke(v_learning_proposal_transition.val, [
                @bridge.get(v_feature_state.val, "learning_proposals"),
                v_saved,
              ]),
            )
            |> ignore
            @bridge.call(v_learning_drafts.val, "delete", [v_workspace_id])
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "learning_draft",
              @bridge.null_value,
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "learning_status",
              @bridge.get(
                @bridge.invoke(v_learning_book_state.val, [v_saved]),
                "message",
              ),
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "learning_loaded_for",
              @bridge.value(""),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_learning_request_matches.val, [
                    v_request,
                    @bridge.get(v_server_state.val, "workspace_id"),
                    v_learning_request_generation.val,
                  ]),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_feature_state.val,
            "learning_loaded_for",
            @bridge.value(""),
          )
          |> ignore
          @bridge.put(
            v_feature_state.val,
            "learning_status",
            @bridge.value(
              "Save could not be confirmed. Reload the lesson and retry if needed.",
            ),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_load_task_recipes(
  bindings : @bridge.V,
  v_load_task_recipes : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_load_task_recipes.val = @bridge.value(() => {
    if @bridge.truth(@bridge.get(v_feature_state.val, "task_recipes_loaded")) {
      return @bridge.missing
    }
    @bridge.put(v_feature_state.val, "task_recipes_loaded", @bridge.value(true))
    |> ignore
    @bridge.put(
      v_feature_state.val,
      "task_recipe_status",
      @bridge.value("Loading tasks…"),
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value("/api/task-recipes"),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("load failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_payload : @bridge.V) => {
            @bridge.put(
              v_feature_state.val,
              "task_recipes",
              if @bridge.truth(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [@bridge.get(v_payload, "recipes")],
                  ),
                ) {
                @bridge.get(v_payload, "recipes")
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "task_recipe_status",
              @bridge.value(""),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          @bridge.put(
            v_feature_state.val,
            "task_recipes_loaded",
            @bridge.value(false),
          )
          |> ignore
          @bridge.put(
            v_feature_state.val,
            "task_recipe_status",
            @bridge.value("Task recipes could not be loaded"),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_start_task_recipe(
  bindings : @bridge.V,
  v_start_task_recipe : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_task_recipe_missing_fields : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_persist_current_thread : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
) -> Unit {
  v_start_task_recipe.val = @bridge.value((
    v_recipe_id : @bridge.V,
    v_inputs : @bridge.V,
  ) => {
    let v_workspace_id : @bridge.V = @bridge.alternative(
      @bridge.get(v_server_state.val, "workspace_id"),
      () => @bridge.value(""),
    )
    let v_recipe : @bridge.V = @bridge.call(
      @bridge.get(v_feature_state.val, "task_recipes"),
      "find",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_item, "recipe_id"), v_recipe_id),
          )
        }),
      ],
    )
    let v_missing : @bridge.V = @bridge.invoke(
      v_task_recipe_missing_fields.val,
      [v_recipe, v_inputs],
    )
    if @bridge.truth(@bridge.get(v_missing, "length")) {
      @bridge.put(
        v_feature_state.val,
        "task_recipe_status",
        @bridge.value("Complete the required fields"),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    }
    @bridge.put(
      v_feature_state.val,
      "task_recipe_status",
      @bridge.value("Preparing your task…"),
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value("/api/task-recipes"),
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
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    @bridge.object([
                      (
                        "workspace_id",
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "workspace_id"),
                          () => @bridge.value(""),
                        ),
                      ),
                      ("recipe_id", v_recipe_id),
                      ("inputs", v_inputs),
                    ]),
                  ],
                ),
              ),
            ]),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("start failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_instance : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    v_workspace_id,
                    @bridge.get(v_server_state.val, "workspace_id"),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              v_feature_state.val,
              "task_recipe_status",
              @bridge.value("Starting in chat…"),
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "toolbox_open",
              @bridge.value(false),
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "task_recipe_selected",
              @bridge.value(""),
            )
            |> ignore
            @bridge.invoke(v_persist_current_thread.val, []) |> ignore
            @bridge.invoke(v_forward.val, [
              @bridge.value("start-recipe"),
              @bridge.alternative(@bridge.get(v_instance, "prompt"), () => {
                @bridge.value("")
              }),
              @bridge.value(""),
              @bridge.alternative(@bridge.get(v_recipe, "title"), () => {
                @bridge.value("")
              }),
            ])
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          @bridge.put(
            v_feature_state.val,
            "task_recipe_status",
            @bridge.value("This task could not be prepared"),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_load_source_subscriptions(
  bindings : @bridge.V,
  v_load_source_subscriptions : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_load_source_subscriptions.val = @bridge.value(() => {
    let v_workspace_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_workspace_id))) {
      @bridge.put(v_feature_state.val, "source_subscriptions", @bridge.list([]))
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "source_subscriptions_loaded_for",
        @bridge.value(""),
      )
      |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_feature_state.val, "source_subscriptions_loaded_for"),
            v_workspace_id,
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(v_feature_state.val, "source_subscriptions", @bridge.list([]))
    |> ignore
    @bridge.put(
      v_feature_state.val,
      "source_subscriptions_loaded_for",
      v_workspace_id,
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value(
              "/api/source-subscriptions?workspace_id=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_workspace_id],
                ),
              ) +
              "",
            ),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("load failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_payload : @bridge.V) => {
            @bridge.put(
              v_feature_state.val,
              "source_subscriptions",
              if @bridge.truth(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [@bridge.get(v_payload, "subscriptions")],
                  ),
                ) {
                @bridge.get(v_payload, "subscriptions")
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "source_subscription_status",
              @bridge.value(""),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          @bridge.put(
            v_feature_state.val,
            "source_subscriptions_loaded_for",
            @bridge.value(""),
          )
          |> ignore
          @bridge.put(
            v_feature_state.val,
            "source_subscription_status",
            @bridge.value("Subscriptions could not be loaded"),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_save_source_subscription(
  bindings : @bridge.V,
  v_save_source_subscription : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_source_subscription_transition : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_setup_source_subscription : Ref[@bridge.V],
) -> Unit {
  v_save_source_subscription.val = @bridge.value((v_record : @bridge.V) => {
    @bridge.put(
      v_feature_state.val,
      "source_subscription_status",
      @bridge.value("Saving source…"),
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value("/api/source-subscriptions"),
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
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    {
                      let object_57906 = @bridge.object([])
                      @bridge.put(
                        object_57906,
                        "workspace_id",
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "workspace_id"),
                          () => @bridge.value(""),
                        ),
                      )
                      |> ignore
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_57906, v_record],
                      )
                      |> ignore
                      object_57906
                    },
                  ],
                ),
              ),
            ]),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("save failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_saved : @bridge.V) => {
            @bridge.put(
              v_feature_state.val,
              "source_subscriptions",
              @bridge.invoke(v_source_subscription_transition.val, [
                @bridge.get(v_feature_state.val, "source_subscriptions"),
                v_saved,
              ]),
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "source_subscription_draft",
              @bridge.null_value,
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "source_subscription_status",
              @bridge.value("Source saved. Setting up background work…"),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.invoke(v_setup_source_subscription.val, [v_saved]) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          @bridge.put(
            v_feature_state.val,
            "source_subscription_status",
            @bridge.value("This source could not be saved"),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_setup_source_subscription(
  bindings : @bridge.V,
  v_setup_source_subscription : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_source_subscription_transition : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_setup_source_subscription.val = @bridge.value((v_record : @bridge.V) => {
    @bridge.put(
      v_feature_state.val,
      "source_subscription_status",
      @bridge.value("Setting up background work…"),
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.environment(bindings, "fetch"), [
                @bridge.value("/api/town/standing-goals"),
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
                    @bridge.call(
                      @bridge.environment(bindings, "JSON"),
                      "stringify",
                      [
                        @bridge.object([
                          (
                            "title",
                            @bridge.alternative(
                              @bridge.get(v_record, "title"),
                              () => @bridge.value("Keep source current"),
                            ),
                          ),
                          (
                            "prompt",
                            @bridge.alternative(
                              @bridge.get(v_record, "prompt"),
                              () => @bridge.value(""),
                            ),
                          ),
                          (
                            "target_book_id",
                            @bridge.alternative(
                              @bridge.get(v_server_state.val, "workspace_id"),
                              () => @bridge.value(""),
                            ),
                          ),
                          (
                            "cadence_ticks",
                            @bridge.alternative(
                              @bridge.invoke(
                                @bridge.environment(bindings, "Number"),
                                [@bridge.get(v_record, "cadence_ticks")],
                              ),
                              () => @bridge.value(10080),
                            ),
                          ),
                          (
                            "source_policy",
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_record, "source_kind"),
                                    @bridge.value("folder"),
                                  ),
                                ),
                              ) {
                              @bridge.value("workspace-first")
                            } else {
                              @bridge.value("web-first")
                            },
                          ),
                          ("review_policy", @bridge.value("bookkeeper_review")),
                          ("enabled", @bridge.value(true)),
                        ]),
                      ],
                    ),
                  ),
                ]),
              ]),
              "then",
              [
                @bridge.value((v_response : @bridge.V) => {
                  if @bridge.truth(@bridge.get(v_response, "ok")) {
                    @bridge.call(v_response, "json", [])
                  } else {
                    @bridge.call(
                      @bridge.environment(bindings, "Promise"),
                      "reject",
                      [
                        @bridge.construct(
                          @bridge.environment(bindings, "Error"),
                          [@bridge.value("setup failed")],
                        ),
                      ],
                    )
                  }
                }),
              ],
            ),
            "then",
            [
              @bridge.value((v_goal : @bridge.V) => {
                let v_standing_goal_id : @bridge.V = @bridge.call(
                  @bridge.invoke(@bridge.environment(bindings, "String"), [
                    @bridge.alternative(
                      @bridge.alternative(@bridge.get(v_goal, "id"), () => {
                        @bridge.get(v_goal, "standing_goal_id")
                      }),
                      () => @bridge.value(""),
                    ),
                  ]),
                  "trim",
                  [],
                )
                if @bridge.truth(
                    @bridge.value(!@bridge.truth(v_standing_goal_id)),
                  ) {
                  return @bridge.throw_error(
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("missing standing work identity"),
                    ]),
                  )
                }
                return @bridge.invoke(@bridge.environment(bindings, "fetch"), [
                  @bridge.value("/api/source-subscriptions"),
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
                      @bridge.call(
                        @bridge.environment(bindings, "JSON"),
                        "stringify",
                        [
                          @bridge.object([
                            ("action", @bridge.value("activate")),
                            (
                              "workspace_id",
                              @bridge.alternative(
                                @bridge.get(v_server_state.val, "workspace_id"),
                                () => @bridge.value(""),
                              ),
                            ),
                            ("id", @bridge.get(v_record, "id")),
                            ("standing_goal_id", v_standing_goal_id),
                          ]),
                        ],
                      ),
                    ),
                  ]),
                ])
              }),
            ],
          ),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("link failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_active : @bridge.V) => {
            @bridge.put(
              v_feature_state.val,
              "source_subscriptions",
              @bridge.invoke(v_source_subscription_transition.val, [
                @bridge.get(v_feature_state.val, "source_subscriptions"),
                v_active,
              ]),
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "source_subscription_status",
              @bridge.value("This source will now be checked in the background"),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          @bridge.put(
            v_feature_state.val,
            "source_subscription_status",
            @bridge.value(
              "Source saved. Background setup needs MoonTown; you can retry here.",
            ),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_load_living_artifacts(
  bindings : @bridge.V,
  v_load_living_artifacts : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_ensure_living_artifact_runtime : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_load_living_artifacts.val = @bridge.value(() => {
    let v_workspace_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_workspace_id))) {
      @bridge.put(v_feature_state.val, "living_artifacts", @bridge.list([]))
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "living_artifacts_loaded_for",
        @bridge.value(""),
      )
      |> ignore
      return @bridge.missing
    }
    @bridge.call(
      @bridge.invoke(v_ensure_living_artifact_runtime.val, []),
      "catch",
      [@bridge.value(() => @bridge.missing)],
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_feature_state.val, "living_artifacts_loaded_for"),
            v_workspace_id,
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(v_feature_state.val, "living_artifacts", @bridge.list([]))
    |> ignore
    @bridge.put(
      v_feature_state.val,
      "living_artifacts_loaded_for",
      v_workspace_id,
    )
    |> ignore
    @bridge.put(
      v_feature_state.val,
      "living_artifact_status",
      @bridge.value("Loading artifacts…"),
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value(
              "/api/living-artifacts?workspace_id=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_workspace_id],
                ),
              ) +
              "",
            ),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("load failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_payload : @bridge.V) => {
            @bridge.put(
              v_feature_state.val,
              "living_artifacts",
              if @bridge.truth(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [@bridge.get(v_payload, "artifacts")],
                  ),
                ) {
                @bridge.get(v_payload, "artifacts")
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "living_artifact_status",
              @bridge.value(""),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          @bridge.put(
            v_feature_state.val,
            "living_artifacts_loaded_for",
            @bridge.value(""),
          )
          |> ignore
          @bridge.put(
            v_feature_state.val,
            "living_artifact_status",
            @bridge.value("Living artifacts could not be loaded"),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_create_living_artifact(
  bindings : @bridge.V,
  v_create_living_artifact : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_living_artifact_runtime : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_create_living_artifact.val = @bridge.value((v_record : @bridge.V) => {
    @bridge.put(
      v_feature_state.val,
      "living_artifact_status",
      @bridge.value("Creating artifact…"),
    )
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value("/api/living-artifacts"),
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
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    {
                      let object_61633 = @bridge.object([])
                      @bridge.put(
                        object_61633,
                        "action",
                        @bridge.value("create"),
                      )
                      |> ignore
                      @bridge.put(
                        object_61633,
                        "workspace_id",
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "workspace_id"),
                          () => @bridge.value(""),
                        ),
                      )
                      |> ignore
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_61633, v_record],
                      )
                      |> ignore
                      object_61633
                    },
                  ],
                ),
              ),
            ]),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("create failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_artifact : @bridge.V) => {
            @bridge.put(
              v_feature_state.val,
              "living_artifacts",
              if @bridge.truth(v_living_artifact_runtime.val) {
                @bridge.call(
                  v_living_artifact_runtime.val,
                  "livingArtifactTransition",
                  [
                    @bridge.get(v_feature_state.val, "living_artifacts"),
                    v_artifact,
                  ],
                )
              } else {
                @bridge.list(
                  @bridge.spread([
                    @bridge.list([v_artifact]),
                    @bridge.call(
                      @bridge.environment(bindings, "Array"),
                      "from",
                      [
                        @bridge.call(
                          @bridge.get(v_feature_state.val, "living_artifacts"),
                          "filter",
                          [
                            @bridge.value((v_item : @bridge.V) => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(v_item, "id"),
                                  @bridge.get(v_artifact, "id"),
                                ),
                              )
                            }),
                          ],
                        ),
                      ],
                    ),
                  ]),
                )
              },
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "living_artifact_draft",
              @bridge.null_value,
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "living_artifact_status",
              @bridge.value("Artifact created"),
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "toolbox_open",
              @bridge.value(false),
            )
            |> ignore
            @bridge.invoke(v_forward.val, [
              @bridge.value("open-path"),
              @bridge.alternative(@bridge.get(v_artifact, "path"), () => {
                @bridge.value("")
              }),
            ])
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          @bridge.put(
            v_feature_state.val,
            "living_artifact_status",
            @bridge.value("This artifact could not be created"),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_load_document_review_threads(
  bindings : @bridge.V,
  v_load_document_review_threads : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_review_viewer_id : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_load_document_review_threads.val = @bridge.value(() => {
    let v_baseline : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_workspace_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    let v_document_path : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(
          @bridge.get(v_server_state.val, "selected_document"),
          () => @bridge.value(""),
        ),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
          @bridge.value(!@bridge.truth(v_document_path))
        }),
      ) {
      return @bridge.missing
    }
    v_baseline.val = @bridge.invoke(@bridge.environment(bindings, "String"), [
      @bridge.alternative(
        @bridge.get(@bridge.get(v_server_state.val, "office"), "baseline"),
        () => @bridge.value(""),
      ),
    ])
    let v_key : @bridge.V = @bridge.value(
      "" +
      @bridge.text(v_workspace_id) +
      ":" +
      @bridge.text(v_document_path) +
      ":" +
      @bridge.text(v_baseline.val) +
      "",
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_feature_state.val, "review_threads_loaded_for"),
            v_key,
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(v_feature_state.val, "review_threads_loaded_for", v_key)
    |> ignore
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value(
              "/api/document-review-threads?workspace_id=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_workspace_id],
                ),
              ) +
              "&document_path=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_document_path],
                ),
              ) +
              "&baseline=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [v_baseline.val],
                ),
              ) +
              "&viewer_id=" +
              @bridge.text(
                @bridge.invoke(
                  @bridge.environment(bindings, "encodeURIComponent"),
                  [@bridge.invoke(v_review_viewer_id.val, [])],
                ),
              ) +
              "",
            ),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_response, "ok")) {
                @bridge.call(v_response, "json", [])
              } else {
                @bridge.call(
                  @bridge.environment(bindings, "Promise"),
                  "reject",
                  [
                    @bridge.construct(@bridge.environment(bindings, "Error"), [
                      @bridge.value("load failed"),
                    ]),
                  ],
                )
              }
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_payload : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    v_key,
                    @bridge.value(
                      "" +
                      @bridge.text(
                        @bridge.get(v_server_state.val, "workspace_id"),
                      ) +
                      ":" +
                      @bridge.text(
                        @bridge.get(v_server_state.val, "selected_document"),
                      ) +
                      ":" +
                      @bridge.text(
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.get(v_server_state.val, "office"),
                            "baseline",
                          ),
                          () => @bridge.value(""),
                        ),
                      ) +
                      "",
                    ),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              v_feature_state.val,
              "review_threads",
              if @bridge.truth(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [@bridge.get(v_payload, "threads")],
                  ),
                ) {
                @bridge.get(v_payload, "threads")
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "review_counts",
              @bridge.object([
                (
                  "open",
                  @bridge.alternative(
                    @bridge.invoke(@bridge.environment(bindings, "Number"), [
                      @bridge.get(v_payload, "open_count"),
                    ]),
                    () => @bridge.value(0),
                  ),
                ),
                (
                  "unread",
                  @bridge.alternative(
                    @bridge.invoke(@bridge.environment(bindings, "Number"), [
                      @bridge.get(v_payload, "unread_count"),
                    ]),
                    () => @bridge.value(0),
                  ),
                ),
                (
                  "required",
                  @bridge.alternative(
                    @bridge.invoke(@bridge.environment(bindings, "Number"), [
                      @bridge.get(v_payload, "required_action_count"),
                    ]),
                    () => @bridge.value(0),
                  ),
                ),
                (
                  "pinned",
                  @bridge.alternative(
                    @bridge.invoke(@bridge.environment(bindings, "Number"), [
                      @bridge.get(v_payload, "pinned_count"),
                    ]),
                    () => @bridge.value(0),
                  ),
                ),
              ]),
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "review_participants",
              if @bridge.truth(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [@bridge.get(v_payload, "participants")],
                  ),
                ) {
                @bridge.get(v_payload, "participants")
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "review_thread_status",
              @bridge.value(""),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  v_key,
                  @bridge.value(
                    "" +
                    @bridge.text(
                      @bridge.get(v_server_state.val, "workspace_id"),
                    ) +
                    ":" +
                    @bridge.text(
                      @bridge.get(v_server_state.val, "selected_document"),
                    ) +
                    ":" +
                    @bridge.text(
                      @bridge.alternative(
                        @bridge.get(
                          @bridge.get(v_server_state.val, "office"),
                          "baseline",
                        ),
                        () => @bridge.value(""),
                      ),
                    ) +
                    "",
                  ),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_feature_state.val,
            "review_thread_status",
            @bridge.value("Review discussions could not be loaded"),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_save_document_review_thread(
  bindings : @bridge.V,
  v_save_document_review_thread : Ref[@bridge.V],
  v_document_key : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_review_viewer_id : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_load_document_review_threads : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_save_document_review_thread.val = @bridge.value((v_record : @bridge.V) => {
    let v_context : @bridge.V = @bridge.invoke(v_document_key.val, [])
    @bridge.put(
      v_feature_state.val,
      "review_thread_status",
      @bridge.value("Saving…"),
    )
    |> ignore
    let v_parent : @bridge.V = @bridge.call(
      @bridge.get(v_feature_state.val, "review_threads"),
      "find",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "kind"),
                @bridge.value("thread"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(v_record, "thread_id"),
                ),
              )
            },
          )
        }),
      ],
    )
    @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value("/api/document-review-threads"),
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
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    {
                      let object_64557 = @bridge.object([])
                      @bridge.put(
                        object_64557,
                        "workspace_id",
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "workspace_id"),
                          () => @bridge.value(""),
                        ),
                      )
                      |> ignore
                      @bridge.put(
                        object_64557,
                        "document_path",
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "selected_document"),
                          () => @bridge.value(""),
                        ),
                      )
                      |> ignore
                      @bridge.put(
                        object_64557,
                        "document_baseline",
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.get(v_server_state.val, "office"),
                            "baseline",
                          ),
                          () => @bridge.value(""),
                        ),
                      )
                      |> ignore
                      @bridge.put(
                        object_64557,
                        "author_id",
                        @bridge.invoke(v_review_viewer_id.val, []),
                      )
                      |> ignore
                      @bridge.put(
                        object_64557,
                        "author",
                        @bridge.alternative(
                          @bridge.get(
                            @bridge.invoke(v_read_stored.val, [
                              @bridge.value("moondesk.room-profile.v1"),
                              @bridge.object([]),
                            ]),
                            "name",
                          ),
                          () => @bridge.value("You"),
                        ),
                      )
                      |> ignore
                      @bridge.put(
                        object_64557,
                        "expected_revision",
                        @bridge.alternative(
                          @bridge.invoke(
                            @bridge.environment(bindings, "Number"),
                            [@bridge.get(v_parent, "revision")],
                          ),
                          () => @bridge.value(0),
                        ),
                      )
                      |> ignore
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_64557, v_record],
                      )
                      |> ignore
                      object_64557
                    },
                  ],
                ),
              ),
            ]),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              @bridge.promise(() => {
                let v_payload : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_response, "json", []),
                    "catch",
                    [@bridge.value(() => @bridge.object([]))],
                  ),
                )
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_response, "status"),
                        @bridge.value(409),
                      ),
                    ),
                  ) {
                  @bridge.put(
                    v_feature_state.val,
                    "review_threads_loaded_for",
                    @bridge.value(""),
                  )
                  |> ignore
                  @bridge.put(
                    v_feature_state.val,
                    "review_thread_status",
                    @bridge.value(
                      "This discussion changed elsewhere. MoonDesk loaded the latest version.",
                    ),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_load_document_review_threads.val, [])
                  |> ignore
                  return @bridge.null_value
                }
                if @bridge.truth(
                    @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  ) {
                  return @bridge.invalid(
                    @bridge.checked_construct(
                      @bridge.environment(bindings, "Error"),
                      [@bridge.value("save failed")],
                    ),
                  )
                }
                return v_payload
              })
            }),
          ],
        ),
        "then",
        [
          @bridge.value((v_saved : @bridge.V) => {
            if @bridge.truth(@bridge.value(!@bridge.truth(v_saved))) {
              return @bridge.missing
            }
            let v_draft_key : @bridge.V = @bridge.value(
              "" +
              @bridge.text(v_context) +
              ":" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_record, "action"),
                        @bridge.value("reply"),
                      ),
                    ),
                  ) {
                  @bridge.get(v_record, "thread_id")
                } else {
                  @bridge.value("new")
                },
              ) +
              "",
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("create"),
                      @bridge.value("reply"),
                    ]),
                    "includes",
                    [@bridge.get(v_record, "action")],
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.method_if(
                          @bridge.get(
                            @bridge.call(
                              @bridge.get(v_feature_state.val, "review_drafts"),
                              "get",
                              [v_draft_key],
                            ),
                            "detail",
                          ),
                          "trim",
                          [],
                        ),
                        @bridge.get(v_record, "detail"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.call(
                @bridge.get(v_feature_state.val, "review_drafts"),
                "delete",
                [v_draft_key],
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    v_context,
                    @bridge.invoke(v_document_key.val, []),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              v_feature_state.val,
              "review_threads_loaded_for",
              @bridge.value(""),
            )
            |> ignore
            @bridge.put(
              v_feature_state.val,
              "review_thread_status",
              @bridge.value("Saved"),
            )
            |> ignore
            @bridge.invoke(v_load_document_review_threads.val, []) |> ignore
            @bridge.missing
          }),
        ],
      ),
      "catch",
      [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  v_context,
                  @bridge.invoke(v_document_key.val, []),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_feature_state.val,
            "review_thread_status",
            @bridge.value("Review discussion could not be saved"),
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_mark_document_reviews_read(
  v_mark_document_reviews_read : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_save_document_review_thread : Ref[@bridge.V],
  v_review_viewer_id : Ref[@bridge.V],
) -> Unit {
  v_mark_document_reviews_read.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(@bridge.get(v_server_state.val, "workspace_id")),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(v_server_state.val, "selected_document"),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    @bridge.invoke(v_save_document_review_thread.val, [
      @bridge.object([
        ("action", @bridge.value("mark-read")),
        ("viewer_id", @bridge.invoke(v_review_viewer_id.val, [])),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_queue_followup(
  bindings : @bridge.V,
  v_queue_followup : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_save_queued_followups : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_queue_followup.val = @bridge.value((v_text : @bridge.V) => {
    let v_value : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(v_text, () => @bridge.value("")),
      ]),
      "trim",
      [],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_value))) {
      return @bridge.missing
    }
    @bridge.call(@bridge.get(v_feature_state.val, "queued_followups"), "push", [
      @bridge.object([
        (
          "id",
          @bridge.value(
            "followup-" +
            @bridge.text(
              @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
            ) +
            "-" +
            @bridge.text(
              @bridge.get(
                @bridge.get(v_feature_state.val, "queued_followups"),
                "length",
              ),
            ) +
            "",
          ),
        ),
        ("text", v_value),
        ("state", @bridge.value("draft")),
        (
          "created_at",
          @bridge.call(
            @bridge.construct(@bridge.environment(bindings, "Date"), []),
            "toISOString",
            [],
          ),
        ),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_save_queued_followups.val, []) |> ignore
    @bridge.invoke(v_forward.val, [
      @bridge.value("set-chat-prompt"),
      @bridge.value(""),
    ])
    |> ignore
    @bridge.put(
      v_feature_state.val,
      "thread_status",
      @bridge.value("Follow-up queued. You can still edit or reorder it."),
    )
    |> ignore
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
}

///|
fn wire_task_is_busy(
  bindings : @bridge.V,
  v_task_is_busy : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
) -> Unit {
  v_task_is_busy.val = @bridge.value(() => {
    let v_status : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "request_status"), () => {
          @bridge.value("")
        }),
      ]),
      "toLowerCase",
      [],
    )
    return @bridge.call(
      @bridge.list([
        @bridge.value("sending"),
        @bridge.value("working"),
        @bridge.value("generating"),
        @bridge.value("queued"),
      ]),
      "some",
      [
        @bridge.value((v_value : @bridge.V) => {
          @bridge.call(v_status, "includes", [v_value])
        }),
      ],
    )
  })
}

///|
fn wire_should_auto_send_followup(
  v_should_auto_send_followup : Ref[@bridge.V],
) -> Unit {
  v_should_auto_send_followup.val = @bridge.value((
    v_previous_busy : @bridge.V,
    v_current_busy : @bridge.V,
    v_suppressed : @bridge.V,
  ) => {
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.value(@bridge.equal(v_previous_busy, @bridge.value(true))),
        () => @bridge.value(@bridge.equal(v_current_busy, @bridge.value(false))),
      ),
      () => @bridge.value(!@bridge.truth(v_suppressed)),
    )
  })
}

///|
fn wire_maybe_send_next_followup(
  bindings : @bridge.V,
  v_maybe_send_next_followup : Ref[@bridge.V],
  v_task_is_busy : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_save_queued_followups : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
) -> Unit {
  v_maybe_send_next_followup.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.alternative(@bridge.invoke(v_task_is_busy.val, []), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.get(v_feature_state.val, "queued_followups"),
                "length",
              ),
            ),
          )
        }),
      ) {
      return @bridge.missing
    }
    let v_next : @bridge.V = @bridge.call(
      @bridge.get(v_feature_state.val, "queued_followups"),
      "find",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_item, "state"),
              @bridge.value("sending"),
            ),
          )
        }),
      ],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_next))) {
      return @bridge.missing
    }
    @bridge.put(v_next, "state", @bridge.value("sending")) |> ignore
    @bridge.invoke(v_save_queued_followups.val, []) |> ignore
    @bridge.call(@bridge.environment(bindings, "globalThis"), "setTimeout", [
      @bridge.value(() => {
        @bridge.invoke(v_forward.val, [
          @bridge.value("submit-chat-prompt"),
          @bridge.get(v_next, "text"),
        ])
      }),
      @bridge.value(0),
    ])
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_persist_enabled_pack_ids(
  bindings : @bridge.V,
  v_persist_enabled_pack_ids : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
) -> Unit {
  v_persist_enabled_pack_ids.val = @bridge.value((v_enabled : @bridge.V) => {
    let v_stored : @bridge.V = @bridge.invoke(v_read_stored.val, [
      @bridge.get(v_storage_keys.val, "packs"),
      @bridge.object([]),
    ])
    let v_all : @bridge.V = if @bridge.truth(
        @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
          v_stored,
        ]),
      ) {
      @bridge.object([])
    } else {
      v_stored
    }
    @bridge.put(
      v_all,
      @bridge.text(
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("workspace")
        }),
      ),
      @bridge.call(@bridge.environment(bindings, "Array"), "from", [v_enabled]),
    )
    |> ignore
    @bridge.invoke(v_write_stored.val, [
      @bridge.get(v_storage_keys.val, "packs"),
      v_all,
    ])
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_persist_current_thread(
  bindings : @bridge.V,
  v_persist_current_thread : Ref[@bridge.V],
  v_pending_task_transition : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_draft_task_id : Ref[@bridge.V],
  v_conversation_conflicts : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_conversation_persistence_fingerprint : Ref[@bridge.V],
  v_last_thread_persistence_fingerprint : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_bounded_text : Ref[@bridge.V],
  v_normalize_document_paths : Ref[@bridge.V],
  v_artifact_paths_from_chat : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
  v_server_threads_by_workspace : Ref[@bridge.V],
  v_server_conversation_record : Ref[@bridge.V],
  v_queue_server_conversation_write : Ref[@bridge.V],
) -> Unit {
  v_persist_current_thread.val = @bridge.value(() => {
    let v_chat : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_position : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_threads : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(v_pending_task_transition.val, () => {
          @bridge.get(v_server_state.val, "chat_projection_pending")
        }),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_server_state.val, "workspace_mode"),
            @bridge.value("Wiki"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_active_task_id : @bridge.V = @bridge.call(
      @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_server_state.val, "task_id"), () => {
          @bridge.value("")
        }),
      ]),
      "trim",
      [],
    )
    v_chat.val = if @bridge.truth(
        @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
          @bridge.get(v_server_state.val, "chat"),
        ]),
      ) {
      @bridge.get(v_server_state.val, "chat")
    } else {
      @bridge.list([])
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_active_task_id)), () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_chat.val, "length")))
          }),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_server_state.val, "request_prompt")),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_workspace_id : @bridge.V = @bridge.alternative(
      @bridge.get(v_server_state.val, "workspace_id"),
      () => @bridge.value("workspace"),
    )
    let v_task_id : @bridge.V = @bridge.alternative(v_active_task_id, () => {
      v_draft_task_id.val = @bridge.alternative(v_draft_task_id.val, () => {
        @bridge.value(
          "draft-" +
          @bridge.text(
            @bridge.call(
              @bridge.get(@bridge.environment(bindings, "globalThis"), "crypto"),
              "randomUUID",
              [],
            ),
          ) +
          "",
        )
      })
      v_draft_task_id.val
    })
    if @bridge.truth(
        @bridge.call(v_conversation_conflicts.val, "has", [
          @bridge.value(
            "" +
            @bridge.text(v_workspace_id) +
            "::" +
            @bridge.text(v_task_id) +
            "",
          ),
        ]),
      ) {
      return @bridge.missing
    }
    let v_previous : @bridge.V = @bridge.call(
      @bridge.invoke(v_current_threads.val, []),
      "find",
      [
        @bridge.value((v_thread : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_thread, "id"), v_task_id))
        }),
      ],
    )
    let v_previous_position : @bridge.V = @bridge.alternative(
      @bridge.get(v_previous, "position"),
      () => @bridge.object([]),
    )
    let v_local_panel : @bridge.V = if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([@bridge.value("threads"), @bridge.value("tasks")]),
              "includes",
              [@bridge.get(v_feature_state.val, "toolbox_tab")],
            ),
          ),
        ),
      ) {
      @bridge.object([
        ("open", @bridge.get(v_feature_state.val, "toolbox_open")),
        ("tab", @bridge.get(v_feature_state.val, "toolbox_tab")),
      ])
    } else {
      @bridge.get(v_previous_position, "panel")
    }
    v_position.val = @bridge.invoke(@bridge.get(bindings, "taskPosition"), [
      v_server_state.val,
      @bridge.object([
        (
          "chat_scroll",
          @bridge.alternative(@bridge.get(v_previous_position, "chat_scroll"), () => {
            @bridge.value(0)
          }),
        ),
        ("panel", v_local_panel),
      ]),
    ])
    let v_persistence_fingerprint : @bridge.V = @bridge.add(
      @bridge.add(
        v_workspace_id,
        @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
          v_position.val,
        ]),
      ),
      @bridge.invoke(v_conversation_persistence_fingerprint.val, [
        v_task_id,
        @bridge.alternative(
          @bridge.get(v_server_state.val, "selected_document"),
          () => @bridge.value(""),
        ),
        @bridge.alternative(@bridge.get(v_server_state.val, "request_status"), () => {
          @bridge.value("")
        }),
        v_chat.val,
      ]),
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            v_persistence_fingerprint,
            v_last_thread_persistence_fingerprint.val,
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_all : @bridge.V = @bridge.invoke(v_read_stored.val, [
      @bridge.get(v_storage_keys.val, "threads"),
      @bridge.object([]),
    ])
    v_threads.val = if @bridge.truth(
        @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
          @bridge.get(v_all, @bridge.text(v_workspace_id)),
        ]),
      ) {
      @bridge.get(v_all, @bridge.text(v_workspace_id))
    } else {
      @bridge.list([])
    }
    let v_first_user : @bridge.V = @bridge.alternative(
      @bridge.alternative(
        @bridge.alternative(@bridge.get(v_server_state.val, "work_title"), () => {
          @bridge.get(
            @bridge.call(v_chat.val, "find", [
              @bridge.value((v_entry : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_entry, "role"),
                    @bridge.value("user"),
                  ),
                )
              }),
            ]),
            "content",
          )
        }),
        () => @bridge.get(v_server_state.val, "request_prompt"),
      ),
      () => @bridge.value("Task"),
    )
    let v_record : @bridge.V = @bridge.object([
      ("id", v_task_id),
      (
        "title",
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_previous, "title"), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_previous, "title"),
                  @bridge.value("Document conversation"),
                ),
              )
            }),
          ) {
          @bridge.get(v_previous, "title")
        } else {
          @bridge.invoke(v_bounded_text.val, [v_first_user, @bridge.value(72)])
        },
      ),
      (
        "document",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.get(v_server_state.val, "selected_document"),
            () => @bridge.get(v_previous, "document"),
          ),
          () => @bridge.value(""),
        ),
      ),
      (
        "documents",
        @bridge.invoke(v_normalize_document_paths.val, [
          @bridge.get(v_server_state.val, "selected_document"),
          @bridge.get(v_previous, "document"),
          @bridge.get(v_previous, "documents"),
          @bridge.get(v_previous_position, "files"),
          @bridge.get(v_position.val, "files"),
          @bridge.invoke(v_artifact_paths_from_chat.val, [v_chat.val]),
        ]),
      ),
      (
        "baseline",
        @bridge.alternative(
          @bridge.alternative(
            @bridge.get(@bridge.get(v_server_state.val, "office"), "baseline"),
            () => @bridge.get(v_previous, "baseline"),
          ),
          () => @bridge.value(""),
        ),
      ),
      (
        "updated_at",
        @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
      ),
      (
        "status",
        @bridge.alternative(@bridge.get(v_server_state.val, "request_status"), () => {
          @bridge.value("ready")
        }),
      ),
      (
        "archived",
        @bridge.value(
          !@bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_previous, "archived"))),
          ),
        ),
      ),
      (
        "revision",
        @bridge.alternative(
          @bridge.invoke(@bridge.environment(bindings, "Number"), [
            @bridge.get(v_previous, "revision"),
          ]),
          () => @bridge.value(0),
        ),
      ),
      ("draft", @bridge.value(!@bridge.truth(v_active_task_id))),
      (
        "position",
        {
          let object_69894 = @bridge.object([])
          @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
            object_69894,
            v_position.val,
          ])
          |> ignore
          @bridge.put(
            object_69894,
            "updated_at",
            @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
          )
          |> ignore
          object_69894
        },
      ),
      (
        "chat",
        @bridge.call(
          @bridge.call(v_chat.val, "slice", [
            @bridge.value(-@bridge.number(@bridge.value(240))),
          ]),
          "map",
          [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.object([
                (
                  "role",
                  @bridge.invoke(@bridge.environment(bindings, "String"), [
                    @bridge.alternative(@bridge.get(v_entry, "role"), () => {
                      @bridge.value("")
                    }),
                  ]),
                ),
                (
                  "content",
                  @bridge.call(
                    @bridge.invoke(@bridge.environment(bindings, "String"), [
                      @bridge.alternative(@bridge.get(v_entry, "content"), () => {
                        @bridge.value("")
                      }),
                    ]),
                    "slice",
                    [@bridge.value(0), @bridge.value(240000)],
                  ),
                ),
              ])
            }),
          ],
        ),
      ),
    ])
    @bridge.put(
      v_all,
      @bridge.text(v_workspace_id),
      @bridge.call(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.list([v_record]),
              @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                @bridge.call(v_threads.val, "filter", [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        !@bridge.equal(@bridge.get(v_item, "id"), v_task_id),
                      ),
                      () => {
                        @bridge.alternative(
                          @bridge.value(!@bridge.truth(v_active_task_id)),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(v_item, "id"),
                                v_draft_task_id.val,
                              ),
                            )
                          },
                        )
                      },
                    )
                  }),
                ]),
              ]),
            ]),
          ),
          "sort",
          [
            @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
              @bridge.value(
                @bridge.number(@bridge.get(v_right, "updated_at")) -
                @bridge.number(@bridge.get(v_left, "updated_at")),
              )
            }),
          ],
        ),
        "slice",
        [@bridge.value(0), @bridge.value(24)],
      ),
    )
    |> ignore
    @bridge.invoke(v_write_stored.val, [
      @bridge.get(v_storage_keys.val, "threads"),
      v_all,
    ])
    |> ignore
    let v_server_threads : @bridge.V = @bridge.call(
      @bridge.invoke(v_current_threads.val, []),
      "filter",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(!@bridge.equal(@bridge.get(v_item, "id"), v_task_id)),
            () => {
              @bridge.alternative(
                @bridge.value(!@bridge.truth(v_active_task_id)),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_item, "id"),
                      v_draft_task_id.val,
                    ),
                  )
                },
              )
            },
          )
        }),
      ],
    )
    @bridge.call(v_server_threads_by_workspace.val, "set", [
      v_workspace_id,
      @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.list([v_record]),
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              v_server_threads,
            ]),
          ]),
        ),
        "slice",
        [@bridge.value(0), @bridge.value(256)],
      ),
    ])
    |> ignore
    if @bridge.truth(v_active_task_id) {
      if @bridge.truth(v_draft_task_id.val) {
        let v_bindings : @bridge.V = @bridge.invoke(v_read_stored.val, [
          @bridge.value("moondesk.task-schedules.v1"),
          @bridge.object([]),
        ])
        let mut v_changed : @bridge.V = @bridge.value(false)
        for
          item_70687 in @bridge.entries(
            @bridge.call(@bridge.environment(bindings, "Object"), "entries", [
              v_bindings,
            ]),
          ) {
          let group_70698 : @bridge.V = item_70687
          let v_id : @bridge.V = @bridge.get(group_70698, "0")
          let v_binding : @bridge.V = @bridge.get(group_70698, "1")
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_binding, "workspaceId"),
                    v_workspace_id,
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_binding, "conversationId"),
                      v_draft_task_id.val,
                    ),
                  )
                },
              ),
            ) {
            @bridge.put(v_binding, "previousDraft", v_draft_task_id.val)
            |> ignore
            @bridge.put(v_binding, "conversationId", v_active_task_id) |> ignore
            ({
              v_changed = @bridge.value(true)
              v_changed
            })
            |> ignore
            @bridge.call(
              @bridge.call(
                @bridge.invoke(
                  @bridge.get(bindings, "load:./task-schedule-runtime.js"),
                  [],
                ),
                "then",
                [
                  @bridge.value((v_runtime : @bridge.V) => {
                    @bridge.call(v_runtime, "bindExistingSchedule", [
                      v_id, v_binding,
                    ])
                  }),
                ],
              ),
              "catch",
              [@bridge.value(() => @bridge.missing)],
            )
            |> ignore
          }
        }
        if @bridge.truth(v_changed) {
          @bridge.invoke(v_write_stored.val, [
            @bridge.value("moondesk.task-schedules.v1"),
            v_bindings,
          ])
          |> ignore
        }
      }
      let v_next : @bridge.V = @bridge.invoke(
        v_server_conversation_record.val,
        [v_record],
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_previous)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [@bridge.get(v_next, "entries")],
                ),
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    @bridge.get(
                      @bridge.invoke(v_server_conversation_record.val, [
                        v_previous,
                      ]),
                      "entries",
                    ),
                  ],
                ),
              ),
            )
          }),
        ) {
        @bridge.invoke(v_queue_server_conversation_write.val, [v_next])
        |> ignore
      }
      ({
        v_draft_task_id.val = @bridge.value("")
        v_draft_task_id.val
      })
      |> ignore
    }
    ({
      v_last_thread_persistence_fingerprint.val = v_persistence_fingerprint
      v_last_thread_persistence_fingerprint.val
    })
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_update_thread(
  bindings : @bridge.V,
  v_update_thread : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_server_threads_by_workspace : Ref[@bridge.V],
  v_queue_server_conversation_write : Ref[@bridge.V],
  v_server_conversation_record : Ref[@bridge.V],
) -> Unit {
  v_update_thread.val = @bridge.value((
    v_thread_id : @bridge.V,
    v_update : @bridge.V,
  ) => {
    let v_threads : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_all : @bridge.V = @bridge.invoke(v_read_stored.val, [
      @bridge.get(v_storage_keys.val, "threads"),
      @bridge.object([]),
    ])
    let v_workspace_id : @bridge.V = @bridge.alternative(
      @bridge.get(v_server_state.val, "workspace_id"),
      () => @bridge.value("workspace"),
    )
    v_threads.val = if @bridge.truth(
        @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
          @bridge.get(v_all, @bridge.text(v_workspace_id)),
        ]),
      ) {
      @bridge.get(v_all, @bridge.text(v_workspace_id))
    } else {
      @bridge.list([])
    }
    @bridge.put(
      v_all,
      @bridge.text(v_workspace_id),
      @bridge.call(v_threads.val, "map", [
        @bridge.value((v_thread : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_thread, "id"), v_thread_id),
              ),
            ) {
            let object_71851 = @bridge.object([])
            @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
              object_71851, v_thread,
            ])
            |> ignore
            @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
              object_71851, v_update,
            ])
            |> ignore
            @bridge.put(
              object_71851,
              "updated_at",
              @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
            )
            |> ignore
            object_71851
          } else {
            v_thread
          }
        }),
      ]),
    )
    |> ignore
    @bridge.invoke(v_write_stored.val, [
      @bridge.get(v_storage_keys.val, "threads"),
      v_all,
    ])
    |> ignore
    let v_next : @bridge.V = @bridge.call(
      @bridge.invoke(v_current_threads.val, []),
      "map",
      [
        @bridge.value((v_thread : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_thread, "id"), v_thread_id),
              ),
            ) {
            let object_72029 = @bridge.object([])
            @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
              object_72029, v_thread,
            ])
            |> ignore
            @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
              object_72029, v_update,
            ])
            |> ignore
            @bridge.put(
              object_72029,
              "updated_at",
              @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
            )
            |> ignore
            object_72029
          } else {
            v_thread
          }
        }),
      ],
    )
    @bridge.call(v_server_threads_by_workspace.val, "set", [
      v_workspace_id, v_next,
    ])
    |> ignore
    let v_changed : @bridge.V = @bridge.call(v_next, "find", [
      @bridge.value((v_thread : @bridge.V) => {
        @bridge.value(@bridge.equal(@bridge.get(v_thread, "id"), v_thread_id))
      }),
    ])
    if @bridge.truth(
        @bridge.and_then(v_changed, () => {
          @bridge.value(!@bridge.truth(@bridge.get(v_changed, "draft")))
        }),
      ) {
      @bridge.invoke(v_queue_server_conversation_write.val, [
        @bridge.invoke(v_server_conversation_record.val, [v_changed]),
      ])
      |> ignore
    }
    @bridge.missing
  })
}

///|
fn wire_maybe_restore_current_thread(
  bindings : @bridge.V,
  v_maybe_restore_current_thread : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_document_key : Ref[@bridge.V],
  v_should_restore_document_thread : Ref[@bridge.V],
  v_restored_document_keys : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_thread_matches_document : Ref[@bridge.V],
  v_restore_task : Ref[@bridge.V],
) -> Unit {
  v_maybe_restore_current_thread.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_server_state.val, "workspace_mode"),
                @bridge.value("Wiki"),
              ),
            ),
            () => @bridge.get(v_server_state.val, "request_prompt"),
          ),
          () => @bridge.get(v_server_state.val, "chat_projection_pending"),
        ),
      ) {
      return @bridge.missing
    }
    let v_key : @bridge.V = @bridge.invoke(v_document_key.val, [])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.invoke(v_should_restore_document_thread.val, [
              @bridge.get(v_server_state.val, "task_id"),
              @bridge.get(
                @bridge.alternative(@bridge.get(v_server_state.val, "chat"), () => {
                  @bridge.list([])
                }),
                "length",
              ),
              @bridge.call(v_restored_document_keys.val, "has", [v_key]),
              @bridge.get(v_server_state.val, "request_prompt"),
              @bridge.get(v_server_state.val, "chat_draft_has_context"),
            ]),
          ),
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.environment(bindings, "globalThis"),
              "__moondeskWorkspaceFeaturesDispatch",
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.call(v_restored_document_keys.val, "add", [v_key]) |> ignore
    let v_thread : @bridge.V = @bridge.call(
      @bridge.invoke(v_current_threads.val, []),
      "find",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(!@bridge.truth(@bridge.get(v_item, "archived"))),
            () => {
              @bridge.invoke(v_thread_matches_document.val, [
                v_item,
                @bridge.alternative(
                  @bridge.get(v_server_state.val, "selected_document"),
                  () => @bridge.value(""),
                ),
              ])
            },
          )
        }),
      ],
    )
    if @bridge.truth(v_thread) {
      @bridge.invoke(v_restore_task.val, [
        v_thread,
        @bridge.missing,
        @bridge.value(true),
      ])
      |> ignore
    }
    @bridge.missing
  })
}

///|
fn wire_restore_task(
  bindings : @bridge.V,
  v_restore_task : Ref[@bridge.V],
  v_conversation_conflicts : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_pending_task_transition : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_pending_task_scroll : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
) -> Unit {
  v_restore_task.val = @bridge.value((
    v_thread : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let mut v_thread = v_thread
    let v_document_path : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.or_else(
        @bridge.or_else(
          @bridge.get(@bridge.get(v_thread, "position"), "document"),
          () => @bridge.get(v_thread, "document"),
        ),
        () => @bridge.value(""),
      )
    })
    let v_automatic_restore : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    @bridge.call(v_conversation_conflicts.val, "delete", [
      @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_server_state.val, "workspace_id")) +
        "::" +
        @bridge.text(@bridge.get(v_thread, "id")) +
        "",
      ),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_thread, "position"))),
      ) {
      ({
        v_thread = {
          let object_73235 = @bridge.object([])
          @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
            object_73235, v_thread,
          ])
          |> ignore
          @bridge.put(
            object_73235,
            "position",
            @bridge.object([
              (
                "files",
                @bridge.call(
                  @bridge.call(
                    @bridge.invoke(@bridge.get(bindings, "taskSources"), [
                      v_thread,
                    ]),
                    "filter",
                    [
                      @bridge.value((v_source : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_source, "kind"),
                            @bridge.value("workspace"),
                          ),
                        )
                      }),
                    ],
                  ),
                  "map",
                  [
                    @bridge.value((v_source : @bridge.V) => {
                      @bridge.get(v_source, "path")
                    }),
                  ],
                ),
              ),
            ]),
          )
          |> ignore
          object_73235
        }
        v_thread
      })
      |> ignore
    }
    ({
      v_pending_task_transition.val = @bridge.object([
        (
          "taskId",
          if @bridge.truth(@bridge.get(v_thread, "draft")) {
            @bridge.value("")
          } else {
            @bridge.get(v_thread, "id")
          },
        ),
        (
          "draftId",
          if @bridge.truth(@bridge.get(v_thread, "draft")) {
            @bridge.get(v_thread, "id")
          } else {
            @bridge.value("")
          },
        ),
        (
          "prompt",
          @bridge.alternative(
            @bridge.get(@bridge.get(v_thread, "position"), "prompt"),
            () => @bridge.value(""),
          ),
        ),
        ("document", v_document_path),
        ("automaticRestore", v_automatic_restore),
        ("panel", @bridge.get(@bridge.get(v_thread, "position"), "panel")),
      ])
      v_pending_task_transition.val
    })
    |> ignore
    if @bridge.truth(@bridge.value(!@bridge.truth(v_automatic_restore))) {
      @bridge.put(
        v_feature_state.val,
        "toolbox_open",
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(@bridge.get(v_thread, "position"), "panel"),
              "open",
            ),
            @bridge.value(true),
          ),
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.get(
            @bridge.get(@bridge.get(v_thread, "position"), "panel"),
            "tab",
          ),
        ) {
        @bridge.put(
          v_feature_state.val,
          "toolbox_tab",
          @bridge.get(
            @bridge.get(@bridge.get(v_thread, "position"), "panel"),
            "tab",
          ),
        )
        |> ignore
      }
    }
    ({
      v_pending_task_scroll.val = @bridge.object([
        ("workspaceId", @bridge.get(v_server_state.val, "workspace_id")),
        (
          "taskId",
          if @bridge.truth(@bridge.get(v_thread, "draft")) {
            @bridge.value("")
          } else {
            @bridge.get(v_thread, "id")
          },
        ),
        (
          "top",
          @bridge.alternative(
            @bridge.invoke(@bridge.environment(bindings, "Number"), [
              @bridge.get(@bridge.get(v_thread, "position"), "chat_scroll"),
            ]),
            () => @bridge.value(0),
          ),
        ),
      ])
      v_pending_task_scroll.val
    })
    |> ignore
    @bridge.invoke(v_forward.val, [
      @bridge.value("restore-thread"),
      if @bridge.truth(@bridge.get(v_thread, "draft")) {
        @bridge.value("")
      } else {
        @bridge.get(v_thread, "id")
      },
      v_document_path,
      @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
        @bridge.alternative(@bridge.get(v_thread, "chat"), () => {
          @bridge.list([])
        }),
      ]),
      @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
        {
          let object_74049 = @bridge.object([])
          @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
            object_74049,
            @bridge.get(v_thread, "position"),
          ])
          |> ignore
          @bridge.put(object_74049, "title", @bridge.get(v_thread, "title"))
          |> ignore
          @bridge.put(
            object_74049,
            "restore_kind",
            if @bridge.truth(v_automatic_restore) {
              @bridge.value("automatic")
            } else {
              @bridge.value("explicit")
            },
          )
          |> ignore
          object_74049
        },
      ]),
    ])
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_forward(
  bindings : @bridge.V,
  v_forward : Ref[@bridge.V],
  v_pending_task_transition : Ref[@bridge.V],
) -> Unit {
  v_forward.val = @bridge.value((
    v_action : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_first : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
    let v_second : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_third : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(""))
    let v_fourth : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value(""))
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_action, @bridge.value("draft-task"))),
          () => @bridge.value(!@bridge.equal(v_second, @bridge.value("code"))),
        ),
      ) {
      ({
        v_pending_task_transition.val = @bridge.object([
          ("taskId", @bridge.value("")),
          ("draftId", @bridge.value("")),
          ("prompt", v_first),
        ])
        v_pending_task_transition.val
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_action, @bridge.value("new-thread"))),
      ) {
      ({
        v_pending_task_transition.val = @bridge.object([
          ("taskId", @bridge.value("")),
          ("draftId", @bridge.value("")),
          ("prompt", @bridge.value("")),
        ])
        v_pending_task_transition.val
      })
      |> ignore
    }
    @bridge.method_if(
      @bridge.environment(bindings, "globalThis"),
      "__moondeskWorkspaceFeaturesDispatch",
      [
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_action]),
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_first]),
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_second]),
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_third]),
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_fourth]),
      ],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_import_captured_files(
  bindings : @bridge.V,
  v_import_captured_files : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
) -> Unit {
  v_import_captured_files.val = @bridge.value((v_files : @bridge.V) => {
    @bridge.promise(() => {
      let v_workspace_id : @bridge.V = @bridge.checked_call(
        @bridge.checked_invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
            @bridge.value("")
          }),
        ]),
        "trim",
        [],
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_workspace_id)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [v_files],
                  ),
                ),
              )
            }),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_files, "length"))),
          ),
        ) {
        return @bridge.missing
      }
      for item_74788 in @bridge.entries(v_files) {
        let v_file : @bridge.V = item_74788
        let v_content : Ref[@bridge.V] = Ref(@bridge.missing)
        v_content.val = @bridge.checked_invoke(
          @bridge.environment(bindings, "String"),
          [
            @bridge.alternative(@bridge.get(v_file, "content"), () => {
              @bridge.value("")
            }),
          ],
        )
        let v_is_data_url : @bridge.V = @bridge.checked_call(
          v_content.val,
          "startsWith",
          [@bridge.value("data:")],
        )
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
                @bridge.value(
                  "/api/workspaces/" +
                  @bridge.text(
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "encodeURIComponent"),
                      [v_workspace_id],
                    ),
                  ) +
                  "/import",
                ),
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
                      @bridge.environment(bindings, "JSON"),
                      "stringify",
                      [
                        @bridge.object([
                          (
                            "kind",
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_file, "source"),
                                    @bridge.value("paste"),
                                  ),
                                ),
                              ) {
                              @bridge.value("paste")
                            } else {
                              @bridge.value("file")
                            },
                          ),
                          (
                            "title",
                            @bridge.checked_invoke(
                              @bridge.environment(bindings, "String"),
                              [
                                @bridge.alternative(
                                  @bridge.get(v_file, "name"),
                                  () => @bridge.value("Captured media"),
                                ),
                              ],
                            ),
                          ),
                          (
                            "filename",
                            @bridge.checked_invoke(
                              @bridge.environment(bindings, "String"),
                              [
                                @bridge.alternative(
                                  @bridge.get(v_file, "name"),
                                  () => @bridge.value("captured-media"),
                                ),
                              ],
                            ),
                          ),
                          (
                            "browser_import_id",
                            @bridge.checked_invoke(
                              @bridge.environment(bindings, "String"),
                              [
                                @bridge.alternative(@bridge.get(v_file, "id"), () => {
                                  @bridge.value("")
                                }),
                              ],
                            ),
                          ),
                          (
                            "content_type",
                            @bridge.checked_invoke(
                              @bridge.environment(bindings, "String"),
                              [
                                @bridge.alternative(
                                  @bridge.get(v_file, "media_type"),
                                  () => {
                                    @bridge.value("application/octet-stream")
                                  },
                                ),
                              ],
                            ),
                          ),
                          (
                            "content",
                            if @bridge.truth(v_is_data_url) {
                              @bridge.value("")
                            } else {
                              v_content.val
                            },
                          ),
                          (
                            "data_url",
                            if @bridge.truth(v_is_data_url) {
                              v_content.val
                            } else {
                              @bridge.value("")
                            },
                          ),
                        ]),
                      ],
                    ),
                  ),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Error"),
                    [
                      @bridge.value(
                        "capture import failed: " +
                        @bridge.text(@bridge.get(v_response, "status")) +
                        "",
                      ),
                    ],
                  ),
                ),
              )
            }
            let v_imported : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "json", []),
            )
            @bridge.checked_invoke(v_forward.val, [
              @bridge.value("attach-captured"),
              @bridge.alternative(@bridge.get(v_imported, "path"), () => {
                @bridge.value("")
              }),
              @bridge.alternative(@bridge.get(v_imported, "data_path"), () => {
                @bridge.value("")
              }),
            ])
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.checked_call(
              @bridge.environment(bindings, "console"),
              "error",
              [@bridge.value("Captured media could not be added"), v_error],
            )
            |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
}

///|
fn wire_pin(
  v_pin : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_pin.val = @bridge.value((
    v_workspace_id : @bridge.V,
    v_path : @bridge.V,
    v_title : @bridge.V,
    v_kind : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.call(@bridge.get(v_feature_state.val, "synthesis"), "some", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "workspace_id"),
                  v_workspace_id,
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_item, "path"), v_path),
                )
              },
            )
          }),
        ]),
      ) {
      @bridge.put(
        v_feature_state.val,
        "synthesis_status",
        @bridge.value("Already pinned"),
      )
      |> ignore
    } else {
      @bridge.call(@bridge.get(v_feature_state.val, "synthesis"), "push", [
        @bridge.object([
          ("workspace_id", v_workspace_id),
          ("path", v_path),
          ("title", v_title),
          ("kind", v_kind),
        ]),
      ])
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "synthesis_status",
        @bridge.value("Pinned " + @bridge.text(v_title) + ""),
      )
      |> ignore
    }
    @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
    |> ignore
    @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(true))
    |> ignore
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
}

///|
fn wire_emit(
  bindings : @bridge.V,
  v_emit : Ref[@bridge.V],
  v_emit_captured_learning : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_local_tool_view : Ref[@bridge.V],
  v_version_target : Ref[@bridge.V],
  v_version_focus : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_load_agent_preferences : Ref[@bridge.V],
  v_load_learning_proposals : Ref[@bridge.V],
  v_load_task_recipes : Ref[@bridge.V],
  v_load_source_subscriptions : Ref[@bridge.V],
  v_load_living_artifacts : Ref[@bridge.V],
  v_load_document_review_threads : Ref[@bridge.V],
  v_persist_current_thread : Ref[@bridge.V],
  v_draft_task_id : Ref[@bridge.V],
  v_restored_document_keys : Ref[@bridge.V],
  v_document_key : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_restore_task : Ref[@bridge.V],
  v_update_thread : Ref[@bridge.V],
  v_bounded_text : Ref[@bridge.V],
  v_save_queued_followups : Ref[@bridge.V],
  v_save_agent_preference : Ref[@bridge.V],
  v_preference_drafts : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_learning_drafts : Ref[@bridge.V],
  v_save_learning_proposal : Ref[@bridge.V],
  v_setup_source_subscription : Ref[@bridge.V],
  v_create_living_artifact : Ref[@bridge.V],
  v_save_document_review_thread : Ref[@bridge.V],
  v_download_review_package : Ref[@bridge.V],
  v_mark_document_reviews_read : Ref[@bridge.V],
  v_try_select_typed_location : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
  v_jump_to_marker : Ref[@bridge.V],
  v_enabled_pack_ids : Ref[@bridge.V],
  v_persist_enabled_pack_ids : Ref[@bridge.V],
  v_check_packs : Ref[@bridge.V],
  v_pin : Ref[@bridge.V],
) -> Unit {
  v_emit.val = @bridge.value((
    v_action : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_first : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(""))
    let v_second : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_third : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(""))
    let v_fourth : @bridge.V = @bridge.defaulted(arg_4, () => @bridge.value(""))
    if @bridge.truth(
        @bridge.call(v_action, "startsWith", [
          @bridge.value("captured-learning-"),
        ]),
      ) {
      @bridge.invoke(v_emit_captured_learning.val, [v_action, v_first, v_second])
      |> ignore
      return @bridge.missing
    }
    let checked_76526 = v_action
    if @bridge.equal(checked_76526, @bridge.value("close-toolbox")) {
      @bridge.put(v_feature_state.val, "used_rule_ids", @bridge.list([]))
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_feature_state.val, "toolbox_tab"),
              @bridge.value("versions"),
            ),
          ),
        ) {
        let v_from : Ref[@bridge.V] = Ref(@bridge.missing)
        ({
          v_local_tool_view.val = @bridge.null_value
          v_local_tool_view.val
        })
        |> ignore
        v_from.val = @bridge.get(v_version_target.val, "from")
        ({
          v_version_target.val = @bridge.null_value
          v_version_target.val
        })
        |> ignore
        @bridge.method_if(v_version_focus.val, "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
        ({
          v_version_focus.val = @bridge.null_value
          v_version_focus.val
        })
        |> ignore
        if @bridge.truth(
            @bridge.and_then(v_from.val, () => {
              @bridge.value(@bridge.equal(v_first, @bridge.value("back")))
            }),
          ) {
          return @bridge.invoke(v_emit.val, [
            @bridge.value("toolbox-tab"),
            v_from.val,
          ])
        }
      }
      @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("toolbox-tab")) {
      @bridge.put(v_feature_state.val, "toolbox_tab", v_first) |> ignore
      @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(true))
      |> ignore
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_first, @bridge.value("preferences"))),
        ) {
        @bridge.invoke(v_load_agent_preferences.val, []) |> ignore
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_first, @bridge.value("learning"))),
        ) {
        @bridge.invoke(v_load_learning_proposals.val, []) |> ignore
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_first, @bridge.value("tasks"))),
        ) {
        @bridge.invoke(v_load_task_recipes.val, []) |> ignore
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_first, @bridge.value("sources"))),
        ) {
        @bridge.invoke(v_load_source_subscriptions.val, []) |> ignore
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_first, @bridge.value("artifacts"))),
        ) {
        @bridge.invoke(v_load_living_artifacts.val, []) |> ignore
      }
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_first, @bridge.value("review"))),
        ) {
        @bridge.invoke(v_load_document_review_threads.val, []) |> ignore
      }
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("new-thread")) {
      @bridge.invoke(v_persist_current_thread.val, []) |> ignore
      ({
        v_draft_task_id.val = @bridge.value("")
        v_draft_task_id.val
      })
      |> ignore
      @bridge.call(v_restored_document_keys.val, "add", [
        @bridge.invoke(v_document_key.val, []),
      ])
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "thread_status",
        @bridge.value("Started a new document conversation"),
      )
      |> ignore
      @bridge.invoke(v_forward.val, [@bridge.value("new-thread")]) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("restore-thread")) {
      let v_thread : @bridge.V = @bridge.call(
        @bridge.invoke(v_current_threads.val, []),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_first))
          }),
        ],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_thread))) {
        @bridge.put(
          v_feature_state.val,
          "thread_status",
          @bridge.value("That conversation is no longer available"),
        )
        |> ignore
      } else {
        @bridge.put(
          v_feature_state.val,
          "thread_status",
          @bridge.value(
            "Restored " + @bridge.text(@bridge.get(v_thread, "title")) + "",
          ),
        )
        |> ignore
        @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(false))
        |> ignore
        @bridge.invoke(v_restore_task.val, [v_thread]) |> ignore
      }
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("archive-thread")) {
      @bridge.invoke(v_update_thread.val, [
        v_first,
        @bridge.object([
          (
            "archived",
            @bridge.value(!@bridge.equal(v_second, @bridge.value("restore"))),
          ),
        ]),
      ])
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "thread_status",
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_second, @bridge.value("restore"))),
          ) {
          @bridge.value("Conversation restored to the active list")
        } else {
          @bridge.value("Conversation archived")
        },
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("rename-thread")) {
      @bridge.invoke(v_update_thread.val, [
        v_first,
        @bridge.object([
          (
            "title",
            @bridge.alternative(
              @bridge.invoke(v_bounded_text.val, [v_second, @bridge.value(72)]),
              () => @bridge.value("Document conversation"),
            ),
          ),
        ]),
      ])
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "thread_status",
        @bridge.value("Conversation renamed"),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("followup-edit")) {
      let v_item : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "queued_followups"),
        "find",
        [
          @bridge.value((v_entry : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_entry, "id"), v_first))
          }),
        ],
      )
      if @bridge.truth(v_item) {
        @bridge.put(v_item, "text", v_second) |> ignore
      }
      @bridge.invoke(v_save_queued_followups.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("followup-delete")) {
      @bridge.put(
        v_feature_state.val,
        "queued_followups",
        @bridge.call(
          @bridge.get(v_feature_state.val, "queued_followups"),
          "filter",
          [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.value(!@bridge.equal(@bridge.get(v_entry, "id"), v_first))
            }),
          ],
        ),
      )
      |> ignore
      @bridge.invoke(v_save_queued_followups.val, []) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("followup-move")) {
      let v_index : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "queued_followups"),
        "findIndex",
        [
          @bridge.value((v_entry : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_entry, "id"), v_first))
          }),
        ],
      )
      let v_offset : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_second, @bridge.value("up"))),
        ) {
        @bridge.value(-@bridge.number(@bridge.value(1)))
      } else {
        @bridge.value(1)
      }
      let v_target : @bridge.V = @bridge.add(v_index, v_offset)
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(@bridge.compare(v_index, @bridge.value(0), ">=")),
              () => {
                @bridge.value(@bridge.compare(v_target, @bridge.value(0), ">="))
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_target,
                  @bridge.get(
                    @bridge.get(v_feature_state.val, "queued_followups"),
                    "length",
                  ),
                  "<",
                ),
              )
            },
          ),
        ) {
        let group_79231 : @bridge.V = @bridge.call(
          @bridge.get(v_feature_state.val, "queued_followups"),
          "splice",
          [v_index, @bridge.value(1)],
        )
        let v_item : @bridge.V = @bridge.get(group_79231, "0")
        @bridge.call(
          @bridge.get(v_feature_state.val, "queued_followups"),
          "splice",
          [v_target, @bridge.value(0), v_item],
        )
        |> ignore
        @bridge.invoke(v_save_queued_followups.val, []) |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
      }
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("followup-send-now")) {
      let v_index : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "queued_followups"),
        "findIndex",
        [
          @bridge.value((v_entry : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_entry, "id"), v_first))
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_index, @bridge.value(0), "<")),
        ) {
        return @bridge.missing
      }
      let v_item : @bridge.V = @bridge.get(
        @bridge.get(v_feature_state.val, "queued_followups"),
        @bridge.text(v_index),
      )
      @bridge.put(v_item, "state", @bridge.value("sending")) |> ignore
      @bridge.invoke(v_save_queued_followups.val, []) |> ignore
      @bridge.invoke(v_forward.val, [
        @bridge.value("submit-chat-prompt"),
        @bridge.get(v_item, "text"),
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("followup-submitted")) {
      let v_index : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "queued_followups"),
        "findIndex",
        [
          @bridge.value((v_entry : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_entry, "state"),
                  @bridge.value("sending"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_entry, "text"), v_first),
                )
              },
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_index, @bridge.value(0), ">=")),
        ) {
        @bridge.call(
          @bridge.get(v_feature_state.val, "queued_followups"),
          "splice",
          [v_index, @bridge.value(1)],
        )
        |> ignore
      }
      @bridge.invoke(v_save_queued_followups.val, []) |> ignore
      @bridge.put(
        v_feature_state.val,
        "thread_status",
        @bridge.value("Follow-up sent as its own turn."),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("followup-failed")) {
      let v_item : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "queued_followups"),
        "find",
        [
          @bridge.value((v_entry : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_entry, "state"),
                  @bridge.value("sending"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_entry, "text"), v_first),
                )
              },
            )
          }),
        ],
      )
      if @bridge.truth(v_item) {
        @bridge.put(v_item, "state", @bridge.value("draft")) |> ignore
      }
      @bridge.invoke(v_save_queued_followups.val, []) |> ignore
      @bridge.put(
        v_feature_state.val,
        "suppress_followup_auto_once",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "thread_status",
        @bridge.value("Follow-up was kept because it could not be sent."),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("preference-toggle")) {
      let v_item : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "preferences"),
        "find",
        [
          @bridge.value((v_entry : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_entry, "id"), v_first))
          }),
        ],
      )
      if @bridge.truth(v_item) {
        @bridge.invoke(v_save_agent_preference.val, [
          {
            let object_80664 = @bridge.object([])
            @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
              object_80664, v_item,
            ])
            |> ignore
            @bridge.put(
              object_80664,
              "enabled",
              @bridge.value(!@bridge.truth(@bridge.get(v_item, "enabled"))),
            )
            |> ignore
            object_80664
          },
        ])
        |> ignore
      }
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("preferences-reload")) {
      @bridge.put(
        v_feature_state.val,
        "preferences_loaded_for",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_load_agent_preferences.val, []) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("preference-edit")) {
      let v_item : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "preferences"),
        "find",
        [
          @bridge.value((v_entry : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_entry, "id"), v_first))
          }),
        ],
      )
      if @bridge.truth(v_item) {
        @bridge.put(
          v_feature_state.val,
          "preference_draft",
          {
            let object_81011 = @bridge.object([])
            @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
              object_81011, v_item,
            ])
            |> ignore
            object_81011
          },
        )
        |> ignore
      }
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("preference-cancel")) {
      @bridge.put(v_feature_state.val, "preference_draft", @bridge.null_value)
      |> ignore
      @bridge.call(v_preference_drafts.val, "delete", [
        @bridge.get(v_server_state.val, "workspace_id"),
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("preference-forget")) {
      @bridge.invoke(v_save_agent_preference.val, [
        @bridge.object([("action", @bridge.value("forget")), ("id", v_first)]),
      ])
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("teach-answer")) {
      @bridge.put(
        v_feature_state.val,
        "learning_draft",
        @bridge.object([
          ("kind", @bridge.value("knowledge")),
          ("detail", @bridge.value("")),
          (
            "source",
            @bridge.invoke(v_bounded_text.val, [
              @bridge.invoke(
                @bridge.environment(bindings, "decodeURIComponent"),
                [v_first],
              ),
              @bridge.value(8000),
            ]),
          ),
        ]),
      )
      |> ignore
      @bridge.call(v_learning_drafts.val, "set", [
        @bridge.get(v_server_state.val, "workspace_id"),
        @bridge.get(v_feature_state.val, "learning_draft"),
      ])
      |> ignore
      @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(true))
      |> ignore
      @bridge.put(v_feature_state.val, "toolbox_tab", @bridge.value("learning"))
      |> ignore
      @bridge.invoke(v_load_learning_proposals.val, []) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("learning-new")) {
      @bridge.put(
        v_feature_state.val,
        "learning_draft",
        @bridge.object([
          ("kind", @bridge.value("preference")),
          ("detail", @bridge.value("")),
          ("source", @bridge.value("")),
        ]),
      )
      |> ignore
      @bridge.call(v_learning_drafts.val, "set", [
        @bridge.get(v_server_state.val, "workspace_id"),
        @bridge.get(v_feature_state.val, "learning_draft"),
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("learning-cancel")) {
      @bridge.put(v_feature_state.val, "learning_draft", @bridge.null_value)
      |> ignore
      @bridge.call(v_learning_drafts.val, "delete", [
        @bridge.get(v_server_state.val, "workspace_id"),
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("learning-accept")) {
      @bridge.invoke(v_save_learning_proposal.val, [
        @bridge.object([("action", @bridge.value("accept")), ("id", v_first)]),
      ])
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("learning-reject")) {
      @bridge.invoke(v_save_learning_proposal.val, [
        @bridge.object([("action", @bridge.value("reject")), ("id", v_first)]),
      ])
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("learning-persist")) {
      @bridge.invoke(v_save_learning_proposal.val, [
        @bridge.object([("action", @bridge.value("persist")), ("id", v_first)]),
      ])
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("learning-reload")) {
      @bridge.put(v_feature_state.val, "learning_loaded_for", @bridge.value(""))
      |> ignore
      @bridge.invoke(v_load_learning_proposals.val, []) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("recipe-select")) {
      @bridge.put(v_feature_state.val, "task_recipe_selected", v_first)
      |> ignore
      @bridge.put(v_feature_state.val, "task_recipe_status", @bridge.value(""))
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("recipe-back")) {
      @bridge.put(
        v_feature_state.val,
        "task_recipe_selected",
        @bridge.value(""),
      )
      |> ignore
      @bridge.put(v_feature_state.val, "task_recipe_status", @bridge.value(""))
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("source-subscription-new"),
      ) {
      @bridge.put(
        v_feature_state.val,
        "source_subscription_draft",
        @bridge.object([
          ("source_kind", @bridge.value("website")),
          ("source", @bridge.value("")),
          ("title", @bridge.value("")),
          ("cadence", @bridge.value("weekly")),
          ("change_rule", @bridge.value("")),
        ]),
      )
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "source_subscription_status",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("source-subscription-cancel"),
      ) {
      @bridge.put(
        v_feature_state.val,
        "source_subscription_draft",
        @bridge.null_value,
      )
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "source_subscription_status",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("source-subscription-retry"),
      ) {
      let v_subscription : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "source_subscriptions"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_first))
          }),
        ],
      )
      if @bridge.truth(v_subscription) {
        @bridge.invoke(v_setup_source_subscription.val, [v_subscription])
        |> ignore
      }
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("source-subscription-run"),
      ) {
      let v_subscription : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "source_subscriptions"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_first))
          }),
        ],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_subscription))) {
        return @bridge.missing
      }
      @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_forward.val, [
        @bridge.value("start-recipe"),
        @bridge.alternative(@bridge.get(v_subscription, "prompt"), () => {
          @bridge.value("")
        }),
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("living-artifact-new")) {
      @bridge.put(
        v_feature_state.val,
        "living_artifact_draft",
        @bridge.object([
          ("kind", @bridge.value("checklist")),
          ("title", @bridge.value("")),
          ("purpose", @bridge.value("")),
          ("items", @bridge.value("")),
        ]),
      )
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "living_artifact_status",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("living-artifact-cancel"),
      ) {
      @bridge.put(
        v_feature_state.val,
        "living_artifact_draft",
        @bridge.null_value,
      )
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "living_artifact_status",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("living-artifact-open"),
      ) {
      @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_forward.val, [@bridge.value("open-path"), v_first])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("living-artifact-duplicate"),
      ) {
      let v_artifact : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "living_artifacts"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_first))
          }),
        ],
      )
      if @bridge.truth(v_artifact) {
        @bridge.invoke(v_create_living_artifact.val, [
          @bridge.object([
            ("action", @bridge.value("duplicate")),
            ("id", @bridge.get(v_artifact, "id")),
            (
              "title",
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_artifact, "title"), () => {
                    @bridge.value("Artifact")
                  }),
                ) +
                " copy",
              ),
            ),
          ]),
        ])
        |> ignore
      }
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("living-artifact-export"),
      ) {
      let v_artifact : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "living_artifacts"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_first))
          }),
        ],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_artifact))) {
        return @bridge.missing
      }
      @bridge.call(
        @bridge.invoke(
          @bridge.get(bindings, "load:./workspace-artifact-export.js"),
          [],
        ),
        "then",
        [
          @bridge.value((v_runtime : @bridge.V) => {
            @bridge.call(v_runtime, "downloadArtifact", [v_artifact])
          }),
        ],
      )
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("review-thread-resolve"),
      ) {
      @bridge.invoke(v_save_document_review_thread.val, [
        @bridge.object([
          ("action", @bridge.value("resolve")),
          ("thread_id", v_first),
        ]),
      ])
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("review-thread-reopen"),
      ) {
      @bridge.invoke(v_save_document_review_thread.val, [
        @bridge.object([
          ("action", @bridge.value("reopen")),
          ("thread_id", v_first),
        ]),
      ])
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("review-filter")) {
      @bridge.put(v_feature_state.val, "review_filter", v_first) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("review-refresh")) {
      @bridge.put(
        v_feature_state.val,
        "review_threads_loaded_for",
        @bridge.value(""),
      )
      |> ignore
      @bridge.invoke(v_load_document_review_threads.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("review-thread-pin")) {
      @bridge.invoke(v_save_document_review_thread.val, [
        @bridge.object([
          (
            "action",
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_second, @bridge.value("unpin"))),
              ) {
              @bridge.value("unpin")
            } else {
              @bridge.value("pin")
            },
          ),
          ("thread_id", v_first),
        ]),
      ])
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("review-thread-ask")) {
      let v_thread : @bridge.V = @bridge.call(
        @bridge.get(v_feature_state.val, "review_threads"),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "kind"),
                  @bridge.value("thread"),
                ),
              ),
              () => {
                @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_first))
              },
            )
          }),
        ],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_thread))) {
        return @bridge.missing
      }
      @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_forward.val, [
        @bridge.value("submit-chat-prompt"),
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.value(
                "Join the review discussion for " +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_thread, "anchor_label"), () => {
                    @bridge.value("the current document")
                  }),
                ) +
                ". ",
              ),
              @bridge.value(
                "Discussion: " +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_thread, "detail"), () => {
                    @bridge.value("")
                  }),
                ) +
                ". ",
              ),
            ),
            @bridge.value(
              "" +
              @bridge.text(
                if @bridge.truth(@bridge.get(v_thread, "assigned_to")) {
                  @bridge.value(
                    "It is assigned to " +
                    @bridge.text(@bridge.get(v_thread, "assigned_to")) +
                    ". ",
                  )
                } else {
                  @bridge.value("")
                },
              ) +
              "",
            ),
          ),
          @bridge.value(
            "Respond in the normal chat with a concise recommendation. Keep any document change reviewable before saving.",
          ),
        ),
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("review-package")) {
      @bridge.invoke(v_download_review_package.val, []) |> ignore
      @bridge.put(
        v_feature_state.val,
        "review_thread_status",
        @bridge.value("Review package download started"),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("review-mark-read")) {
      @bridge.invoke(v_mark_document_reviews_read.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("typed-source")) {
      let mut v_value : @bridge.V = @bridge.missing
      match
        @bridge.attempt(() => {
          ({
            v_value = @bridge.call(
              @bridge.environment(bindings, "JSON"),
              "parse",
              [v_first],
            )
            v_value
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.missing
      }
      @bridge.put(v_feature_state.val, "pending_source_location", v_value)
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.invoke(v_try_select_typed_location.val, [v_value]),
            ),
          ),
        ) {
        @bridge.invoke(v_forward.val, [
          @bridge.value("open-path"),
          @bridge.invoke(@bridge.environment(bindings, "String"), [
            @bridge.alternative(@bridge.get(v_value, "workspace_path"), () => {
              @bridge.value("")
            }),
          ]),
          @bridge.value("document"),
        ])
        |> ignore
      }
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("typed-artifact")) {
      let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
      let mut v_value : @bridge.V = @bridge.missing
      match
        @bridge.attempt(() => {
          ({
            v_value = @bridge.call(
              @bridge.environment(bindings, "JSON"),
              "parse",
              [v_first],
            )
            v_value
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.missing
      }
      v_path.val = @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_value, "path"), () => {
            @bridge.get(v_value, "workspace_path")
          }),
          () => @bridge.value(""),
        ),
      ])
      if @bridge.truth(v_path.val) {
        @bridge.invoke(v_forward.val, [@bridge.value("open-path"), v_path.val])
        |> ignore
      }
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("typed-automation-dismiss"),
      ) {
      @bridge.call(
        @bridge.get(v_feature_state.val, "dismissed_fragments"),
        "add",
        [v_first],
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("typed-automation-confirm"),
      ) {
      let mut v_value : @bridge.V = @bridge.missing
      match
        @bridge.attempt(() => {
          ({
            v_value = @bridge.call(
              @bridge.environment(bindings, "JSON"),
              "parse",
              [v_first],
            )
            v_value
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.missing
      }
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "fetch"), [
            @bridge.value("/api/town/standing-goals"),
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
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    @bridge.object([
                      (
                        "title",
                        @bridge.alternative(@bridge.get(v_value, "title"), () => {
                          @bridge.value("Standing watch")
                        }),
                      ),
                      (
                        "prompt",
                        @bridge.alternative(@bridge.get(v_value, "prompt"), () => {
                          @bridge.value("Repeat the confirmed document check.")
                        }),
                      ),
                      (
                        "target_book_id",
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "workspace_id"),
                          () => @bridge.value(""),
                        ),
                      ),
                      (
                        "cadence_ticks",
                        @bridge.alternative(
                          @bridge.invoke(
                            @bridge.environment(bindings, "Number"),
                            [@bridge.get(v_value, "cadence_ticks")],
                          ),
                          () => @bridge.value(60),
                        ),
                      ),
                      (
                        "source_policy",
                        @bridge.alternative(
                          @bridge.get(v_value, "source_policy"),
                          () => @bridge.value("workspace-only"),
                        ),
                      ),
                      (
                        "review_policy",
                        @bridge.alternative(
                          @bridge.get(v_value, "review_policy"),
                          () => @bridge.value("bookkeeper_review"),
                        ),
                      ),
                      (
                        "conversation_id",
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "task_id"),
                          () => @bridge.value(""),
                        ),
                      ),
                      (
                        "document_path",
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "selected_document"),
                          () => @bridge.value(""),
                        ),
                      ),
                      ("enabled", @bridge.value(true)),
                    ]),
                  ],
                ),
              ),
            ]),
          ]),
          "then",
          [
            @bridge.value((v_response : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                ) {
                return @bridge.throw_error(
                  @bridge.construct(@bridge.environment(bindings, "Error"), [
                    @bridge.value("create failed"),
                  ]),
                )
              }
              @bridge.call(
                @bridge.get(v_feature_state.val, "dismissed_fragments"),
                "add",
                [v_first],
              )
              |> ignore
              @bridge.put(
                v_feature_state.val,
                "thread_status",
                @bridge.value("Background work confirmed"),
              )
              |> ignore
              @bridge.invoke(v_render.val, []) |> ignore
              @bridge.missing
            }),
          ],
        ),
        "catch",
        [
          @bridge.value(() => {
            @bridge.put(
              v_feature_state.val,
              "thread_status",
              @bridge.value("Background work could not be created"),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("selection-action")) {
      let v_anchor : @bridge.V = @bridge.get(
        v_feature_state.val,
        "active_anchor",
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_anchor))) {
        return @bridge.missing
      }
      let v_intent : @bridge.V = @bridge.alternative(v_first, () => {
        @bridge.value("ask")
      })
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_intent, @bridge.value("comment"))),
        ) {
        @bridge.put(
          v_feature_state.val,
          "selection_toolbar",
          @bridge.null_value,
        )
        |> ignore
        @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(true))
        |> ignore
        @bridge.put(v_feature_state.val, "toolbox_tab", @bridge.value("review"))
        |> ignore
        @bridge.invoke(v_load_document_review_threads.val, []) |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
        return @bridge.missing
      }
      let v_verbs : @bridge.V = @bridge.object([
        ("ask", @bridge.value("Help me with this selection.")),
        (
          "explain",
          @bridge.value(
            "Explain this selection clearly and note any important context.",
          ),
        ),
        (
          "check",
          @bridge.value(
            "Check this selection for correctness, consistency, and material risks.",
          ),
        ),
        (
          "improve",
          @bridge.value(
            "Improve this selection while preserving its intent and factual meaning.",
          ),
        ),
        (
          "source",
          @bridge.value("Use this selection as a source for my next request."),
        ),
      ])
      let _v_prompt : @bridge.V = @bridge.value(
        "" +
        @bridge.text(
          @bridge.alternative(@bridge.get(v_verbs, @bridge.text(v_intent)), () => {
            @bridge.get(v_verbs, "ask")
          }),
        ) +
        "\n\nDocument: " +
        @bridge.text(
          @bridge.alternative(@bridge.get(v_anchor, "path"), () => {
            @bridge.value("current document")
          }),
        ) +
        "\nLocation: " +
        @bridge.text(
          @bridge.alternative(@bridge.get(v_anchor, "section"), () => {
            @bridge.value("")
          }),
        ) +
        "" +
        @bridge.text(
          if @bridge.truth(@bridge.get(v_anchor, "reference")) {
            @bridge.value(
              " · " + @bridge.text(@bridge.get(v_anchor, "reference")) + "",
            )
          } else {
            @bridge.value("")
          },
        ) +
        "\nSelected content:\n“" +
        @bridge.text(@bridge.get(v_anchor, "text")) +
        "”",
      )
      @bridge.put(v_feature_state.val, "selection_toolbar", @bridge.null_value)
      |> ignore
      @bridge.invoke(v_forward.val, [
        @bridge.value("add-context"),
        @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
          @bridge.object([
            (
              "id",
              @bridge.value(
                "selection:" +
                @bridge.text(@bridge.get(v_anchor, "path")) +
                ":" +
                @bridge.text(
                  @bridge.alternative(
                    @bridge.alternative(@bridge.get(v_anchor, "index"), () => {
                      @bridge.get(v_anchor, "reference")
                    }),
                    () => @bridge.get(v_anchor, "section"),
                  ),
                ) +
                "",
              ),
            ),
            ("kind", @bridge.value("selection")),
            (
              "label",
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_anchor, "path"), () => {
                    @bridge.value("Current document")
                  }),
                ) +
                "" +
                @bridge.text(
                  if @bridge.truth(@bridge.get(v_anchor, "reference")) {
                    @bridge.value(
                      " · " +
                      @bridge.text(@bridge.get(v_anchor, "reference")) +
                      "",
                    )
                  } else if @bridge.truth(@bridge.get(v_anchor, "section")) {
                    @bridge.value(
                      " · " +
                      @bridge.text(@bridge.get(v_anchor, "section")) +
                      "",
                    )
                  } else {
                    @bridge.value("")
                  },
                ) +
                "",
              ),
            ),
            (
              "value",
              @bridge.alternative(@bridge.get(v_anchor, "path"), () => {
                @bridge.value("")
              }),
            ),
            ("detail", @bridge.get(v_anchor, "text")),
          ]),
        ]),
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_intent, @bridge.value("source"))),
          ) {
          @bridge.value("")
        } else {
          @bridge.alternative(@bridge.get(v_verbs, @bridge.text(v_intent)), () => {
            @bridge.get(v_verbs, "ask")
          })
        },
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_intent, @bridge.value("ask"))),
              () => {
                @bridge.value(@bridge.equal(v_intent, @bridge.value("source")))
              },
            ),
          ) {
          @bridge.value("draft")
        } else {
          @bridge.value("send")
        },
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(
        checked_76526,
        @bridge.value("context-conversation"),
      ) {
      let v_thread : @bridge.V = @bridge.call(
        @bridge.invoke(v_current_threads.val, []),
        "find",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_first))
          }),
        ],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_thread))) {
        return @bridge.missing
      }
      @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_forward.val, [
        @bridge.value("add-context"),
        @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
          @bridge.object([
            (
              "id",
              @bridge.value(
                "conversation:" + @bridge.text(@bridge.get(v_thread, "id")) + "",
              ),
            ),
            ("kind", @bridge.value("conversation")),
            ("label", @bridge.get(v_thread, "title")),
            ("value", @bridge.get(v_thread, "id")),
            ("detail", @bridge.value("")),
          ]),
        ]),
        @bridge.value(""),
        @bridge.value("draft"),
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("context-artifact")) ||
      @bridge.equal(checked_76526, @bridge.value("context-inbox")) {
      let v_kind : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_action, @bridge.value("context-artifact")),
          ),
        ) {
        @bridge.value("artifact")
      } else {
        @bridge.value("inbox")
      }
      let v_path : @bridge.V = @bridge.call(
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(v_second, () => @bridge.value("")),
        ]),
        "trim",
        [],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_path))) {
        return @bridge.missing
      }
      @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_forward.val, [
        @bridge.value("add-context"),
        @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
          @bridge.object([
            (
              "id",
              @bridge.value(
                "" +
                @bridge.text(v_kind) +
                ":" +
                @bridge.text(
                  @bridge.alternative(
                    @bridge.alternative(v_first, () => {
                      @bridge.get(v_server_state.val, "workspace_id")
                    }),
                    () => @bridge.value(""),
                  ),
                ) +
                ":" +
                @bridge.text(v_path) +
                "",
              ),
            ),
            ("kind", v_kind),
            (
              "label",
              @bridge.alternative(
                @bridge.alternative(v_third, () => {
                  @bridge.call(
                    @bridge.call(v_path, "split", [@bridge.value("/")]),
                    "pop",
                    [],
                  )
                }),
                () => v_path,
              ),
            ),
            ("value", v_path),
            ("detail", @bridge.alternative(v_fourth, () => @bridge.value(""))),
          ]),
        ]),
        @bridge.value(""),
        @bridge.value("draft"),
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("context-url")) {
      let mut v_url : @bridge.V = @bridge.missing
      match
        @bridge.attempt(() => {
          ({
            v_url = @bridge.construct(@bridge.environment(bindings, "URL"), [
              v_first,
            ])
            v_url
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.missing
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([@bridge.value("http:"), @bridge.value("https:")]),
                "includes",
                [@bridge.get(v_url, "protocol")],
              ),
            ),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_forward.val, [
        @bridge.value("add-context"),
        @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
          @bridge.object([
            (
              "id",
              @bridge.value(
                "url:" + @bridge.text(@bridge.get(v_url, "href")) + "",
              ),
            ),
            ("kind", @bridge.value("url")),
            ("label", @bridge.get(v_url, "hostname")),
            ("value", @bridge.get(v_url, "href")),
            ("detail", @bridge.value("")),
          ]),
        ]),
        @bridge.value(""),
        @bridge.value("draft"),
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("copy-answer")) {
      let v_text : @bridge.V = @bridge.invoke(
        @bridge.environment(bindings, "decodeURIComponent"),
        [v_first],
      )
      @bridge.method_if(
        @bridge.method_if(
          @bridge.get(
            @bridge.get(
              @bridge.environment(bindings, "globalThis"),
              "navigator",
            ),
            "clipboard",
          ),
          "writeText",
          [v_text],
        ),
        "catch",
        [@bridge.value(() => @bridge.missing)],
      )
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "thread_status",
        @bridge.value("Answer copied"),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("use-answer")) {
      let v_text : @bridge.V = @bridge.invoke(
        @bridge.environment(bindings, "decodeURIComponent"),
        [v_first],
      )
      let v_docx_host : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "document"),
        "querySelector",
        [@bridge.value("[data-testid=\"wiki-docx-document\"]")],
      )
      let v_cursor : @bridge.V = @bridge.get(
        @bridge.environment(bindings, "globalThis"),
        "__moondeskDocxCursor",
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(v_docx_host, () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.kind(
                        @bridge.get(
                          @bridge.environment(bindings, "globalThis"),
                          "__moondeskApplyDocxOps",
                        ),
                      ),
                    ),
                    @bridge.value("function"),
                  ),
                )
              }),
              () => v_cursor,
            ),
            () => {
              @bridge.call(
                @bridge.environment(bindings, "Number"),
                "isFinite",
                [@bridge.get(v_cursor, "paragraph_index")],
              )
            },
          ),
        ) {
        let v_clean_lines : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.call(v_text, "split", [@bridge.value("\n")]),
            "map",
            [
              @bridge.value((v_line : @bridge.V) => {
                @bridge.call(v_line, "trim", [])
              }),
            ],
          ),
          "filter",
          [@bridge.environment(bindings, "Boolean")],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_cursor, "end"),
                  @bridge.get(v_cursor, "start"),
                  ">",
                ),
              ),
              () => @bridge.get(v_cursor, "selected_text"),
            ),
          ) {
          let v_single_line : @bridge.V = @bridge.call(v_clean_lines, "join", [
            @bridge.value(" "),
          ])
          if @bridge.truth(v_single_line) {
            ({
              @bridge.call(
                @bridge.environment(bindings, "globalThis"),
                "__moondeskApplyDocxOps",
                [
                  @bridge.list([
                    @bridge.object([
                      ("op", @bridge.value("replace_range")),
                      (
                        "target",
                        @bridge.object([
                          (
                            "paragraph_index",
                            @bridge.get(v_cursor, "paragraph_index"),
                          ),
                        ]),
                      ),
                      (
                        "range",
                        @bridge.object([
                          ("start", @bridge.get(v_cursor, "start")),
                          ("end", @bridge.get(v_cursor, "end")),
                        ]),
                      ),
                      ("selected_text", @bridge.get(v_cursor, "selected_text")),
                      ("text", v_single_line),
                    ]),
                  ]),
                  @bridge.object([("author", @bridge.value("MoonDesk AI"))]),
                ],
              )
              |> ignore
              @bridge.missing
            })
            |> ignore
            return @bridge.missing
          }
        } else if @bridge.truth(@bridge.get(v_clean_lines, "length")) {
          ({
            @bridge.call(
              @bridge.environment(bindings, "globalThis"),
              "__moondeskApplyDocxOps",
              [
                @bridge.list([
                  @bridge.object([
                    ("op", @bridge.value("insert_after")),
                    (
                      "target",
                      @bridge.object([
                        (
                          "paragraph_index",
                          @bridge.get(v_cursor, "paragraph_index"),
                        ),
                      ]),
                    ),
                    ("paragraphs", v_clean_lines),
                  ]),
                ]),
                @bridge.object([("author", @bridge.value("MoonDesk AI"))]),
              ],
            )
            |> ignore
            @bridge.missing
          })
          |> ignore
          return @bridge.missing
        }
      }
      let v_prompt : @bridge.V = @bridge.value(
        "Use the following answer in the selected document. Choose the most appropriate location, preserve document style, and show the proposed change for review before saving.\n\n" +
        @bridge.text(v_text) +
        "",
      )
      @bridge.invoke(v_forward.val, [
        @bridge.value("ask-selection"),
        v_prompt,
        @bridge.value("send"),
      ])
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("apply-docx-ops")) {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.value(
                @bridge.kind(
                  @bridge.get(
                    @bridge.environment(bindings, "globalThis"),
                    "__moondeskApplyDocxOps",
                  ),
                ),
              ),
              @bridge.value("function"),
            ),
          ),
        ) {
        match
          @bridge.attempt(() => {
            let v_ops : @bridge.V = @bridge.call(
              @bridge.environment(bindings, "JSON"),
              "parse",
              [
                @bridge.invoke(
                  @bridge.environment(bindings, "decodeURIComponent"),
                  [v_first],
                ),
              ],
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [v_ops],
                  ),
                  () => @bridge.get(v_ops, "length"),
                ),
              ) {
              ({
                @bridge.call(
                  @bridge.environment(bindings, "globalThis"),
                  "__moondeskApplyDocxOps",
                  [
                    v_ops,
                    @bridge.object([("author", @bridge.value("MoonDesk AI"))]),
                  ],
                )
                |> ignore
                @bridge.missing
              })
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("apply-pptx-ops")) {
      ({
        @bridge.invoke(
          @bridge.value(() => {
            @bridge.promise(() => {
              match
                @bridge.attempt_async(() => {
                  let v_res : Ref[@bridge.V] = Ref(@bridge.missing)
                  let v_data : Ref[@bridge.V] = Ref(@bridge.missing)
                  let v_spec : @bridge.V = @bridge.checked_call(
                    @bridge.environment(bindings, "JSON"),
                    "parse",
                    [
                      @bridge.checked_invoke(
                        @bridge.environment(bindings, "decodeURIComponent"),
                        [v_first],
                      ),
                    ],
                  )
                  let v_ws : @bridge.V = @bridge.alternative(
                    @bridge.get(v_server_state.val, "workspace_id"),
                    () => @bridge.value(""),
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(!@bridge.truth(v_ws)),
                            () => @bridge.value(!@bridge.truth(v_spec)),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.checked_call(
                                  @bridge.environment(bindings, "Array"),
                                  "isArray",
                                  [@bridge.get(v_spec, "ops")],
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.get(@bridge.get(v_spec, "ops"), "length"),
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.missing)
                  }
                  let v_target_path : @bridge.V = @bridge.checked_call(
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "String"),
                      [
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.get(v_spec, "output_path"),
                            () => {
                              @bridge.get(
                                v_server_state.val,
                                "selected_document",
                              )
                            },
                          ),
                          () => @bridge.value(""),
                        ),
                      ],
                    ),
                    "trim",
                    [],
                  )
                  if @bridge.truth(@bridge.value(!@bridge.truth(v_target_path))) {
                    return Some(@bridge.missing)
                  }
                  let mut v_baseline : @bridge.V = @bridge.value("")
                  if @bridge.truth(@bridge.get(v_spec, "template_path")) {
                    let v_res : @bridge.V = @bridge.resolve(
                      @bridge.checked_invoke(
                        @bridge.environment(bindings, "fetch"),
                        [
                          @bridge.value(
                            "/api/workspaces/" +
                            @bridge.text(
                              @bridge.checked_invoke(
                                @bridge.environment(
                                  bindings, "encodeURIComponent",
                                ),
                                [v_ws],
                              ),
                            ) +
                            "/office/save",
                          ),
                          @bridge.object([
                            ("method", @bridge.value("POST")),
                            ("credentials", @bridge.value("same-origin")),
                            (
                              "headers",
                              @bridge.object([
                                (
                                  "Content-Type",
                                  @bridge.value("application/json"),
                                ),
                              ]),
                            ),
                            (
                              "body",
                              @bridge.checked_call(
                                @bridge.environment(bindings, "JSON"),
                                "stringify",
                                [
                                  @bridge.object([
                                    ("path", v_target_path),
                                    ("baseline", @bridge.value("")),
                                    (
                                      "operation",
                                      @bridge.value("pptx-from-template"),
                                    ),
                                    (
                                      "template_path",
                                      @bridge.get(v_spec, "template_path"),
                                    ),
                                    ("ops", @bridge.get(v_spec, "ops")),
                                  ]),
                                ],
                              ),
                            ),
                          ]),
                        ],
                      ),
                    )
                    let v_data : @bridge.V = @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(v_res, "json", []),
                        "catch",
                        [@bridge.value(() => @bridge.object([]))],
                      ),
                    )
                    if @bridge.truth(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_res, "ok")),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(@bridge.get(v_data, "ok")),
                            )
                          },
                        ),
                      ) {
                      @bridge.put(
                        v_feature_state.val,
                        "thread_status",
                        @bridge.alternative(@bridge.get(v_data, "error"), () => {
                          @bridge.value(
                            "Presentation save failed (" +
                            @bridge.text(@bridge.get(v_res, "status")) +
                            ")",
                          )
                        }),
                      )
                      |> ignore
                      @bridge.checked_invoke(v_render.val, []) |> ignore
                      return Some(@bridge.missing)
                    }
                    @bridge.put(
                      v_feature_state.val,
                      "thread_status",
                      @bridge.value(
                        "Created " + @bridge.text(v_target_path) + "",
                      ),
                    )
                    |> ignore
                    @bridge.checked_invoke(v_render.val, []) |> ignore
                    let v_next_url : @bridge.V = @bridge.checked_construct(
                      @bridge.environment(bindings, "URL"),
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.environment(bindings, "globalThis"),
                            "location",
                          ),
                          "href",
                        ),
                      ],
                    )
                    @bridge.checked_call(
                      @bridge.get(v_next_url, "searchParams"),
                      "set",
                      [@bridge.value("workspace"), v_ws],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(v_next_url, "searchParams"),
                      "set",
                      [@bridge.value("path"), v_target_path],
                    )
                    |> ignore
                    @bridge.checked_call(
                      @bridge.get(v_next_url, "searchParams"),
                      "set",
                      [@bridge.value("activity"), @bridge.value("pages")],
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.get(
                        @bridge.environment(bindings, "globalThis"),
                        "location",
                      ),
                      "href",
                      @bridge.checked_call(v_next_url, "toString", []),
                    )
                    |> ignore
                    return Some(@bridge.missing)
                  }
                  let v_open_res : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "fetch"),
                      [
                        @bridge.value(
                          "/api/workspaces/" +
                          @bridge.text(
                            @bridge.checked_invoke(
                              @bridge.environment(
                                bindings, "encodeURIComponent",
                              ),
                              [v_ws],
                            ),
                          ) +
                          "/office?path=" +
                          @bridge.text(
                            @bridge.checked_invoke(
                              @bridge.environment(
                                bindings, "encodeURIComponent",
                              ),
                              [v_target_path],
                            ),
                          ) +
                          "",
                        ),
                        @bridge.object([
                          ("credentials", @bridge.value("same-origin")),
                          ("cache", @bridge.value("no-store")),
                        ]),
                      ],
                    ),
                  )
                  let v_open_data : @bridge.V = @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_open_res, "json", []),
                      "catch",
                      [@bridge.value(() => @bridge.object([]))],
                    ),
                  )
                  ({
                    v_baseline = @bridge.alternative(
                      @bridge.get(v_open_data, "baseline"),
                      () => @bridge.value(""),
                    )
                    v_baseline
                  })
                  |> ignore
                  if @bridge.truth(@bridge.value(!@bridge.truth(v_baseline))) {
                    @bridge.put(
                      v_feature_state.val,
                      "thread_status",
                      @bridge.value("Presentation baseline unavailable"),
                    )
                    |> ignore
                    @bridge.checked_invoke(v_render.val, []) |> ignore
                    return Some(@bridge.missing)
                  }
                  v_res.val = @bridge.resolve(
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "fetch"),
                      [
                        @bridge.value(
                          "/api/workspaces/" +
                          @bridge.text(
                            @bridge.checked_invoke(
                              @bridge.environment(
                                bindings, "encodeURIComponent",
                              ),
                              [v_ws],
                            ),
                          ) +
                          "/office/save",
                        ),
                        @bridge.object([
                          ("method", @bridge.value("POST")),
                          ("credentials", @bridge.value("same-origin")),
                          (
                            "headers",
                            @bridge.object([
                              (
                                "Content-Type",
                                @bridge.value("application/json"),
                              ),
                            ]),
                          ),
                          (
                            "body",
                            @bridge.checked_call(
                              @bridge.environment(bindings, "JSON"),
                              "stringify",
                              [
                                @bridge.object([
                                  ("path", v_target_path),
                                  ("baseline", v_baseline),
                                  ("operation", @bridge.value("pptx-ops")),
                                  ("ops", @bridge.get(v_spec, "ops")),
                                ]),
                              ],
                            ),
                          ),
                        ]),
                      ],
                    ),
                  )
                  v_data.val = @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.checked_call(v_res.val, "json", []),
                      "catch",
                      [@bridge.value(() => @bridge.object([]))],
                    ),
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_res.val, "ok")),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_data.val, "ok")),
                          )
                        },
                      ),
                    ) {
                    @bridge.put(
                      v_feature_state.val,
                      "thread_status",
                      @bridge.alternative(@bridge.get(v_data.val, "error"), () => {
                        @bridge.value(
                          "Presentation update failed (" +
                          @bridge.text(@bridge.get(v_res.val, "status")) +
                          ")",
                        )
                      }),
                    )
                    |> ignore
                    @bridge.checked_invoke(v_render.val, []) |> ignore
                    return Some(@bridge.missing)
                  }
                  @bridge.put(
                    v_feature_state.val,
                    "thread_status",
                    @bridge.value("Updated " + @bridge.text(v_target_path) + ""),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_render.val, []) |> ignore
                  @bridge.checked_call(
                    @bridge.get(
                      @bridge.environment(bindings, "globalThis"),
                      "location",
                    ),
                    "reload",
                    [],
                  )
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_err : @bridge.V = failure
                  @bridge.put(
                    v_feature_state.val,
                    "thread_status",
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "String"),
                      [
                        @bridge.alternative(
                          @bridge.alternative(@bridge.get(v_err, "message"), () =>
                            v_err),
                          () => @bridge.value("Presentation update failed"),
                        ),
                      ],
                    ),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_render.val, []) |> ignore
                }
              }
              @bridge.missing
            })
          }),
          [],
        )
        |> ignore
        @bridge.missing
      })
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("pin-answer")) {
      let v_text : @bridge.V = @bridge.invoke(
        @bridge.environment(bindings, "decodeURIComponent"),
        [v_first],
      )
      @bridge.call(@bridge.get(v_feature_state.val, "synthesis"), "push", [
        @bridge.object([
          (
            "workspace_id",
            @bridge.alternative(
              @bridge.get(v_server_state.val, "workspace_id"),
              () => @bridge.value(""),
            ),
          ),
          ("path", @bridge.value("")),
          (
            "title",
            @bridge.invoke(v_bounded_text.val, [v_text, @bridge.value(56)]),
          ),
          ("kind", @bridge.value("MoonDesk answer")),
          ("text", v_text),
        ]),
      ])
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "synthesis_status",
        @bridge.value("Answer pinned"),
      )
      |> ignore
      @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(true))
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("mark-reviewed")) {
      let v_reviewed : Ref[@bridge.V] = Ref(@bridge.missing)
      v_reviewed.val = @bridge.construct(@bridge.environment(bindings, "Set"), [
        @bridge.invoke(v_read_stored.val, [
          @bridge.get(v_storage_keys.val, "reviewed"),
          @bridge.list([]),
        ]),
      ])
      @bridge.call(v_reviewed.val, "add", [v_first]) |> ignore
      @bridge.invoke(v_write_stored.val, [
        @bridge.get(v_storage_keys.val, "reviewed"),
        @bridge.call(
          @bridge.call(@bridge.environment(bindings, "Array"), "from", [
            v_reviewed.val,
          ]),
          "slice",
          [@bridge.value(-@bridge.number(@bridge.value(500)))],
        ),
      ])
      |> ignore
      @bridge.put(v_feature_state.val, "reviewed_markers", v_reviewed.val)
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("jump-marker")) {
      @bridge.invoke(v_jump_to_marker.val, [v_first]) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("history-select")) {
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_second, @bridge.value("left"))),
        ) {
        @bridge.put(v_feature_state.val, "compare_left", v_first) |> ignore
      } else {
        @bridge.put(v_feature_state.val, "compare_right", v_first) |> ignore
      }
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("history-filter")) {
      @bridge.put(v_feature_state.val, "compare_filter", v_first) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("toggle-pack")) {
      let v_enabled : @bridge.V = @bridge.invoke(v_enabled_pack_ids.val, [])
      if @bridge.truth(@bridge.call(v_enabled, "has", [v_first])) {
        @bridge.call(v_enabled, "delete", [v_first]) |> ignore
      } else {
        @bridge.call(v_enabled, "add", [v_first]) |> ignore
      }
      @bridge.invoke(v_persist_enabled_pack_ids.val, [v_enabled]) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("run-pack")) {
      let v_pack : @bridge.V = @bridge.call(v_check_packs.val, "find", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_item, "id"), v_first))
        }),
      ])
      if @bridge.truth(v_pack) {
        @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(false))
        |> ignore
        @bridge.invoke(v_forward.val, [
          @bridge.value("ask-selection"),
          @bridge.get(v_pack, "prompt"),
          @bridge.value("send"),
        ])
        |> ignore
      }
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("reveal-inbox")) {
      @bridge.invoke(v_forward.val, [@bridge.value("reveal-inbox")]) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("close-search")) {
      @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("mode")) {
      @bridge.put(v_feature_state.val, "mode", v_first) |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("query")) {
      @bridge.put(v_feature_state.val, "query", v_first) |> ignore
      @bridge.invoke(v_forward.val, [@bridge.value("query"), v_first]) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("search")) {
      @bridge.invoke(v_forward.val, [
        @bridge.value("search"),
        @bridge.get(v_feature_state.val, "mode"),
        @bridge.get(v_feature_state.val, "purpose"),
      ])
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("choose")) {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_feature_state.val, "purpose"),
              @bridge.value("pin"),
            ),
          ),
        ) {
        let v_hit : @bridge.V = @bridge.call(
          @bridge.alternative(@bridge.get(v_server_state.val, "hits"), () => {
            @bridge.list([])
          }),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_item, "workspace_id"), v_first),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_item, "path"), v_second),
                  )
                },
              )
            }),
          ],
        )
        if @bridge.truth(v_hit) {
          @bridge.invoke(v_pin.val, [
            v_first,
            v_second,
            @bridge.get(v_hit, "title"),
            @bridge.get(v_hit, "kind"),
          ])
          |> ignore
        }
      } else {
        @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
        |> ignore
        @bridge.invoke(v_forward.val, [
          @bridge.value("choose"),
          v_first,
          v_second,
          @bridge.get(v_feature_state.val, "purpose"),
        ])
        |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
      }
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("open-path")) {
      @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_forward.val, [
        @bridge.value("open-path"),
        v_first,
        @bridge.get(v_feature_state.val, "purpose"),
      ])
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("pin")) {
      @bridge.invoke(v_pin.val, [v_first, v_second, v_third, v_fourth])
      |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("open-synthesis")) {
      @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
      |> ignore
      @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(true))
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("close-synthesis")) {
      @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("synthesis-search")) {
      @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(false))
      |> ignore
      @bridge.put(v_feature_state.val, "search_open", @bridge.value(true))
      |> ignore
      @bridge.put(v_feature_state.val, "purpose", @bridge.value("pin"))
      |> ignore
      @bridge.put(v_feature_state.val, "mode", @bridge.value("files")) |> ignore
      @bridge.put(
        v_feature_state.val,
        "query",
        @bridge.alternative(@bridge.get(v_server_state.val, "query"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("synthesis-title")) {
      @bridge.put(v_feature_state.val, "synthesis_title", v_first) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("remove-pin")) {
      @bridge.put(
        v_feature_state.val,
        "synthesis",
        @bridge.call(@bridge.get(v_feature_state.val, "synthesis"), "filter", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_item, "workspace_id"), v_first),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_item, "path"), v_second),
                )
              },
            )
          }),
        ]),
      )
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "synthesis_status",
        @bridge.value("Removed source"),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("clear-synthesis")) {
      @bridge.put(v_feature_state.val, "synthesis", @bridge.list([])) |> ignore
      @bridge.put(
        v_feature_state.val,
        "synthesis_status",
        @bridge.value("Board cleared"),
      )
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else if @bridge.equal(checked_76526, @bridge.value("start-synthesis")) {
      @bridge.invoke(v_forward.val, [
        @bridge.value("start-synthesis"),
        v_first,
        @bridge.get(v_feature_state.val, "synthesis_title"),
        @bridge.call(
          @bridge.call(@bridge.get(v_feature_state.val, "synthesis"), "map", [
            @bridge.value((v_item : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_item, "path")) {
                @bridge.get(v_item, "path")
              } else {
                @bridge.value(
                  "note:" +
                  @bridge.text(
                    @bridge.invoke(v_bounded_text.val, [
                      @bridge.alternative(@bridge.get(v_item, "text"), () => {
                        @bridge.get(v_item, "title")
                      }),
                      @bridge.value(4000),
                    ]),
                  ) +
                  "",
                )
              }
            }),
          ]),
          "join",
          [@bridge.value("\n")],
        ),
      ])
      |> ignore
      @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(false))
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      return @bridge.missing
    } else {
      @bridge.invoke(v_forward.val, [
        v_action, v_first, v_second, v_third, v_fourth,
      ])
      |> ignore
    }
    @bridge.missing
  })
}

///|
fn wire_element(bindings : @bridge.V, v_element : Ref[@bridge.V]) -> Unit {
  v_element.val = @bridge.value((
    v_tag : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_class_name : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("")
    })
    let v_text : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(""))
    let v_value : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(v_class_name) {
      @bridge.put(v_value, "className", v_class_name) |> ignore
    }
    if @bridge.truth(v_text) {
      @bridge.put(v_value, "textContent", v_text) |> ignore
    }
    return v_value
  })
}

///|
fn wire_button(
  bindings : @bridge.V,
  v_button : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
) -> Unit {
  v_button.val = @bridge.value((
    v_class_name : @bridge.V,
    v_text : @bridge.V,
    v_action : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_args : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.list([]))
    let v_options : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.object([])
    })
    let v_value : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      v_class_name,
      v_text,
    ])
    @bridge.put(v_value, "type", @bridge.value("button")) |> ignore
    @bridge.put(
      v_value,
      "disabled",
      @bridge.value(
        @bridge.equal(@bridge.get(v_options, "disabled"), @bridge.value(true)),
      ),
    )
    |> ignore
    if @bridge.truth(@bridge.get(v_options, "title")) {
      @bridge.put(v_value, "title", @bridge.get(v_options, "title")) |> ignore
    }
    if @bridge.truth(@bridge.get(v_options, "label")) {
      @bridge.call(v_value, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.get(v_options, "label"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(@bridge.get(v_options, "pressed"))),
            @bridge.value("boolean"),
          ),
        ),
      ) {
      @bridge.call(v_value, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.get(v_options, "pressed"),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_value, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "stopPropagation", []) |> ignore
        @bridge.invoke(
          v_emit.val,
          @bridge.spread([
            @bridge.list([v_action]),
            @bridge.call(@bridge.environment(bindings, "Array"), "from", [
              v_args,
            ]),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    return v_value
  })
}

///|
fn wire_utility_button(
  bindings : @bridge.V,
  v_utility_button : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_utility_button.val = @bridge.value((
    v_icon : @bridge.V,
    v_label : @bridge.V,
    v_action : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_args : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.list([]))
    let v_control : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("moon-icon-button"),
      @bridge.value(""),
      v_action,
      v_args,
      @bridge.object([("label", v_label), ("title", v_label)]),
    ])
    @bridge.put(
      v_control,
      "innerHTML",
      @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [v_icon]),
    )
    |> ignore
    return v_control
  })
}

///|
fn wire_heading(v_heading : Ref[@bridge.V], v_element : Ref[@bridge.V]) -> Unit {
  v_heading.val = @bridge.value((v_eyebrow : @bridge.V, v_title : @bridge.V) => {
    let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    @bridge.call(v_copy, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("eyebrow"),
        v_eyebrow,
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("h2"),
        @bridge.value(""),
        v_title,
      ]),
    ])
    |> ignore
    return v_copy
  })
}

///|
fn wire_purpose_title(v_purpose_title : Ref[@bridge.V]) -> Unit {
  v_purpose_title.val = @bridge.value((v_purpose : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_purpose, @bridge.value("workflow"))),
      ) {
      return @bridge.value("Choose a workflow file")
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_purpose, @bridge.value("document"))),
      ) {
      return @bridge.value("Choose a document")
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_purpose, @bridge.value("attach"))),
      ) {
      return @bridge.value("Add context")
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_purpose, @bridge.value("pin"))),
      ) {
      return @bridge.value("Add to synthesis")
    }
    return @bridge.value("Search everything")
  })
}

///|
fn wire_mode_label(v_mode_label : Ref[@bridge.V]) -> Unit {
  v_mode_label.val = @bridge.value((v_mode : @bridge.V) => {
    return @bridge.alternative(
      @bridge.get(
        @bridge.object([
          ("files", @bridge.value("Exact")),
          ("semantic", @bridge.value("Meaning")),
          ("structure", @bridge.value("Structure")),
          ("code", @bridge.value("Code")),
          ("issues", @bridge.value("Issues")),
          ("work", @bridge.value("Work")),
        ]),
        @bridge.text(v_mode),
      ),
      () => @bridge.value("Exact"),
    )
  })
}

///|
fn wire_render_empty(
  bindings : @bridge.V,
  v_render_empty : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_render_empty.val = @bridge.value((v_state : @bridge.V) => {
    let v_empty : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("universal-search-empty"),
    ])
    let v_state_key : @bridge.V = @bridge.alternative(
      @bridge.get(v_state, "search_state"),
      () => {
        if @bridge.truth(@bridge.get(v_state, "searching")) {
          @bridge.value("loading")
        } else if @bridge.truth(@bridge.get(v_state, "query")) {
          @bridge.value("legitimate-zero")
        } else {
          @bridge.value("idle")
        }
      },
    )
    let v_copy : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.object([
          (
            "first-use-empty",
            @bridge.list([
              @bridge.value("Start with a name, phrase, or symbol"),
              @bridge.value(
                "Search files, knowledge, code, and work in this MoonBook.",
              ),
            ]),
          ),
          (
            "loading",
            @bridge.list([
              @bridge.value("Working on it"),
              @bridge.value("Searching your books."),
            ]),
          ),
          (
            "legitimate-zero",
            @bridge.list([
              @bridge.value("No results"),
              @bridge.value("No matching pages, notes, or sources were found."),
            ]),
          ),
          (
            "stale",
            @bridge.list([
              @bridge.value("This may be out of date"),
              @bridge.value("Refresh to see the latest information."),
            ]),
          ),
          (
            "disconnected",
            @bridge.list([
              @bridge.value("You’re offline"),
              @bridge.value("Check your connection and try again."),
            ]),
          ),
          (
            "capability-limited",
            @bridge.list([
              @bridge.value("This action isn’t available"),
              @bridge.value("Your current setup doesn’t support this action."),
            ]),
          ),
          (
            "recoverable-error",
            @bridge.list([
              @bridge.value("Something went wrong"),
              @bridge.value("Try the search again."),
            ]),
          ),
          (
            "terminal-error",
            @bridge.list([
              @bridge.value("This can’t continue"),
              @bridge.value("Return to Pages and choose another action."),
            ]),
          ),
        ]),
        @bridge.text(v_state_key),
      ),
      () => {
        @bridge.list([
          if @bridge.truth(@bridge.get(v_state, "query")) {
            @bridge.value("No matching work found")
          } else {
            @bridge.value("Start with a name, phrase, or symbol")
          },
          @bridge.alternative(@bridge.get(v_state, "search_status"), () => {
            @bridge.value("")
          }),
        ])
      },
    )
    @bridge.put(
      @bridge.get(v_empty, "dataset"),
      "testid",
      @bridge.value("pages-search-state"),
    )
    |> ignore
    @bridge.put(@bridge.get(v_empty, "dataset"), "state", v_state_key) |> ignore
    let v_announcement : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    @bridge.put(
      @bridge.get(v_announcement, "dataset"),
      "testid",
      @bridge.value("pages-search-state-announcement"),
    )
    |> ignore
    @bridge.call(v_announcement, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    @bridge.call(v_announcement, "setAttribute", [
      @bridge.value("aria-live"),
      @bridge.value("polite"),
    ])
    |> ignore
    @bridge.call(v_announcement, "setAttribute", [
      @bridge.value("aria-atomic"),
      @bridge.value("true"),
    ])
    |> ignore
    @bridge.call(v_announcement, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("strong"),
        @bridge.value(""),
        @bridge.get(v_copy, @bridge.text(@bridge.value(0))),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.value("idle"),
                  @bridge.value("first-use-empty"),
                  @bridge.value("loading"),
                  @bridge.value("legitimate-zero"),
                ]),
                "includes",
                [v_state_key],
              ),
            ),
          ),
          () => @bridge.get(v_copy, @bridge.text(@bridge.value(1))),
        ),
      ) {
      @bridge.call(v_announcement, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.get(v_copy, @bridge.text(@bridge.value(1))),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_empty, "append", [v_announcement]) |> ignore
    if @bridge.truth(
        @bridge.call(
          @bridge.list([
            @bridge.value("stale"),
            @bridge.value("disconnected"),
            @bridge.value("capability-limited"),
            @bridge.value("recoverable-error"),
            @bridge.value("terminal-error"),
          ]),
          "includes",
          [v_state_key],
        ),
      ) {
      let v_technical : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("details"),
        @bridge.value("technical-details"),
      ])
      @bridge.call(v_technical, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("summary"),
          @bridge.value(""),
          @bridge.value("Technical details"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.alternative(@bridge.get(v_state, "search_status"), () => {
            @bridge.value("The request did not complete.")
          }),
        ]),
      ])
      |> ignore
      @bridge.call(v_empty, "append", [v_technical]) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "query"))),
          () => @bridge.get(@bridge.get(v_state, "recent_paths"), "length"),
        ),
      ) {
      let v_recent : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("universal-recent-paths"),
      ])
      for item_104094 in @bridge.entries(@bridge.get(v_state, "recent_paths")) {
        let v_path : @bridge.V = item_104094
        @bridge.call(v_recent, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_button.val, [
              @bridge.value("universal-recent-path"),
              v_path,
              @bridge.value("open-path"),
              @bridge.list([v_path]),
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_empty, "append", [v_recent]) |> ignore
    }
    return v_empty
  })
}

///|
fn wire_render_file_results(
  bindings : @bridge.V,
  v_render_file_results : Ref[@bridge.V],
  v_render_empty : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_render_file_results.val = @bridge.value((v_state : @bridge.V) => {
    let v_fragment : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createDocumentFragment",
      [],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.get(@bridge.get(v_state, "hits"), "length")),
        ),
      ) {
      @bridge.call(v_fragment, "append", [
        @bridge.invoke(v_render_empty.val, [v_state]),
      ])
      |> ignore
      return v_fragment
    }
    for item_104465 in @bridge.entries(@bridge.get(v_state, "hits")) {
      let v_hit : @bridge.V = item_104465
      let v_row : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("universal-result"),
      ])
      let v_action : @bridge.V = if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_state, "purpose"),
                @bridge.value("attach"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_hit, "layer"),
                  @bridge.value("inbox"),
                ),
              )
            },
          ),
        ) {
        @bridge.value("context-inbox")
      } else {
        @bridge.value("choose")
      }
      let v_main : @bridge.V = @bridge.invoke(v_button.val, [
        @bridge.value("universal-result-main"),
        @bridge.value(""),
        v_action,
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_action, @bridge.value("context-inbox")),
            ),
          ) {
          @bridge.list([
            @bridge.get(v_hit, "workspace_id"),
            @bridge.get(v_hit, "path"),
            @bridge.get(v_hit, "title"),
            @bridge.alternative(@bridge.get(v_hit, "snippet"), () => {
              @bridge.value("")
            }),
          ])
        } else {
          @bridge.list([
            @bridge.get(v_hit, "workspace_id"),
            @bridge.get(v_hit, "path"),
          ])
        },
      ])
      @bridge.call(v_main, "append", [
        @bridge.invoke(@bridge.get(bindings, "userContent"), [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.get(v_hit, "title"),
          ]),
        ]),
        @bridge.invoke(@bridge.get(bindings, "userContent"), [
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_hit, "path")) +
              " · " +
              @bridge.text(@bridge.get(v_hit, "kind")) +
              " · " +
              @bridge.text(@bridge.get(v_hit, "workspace_name")) +
              "",
            ),
          ]),
        ]),
      ])
      |> ignore
      if @bridge.truth(@bridge.get(v_hit, "snippet")) {
        @bridge.call(v_main, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.get(v_hit, "snippet"),
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_row, "append", [v_main]) |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.value("document"),
                  @bridge.value("workflow"),
                  @bridge.value("pin"),
                ]),
                "includes",
                [@bridge.get(v_state, "purpose")],
              ),
            ),
          ),
        ) {
        @bridge.call(v_row, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("universal-result-pin"),
            @bridge.value("Pin"),
            @bridge.value("pin"),
            @bridge.list([
              @bridge.get(v_hit, "workspace_id"),
              @bridge.get(v_hit, "path"),
              @bridge.get(v_hit, "title"),
              @bridge.get(v_hit, "kind"),
            ]),
            @bridge.object([
              (
                "label",
                @bridge.value(
                  "Pin " + @bridge.text(@bridge.get(v_hit, "title")) + "",
                ),
              ),
              ("title", @bridge.value("Pin to synthesis board")),
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_fragment, "append", [v_row]) |> ignore
    }
    return v_fragment
  })
}

///|
fn wire_render_work_results(
  bindings : @bridge.V,
  v_render_work_results : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_render_work_results.val = @bridge.value((v_state : @bridge.V) => {
    let v_fragment : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "createDocumentFragment",
      [],
    )
    let v_needle : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(@bridge.get(v_state, "query"), () => {
            @bridge.value("")
          }),
        ]),
        "trim",
        [],
      ),
      "toLowerCase",
      [],
    )
    let v_conversation_rows : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state, "purpose"),
            @bridge.value("attach"),
          ),
        ),
      ) {
      @bridge.call(
        @bridge.call(@bridge.invoke(v_current_threads.val, []), "filter", [
          @bridge.value((v_thread : @bridge.V) => {
            @bridge.value(!@bridge.truth(@bridge.get(v_thread, "archived")))
          }),
        ]),
        "map",
        [
          @bridge.value((v_thread : @bridge.V) => {
            @bridge.object([
              ("type", @bridge.value("conversation")),
              ("title", @bridge.get(v_thread, "title")),
              (
                "detail",
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.alternative(@bridge.get(v_thread, "document"), () => {
                      @bridge.value("Workspace")
                    }),
                  ) +
                  " · earlier conversation",
                ),
              ),
              ("conversation_id", @bridge.get(v_thread, "id")),
            ])
          }),
        ],
      )
    } else {
      @bridge.list([])
    }
    let v_rows : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.environment(bindings, "Array"), "from", [
            v_conversation_rows,
          ]),
          @bridge.call(@bridge.environment(bindings, "Array"), "from", [
            @bridge.alternative(@bridge.get(v_state, "work"), () => {
              @bridge.list([])
            }),
          ]),
        ]),
      ),
      "filter",
      [
        @bridge.value((v_row : @bridge.V) => {
          @bridge.alternative(@bridge.value(!@bridge.truth(v_needle)), () => {
            @bridge.call(
              @bridge.call(
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_row, "title")) +
                  " " +
                  @bridge.text(@bridge.get(v_row, "detail")) +
                  " " +
                  @bridge.text(
                    @bridge.alternative(@bridge.get(v_row, "path"), () => {
                      @bridge.value("")
                    }),
                  ) +
                  "",
                ),
                "toLowerCase",
                [],
              ),
              "includes",
              [v_needle],
            )
          })
        }),
      ],
    )
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_rows, "length"))),
      ) {
      let v_empty : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("universal-search-empty"),
      ])
      @bridge.call(v_empty, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("strong"),
          @bridge.value(""),
          @bridge.value("No matching work"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.value(
            "Tasks, runs, reviews, warnings, and artifacts will appear here.",
          ),
        ]),
      ])
      |> ignore
      @bridge.call(v_fragment, "append", [v_empty]) |> ignore
      return v_fragment
    }
    for item_106435 in @bridge.entries(v_rows) {
      let v_item : @bridge.V = item_106435
      let v_row : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("universal-work-result with-actions"),
      ])
      let v_action : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "type"),
              @bridge.value("conversation"),
            ),
          ),
        ) {
        @bridge.value("context-conversation")
      } else if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state, "purpose"),
                  @bridge.value("attach"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "type"),
                    @bridge.value("artifact"),
                  ),
                )
              },
            ),
            () => @bridge.get(v_item, "path"),
          ),
        ) {
        @bridge.value("context-artifact")
      } else if @bridge.truth(@bridge.get(v_item, "path")) {
        @bridge.value("choose")
      } else {
        @bridge.value("destination")
      }
      let v_args : @bridge.V = if @bridge.truth(@bridge.get(v_item, "path")) {
        @bridge.list([
          @bridge.alternative(@bridge.get(v_item, "workspace_id"), () => {
            @bridge.value("")
          }),
          @bridge.get(v_item, "path"),
          @bridge.alternative(@bridge.get(v_item, "title"), () => {
            @bridge.value("")
          }),
          @bridge.alternative(@bridge.get(v_item, "detail"), () => {
            @bridge.value("")
          }),
        ])
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "type"),
              @bridge.value("conversation"),
            ),
          ),
        ) {
        @bridge.list([@bridge.get(v_item, "conversation_id")])
      } else {
        @bridge.list([
          @bridge.alternative(@bridge.get(v_item, "destination"), () => {
            @bridge.value("runs")
          }),
        ])
      }
      let v_main : @bridge.V = @bridge.invoke(v_button.val, [
        @bridge.value("universal-work-main"),
        @bridge.value(""),
        v_action,
        v_args,
      ])
      @bridge.call(v_main, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("strong"),
          @bridge.value(""),
          @bridge.get(v_item, "title"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("small"),
          @bridge.value(""),
          @bridge.alternative(@bridge.get(v_item, "detail"), () => {
            @bridge.value("")
          }),
        ]),
      ])
      |> ignore
      @bridge.call(v_row, "append", [v_main]) |> ignore
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "type"),
                @bridge.value("artifact"),
              ),
            ),
            () => @bridge.get(v_item, "path"),
          ),
        ) {
        @bridge.call(v_row, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("universal-result-pin"),
            @bridge.value("Pin"),
            @bridge.value("pin"),
            @bridge.list([
              @bridge.alternative(@bridge.get(v_item, "workspace_id"), () => {
                @bridge.value("")
              }),
              @bridge.get(v_item, "path"),
              @bridge.get(v_item, "title"),
              @bridge.value("Run artifact"),
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_fragment, "append", [v_row]) |> ignore
    }
    return v_fragment
  })
}

///|
fn wire_render_search(
  bindings : @bridge.V,
  v_render_search : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
  v_purpose_title : Ref[@bridge.V],
  v_utility_button : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_mode_label : Ref[@bridge.V],
  v_render_work_results : Ref[@bridge.V],
  v_render_file_results : Ref[@bridge.V],
) -> Unit {
  v_render_search.val = @bridge.value((v_state : @bridge.V) => {
    let v_backdrop : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("universal-search-backdrop"),
    ])
    @bridge.call(v_backdrop, "addEventListener", [
      @bridge.value("click"),
      @bridge.value(() => {
        @bridge.invoke(v_emit.val, [@bridge.value("close-search")])
      }),
    ])
    |> ignore
    let v_panel : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value("universal-search-panel"),
    ])
    @bridge.call(v_panel, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("dialog"),
    ])
    |> ignore
    @bridge.call(v_panel, "setAttribute", [
      @bridge.value("aria-modal"),
      @bridge.value("true"),
    ])
    |> ignore
    @bridge.call(v_panel, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.invoke(v_purpose_title.val, [@bridge.get(v_state, "purpose")]),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_panel, "dataset"),
      "testid",
      @bridge.value("universal-search"),
    )
    |> ignore
    @bridge.call(v_panel, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "stopPropagation", [])
      }),
    ])
    |> ignore
    let v_header : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("header"),
      @bridge.value("universal-search-header"),
    ])
    @bridge.call(v_header, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h2"),
        @bridge.value(""),
        @bridge.invoke(v_purpose_title.val, [@bridge.get(v_state, "purpose")]),
      ]),
      @bridge.invoke(v_utility_button.val, [
        @bridge.value("close"),
        @bridge.value(
          "Close " +
          @bridge.text(
            @bridge.invoke(v_purpose_title.val, [
              @bridge.get(v_state, "purpose"),
            ]),
          ),
        ),
        @bridge.value("close-search"),
      ]),
    ])
    |> ignore
    @bridge.call(v_panel, "append", [v_header]) |> ignore
    let v_focused_picker : @bridge.V = @bridge.call(
      @bridge.list([@bridge.value("document"), @bridge.value("workflow")]),
      "includes",
      [@bridge.get(v_state, "purpose")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_focused_picker))) {
      let v_modes : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("universal-search-modes"),
      ])
      for
        item_108295 in @bridge.entries(
          @bridge.list([
            @bridge.value("files"),
            @bridge.value("semantic"),
            @bridge.value("structure"),
            @bridge.value("code"),
            @bridge.value("issues"),
            @bridge.value("work"),
          ]),
        ) {
        let v_mode : @bridge.V = item_108295
        @bridge.call(v_modes, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value(
              "universal-search-mode" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_state, "mode"), v_mode),
                    ),
                  ) {
                  @bridge.value(" active")
                } else {
                  @bridge.value("")
                },
              ) +
              "",
            ),
            @bridge.invoke(v_mode_label.val, [v_mode]),
            @bridge.value("mode"),
            @bridge.list([v_mode]),
            @bridge.object([
              (
                "pressed",
                @bridge.value(
                  @bridge.equal(@bridge.get(v_state, "mode"), v_mode),
                ),
              ),
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_panel, "append", [v_modes]) |> ignore
    }
    let v_query_row : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("universal-search-query-row"),
    ])
    let v_input : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("input"),
      @bridge.value("universal-search-input"),
    ])
    @bridge.put(v_input, "type", @bridge.value("search")) |> ignore
    @bridge.put(
      v_input,
      "value",
      @bridge.alternative(@bridge.get(v_state, "query"), () => @bridge.value("")),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_input, "dataset"),
      "testid",
      @bridge.value("universal-search-input"),
    )
    |> ignore
    @bridge.call(v_input, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Search workspace"),
    ])
    |> ignore
    @bridge.put(
      v_input,
      "placeholder",
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_state, "mode"), @bridge.value("work")),
          ),
        ) {
        @bridge.value("Filter tasks, runs, warnings, and artifacts…")
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_state, "mode"),
              @bridge.value("semantic"),
            ),
          ),
        ) {
        @bridge.value("Describe the idea or subject you need…")
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_state, "mode"),
              @bridge.value("structure"),
            ),
          ),
        ) {
        @bridge.value(
          "Find a heading, table, formula, slide, or declaration…",
        )
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_state, "mode"), @bridge.value("issues")),
          ),
        ) {
        @bridge.value("Find warnings, open questions, and review items…")
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_state, "mode"), @bridge.value("code")),
          ),
        ) {
        @bridge.value("Find a symbol, declaration, or code pattern…")
      } else {
        @bridge.value("Search names and contents…")
      },
    )
    |> ignore
    @bridge.call(v_input, "addEventListener", [
      @bridge.value("input"),
      @bridge.value(() => {
        @bridge.invoke(v_emit.val, [
          @bridge.value("query"),
          @bridge.get(v_input, "value"),
        ])
      }),
    ])
    |> ignore
    @bridge.call(v_input, "addEventListener", [
      @bridge.value("keydown"),
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Enter"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_state, "mode"),
                      @bridge.value("work"),
                    ),
                  )
                },
              ),
              () => @bridge.call(@bridge.get(v_input, "value"), "trim", []),
            ),
          ) {
          @bridge.invoke(v_emit.val, [@bridge.value("search")]) |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_event, "key"),
                @bridge.value("Escape"),
              ),
            ),
          ) {
          @bridge.invoke(v_emit.val, [@bridge.value("close-search")]) |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_query_row, "append", [v_input]) |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_state, "mode"), @bridge.value("work")),
        ),
      ) {
      let v_search : @bridge.V = @bridge.invoke(v_utility_button.val, [
        @bridge.value("search"),
        @bridge.value("Search"),
        @bridge.value("search"),
      ])
      @bridge.put(
        v_search,
        "disabled",
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.invoke(@bridge.environment(bindings, "String"), [
                @bridge.alternative(@bridge.get(v_state, "query"), () => {
                  @bridge.value("")
                }),
              ]),
              "trim",
              [],
            ),
          ),
        ),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_search, "dataset"),
        "testid",
        @bridge.value("pages-search-state-action"),
      )
      |> ignore
      @bridge.call(v_query_row, "append", [v_search]) |> ignore
    }
    @bridge.call(v_panel, "append", [v_query_row]) |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state, "purpose"),
            @bridge.value("attach"),
          ),
        ),
      ) {
      let v_url_row : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("universal-context-url"),
      ])
      let v_url_input : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_url_input, "type", @bridge.value("url")) |> ignore
      @bridge.put(v_url_input, "placeholder", @bridge.value("https://…"))
      |> ignore
      @bridge.call(v_url_input, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Add an explicit web URL"),
      ])
      |> ignore
      let v_add_url : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("secondary-button"),
        @bridge.value("Add URL"),
      ])
      @bridge.put(v_add_url, "type", @bridge.value("button")) |> ignore
      @bridge.call(v_add_url, "addEventListener", [
        @bridge.value("click"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_emit.val, [
            @bridge.value("context-url"),
            @bridge.get(v_url_input, "value"),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_url_row, "append", [v_url_input, v_add_url]) |> ignore
      @bridge.call(v_panel, "append", [v_url_row]) |> ignore
      let v_media : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("universal-media-intake"),
      ])
      let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
      ])
      @bridge.call(v_copy, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("strong"),
          @bridge.value(""),
          @bridge.value("Add a screenshot, recording, or file"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("small"),
          @bridge.value(""),
          @bridge.value(
            "Paste an image, drop local media, or choose a file. MoonDesk keeps the captured source with this book.",
          ),
        ]),
      ])
      |> ignore
      @bridge.call(v_media, "append", [
        v_copy,
        @bridge.invoke(v_button.val, [
          @bridge.value("secondary-button"),
          @bridge.value("Choose media…"),
          @bridge.value("import-files"),
          @bridge.list([]),
          @bridge.object([
            (
              "label",
              @bridge.value("Choose image, audio, video, or document files"),
            ),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(v_panel, "append", [v_media]) |> ignore
    }
    let v_results : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("universal-search-results"),
    ])
    @bridge.call(v_results, "setAttribute", [
      @bridge.value("aria-live"),
      @bridge.value("polite"),
    ])
    |> ignore
    @bridge.call(v_results, "append", [
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_state, "mode"), @bridge.value("work")),
          ),
        ) {
        @bridge.invoke(v_render_work_results.val, [v_state])
      } else {
        @bridge.invoke(v_render_file_results.val, [v_state])
      },
    ])
    |> ignore
    @bridge.call(v_panel, "append", [v_results]) |> ignore
    let v_drop : @bridge.V = v_panel
    @bridge.call(v_drop, "addEventListener", [
      @bridge.value("dragover"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        if @bridge.truth(@bridge.get(v_event, "dataTransfer")) {
          @bridge.put(
            @bridge.get(v_event, "dataTransfer"),
            "dropEffect",
            @bridge.value("copy"),
          )
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_drop, "addEventListener", [
      @bridge.value("drop"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        let v_path : @bridge.V = @bridge.alternative(
          @bridge.alternative(
            @bridge.method_if(@bridge.get(v_event, "dataTransfer"), "getData", [
              @bridge.value("application/x-moondesk-workspace-path"),
            ]),
            () => {
              @bridge.method_if(
                @bridge.get(v_event, "dataTransfer"),
                "getData",
                [@bridge.value("text/plain")],
              )
            },
          ),
          () => @bridge.value(""),
        )
        if @bridge.truth(v_path) {
          @bridge.invoke(v_emit.val, [@bridge.value("open-path"), v_path])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    let v_footer : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("universal-search-footer"),
    ])
    @bridge.call(v_footer, "append", [
      @bridge.invoke(v_button.val, [
        @bridge.value("secondary-button universal-open-path"),
        @bridge.value("Open path"),
        @bridge.value("open-path"),
        @bridge.list([
          @bridge.alternative(@bridge.get(v_state, "query"), () => {
            @bridge.value("")
          }),
        ]),
        @bridge.object([
          (
            "disabled",
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.invoke(@bridge.environment(bindings, "String"), [
                    @bridge.alternative(@bridge.get(v_state, "query"), () => {
                      @bridge.value("")
                    }),
                  ]),
                  "trim",
                  [],
                ),
              ),
            ),
          ),
          (
            "title",
            @bridge.value(
              "Or paste a workspace-relative path above and choose Open path.",
            ),
          ),
        ]),
      ]),
    ])
    |> ignore
    let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("universal-search-secondary-actions"),
    ])
    @bridge.call(
      v_actions,
      "append",
      @bridge.spread([
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state, "purpose"),
                  @bridge.value("attach"),
                ),
              ),
            ) {
            @bridge.list([])
          } else {
            @bridge.list([
              @bridge.invoke(v_button.val, [
                @bridge.value("secondary-button"),
                @bridge.value("Import copies…"),
                @bridge.value("import-files"),
              ]),
            ])
          },
        ]),
        @bridge.list([
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            @bridge.value("Import folder…"),
            @bridge.value("import-folder"),
          ]),
        ]),
        @bridge.list([
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            @bridge.value("Organize files in Desk…"),
            @bridge.value("desk-intake"),
          ]),
        ]),
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          if @bridge.truth(@bridge.value(!@bridge.truth(v_focused_picker))) {
            @bridge.list([
              @bridge.invoke(v_button.val, [
                @bridge.value("secondary-button"),
                @bridge.value("Synthesis board"),
                @bridge.value("open-synthesis"),
              ]),
            ])
          } else {
            @bridge.list([])
          },
        ]),
      ]),
    )
    |> ignore
    let v_more : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("details"),
      @bridge.value("universal-search-more"),
    ])
    let v_more_toggle : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("summary"),
      @bridge.value("moon-icon-button"),
    ])
    @bridge.call(v_more_toggle, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("More file actions"),
    ])
    |> ignore
    @bridge.put(v_more_toggle, "title", @bridge.value("More file actions"))
    |> ignore
    @bridge.put(
      v_more_toggle,
      "innerHTML",
      @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
        @bridge.value("more"),
      ]),
    )
    |> ignore
    @bridge.call(v_more, "append", [v_more_toggle, v_actions]) |> ignore
    @bridge.call(v_footer, "append", [v_more]) |> ignore
    @bridge.call(v_panel, "append", [v_footer]) |> ignore
    @bridge.call(v_backdrop, "append", [v_panel]) |> ignore
    return v_backdrop
  })
}

///|
fn wire_render_synthesis(
  v_render_synthesis : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_heading : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
) -> Unit {
  v_render_synthesis.val = @bridge.value((v_state : @bridge.V) => {
    let v_label : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_backdrop : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("synthesis-backdrop"),
    ])
    let v_board : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("aside"),
      @bridge.value("synthesis-board"),
    ])
    @bridge.call(v_board, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("dialog"),
    ])
    |> ignore
    @bridge.call(v_board, "setAttribute", [
      @bridge.value("aria-modal"),
      @bridge.value("true"),
    ])
    |> ignore
    @bridge.call(v_board, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Synthesis board"),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_board, "dataset"),
      "testid",
      @bridge.value("synthesis-board"),
    )
    |> ignore
    let v_header : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("header"),
      @bridge.value("synthesis-header"),
    ])
    @bridge.call(v_header, "append", [
      @bridge.invoke(v_heading.val, [
        @bridge.value("Pinned sources"),
        @bridge.value("Synthesis board"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("icon-button"),
        @bridge.value("×"),
        @bridge.value("close-synthesis"),
        @bridge.list([]),
        @bridge.object([("label", @bridge.value("Close synthesis board"))]),
      ]),
    ])
    |> ignore
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("synthesis-content"),
    ])
    v_label.val = @bridge.invoke(v_element.val, [@bridge.value("label")])
    @bridge.call(v_label.val, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.value("Deliverable title"),
      ]),
    ])
    |> ignore
    let v_title : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("input"),
    ])
    @bridge.put(
      v_title,
      "value",
      @bridge.alternative(@bridge.get(v_state, "synthesis_title"), () => {
        @bridge.value("")
      }),
    )
    |> ignore
    @bridge.call(v_title, "addEventListener", [
      @bridge.value("input"),
      @bridge.value(() => {
        @bridge.invoke(v_emit.val, [
          @bridge.value("synthesis-title"),
          @bridge.get(v_title, "value"),
        ])
      }),
    ])
    |> ignore
    @bridge.call(v_label.val, "append", [v_title]) |> ignore
    @bridge.call(v_content, "append", [v_label.val]) |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_state, "synthesis"), "length"),
          ),
        ),
      ) {
      let v_empty : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("synthesis-empty"),
      ])
      @bridge.call(v_empty, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("strong"),
          @bridge.value(""),
          @bridge.value("Pin useful material from anywhere"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.value(
            "Files, evidence, and run artifacts keep their source paths.",
          ),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("primary-button"),
          @bridge.value("Find sources"),
          @bridge.value("synthesis-search"),
        ]),
      ])
      |> ignore
      @bridge.call(v_content, "append", [v_empty]) |> ignore
    } else {
      let v_list : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("synthesis-list"),
      ])
      for item_114120 in @bridge.entries(@bridge.get(v_state, "synthesis")) {
        let v_item : @bridge.V = item_114120
        let v_row : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("synthesis-item"),
        ])
        let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
        ])
        @bridge.call(v_copy, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.get(v_item, "title"),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_item, "kind")) +
              " · " +
              @bridge.text(@bridge.get(v_item, "path")) +
              "",
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_row, "append", [
          v_copy,
          @bridge.invoke(v_button.val, [
            @bridge.value("icon-button"),
            @bridge.value("×"),
            @bridge.value("remove-pin"),
            @bridge.list([
              @bridge.get(v_item, "workspace_id"),
              @bridge.get(v_item, "path"),
            ]),
            @bridge.object([
              (
                "label",
                @bridge.value(
                  "Remove " + @bridge.text(@bridge.get(v_item, "title")) + "",
                ),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_list, "append", [v_row]) |> ignore
      }
      @bridge.call(v_content, "append", [v_list]) |> ignore
    }
    @bridge.call(v_content, "append", [
      @bridge.invoke(v_button.val, [
        @bridge.value("secondary-button"),
        @bridge.value("Add another source"),
        @bridge.value("synthesis-search"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.alternative(@bridge.get(v_state, "synthesis_status"), () => {
          @bridge.value("")
        }),
      ]),
    ])
    |> ignore
    let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("synthesis-actions"),
    ])
    let v_disabled : @bridge.V = @bridge.value(
      !@bridge.truth(@bridge.get(@bridge.get(v_state, "synthesis"), "length")),
    )
    @bridge.call(v_actions, "append", [
      @bridge.invoke(v_button.val, [
        @bridge.value("secondary-button"),
        @bridge.value("Clear"),
        @bridge.value("clear-synthesis"),
        @bridge.list([]),
        @bridge.object([("disabled", v_disabled)]),
      ]),
    ])
    |> ignore
    let v_outcomes : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    @bridge.call(v_outcomes, "append", [
      @bridge.invoke(v_button.val, [
        @bridge.value("secondary-button"),
        @bridge.value("Create brief"),
        @bridge.value("start-synthesis"),
        @bridge.list([@bridge.value("brief")]),
        @bridge.object([("disabled", v_disabled)]),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("secondary-button"),
        @bridge.value("Create report"),
        @bridge.value("start-synthesis"),
        @bridge.list([@bridge.value("report")]),
        @bridge.object([("disabled", v_disabled)]),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("primary-button"),
        @bridge.value("Turn into…"),
        @bridge.value("start-synthesis"),
        @bridge.list([
          @bridge.value(
            "presentation or spreadsheet, whichever best fits the evidence",
          ),
        ]),
        @bridge.object([("disabled", v_disabled)]),
      ]),
    ])
    |> ignore
    @bridge.call(v_actions, "append", [v_outcomes]) |> ignore
    @bridge.call(v_board, "append", [v_header, v_content, v_actions]) |> ignore
    @bridge.call(v_backdrop, "append", [v_board]) |> ignore
    return v_backdrop
  })
}

///|
fn wire_source_entries(
  bindings : @bridge.V,
  v_source_entries : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_typed_source_entries : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_bounded_text : Ref[@bridge.V],
) -> Unit {
  v_source_entries.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_state : @bridge.V = @bridge.defaulted(arg_0, () => v_server_state.val)
    let v_add : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_sources : @bridge.V = @bridge.list([])
    let v_seen : @bridge.V = @bridge.construct(
      @bridge.environment(bindings, "Set"),
      [],
    )
    v_add.val = @bridge.value((v_source : @bridge.V) => {
      let v_key : @bridge.V = @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_source, "type")) +
        ":" +
        @bridge.text(@bridge.get(v_source, "value")) +
        ":" +
        @bridge.text(
          if @bridge.truth(@bridge.get(v_source, "location")) {
            @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
              @bridge.get(v_source, "location"),
            ])
          } else {
            @bridge.value("")
          },
        ) +
        "",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_source, "value"))),
            () => @bridge.call(v_seen, "has", [v_key]),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.call(v_seen, "add", [v_key]) |> ignore
      @bridge.call(v_sources, "push", [
        {
          let object_115795 = @bridge.object([])
          @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
            object_115795, v_source,
          ])
          |> ignore
          @bridge.put(object_115795, "key", v_key) |> ignore
          object_115795
        },
      ])
      |> ignore
      @bridge.missing
    })
    for
      item_115821 in @bridge.entries(
        @bridge.invoke(v_typed_source_entries.val, [
          @bridge.get(v_state, "chat"),
        ]),
      ) {
      let v_source : @bridge.V = item_115821
      @bridge.invoke(v_add.val, [v_source]) |> ignore
    }
    for
      item_115888 in @bridge.entries(
        @bridge.call(
          @bridge.alternative(@bridge.get(v_state, "chat"), () => {
            @bridge.list([])
          }),
          "entries",
          [],
        ),
      ) {
      let group_115899 : @bridge.V = item_115888
      let v_message_index : @bridge.V = @bridge.get(group_115899, "0")
      let v_entry : @bridge.V = @bridge.get(group_115899, "1")
      let v_content : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_entry, "role"), @bridge.value("user")),
          ),
        ) {
        continue
      }
      v_content.val = @bridge.invoke(@bridge.environment(bindings, "String"), [
        @bridge.alternative(@bridge.get(v_entry, "content"), () => {
          @bridge.value("")
        }),
      ])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_entry, "role"),
                @bridge.value("source_ref"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_entry, "role"),
                  @bridge.value("artifact_ref"),
                ),
              )
            },
          ),
        ) {
        continue
      }
      for
        item_116127 in @bridge.entries(
          @bridge.call(v_content.val, "matchAll", [
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value("https?:\\/\\/[^\\s<>\"')\\]]+"),
              @bridge.value("g"),
            ]),
          ]),
        ) {
        let v_match : @bridge.V = item_116127
        @bridge.invoke(v_add.val, [
          @bridge.object([
            ("type", @bridge.value("web")),
            (
              "label",
              @bridge.invoke(
                @bridge.value(() => {
                  match
                    @bridge.attempt(() => {
                      return Some(
                        @bridge.get(
                          @bridge.construct(
                            @bridge.environment(bindings, "URL"),
                            [
                              @bridge.get(
                                v_match,
                                @bridge.text(@bridge.value(0)),
                              ),
                            ],
                          ),
                          "hostname",
                        ),
                      )
                    }) {
                    Ok(Some(result)) => return result
                    Ok(None) => ()
                    Err(_) => return @bridge.value("Web source")
                  }
                  @bridge.missing
                }),
                [],
              ),
            ),
            ("value", @bridge.get(v_match, @bridge.text(@bridge.value(0)))),
            ("message_index", v_message_index),
          ]),
        ])
        |> ignore
      }
      for
        item_116395 in @bridge.entries(
          @bridge.call(v_content.val, "matchAll", [
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value(
                "(?:^|[\\s(`])@?((?:wiki|raw|inbox|reviews|documents|book\\/site)\\/[\\w./ -]+)",
              ),
              @bridge.value("g"),
            ]),
          ]),
        ) {
        let v_match : @bridge.V = item_116395
        @bridge.invoke(v_add.val, [
          @bridge.object([
            ("type", @bridge.value("workspace")),
            (
              "label",
              @bridge.call(
                @bridge.call(
                  @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                  "split",
                  [@bridge.value("/")],
                ),
                "pop",
                [],
              ),
            ),
            (
              "value",
              @bridge.call(
                @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                "trim",
                [],
              ),
            ),
            ("message_index", v_message_index),
          ]),
        ])
        |> ignore
      }
    }
    for
      item_116646 in @bridge.entries(
        @bridge.get(v_feature_state.val, "synthesis"),
      ) {
      let v_item : @bridge.V = item_116646
      @bridge.invoke(v_add.val, [
        @bridge.object([
          (
            "type",
            if @bridge.truth(@bridge.get(v_item, "path")) {
              @bridge.value("workspace")
            } else {
              @bridge.value("conversation")
            },
          ),
          ("label", @bridge.get(v_item, "title")),
          (
            "value",
            @bridge.alternative(@bridge.get(v_item, "path"), () => {
              @bridge.invoke(v_bounded_text.val, [
                @bridge.get(v_item, "text"),
                @bridge.value(180),
              ])
            }),
          ),
          ("message_index", @bridge.value(-@bridge.number(@bridge.value(1)))),
        ]),
      ])
      |> ignore
    }
    return v_sources
  })
}

///|
fn wire_review_markers(
  bindings : @bridge.V,
  v_review_markers : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_office_review_changes : Ref[@bridge.V],
  v_source_entries : Ref[@bridge.V],
) -> Unit {
  v_review_markers.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_state : @bridge.V = @bridge.defaulted(arg_0, () => v_server_state.val)
    let v_reviewed : Ref[@bridge.V] = Ref(@bridge.missing)
    v_reviewed.val = @bridge.construct(@bridge.environment(bindings, "Set"), [
      @bridge.invoke(v_read_stored.val, [
        @bridge.get(v_storage_keys.val, "reviewed"),
        @bridge.list([]),
      ]),
    ])
    let v_markers : @bridge.V = @bridge.list([])
    for
      item_117025 in @bridge.entries(
        @bridge.call(
          @bridge.alternative(
            @bridge.get(@bridge.get(v_state, "office"), "warnings"),
            () => @bridge.list([]),
          ),
          "entries",
          [],
        ),
      ) {
      let group_117036 : @bridge.V = item_117025
      let v_index : @bridge.V = @bridge.get(group_117036, "0")
      let v_warning : @bridge.V = @bridge.get(group_117036, "1")
      @bridge.call(v_markers, "push", [
        @bridge.object([
          (
            "id",
            @bridge.value(
              "warning:" +
              @bridge.text(@bridge.get(v_state, "selected_document")) +
              ":" +
              @bridge.text(v_index) +
              ":" +
              @bridge.text(v_warning) +
              "",
            ),
          ),
          ("type", @bridge.value("warning")),
          ("title", v_warning),
          ("detail", @bridge.value("Document warning")),
          ("anchor", @bridge.value("")),
        ]),
      ])
      |> ignore
    }
    let v_saved : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_state, "office"), "saved_items"),
      () => @bridge.list([]),
    )
    let v_draft : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_state, "office"), "draft_items"),
      () => @bridge.list([]),
    )
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_index,
                  @bridge.call(@bridge.environment(bindings, "Math"), "min", [
                    @bridge.get(v_saved, "length"),
                    @bridge.get(v_draft, "length"),
                  ]),
                  "<",
                ),
              ),
            ) {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [@bridge.get(v_saved, @bridge.text(v_index))],
                ),
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [@bridge.get(v_draft, @bridge.text(v_index))],
                ),
              ),
            ),
          ) {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          continue
        }
        let v_item : @bridge.V = @bridge.get(v_draft, @bridge.text(v_index))
        @bridge.call(v_markers, "push", [
          @bridge.object([
            (
              "id",
              @bridge.value(
                "change:" +
                @bridge.text(@bridge.get(v_state, "selected_document")) +
                ":" +
                @bridge.text(v_index) +
                "",
              ),
            ),
            ("type", @bridge.value("change")),
            (
              "title",
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_item, "section"), () => {
                    @bridge.value("Document")
                  }),
                ) +
                " · " +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_item, "reference"), () => {
                    @bridge.value(
                      "Item " +
                      @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
                      "",
                    )
                  }),
                ) +
                "",
              ),
            ),
            (
              "detail",
              @bridge.call(
                @bridge.invoke(v_office_review_changes.val, [
                  @bridge.object([
                    ("before", @bridge.get(v_saved, @bridge.text(v_index))),
                    ("after", v_item),
                    (
                      "kind",
                      @bridge.get(@bridge.get(v_state, "office"), "kind"),
                    ),
                  ]),
                ]),
                "join",
                [@bridge.value(", ")],
              ),
            ),
            (
              "anchor",
              @bridge.invoke(@bridge.environment(bindings, "String"), [v_index]),
            ),
          ]),
        ])
        |> ignore
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
      }
    }
    for
      item_117921 in @bridge.entries(
        @bridge.invoke(v_source_entries.val, [v_state]),
      ) {
      let v_source : @bridge.V = item_117921
      @bridge.call(v_markers, "push", [
        @bridge.object([
          (
            "id",
            @bridge.value(
              "source:" + @bridge.text(@bridge.get(v_source, "key")) + "",
            ),
          ),
          ("type", @bridge.value("source")),
          ("title", @bridge.get(v_source, "label")),
          (
            "detail",
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_source, "type"),
                    @bridge.value("web"),
                  ),
                ),
              ) {
              @bridge.value("Web evidence")
            } else {
              @bridge.value("Workspace evidence")
            },
          ),
          (
            "anchor",
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_source, "message_index"),
                    @bridge.value(0),
                    ">=",
                  ),
                ),
              ) {
              @bridge.value(
                "message:" +
                @bridge.text(@bridge.get(v_source, "message_index")) +
                "",
              )
            } else {
              @bridge.value("")
            },
          ),
        ]),
      ])
      |> ignore
    }
    for
      item_118240 in @bridge.entries(
        @bridge.call(
          @bridge.alternative(@bridge.get(v_state, "work"), () => {
            @bridge.list([])
          }),
          "filter",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "type"),
                    @bridge.value("review"),
                  ),
                ),
                () => {
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(@bridge.get(v_item, "path"))),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "path"),
                          @bridge.get(v_state, "selected_document"),
                        ),
                      )
                    },
                  )
                },
              )
            }),
          ],
        ),
      ) {
      let v_item : @bridge.V = item_118240
      @bridge.call(v_markers, "push", [
        @bridge.object([
          (
            "id",
            @bridge.value(
              "review:" +
              @bridge.text(@bridge.get(v_item, "path")) +
              ":" +
              @bridge.text(@bridge.get(v_item, "title")) +
              "",
            ),
          ),
          ("type", @bridge.value("review")),
          (
            "title",
            @bridge.call(@bridge.get(v_item, "title"), "replace", [
              @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                @bridge.value("^Review · "),
                @bridge.value(""),
              ]),
              @bridge.value(""),
            ]),
          ),
          (
            "detail",
            @bridge.alternative(@bridge.get(v_item, "detail"), () => {
              @bridge.get(v_item, "status")
            }),
          ),
          ("anchor", @bridge.value("")),
        ]),
      ])
      |> ignore
    }
    return @bridge.call(v_markers, "map", [
      @bridge.value((v_marker : @bridge.V) => {
        let object_118623 = @bridge.object([])
        @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
          object_118623, v_marker,
        ])
        |> ignore
        @bridge.put(
          object_118623,
          "reviewed",
          @bridge.call(v_reviewed.val, "has", [@bridge.get(v_marker, "id")]),
        )
        |> ignore
        object_118623
      }),
    ])
  })
}

///|
fn wire_jump_to_marker(
  bindings : @bridge.V,
  v_jump_to_marker : Ref[@bridge.V],
) -> Unit {
  v_jump_to_marker.val = @bridge.value((v_anchor : @bridge.V) => {
    let mut v_target : @bridge.V = @bridge.null_value
    if @bridge.truth(
        @bridge.call(
          @bridge.invoke(@bridge.environment(bindings, "String"), [v_anchor]),
          "startsWith",
          [@bridge.value("message:")],
        ),
      ) {
      let v_index : @bridge.V = @bridge.invoke(
        @bridge.environment(bindings, "Number"),
        [
          @bridge.call(
            @bridge.invoke(@bridge.environment(bindings, "String"), [v_anchor]),
            "slice",
            [@bridge.get(@bridge.value("message:"), "length")],
          ),
        ],
      )
      ({
        v_target = @bridge.get(
          @bridge.call(
            @bridge.environment(bindings, "document"),
            "querySelectorAll",
            [@bridge.value(".wiki-chat-message")],
          ),
          @bridge.text(v_index),
        )
        v_target
      })
      |> ignore
    } else if @bridge.truth(
        @bridge.value(!@bridge.equal(v_anchor, @bridge.value(""))),
      ) {
      ({
        v_target = @bridge.call(
          @bridge.environment(bindings, "document"),
          "querySelector",
          [
            @bridge.value(
              "[data-document-anchor=\"" +
              @bridge.text(
                @bridge.call(@bridge.environment(bindings, "CSS"), "escape", [
                  @bridge.invoke(@bridge.environment(bindings, "String"), [
                    v_anchor,
                  ]),
                ]),
              ) +
              "\"]",
            ),
          ],
        )
        v_target
      })
      |> ignore
    }
    @bridge.method_if(v_target, "scrollIntoView", [
      @bridge.object([
        ("behavior", @bridge.value("smooth")),
        ("block", @bridge.value("center")),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.environment(bindings, "HTMLElement"), "prototype"),
          "isPrototypeOf",
          [v_target],
        ),
      ) {
      @bridge.call(@bridge.get(v_target, "classList"), "add", [
        @bridge.value("document-anchor-flash"),
      ])
      |> ignore
      @bridge.invoke(@bridge.environment(bindings, "setTimeout"), [
        @bridge.value(() => {
          @bridge.call(@bridge.get(v_target, "classList"), "remove", [
            @bridge.value("document-anchor-flash"),
          ])
        }),
        @bridge.value(1400),
      ])
      |> ignore
    }
    @bridge.missing
  })
}

///|
fn wire_snapshot_fingerprint(
  bindings : @bridge.V,
  v_snapshot_fingerprint : Ref[@bridge.V],
) -> Unit {
  v_snapshot_fingerprint.val = @bridge.value((v_snapshot : @bridge.V) => {
    return @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
      @bridge.object([
        ("baseline", @bridge.get(v_snapshot, "baseline")),
        ("items", @bridge.get(v_snapshot, "items")),
      ]),
    ])
  })
}

///|
fn wire_persist_office_history(
  bindings : @bridge.V,
  v_persist_office_history : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_last_history_persistence_fingerprint : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_document_key : Ref[@bridge.V],
  v_bounded_text : Ref[@bridge.V],
  v_snapshot_fingerprint : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
) -> Unit {
  v_persist_office_history.val = @bridge.value(() => {
    let v_office : Ref[@bridge.V] = Ref(@bridge.missing)
    v_office.val = @bridge.get(v_server_state.val, "office")
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_office.val, "open"))),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_office.val, "path"))),
        ),
      ) {
      return @bridge.missing
    }
    let v_persistence_fingerprint : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "JSON"),
      "stringify",
      [
        @bridge.object([
          ("path", @bridge.get(v_office.val, "path")),
          ("baseline", @bridge.get(v_office.val, "baseline")),
          ("saved", @bridge.get(v_office.val, "saved_items")),
          ("draft", @bridge.get(v_office.val, "draft_items")),
        ]),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            v_persistence_fingerprint,
            v_last_history_persistence_fingerprint.val,
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_all : @bridge.V = @bridge.invoke(v_read_stored.val, [
      @bridge.get(v_storage_keys.val, "history"),
      @bridge.object([]),
    ])
    let v_key : @bridge.V = @bridge.invoke(v_document_key.val, [
      @bridge.object([
        ("workspace_id", @bridge.get(v_server_state.val, "workspace_id")),
        ("selected_document", @bridge.get(v_office.val, "path")),
      ]),
    ])
    let v_versions : @bridge.V = if @bridge.truth(
        @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
          @bridge.get(v_all, @bridge.text(v_key)),
        ]),
      ) {
      @bridge.get(v_all, @bridge.text(v_key))
    } else {
      @bridge.list([])
    }
    let v_candidates : @bridge.V = @bridge.list([
      @bridge.object([
        (
          "id",
          @bridge.value(
            "saved:" + @bridge.text(@bridge.get(v_office.val, "baseline")) + "",
          ),
        ),
        ("kind", @bridge.value("saved")),
        ("label", @bridge.value("Saved version")),
        (
          "created_at",
          @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
        ),
        (
          "baseline",
          @bridge.alternative(@bridge.get(v_office.val, "baseline"), () => {
            @bridge.value("")
          }),
        ),
        (
          "items",
          @bridge.alternative(@bridge.get(v_office.val, "saved_items"), () => {
            @bridge.list([])
          }),
        ),
      ]),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
              @bridge.alternative(@bridge.get(v_office.val, "saved_items"), () => {
                @bridge.list([])
              }),
            ]),
            @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
              @bridge.alternative(@bridge.get(v_office.val, "draft_items"), () => {
                @bridge.list([])
              }),
            ]),
          ),
        ),
      ) {
      @bridge.call(v_candidates, "unshift", [
        @bridge.object([
          (
            "id",
            @bridge.value(
              "draft:" +
              @bridge.text(@bridge.get(v_office.val, "baseline")) +
              ":" +
              @bridge.text(
                @bridge.invoke(v_bounded_text.val, [
                  @bridge.call(
                    @bridge.environment(bindings, "JSON"),
                    "stringify",
                    [
                      @bridge.alternative(
                        @bridge.get(v_office.val, "draft_items"),
                        () => @bridge.list([]),
                      ),
                    ],
                  ),
                  @bridge.value(96),
                ]),
              ) +
              "",
            ),
          ),
          ("kind", @bridge.value("proposed")),
          ("label", @bridge.value("Current proposal")),
          (
            "created_at",
            @bridge.call(@bridge.environment(bindings, "Date"), "now", []),
          ),
          (
            "baseline",
            @bridge.alternative(@bridge.get(v_office.val, "baseline"), () => {
              @bridge.value("")
            }),
          ),
          (
            "items",
            @bridge.alternative(@bridge.get(v_office.val, "draft_items"), () => {
              @bridge.list([])
            }),
          ),
        ]),
      ])
      |> ignore
    }
    for item_120617 in @bridge.entries(v_candidates) {
      let v_candidate : @bridge.V = item_120617
      let v_fingerprint : @bridge.V = @bridge.invoke(
        v_snapshot_fingerprint.val,
        [v_candidate],
      )
      if @bridge.truth(
          @bridge.call(v_versions, "some", [
            @bridge.value((v_version : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.invoke(v_snapshot_fingerprint.val, [v_version]),
                  v_fingerprint,
                ),
              )
            }),
          ]),
        ) {
        continue
      }
      @bridge.call(v_versions, "unshift", [v_candidate]) |> ignore
    }
    @bridge.put(
      v_all,
      @bridge.text(v_key),
      @bridge.call(v_versions, "slice", [@bridge.value(0), @bridge.value(30)]),
    )
    |> ignore
    @bridge.invoke(v_write_stored.val, [
      @bridge.get(v_storage_keys.val, "history"),
      v_all,
    ])
    |> ignore
    ({
      v_last_history_persistence_fingerprint.val = v_persistence_fingerprint
      v_last_history_persistence_fingerprint.val
    })
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_current_history(
  bindings : @bridge.V,
  v_current_history : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_document_key : Ref[@bridge.V],
) -> Unit {
  v_current_history.val = @bridge.value(() => {
    let v_all : @bridge.V = @bridge.invoke(v_read_stored.val, [
      @bridge.get(v_storage_keys.val, "history"),
      @bridge.object([]),
    ])
    return if @bridge.truth(
        @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
          @bridge.get(
            v_all,
            @bridge.text(@bridge.invoke(v_document_key.val, [])),
          ),
        ]),
      ) {
      @bridge.get(v_all, @bridge.text(@bridge.invoke(v_document_key.val, [])))
    } else {
      @bridge.list([])
    }
  })
}

///|
fn wire_change_category(v_change_category : Ref[@bridge.V]) -> Unit {
  v_change_category.val = @bridge.value((arg_0 : @bridge.V, arg_1 : @bridge.V) => {
    let v_before : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.object([]))
    let v_after : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_before, "formula"),
            @bridge.get(v_after, "formula"),
          ),
        ),
      ) {
      return @bridge.value("formula")
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_before, "text"),
            @bridge.get(v_after, "text"),
          ),
        ),
      ) {
      return @bridge.value("content")
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_before, "bold"),
                @bridge.get(v_after, "bold"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_before, "italic"),
                  @bridge.get(v_after, "italic"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_before, "underline"),
                @bridge.get(v_after, "underline"),
              ),
            )
          },
        ),
      ) {
      return @bridge.value("formatting")
    }
    return @bridge.value("layout")
  })
}

///|
fn wire_history_changes(
  bindings : @bridge.V,
  v_history_changes : Ref[@bridge.V],
  v_change_category : Ref[@bridge.V],
) -> Unit {
  v_history_changes.val = @bridge.value((
    v_left : @bridge.V,
    v_right : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_filter : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("all")
    })
    let v_length : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_left)), () => {
          @bridge.value(!@bridge.truth(v_right))
        }),
      ) {
      return @bridge.list([])
    }
    let v_rows : @bridge.V = @bridge.list([])
    v_length.val = @bridge.call(@bridge.environment(bindings, "Math"), "max", [
      @bridge.alternative(@bridge.get(@bridge.get(v_left, "items"), "length"), () => {
        @bridge.value(0)
      }),
      @bridge.alternative(
        @bridge.get(@bridge.get(v_right, "items"), "length"),
        () => @bridge.value(0),
      ),
    ])
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(@bridge.compare(v_index, v_length.val, "<")),
            ) {
        let v_before : @bridge.V = @bridge.alternative(
          @bridge.get(@bridge.get(v_left, "items"), @bridge.text(v_index)),
          () => @bridge.object([]),
        )
        let v_after : @bridge.V = @bridge.alternative(
          @bridge.get(@bridge.get(v_right, "items"), @bridge.text(v_index)),
          () => @bridge.object([]),
        )
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [v_before],
                ),
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [v_after],
                ),
              ),
            ),
          ) {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          continue
        }
        let v_category : @bridge.V = @bridge.invoke(v_change_category.val, [
          v_before, v_after,
        ])
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(!@bridge.equal(v_filter, @bridge.value("all"))),
              () => @bridge.value(!@bridge.equal(v_filter, v_category)),
            ),
          ) {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          continue
        }
        @bridge.call(v_rows, "push", [
          @bridge.object([
            ("index", v_index),
            ("before", v_before),
            ("after", v_after),
            ("category", v_category),
          ]),
        ])
        |> ignore
        ({
          v_index = @bridge.add(v_index, @bridge.value(1))
          v_index
        })
        |> ignore
      }
    }
    return v_rows
  })
}

///|
fn wire_render_review_tab(
  bindings : @bridge.V,
  v_render_review_tab : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_load_document_review_threads : Ref[@bridge.V],
  v_review_markers : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_utility_button : Ref[@bridge.V],
  v_review_room_projection : Ref[@bridge.V],
  v_document_key : Ref[@bridge.V],
  v_save_document_review_thread : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_render_review_tab.val = @bridge.value((v_state : @bridge.V) => {
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content"),
    ])
    @bridge.invoke(v_load_document_review_threads.val, []) |> ignore
    let v_markers : @bridge.V = @bridge.invoke(v_review_markers.val, [v_state])
    let v_open : @bridge.V = @bridge.call(v_markers, "filter", [
      @bridge.value((v_marker : @bridge.V) => {
        @bridge.value(!@bridge.truth(@bridge.get(v_marker, "reviewed")))
      }),
    ])
    let v_intro : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-intro with-action"),
    ])
    let v_intro_copy : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_feature_state.val, "review_counts"), "open"),
          () => @bridge.get(v_open, "length"),
        ),
      ) {
      @bridge.call(v_intro_copy, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          if @bridge.truth(
              @bridge.get(
                @bridge.get(v_feature_state.val, "review_counts"),
                "open",
              ),
            ) {
            @bridge.call(
              @bridge.call(
                @bridge.list([
                  @bridge.invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value(
                      "" +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_feature_state.val, "review_counts"),
                          "open",
                        ),
                      ) +
                      " open discussions",
                    ),
                  ]),
                  @bridge.and_then(
                    @bridge.get(
                      @bridge.get(v_feature_state.val, "review_counts"),
                      "required",
                    ),
                    () => {
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.value(
                          "" +
                          @bridge.text(
                            @bridge.get(
                              @bridge.get(v_feature_state.val, "review_counts"),
                              "required",
                            ),
                          ) +
                          " assigned",
                        ),
                      ])
                    },
                  ),
                  @bridge.and_then(
                    @bridge.get(
                      @bridge.get(v_feature_state.val, "review_counts"),
                      "pinned",
                    ),
                    () => {
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.value(
                          "" +
                          @bridge.text(
                            @bridge.get(
                              @bridge.get(v_feature_state.val, "review_counts"),
                              "pinned",
                            ),
                          ) +
                          " pinned",
                        ),
                      ])
                    },
                  ),
                  @bridge.and_then(
                    @bridge.get(
                      @bridge.get(v_feature_state.val, "review_counts"),
                      "unread",
                    ),
                    () => {
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.value(
                          "" +
                          @bridge.text(
                            @bridge.get(
                              @bridge.get(v_feature_state.val, "review_counts"),
                              "unread",
                            ),
                          ) +
                          " unread",
                        ),
                      ])
                    },
                  ),
                ]),
                "filter",
                [@bridge.environment(bindings, "Boolean")],
              ),
              "join",
              [@bridge.value(" · ")],
            )
          } else {
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_open, "length")) +
              " open items across this document.",
            )
          },
        ]),
      ])
      |> ignore
    }
    let v_intro_actions : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("review-room-header-actions"),
    ])
    if @bridge.truth(
        @bridge.get(@bridge.get(v_feature_state.val, "review_counts"), "unread"),
      ) {
      @bridge.call(v_intro_actions, "append", [
        @bridge.invoke(v_utility_button.val, [
          @bridge.value("check"),
          @bridge.value("Mark read"),
          @bridge.value("review-mark-read"),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_intro_actions, "append", [
      @bridge.invoke(v_utility_button.val, [
        @bridge.value("download"),
        @bridge.value("Prepare review package"),
        @bridge.value("review-package"),
      ]),
    ])
    |> ignore
    @bridge.call(v_intro_actions, "append", [
      @bridge.invoke(v_utility_button.val, [
        @bridge.value("refresh"),
        @bridge.value("Refresh discussions"),
        @bridge.value("review-refresh"),
      ]),
    ])
    |> ignore
    @bridge.call(v_intro, "append", [v_intro_copy, v_intro_actions]) |> ignore
    @bridge.call(v_content, "append", [v_intro]) |> ignore
    let v_room : @bridge.V = @bridge.invoke(v_review_room_projection.val, [
      @bridge.get(v_feature_state.val, "review_threads"),
      @bridge.get(v_feature_state.val, "review_participants"),
    ])
    if @bridge.truth(@bridge.get(@bridge.get(v_room, "participants"), "length")) {
      let v_participants : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("review-room-participants"),
      ])
      @bridge.call(v_participants, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value("review-room-label"),
          @bridge.value("In this room"),
        ]),
      ])
      |> ignore
      for item_123643 in @bridge.entries(@bridge.get(v_room, "participants")) {
        let v_participant : @bridge.V = item_123643
        @bridge.call(v_participants, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value("review-room-participant"),
            v_participant,
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_content, "append", [v_participants]) |> ignore
    }
    if @bridge.truth(@bridge.get(v_state, "selected_document")) {
      let v_form : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("form"),
        @bridge.value("document-review-thread-form"),
      ])
      let v_anchor : @bridge.V = @bridge.get(
        v_feature_state.val,
        "active_anchor",
      )
      let v_anchor_label : @bridge.V = if @bridge.truth(v_anchor) {
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.alternative(@bridge.get(v_anchor, "section"), () => {
              @bridge.value("Selection")
            }),
          ) +
          "" +
          @bridge.text(
            if @bridge.truth(@bridge.get(v_anchor, "reference")) {
              @bridge.value(
                " · " + @bridge.text(@bridge.get(v_anchor, "reference")) + "",
              )
            } else {
              @bridge.value("")
            },
          ) +
          "",
        )
      } else {
        @bridge.value("Whole document")
      }
      @bridge.call(v_intro_copy, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("small"),
          @bridge.value(""),
          @bridge.value("Comment on " + @bridge.text(v_anchor_label) + ""),
        ]),
      ])
      |> ignore
      let v_detail : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      let v_draft_key : @bridge.V = @bridge.value(
        "" + @bridge.text(@bridge.invoke(v_document_key.val, [])) + ":new",
      )
      let v_draft : @bridge.V = @bridge.alternative(
        @bridge.call(@bridge.get(v_feature_state.val, "review_drafts"), "get", [
          v_draft_key,
        ]),
        () => @bridge.object([]),
      )
      @bridge.put(
        v_detail,
        "value",
        @bridge.alternative(@bridge.get(v_draft, "detail"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      @bridge.call(v_detail, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Discussion"),
      ])
      |> ignore
      @bridge.put(v_detail, "required", @bridge.value(true)) |> ignore
      @bridge.put(
        v_detail,
        "placeholder",
        @bridge.value("Add a question, decision, or requested change"),
      )
      |> ignore
      let v_assignee : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("input"),
      ])
      @bridge.put(
        v_assignee,
        "value",
        @bridge.alternative(@bridge.get(v_draft, "assigned_to"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      @bridge.call(v_assignee, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Assign discussion"),
      ])
      |> ignore
      let v_preserve_draft : @bridge.V = @bridge.value(() => {
        @bridge.call(@bridge.get(v_feature_state.val, "review_drafts"), "set", [
          v_draft_key,
          @bridge.object([
            ("detail", @bridge.get(v_detail, "value")),
            ("assigned_to", @bridge.get(v_assignee, "value")),
          ]),
        ])
      })
      @bridge.call(v_detail, "addEventListener", [
        @bridge.value("input"),
        v_preserve_draft,
      ])
      |> ignore
      @bridge.call(v_assignee, "addEventListener", [
        @bridge.value("input"),
        v_preserve_draft,
      ])
      |> ignore
      @bridge.put(
        v_assignee,
        "placeholder",
        @bridge.value("Assign to a person or agent (optional)"),
      )
      |> ignore
      let v_submit : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("primary-button"),
        @bridge.value("Start discussion"),
      ])
      @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("document-review-compose-actions"),
      ])
      @bridge.call(v_actions, "append", [v_assignee, v_submit]) |> ignore
      @bridge.call(v_form, "append", [v_detail, v_actions]) |> ignore
      @bridge.call(v_form, "addEventListener", [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_detail, "value"), "trim", []),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.invoke(v_save_document_review_thread.val, [
            @bridge.object([
              ("action", @bridge.value("create")),
              (
                "detail",
                @bridge.call(@bridge.get(v_detail, "value"), "trim", []),
              ),
              (
                "assigned_to",
                @bridge.call(@bridge.get(v_assignee, "value"), "trim", []),
              ),
              (
                "anchor",
                @bridge.alternative(@bridge.get(v_anchor, "index"), () => {
                  @bridge.value("")
                }),
              ),
              (
                "anchor_kind",
                @bridge.alternative(@bridge.get(v_anchor, "kind"), () => {
                  @bridge.value("document")
                }),
              ),
              ("anchor_label", v_anchor_label),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_content, "append", [v_form]) |> ignore
    }
    if @bridge.truth(@bridge.get(v_markers, "length")) {
      let v_list : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("document-review-list"),
      ])
      for item_125712 in @bridge.entries(v_markers) {
        let v_marker : @bridge.V = item_125712
        let v_row : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("article"),
          @bridge.value(
            "document-review-row " +
            @bridge.text(@bridge.get(v_marker, "type")) +
            "" +
            @bridge.text(
              if @bridge.truth(@bridge.get(v_marker, "reviewed")) {
                @bridge.value(" reviewed")
              } else {
                @bridge.value("")
              },
            ) +
            "",
          ),
        ])
        let v_main : @bridge.V = @bridge.invoke(v_button.val, [
          @bridge.value("document-review-main"),
          @bridge.value(""),
          @bridge.value("jump-marker"),
          @bridge.list([@bridge.get(v_marker, "anchor")]),
        ])
        @bridge.call(v_main, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value(
              "document-review-dot " +
              @bridge.text(@bridge.get(v_marker, "type")) +
              "",
            ),
            @bridge.value(""),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.get(v_marker, "title"),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.get(v_marker, "detail"),
          ]),
        ])
        |> ignore
        @bridge.call(v_row, "append", [v_main]) |> ignore
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_marker, "reviewed"))),
          ) {
          @bridge.call(v_row, "append", [
            @bridge.invoke(v_button.val, [
              @bridge.value("document-review-done"),
              @bridge.value("Mark reviewed"),
              @bridge.value("mark-reviewed"),
              @bridge.list([@bridge.get(v_marker, "id")]),
            ]),
          ])
          |> ignore
        } else {
          @bridge.call(v_row, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("span"),
              @bridge.value("document-review-state"),
              @bridge.value("Reviewed"),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_list, "append", [v_row]) |> ignore
      }
      @bridge.call(v_content, "append", [v_list]) |> ignore
    }
    let v_filters : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("review-room-thread-actions"),
    ])
    for
      item_126496 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value("all"), @bridge.value("All")]),
          @bridge.list([
            @bridge.value("open"),
            @bridge.value("Open discussions"),
          ]),
          @bridge.list([@bridge.value("resolved"), @bridge.value("Resolved")]),
          @bridge.list([@bridge.value("assigned"), @bridge.value("Assigned")]),
        ]),
      ) {
      let group_126507 : @bridge.V = item_126496
      let v_id : @bridge.V = @bridge.get(group_126507, "0")
      let v_label : @bridge.V = @bridge.get(group_126507, "1")
      @bridge.call(v_filters, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("secondary-button"),
          v_label,
          @bridge.value("review-filter"),
          @bridge.list([v_id]),
          @bridge.object([
            (
              "pressed",
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_feature_state.val, "review_filter"),
                  v_id,
                ),
              ),
            ),
          ]),
        ]),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(@bridge.get(v_room, "threads"), "length")) {
      @bridge.call(v_content, "append", [v_filters]) |> ignore
    }
    let v_thread_records : @bridge.V = @bridge.call(
      @bridge.get(v_room, "threads"),
      "filter",
      [
        @bridge.value((v_thread : @bridge.V) => {
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_feature_state.val, "review_filter"),
                @bridge.value("all"),
              ),
            ),
            () => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_feature_state.val, "review_filter"),
                      @bridge.value("assigned"),
                    ),
                  ),
                ) {
                @bridge.and_then(
                  @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
                    @bridge.get(v_thread, "assigned_to"),
                  ]),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_thread, "status"),
                        @bridge.value("resolved"),
                      ),
                    )
                  },
                )
              } else if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_feature_state.val, "review_filter"),
                      @bridge.value("open"),
                    ),
                  ),
                ) {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_thread, "status"),
                    @bridge.value("resolved"),
                  ),
                )
              } else {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_thread, "status"),
                    @bridge.value("resolved"),
                  ),
                )
              }
            },
          )
        }),
      ],
    )
    if @bridge.truth(@bridge.get(v_thread_records, "length")) {
      let v_discussions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("document-review-thread-list"),
      ])
      for item_127225 in @bridge.entries(v_thread_records) {
        let v_thread : @bridge.V = item_127225
        let v_reply : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_row : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("article"),
          @bridge.value(
            "document-review-thread " +
            @bridge.text(@bridge.get(v_thread, "status")) +
            "" +
            @bridge.text(
              if @bridge.truth(@bridge.get(v_thread, "pinned")) {
                @bridge.value(" pinned")
              } else {
                @bridge.value("")
              },
            ) +
            "" +
            @bridge.text(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_thread, "anchor_status"),
                      @bridge.value("stale"),
                    ),
                  ),
                ) {
                @bridge.value(" stale")
              } else {
                @bridge.value("")
              },
            ) +
            "",
          ),
        ])
        let v_thread_heading : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("review-room-thread-heading"),
        ])
        @bridge.call(v_thread_heading, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.alternative(@bridge.get(v_thread, "anchor_label"), () => {
              @bridge.value("Document")
            }),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value("review-room-thread-state"),
            if @bridge.truth(@bridge.get(v_thread, "pinned")) {
              @bridge.value("Pinned decision")
            } else {
              @bridge.get(v_thread, "status")
            },
          ]),
        ])
        |> ignore
        @bridge.call(v_row, "append", [
          v_thread_heading,
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.get(v_thread, "detail"),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(
                if @bridge.truth(@bridge.get(v_thread, "assigned_to")) {
                  @bridge.value(
                    "Assigned to " +
                    @bridge.text(@bridge.get(v_thread, "assigned_to")) +
                    " · ",
                  )
                } else {
                  @bridge.value("")
                },
              ) +
              "" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_thread, "anchor_status"),
                        @bridge.value("stale"),
                      ),
                    ),
                  ) {
                  @bridge.value("Anchor needs revalidation")
                } else {
                  @bridge.get(v_thread, "status")
                },
              ) +
              "",
            ),
          ]),
        ])
        |> ignore
        let v_replies : @bridge.V = @bridge.call(
          @bridge.get(v_feature_state.val, "review_threads"),
          "filter",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "kind"),
                    @bridge.value("reply"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "thread_id"),
                      @bridge.get(v_thread, "id"),
                    ),
                  )
                },
              )
            }),
          ],
        )
        for item_128104 in @bridge.entries(v_replies) {
          let v_reply : @bridge.V = item_128104
          @bridge.call(v_row, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("document-review-reply"),
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_reply, "author"), () => {
                    @bridge.value("Reply")
                  }),
                ) +
                ": " +
                @bridge.text(@bridge.get(v_reply, "detail")) +
                "",
              ),
            ]),
          ])
          |> ignore
        }
        let v_reply_form : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("form"),
          @bridge.value("document-review-reply-form"),
        ])
        v_reply.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
        @bridge.put(v_reply.val, "placeholder", @bridge.value("Reply…"))
        |> ignore
        @bridge.call(v_reply.val, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value(
            "Reply to " +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_thread, "anchor_label"), () => {
                @bridge.value("discussion")
              }),
            ) +
            "",
          ),
        ])
        |> ignore
        let v_reply_key : @bridge.V = @bridge.value(
          "" +
          @bridge.text(@bridge.invoke(v_document_key.val, [])) +
          ":" +
          @bridge.text(@bridge.get(v_thread, "id")) +
          "",
        )
        @bridge.put(
          v_reply.val,
          "value",
          @bridge.alternative(
            @bridge.get(
              @bridge.call(
                @bridge.get(v_feature_state.val, "review_drafts"),
                "get",
                [v_reply_key],
              ),
              "detail",
            ),
            () => @bridge.value(""),
          ),
        )
        |> ignore
        @bridge.call(v_reply.val, "addEventListener", [
          @bridge.value("input"),
          @bridge.value(() => {
            @bridge.call(
              @bridge.get(v_feature_state.val, "review_drafts"),
              "set",
              [
                v_reply_key,
                @bridge.object([("detail", @bridge.get(v_reply.val, "value"))]),
              ],
            )
          }),
        ])
        |> ignore
        let v_send : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          @bridge.value("secondary-button"),
          @bridge.value("Reply"),
        ])
        @bridge.put(v_send, "type", @bridge.value("submit")) |> ignore
        @bridge.call(v_reply_form, "append", [v_reply.val, v_send]) |> ignore
        @bridge.call(v_reply_form, "addEventListener", [
          @bridge.value("submit"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_reply.val, "value"), "trim", []),
                  ),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.invoke(v_save_document_review_thread.val, [
              @bridge.object([
                ("action", @bridge.value("reply")),
                ("thread_id", @bridge.get(v_thread, "id")),
                (
                  "detail",
                  @bridge.call(@bridge.get(v_reply.val, "value"), "trim", []),
                ),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_row, "append", [v_reply_form]) |> ignore
        let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("review-room-thread-actions"),
        ])
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            if @bridge.truth(@bridge.get(v_thread, "pinned")) {
              @bridge.value("Unpin")
            } else {
              @bridge.value("Pin decision")
            },
            @bridge.value("review-thread-pin"),
            @bridge.list([
              @bridge.get(v_thread, "id"),
              if @bridge.truth(@bridge.get(v_thread, "pinned")) {
                @bridge.value("unpin")
              } else {
                @bridge.value("pin")
              },
            ]),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            @bridge.value("Ask agent"),
            @bridge.value("review-thread-ask"),
            @bridge.list([@bridge.get(v_thread, "id")]),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_thread, "status"),
                @bridge.value("resolved"),
              ),
            ),
          ) {
          @bridge.call(v_actions, "append", [
            @bridge.invoke(v_button.val, [
              @bridge.value("secondary-button"),
              @bridge.value("Resolve"),
              @bridge.value("review-thread-resolve"),
              @bridge.list([@bridge.get(v_thread, "id")]),
            ]),
          ])
          |> ignore
        } else {
          @bridge.call(v_actions, "append", [
            @bridge.invoke(v_button.val, [
              @bridge.value("secondary-button"),
              @bridge.value("Reopen"),
              @bridge.value("review-thread-reopen"),
              @bridge.list([@bridge.get(v_thread, "id")]),
            ]),
          ])
          |> ignore
        }
        let v_assignment : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("form"),
          @bridge.value("document-review-reply-form"),
        ])
        let v_assignee : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("input"),
        ])
        @bridge.put(
          v_assignee,
          "value",
          @bridge.alternative(@bridge.get(v_thread, "assigned_to"), () => {
            @bridge.value("")
          }),
        )
        |> ignore
        @bridge.put(v_assignee, "placeholder", @bridge.value("Person or agent"))
        |> ignore
        @bridge.call(v_assignee, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("Change discussion assignee"),
        ])
        |> ignore
        let v_assign : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          @bridge.value("secondary-button"),
          @bridge.value("Assign"),
        ])
        @bridge.put(v_assign, "type", @bridge.value("submit")) |> ignore
        @bridge.call(v_assignment, "append", [v_assignee, v_assign]) |> ignore
        @bridge.call(v_assignment, "addEventListener", [
          @bridge.value("submit"),
          @bridge.value((v_event : @bridge.V) => {
            @bridge.call(v_event, "preventDefault", []) |> ignore
            @bridge.invoke(v_save_document_review_thread.val, [
              @bridge.object([
                ("action", @bridge.value("assign")),
                ("thread_id", @bridge.get(v_thread, "id")),
                (
                  "assigned_to",
                  @bridge.call(@bridge.get(v_assignee, "value"), "trim", []),
                ),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_row, "append", [v_assignment]) |> ignore
        @bridge.call(v_row, "append", [v_actions]) |> ignore
        @bridge.call(v_discussions, "append", [v_row]) |> ignore
      }
      @bridge.call(v_content, "append", [v_discussions]) |> ignore
    } else if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.get(v_markers, "length"))),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(v_feature_state.val, "review_thread_status"),
              ),
            )
          },
        ),
      ) {
      @bridge.call(v_content, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("document-tool-empty"),
          if @bridge.truth(
              @bridge.get(@bridge.get(v_room, "threads"), "length"),
            ) {
            @bridge.value("No discussions match this filter.")
          } else {
            @bridge.value("No discussions yet.")
          },
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_content, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.get(v_feature_state.val, "review_thread_status"),
      ]),
    ])
    |> ignore
    return v_content
  })
}

///|
fn wire_open_current_work(
  v_open_current_work : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_open_versions : Ref[@bridge.V],
  v_open_task_result : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_open_current_work.val = @bridge.value((v_row : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_row))) {
      return @bridge.missing
    }
    @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(false))
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_row, "kind"), @bridge.value("thread")),
        ),
      ) {
      return @bridge.invoke(v_emit.val, [
        @bridge.value("restore-thread"),
        @bridge.get(@bridge.get(v_row, "item"), "id"),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_row, "kind"), @bridge.value("code")),
        ),
      ) {
      @bridge.invoke(v_forward.val, [
        @bridge.value("resume-code-task"),
        @bridge.get(@bridge.get(v_row, "item"), "id"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_row, "kind"), @bridge.value("file")),
        ),
      ) {
      @bridge.invoke(v_forward.val, [
        @bridge.value("open-work-file"),
        @bridge.get(v_row, "item"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_row, "kind"), @bridge.value("result")),
        ),
      ) {
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(!@bridge.truth(@bridge.get(v_row, "pending"))),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_row, "item"), "versions"),
                      "length",
                    ),
                    @bridge.value(1),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_row, "item"), "artifacts"),
                    "length",
                  ),
                  @bridge.value(1),
                ),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_open_versions.val, [
          @bridge.object([
            (
              "path",
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_row, "item"), "versions"),
                  @bridge.text(@bridge.value(0)),
                ),
                "path",
              ),
            ),
            ("run", @bridge.get(@bridge.get(v_row, "item"), "run_id")),
          ]),
        ])
      }
      let v_files : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(v_row, "item"), "artifacts"),
        "filter",
        [
          @bridge.value((v_file : @bridge.V) => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_file, "path"), "endsWith", [
                  @bridge.value("/result.json"),
                ]),
              ),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(!@bridge.truth(@bridge.get(v_row, "pending"))),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_files, "length"), @bridge.value(1)),
              )
            },
          ),
        ) {
        return @bridge.invoke(v_open_task_result.val, [
          @bridge.get(
            @bridge.get(v_files, @bridge.text(@bridge.value(0))),
            "path",
          ),
          @bridge.get(v_row, "item"),
        ])
      }
      @bridge.put(v_feature_state.val, "result_run", @bridge.get(v_row, "item"))
      |> ignore
      @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(true))
      |> ignore
      @bridge.put(v_feature_state.val, "toolbox_tab", @bridge.value("results"))
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_row, "kind"), @bridge.value("all")),
        ),
      ) {
      @bridge.invoke(v_forward.val, [
        @bridge.value("open-toolbox"),
        @bridge.value("threads"),
      ])
      |> ignore
    }
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
}

///|
fn wire_remember_visit(
  bindings : @bridge.V,
  v_remember_visit : Ref[@bridge.V],
  v_visit_scope : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_visits : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
) -> Unit {
  v_remember_visit.val = @bridge.value((v_state : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_state, "workspace_id"))),
      ) {
      return @bridge.missing
    }
    let v_scope : @bridge.V = @bridge.add(
      @bridge.value("moondesk.visits.v1:"),
      @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
        @bridge.list([
          @bridge.get(v_state, "library_scope"),
          @bridge.get(v_state, "workspace_id"),
          @bridge.get(v_state, "workspace_path"),
        ]),
      ]),
    )
    if @bridge.truth(@bridge.value(!@bridge.equal(v_visit_scope.val, v_scope))) {
      ({
        v_visit_scope.val = v_scope
        v_visit_scope.val
      })
      |> ignore
      let v_stored : @bridge.V = @bridge.invoke(v_read_stored.val, [
        v_scope,
        @bridge.list([]),
      ])
      ({
        v_visits.val = if @bridge.truth(
            @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
              v_stored,
            ]),
          ) {
          @bridge.call(v_stored, "filter", [
            @bridge.value((v_v : @bridge.V) => @bridge.get(v_v, "key")),
          ])
        } else {
          @bridge.list([])
        }
        v_visits.val
      })
      |> ignore
    }
    let v_next : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "workVisit"),
      [v_state, v_visits.val],
    )
    if @bridge.truth(@bridge.value(!@bridge.equal(v_next, v_visits.val))) {
      @bridge.invoke(v_write_stored.val, [
        v_scope,
        {
          v_visits.val = v_next
          v_visits.val
        },
      ])
      |> ignore
    }
    @bridge.missing
  })
}

///|
fn wire_current_work_rows(
  bindings : @bridge.V,
  v_current_work_rows : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_visits : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_scheduled_receipts : Ref[@bridge.V],
  v_scheduled_work : Ref[@bridge.V],
  v_schedule_scope : Ref[@bridge.V],
) -> Unit {
  v_current_work_rows.val = @bridge.value(() => {
    return @bridge.invoke(@bridge.get(bindings, "currentWork"), [
      {
        let object_132169 = @bridge.object([])
        @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
          object_132169,
          v_server_state.val,
        ])
        |> ignore
        @bridge.put(object_132169, "visits", v_visits.val) |> ignore
        object_132169
      },
      @bridge.invoke(v_current_threads.val, []),
      @bridge.invoke(v_scheduled_receipts.val, []),
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_scheduled_work.val, "scope"),
              @bridge.invoke(v_schedule_scope.val, []),
            ),
          ),
        ) {
        @bridge.get(v_scheduled_work.val, "schedules")
      } else {
        @bridge.list([])
      },
    ])
  })
}

///|
fn wire_render_threads_tab(
  bindings : @bridge.V,
  v_render_threads_tab : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_current_work_rows : Ref[@bridge.V],
  v_open_current_work : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
) -> Unit {
  v_render_threads_tab.val = @bridge.value(() => {
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content"),
    ])
    let v_header : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-intro with-action"),
    ])
    @bridge.call(v_header, "append", [
      @bridge.invoke(v_button.val, [
        @bridge.value("secondary-button"),
        @bridge.value("New task"),
        @bridge.value("new-thread"),
      ]),
    ])
    |> ignore
    @bridge.call(v_content, "append", [v_header]) |> ignore
    let v_threads : @bridge.V = @bridge.invoke(v_current_threads.val, [])
    let v_work : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value("current-work"),
    ])
    let v_rows : @bridge.V = @bridge.invoke(v_current_work_rows.val, [])
    @bridge.invoke(@bridge.get(bindings, "renderCurrentWork"), [
      v_work,
      v_rows,
      v_open_current_work.val,
    ])
    |> ignore
    @bridge.call(v_content, "append", [v_work]) |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.get(v_rows, "length"))),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_threads, "length"))),
        ),
      ) {
      @bridge.call(v_content, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("document-tool-empty"),
          @bridge.value(
            "Your first conversation will be saved with this workspace.",
          ),
        ]),
      ])
      |> ignore
      return v_content
    }
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_threads, "length"))),
      ) {
      return v_content
    }
    let v_management : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("details"),
      @bridge.value("thread-management"),
    ])
    @bridge.call(v_management, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("summary"),
        @bridge.value(""),
        @bridge.value("Manage conversations"),
      ]),
    ])
    |> ignore
    let v_list : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-thread-list"),
    ])
    for item_133155 in @bridge.entries(v_threads) {
      let v_thread : @bridge.V = item_133155
      let v_row : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("article"),
        @bridge.value(
          "document-thread-row" +
          @bridge.text(
            if @bridge.truth(@bridge.get(v_thread, "archived")) {
              @bridge.value(" archived")
            } else {
              @bridge.value("")
            },
          ) +
          "",
        ),
      ])
      let v_title : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("input"),
        @bridge.value("document-thread-title"),
      ])
      @bridge.put(
        v_title,
        "value",
        @bridge.alternative(@bridge.get(v_thread, "title"), () => {
          @bridge.value("Document conversation")
        }),
      )
      |> ignore
      @bridge.call(v_title, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Conversation title"),
      ])
      |> ignore
      @bridge.call(v_title, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.invoke(v_emit.val, [
            @bridge.value("rename-thread"),
            @bridge.get(v_thread, "id"),
            @bridge.get(v_title, "value"),
          ])
        }),
      ])
      |> ignore
      let v_meta : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "userContent"),
        [
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(
                if @bridge.truth(@bridge.get(v_thread, "draft")) {
                  @bridge.value(
                    "" +
                    @bridge.text(
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.value("Draft"),
                      ]),
                    ) +
                    " · ",
                  )
                } else {
                  @bridge.value("")
                },
              ) +
              "" +
              @bridge.text(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_thread, "position"), "document"),
                    () => @bridge.get(v_thread, "document"),
                  ),
                  () => {
                    @bridge.invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value("Book"),
                    ])
                  },
                ),
              ) +
              " · " +
              @bridge.text(
                @bridge.call(
                  @bridge.construct(@bridge.environment(bindings, "Date"), [
                    @bridge.alternative(
                      @bridge.get(
                        @bridge.get(v_thread, "position"),
                        "updated_at",
                      ),
                      () => @bridge.get(v_thread, "updated_at"),
                    ),
                  ]),
                  "toLocaleString",
                  [@bridge.invoke(@bridge.get(bindings, "uiLocale"), [])],
                ),
              ) +
              "",
            ),
          ]),
        ],
      )
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("document-thread-actions"),
      ])
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("primary-button"),
          @bridge.value("Resume"),
          @bridge.value("restore-thread"),
          @bridge.list([@bridge.get(v_thread, "id")]),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("secondary-button"),
          if @bridge.truth(@bridge.get(v_thread, "archived")) {
            @bridge.value("Restore")
          } else {
            @bridge.value("Archive")
          },
          @bridge.value("archive-thread"),
          @bridge.list([
            @bridge.get(v_thread, "id"),
            if @bridge.truth(@bridge.get(v_thread, "archived")) {
              @bridge.value("restore")
            } else {
              @bridge.value("archive")
            },
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(v_row, "append", [v_title, v_meta, v_actions]) |> ignore
      @bridge.call(v_list, "append", [v_row]) |> ignore
    }
    @bridge.call(v_management, "append", [v_list]) |> ignore
    @bridge.call(v_content, "append", [
      v_management,
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.get(v_feature_state.val, "thread_status"),
      ]),
    ])
    |> ignore
    return v_content
  })
}

///|
fn wire_render_sources_tab(
  bindings : @bridge.V,
  v_render_sources_tab : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_load_source_subscriptions : Ref[@bridge.V],
  v_utility_button : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_save_source_subscription : Ref[@bridge.V],
  v_source_subscription_counts : Ref[@bridge.V],
  v_source_entries : Ref[@bridge.V],
) -> Unit {
  v_render_sources_tab.val = @bridge.value((v_state : @bridge.V) => {
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content"),
    ])
    @bridge.invoke(v_load_source_subscriptions.val, []) |> ignore
    @bridge.call(v_content, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("document-tool-intro with-action"),
      ]),
    ])
    |> ignore
    let v_source_intro : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    @bridge.call(v_source_intro, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h3"),
        @bridge.value(""),
        @bridge.value("Keep sources current"),
      ]),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_content, "firstChild"), "append", [
      v_source_intro,
      @bridge.invoke(v_utility_button.val, [
        @bridge.value("plus"),
        @bridge.value("Keep a source current"),
        @bridge.value("source-subscription-new"),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.get(v_feature_state.val, "source_subscription_draft"),
      ) {
      let v_form : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("form"),
        @bridge.value("source-subscription-form"),
      ])
      let v_kind : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("select"),
      ])
      for
        item_134900 in @bridge.entries(
          @bridge.list([
            @bridge.list([@bridge.value("website"), @bridge.value("Website")]),
            @bridge.list([@bridge.value("feed"), @bridge.value("Feed")]),
            @bridge.list([
              @bridge.value("folder"),
              @bridge.value("Workspace folder"),
            ]),
            @bridge.list([
              @bridge.value("repository"),
              @bridge.value("Repository"),
            ]),
          ]),
        ) {
        let group_134911 : @bridge.V = item_134900
        let v_value : @bridge.V = @bridge.get(group_134911, "0")
        let v_label : @bridge.V = @bridge.get(group_134911, "1")
        let v_option : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("option"),
          @bridge.value(""),
          v_label,
        ])
        @bridge.put(v_option, "value", v_value) |> ignore
        @bridge.call(v_kind, "append", [v_option]) |> ignore
      }
      let v_title : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_title, "required", @bridge.value(true)) |> ignore
      @bridge.put(v_title, "maxLength", @bridge.value(160)) |> ignore
      @bridge.put(v_title, "placeholder", @bridge.value("Name this source"))
      |> ignore
      let v_source : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_source, "required", @bridge.value(true)) |> ignore
      @bridge.put(v_source, "maxLength", @bridge.value(4096)) |> ignore
      @bridge.put(
        v_source,
        "placeholder",
        @bridge.value("URL, feed, repository, or workspace folder"),
      )
      |> ignore
      let v_cadence : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("select"),
      ])
      for
        item_135492 in @bridge.entries(
          @bridge.list([
            @bridge.value("daily"),
            @bridge.value("weekly"),
            @bridge.value("monthly"),
          ]),
        ) {
        let v_value : @bridge.V = item_135492
        let v_option : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("option"),
          @bridge.value(""),
          @bridge.add(
            @bridge.call(
              @bridge.get(v_value, @bridge.text(@bridge.value(0))),
              "toUpperCase",
              [],
            ),
            @bridge.call(v_value, "slice", [@bridge.value(1)]),
          ),
        ])
        @bridge.put(v_option, "value", v_value) |> ignore
        @bridge.call(v_cadence, "append", [v_option]) |> ignore
      }
      @bridge.put(v_cadence, "value", @bridge.value("weekly")) |> ignore
      let v_change_rule : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      @bridge.put(v_change_rule, "maxLength", @bridge.value(2000)) |> ignore
      @bridge.put(
        v_change_rule,
        "placeholder",
        @bridge.value("What change is important enough to report?"),
      )
      |> ignore
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("source-subscription-actions"),
      ])
      let v_submit : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("primary-button"),
        @bridge.value("Save and set up"),
      ])
      @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("secondary-button"),
          @bridge.value("Cancel"),
          @bridge.value("source-subscription-cancel"),
        ]),
        v_submit,
      ])
      |> ignore
      @bridge.call(v_form, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Source type"),
        ]),
        v_kind,
        @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Name"),
        ]),
        v_title,
        @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Source"),
        ]),
        v_source,
        @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Check"),
        ]),
        v_cadence,
        @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Meaningful change"),
        ]),
        v_change_rule,
        v_actions,
      ])
      |> ignore
      @bridge.call(v_form, "addEventListener", [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_save_source_subscription.val, [
            @bridge.object([
              ("action", @bridge.value("create")),
              ("source_kind", @bridge.get(v_kind, "value")),
              (
                "source",
                @bridge.call(@bridge.get(v_source, "value"), "trim", []),
              ),
              ("title", @bridge.call(@bridge.get(v_title, "value"), "trim", [])),
              ("cadence", @bridge.get(v_cadence, "value")),
              (
                "change_rule",
                @bridge.call(@bridge.get(v_change_rule, "value"), "trim", []),
              ),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_content, "append", [v_form]) |> ignore
    }
    let v_counts : @bridge.V = @bridge.invoke(
      v_source_subscription_counts.val,
      [@bridge.get(v_feature_state.val, "source_subscriptions")],
    )
    if @bridge.truth(
        @bridge.get(
          @bridge.get(v_feature_state.val, "source_subscriptions"),
          "length",
        ),
      ) {
      let v_summary : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("source-subscription-summary"),
      ])
      @bridge.call(v_summary, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          @bridge.value(
            "" + @bridge.text(@bridge.get(v_counts, "active")) + " active",
          ),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_counts, "needs_setup")) +
            " need setup",
          ),
        ]),
      ])
      |> ignore
      let v_subscriptions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("source-subscription-list"),
      ])
      for
        item_137204 in @bridge.entries(
          @bridge.get(v_feature_state.val, "source_subscriptions"),
        ) {
        let v_item : @bridge.V = item_137204
        let v_row : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("article"),
          @bridge.value(
            "source-subscription-row " +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_item, "status"), () => {
                @bridge.value("needs_setup")
              }),
            ) +
            "",
          ),
        ])
        let v_heading : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("source-subscription-heading"),
        ])
        @bridge.call(v_heading, "append", [
          if @bridge.truth(@bridge.get(v_item, "title")) {
            @bridge.invoke(@bridge.get(bindings, "userContent"), [
              @bridge.invoke(v_element.val, [
                @bridge.value("strong"),
                @bridge.value(""),
                @bridge.get(v_item, "title"),
              ]),
            ])
          } else {
            @bridge.invoke(v_element.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              @bridge.value("Saved source"),
            ])
          },
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value("source-subscription-state"),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "status"),
                    @bridge.value("active"),
                  ),
                ),
              ) {
              @bridge.value("Active")
            } else {
              @bridge.value("Needs setup")
            },
          ]),
        ])
        |> ignore
        let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("source-subscription-actions"),
        ])
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            @bridge.value("Check now"),
            @bridge.value("source-subscription-run"),
            @bridge.list([@bridge.get(v_item, "id")]),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_item, "status"),
                @bridge.value("active"),
              ),
            ),
          ) {
          @bridge.call(v_actions, "append", [
            @bridge.invoke(v_button.val, [
              @bridge.value("primary-button"),
              @bridge.value("Retry setup"),
              @bridge.value("source-subscription-retry"),
              @bridge.list([@bridge.get(v_item, "id")]),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_row, "append", [
          v_heading,
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.object([
                        ("website", @bridge.value("Website")),
                        ("feed", @bridge.value("Feed")),
                        ("folder", @bridge.value("Workspace folder")),
                        ("repository", @bridge.value("Repository")),
                      ]),
                      @bridge.text(@bridge.get(v_item, "source_kind")),
                    ),
                    () => @bridge.value("Source"),
                  ),
                ]),
              ) +
              " · " +
              @bridge.text(
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.alternative(
                    @bridge.get(
                      @bridge.object([
                        ("daily", @bridge.value("Daily")),
                        ("weekly", @bridge.value("Weekly")),
                        ("monthly", @bridge.value("Monthly")),
                      ]),
                      @bridge.text(@bridge.get(v_item, "cadence")),
                    ),
                    () => @bridge.value("Weekly"),
                  ),
                ]),
              ) +
              "",
            ),
          ]),
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.alternative(@bridge.get(v_item, "source"), () => {
                @bridge.value("")
              }),
            ]),
          ]),
          if @bridge.truth(@bridge.get(v_item, "change_rule")) {
            @bridge.invoke(@bridge.get(bindings, "userContent"), [
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value("source-subscription-rule"),
                @bridge.get(v_item, "change_rule"),
              ]),
            ])
          } else {
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value("source-subscription-rule"),
              @bridge.value(
                "Report only a material change that affects this book.",
              ),
            ])
          },
          v_actions,
        ])
        |> ignore
        @bridge.call(v_subscriptions, "append", [v_row]) |> ignore
      }
      @bridge.call(v_content, "append", [v_summary, v_subscriptions]) |> ignore
    }
    if @bridge.truth(
        @bridge.get(v_feature_state.val, "source_subscription_status"),
      ) {
      @bridge.call(v_content, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("status-line"),
          @bridge.get(v_feature_state.val, "source_subscription_status"),
        ]),
      ])
      |> ignore
    }
    let v_evidence_intro : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-intro source-evidence-intro"),
    ])
    @bridge.call(v_evidence_intro, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h3"),
        @bridge.value(""),
        @bridge.value("Evidence"),
      ]),
    ])
    |> ignore
    @bridge.call(v_content, "append", [v_evidence_intro]) |> ignore
    let v_sources : @bridge.V = @bridge.invoke(v_source_entries.val, [v_state])
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_sources, "length"))),
      ) {
      @bridge.call(v_content, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("document-tool-empty"),
          @bridge.value("No cited sources yet."),
        ]),
      ])
      |> ignore
      return v_content
    }
    let v_list : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("evidence-list"),
    ])
    for item_139185 in @bridge.entries(v_sources) {
      let v_source : @bridge.V = item_139185
      let v_row : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("article"),
        @bridge.value("evidence-row"),
      ])
      let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
      ])
      @bridge.call(v_copy, "append", [
        @bridge.invoke(@bridge.get(bindings, "userContent"), [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.get(v_source, "label"),
          ]),
        ]),
        @bridge.invoke(@bridge.get(bindings, "userContent"), [
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.get(v_source, "value"),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(v_row, "append", [v_copy]) |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_source, "type"), @bridge.value("web")),
          ),
        ) {
        let v_link : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("a"),
          @bridge.value("secondary-button"),
          @bridge.value("Open source"),
        ])
        @bridge.put(v_link, "href", @bridge.get(v_source, "value")) |> ignore
        @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
        @bridge.put(v_link, "rel", @bridge.value("noreferrer")) |> ignore
        @bridge.call(v_row, "append", [v_link]) |> ignore
      } else if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_source, "type"),
                @bridge.value("workspace"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_source, "type"),
                  @bridge.value("artifact"),
                ),
              )
            },
          ),
        ) {
        @bridge.call(v_row, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            if @bridge.truth(@bridge.get(v_source, "location")) {
              @bridge.value("Open exact location")
            } else {
              @bridge.value("Open")
            },
            if @bridge.truth(@bridge.get(v_source, "location")) {
              @bridge.value("open-source-location")
            } else {
              @bridge.value("open-path")
            },
            @bridge.list([
              if @bridge.truth(@bridge.get(v_source, "location")) {
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [@bridge.get(v_source, "location")],
                )
              } else {
                @bridge.get(v_source, "value")
              },
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_list, "append", [v_row]) |> ignore
    }
    @bridge.call(v_content, "append", [v_list]) |> ignore
    return v_content
  })
}

///|
fn wire_render_history_tab(
  bindings : @bridge.V,
  v_render_history_tab : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_current_history : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_history_changes : Ref[@bridge.V],
  v_bounded_text : Ref[@bridge.V],
) -> Unit {
  v_render_history_tab.val = @bridge.value(() => {
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content"),
    ])
    let v_versions : @bridge.V = @bridge.invoke(v_current_history.val, [])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_versions, "length"),
            @bridge.value(2),
            "<",
          ),
        ),
      ) {
      @bridge.call(v_content, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("document-tool-empty"),
          @bridge.value(
            "A second version will appear after the document changes or is saved.",
          ),
        ]),
      ])
      |> ignore
      return v_content
    }
    let v_controls : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("history-controls"),
    ])
    let v_select : @bridge.V = @bridge.value((
      v_side : @bridge.V,
      v_current : @bridge.V,
    ) => {
      let v_label : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("label"),
      ])
      @bridge.call(v_label, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_side, @bridge.value("left"))),
            ) {
            @bridge.value("Earlier")
          } else {
            @bridge.value("Later")
          },
        ]),
      ])
      |> ignore
      let v_input : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("select"),
      ])
      for item_140609 in @bridge.entries(v_versions) {
        let v_version : @bridge.V = item_140609
        let v_option : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("option"),
          @bridge.value(""),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_version, "label")) +
            " · " +
            @bridge.text(
              @bridge.call(
                @bridge.construct(@bridge.environment(bindings, "Date"), [
                  @bridge.get(v_version, "created_at"),
                ]),
                "toLocaleTimeString",
                [],
              ),
            ) +
            "",
          ),
        ])
        @bridge.put(v_option, "value", @bridge.get(v_version, "id")) |> ignore
        @bridge.call(v_input, "append", [v_option]) |> ignore
      }
      @bridge.put(
        v_input,
        "value",
        @bridge.alternative(v_current, () => {
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_side, @bridge.value("left"))),
            ) {
            @bridge.get(
              @bridge.call(v_versions, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
              "id",
            )
          } else {
            @bridge.get(
              @bridge.get(v_versions, @bridge.text(@bridge.value(0))),
              "id",
            )
          }
        }),
      )
      |> ignore
      @bridge.call(v_input, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.invoke(v_emit.val, [
            @bridge.value("history-select"),
            @bridge.get(v_input, "value"),
            v_side,
          ])
        }),
      ])
      |> ignore
      @bridge.call(v_label, "append", [v_input]) |> ignore
      return v_label
    })
    let v_left_id : @bridge.V = @bridge.alternative(
      @bridge.get(v_feature_state.val, "compare_left"),
      () => {
        @bridge.get(
          @bridge.call(v_versions, "at", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          "id",
        )
      },
    )
    let v_right_id : @bridge.V = @bridge.alternative(
      @bridge.get(v_feature_state.val, "compare_right"),
      () => {
        @bridge.get(
          @bridge.get(v_versions, @bridge.text(@bridge.value(0))),
          "id",
        )
      },
    )
    @bridge.call(v_controls, "append", [
      @bridge.invoke(v_select, [@bridge.value("left"), v_left_id]),
      @bridge.invoke(v_select, [@bridge.value("right"), v_right_id]),
    ])
    |> ignore
    @bridge.call(v_content, "append", [v_controls]) |> ignore
    let v_filters : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("history-filters"),
    ])
    for
      item_141319 in @bridge.entries(
        @bridge.list([
          @bridge.value("all"),
          @bridge.value("content"),
          @bridge.value("formatting"),
          @bridge.value("formula"),
          @bridge.value("layout"),
        ]),
      ) {
      let v_filter : @bridge.V = item_141319
      @bridge.call(v_filters, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value(
            "history-filter" +
            @bridge.text(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_feature_state.val, "compare_filter"),
                      v_filter,
                    ),
                  ),
                ) {
                @bridge.value(" active")
              } else {
                @bridge.value("")
              },
            ) +
            "",
          ),
          @bridge.add(
            @bridge.call(
              @bridge.get(v_filter, @bridge.text(@bridge.value(0))),
              "toUpperCase",
              [],
            ),
            @bridge.call(v_filter, "slice", [@bridge.value(1)]),
          ),
          @bridge.value("history-filter"),
          @bridge.list([v_filter]),
          @bridge.object([
            (
              "pressed",
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_feature_state.val, "compare_filter"),
                  v_filter,
                ),
              ),
            ),
          ]),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_content, "append", [v_filters]) |> ignore
    let v_changes : @bridge.V = @bridge.invoke(v_history_changes.val, [
      @bridge.call(v_versions, "find", [
        @bridge.value((v_version : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_version, "id"), v_left_id))
        }),
      ]),
      @bridge.call(v_versions, "find", [
        @bridge.value((v_version : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_version, "id"), v_right_id))
        }),
      ]),
      @bridge.get(v_feature_state.val, "compare_filter"),
    ])
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_changes, "length"))),
      ) {
      @bridge.call(v_content, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("document-tool-empty"),
          @bridge.value("No changes match this comparison."),
        ]),
      ])
      |> ignore
    } else {
      let v_list : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("history-change-list"),
      ])
      for item_142047 in @bridge.entries(v_changes) {
        let v_change : @bridge.V = item_142047
        let v_row : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("article"),
          @bridge.value("history-change-row"),
        ])
        @bridge.call(v_row, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value("history-change-kind"),
            @bridge.get(v_change, "category"),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.alternative(
              @bridge.alternative(
                @bridge.get(@bridge.get(v_change, "after"), "reference"),
                () => @bridge.get(@bridge.get(v_change, "before"), "reference"),
              ),
              () => {
                @bridge.value(
                  "Item " +
                  @bridge.text(
                    @bridge.add(
                      @bridge.get(v_change, "index"),
                      @bridge.value(1),
                    ),
                  ) +
                  "",
                )
              },
            ),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("del"),
            @bridge.value(""),
            @bridge.invoke(v_bounded_text.val, [
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_change, "before"), "text"),
                  () => @bridge.get(@bridge.get(v_change, "before"), "formula"),
                ),
                () => @bridge.value("Empty"),
              ),
              @bridge.value(180),
            ]),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("ins"),
            @bridge.value(""),
            @bridge.invoke(v_bounded_text.val, [
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_change, "after"), "text"),
                  () => @bridge.get(@bridge.get(v_change, "after"), "formula"),
                ),
                () => @bridge.value("Empty"),
              ),
              @bridge.value(180),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_list, "append", [v_row]) |> ignore
      }
      @bridge.call(v_content, "append", [v_list]) |> ignore
    }
    return v_content
  })
}

///|
fn wire_render_packs_tab(
  bindings : @bridge.V,
  v_render_packs_tab : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_enabled_pack_ids : Ref[@bridge.V],
  v_check_packs : Ref[@bridge.V],
  v_utility_button : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
) -> Unit {
  v_render_packs_tab.val = @bridge.value(() => {
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content"),
    ])
    let v_enabled : @bridge.V = @bridge.invoke(v_enabled_pack_ids.val, [])
    let v_list : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("check-pack-list"),
    ])
    for item_142793 in @bridge.entries(v_check_packs.val) {
      let v_pack : @bridge.V = item_142793
      let v_card : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("article"),
        @bridge.value(
          "check-pack-card" +
          @bridge.text(
            if @bridge.truth(
                @bridge.call(v_enabled, "has", [@bridge.get(v_pack, "id")]),
              ) {
              @bridge.value(" enabled")
            } else {
              @bridge.value("")
            },
          ) +
          "",
        ),
      ])
      let v_details : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("details"),
        @bridge.value("check-pack-details"),
      ])
      let v_title : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("summary"),
      ])
      @bridge.call(v_title, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("strong"),
          @bridge.value(""),
          @bridge.get(v_pack, "title"),
        ]),
      ])
      |> ignore
      @bridge.call(v_details, "append", [
        v_title,
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value(""),
          @bridge.get(v_pack, "description"),
        ]),
      ])
      |> ignore
      let v_facts : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("dl"),
      ])
      @bridge.call(v_facts, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("dt"),
          @bridge.value(""),
          @bridge.value("Reads"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("dd"),
          @bridge.value(""),
          @bridge.get(v_pack, "reads"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("dt"),
          @bridge.value(""),
          @bridge.value("Warns"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("dd"),
          @bridge.value(""),
          @bridge.get(v_pack, "warns"),
        ]),
      ])
      |> ignore
      @bridge.call(v_details, "append", [v_facts]) |> ignore
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("check-pack-actions"),
      ])
      let v_toggle : @bridge.V = @bridge.invoke(v_utility_button.val, [
        if @bridge.truth(
            @bridge.call(v_enabled, "has", [@bridge.get(v_pack, "id")]),
          ) {
          @bridge.value("plug")
        } else {
          @bridge.value("unplug")
        },
        if @bridge.truth(
            @bridge.call(v_enabled, "has", [@bridge.get(v_pack, "id")]),
          ) {
          @bridge.value("Disable")
        } else {
          @bridge.value("Enable")
        },
        @bridge.value("toggle-pack"),
        @bridge.list([@bridge.get(v_pack, "id")]),
      ])
      @bridge.call(v_toggle, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.call(v_enabled, "has", [@bridge.get(v_pack, "id")]),
        ]),
      ])
      |> ignore
      let v_run : @bridge.V = @bridge.invoke(v_utility_button.val, [
        @bridge.value("play"),
        @bridge.value("Run now"),
        @bridge.value("run-pack"),
        @bridge.list([@bridge.get(v_pack, "id")]),
      ])
      @bridge.put(
        v_run,
        "disabled",
        @bridge.value(
          !@bridge.truth(@bridge.get(v_server_state.val, "selected_document")),
        ),
      )
      |> ignore
      @bridge.call(v_actions, "append", [v_toggle, v_run]) |> ignore
      @bridge.call(v_card, "append", [v_details, v_actions]) |> ignore
      @bridge.call(v_list, "append", [v_card]) |> ignore
    }
    @bridge.call(v_content, "append", [v_list]) |> ignore
    return v_content
  })
}

///|
fn wire_render_inbox_tab(
  bindings : @bridge.V,
  v_render_inbox_tab : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_utility_button : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_render_inbox_tab.val = @bridge.value((v_state : @bridge.V) => {
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content"),
    ])
    let v_path : @bridge.V = if @bridge.truth(
        @bridge.and_then(@bridge.get(v_state, "workspace_path"), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_state, "workspace_path"),
              @bridge.value("not connected"),
            ),
          )
        }),
      ) {
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.call(@bridge.get(v_state, "workspace_path"), "replace", [
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value("\\/$"),
              @bridge.value(""),
            ]),
            @bridge.value(""),
          ]),
        ) +
        "/inbox",
      )
    } else {
      @bridge.value("Select a MoonBook to see its Inbox")
    }
    let v_path_box : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("inbox-path"),
    ])
    @bridge.call(v_path_box, "append", [
      @bridge.invoke(v_element.val, [
        if @bridge.truth(@bridge.get(v_state, "workspace_id")) {
          @bridge.value("code")
        } else {
          @bridge.value("p")
        },
        @bridge.value(""),
        v_path,
      ]),
    ])
    |> ignore
    let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("inbox-actions"),
    ])
    @bridge.call(v_actions, "append", [
      @bridge.invoke(v_utility_button.val, [
        @bridge.value("folder"),
        @bridge.value("Open Inbox in Finder"),
        @bridge.value("reveal-inbox"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("secondary-button"),
        @bridge.value("Import files…"),
        @bridge.value("import-files"),
        @bridge.list([]),
        @bridge.object([
          (
            "disabled",
            @bridge.value(!@bridge.truth(@bridge.get(v_state, "workspace_id"))),
          ),
        ]),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("secondary-button"),
        @bridge.value("Import a folder…"),
        @bridge.value("import-folder"),
        @bridge.list([]),
        @bridge.object([
          (
            "disabled",
            @bridge.value(!@bridge.truth(@bridge.get(v_state, "workspace_id"))),
          ),
        ]),
      ]),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_actions, "firstChild"),
      "disabled",
      @bridge.value(!@bridge.truth(@bridge.get(v_state, "workspace_id"))),
    )
    |> ignore
    let v_note : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("details"),
      @bridge.value("inbox-behavior"),
    ])
    @bridge.call(v_note, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("summary"),
        @bridge.value(""),
        @bridge.value("What happens after you add work"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value(""),
        @bridge.value(
          "MoonDesk indexes it with the book, makes it available to Find & Add, and keeps checks in the background. Only actionable warnings interrupt you.",
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_content, "append", [v_path_box, v_actions, v_note]) |> ignore
    return v_content
  })
}

///|
fn wire_render_preferences_tab(
  bindings : @bridge.V,
  v_render_preferences_tab : Ref[@bridge.V],
  v_load_agent_preferences : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_utility_button : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_preference_drafts : Ref[@bridge.V],
  v_save_agent_preference : Ref[@bridge.V],
  v_open_versions : Ref[@bridge.V],
) -> Unit {
  v_render_preferences_tab.val = @bridge.value(() => {
    let v_label : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.invoke(v_load_agent_preferences.val, []) |> ignore
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content"),
    ])
    let v_intro : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-intro secondary-tools"),
    ])
    @bridge.call(v_intro, "append", [
      @bridge.invoke(v_utility_button.val, [
        @bridge.value("refresh"),
        @bridge.value("Refresh"),
        @bridge.value("preferences-reload"),
      ]),
    ])
    |> ignore
    let v_form : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("form"),
      @bridge.value("agent-preference-form"),
    ])
    let v_draft : @bridge.V = @bridge.get(
      v_feature_state.val,
      "preference_draft",
    )
    let v_kind : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("select"),
    ])
    for
      item_145433 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("preference"),
            @bridge.value("Preference"),
          ]),
          @bridge.list([@bridge.value("glossary"), @bridge.value("Glossary")]),
          @bridge.list([@bridge.value("name"), @bridge.value("Name & spelling")]),
          @bridge.list([
            @bridge.value("convention"),
            @bridge.value("Document convention"),
          ]),
        ]),
      ) {
      let group_145444 : @bridge.V = item_145433
      let v_value : @bridge.V = @bridge.get(group_145444, "0")
      let v_label : @bridge.V = @bridge.get(group_145444, "1")
      let v_option : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("option"),
        @bridge.value(""),
        v_label,
      ])
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.call(v_kind, "append", [v_option]) |> ignore
    }
    @bridge.call(v_kind, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Preference type"),
    ])
    |> ignore
    @bridge.put(
      v_kind,
      "value",
      @bridge.alternative(@bridge.get(v_draft, "kind"), () => {
        @bridge.value("preference")
      }),
    )
    |> ignore
    v_label.val = @bridge.invoke(v_element.val, [@bridge.value("input")])
    @bridge.put(v_label.val, "required", @bridge.value(true)) |> ignore
    @bridge.put(
      v_label.val,
      "value",
      @bridge.alternative(@bridge.get(v_draft, "label"), () => @bridge.value("")),
    )
    |> ignore
    let v_detail : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("textarea"),
    ])
    @bridge.put(
      v_detail,
      "placeholder",
      @bridge.value("What MoonDesk should use or remember"),
    )
    |> ignore
    @bridge.put(v_detail, "required", @bridge.value(true)) |> ignore
    @bridge.put(
      v_detail,
      "value",
      @bridge.alternative(@bridge.get(v_draft, "detail"), () => {
        @bridge.value("")
      }),
    )
    |> ignore
    let v_scope : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("select"),
    ])
    @bridge.call(v_scope, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Apply to"),
    ])
    |> ignore
    for
      item_146123 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("workspace"),
            @bridge.value("This workspace"),
          ]),
          @bridge.list([
            @bridge.value("global"),
            @bridge.value("All workspaces"),
          ]),
        ]),
      ) {
      let group_146134 : @bridge.V = item_146123
      let v_value : @bridge.V = @bridge.get(group_146134, "0")
      let v_copy : @bridge.V = @bridge.get(group_146134, "1")
      let v_option : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("option"),
        @bridge.value(""),
        v_copy,
      ])
      @bridge.put(v_option, "value", v_value) |> ignore
      @bridge.call(v_scope, "append", [v_option]) |> ignore
    }
    @bridge.put(
      v_scope,
      "value",
      @bridge.alternative(@bridge.get(v_draft, "scope"), () => {
        @bridge.value("workspace")
      }),
    )
    |> ignore
    @bridge.put(
      v_scope,
      "disabled",
      @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
        @bridge.get(v_draft, "source"),
      ]),
    )
    |> ignore
    let v_save : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("primary-button"),
      if @bridge.truth(@bridge.get(v_draft, "id")) {
        @bridge.value("Save changes")
      } else {
        @bridge.value("Save preference")
      },
    ])
    @bridge.put(v_save, "type", @bridge.value("submit")) |> ignore
    let v_field : @bridge.V = @bridge.value((
      v_text : @bridge.V,
      v_input : @bridge.V,
      arg_2 : @bridge.V,
    ) => {
      let v_class_name : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value("")
      })
      let v_wrapper : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("label"),
        v_class_name,
      ])
      @bridge.call(v_wrapper, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          v_text,
        ]),
        v_input,
      ])
      |> ignore
      return v_wrapper
    })
    let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("agent-preference-form-actions"),
    ])
    @bridge.call(v_actions, "append", [v_save]) |> ignore
    let v_cancel : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("secondary-button"),
      @bridge.value("Cancel"),
      @bridge.value("preference-cancel"),
    ])
    @bridge.put(v_cancel, "hidden", @bridge.value(!@bridge.truth(v_draft)))
    |> ignore
    @bridge.call(v_actions, "prepend", [v_cancel]) |> ignore
    @bridge.call(v_form, "append", [
      @bridge.invoke(v_field, [@bridge.value("Preference type"), v_kind]),
      @bridge.invoke(v_field, [
        @bridge.value("Short label or term"),
        v_label.val,
      ]),
      @bridge.invoke(v_field, [
        @bridge.value("Guidance"),
        v_detail,
        @bridge.value("preference-full-field"),
      ]),
      @bridge.invoke(v_field, [@bridge.value("Apply to"), v_scope]),
      v_actions,
    ])
    |> ignore
    let v_sync : @bridge.V = @bridge.value(() => {
      @bridge.put(
        v_save,
        "disabled",
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.get(v_label.val, "value"), "trim", []),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_detail, "value"), "trim", []),
              ),
            )
          },
        ),
      )
      |> ignore
      @bridge.missing
    })
    let v_workspace_id : @bridge.V = @bridge.get(
      v_server_state.val,
      "workspace_id",
    )
    let v_capture : @bridge.V = @bridge.value(() => {
      @bridge.put(
        v_feature_state.val,
        "preference_draft",
        {
          let object_147269 = @bridge.object([])
          @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
            object_147269, v_draft,
          ])
          |> ignore
          @bridge.put(object_147269, "kind", @bridge.get(v_kind, "value"))
          |> ignore
          @bridge.put(object_147269, "label", @bridge.get(v_label.val, "value"))
          |> ignore
          @bridge.put(object_147269, "detail", @bridge.get(v_detail, "value"))
          |> ignore
          @bridge.put(object_147269, "scope", @bridge.get(v_scope, "value"))
          |> ignore
          object_147269
        },
      )
      |> ignore
      @bridge.call(v_preference_drafts.val, "set", [
        v_workspace_id,
        @bridge.get(v_feature_state.val, "preference_draft"),
      ])
      |> ignore
      @bridge.put(v_cancel, "hidden", @bridge.value(false)) |> ignore
      @bridge.invoke(v_sync, []) |> ignore
      @bridge.missing
    })
    @bridge.call(v_form, "addEventListener", [@bridge.value("input"), v_capture])
    |> ignore
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("change"),
      v_capture,
    ])
    |> ignore
    @bridge.invoke(v_sync, []) |> ignore
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_label.val, "value"), "trim", []),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_detail, "value"), "trim", []),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.invoke(v_save_agent_preference.val, [
          @bridge.object([
            (
              "id",
              @bridge.alternative(@bridge.get(v_draft, "id"), () => {
                @bridge.value("")
              }),
            ),
            ("kind", @bridge.get(v_kind, "value")),
            (
              "label",
              @bridge.call(@bridge.get(v_label.val, "value"), "trim", []),
            ),
            ("detail", @bridge.call(@bridge.get(v_detail, "value"), "trim", [])),
            ("scope", @bridge.get(v_scope, "value")),
            (
              "enabled",
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_draft, "enabled"),
                  @bridge.value(false),
                ),
              ),
            ),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_content, "append", [v_intro, v_form]) |> ignore
    let v_list : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("agent-preference-list"),
    ])
    for
      item_148009 in @bridge.entries(
        @bridge.get(v_feature_state.val, "preferences"),
      ) {
      let v_item : @bridge.V = item_148009
      let v_row : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("article"),
        @bridge.value(
          "agent-preference-row" +
          @bridge.text(
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "enabled"),
                    @bridge.value(false),
                  ),
                ),
              ) {
              @bridge.value(" disabled")
            } else {
              @bridge.value("")
            },
          ) +
          "",
        ),
      ])
      let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
      ])
      @bridge.call(v_copy, "append", [
        @bridge.invoke(@bridge.get(bindings, "userContent"), [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.get(v_item, "label"),
          ]),
        ]),
        @bridge.invoke(@bridge.get(bindings, "userContent"), [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value(""),
            @bridge.get(v_item, "detail"),
          ]),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("small"),
          @bridge.value(""),
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.alternative(
                  @bridge.get(
                    @bridge.object([
                      ("preference", @bridge.value("Preference")),
                      ("glossary", @bridge.value("Glossary")),
                      ("name", @bridge.value("Name & spelling")),
                      ("convention", @bridge.value("Document convention")),
                    ]),
                    @bridge.text(@bridge.get(v_item, "kind")),
                  ),
                  () => @bridge.get(v_item, "kind"),
                ),
              ]),
            ) +
            " · " +
            @bridge.text(
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "scope"),
                        @bridge.value("global"),
                      ),
                    ),
                  ) {
                  @bridge.value("All workspaces")
                } else {
                  @bridge.value("This workspace")
                },
              ]),
            ) +
            "",
          ),
        ]),
      ])
      |> ignore
      if @bridge.truth(@bridge.get(@bridge.get(v_item, "source"), "version_id")) {
        let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
        v_source.val = @bridge.invoke(@bridge.get(bindings, "userContent"), [
          @bridge.invoke(v_element.val, [
            @bridge.value("button"),
            @bridge.value("secondary-button"),
            @bridge.get(@bridge.get(v_item, "source"), "path"),
          ]),
        ])
        @bridge.put(
          v_source.val,
          "onclick",
          @bridge.value(() => {
            @bridge.invoke(v_open_versions.val, [
              @bridge.object([
                ("path", @bridge.get(@bridge.get(v_item, "source"), "path")),
                (
                  "version",
                  @bridge.get(@bridge.get(v_item, "source"), "version_id"),
                ),
              ]),
            ])
          }),
        )
        |> ignore
        @bridge.call(v_copy, "append", [v_source.val]) |> ignore
      }
      if @bridge.truth(
          @bridge.method_if(
            @bridge.get(v_feature_state.val, "used_rule_ids"),
            "includes",
            [@bridge.get(v_item, "id")],
          ),
        ) {
        @bridge.call(v_copy, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.value("Included in this request"),
          ]),
        ])
        |> ignore
      }
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("agent-preference-actions"),
      ])
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_utility_button.val, [
          @bridge.value("edit"),
          @bridge.value("Edit"),
          @bridge.value("preference-edit"),
          @bridge.list([@bridge.get(v_item, "id")]),
        ]),
        @bridge.invoke(v_utility_button.val, [
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "enabled"),
                  @bridge.value(false),
                ),
              ),
            ) {
            @bridge.value("play")
          } else {
            @bridge.value("paused")
          },
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "enabled"),
                  @bridge.value(false),
                ),
              ),
            ) {
            @bridge.value("Enable")
          } else {
            @bridge.value("Disable")
          },
          @bridge.value("preference-toggle"),
          @bridge.list([@bridge.get(v_item, "id")]),
        ]),
        @bridge.invoke(v_utility_button.val, [
          @bridge.value("trash"),
          @bridge.value("Forget"),
          @bridge.value("preference-forget"),
          @bridge.list([@bridge.get(v_item, "id")]),
        ]),
      ])
      |> ignore
      @bridge.call(v_row, "append", [v_copy, v_actions]) |> ignore
      @bridge.call(v_list, "append", [v_row]) |> ignore
    }
    @bridge.call(v_content, "append", [
      v_list,
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.get(v_feature_state.val, "preferences_status"),
      ]),
    ])
    |> ignore
    return v_content
  })
}

///|
fn wire_render_learning_tab(
  bindings : @bridge.V,
  v_render_learning_tab : Ref[@bridge.V],
  v_load_captured_learning_proposals : Ref[@bridge.V],
  v_load_learning_proposals : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_captured_learning_is_current : Ref[@bridge.V],
  v_learning_drafts : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_save_captured_learning_proposal : Ref[@bridge.V],
  v_save_learning_proposal : Ref[@bridge.V],
  v_learning_proposal_counts : Ref[@bridge.V],
  v_learning_book_state : Ref[@bridge.V],
) -> Unit {
  v_render_learning_tab.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_captured : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.null_value
    })
    if @bridge.truth(v_captured) {
      @bridge.invoke(v_load_captured_learning_proposals.val, [v_captured])
      |> ignore
    } else {
      @bridge.invoke(v_load_learning_proposals.val, []) |> ignore
    }
    let v_learning : @bridge.V = @bridge.alternative(v_captured, () => {
      v_feature_state.val
    })
    let v_blocked : @bridge.V = @bridge.and_then(v_captured, () => {
      @bridge.alternative(
        @bridge.alternative(@bridge.get(v_captured, "load_inflight"), () => {
          @bridge.get(v_captured, "save_inflight")
        }),
        () => @bridge.get(v_captured, "save_uncertain"),
      )
    })
    let v_learning_button : @bridge.V = @bridge.value((
      v_class_name : @bridge.V,
      v_text : @bridge.V,
      v_action : @bridge.V,
      arg_3 : @bridge.V,
    ) => {
      let v_args : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.list([]))
      @bridge.invoke(v_button.val, [
        v_class_name,
        v_text,
        if @bridge.truth(v_captured) {
          @bridge.value("captured-" + @bridge.text(v_action) + "")
        } else {
          v_action
        },
        if @bridge.truth(v_captured) {
          @bridge.list(
            @bridge.spread([
              @bridge.list([
                @bridge.get(@bridge.get(v_captured, "binding"), "binding_key"),
              ]),
              @bridge.call(@bridge.environment(bindings, "Array"), "from", [
                v_args,
              ]),
            ]),
          )
        } else {
          v_args
        },
        @bridge.object([
          (
            "disabled",
            @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
              @bridge.and_then(v_captured, () => {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_action, @bridge.value("learning-reload")),
                    ),
                  ) {
                  @bridge.alternative(
                    @bridge.get(v_captured, "load_inflight"),
                    () => @bridge.get(v_captured, "save_inflight"),
                  )
                } else if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_action, @bridge.value("learning-cancel")),
                    ),
                  ) {
                  @bridge.get(v_captured, "save_inflight")
                } else {
                  v_blocked
                }
              }),
            ]),
          ),
        ]),
      ])
    })
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content learning-review"),
    ])
    let v_intro : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-intro with-action"),
    ])
    let v_reload : @bridge.V = @bridge.invoke(v_learning_button, [
      @bridge.value("moon-icon-button"),
      @bridge.value("Reload"),
      @bridge.value("learning-reload"),
    ])
    @bridge.call(v_reload, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Reload"),
    ])
    |> ignore
    @bridge.put(v_reload, "title", @bridge.value("Reload")) |> ignore
    @bridge.put(
      v_reload,
      "innerHTML",
      @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
        @bridge.value("refresh"),
      ]),
    )
    |> ignore
    @bridge.put(
      v_intro,
      "className",
      @bridge.value("document-tool-intro with-action secondary-tools"),
    )
    |> ignore
    let v_help : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("details"),
      @bridge.value("secondary-help"),
    ])
    let v_help_toggle : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("summary"),
      @bridge.value("moon-icon-button"),
    ])
    @bridge.call(v_help_toggle, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("About learning"),
    ])
    |> ignore
    @bridge.put(v_help_toggle, "title", @bridge.value("About learning"))
    |> ignore
    @bridge.put(
      v_help_toggle,
      "innerHTML",
      @bridge.invoke(@bridge.get(bindings, "iconMarkup"), [
        @bridge.value("info"),
      ]),
    )
    |> ignore
    @bridge.call(v_help, "append", [
      v_help_toggle,
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value(""),
        @bridge.value(
          "Teach this book deliberately. Nothing becomes future guidance until you accept it.",
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_intro, "append", [v_help, v_reload]) |> ignore
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_learning, "learning_draft"))),
      ) {
      @bridge.call(v_intro, "append", [
        @bridge.invoke(v_learning_button, [
          @bridge.value("secondary-button"),
          @bridge.value("Add learning"),
          @bridge.value("learning-new"),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_content, "append", [v_intro]) |> ignore
    let v_draft : @bridge.V = @bridge.get(v_learning, "learning_draft")
    if @bridge.truth(v_draft) {
      let v_form : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("form"),
        @bridge.value("learning-proposal-form"),
      ])
      if @bridge.truth(v_captured) {
        let v_warning : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("status-line"),
          @bridge.value(
            "This unsaved draft stays here when you close this panel. A full-page reload, Refresh exact work, starting a follow-up, or leaving this captured work discards unsaved drafts. Save for review to keep it.",
          ),
        ])
        @bridge.call(v_warning, "setAttribute", [
          @bridge.value("role"),
          @bridge.value("note"),
        ])
        |> ignore
        @bridge.call(v_form, "append", [v_warning]) |> ignore
      }
      let v_kind : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("select"),
      ])
      for
        item_151614 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("knowledge"),
              @bridge.value("Knowledge"),
            ]),
            @bridge.list([
              @bridge.value("preference"),
              @bridge.value("Preference"),
            ]),
            @bridge.list([
              @bridge.value("procedure"),
              @bridge.value("Way of working"),
            ]),
            @bridge.list([
              @bridge.value("capability"),
              @bridge.value("Capability idea"),
            ]),
          ]),
        ) {
        let group_151625 : @bridge.V = item_151614
        let v_value : @bridge.V = @bridge.get(group_151625, "0")
        let v_label : @bridge.V = @bridge.get(group_151625, "1")
        let v_option : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("option"),
          @bridge.value(""),
          v_label,
        ])
        @bridge.put(v_option, "value", v_value) |> ignore
        @bridge.call(v_kind, "append", [v_option]) |> ignore
      }
      @bridge.call(v_kind, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Learning type"),
      ])
      |> ignore
      @bridge.put(
        v_kind,
        "value",
        @bridge.alternative(@bridge.get(v_draft, "kind"), () => {
          @bridge.value("knowledge")
        }),
      )
      |> ignore
      let v_detail : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      @bridge.put(
        v_detail,
        "placeholder",
        @bridge.value("What should this book know or do next time?"),
      )
      |> ignore
      @bridge.put(v_detail, "required", @bridge.value(true)) |> ignore
      @bridge.put(
        v_detail,
        "value",
        @bridge.alternative(@bridge.get(v_draft, "detail"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      if @bridge.truth(v_captured) {
        @bridge.put(
          v_kind,
          "disabled",
          @bridge.invoke(@bridge.environment(bindings, "Boolean"), [v_blocked]),
        )
        |> ignore
        @bridge.put(
          v_detail,
          "disabled",
          @bridge.invoke(@bridge.environment(bindings, "Boolean"), [v_blocked]),
        )
        |> ignore
        @bridge.put(v_detail, "maxLength", @bridge.value(4000)) |> ignore
        @bridge.call(v_kind, "addEventListener", [
          @bridge.value("change"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.invoke(v_captured_learning_is_current.val, [
                        v_captured,
                      ]),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_captured, "learning_draft"),
                            v_draft,
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_captured, "save_inflight")),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_captured, "save_uncertain")),
                    )
                  },
                ),
              ) {
              @bridge.put(v_draft, "kind", @bridge.get(v_kind, "value"))
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_detail, "addEventListener", [
          @bridge.value("input"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.invoke(v_captured_learning_is_current.val, [
                        v_captured,
                      ]),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_captured, "learning_draft"),
                            v_draft,
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_captured, "save_inflight")),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_captured, "save_uncertain")),
                    )
                  },
                ),
              ) {
              @bridge.put(v_draft, "detail", @bridge.get(v_detail, "value"))
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
      }
      if @bridge.truth(@bridge.get(v_draft, "source")) {
        let v_source : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("details"),
          @bridge.value("learning-source"),
        ])
        @bridge.call(v_source, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("summary"),
            @bridge.value(""),
            @bridge.value("Answer that prompted this"),
          ]),
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.get(v_draft, "source"),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_form, "append", [v_source]) |> ignore
      }
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("learning-proposal-actions"),
      ])
      let v_submit : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("primary-button"),
        @bridge.value("Save for review"),
      ])
      @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
      let v_sync : @bridge.V = @bridge.value(() => {
        @bridge.put(
          v_submit,
          "disabled",
          @bridge.alternative(
            @bridge.invoke(@bridge.environment(bindings, "Boolean"), [v_blocked]),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_detail, "value"), "trim", []),
                ),
              )
            },
          ),
        )
        |> ignore
        @bridge.missing
      })
      @bridge.call(v_form, "addEventListener", [
        @bridge.value("input"),
        @bridge.value(() => {
          if @bridge.truth(@bridge.value(!@bridge.truth(v_captured))) {
            @bridge.put(v_draft, "detail", @bridge.get(v_detail, "value"))
            |> ignore
            @bridge.call(v_learning_drafts.val, "set", [
              @bridge.get(v_server_state.val, "workspace_id"),
              v_draft,
            ])
            |> ignore
          }
          @bridge.invoke(v_sync, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      if @bridge.truth(@bridge.value(!@bridge.truth(v_captured))) {
        @bridge.call(v_kind, "addEventListener", [
          @bridge.value("change"),
          @bridge.value(() => {
            @bridge.put(v_draft, "kind", @bridge.get(v_kind, "value")) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
      }
      @bridge.invoke(v_sync, []) |> ignore
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_learning_button, [
          @bridge.value("secondary-button"),
          @bridge.value("Cancel"),
          @bridge.value("learning-cancel"),
        ]),
        v_submit,
      ])
      |> ignore
      let v_kind_field : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("label"),
      ])
      @bridge.call(v_kind_field, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          @bridge.value("Learning type"),
        ]),
        v_kind,
      ])
      |> ignore
      let v_detail_field : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("label"),
      ])
      @bridge.call(v_detail_field, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          @bridge.value("Guidance"),
        ]),
        v_detail,
      ])
      |> ignore
      @bridge.call(v_form, "append", [v_kind_field, v_detail_field, v_actions])
      |> ignore
      @bridge.call(v_form, "addEventListener", [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_detail, "value"), "trim", []),
                ),
              ),
            ) {
            return @bridge.missing
          }
          let v_record : @bridge.V = @bridge.object([
            ("action", @bridge.value("propose")),
            (
              "kind",
              if @bridge.truth(v_captured) {
                @bridge.get(v_draft, "kind")
              } else {
                @bridge.get(v_kind, "value")
              },
            ),
            (
              "detail",
              @bridge.call(
                if @bridge.truth(v_captured) {
                  @bridge.get(v_draft, "detail")
                } else {
                  @bridge.get(v_detail, "value")
                },
                "trim",
                [],
              ),
            ),
            (
              "source",
              @bridge.alternative(@bridge.get(v_draft, "source"), () => {
                @bridge.value("")
              }),
            ),
          ])
          if @bridge.truth(v_captured) {
            @bridge.invoke(v_save_captured_learning_proposal.val, [
              v_captured, v_record, v_draft,
            ])
            |> ignore
          } else {
            @bridge.invoke(v_save_learning_proposal.val, [v_record]) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_content, "append", [v_form]) |> ignore
    }
    let v_counts : @bridge.V = @bridge.invoke(v_learning_proposal_counts.val, [
      @bridge.get(v_learning, "learning_proposals"),
    ])
    let v_summary : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("learning-review-summary"),
    ])
    @bridge.call(v_summary, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.value(
          "" + @bridge.text(@bridge.get(v_counts, "proposed")) + " to review",
        ),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.value(
          "" + @bridge.text(@bridge.get(v_counts, "accepted")) + " accepted",
        ),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(@bridge.get(v_counts, "proposed"), () => {
          @bridge.get(v_counts, "accepted")
        }),
      ) {
      @bridge.call(v_content, "append", [v_summary]) |> ignore
    }
    let v_list : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("learning-proposal-list"),
    ])
    for
      item_154709 in @bridge.entries(
        @bridge.get(v_learning, "learning_proposals"),
      ) {
      let v_item : @bridge.V = item_154709
      let v_book_state : @bridge.V = @bridge.invoke(v_learning_book_state.val, [
        v_item,
      ])
      let v_row : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("article"),
        @bridge.value(
          "learning-proposal-row " +
          @bridge.text(
            @bridge.alternative(@bridge.get(v_item, "status"), () => {
              @bridge.value("proposed")
            }),
          ) +
          "",
        ),
      ])
      let v_heading : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("learning-proposal-heading"),
      ])
      @bridge.call(v_heading, "append", [
        @bridge.invoke(@bridge.get(bindings, "userContent"), [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.get(v_item, "detail"),
          ]),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value("learning-proposal-state"),
          @bridge.get(v_book_state, "label"),
        ]),
      ])
      |> ignore
      @bridge.call(v_row, "append", [
        v_heading,
        @bridge.invoke(v_element.val, [
          @bridge.value("small"),
          @bridge.value(""),
          @bridge.alternative(
            @bridge.get(
              @bridge.object([
                ("procedure", @bridge.value("Way of working")),
                ("knowledge", @bridge.value("Knowledge")),
                ("preference", @bridge.value("Preference")),
                ("capability", @bridge.value("Capability idea")),
              ]),
              @bridge.text(@bridge.get(v_item, "kind")),
            ),
            () => @bridge.get(v_item, "kind"),
          ),
        ]),
      ])
      |> ignore
      if @bridge.truth(@bridge.get(v_item, "source")) {
        let v_source : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("details"),
          @bridge.value("learning-source"),
        ])
        @bridge.call(v_source, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("summary"),
            @bridge.value(""),
            @bridge.value("Original answer"),
          ]),
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.get(v_item, "source"),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_row, "append", [v_source]) |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "status"),
              @bridge.value("proposed"),
            ),
          ),
        ) {
        let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("learning-proposal-actions"),
        ])
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_learning_button, [
            @bridge.value("secondary-button"),
            @bridge.value("Dismiss"),
            @bridge.value("learning-reject"),
            @bridge.list([@bridge.get(v_item, "id")]),
          ]),
          @bridge.invoke(v_learning_button, [
            @bridge.value("primary-button"),
            @bridge.value("Accept learning"),
            @bridge.value("learning-accept"),
            @bridge.list([@bridge.get(v_item, "id")]),
          ]),
        ])
        |> ignore
        @bridge.call(v_row, "append", [v_actions]) |> ignore
      } else if @bridge.truth(@bridge.get(v_book_state, "action")) {
        let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("learning-proposal-actions"),
        ])
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_learning_button, [
            @bridge.value("secondary-button"),
            @bridge.get(v_book_state, "action"),
            @bridge.value("learning-persist"),
            @bridge.list([@bridge.get(v_item, "id")]),
          ]),
        ])
        |> ignore
        @bridge.call(v_row, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("status-line"),
            @bridge.get(v_book_state, "message"),
          ]),
          v_actions,
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_item, "book_learning"), "status"),
              @bridge.value("unsupported"),
            ),
          ),
        ) {
        @bridge.call(v_row, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("status-line"),
            @bridge.get(v_book_state, "message"),
          ]),
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.get(@bridge.get(v_item, "book_learning"), "path"),
        ) {
        @bridge.call(v_row, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.get(@bridge.get(v_item, "book_learning"), "path"),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_list, "append", [v_row]) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.get(v_learning, "learning_proposals"),
                  "length",
                ),
              ),
            ),
            () => @bridge.value(!@bridge.truth(v_draft)),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_learning, "learning_status")),
            )
          },
        ),
      ) {
      @bridge.call(v_list, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("document-tool-empty"),
          @bridge.value("No learning proposals yet."),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_content, "append", [
      v_list,
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.get(v_learning, "learning_status"),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.call(@bridge.get(v_learning, "learning_proposals"), "some", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "status"),
                  @bridge.value("accepted"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_item, "book_learning"), "status"),
                    @bridge.value("persisted"),
                  ),
                )
              },
            )
          }),
        ]),
      ) {
      let v_next : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        if @bridge.truth(v_captured) {
          @bridge.value(
            "Optional next step: close Learning Review, then choose Exit inspection. Keep this same Book selected (" +
            @bridge.text(
              @bridge.get(@bridge.get(v_captured, "binding"), "workspace_id"),
            ) +
            " · " +
            @bridge.text(
              @bridge.get(@bridge.get(v_captured, "binding"), "book_root"),
            ) +
            ") and open Publish → Experienced Book package to inspect and decide whether to package its saved learning.",
          )
        } else {
          @bridge.value(
            "Optional next step: close Document tools, keep this same Book selected, and open Publish → Experienced Book package to inspect and decide whether to package its saved learning.",
          )
        },
      ])
      @bridge.call(v_next, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("note"),
      ])
      |> ignore
      @bridge.call(v_content, "append", [
        v_next,
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("status-line"),
          @bridge.value(
            "Packaging is optional. Nothing is packaged or transferred to Town automatically.",
          ),
        ]),
      ])
      |> ignore
    }
    return v_content
  })
}

///|
fn wire_render_captured_learning(
  v_render_captured_learning : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_heading : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_render_learning_tab : Ref[@bridge.V],
) -> Unit {
  v_render_captured_learning.val = @bridge.value((v_context : @bridge.V) => {
    let v_close : @bridge.V = @bridge.value(() => {
      @bridge.invoke(v_emit.val, [
        @bridge.value("captured-learning-close"),
        @bridge.get(@bridge.get(v_context, "binding"), "binding_key"),
      ])
    })
    let v_backdrop : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-toolbox-backdrop"),
    ])
    @bridge.call(v_backdrop, "addEventListener", [
      @bridge.value("click"),
      v_close,
    ])
    |> ignore
    let v_panel : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("aside"),
      @bridge.value("document-toolbox"),
    ])
    @bridge.put(
      @bridge.get(v_panel, "dataset"),
      "testid",
      @bridge.value("captured-learning-review"),
    )
    |> ignore
    @bridge.call(v_panel, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("dialog"),
    ])
    |> ignore
    @bridge.call(v_panel, "setAttribute", [
      @bridge.value("aria-modal"),
      @bridge.value("true"),
    ])
    |> ignore
    @bridge.call(v_panel, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Captured work Learning Review"),
    ])
    |> ignore
    @bridge.call(v_panel, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "stopPropagation", [])
      }),
    ])
    |> ignore
    let v_header : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("header"),
      @bridge.value("document-toolbox-header"),
    ])
    @bridge.call(v_header, "append", [
      @bridge.invoke(v_heading.val, [
        @bridge.value("Captured work"),
        @bridge.value("Learning Review"),
      ]),
      @bridge.invoke(v_button.val, [
        @bridge.value("icon-button"),
        @bridge.value("×"),
        @bridge.value("captured-learning-close"),
        @bridge.list([
          @bridge.get(@bridge.get(v_context, "binding"), "binding_key"),
        ]),
        @bridge.object([("label", @bridge.value("Close Learning Review"))]),
      ]),
    ])
    |> ignore
    @bridge.call(v_panel, "append", [
      v_header,
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.value(
          "Learning destination: " +
          @bridge.text(
            @bridge.get(@bridge.get(v_context, "binding"), "workspace_id"),
          ) +
          " · " +
          @bridge.text(
            @bridge.get(@bridge.get(v_context, "binding"), "book_root"),
          ) +
          "",
        ),
      ]),
      @bridge.invoke(v_render_learning_tab.val, [v_context]),
    ])
    |> ignore
    @bridge.call(v_backdrop, "append", [v_panel]) |> ignore
    return v_backdrop
  })
}

///|
fn wire_render_task_recipes_tab(
  bindings : @bridge.V,
  v_render_task_recipes_tab : Ref[@bridge.V],
  v_load_task_recipes : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_task_drafts : Ref[@bridge.V],
  v_persist_current_thread : Ref[@bridge.V],
  v_draft_task_id : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_recipe_drafts : Ref[@bridge.V],
  v_start_task_recipe : Ref[@bridge.V],
) -> Unit {
  v_render_task_recipes_tab.val = @bridge.value(() => {
    let v_deliverable : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.invoke(v_load_task_recipes.val, []) |> ignore
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content task-recipes"),
    ])
    let v_selected : @bridge.V = @bridge.call(
      @bridge.get(v_feature_state.val, "task_recipes"),
      "find",
      [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_item, "recipe_id"),
              @bridge.get(v_feature_state.val, "task_recipe_selected"),
            ),
          )
        }),
      ],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_selected))) {
      let v_workspace : @bridge.V = @bridge.alternative(
        @bridge.get(v_server_state.val, "workspace_id"),
        () => @bridge.value(""),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_task_drafts.val, "has", [v_workspace]),
            ),
          ),
        ) {
        @bridge.call(v_task_drafts.val, "set", [
          v_workspace,
          @bridge.object([
            (
              "kind",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_server_state.val, "workspace_mode"),
                      @bridge.value("Code"),
                    ),
                  ),
                ) {
                @bridge.value("code")
              } else {
                @bridge.value("document")
              },
            ),
            ("prompt", @bridge.value("")),
            ("title", @bridge.value("")),
          ]),
        ])
        |> ignore
      }
      let v_draft : @bridge.V = @bridge.call(v_task_drafts.val, "get", [
        v_workspace,
      ])
      @bridge.call(v_content, "append", [
        @bridge.invoke(@bridge.get(bindings, "renderTaskDraft"), [
          @bridge.object([
            ("draft", v_draft),
            ("workspace", v_workspace),
            ("el", v_element.val),
            (
              "onContinue",
              @bridge.value((v_value : @bridge.V) => {
                @bridge.invoke(v_persist_current_thread.val, []) |> ignore
                ({
                  v_draft_task_id.val = @bridge.value("")
                  v_draft_task_id.val
                })
                |> ignore
                @bridge.put(
                  v_feature_state.val,
                  "toolbox_open",
                  @bridge.value(false),
                )
                |> ignore
                @bridge.invoke(v_forward.val, [
                  @bridge.value("draft-task"),
                  @bridge.get(v_value, "prompt"),
                  @bridge.get(v_value, "kind"),
                  @bridge.get(v_value, "title"),
                ])
                |> ignore
                @bridge.call(v_task_drafts.val, "delete", [v_workspace])
                |> ignore
                @bridge.invoke(v_render.val, []) |> ignore
                @bridge.missing
              }),
            ),
            (
              "onPreset",
              @bridge.value((v_preset : @bridge.V) => {
                @bridge.call(
                  @bridge.environment(bindings, "Object"),
                  "assign",
                  [
                    v_draft,
                    @bridge.object([
                      ("kind", @bridge.value("code")),
                      ("prompt", @bridge.get(v_preset, "prompt")),
                      ("title", @bridge.get(v_preset, "title")),
                    ]),
                  ],
                )
                |> ignore
                @bridge.invoke(v_render.val, []) |> ignore
                @bridge.invoke(
                  @bridge.environment(bindings, "requestAnimationFrame"),
                  [
                    @bridge.value(() => {
                      @bridge.method_if(
                        @bridge.call(
                          @bridge.environment(bindings, "document"),
                          "querySelector",
                          [@bridge.value(".task-start-form textarea")],
                        ),
                        "focus",
                        [],
                      )
                    }),
                  ],
                )
                |> ignore
                @bridge.missing
              }),
            ),
            (
              "onKindChange",
              @bridge.value(() => {
                @bridge.invoke(v_render.val, []) |> ignore
                @bridge.method_if(
                  @bridge.call(
                    @bridge.environment(bindings, "document"),
                    "querySelector",
                    [@bridge.value(".task-start-controls select")],
                  ),
                  "focus",
                  [@bridge.object([("preventScroll", @bridge.value(true))])],
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ]),
      ])
      |> ignore
      let v_list : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("task-recipe-list task-start-recipes"),
      ])
      for
        item_159857 in @bridge.entries(
          @bridge.get(v_feature_state.val, "task_recipes"),
        ) {
        let v_recipe : @bridge.V = item_159857
        let v_card : @bridge.V = @bridge.invoke(v_button.val, [
          @bridge.value("task-start-preset"),
          @bridge.get(v_recipe, "title"),
          @bridge.value("recipe-select"),
          @bridge.list([@bridge.get(v_recipe, "recipe_id")]),
        ])
        @bridge.put(
          v_card,
          "title",
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_recipe, "deliverable"), () => {
              @bridge.get(v_recipe, "summary")
            }),
            () => @bridge.get(v_recipe, "title"),
          ),
        )
        |> ignore
        @bridge.call(v_list, "append", [v_card]) |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.get(v_feature_state.val, "task_recipes"),
                  "length",
                ),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(v_feature_state.val, "task_recipe_status"),
                ),
              )
            },
          ),
        ) {
        @bridge.call(v_list, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("document-tool-empty"),
            @bridge.value("No task recipes are available."),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_draft, "kind"), @bridge.value("code")),
          ),
        ) {
        @bridge.call(v_content, "append", [
          v_list,
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("status-line"),
            @bridge.get(v_feature_state.val, "task_recipe_status"),
          ]),
        ])
        |> ignore
      }
      return v_content
    }
    let v_intro : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-intro with-action"),
    ])
    let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    @bridge.call(v_copy, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h3"),
        @bridge.value(""),
        @bridge.get(v_selected, "title"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value(""),
        @bridge.get(v_selected, "summary"),
      ]),
    ])
    |> ignore
    @bridge.call(v_intro, "append", [
      v_copy,
      @bridge.invoke(v_button.val, [
        @bridge.value("secondary-button"),
        @bridge.value("Back"),
        @bridge.value("recipe-back"),
      ]),
    ])
    |> ignore
    let v_form : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("form"),
      @bridge.value("task-recipe-form"),
    ])
    let v_draft_key : @bridge.V = @bridge.value(
      "" +
      @bridge.text(@bridge.get(v_server_state.val, "workspace_id")) +
      ":" +
      @bridge.text(@bridge.get(v_selected, "recipe_id")) +
      "",
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_recipe_drafts.val, "has", [v_draft_key]),
          ),
        ),
      ) {
      @bridge.call(v_recipe_drafts.val, "set", [v_draft_key, @bridge.object([])])
      |> ignore
    }
    let v_values : @bridge.V = @bridge.call(v_recipe_drafts.val, "get", [
      v_draft_key,
    ])
    for
      item_160907 in @bridge.entries(
        @bridge.alternative(@bridge.get(v_selected, "fields"), () => {
          @bridge.list([])
        }),
      ) {
      let v_field : @bridge.V = item_160907
      let v_label : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("label"),
        @bridge.value("task-recipe-field"),
      ])
      let v_caption : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.get(v_field, "label"),
      ])
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_field, "required"), @bridge.value(true)),
          ),
        ) {
        @bridge.call(v_caption, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("em"),
            @bridge.value(""),
            @bridge.value("Required"),
          ]),
        ])
        |> ignore
      }
      let v_input : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_input, "name", @bridge.get(v_field, "key")) |> ignore
      @bridge.put(
        v_input,
        "placeholder",
        @bridge.alternative(@bridge.get(v_field, "placeholder"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
      @bridge.put(
        v_input,
        "required",
        @bridge.value(
          @bridge.equal(@bridge.get(v_field, "required"), @bridge.value(true)),
        ),
      )
      |> ignore
      @bridge.put(
        v_input,
        "value",
        @bridge.alternative(
          @bridge.get(v_values, @bridge.text(@bridge.get(v_field, "key"))),
          () => @bridge.value(""),
        ),
      )
      |> ignore
      @bridge.call(v_input, "addEventListener", [
        @bridge.value("input"),
        @bridge.value(() => {
          @bridge.put(
            v_values,
            @bridge.text(@bridge.get(v_field, "key")),
            @bridge.get(v_input, "value"),
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_label, "append", [v_caption, v_input]) |> ignore
      @bridge.call(v_form, "append", [v_label]) |> ignore
    }
    v_deliverable.val = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("task-recipe-deliverable"),
    ])
    @bridge.call(v_deliverable.val, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("strong"),
        @bridge.value(""),
        @bridge.value("You will get"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value(""),
        @bridge.get(v_selected, "deliverable"),
      ]),
    ])
    |> ignore
    let v_submit : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("button"),
      @bridge.value("primary-button"),
      @bridge.value("Start in chat"),
    ])
    @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
    @bridge.call(v_form, "append", [v_deliverable.val, v_submit]) |> ignore
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        let v_inputs : @bridge.V = @bridge.call(
          @bridge.environment(bindings, "Object"),
          "fromEntries",
          [
            @bridge.call(
              @bridge.construct(@bridge.environment(bindings, "FormData"), [
                v_form,
              ]),
              "entries",
              [],
            ),
          ],
        )
        @bridge.invoke(v_start_task_recipe.val, [
          @bridge.get(v_selected, "recipe_id"),
          v_inputs,
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_content, "append", [
      v_intro,
      v_form,
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.get(v_feature_state.val, "task_recipe_status"),
      ]),
    ])
    |> ignore
    return v_content
  })
}

///|
fn wire_render_living_artifacts_tab(
  bindings : @bridge.V,
  v_render_living_artifacts_tab : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_load_living_artifacts : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_create_living_artifact : Ref[@bridge.V],
) -> Unit {
  v_render_living_artifacts_tab.val = @bridge.value(() => {
    let v_content : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-content living-artifacts"),
    ])
    @bridge.invoke(v_load_living_artifacts.val, []) |> ignore
    let v_intro : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-tool-intro with-action"),
    ])
    let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
    ])
    @bridge.call(v_copy, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h3"),
        @bridge.value(""),
        @bridge.value("Living artifacts"),
      ]),
      @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value(""),
        @bridge.value(
          "Create a book-scoped checklist, tracker, or evidence table that stays editable beside chat.",
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_intro, "append", [
      v_copy,
      @bridge.invoke(v_button.val, [
        @bridge.value("primary-button"),
        @bridge.value("Create artifact"),
        @bridge.value("living-artifact-new"),
      ]),
    ])
    |> ignore
    @bridge.call(v_content, "append", [v_intro]) |> ignore
    if @bridge.truth(@bridge.get(v_feature_state.val, "living_artifact_draft")) {
      let v_form : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("form"),
        @bridge.value("living-artifact-form"),
      ])
      let v_kind : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("select"),
      ])
      for
        item_162740 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("checklist"),
              @bridge.value("Checklist"),
            ]),
            @bridge.list([@bridge.value("tracker"), @bridge.value("Tracker")]),
            @bridge.list([
              @bridge.value("evidence-table"),
              @bridge.value("Evidence table"),
            ]),
          ]),
        ) {
        let group_162751 : @bridge.V = item_162740
        let v_value : @bridge.V = @bridge.get(group_162751, "0")
        let v_label : @bridge.V = @bridge.get(group_162751, "1")
        let v_option : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("option"),
          @bridge.value(""),
          v_label,
        ])
        @bridge.put(v_option, "value", v_value) |> ignore
        @bridge.call(v_kind, "append", [v_option]) |> ignore
      }
      let v_title : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("input"),
      ])
      @bridge.put(v_title, "required", @bridge.value(true)) |> ignore
      @bridge.put(v_title, "maxLength", @bridge.value(160)) |> ignore
      @bridge.put(v_title, "placeholder", @bridge.value("Artifact name"))
      |> ignore
      let v_purpose : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      @bridge.put(v_purpose, "maxLength", @bridge.value(2000)) |> ignore
      @bridge.put(
        v_purpose,
        "placeholder",
        @bridge.value("What should this artifact help you maintain?"),
      )
      |> ignore
      let v_items : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      @bridge.put(
        v_items,
        "placeholder",
        @bridge.value("Optional starting items, one per line"),
      )
      |> ignore
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("living-artifact-actions"),
      ])
      let v_submit : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("primary-button"),
        @bridge.value("Create and open"),
      ])
      @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("secondary-button"),
          @bridge.value("Cancel"),
          @bridge.value("living-artifact-cancel"),
        ]),
        v_submit,
      ])
      |> ignore
      @bridge.call(v_form, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Type"),
        ]),
        v_kind,
        @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Name"),
        ]),
        v_title,
        @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Purpose"),
        ]),
        v_purpose,
        @bridge.invoke(v_element.val, [
          @bridge.value("label"),
          @bridge.value(""),
          @bridge.value("Starting items"),
        ]),
        v_items,
        v_actions,
      ])
      |> ignore
      @bridge.call(v_form, "addEventListener", [
        @bridge.value("submit"),
        @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_create_living_artifact.val, [
            @bridge.object([
              ("kind", @bridge.get(v_kind, "value")),
              ("title", @bridge.call(@bridge.get(v_title, "value"), "trim", [])),
              (
                "purpose",
                @bridge.call(@bridge.get(v_purpose, "value"), "trim", []),
              ),
              (
                "items",
                @bridge.call(
                  @bridge.call(
                    @bridge.call(@bridge.get(v_items, "value"), "split", [
                      @bridge.construct(
                        @bridge.environment(bindings, "RegExp"),
                        [@bridge.value("\\r?\\n"), @bridge.value("")],
                      ),
                    ]),
                    "map",
                    [
                      @bridge.value((v_value : @bridge.V) => {
                        @bridge.call(v_value, "trim", [])
                      }),
                    ],
                  ),
                  "filter",
                  [@bridge.environment(bindings, "Boolean")],
                ),
              ),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.call(v_content, "append", [v_form]) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.get(v_feature_state.val, "living_artifacts"),
                "length",
              ),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(v_feature_state.val, "living_artifact_status"),
              ),
            )
          },
        ),
      ) {
      @bridge.call(v_content, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("document-tool-empty"),
          @bridge.value(
            "Create an artifact to keep a small working surface with this MoonBook.",
          ),
        ]),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.get(
          @bridge.get(v_feature_state.val, "living_artifacts"),
          "length",
        ),
      ) {
      let v_list : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("living-artifact-list"),
      ])
      for
        item_164521 in @bridge.entries(
          @bridge.get(v_feature_state.val, "living_artifacts"),
        ) {
        let v_artifact : @bridge.V = item_164521
        let v_card : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("article"),
          @bridge.value("living-artifact-card"),
        ])
        let v_heading : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("living-artifact-heading"),
        ])
        @bridge.call(v_heading, "append", [
          if @bridge.truth(@bridge.get(v_artifact, "title")) {
            @bridge.invoke(@bridge.get(bindings, "userContent"), [
              @bridge.invoke(v_element.val, [
                @bridge.value("strong"),
                @bridge.value(""),
                @bridge.get(v_artifact, "title"),
              ]),
            ])
          } else {
            @bridge.invoke(v_element.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              @bridge.value("Living artifact"),
            ])
          },
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value("living-artifact-kind"),
            @bridge.alternative(
              @bridge.get(
                @bridge.object([
                  ("checklist", @bridge.value("Checklist")),
                  ("tracker", @bridge.value("Tracker")),
                  ("evidence-table", @bridge.value("Evidence table")),
                ]),
                @bridge.text(@bridge.get(v_artifact, "kind")),
              ),
              () => @bridge.value("Living artifact"),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_card, "append", [
          v_heading,
          if @bridge.truth(@bridge.get(v_artifact, "purpose")) {
            @bridge.invoke(@bridge.get(bindings, "userContent"), [
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value(""),
                @bridge.get(v_artifact, "purpose"),
              ]),
            ])
          } else {
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.value("An editable artifact for this book."),
            ])
          },
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.call(
                      @bridge.environment(bindings, "Array"),
                      "isArray",
                      [@bridge.get(v_artifact, "items")],
                    ),
                  ) {
                  @bridge.get(@bridge.get(v_artifact, "items"), "length")
                } else {
                  @bridge.value(0)
                },
              ) +
              " items · revision " +
              @bridge.text(
                @bridge.alternative(
                  @bridge.invoke(@bridge.environment(bindings, "Number"), [
                    @bridge.get(v_artifact, "revision"),
                  ]),
                  () => @bridge.value(1),
                ),
              ) +
              "",
            ),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            @bridge.value("Open beside chat"),
            @bridge.value("living-artifact-open"),
            @bridge.list([
              @bridge.alternative(@bridge.get(v_artifact, "path"), () => {
                @bridge.value("")
              }),
            ]),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            @bridge.value("Reuse as template"),
            @bridge.value("living-artifact-duplicate"),
            @bridge.list([@bridge.get(v_artifact, "id")]),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            @bridge.value("Export standalone copy"),
            @bridge.value("living-artifact-export"),
            @bridge.list([@bridge.get(v_artifact, "id")]),
          ]),
        ])
        |> ignore
        @bridge.call(v_list, "append", [v_card]) |> ignore
      }
      @bridge.call(v_content, "append", [v_list]) |> ignore
    }
    if @bridge.truth(@bridge.get(v_feature_state.val, "living_artifact_status")) {
      @bridge.call(v_content, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("status-line"),
          @bridge.get(v_feature_state.val, "living_artifact_status"),
        ]),
      ])
      |> ignore
    }
    return v_content
  })
}

///|
fn wire_render_toolbox(
  bindings : @bridge.V,
  v_render_toolbox : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_version_target : Ref[@bridge.V],
  v_utility_button : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_render_review_tab : Ref[@bridge.V],
  v_render_results_tab : Ref[@bridge.V],
  v_render_task_schedules_tab : Ref[@bridge.V],
  v_render_room_tab : Ref[@bridge.V],
  v_render_book_calendar_tab : Ref[@bridge.V],
  v_render_task_recipes_tab : Ref[@bridge.V],
  v_render_living_artifacts_tab : Ref[@bridge.V],
  v_render_threads_tab : Ref[@bridge.V],
  v_render_sources_tab : Ref[@bridge.V],
  v_render_versions : Ref[@bridge.V],
  v_render_history_tab : Ref[@bridge.V],
  v_render_packs_tab : Ref[@bridge.V],
  v_render_learning_tab : Ref[@bridge.V],
  v_render_preferences_tab : Ref[@bridge.V],
  v_render_inbox_tab : Ref[@bridge.V],
  v_render_local_tool : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
) -> Unit {
  v_render_toolbox.val = @bridge.value((v_state : @bridge.V) => {
    let v_starting : @bridge.V = @bridge.value(
      @bridge.equal(
        @bridge.get(v_feature_state.val, "toolbox_tab"),
        @bridge.value("tasks"),
      ),
    )
    let v_items : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "workPanelItems"),
      [@bridge.get(v_feature_state.val, "toolbox_tab")],
    )
    let v_title : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.call(v_items, "find", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_166040 : @bridge.V = arg_0
            let v_id : @bridge.V = @bridge.get(group_166040, "0")
            @bridge.value(
              @bridge.equal(
                v_id,
                @bridge.get(v_feature_state.val, "toolbox_tab"),
              ),
            )
          }),
        ]),
        @bridge.text(@bridge.value(1)),
      ),
      () => @bridge.value("Review"),
    )
    let v_backdrop : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      if @bridge.truth(v_starting) {
        @bridge.value("document-toolbox-backdrop task-start-backdrop")
      } else {
        @bridge.value("work-detail-host")
      },
    ])
    if @bridge.truth(v_starting) {
      @bridge.call(v_backdrop, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.invoke(v_emit.val, [@bridge.value("close-toolbox")])
        }),
      ])
      |> ignore
    }
    let v_panel : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("aside"),
      if @bridge.truth(v_starting) {
        @bridge.value("document-toolbox task-start-panel")
      } else {
        @bridge.value("document-toolbox work-detail-drawer")
      },
    ])
    @bridge.put(
      @bridge.get(v_panel, "dataset"),
      "testid",
      @bridge.value("document-toolbox"),
    )
    |> ignore
    @bridge.call(v_panel, "setAttribute", [
      @bridge.value("role"),
      if @bridge.truth(v_starting) {
        @bridge.value("dialog")
      } else {
        @bridge.value("complementary")
      },
    ])
    |> ignore
    if @bridge.truth(v_starting) {
      @bridge.call(v_panel, "setAttribute", [
        @bridge.value("aria-modal"),
        @bridge.value("true"),
      ])
      |> ignore
    }
    @bridge.call(v_panel, "setAttribute", [@bridge.value("aria-label"), v_title])
    |> ignore
    @bridge.call(v_panel, "addEventListener", [
      @bridge.value("click"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "stopPropagation", [])
      }),
    ])
    |> ignore
    let v_header : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("header"),
      @bridge.value("document-toolbox-header"),
    ])
    let v_identity : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("work-panel-title"),
    ])
    @bridge.call(v_identity, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("h2"),
        @bridge.value(""),
        v_title,
      ]),
      @bridge.invoke(@bridge.get(bindings, "userContent"), [
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          @bridge.alternative(@bridge.get(v_server_state.val, "workspace"), () => {
            @bridge.value("MoonBook")
          }),
        ]),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_feature_state.val, "toolbox_tab"),
              @bridge.value("versions"),
            ),
          ),
          () => @bridge.get(v_version_target.val, "from"),
        ),
      ) {
      @bridge.call(v_identity, "prepend", [
        @bridge.invoke(v_utility_button.val, [
          @bridge.value("chevron-left"),
          @bridge.value("Back"),
          @bridge.value("close-toolbox"),
          @bridge.list([@bridge.value("back")]),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_header, "append", [
      v_identity,
      @bridge.invoke(v_utility_button.val, [
        @bridge.value("close"),
        @bridge.value("Close document tools"),
        @bridge.value("close-toolbox"),
      ]),
    ])
    |> ignore
    let v_tabs : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-toolbox-tabs"),
    ])
    @bridge.call(v_tabs, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("tablist"),
    ])
    |> ignore
    for
      item_167288 in @bridge.entries(
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_items, "length"),
                @bridge.value(1),
                ">",
              ),
            ),
          ) {
          v_items
        } else {
          @bridge.list([])
        },
      ) {
      let group_167299 : @bridge.V = item_167288
      let v_id : @bridge.V = @bridge.get(group_167299, "0")
      let v_label : @bridge.V = @bridge.get(group_167299, "1")
      let v_tab : @bridge.V = @bridge.invoke(v_button.val, [
        @bridge.value(
          "document-toolbox-tab" +
          @bridge.text(
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_feature_state.val, "toolbox_tab"),
                    v_id,
                  ),
                ),
              ) {
              @bridge.value(" active")
            } else {
              @bridge.value("")
            },
          ) +
          "",
        ),
        v_label,
        @bridge.value("toolbox-tab"),
        @bridge.list([v_id]),
        @bridge.object([
          (
            "pressed",
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_feature_state.val, "toolbox_tab"),
                v_id,
              ),
            ),
          ),
        ]),
      ])
      @bridge.call(v_tab, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("tab"),
      ])
      |> ignore
      @bridge.call(v_tab, "setAttribute", [
        @bridge.value("aria-selected"),
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.value(
            @bridge.equal(@bridge.get(v_feature_state.val, "toolbox_tab"), v_id),
          ),
        ]),
      ])
      |> ignore
      @bridge.call(v_tabs, "append", [v_tab]) |> ignore
    }
    let v_body : @bridge.V = @bridge.alternative(
      @bridge.method_if(
        @bridge.object([
          (
            "review",
            @bridge.value(() => {
              @bridge.invoke(v_render_review_tab.val, [v_state])
            }),
          ),
          (
            "results",
            @bridge.value(() => {
              @bridge.invoke(v_render_results_tab.val, [v_state])
            }),
          ),
          (
            "schedules",
            @bridge.value(() => {
              @bridge.invoke(v_render_task_schedules_tab.val, [v_state])
            }),
          ),
          (
            "room",
            @bridge.value(() => @bridge.invoke(v_render_room_tab.val, [v_state])),
          ),
          (
            "calendar",
            @bridge.value(() => {
              @bridge.invoke(v_render_book_calendar_tab.val, [v_state])
            }),
          ),
          ("tasks", v_render_task_recipes_tab.val),
          ("artifacts", v_render_living_artifacts_tab.val),
          ("threads", v_render_threads_tab.val),
          (
            "sources",
            @bridge.value(() => {
              @bridge.invoke(v_render_sources_tab.val, [v_state])
            }),
          ),
          (
            "versions",
            @bridge.value(() => @bridge.invoke(v_render_versions.val, [v_state])),
          ),
          (
            "history",
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.call(
                    @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                      @bridge.value("\\.(md|markdown|csv|tsv|tex)$"),
                      @bridge.value("i"),
                    ]),
                    "test",
                    [@bridge.get(v_state, "selected_document")],
                  ),
                ) {
                @bridge.invoke(v_render_versions.val, [v_state])
              } else {
                @bridge.invoke(v_render_history_tab.val, [])
              }
            }),
          ),
          ("packs", v_render_packs_tab.val),
          ("learning", v_render_learning_tab.val),
          ("preferences", v_render_preferences_tab.val),
          (
            "inbox",
            @bridge.value(() => {
              @bridge.invoke(v_render_inbox_tab.val, [v_state])
            }),
          ),
          (
            "research",
            @bridge.value(() => {
              @bridge.invoke(v_render_local_tool.val, [
                v_state,
                @bridge.value("research"),
                @bridge.value(() => {
                  @bridge.invoke(@bridge.get(bindings, "renderResearchTab"), [
                    v_state,
                    @bridge.object([
                      (
                        "sendToChat",
                        @bridge.value((v_prompt : @bridge.V) => {
                          @bridge.put(
                            v_feature_state.val,
                            "toolbox_open",
                            @bridge.value(false),
                          )
                          |> ignore
                          @bridge.invoke(v_render.val, []) |> ignore
                          @bridge.invoke(v_forward.val, [
                            @bridge.value("submit-chat-prompt"),
                            v_prompt,
                          ])
                          |> ignore
                          @bridge.missing
                        }),
                      ),
                    ]),
                  ])
                }),
              ])
            }),
          ),
        ]),
        @bridge.text(@bridge.get(v_feature_state.val, "toolbox_tab")),
        [],
      ),
      () => @bridge.invoke(v_render_review_tab.val, [v_state]),
    )
    @bridge.call(v_panel, "append", [v_header]) |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_items, "length"), @bridge.value(1), ">"),
        ),
      ) {
      @bridge.call(v_panel, "append", [v_tabs]) |> ignore
    }
    @bridge.call(v_panel, "append", [v_body]) |> ignore
    @bridge.call(v_backdrop, "append", [v_panel]) |> ignore
    return v_backdrop
  })
}

///|
fn wire_render_results_tab(
  bindings : @bridge.V,
  v_render_results_tab : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_task_schedule_runtime : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_load_document_automation_results : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_open_current_work : Ref[@bridge.V],
  v_open_task_result : Ref[@bridge.V],
  v_open_versions : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_scheduled_receipts : Ref[@bridge.V],
  v_scheduled_work : Ref[@bridge.V],
  v_result_inbox_runtime : Ref[@bridge.V],
  v_result_inbox_promise : Ref[@bridge.V],
  v_schedule_scope : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_restore_task : Ref[@bridge.V],
) -> Unit {
  v_render_results_tab.val = @bridge.value((v_state : @bridge.V) => {
    if @bridge.truth(@bridge.get(v_feature_state.val, "schedule_origin")) {
      let v_origin : @bridge.V = @bridge.get(
        v_feature_state.val,
        "schedule_origin",
      )
      let v_host : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
      ])
      @bridge.call(
        @bridge.invoke(
          @bridge.get(bindings, "load:./task-schedule-runtime.js"),
          [],
        ),
        "then",
        [
          @bridge.value((v_runtime : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_host, "isConnected")),
                ),
              ) {
              return @bridge.missing
            }
            ({
              v_task_schedule_runtime.val = v_runtime
              v_task_schedule_runtime.val
            })
            |> ignore
            @bridge.call(v_host, "replaceChildren", [
              @bridge.call(v_runtime, "renderTaskSchedule", [
                v_origin,
                @bridge.object([
                  ("el", v_element.val),
                  (
                    "onClose",
                    @bridge.value(() => {
                      @bridge.put(
                        v_feature_state.val,
                        "schedule_origin",
                        @bridge.null_value,
                      )
                      |> ignore
                      @bridge.invoke(v_render.val, []) |> ignore
                      @bridge.missing
                    }),
                  ),
                  (
                    "onSaved",
                    @bridge.value(() => {
                      @bridge.invoke(v_render.val, []) |> ignore
                      ({
                        @bridge.invoke(v_load_document_automation_results.val, [])
                        |> ignore
                        @bridge.missing
                      })
                      |> ignore
                      @bridge.missing
                    }),
                  ),
                ]),
              ]),
            ])
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      return v_host
    }
    if @bridge.truth(@bridge.get(v_feature_state.val, "result_run")) {
      let v_bundle : @bridge.V = @bridge.get(v_feature_state.val, "result_run")
      let v_panel : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("document-tool-content result-work-detail"),
      ])
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("result-bundle-actions"),
      ])
      let v_back : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "setIconButton"),
        [
          @bridge.invoke(v_element.val, [@bridge.value("button")]),
          @bridge.value("chevron-left"),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value("Back"),
          ]),
        ],
      )
      @bridge.call(v_back, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.put(v_feature_state.val, "result_run", @bridge.null_value)
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      let v_heading : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("result-work-heading"),
      ])
      @bridge.call(v_heading, "append", [
        v_back,
        @bridge.invoke(@bridge.get(bindings, "userContent"), [
          @bridge.invoke(v_element.val, [
            @bridge.value("h3"),
            @bridge.value(""),
            @bridge.get(v_bundle, "title"),
          ]),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value("status-line"),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.get(v_bundle, "status"),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(v_panel, "append", [v_heading]) |> ignore
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_bundle, "summary"), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_bundle, "summary"),
                @bridge.get(v_bundle, "title"),
              ),
            )
          }),
        ) {
        @bridge.call(v_panel, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.get(v_bundle, "summary"),
            ]),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.invoke(@bridge.get(bindings, "hasConversation"), [
            v_bundle,
            @bridge.invoke(v_current_threads.val, []),
          ]),
        ) {
        let v_origin : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          @bridge.value("secondary-button"),
          @bridge.value("Open conversation"),
        ])
        @bridge.put(
          v_origin,
          "onclick",
          @bridge.value(() => {
            @bridge.invoke(v_open_current_work.val, [
              @bridge.object([
                (
                  "kind",
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_bundle, "conversation_kind"),
                          @bridge.value("code"),
                        ),
                      ),
                    ) {
                    @bridge.value("code")
                  } else {
                    @bridge.value("thread")
                  },
                ),
                (
                  "item",
                  @bridge.object([
                    ("id", @bridge.get(v_bundle, "conversation_id")),
                  ]),
                ),
              ]),
            ])
          }),
        )
        |> ignore
        @bridge.call(v_actions, "append", [
          @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
            v_origin,
            @bridge.value("chat"),
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Open conversation"),
            ]),
          ]),
        ])
        |> ignore
      } else if @bridge.truth(@bridge.get(v_bundle, "conversation_id")) {
        @bridge.call(v_panel, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("status-line"),
            @bridge.value("That conversation is no longer available"),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_bundle, "code_session_id"), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_bundle, "code_session_id"),
                @bridge.get(v_bundle, "conversation_id"),
              ),
            )
          }),
        ) {
        let v_run : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          @bridge.value("secondary-button"),
          @bridge.value("Open run"),
        ])
        @bridge.put(
          v_run,
          "onclick",
          @bridge.value(() => {
            @bridge.invoke(v_open_current_work.val, [
              @bridge.object([
                ("kind", @bridge.value("code")),
                (
                  "item",
                  @bridge.object([
                    ("id", @bridge.get(v_bundle, "code_session_id")),
                  ]),
                ),
              ]),
            ])
          }),
        )
        |> ignore
        @bridge.call(v_actions, "append", [
          @bridge.invoke(@bridge.get(bindings, "setIconButton"), [
            v_run,
            @bridge.value("play"),
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Open run"),
            ]),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(@bridge.get(v_bundle, "retry_queued")) {
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value("status-line"),
            @bridge.value("Queued"),
          ]),
        ])
        |> ignore
      }
      if @bridge.truth(@bridge.get(v_bundle, "can_retry")) {
        let v_retry : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          @bridge.value("primary-button"),
          if @bridge.truth(@bridge.get(v_bundle, "retry_resumes")) {
            @bridge.value("Resume and run now")
          } else {
            @bridge.value("Run now")
          },
        ])
        let v_notice : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("status-line"),
        ])
        @bridge.call(v_notice, "setAttribute", [
          @bridge.value("role"),
          @bridge.value("status"),
        ])
        |> ignore
        @bridge.put(
          v_retry,
          "onclick",
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.put(v_retry, "disabled", @bridge.value(true)) |> ignore
              match
                @bridge.attempt_async(() => {
                  let v_response : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(
                      @bridge.environment(bindings, "fetch"),
                      [
                        @bridge.value("/api/mooncode/schedules"),
                        @bridge.object([
                          ("method", @bridge.value("POST")),
                          (
                            "headers",
                            @bridge.object([
                              (
                                "content-type",
                                @bridge.value("application/json"),
                              ),
                            ]),
                          ),
                          (
                            "body",
                            @bridge.checked_call(
                              @bridge.environment(bindings, "JSON"),
                              "stringify",
                              [
                                @bridge.object([
                                  ("action", @bridge.value("run-now")),
                                  ("id", @bridge.get(v_bundle, "goal_id")),
                                ]),
                              ],
                            ),
                          ),
                        ]),
                      ],
                    ),
                  )
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_response, "ok")),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_invoke(
                          @bridge.environment(bindings, "Error"),
                          [],
                        ),
                      ),
                    )
                  }
                  let v_updated : @bridge.V = @bridge.checked_method_if(
                    @bridge.get(
                      @bridge.resolve(
                        @bridge.checked_call(v_response, "json", []),
                      ),
                      "schedules",
                    ),
                    "find",
                    [
                      @bridge.value((v_item : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_item, "id"),
                            @bridge.get(v_bundle, "goal_id"),
                          ),
                        )
                      }),
                    ],
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_updated, "enabled")),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_invoke(
                                @bridge.environment(bindings, "Number"),
                                [@bridge.get(v_updated, "next_due_at")],
                              ),
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_invoke(
                          @bridge.environment(bindings, "Error"),
                          [],
                        ),
                      ),
                    )
                  }
                  @bridge.put(
                    v_notice,
                    "textContent",
                    @bridge.checked_invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value("Queued"),
                    ]),
                  )
                  |> ignore
                  @bridge.put(v_bundle, "can_retry", @bridge.value(false))
                  |> ignore
                  @bridge.put(v_bundle, "retry_queued", @bridge.value(true))
                  |> ignore
                  ({
                    @bridge.checked_invoke(
                      v_load_document_automation_results.val,
                      [],
                    )
                    |> ignore
                    @bridge.missing
                  })
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(_) => {
                  @bridge.put(
                    v_notice,
                    "textContent",
                    @bridge.checked_invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value("Could not start the schedule. Try again."),
                    ]),
                  )
                  |> ignore
                  @bridge.put(v_retry, "disabled", @bridge.value(false))
                  |> ignore
                }
              }
              @bridge.missing
            })
          }),
        )
        |> ignore
        @bridge.call(v_actions, "append", [v_retry, v_notice]) |> ignore
      }
      if @bridge.truth(@bridge.get(v_actions, "childElementCount")) {
        @bridge.call(v_panel, "append", [v_actions]) |> ignore
      }
      if @bridge.truth(
          @bridge.get(@bridge.get(v_bundle, "source_paths"), "length"),
        ) {
        let v_sources : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("details"),
        ])
        @bridge.call(v_sources, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("summary"),
            @bridge.value(""),
            @bridge.value("Sources"),
          ]),
        ])
        |> ignore
        for
          item_172261 in @bridge.entries(@bridge.get(v_bundle, "source_paths")) {
          let v_path : @bridge.V = item_172261
          let v_source : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "userContent"),
            [
              @bridge.invoke(v_element.val, [
                @bridge.value("button"),
                @bridge.value("secondary-button"),
                v_path,
              ]),
            ],
          )
          @bridge.put(
            v_source,
            "onclick",
            @bridge.value(() => {
              @bridge.invoke(v_open_task_result.val, [v_path, v_bundle])
            }),
          )
          |> ignore
          @bridge.call(v_sources, "append", [v_source]) |> ignore
        }
        @bridge.call(v_panel, "append", [v_sources]) |> ignore
      }
      if @bridge.truth(@bridge.get(v_bundle, "previous_output")) {
        let v_previous : @bridge.V = @bridge.get(v_bundle, "previous_output")
        let v_label : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("result-work-heading"),
        ])
        @bridge.call(v_label, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("h4"),
            @bridge.value(""),
            @bridge.value("Previous successful output"),
          ]),
        ])
        |> ignore
        let v_saved_at : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "resultTimestamp"),
          [@bridge.get(v_previous, "created_at")],
        )
        if @bridge.truth(v_saved_at) {
          @bridge.call(v_label, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("small"),
              @bridge.value(""),
              @bridge.call(
                @bridge.construct(@bridge.environment(bindings, "Date"), [
                  v_saved_at,
                ]),
                "toLocaleString",
                [@bridge.invoke(@bridge.get(bindings, "uiLocale"), [])],
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_panel, "append", [v_label]) |> ignore
        for item_172905 in @bridge.entries(@bridge.get(v_previous, "artifacts")) {
          let v_file : @bridge.V = item_172905
          let v_output : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "userContent"),
            [
              @bridge.invoke(v_element.val, [
                @bridge.value("button"),
                @bridge.value("secondary-button"),
                @bridge.get(v_file, "path"),
              ]),
            ],
          )
          let v_version : @bridge.V = @bridge.method_if(
            @bridge.get(v_previous, "versions"),
            "find",
            [
              @bridge.value((v_v : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_v, "path"),
                    @bridge.get(v_file, "path"),
                  ),
                )
              }),
            ],
          )
          if @bridge.truth(v_version) {
            @bridge.put(
              v_output,
              "onclick",
              @bridge.value(() => {
                @bridge.invoke(v_open_versions.val, [
                  @bridge.object([
                    ("path", @bridge.get(v_file, "path")),
                    ("run", @bridge.get(v_previous, "run_id")),
                    ("version", @bridge.get(v_version, "id")),
                    ("task", @bridge.get(v_previous, "conversation_id")),
                  ]),
                ])
              }),
            )
            |> ignore
            @bridge.call(v_panel, "append", [v_output]) |> ignore
          } else {
            @bridge.call(v_panel, "append", [
              @bridge.invoke(@bridge.get(bindings, "userContent"), [
                @bridge.invoke(v_element.val, [
                  @bridge.value("p"),
                  @bridge.value("status-line"),
                  @bridge.add(
                    @bridge.add(
                      @bridge.get(v_file, "path"),
                      @bridge.value(" · "),
                    ),
                    @bridge.invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.value("No retained copy for this run."),
                    ]),
                  ),
                ]),
              ]),
            ])
            |> ignore
          }
        }
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_bundle, "attempts"),
              @bridge.value(1),
              ">",
            ),
          ),
        ) {
        let v_attempts : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("details"),
        ])
        @bridge.call(v_attempts, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("summary"),
            @bridge.value(""),
            @bridge.value("Run history"),
          ]),
        ])
        |> ignore
        for
          item_173595 in @bridge.entries(
            @bridge.call(
              @bridge.invoke(@bridge.get(bindings, "resultBundles"), [
                v_server_state.val,
                @bridge.invoke(v_current_threads.val, []),
                @bridge.invoke(v_scheduled_receipts.val, []),
                @bridge.alternative(
                  @bridge.get(v_scheduled_work.val, "schedules"),
                  () => @bridge.list([]),
                ),
              ]),
              "filter",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "goal_id"),
                      @bridge.get(v_bundle, "goal_id"),
                    ),
                  )
                }),
              ],
            ),
          ) {
          let v_item : @bridge.V = item_173595
          let v_when : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "resultTimestamp"),
            [@bridge.get(v_item, "created_at")],
          )
          @bridge.call(v_attempts, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.call(
                @bridge.call(
                  @bridge.list([
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_item, "time_kind"),
                            @bridge.value("scheduled"),
                          ),
                        ),
                      ) {
                      @bridge.invoke(@bridge.get(bindings, "uiText"), [
                        @bridge.value("Scheduled"),
                      ])
                    } else {
                      @bridge.value("")
                    },
                    if @bridge.truth(v_when) {
                      @bridge.call(
                        @bridge.construct(
                          @bridge.environment(bindings, "Date"),
                          [v_when],
                        ),
                        "toLocaleString",
                        [@bridge.invoke(@bridge.get(bindings, "uiLocale"), [])],
                      )
                    } else {
                      @bridge.value("")
                    },
                    @bridge.invoke(@bridge.get(bindings, "uiText"), [
                      @bridge.get(v_item, "status"),
                    ]),
                  ]),
                  "filter",
                  [@bridge.environment(bindings, "Boolean")],
                ),
                "join",
                [@bridge.value(" · ")],
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_panel, "append", [v_attempts]) |> ignore
      }
      for item_174065 in @bridge.entries(@bridge.get(v_bundle, "artifacts")) {
        let v_file : @bridge.V = item_174065
        let v_open : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          @bridge.value("secondary-button"),
          @bridge.alternative(@bridge.get(v_file, "title"), () => {
            @bridge.get(v_file, "path")
          }),
        ])
        @bridge.call(v_open, "addEventListener", [
          @bridge.value("click"),
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.method_if(@bridge.get(v_bundle, "versions"), "some", [
                  @bridge.value((v_v : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_v, "path"),
                        @bridge.get(v_file, "path"),
                      ),
                    )
                  }),
                ]),
              ) {
              @bridge.invoke(v_open_versions.val, [
                @bridge.object([
                  ("path", @bridge.get(v_file, "path")),
                  ("run", @bridge.get(v_bundle, "run_id")),
                ]),
              ])
            } else {
              @bridge.invoke(v_open_task_result.val, [
                @bridge.get(v_file, "path"),
                v_bundle,
              ])
            }
          }),
        ])
        |> ignore
        @bridge.call(v_panel, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [v_open]),
        ])
        |> ignore
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_bundle, "artifacts"), "length"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_bundle, "previous_output")),
                )
              },
            ),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_bundle, "can_retry")))
            },
          ),
        ) {
        @bridge.call(v_panel, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("p"),
            @bridge.value("document-tool-empty"),
            @bridge.value("This work has no output files."),
          ]),
        ])
        |> ignore
      }
      return v_panel
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_result_inbox_runtime.val))) {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(v_result_inbox_promise.val)),
        ) {
        ({
          v_result_inbox_promise.val = @bridge.call(
            @bridge.call(
              @bridge.invoke(
                @bridge.get(bindings, "load:./workspace-results-runtime.js"),
                [],
              ),
              "then",
              [
                @bridge.value((v_runtime : @bridge.V) => {
                  ({
                    v_result_inbox_runtime.val = v_runtime
                    v_result_inbox_runtime.val
                  })
                  |> ignore
                  @bridge.invoke(v_render.val, []) |> ignore
                  @bridge.missing
                }),
              ],
            ),
            "catch",
            [
              @bridge.value(() => {
                ({
                  v_result_inbox_promise.val = @bridge.null_value
                  v_result_inbox_promise.val
                })
                |> ignore
                @bridge.missing
              }),
            ],
          )
          v_result_inbox_promise.val
        })
        |> ignore
      }
      return @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.value("Loading results…"),
      ])
    }
    return @bridge.call(v_result_inbox_runtime.val, "renderResultInbox", [
      v_state,
      @bridge.object([
        ("threads", @bridge.invoke(v_current_threads.val, [])),
        (
          "scheduled",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_scheduled_work.val, "scope"),
                  @bridge.invoke(v_schedule_scope.val, []),
                ),
              ),
            ) {
            v_scheduled_work.val
          } else {
            @bridge.null_value
          },
        ),
        (
          "onRefresh",
          @bridge.value((v_receipts : @bridge.V, v_schedules : @bridge.V) => {
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_state, "workspace_id"),
                      @bridge.get(v_server_state.val, "workspace_id"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_state, "library_scope"),
                        @bridge.get(v_server_state.val, "library_scope"),
                      ),
                    )
                  },
                ),
              ) {
              ({
                v_scheduled_work.val = @bridge.object([
                  ("scope", @bridge.invoke(v_schedule_scope.val, [])),
                  ("receipts", v_receipts),
                  ("schedules", v_schedules),
                ])
                v_scheduled_work.val
              })
              |> ignore
            }
            @bridge.missing
          }),
        ),
        (
          "downloadVersion",
          @bridge.value((v_file : @bridge.V, v_version : @bridge.V) => {
            @bridge.call(
              @bridge.call(
                @bridge.invoke(
                  @bridge.get(bindings, "load:./work-version-runtime.js"),
                  [],
                ),
                "then",
                [
                  @bridge.value((v_runtime : @bridge.V) => {
                    @bridge.call(v_runtime, "downloadVersion", [
                      @bridge.get(v_state, "workspace_id"),
                      v_file,
                      v_version,
                    ])
                  }),
                ],
              ),
              "catch",
              [
                @bridge.value(() => {
                  @bridge.invoke(v_open_versions.val, [
                    @bridge.object([("path", @bridge.get(v_file, "path"))]),
                  ])
                }),
              ],
            )
          }),
        ),
        ("openFile", v_open_task_result.val),
        (
          "openVersions",
          @bridge.value((v_file : @bridge.V, v_bundle : @bridge.V) => {
            @bridge.invoke(v_open_versions.val, [
              @bridge.object([
                ("path", @bridge.get(v_file, "path")),
                (
                  "run",
                  @bridge.alternative(@bridge.get(v_bundle, "run_id"), () => {
                    @bridge.value("")
                  }),
                ),
                ("task", @bridge.get(v_bundle, "conversation_id")),
              ]),
            ])
          }),
        ),
        (
          "openConversation",
          @bridge.value((v_id : @bridge.V) => {
            @bridge.invoke(v_emit.val, [@bridge.value("restore-thread"), v_id])
          }),
        ),
        (
          "openCodeSession",
          @bridge.value((v_id : @bridge.V) => {
            @bridge.put(
              v_feature_state.val,
              "toolbox_open",
              @bridge.value(false),
            )
            |> ignore
            @bridge.invoke(v_forward.val, [
              @bridge.value("resume-code-task"),
              v_id,
            ])
            |> ignore
            @bridge.missing
          }),
        ),
        (
          "openWork",
          @bridge.value((v_bundle : @bridge.V) => {
            @bridge.put(v_feature_state.val, "result_run", v_bundle) |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ),
        (
          "revise",
          @bridge.value((v_bundle : @bridge.V, v_file : @bridge.V) => {
            let v_thread : Ref[@bridge.V] = Ref(@bridge.missing)
            @bridge.put(
              v_feature_state.val,
              "toolbox_open",
              @bridge.value(false),
            )
            |> ignore
            v_thread.val = @bridge.call(
              @bridge.invoke(v_current_threads.val, []),
              "find",
              [
                @bridge.value((v_thread : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_thread, "id"),
                      @bridge.get(v_bundle, "conversation_id"),
                    ),
                  )
                }),
              ],
            )
            if @bridge.truth(v_thread.val) {
              @bridge.invoke(v_restore_task.val, [
                {
                  let object_176074 = @bridge.object([])
                  @bridge.call(
                    @bridge.environment(bindings, "Object"),
                    "assign",
                    [object_176074, v_thread.val],
                  )
                  |> ignore
                  @bridge.put(
                    object_176074,
                    "position",
                    {
                      let object_176097 = @bridge.object([])
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_176097, @bridge.get(v_thread.val, "position")],
                      )
                      |> ignore
                      @bridge.put(
                        object_176097,
                        "prompt",
                        @bridge.value(
                          "Revise " +
                          @bridge.text(@bridge.get(v_bundle, "title")) +
                          ".\n\nChanges I want: ",
                        ),
                      )
                      |> ignore
                      object_176097
                    },
                  )
                  |> ignore
                  object_176074
                },
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_file, "path"), () => {
                    @bridge.get(v_thread.val, "document")
                  }),
                  () => @bridge.value(""),
                ),
              ])
              |> ignore
            } else {
              @bridge.invoke(v_forward.val, [
                @bridge.value("revise-result"),
                @bridge.get(v_file, "path"),
                @bridge.alternative(@bridge.get(v_file, "title"), () => {
                  @bridge.get(v_bundle, "title")
                }),
              ])
              |> ignore
            }
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ),
        (
          "schedule",
          @bridge.value((v_bundle : @bridge.V) => {
            @bridge.put(
              v_feature_state.val,
              "schedule_origin",
              @bridge.object([
                ("workspaceId", @bridge.get(v_server_state.val, "workspace_id")),
                ("bundle", v_bundle),
                (
                  "thread",
                  @bridge.alternative(
                    @bridge.call(
                      @bridge.invoke(v_current_threads.val, []),
                      "find",
                      [
                        @bridge.value((v_thread : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_thread, "id"),
                              @bridge.get(v_bundle, "conversation_id"),
                            ),
                          )
                        }),
                      ],
                    ),
                    () => {
                      @bridge.object([
                        ("id", @bridge.get(v_bundle, "conversation_id")),
                      ])
                    },
                  ),
                ),
                ("model", @bridge.get(v_server_state.val, "schedule_model")),
                ("models", @bridge.get(v_server_state.val, "schedule_models")),
              ]),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ),
        (
          "exportBundle",
          @bridge.value((v_bundle : @bridge.V) => {
            @bridge.method_if(
              @bridge.environment(bindings, "globalThis"),
              "__moondeskDownloadWorkPackage",
              [
                @bridge.call(
                  @bridge.environment(bindings, "JSON"),
                  "stringify",
                  [
                    @bridge.invoke(@bridge.get(bindings, "taskResultPackage"), [
                      v_server_state.val,
                      v_bundle,
                      @bridge.call(
                        @bridge.invoke(v_current_threads.val, []),
                        "find",
                        [
                          @bridge.value((v_thread : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_thread, "id"),
                                @bridge.get(v_bundle, "conversation_id"),
                              ),
                            )
                          }),
                        ],
                      ),
                    ]),
                  ],
                ),
              ],
            )
          }),
        ),
        (
          "downloadFile",
          @bridge.value((v_file : @bridge.V) => {
            @bridge.call(
              @bridge.invoke(@bridge.get(bindings, "downloadTaskFile"), [
                @bridge.get(v_server_state.val, "workspace_id"),
                v_file,
              ]),
              "catch",
              [
                @bridge.value((v_error : @bridge.V) => {
                  @bridge.put(
                    v_feature_state.val,
                    "export_status",
                    @bridge.get(v_error, "message"),
                  )
                  |> ignore
                  @bridge.invoke(v_render.val, []) |> ignore
                  @bridge.missing
                }),
              ],
            )
          }),
        ),
      ]),
    ])
  })
}

///|
fn wire_open_task_result(
  bindings : @bridge.V,
  v_open_task_result : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_restore_task : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_open_task_result.val = @bridge.value((
    v_path : @bridge.V,
    v_bundle : @bridge.V,
  ) => {
    let v_thread : Ref[@bridge.V] = Ref(@bridge.missing)
    v_thread.val = @bridge.call(
      @bridge.invoke(v_current_threads.val, []),
      "find",
      [
        @bridge.value((v_thread : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_thread, "id"),
              @bridge.get(v_bundle, "conversation_id"),
            ),
          )
        }),
      ],
    )
    @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(false))
    |> ignore
    if @bridge.truth(v_thread.val) {
      @bridge.invoke(v_restore_task.val, [
        {
          let object_177197 = @bridge.object([])
          @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
            object_177197,
            v_thread.val,
          ])
          |> ignore
          @bridge.put(
            object_177197,
            "position",
            {
              let object_177220 = @bridge.object([])
              @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
                object_177220,
                @bridge.get(v_thread.val, "position"),
              ])
              |> ignore
              @bridge.put(
                object_177220,
                "panel",
                @bridge.object([
                  ("open", @bridge.value(false)),
                  ("tab", @bridge.value("results")),
                ]),
              )
              |> ignore
              object_177220
            },
          )
          |> ignore
          object_177197
        },
        v_path,
      ])
      |> ignore
    } else {
      @bridge.invoke(v_forward.val, [@bridge.value("open-work-file"), v_path])
      |> ignore
    }
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
}

///|
fn wire_render_task_schedules_tab(
  bindings : @bridge.V,
  v_render_task_schedules_tab : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_render_results_tab : Ref[@bridge.V],
  v_task_schedule_runtime : Ref[@bridge.V],
  v_task_schedule_promise : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_draft_task_id : Ref[@bridge.V],
  v_load_document_automation_results : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
) -> Unit {
  v_render_task_schedules_tab.val = @bridge.value((v_state : @bridge.V) => {
    if @bridge.truth(@bridge.get(v_feature_state.val, "schedule_origin")) {
      return @bridge.invoke(v_render_results_tab.val, [v_state])
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_task_schedule_runtime.val))) {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(v_task_schedule_promise.val)),
        ) {
        ({
          v_task_schedule_promise.val = @bridge.call(
            @bridge.invoke(
              @bridge.get(bindings, "load:./task-schedule-runtime.js"),
              [],
            ),
            "then",
            [
              @bridge.value((v_runtime : @bridge.V) => {
                ({
                  v_task_schedule_runtime.val = v_runtime
                  v_task_schedule_runtime.val
                })
                |> ignore
                @bridge.invoke(v_render.val, []) |> ignore
                @bridge.missing
              }),
            ],
          )
          v_task_schedule_promise.val
        })
        |> ignore
      }
      return @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.value("Loading schedules…"),
      ])
    }
    return @bridge.call(v_task_schedule_runtime.val, "renderTaskSchedules", [
      @bridge.object([
        ("workspaceId", @bridge.get(v_state, "workspace_id")),
        (
          "conversationId",
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_state, "task_id"), () => {
              v_draft_task_id.val
            }),
            () => @bridge.value(""),
          ),
        ),
      ]),
      @bridge.object([
        ("el", v_element.val),
        (
          "onChanged",
          @bridge.value(() => {
            @bridge.invoke(v_render.val, []) |> ignore
            ({
              @bridge.invoke(v_load_document_automation_results.val, [])
              |> ignore
              @bridge.missing
            })
            |> ignore
            @bridge.missing
          }),
        ),
        (
          "onChooseResult",
          @bridge.value(() => {
            @bridge.put(
              v_feature_state.val,
              "toolbox_tab",
              @bridge.value("results"),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ),
        (
          "onOpenRun",
          @bridge.value((v_id : @bridge.V) => {
            @bridge.put(
              v_feature_state.val,
              "toolbox_open",
              @bridge.value(false),
            )
            |> ignore
            @bridge.invoke(v_forward.val, [
              @bridge.value("resume-code-task"),
              v_id,
            ])
            |> ignore
            @bridge.missing
          }),
        ),
        (
          "onEdit",
          @bridge.value((v_schedule : @bridge.V, v_binding : @bridge.V) => {
            @bridge.put(
              v_feature_state.val,
              "schedule_origin",
              @bridge.object([
                ("workspaceId", @bridge.get(v_state, "workspace_id")),
                ("returnTab", @bridge.value("schedules")),
                (
                  "bundle",
                  @bridge.object([
                    ("title", @bridge.get(v_binding, "title")),
                    (
                      "artifacts",
                      @bridge.call(
                        @bridge.alternative(
                          @bridge.get(v_binding, "outputPaths"),
                          () => @bridge.list([]),
                        ),
                        "map",
                        [
                          @bridge.value((v_path : @bridge.V) => {
                            @bridge.object([("path", v_path)])
                          }),
                        ],
                      ),
                    ),
                    (
                      "conversation_kind",
                      @bridge.alternative(@bridge.get(v_binding, "kind"), () => {
                        @bridge.value("")
                      }),
                    ),
                  ]),
                ),
                (
                  "thread",
                  @bridge.alternative(
                    @bridge.call(
                      @bridge.invoke(v_current_threads.val, []),
                      "find",
                      [
                        @bridge.value((v_thread : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_thread, "id"),
                              @bridge.get(v_binding, "conversationId"),
                            ),
                          )
                        }),
                      ],
                    ),
                    () => {
                      @bridge.object([
                        ("id", @bridge.get(v_binding, "conversationId")),
                      ])
                    },
                  ),
                ),
                ("models", @bridge.get(v_state, "schedule_models")),
                (
                  "draft",
                  @bridge.call(
                    v_task_schedule_runtime.val,
                    "taskScheduleEditDraft",
                    [v_schedule, v_binding],
                  ),
                ),
              ]),
            )
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
            @bridge.missing
          }),
        ),
      ]),
    ])
  })
}

///|
fn wire_render_task_schedule_summary(
  bindings : @bridge.V,
  v_render_task_schedule_summary : Ref[@bridge.V],
  v_task_schedule_runtime : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_draft_task_id : Ref[@bridge.V],
) -> Unit {
  v_render_task_schedule_summary.val = @bridge.value(() => {
    let v_count : @bridge.V = @bridge.method_if(
      v_task_schedule_runtime.val,
      "taskScheduleSummary",
      [
        @bridge.get(v_server_state.val, "workspace_id"),
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_server_state.val, "task_id"), () => {
            v_draft_task_id.val
          }),
          () => @bridge.value(""),
        ),
      ],
    )
    if @bridge.truth(
        @bridge.value(@bridge.loose_equal(v_count, @bridge.null_value)),
      ) {
      return @bridge.missing
    }
    let v_summary : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value(".quiet-work-center .quiet-work-summary > span")],
    )
    if @bridge.truth(v_summary) {
      @bridge.put(
        @bridge.get(
          @bridge.call(v_summary, "closest", [
            @bridge.value(".quiet-work-center"),
          ]),
          "dataset",
        ),
        "hasSchedules",
        @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.value(@bridge.compare(v_count, @bridge.value(0), ">")),
        ]),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(v_summary, () => {
          @bridge.value(@bridge.compare(v_count, @bridge.value(0), ">"))
        }),
      ) {
      @bridge.put(
        v_summary,
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(v_count) +
          " schedule" +
          @bridge.text(
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_count, @bridge.value(1))),
              ) {
              @bridge.value("")
            } else {
              @bridge.value("s")
            },
          ) +
          "",
        ),
      )
      |> ignore
    } else if @bridge.truth(
        @bridge.and_then(v_summary, () => {
          @bridge.call(
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value("schedule"),
              @bridge.value(""),
            ]),
            "test",
            [@bridge.get(v_summary, "textContent")],
          )
        }),
      ) {
      @bridge.put(v_summary, "textContent", @bridge.value("No scheduled work"))
      |> ignore
    }
    @bridge.missing
  })
}

///|
fn wire_render_room_tab(
  bindings : @bridge.V,
  v_render_room_tab : Ref[@bridge.V],
  v_workspace_room_runtime : Ref[@bridge.V],
  v_workspace_room_promise : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_render_local_tool : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
) -> Unit {
  v_render_room_tab.val = @bridge.value((v_state : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(v_workspace_room_runtime.val)),
      ) {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(v_workspace_room_promise.val)),
        ) {
        ({
          v_workspace_room_promise.val = @bridge.call(
            @bridge.call(
              @bridge.invoke(
                @bridge.get(bindings, "load:./workspace-room-runtime.js"),
                [],
              ),
              "then",
              [
                @bridge.value((v_runtime : @bridge.V) => {
                  ({
                    v_workspace_room_runtime.val = v_runtime
                    v_workspace_room_runtime.val
                  })
                  |> ignore
                  @bridge.invoke(v_render.val, []) |> ignore
                  @bridge.missing
                }),
              ],
            ),
            "catch",
            [
              @bridge.value(() => {
                ({
                  v_workspace_room_promise.val = @bridge.null_value
                  v_workspace_room_promise.val
                })
                |> ignore
                @bridge.missing
              }),
            ],
          )
          v_workspace_room_promise.val
        })
        |> ignore
      }
      return @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.value("Loading book room…"),
      ])
    }
    return @bridge.invoke(v_render_local_tool.val, [
      v_state,
      @bridge.value("room"),
      @bridge.value(() => {
        @bridge.call(v_workspace_room_runtime.val, "renderWorkspaceRoom", [
          v_state,
          @bridge.object([
            (
              "openFile",
              @bridge.value((v_path : @bridge.V) => {
                @bridge.invoke(v_forward.val, [
                  @bridge.value("open-path"),
                  v_path,
                ])
              }),
            ),
          ]),
        ])
      }),
    ])
  })
}

///|
fn wire_render_book_calendar_tab(
  bindings : @bridge.V,
  v_render_book_calendar_tab : Ref[@bridge.V],
  v_book_calendar_runtime : Ref[@bridge.V],
  v_book_calendar_promise : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_render_local_tool : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
) -> Unit {
  v_render_book_calendar_tab.val = @bridge.value((v_state : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_book_calendar_runtime.val))) {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(v_book_calendar_promise.val)),
        ) {
        ({
          v_book_calendar_promise.val = @bridge.call(
            @bridge.call(
              @bridge.invoke(
                @bridge.get(bindings, "load:./book-calendar-runtime.js"),
                [],
              ),
              "then",
              [
                @bridge.value((v_runtime : @bridge.V) => {
                  ({
                    v_book_calendar_runtime.val = v_runtime
                    v_book_calendar_runtime.val
                  })
                  |> ignore
                  @bridge.invoke(v_render.val, []) |> ignore
                  @bridge.missing
                }),
              ],
            ),
            "catch",
            [
              @bridge.value(() => {
                ({
                  v_book_calendar_promise.val = @bridge.null_value
                  v_book_calendar_promise.val
                })
                |> ignore
                @bridge.missing
              }),
            ],
          )
          v_book_calendar_promise.val
        })
        |> ignore
      }
      return @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("status-line"),
        @bridge.value("Loading calendar…"),
      ])
    }
    return @bridge.invoke(v_render_local_tool.val, [
      v_state,
      @bridge.value("calendar"),
      @bridge.value(() => {
        @bridge.call(v_book_calendar_runtime.val, "renderBookCalendar", [
          v_state,
          @bridge.object([
            (
              "openFile",
              @bridge.value((v_path : @bridge.V) => {
                @bridge.invoke(v_forward.val, [
                  @bridge.value("open-path"),
                  v_path,
                ])
              }),
            ),
          ]),
        ])
      }),
    ])
  })
}

///|
fn wire_office_review_value(
  bindings : @bridge.V,
  v_office_review_value : Ref[@bridge.V],
) -> Unit {
  v_office_review_value.val = @bridge.value((
    v_kind : @bridge.V,
    v_item : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("xlsx"))),
      ) {
      return @bridge.add(
        @bridge.get(v_item, "text"),
        if @bridge.truth(@bridge.get(v_item, "formula")) {
          @bridge.value(
            "\nFormula: " + @bridge.text(@bridge.get(v_item, "formula")) + "",
          )
        } else {
          @bridge.value("")
        },
      )
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("pptx"))),
      ) {
      return @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_item, "text")) +
        "\nFrame: " +
        @bridge.text(@bridge.get(v_item, "x")) +
        ", " +
        @bridge.text(@bridge.get(v_item, "y")) +
        " · " +
        @bridge.text(@bridge.get(v_item, "width")) +
        " × " +
        @bridge.text(@bridge.get(v_item, "height")) +
        "",
      )
    }
    let v_styles : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.list([
          @bridge.and_then(@bridge.get(v_item, "bold"), () => {
            @bridge.value("bold")
          }),
          @bridge.and_then(@bridge.get(v_item, "italic"), () => {
            @bridge.value("italic")
          }),
          @bridge.and_then(@bridge.get(v_item, "underline"), () => {
            @bridge.value("underline")
          }),
        ]),
        "filter",
        [@bridge.environment(bindings, "Boolean")],
      ),
      "join",
      [@bridge.value(", ")],
    )
    return @bridge.value(
      "" +
      @bridge.text(@bridge.get(v_item, "text")) +
      "\nStyles: " +
      @bridge.text(@bridge.alternative(v_styles, () => @bridge.value("none"))) +
      "",
    )
  })
}

///|
fn wire_office_review_changes(v_office_review_changes : Ref[@bridge.V]) -> Unit {
  v_office_review_changes.val = @bridge.value((v_state : @bridge.V) => {
    let group_180723 : @bridge.V = v_state
    let v_before : @bridge.V = @bridge.get(group_180723, "before")
    let v_after : @bridge.V = @bridge.get(group_180723, "after")
    let v_kind : @bridge.V = @bridge.get(group_180723, "kind")
    let v_changes : @bridge.V = @bridge.list([])
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_before, "text"),
            @bridge.get(v_after, "text"),
          ),
        ),
      ) {
      @bridge.call(v_changes, "push", [@bridge.value("Text changed")]) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("xlsx"))),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_before, "formula"),
                @bridge.get(v_after, "formula"),
              ),
            )
          },
        ),
      ) {
      @bridge.call(v_changes, "push", [@bridge.value("Formula changed")])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("docx"))),
          () => {
            @bridge.call(
              @bridge.list([
                @bridge.list([@bridge.value("bold"), @bridge.value("Bold")]),
                @bridge.list([@bridge.value("italic"), @bridge.value("Italic")]),
                @bridge.list([
                  @bridge.value("underline"),
                  @bridge.value("Underline"),
                ]),
              ]),
              "some",
              [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_181039 : @bridge.V = arg_0
                  let v_key : @bridge.V = @bridge.get(group_181039, "0")
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_before, @bridge.text(v_key)),
                      @bridge.get(v_after, @bridge.text(v_key)),
                    ),
                  )
                }),
              ],
            )
          },
        ),
      ) {
      @bridge.call(v_changes, "push", [@bridge.value("Formatting changed")])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("pptx"))),
          () => {
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_before, "x"),
                  @bridge.get(v_after, "x"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_before, "y"),
                    @bridge.get(v_after, "y"),
                  ),
                )
              },
            )
          },
        ),
      ) {
      @bridge.call(v_changes, "push", [@bridge.value("Position changed")])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("pptx"))),
          () => {
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_before, "width"),
                  @bridge.get(v_after, "width"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_before, "height"),
                    @bridge.get(v_after, "height"),
                  ),
                )
              },
            )
          },
        ),
      ) {
      @bridge.call(v_changes, "push", [@bridge.value("Size changed")]) |> ignore
    }
    return v_changes
  })
}

///|
fn wire_render_office_reviews(
  bindings : @bridge.V,
  v_render_office_reviews : Ref[@bridge.V],
  v_office_review_changes : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_office_review_value : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_render_office_reviews.val = @bridge.value(() => {
    for
      item_181418 in @bridge.entries(
        @bridge.call(
          @bridge.environment(bindings, "document"),
          "querySelectorAll",
          [@bridge.value("[data-testid=\"office-change-review-host\"]")],
        ),
      ) {
      let v_host : @bridge.V = item_181418
      let mut v_state : @bridge.V = @bridge.missing
      match
        @bridge.attempt(() => {
          ({
            v_state = @bridge.call(
              @bridge.environment(bindings, "JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_host, "dataset"), "state"),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            v_state
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => continue
      }
      @bridge.call(v_host, "replaceChildren", []) |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_state, "visible"))),
        ) {
        continue
      }
      let v_changes : @bridge.V = @bridge.invoke(v_office_review_changes.val, [
        v_state,
      ])
      let v_review : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("section"),
        @bridge.value("office-change-review"),
      ])
      @bridge.put(
        @bridge.get(v_review, "dataset"),
        "testid",
        @bridge.value("office-change-review"),
      )
      |> ignore
      @bridge.call(v_review, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Review document change"),
      ])
      |> ignore
      let v_header : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("office-change-review-heading"),
      ])
      let v_title : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
      ])
      @bridge.call(v_title, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("eyebrow"),
          @bridge.value("Review before applying"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("h3"),
          @bridge.value(""),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_state, "section")) +
            " · " +
            @bridge.text(@bridge.get(v_state, "reference")) +
            "",
          ),
        ]),
      ])
      |> ignore
      @bridge.call(v_header, "append", [
        v_title,
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value("office-change-count"),
          @bridge.value(
            "" + @bridge.text(@bridge.get(v_changes, "length")) + " changes",
          ),
        ]),
      ])
      |> ignore
      let v_chips : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("office-change-summary"),
      ])
      for item_182309 in @bridge.entries(v_changes) {
        let v_change : @bridge.V = item_182309
        @bridge.call(v_chips, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value(""),
            v_change,
          ]),
        ])
        |> ignore
      }
      let v_columns : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("office-change-columns"),
      ])
      for
        item_182445 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("Before"),
              @bridge.value("before"),
              @bridge.get(v_state, "before"),
            ]),
            @bridge.list([
              @bridge.value("Proposed"),
              @bridge.value("after"),
              @bridge.get(v_state, "after"),
            ]),
          ]),
        ) {
        let group_182456 : @bridge.V = item_182445
        let v_label : @bridge.V = @bridge.get(group_182456, "0")
        let v_class_name : @bridge.V = @bridge.get(group_182456, "1")
        let v_item : @bridge.V = @bridge.get(group_182456, "2")
        let v_side : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("office-change-side " + @bridge.text(v_class_name) + ""),
        ])
        @bridge.call(v_side, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            v_label,
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("pre"),
            @bridge.value(""),
            @bridge.invoke(v_office_review_value.val, [
              @bridge.get(v_state, "kind"),
              v_item,
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_columns, "append", [v_side]) |> ignore
      }
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("office-change-actions"),
      ])
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("secondary-button"),
          @bridge.value("Reject change"),
          @bridge.value("office-discard"),
          @bridge.list([]),
          @bridge.object([("disabled", @bridge.get(v_state, "saving"))]),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("primary-button"),
          if @bridge.truth(@bridge.get(v_state, "saving")) {
            @bridge.value("Applying…")
          } else {
            @bridge.value("Apply change")
          },
          @bridge.value("office-save"),
          @bridge.list([]),
          @bridge.object([("disabled", @bridge.get(v_state, "saving"))]),
        ]),
      ])
      |> ignore
      @bridge.call(v_review, "append", [
        v_header,
        v_chips,
        v_columns,
        v_actions,
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("office-change-note"),
          @bridge.value(
            "MoonDesk validates the saved package and preserves unsupported Office features.",
          ),
        ]),
      ])
      |> ignore
      @bridge.call(v_host, "append", [v_review]) |> ignore
    }
    @bridge.missing
  })
}

///|
fn wire_render_automation_cards(
  bindings : @bridge.V,
  v_render_automation_cards : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_render_automation_cards.val = @bridge.value(() => {
    for
      item_183416 in @bridge.entries(
        @bridge.call(
          @bridge.environment(bindings, "document"),
          "querySelectorAll",
          [@bridge.value("[data-testid=\"automation-card-host\"]")],
        ),
      ) {
      let v_host : @bridge.V = item_183416
      let v_last : Ref[@bridge.V] = Ref(@bridge.missing)
      let mut v_state : @bridge.V = @bridge.missing
      match
        @bridge.attempt(() => {
          ({
            v_state = @bridge.call(
              @bridge.environment(bindings, "JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_host, "dataset"), "state"),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            v_state
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => continue
      }
      let v_card : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("article"),
        @bridge.value(
          "automation-card " +
          @bridge.text(
            if @bridge.truth(@bridge.get(v_state, "enabled")) {
              @bridge.value("active")
            } else {
              @bridge.value("paused")
            },
          ) +
          "",
        ),
      ])
      @bridge.put(
        @bridge.get(v_card, "dataset"),
        "automationId",
        @bridge.get(v_state, "id"),
      )
      |> ignore
      let v_header : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("automation-card-heading"),
      ])
      let v_title : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
      ])
      @bridge.call(v_title, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("strong"),
          @bridge.value(""),
          @bridge.get(v_state, "title"),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("small"),
          @bridge.value(""),
          @bridge.get(v_state, "book"),
        ]),
      ])
      |> ignore
      @bridge.call(v_header, "append", [
        v_title,
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(
            "automation-state " +
            @bridge.text(
              if @bridge.truth(@bridge.get(v_state, "enabled")) {
                @bridge.value("active")
              } else {
                @bridge.value("paused")
              },
            ) +
            "",
          ),
          if @bridge.truth(@bridge.get(v_state, "enabled")) {
            @bridge.value("Active")
          } else {
            @bridge.value("Paused")
          },
        ]),
      ])
      |> ignore
      let v_facts : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("automation-facts"),
      ])
      v_last.val = if @bridge.truth(
          @bridge.value(
            @bridge.loose_equal(
              @bridge.get(v_state, "last"),
              @bridge.null_value,
            ),
          ),
        ) {
        @bridge.value("Not run yet")
      } else {
        @bridge.value(
          "Last run at tick " + @bridge.text(@bridge.get(v_state, "last")) + "",
        )
      }
      @bridge.call(v_facts, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          @bridge.value(
            "Every " + @bridge.text(@bridge.get(v_state, "cadence")) + " ticks",
          ),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          @bridge.value(
            "Next · " + @bridge.text(@bridge.get(v_state, "next")) + "",
          ),
        ]),
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          v_last.val,
        ]),
      ])
      |> ignore
      let v_policies : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("details"),
        @bridge.value("automation-why"),
      ])
      @bridge.call(v_policies, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("summary"),
          @bridge.value(""),
          @bridge.value("Why this runs and what it may use"),
        ]),
      ])
      |> ignore
      let v_definition : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("automation-definition-list"),
      ])
      for
        item_184632 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.value("Sources"),
              @bridge.get(v_state, "sources"),
            ]),
            @bridge.list([
              @bridge.value("Review"),
              @bridge.get(v_state, "review"),
            ]),
            @bridge.list([@bridge.value("Book"), @bridge.get(v_state, "book")]),
          ]),
        ) {
        let group_184643 : @bridge.V = item_184632
        let v_label : @bridge.V = @bridge.get(group_184643, "0")
        let v_value : @bridge.V = @bridge.get(group_184643, "1")
        @bridge.call(v_definition, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            v_label,
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value(""),
            v_value,
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_policies, "append", [v_definition]) |> ignore
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("automation-card-actions"),
      ])
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("secondary-button"),
          @bridge.value("Run once now"),
          @bridge.value("run-goal"),
          @bridge.list([@bridge.get(v_state, "id")]),
          @bridge.object([
            (
              "disabled",
              @bridge.value(!@bridge.truth(@bridge.get(v_state, "enabled"))),
            ),
          ]),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("secondary-button"),
          @bridge.value("View results"),
          @bridge.value("destination"),
          @bridge.list([@bridge.value("runs")]),
        ]),
      ])
      |> ignore
      @bridge.call(v_card, "append", [
        v_header,
        @bridge.invoke(v_element.val, [
          @bridge.value("p"),
          @bridge.value("automation-purpose"),
          @bridge.get(v_state, "prompt"),
        ]),
        v_facts,
        v_policies,
        v_actions,
      ])
      |> ignore
      @bridge.call(v_host, "replaceChildren", [v_card]) |> ignore
    }
    @bridge.missing
  })
}

///|
fn wire_render_queued_followups(
  bindings : @bridge.V,
  v_render_queued_followups : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_render_queued_followups.val = @bridge.value(() => {
    let v_actions : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_composer : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value(".wiki-chat-composer")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_composer],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.method_if(
      @bridge.call(v_composer, "querySelector", [
        @bridge.value(":scope > .wiki-chat-followups"),
      ]),
      "remove",
      [],
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.get(v_feature_state.val, "queued_followups"),
              "length",
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_tray : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("section"),
      @bridge.value("wiki-chat-followups"),
    ])
    @bridge.put(
      @bridge.get(v_tray, "dataset"),
      "testid",
      @bridge.value("wiki-chat-followups"),
    )
    |> ignore
    @bridge.call(v_tray, "append", [
      @bridge.invoke(v_element.val, [
        @bridge.value("strong"),
        @bridge.value(""),
        @bridge.value("Up next"),
      ]),
    ])
    |> ignore
    for
      item_185749 in @bridge.entries(
        @bridge.call(
          @bridge.get(v_feature_state.val, "queued_followups"),
          "entries",
          [],
        ),
      ) {
      let group_185760 : @bridge.V = item_185749
      let v_index : @bridge.V = @bridge.get(group_185760, "0")
      let v_item : @bridge.V = @bridge.get(group_185760, "1")
      let v_sending : @bridge.V = @bridge.value(
        @bridge.equal(@bridge.get(v_item, "state"), @bridge.value("sending")),
      )
      let v_row : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value(
          "wiki-chat-followup" +
          @bridge.text(
            if @bridge.truth(v_sending) {
              @bridge.value(" sending")
            } else {
              @bridge.value("")
            },
          ) +
          "",
        ),
      ])
      let v_input : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("textarea"),
      ])
      @bridge.put(v_input, "value", @bridge.get(v_item, "text")) |> ignore
      @bridge.put(v_input, "rows", @bridge.value(2)) |> ignore
      @bridge.put(v_input, "disabled", v_sending) |> ignore
      @bridge.call(v_input, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value(
          "Queued follow-up " +
          @bridge.text(@bridge.add(v_index, @bridge.value(1))) +
          "",
        ),
      ])
      |> ignore
      @bridge.call(v_input, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.invoke(v_emit.val, [
            @bridge.value("followup-edit"),
            @bridge.get(v_item, "id"),
            @bridge.get(v_input, "value"),
          ])
        }),
      ])
      |> ignore
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("wiki-chat-followup-actions"),
      ])
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("icon-button"),
          @bridge.value("↑"),
          @bridge.value("followup-move"),
          @bridge.list([@bridge.get(v_item, "id"), @bridge.value("up")]),
          @bridge.object([
            (
              "disabled",
              @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            ),
            ("label", @bridge.value("Move follow-up earlier")),
          ]),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("icon-button"),
          @bridge.value("↓"),
          @bridge.value("followup-move"),
          @bridge.list([@bridge.get(v_item, "id"), @bridge.value("down")]),
          @bridge.object([
            (
              "disabled",
              @bridge.value(
                @bridge.equal(
                  v_index,
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(v_feature_state.val, "queued_followups"),
                        "length",
                      ),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ),
              ),
            ),
            ("label", @bridge.value("Move follow-up later")),
          ]),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("secondary-button"),
          if @bridge.truth(v_sending) {
            @bridge.value("Sending…")
          } else {
            @bridge.value("Send now")
          },
          @bridge.value("followup-send-now"),
          @bridge.list([@bridge.get(v_item, "id")]),
          @bridge.object([("disabled", v_sending)]),
        ]),
        @bridge.invoke(v_button.val, [
          @bridge.value("secondary-button"),
          @bridge.value("Delete"),
          @bridge.value("followup-delete"),
          @bridge.list([@bridge.get(v_item, "id")]),
          @bridge.object([("disabled", v_sending)]),
        ]),
      ])
      |> ignore
      @bridge.call(v_row, "append", [v_input, v_actions]) |> ignore
      @bridge.call(v_tray, "append", [v_row]) |> ignore
    }
    v_actions.val = @bridge.call(v_composer, "querySelector", [
      @bridge.value(":scope > .wiki-chat-actions"),
    ])
    @bridge.call(v_composer, "insertBefore", [
      v_tray,
      @bridge.alternative(v_actions.val, () => @bridge.null_value),
    ])
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_try_select_typed_location(
  bindings : @bridge.V,
  v_try_select_typed_location : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
) -> Unit {
  v_try_select_typed_location.val = @bridge.value((v_value : @bridge.V) => {
    let v_path : @bridge.V = @bridge.invoke(
      @bridge.environment(bindings, "String"),
      [
        @bridge.alternative(@bridge.get(v_value, "workspace_path"), () => {
          @bridge.value("")
        }),
      ],
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_path)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_server_state.val, "selected_document"),
              v_path,
            ),
          )
        }),
      ) {
      return @bridge.value(false)
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.call(
            @bridge.construct(@bridge.environment(bindings, "RegExp"), [
              @bridge.value("\\.pdf$"),
              @bridge.value("i"),
            ]),
            "test",
            [v_path],
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(@bridge.environment(bindings, "Number"), [
                  @bridge.get(v_value, "page"),
                ]),
                @bridge.value(0),
                ">",
              ),
            )
          },
        ),
      ) {
      let v_frame : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "document"),
        "querySelector",
        [@bridge.value("[data-testid=\"pdf-preview-frame\"]")],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(
                  @bridge.environment(bindings, "HTMLIFrameElement"),
                  "prototype",
                ),
                "isPrototypeOf",
                [v_frame],
              ),
            ),
          ),
        ) {
        return @bridge.value(false)
      }
      let v_url : @bridge.V = @bridge.construct(
        @bridge.environment(bindings, "URL"),
        [
          @bridge.get(v_frame, "src"),
          @bridge.alternative(
            @bridge.get(
              @bridge.get(
                @bridge.environment(bindings, "globalThis"),
                "location",
              ),
              "href",
            ),
            () => @bridge.value("http://127.0.0.1/"),
          ),
        ],
      )
      @bridge.put(
        v_url,
        "hash",
        @bridge.value(
          "page=" +
          @bridge.text(
            @bridge.call(@bridge.environment(bindings, "Math"), "floor", [
              @bridge.invoke(@bridge.environment(bindings, "Number"), [
                @bridge.get(v_value, "page"),
              ]),
            ]),
          ) +
          "",
        ),
      )
      |> ignore
      @bridge.put(v_frame, "src", @bridge.get(v_url, "href")) |> ignore
      @bridge.put(
        v_feature_state.val,
        "pending_source_location",
        @bridge.null_value,
      )
      |> ignore
      return @bridge.value(true)
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(@bridge.get(v_server_state.val, "office"), "path"),
            v_path,
          ),
        ),
      ) {
      return @bridge.value(false)
    }
    let v_items : @bridge.V = @bridge.alternative(
      @bridge.get(@bridge.get(v_server_state.val, "office"), "draft_items"),
      () => @bridge.list([]),
    )
    let v_index : @bridge.V = @bridge.call(v_items, "findIndex", [
      @bridge.value((v_item : @bridge.V) => {
        if @bridge.text(
            @bridge.get(@bridge.get(v_server_state.val, "office"), "kind"),
          ) ==
          "xlsx" {
          let sheet = @bridge.alternative(@bridge.get(v_value, "sheet"), () => {
            @bridge.get(v_value, "section")
          })
          let cell = @bridge.alternative(@bridge.get(v_value, "cell_range"), () => {
            @bridge.get(v_value, "anchor")
          })
          if @bridge.truth(sheet) &&
            !@bridge.equal(sheet, @bridge.get(v_item, "sheet_name")) &&
            !@bridge.equal(sheet, @bridge.get(v_item, "section")) {
            return @bridge.value(false)
          }
          return @bridge.value(
            if @bridge.truth(cell) {
              @bridge.equal(
                @bridge.get(v_item, "reference"),
                @bridge.call(
                  @bridge.call(cell, "split", [@bridge.value(":")]),
                  "at",
                  [@bridge.value(0)],
                ),
              )
            } else {
              @bridge.truth(sheet)
            },
          )
        }
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.and_then(@bridge.get(v_value, "cell_range"), () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "reference"),
                        @bridge.get(v_value, "cell_range"),
                      ),
                    )
                  }),
                  () => {
                    @bridge.and_then(@bridge.get(v_value, "anchor"), () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "reference"),
                          @bridge.get(v_value, "anchor"),
                        ),
                      )
                    })
                  },
                ),
                () => {
                  @bridge.and_then(@bridge.get(v_value, "sheet"), () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "section"),
                        @bridge.get(v_value, "sheet"),
                      ),
                    )
                  })
                },
              ),
              () => {
                @bridge.and_then(@bridge.get(v_value, "section"), () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "section"),
                      @bridge.get(v_value, "section"),
                    ),
                  )
                })
              },
            ),
            () => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.invoke(@bridge.environment(bindings, "Number"), [
                      @bridge.get(v_value, "slide"),
                    ]),
                    @bridge.value(0),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.add(
                        @bridge.invoke(
                          @bridge.environment(bindings, "Number"),
                          [@bridge.get(v_item, "section_index")],
                        ),
                        @bridge.value(1),
                      ),
                      @bridge.invoke(@bridge.environment(bindings, "Number"), [
                        @bridge.get(v_value, "slide"),
                      ]),
                    ),
                  )
                },
              )
            },
          ),
          () => {
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.invoke(@bridge.environment(bindings, "Number"), [
                    @bridge.get(v_value, "page"),
                  ]),
                  @bridge.value(0),
                  ">",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.add(
                      @bridge.invoke(@bridge.environment(bindings, "Number"), [
                        @bridge.get(v_item, "section_index"),
                      ]),
                      @bridge.value(1),
                    ),
                    @bridge.invoke(@bridge.environment(bindings, "Number"), [
                      @bridge.get(v_value, "page"),
                    ]),
                  ),
                )
              },
            )
          },
        )
      }),
    ])
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_index, @bridge.value(0), "<")),
      ) {
      return @bridge.value(false)
    }
    let sheet_control = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value("[data-sheet-selection]")],
    )
    if @bridge.truth(sheet_control) {
      @bridge.put(sheet_control, "value", v_index) |> ignore
      @bridge.call(sheet_control, "dispatchEvent", [
        @bridge.construct(@bridge.global("Event"), [
          @bridge.value("input"),
          @bridge.object([("bubbles", @bridge.value(true))]),
        ]),
      ])
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "pending_source_location",
        @bridge.null_value,
      )
      |> ignore
      return @bridge.value(true)
    }
    let v_buttons : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelectorAll",
      [@bridge.value(".wiki-office-navigation .wiki-office-nav-item")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLButtonElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [@bridge.get(v_buttons, @bridge.text(v_index))],
            ),
          ),
        ),
      ) {
      return @bridge.value(false)
    }
    @bridge.call(@bridge.get(v_buttons, @bridge.text(v_index)), "click", [])
    |> ignore
    @bridge.put(
      v_feature_state.val,
      "pending_source_location",
      @bridge.null_value,
    )
    |> ignore
    return @bridge.value(true)
  })
}

///|
fn wire_render_typed_chat_fragments(
  bindings : @bridge.V,
  v_render_typed_chat_fragments : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_try_select_typed_location : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_typed_location_label : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_scheduled_receipts : Ref[@bridge.V],
  v_scheduled_work : Ref[@bridge.V],
  v_open_current_work : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
) -> Unit {
  v_render_typed_chat_fragments.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.get(v_feature_state.val, "pending_source_location"),
      ) {
      @bridge.invoke(v_try_select_typed_location.val, [
        @bridge.get(v_feature_state.val, "pending_source_location"),
      ])
      |> ignore
    }
    let v_thread : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value("[data-testid=\"wiki-chat-thread\"]")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_thread],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    for
      item_188695 in @bridge.entries(
        @bridge.call(v_thread, "querySelectorAll", [
          @bridge.value(":scope > .wiki-chat-fragment"),
        ]),
      ) {
      let v_host : @bridge.V = item_188695
      let v_payload : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_kind : Ref[@bridge.V] = Ref(@bridge.missing)
      v_payload.val = @bridge.alternative(
        @bridge.get(@bridge.get(v_host, "dataset"), "payload"),
        () => @bridge.value(""),
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_payload.val)), () => {
            @bridge.call(
              @bridge.get(v_feature_state.val, "dismissed_fragments"),
              "has",
              [v_payload.val],
            )
          }),
        ) {
        @bridge.call(v_host, "remove", []) |> ignore
        continue
      }
      let mut v_value : @bridge.V = @bridge.missing
      match
        @bridge.attempt(() => {
          ({
            v_value = @bridge.call(
              @bridge.environment(bindings, "JSON"),
              "parse",
              [v_payload.val],
            )
            v_value
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => {
          @bridge.call(v_host, "remove", []) |> ignore
          continue
        }
      }
      v_kind.val = @bridge.alternative(
        @bridge.alternative(
          @bridge.get(@bridge.get(v_host, "dataset"), "kind"),
          () => @bridge.get(v_value, "kind"),
        ),
        () => @bridge.value(""),
      )
      @bridge.put(
        v_host,
        "className",
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_kind.val, @bridge.value("automation_suggestion")),
            ),
          ) {
          @bridge.value("wiki-chat-automation-suggestion")
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_kind.val, @bridge.value("preference_usage")),
            ),
          ) {
          @bridge.value("wiki-chat-preference-usage")
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_kind.val, @bridge.value("background_result")),
            ),
          ) {
          @bridge.value(
            "wiki-chat-background-result" +
            @bridge.text(
              if @bridge.truth(@bridge.get(v_value, "warning")) {
                @bridge.value(" warning")
              } else {
                @bridge.value("")
              },
            ) +
            "",
          )
        } else {
          @bridge.value(
            "wiki-chat-reference " +
            @bridge.text(
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_kind.val, @bridge.value("artifact_ref")),
                  ),
                ) {
                @bridge.value("artifact")
              } else {
                @bridge.value("source")
              },
            ) +
            "",
          )
        },
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_kind.val, @bridge.value("source_ref"))),
        ) {
        let v_path : @bridge.V = @bridge.invoke(
          @bridge.environment(bindings, "String"),
          [
            @bridge.alternative(@bridge.get(v_value, "workspace_path"), () => {
              @bridge.value("")
            }),
          ],
        )
        let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
        ])
        @bridge.call(v_copy, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              @bridge.alternative(
                @bridge.alternative(@bridge.get(v_value, "label"), () => {
                  @bridge.call(
                    @bridge.call(v_path, "split", [@bridge.value("/")]),
                    "pop",
                    [],
                  )
                }),
                () => {
                  @bridge.invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value("Source"),
                  ])
                },
              ),
            ]),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.call(
              @bridge.call(
                @bridge.list([
                  v_path,
                  @bridge.invoke(v_typed_location_label.val, [v_value]),
                ]),
                "filter",
                [@bridge.environment(bindings, "Boolean")],
              ),
              "join",
              [@bridge.value(" · ")],
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_host, "replaceChildren", [
          v_copy,
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            @bridge.value("Open exact location"),
            @bridge.value("typed-source"),
            @bridge.list([v_payload.val]),
            @bridge.object([("disabled", @bridge.value(!@bridge.truth(v_path)))]),
          ]),
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_kind.val, @bridge.value("artifact_ref")),
          ),
        ) {
        let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
        v_path.val = @bridge.invoke(@bridge.environment(bindings, "String"), [
          @bridge.alternative(
            @bridge.alternative(@bridge.get(v_value, "path"), () => {
              @bridge.get(v_value, "workspace_path")
            }),
            () => @bridge.value(""),
          ),
        ])
        let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
        ])
        @bridge.call(v_copy, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              @bridge.alternative(
                @bridge.call(
                  @bridge.call(v_path.val, "split", [@bridge.value("/")]),
                  "pop",
                  [],
                ),
                () => {
                  @bridge.invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value("Generated artifact"),
                  ])
                },
              ),
            ]),
          ]),
          @bridge.invoke(v_element.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.alternative(@bridge.get(v_value, "mime_type"), () => {
              @bridge.value("Generated file")
            }),
          ]),
        ])
        |> ignore
        @bridge.call(v_host, "replaceChildren", [
          v_copy,
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            @bridge.value("Open"),
            @bridge.value("typed-artifact"),
            @bridge.list([v_payload.val]),
            @bridge.object([
              ("disabled", @bridge.value(!@bridge.truth(v_path.val))),
            ]),
          ]),
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_kind.val, @bridge.value("background_result")),
          ),
        ) {
        let v_copy : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
        ])
        @bridge.call(v_copy, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              if @bridge.truth(@bridge.get(v_value, "warning")) {
                @bridge.value("Background check needs attention")
              } else {
                @bridge.value("Background check completed")
              },
            ]),
          ]),
        ])
        |> ignore
        if @bridge.truth(@bridge.get(v_value, "summary")) {
          @bridge.call(v_copy, "append", [
            @bridge.invoke(@bridge.get(bindings, "userContent"), [
              @bridge.invoke(v_element.val, [
                @bridge.value("p"),
                @bridge.value(""),
                @bridge.get(v_value, "summary"),
              ]),
            ]),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(@bridge.get(v_value, "run_id"), () => {
              @bridge.get(v_value, "decision")
            }),
          ) {
          let v_details : @bridge.V = @bridge.invoke(v_element.val, [
            @bridge.value("details"),
          ])
          @bridge.call(v_details, "append", [
            @bridge.invoke(v_element.val, [
              @bridge.value("summary"),
              @bridge.value(""),
              @bridge.invoke(@bridge.get(bindings, "uiText"), [
                @bridge.value("Run details"),
              ]),
            ]),
          ])
          |> ignore
          if @bridge.truth(@bridge.get(v_value, "decision")) {
            @bridge.call(v_details, "append", [
              @bridge.invoke(v_element.val, [
                @bridge.value("span"),
                @bridge.value(""),
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.get(v_value, "decision"),
                ]),
              ]),
            ])
            |> ignore
          }
          if @bridge.truth(@bridge.get(v_value, "run_id")) {
            @bridge.call(v_details, "append", [
              @bridge.invoke(@bridge.get(bindings, "userContent"), [
                @bridge.invoke(v_element.val, [
                  @bridge.value("small"),
                  @bridge.value(""),
                  @bridge.get(v_value, "run_id"),
                ]),
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_copy, "append", [v_details]) |> ignore
        }
        let v_open : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          @bridge.value("secondary-button"),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            if @bridge.truth(@bridge.get(v_value, "path")) {
              @bridge.value("Open result")
            } else {
              @bridge.value("View work")
            },
          ]),
        ])
        @bridge.put(
          v_open,
          "onclick",
          @bridge.value(() => {
            let v_related : @bridge.V = @bridge.invoke(
              @bridge.get(bindings, "resultBundles"),
              [
                v_server_state.val,
                @bridge.invoke(v_current_threads.val, []),
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(
                      @bridge.environment(bindings, "Array"),
                      "from",
                      [@bridge.invoke(v_scheduled_receipts.val, [])],
                    ),
                    @bridge.list([v_value]),
                  ]),
                ),
                @bridge.alternative(
                  @bridge.get(v_scheduled_work.val, "schedules"),
                  () => @bridge.list([]),
                ),
              ],
            )
            let v_item : @bridge.V = @bridge.call(v_related, "find", [
              @bridge.value((v_b : @bridge.V) => {
                if @bridge.truth(@bridge.get(v_value, "goal_id")) {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_b, "goal_id"),
                      @bridge.get(v_value, "goal_id"),
                    ),
                  )
                } else {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_b, "run_id"),
                      @bridge.get(v_value, "run_id"),
                    ),
                  )
                }
              }),
            ])
            if @bridge.truth(v_item) {
              @bridge.invoke(v_open_current_work.val, [
                @bridge.object([
                  ("kind", @bridge.value("result")),
                  ("pending", @bridge.get(v_item, "attention")),
                  ("item", v_item),
                ]),
              ])
              |> ignore
            } else {
              @bridge.invoke(v_emit.val, [
                @bridge.value("toolbox-tab"),
                @bridge.value("results"),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.call(v_host, "replaceChildren", [v_copy, v_open]) |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_kind.val, @bridge.value("preference_usage")),
          ),
        ) {
        let v_count : Ref[@bridge.V] = Ref(@bridge.missing)
        v_count.val = @bridge.call(
          @bridge.environment(bindings, "Math"),
          "max",
          [
            @bridge.value(0),
            @bridge.alternative(
              @bridge.invoke(@bridge.environment(bindings, "Number"), [
                @bridge.get(v_value, "count"),
              ]),
              () => @bridge.value(0),
            ),
          ],
        )
        let v_review : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("button"),
          @bridge.value("secondary-button"),
          @bridge.value("Review"),
        ])
        @bridge.put(
          v_review,
          "onclick",
          @bridge.value(() => {
            @bridge.put(
              v_feature_state.val,
              "used_rule_ids",
              if @bridge.truth(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [@bridge.get(v_value, "ids")],
                  ),
                ) {
                @bridge.get(v_value, "ids")
              } else {
                @bridge.list([])
              },
            )
            |> ignore
            @bridge.invoke(v_emit.val, [
              @bridge.value("toolbox-tab"),
              @bridge.value("preferences"),
            ])
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.call(v_host, "replaceChildren", [
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value(""),
            @bridge.add(
              @bridge.add(
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.value("Preferences included"),
                ]),
                @bridge.value(" · "),
              ),
              v_count.val,
            ),
          ]),
          v_review,
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(v_kind.val, @bridge.value("automation_suggestion")),
          ),
        ) {
        let v_facts : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("wiki-chat-automation-facts"),
        ])
        @bridge.call(v_facts, "append", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("span"),
              @bridge.value(""),
              @bridge.add(
                @bridge.add(
                  @bridge.invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value("Reads"),
                  ]),
                  @bridge.value(" · "),
                ),
                @bridge.alternative(@bridge.get(v_value, "reads"), () => {
                  @bridge.invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value("Only the selected workspace material"),
                  ])
                }),
              ),
            ]),
          ]),
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("span"),
              @bridge.value(""),
              @bridge.add(
                @bridge.add(
                  @bridge.invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value("Cadence"),
                  ]),
                  @bridge.value(" · "),
                ),
                @bridge.alternative(@bridge.get(v_value, "cadence"), () => {
                  @bridge.invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value("As requested"),
                  ])
                }),
              ),
            ]),
          ]),
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("span"),
              @bridge.value(""),
              @bridge.add(
                @bridge.add(
                  @bridge.invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value("Notify"),
                  ]),
                  @bridge.value(" · "),
                ),
                @bridge.alternative(@bridge.get(v_value, "notify_when"), () => {
                  @bridge.invoke(@bridge.get(bindings, "uiText"), [
                    @bridge.value("Only when your attention is required"),
                  ])
                }),
              ),
            ]),
          ]),
        ])
        |> ignore
        let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("wiki-chat-reference-actions"),
        ])
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_button.val, [
            @bridge.value("primary-button"),
            @bridge.value("Confirm"),
            @bridge.value("typed-automation-confirm"),
            @bridge.list([v_payload.val]),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("secondary-button"),
            @bridge.value("Not now"),
            @bridge.value("typed-automation-dismiss"),
            @bridge.list([v_payload.val]),
          ]),
        ])
        |> ignore
        @bridge.call(v_host, "replaceChildren", [
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              @bridge.alternative(@bridge.get(v_value, "title"), () => {
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.value("Repeat this work?"),
                ])
              }),
            ]),
          ]),
          @bridge.invoke(@bridge.get(bindings, "userContent"), [
            @bridge.invoke(v_element.val, [
              @bridge.value("p"),
              @bridge.value(""),
              @bridge.alternative(@bridge.get(v_value, "summary"), () => {
                @bridge.invoke(@bridge.get(bindings, "uiText"), [
                  @bridge.value(
                    "MoonDesk can run this quietly in the background.",
                  ),
                ])
              }),
            ]),
          ]),
          v_facts,
          v_actions,
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
}

///|
fn wire_render_document_map(
  bindings : @bridge.V,
  v_render_document_map : Ref[@bridge.V],
  v_review_markers : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_render_document_map.val = @bridge.value((v_state : @bridge.V) => {
    let v_viewer : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value(".wiki-document-viewer")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_viewer],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.method_if(
      @bridge.call(v_viewer, "querySelector", [
        @bridge.value(":scope > .document-review-map"),
      ]),
      "remove",
      [],
    )
    |> ignore
    if @bridge.truth(
        @bridge.call(v_viewer, "querySelector", [
          @bridge.value(
            "[data-testid=\"wiki-docx-document\"], [data-testid=\"office-pptx-preview\"]",
          ),
        ]),
      ) {
      return @bridge.missing
    }
    let v_markers : @bridge.V = @bridge.invoke(v_review_markers.val, [v_state])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_markers, "length"))),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_state, "selected_document")),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_open : @bridge.V = @bridge.call(v_markers, "filter", [
      @bridge.value((v_marker : @bridge.V) => {
        @bridge.value(!@bridge.truth(@bridge.get(v_marker, "reviewed")))
      }),
    ])
    let v_rail : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("aside"),
      @bridge.value("document-review-map"),
    ])
    @bridge.put(
      @bridge.get(v_rail, "dataset"),
      "testid",
      @bridge.value("document-review-map"),
    )
    |> ignore
    @bridge.call(v_rail, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Document review map"),
    ])
    |> ignore
    let v_header : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("document-review-map-header"),
      @bridge.value("" + @bridge.text(@bridge.get(v_open, "length")) + " open"),
      @bridge.value("toolbox-tab"),
      @bridge.list([@bridge.value("review")]),
      @bridge.object([("label", @bridge.value("Open document review map"))]),
    ])
    @bridge.call(v_rail, "append", [v_header]) |> ignore
    let v_dots : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-review-map-dots"),
    ])
    for
      item_194013 in @bridge.entries(
        @bridge.call(v_markers, "slice", [@bridge.value(0), @bridge.value(10)]),
      ) {
      let v_marker : @bridge.V = item_194013
      @bridge.call(v_dots, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value(
            "document-review-map-dot " +
            @bridge.text(@bridge.get(v_marker, "type")) +
            "" +
            @bridge.text(
              if @bridge.truth(@bridge.get(v_marker, "reviewed")) {
                @bridge.value(" reviewed")
              } else {
                @bridge.value("")
              },
            ) +
            "",
          ),
          @bridge.value(""),
          @bridge.value("jump-marker"),
          @bridge.list([@bridge.get(v_marker, "anchor")]),
          @bridge.object([
            (
              "label",
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_marker, "title")) +
                ". " +
                @bridge.text(@bridge.get(v_marker, "detail")) +
                "",
              ),
            ),
            ("title", @bridge.get(v_marker, "title")),
          ]),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_rail, "append", [v_dots]) |> ignore
    @bridge.call(v_viewer, "append", [v_rail]) |> ignore
    @bridge.missing
  })
}

///|
fn wire_enhance_chat_messages(
  bindings : @bridge.V,
  v_enhance_chat_messages : Ref[@bridge.V],
  v_chat_enhancement_signatures : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
  v_utility_button : Ref[@bridge.V],
  v_source_entries : Ref[@bridge.V],
) -> Unit {
  v_enhance_chat_messages.val = @bridge.value((v_state : @bridge.V) => {
    let v_thread : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value("[data-testid=\"wiki-chat-thread\"]")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_thread],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_nodes : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "Array"),
      "from",
      [
        @bridge.call(v_thread, "querySelectorAll", [
          @bridge.value(":scope > .wiki-chat-message"),
        ]),
      ],
    )
    let v_entries : @bridge.V = @bridge.call(
      @bridge.alternative(@bridge.get(v_state, "chat"), () => @bridge.list([])),
      "filter",
      [
        @bridge.value((v_entry : @bridge.V) => {
          @bridge.and_then(
            @bridge.call(
              @bridge.invoke(@bridge.environment(bindings, "String"), [
                @bridge.alternative(@bridge.get(v_entry, "content"), () => {
                  @bridge.value("")
                }),
              ]),
              "trim",
              [],
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("source_ref"),
                      @bridge.value("artifact_ref"),
                      @bridge.value("automation_suggestion"),
                      @bridge.value("preference_usage"),
                      @bridge.value("background_result"),
                    ]),
                    "includes",
                    [@bridge.get(v_entry, "role")],
                  ),
                ),
              )
            },
          )
        }),
      ],
    )
    for item_194805 in @bridge.entries(@bridge.call(v_nodes, "entries", [])) {
      let group_194816 : @bridge.V = item_194805
      let v_index : @bridge.V = @bridge.get(group_194816, "0")
      let v_node : @bridge.V = @bridge.get(group_194816, "1")
      let v_entry : @bridge.V = @bridge.get(v_entries, @bridge.text(v_index))
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_entry)), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_entry, "role"),
                  @bridge.value("user"),
                ),
              )
            }),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_entry, "role"),
                  @bridge.value("assistant-stream"),
                ),
              )
            },
          ),
        ) {
        continue
      }
      let v_signature : @bridge.V = @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_entry, "role")) +
        ":" +
        @bridge.text(
          @bridge.get(
            @bridge.invoke(@bridge.environment(bindings, "String"), [
              @bridge.alternative(@bridge.get(v_entry, "content"), () => {
                @bridge.value("")
              }),
            ]),
            "length",
          ),
        ) +
        ":" +
        @bridge.text(
          @bridge.call(
            @bridge.invoke(@bridge.environment(bindings, "String"), [
              @bridge.alternative(@bridge.get(v_entry, "content"), () => {
                @bridge.value("")
              }),
            ]),
            "slice",
            [@bridge.value(-@bridge.number(@bridge.value(64)))],
          ),
        ) +
        "",
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.call(v_chat_enhancement_signatures.val, "get", [v_node]),
                v_signature,
              ),
            ),
            () => {
              @bridge.call(v_node, "querySelector", [
                @bridge.value(":scope > .workspace-answer-actions"),
              ])
            },
          ),
        ) {
        continue
      }
      @bridge.call(v_chat_enhancement_signatures.val, "set", [
        v_node, v_signature,
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_node, "dataset"),
        "messageIndex",
        @bridge.invoke(@bridge.environment(bindings, "String"), [v_index]),
      )
      |> ignore
      @bridge.method_if(
        @bridge.call(v_node, "querySelector", [
          @bridge.value(":scope > .workspace-answer-actions"),
        ]),
        "remove",
        [],
      )
      |> ignore
      @bridge.method_if(
        @bridge.call(v_node, "querySelector", [
          @bridge.value(":scope > .workspace-answer-citations"),
        ]),
        "remove",
        [],
      )
      |> ignore
      let v_actions : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("div"),
        @bridge.value("workspace-answer-actions"),
      ])
      let v_encoded : @bridge.V = @bridge.invoke(
        @bridge.environment(bindings, "encodeURIComponent"),
        [@bridge.get(v_entry, "content")],
      )
      let v_docx_host : @bridge.V = @bridge.call(
        @bridge.environment(bindings, "document"),
        "querySelector",
        [@bridge.value("[data-testid=\"wiki-docx-document\"]")],
      )
      let v_code_regex : @bridge.V = @bridge.construct(
        @bridge.environment(bindings, "RegExp"),
        [
          @bridge.value("```(?:docx-ops|pptx-ops|json)?\\s*\\n([\\s\\S]*?)```"),
          @bridge.value("gi"),
        ],
      )
      let mut v_ops_match : @bridge.V = @bridge.missing
      while @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  {
                    v_ops_match = @bridge.call(v_code_regex, "exec", [
                      @bridge.invoke(@bridge.environment(bindings, "String"), [
                        @bridge.alternative(@bridge.get(v_entry, "content"), () => {
                          @bridge.value("")
                        }),
                      ]),
                    ])
                    v_ops_match
                  },
                  @bridge.null_value,
                ),
              ),
            ) {
        let mut should_continue_195836 = false
        let mut should_break_195836 = false
        match
          @bridge.attempt(() => {
            let v_parsed_ops : @bridge.V = @bridge.call(
              @bridge.environment(bindings, "JSON"),
              "parse",
              [
                @bridge.call(
                  @bridge.get(v_ops_match, @bridge.text(@bridge.value(1))),
                  "trim",
                  [],
                ),
              ],
            )
            let v_ops_list : @bridge.V = if @bridge.truth(
                @bridge.call(
                  @bridge.environment(bindings, "Array"),
                  "isArray",
                  [@bridge.get(v_parsed_ops, "ops")],
                ),
              ) {
              @bridge.get(v_parsed_ops, "ops")
            } else if @bridge.truth(
                @bridge.and_then(
                  @bridge.call(
                    @bridge.environment(bindings, "Array"),
                    "isArray",
                    [v_parsed_ops],
                  ),
                  () => {
                    @bridge.get(
                      @bridge.get(v_parsed_ops, @bridge.text(@bridge.value(0))),
                      "op",
                    )
                  },
                ),
              ) {
              v_parsed_ops
            } else {
              @bridge.null_value
            }
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_ops_list)), () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_ops_list, "length")),
                  )
                }),
              ) {
              should_continue_195836 = true
              return None
            }
            let v_first_op : @bridge.V = @bridge.invoke(
              @bridge.environment(bindings, "String"),
              [
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(v_ops_list, @bridge.text(@bridge.value(0))),
                    "op",
                  ),
                  () => @bridge.value(""),
                ),
              ],
            )
            let v_is_pptx : @bridge.V = @bridge.alternative(
              @bridge.invoke(@bridge.environment(bindings, "Boolean"), [
                @bridge.get(v_parsed_ops, "template_path"),
              ]),
              () => {
                @bridge.call(
                  @bridge.list([
                    @bridge.value("clone_slide"),
                    @bridge.value("delete_slide"),
                    @bridge.value("reorder_slides"),
                    @bridge.value("replace_shape_text"),
                    @bridge.value("set_notes"),
                  ]),
                  "includes",
                  [v_first_op],
                )
              },
            )
            if @bridge.truth(v_is_pptx) {
              let v_label : @bridge.V = if @bridge.truth(
                  @bridge.get(v_parsed_ops, "template_path"),
                ) {
                @bridge.value("Create Presentation")
              } else {
                @bridge.value("Apply to Slides")
              }
              @bridge.call(v_actions, "append", [
                @bridge.invoke(v_button.val, [
                  @bridge.value("answer-action primary"),
                  v_label,
                  @bridge.value("apply-pptx-ops"),
                  @bridge.list([
                    @bridge.invoke(
                      @bridge.environment(bindings, "encodeURIComponent"),
                      [
                        @bridge.call(
                          @bridge.environment(bindings, "JSON"),
                          "stringify",
                          [
                            @bridge.object([
                              (
                                "template_path",
                                @bridge.alternative(
                                  @bridge.get(v_parsed_ops, "template_path"),
                                  () => @bridge.value(""),
                                ),
                              ),
                              (
                                "output_path",
                                @bridge.alternative(
                                  @bridge.get(v_parsed_ops, "output_path"),
                                  () => @bridge.value(""),
                                ),
                              ),
                              ("ops", v_ops_list),
                            ]),
                          ],
                        ),
                      ],
                    ),
                  ]),
                ]),
              ])
              |> ignore
              should_break_195836 = true
              return None
            }
            if @bridge.truth(v_docx_host) {
              @bridge.call(v_actions, "append", [
                @bridge.invoke(v_button.val, [
                  @bridge.value("answer-action primary"),
                  @bridge.value("Apply to Word"),
                  @bridge.value("apply-docx-ops"),
                  @bridge.list([
                    @bridge.invoke(
                      @bridge.environment(bindings, "encodeURIComponent"),
                      [
                        @bridge.call(
                          @bridge.environment(bindings, "JSON"),
                          "stringify",
                          [v_ops_list],
                        ),
                      ],
                    ),
                  ]),
                ]),
              ])
              |> ignore
              should_break_195836 = true
              return None
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        if should_continue_195836 {
          continue
        }
        if should_break_195836 {
          break
        }
      }
      let v_entry_status : @bridge.V = @bridge.get(v_entry, "status")
      let v_entry_body : String = @bridge.text(@bridge.get(v_entry, "text")) +
        " " +
        @bridge.text(@bridge.get(v_entry, "content")) +
        " " +
        @bridge.text(@bridge.get(v_node, "textContent"))
      let v_is_failed : Bool = @bridge.text(v_entry_status) == "failed" ||
        @bridge.text(v_entry_status) == "error" ||
        v_entry_body.contains("temporarily unavailable") ||
        v_entry_body.contains("could not complete the request")
      if v_is_failed {
        @bridge.call(@bridge.get(v_node, "classList"), "add", [
          @bridge.value("failed"),
        ])
        |> ignore
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_utility_button.val, [
            @bridge.value("refresh"),
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Try another version"),
            ]),
            @bridge.value("try-another"),
            @bridge.list([v_encoded]),
          ]),
        ])
        |> ignore
      } else {
        @bridge.call(v_actions, "append", [
          @bridge.invoke(v_utility_button.val, [
            @bridge.value("copy"),
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Copy answer as Markdown"),
            ]),
            @bridge.value("copy-answer"),
            @bridge.list([v_encoded]),
          ]),
          @bridge.invoke(v_utility_button.val, [
            @bridge.value("pin"),
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Pin answer to synthesis"),
            ]),
            @bridge.value("pin-answer"),
            @bridge.list([v_encoded]),
          ]),
          @bridge.invoke(v_utility_button.val, [
            @bridge.value("refresh"),
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Try another version"),
            ]),
            @bridge.value("try-another"),
            @bridge.list([v_encoded]),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("answer-action"),
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Use in document"),
            ]),
            @bridge.value("use-answer"),
            @bridge.list([v_encoded]),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("answer-action"),
            @bridge.invoke(@bridge.get(bindings, "uiText"), [
              @bridge.value("Teach this book"),
            ]),
            @bridge.value("teach-answer"),
            @bridge.list([v_encoded]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_node, "append", [v_actions]) |> ignore
      let v_citations : @bridge.V = @bridge.invoke(v_source_entries.val, [
        {
          let object_197523 = @bridge.object([])
          @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
            object_197523, v_state,
          ])
          |> ignore
          @bridge.put(object_197523, "chat", @bridge.list([v_entry])) |> ignore
          object_197523
        },
      ])
      if @bridge.truth(@bridge.get(v_citations, "length")) {
        let v_list : @bridge.V = @bridge.invoke(v_element.val, [
          @bridge.value("div"),
          @bridge.value("workspace-answer-citations"),
        ])
        @bridge.call(v_list, "append", [
          @bridge.invoke(v_element.val, [
            @bridge.value("span"),
            @bridge.value(""),
            @bridge.value("Sources"),
          ]),
        ])
        |> ignore
        for
          item_197700 in @bridge.entries(
            @bridge.call(v_citations, "slice", [
              @bridge.value(0),
              @bridge.value(8),
            ]),
          ) {
          let v_source : @bridge.V = item_197700
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_source, "type"),
                  @bridge.value("web"),
                ),
              ),
            ) {
            let v_link : @bridge.V = @bridge.invoke(v_element.val, [
              @bridge.value("a"),
              @bridge.value("citation-chip"),
              @bridge.get(v_source, "label"),
            ])
            @bridge.put(v_link, "href", @bridge.get(v_source, "value"))
            |> ignore
            @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
            @bridge.put(v_link, "rel", @bridge.value("noreferrer")) |> ignore
            @bridge.call(v_list, "append", [v_link]) |> ignore
          } else {
            @bridge.call(v_list, "append", [
              @bridge.invoke(v_button.val, [
                @bridge.value("citation-chip"),
                @bridge.get(v_source, "label"),
                @bridge.value("open-path"),
                @bridge.list([@bridge.get(v_source, "value")]),
              ]),
            ])
            |> ignore
          }
        }
        @bridge.call(v_node, "append", [v_list]) |> ignore
      }
    }
    @bridge.missing
  })
}

///|
fn wire_selection_anchor_from_target(
  bindings : @bridge.V,
  v_selection_anchor_from_target : Ref[@bridge.V],
  v_bounded_text : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
) -> Unit {
  v_selection_anchor_from_target.val = @bridge.value((
    v_target : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_selected_text : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("")
    })
    let v_node : @bridge.V = if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.environment(bindings, "Element"), "prototype"),
          "isPrototypeOf",
          [v_target],
        ),
      ) {
      @bridge.call(v_target, "closest", [
        @bridge.value("[data-document-anchor]"),
      ])
    } else {
      @bridge.null_value
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_node],
            ),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    let v_text : @bridge.V = @bridge.invoke(v_bounded_text.val, [
      @bridge.alternative(
        @bridge.alternative(v_selected_text, () => {
          @bridge.get(v_node, "textContent")
        }),
        () => @bridge.value(""),
      ),
      @bridge.value(2400),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_text))) {
      return @bridge.null_value
    }
    return @bridge.object([
      (
        "path",
        @bridge.alternative(
          @bridge.get(v_server_state.val, "selected_document"),
          () => @bridge.value(""),
        ),
      ),
      (
        "index",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_node, "dataset"), "documentAnchor"),
          () => @bridge.value(""),
        ),
      ),
      (
        "kind",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_node, "dataset"), "anchorKind"),
          () => @bridge.value("text"),
        ),
      ),
      (
        "section",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_node, "dataset"), "anchorSection"),
          () => @bridge.value(""),
        ),
      ),
      (
        "reference",
        @bridge.alternative(
          @bridge.get(@bridge.get(v_node, "dataset"), "anchorReference"),
          () => @bridge.value(""),
        ),
      ),
      ("text", v_text),
    ])
  })
}

///|
fn wire_capture_document_selection(
  bindings : @bridge.V,
  v_capture_document_selection : Ref[@bridge.V],
  v_selection_anchor_from_target : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
) -> Unit {
  v_capture_document_selection.val = @bridge.value((
    v_event : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_use_whole_anchor : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    let v_selection : @bridge.V = @bridge.method_if(
      @bridge.environment(bindings, "globalThis"),
      "getSelection",
      [],
    )
    let v_selected_text : @bridge.V = @bridge.alternative(
      @bridge.method_if(
        @bridge.method_if(v_selection, "toString", []),
        "trim",
        [],
      ),
      () => @bridge.value(""),
    )
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_use_whole_anchor)), () => {
          @bridge.value(!@bridge.truth(v_selected_text))
        }),
      ) {
      return @bridge.missing
    }
    let v_anchor : @bridge.V = @bridge.invoke(
      v_selection_anchor_from_target.val,
      [
        @bridge.get(v_event, "target"),
        if @bridge.truth(v_use_whole_anchor) {
          @bridge.value("")
        } else {
          v_selected_text
        },
      ],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_anchor))) {
      return @bridge.missing
    }
    @bridge.put(v_feature_state.val, "active_anchor", v_anchor) |> ignore
    @bridge.put(
      v_feature_state.val,
      "selection_toolbar",
      @bridge.object([
        (
          "x",
          @bridge.call(@bridge.environment(bindings, "Math"), "min", [
            @bridge.alternative(@bridge.get(v_event, "clientX"), () => {
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.environment(bindings, "globalThis"),
                    "innerWidth",
                  ),
                ) /
                @bridge.number(@bridge.value(2)),
              )
            }),
            @bridge.value(
              @bridge.number(
                @bridge.get(
                  @bridge.environment(bindings, "globalThis"),
                  "innerWidth",
                ),
              ) -
              @bridge.number(@bridge.value(260)),
            ),
          ]),
        ),
        (
          "y",
          @bridge.call(@bridge.environment(bindings, "Math"), "min", [
            @bridge.alternative(@bridge.get(v_event, "clientY"), () => {
              @bridge.value(140)
            }),
            @bridge.value(
              @bridge.number(
                @bridge.get(
                  @bridge.environment(bindings, "globalThis"),
                  "innerHeight",
                ),
              ) -
              @bridge.number(@bridge.value(90)),
            ),
          ]),
        ),
      ]),
    )
    |> ignore
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
}

///|
fn wire_render_selection_toolbar(
  bindings : @bridge.V,
  v_render_selection_toolbar : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_button : Ref[@bridge.V],
) -> Unit {
  v_render_selection_toolbar.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(v_feature_state.val, "selection_toolbar"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_feature_state.val, "active_anchor")),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    let v_toolbar : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("document-selection-toolbar"),
    ])
    @bridge.put(
      @bridge.get(v_toolbar, "dataset"),
      "testid",
      @bridge.value("document-selection-toolbar"),
    )
    |> ignore
    @bridge.call(v_toolbar, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("toolbar"),
    ])
    |> ignore
    @bridge.call(v_toolbar, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Ask MoonDesk about selection"),
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_toolbar, "style"),
      "left",
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.call(@bridge.environment(bindings, "Math"), "max", [
            @bridge.value(12),
            @bridge.get(
              @bridge.get(v_feature_state.val, "selection_toolbar"),
              "x",
            ),
          ]),
        ) +
        "px",
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_toolbar, "style"),
      "top",
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.call(@bridge.environment(bindings, "Math"), "max", [
            @bridge.value(12),
            @bridge.get(
              @bridge.get(v_feature_state.val, "selection_toolbar"),
              "y",
            ),
          ]),
        ) +
        "px",
      ),
    )
    |> ignore
    for
      item_199798 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value("ask"), @bridge.value("Ask")]),
          @bridge.list([@bridge.value("explain"), @bridge.value("Explain")]),
          @bridge.list([@bridge.value("check"), @bridge.value("Check")]),
          @bridge.list([@bridge.value("improve"), @bridge.value("Improve")]),
          @bridge.list([@bridge.value("source"), @bridge.value("Use as source")]),
          @bridge.list([@bridge.value("comment"), @bridge.value("Comment")]),
        ]),
      ) {
      let group_199809 : @bridge.V = item_199798
      let v_id : @bridge.V = @bridge.get(group_199809, "0")
      let v_label : @bridge.V = @bridge.get(group_199809, "1")
      @bridge.call(v_toolbar, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("selection-action"),
          v_label,
          @bridge.value("selection-action"),
          @bridge.list([v_id]),
        ]),
      ])
      |> ignore
    }
    return v_toolbar
  })
}

///|
fn wire_render(
  bindings : @bridge.V,
  v_render : Ref[@bridge.V],
  v_root_selector : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_version_target : Ref[@bridge.V],
  v_version_focus : Ref[@bridge.V],
  v_local_tool_view : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_chat_projection_ready : Ref[@bridge.V],
  v_project_chat_from_dom : Ref[@bridge.V],
  v_chat_projection_fingerprint : Ref[@bridge.V],
  v_book_work_origins : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_draft_task_id : Ref[@bridge.V],
  v_pending_task_transition : Ref[@bridge.V],
  v_book_panels : Ref[@bridge.V],
  v_last_thread_persistence_fingerprint : Ref[@bridge.V],
  v_pending_task_scroll : Ref[@bridge.V],
  v_document_table_runtime : Ref[@bridge.V],
  v_document_table_promise : Ref[@bridge.V],
  v_captured_learning : Ref[@bridge.V],
  v_captured_learning_is_current : Ref[@bridge.V],
  v_load_queued_followups : Ref[@bridge.V],
  v_schedule_scope : Ref[@bridge.V],
  v_load_document_automation_results : Ref[@bridge.V],
  v_load_server_threads : Ref[@bridge.V],
  v_maybe_restore_current_thread : Ref[@bridge.V],
  v_persist_current_thread : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
  v_persist_office_history : Ref[@bridge.V],
  v_remember_visit : Ref[@bridge.V],
  v_current_work_rows : Ref[@bridge.V],
  v_open_current_work : Ref[@bridge.V],
  v_is_living_artifact_path : Ref[@bridge.V],
  v_ensure_living_artifact_runtime : Ref[@bridge.V],
  v_local_tool_position : Ref[@bridge.V],
  v_conversation_conflicts : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_restore_task : Ref[@bridge.V],
  v_render_search : Ref[@bridge.V],
  v_render_synthesis : Ref[@bridge.V],
  v_render_captured_learning : Ref[@bridge.V],
  v_render_toolbox : Ref[@bridge.V],
  v_restore_local_tool_position : Ref[@bridge.V],
  v_render_selection_toolbar : Ref[@bridge.V],
  v_render_office_reviews : Ref[@bridge.V],
  v_render_automation_cards : Ref[@bridge.V],
  v_render_queued_followups : Ref[@bridge.V],
  v_render_typed_chat_fragments : Ref[@bridge.V],
  v_task_is_busy : Ref[@bridge.V],
  v_should_auto_send_followup : Ref[@bridge.V],
  v_maybe_send_next_followup : Ref[@bridge.V],
  v_render_document_map : Ref[@bridge.V],
  v_enhance_chat_messages : Ref[@bridge.V],
  v_render_task_outputs : Ref[@bridge.V],
  v_render_task_schedule_summary : Ref[@bridge.V],
) -> Unit {
  v_render.val = @bridge.value(() => {
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_root : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [v_root_selector.val],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.environment(bindings, "HTMLElement"),
                "prototype",
              ),
              "isPrototypeOf",
              [v_root],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let mut v_next_server_state : @bridge.V = @bridge.missing
    match
      @bridge.attempt(() => {
        ({
          v_next_server_state = @bridge.call(
            @bridge.environment(bindings, "JSON"),
            "parse",
            [
              @bridge.alternative(
                @bridge.get(@bridge.get(v_root, "dataset"), "state"),
                () => @bridge.value("{}"),
              ),
            ],
          )
          v_next_server_state
        })
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.missing
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_server_state.val, "workspace_id"),
                  @bridge.get(v_next_server_state, "workspace_id"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_server_state.val, "selected_document"),
                    @bridge.get(v_next_server_state, "selected_document"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_server_state.val, "opened_source"),
                  @bridge.get(v_next_server_state, "opened_source"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_next_server_state, "editing_document"),
                @bridge.get(v_server_state.val, "editing_document"),
              ),
            )
          },
        ),
      ) {
      ({
        v_version_target.val = @bridge.null_value
        v_version_target.val
      })
      |> ignore
      ({
        v_version_focus.val = @bridge.null_value
        v_version_focus.val
      })
      |> ignore
      if @bridge.truth(
          @bridge.method_if(
            @bridge.get(v_local_tool_view.val, "key"),
            "includes",
            [@bridge.value("\"versions\"")],
          ),
        ) {
        ({
          v_local_tool_view.val = @bridge.null_value
          v_local_tool_view.val
        })
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_feature_state.val, "toolbox_tab"),
              @bridge.value("versions"),
            ),
          ),
        ) {
        @bridge.put(v_feature_state.val, "toolbox_open", @bridge.value(false))
        |> ignore
      }
    }
    let v_same_task : @bridge.V = @bridge.and_then(
      @bridge.value(
        @bridge.equal(
          @bridge.get(v_server_state.val, "workspace_id"),
          @bridge.get(v_next_server_state, "workspace_id"),
        ),
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_server_state.val, "task_id"),
            @bridge.get(v_next_server_state, "task_id"),
          ),
        )
      },
    )
    let v_previous_chat : @bridge.V = if @bridge.truth(
        @bridge.and_then(v_same_task, () => {
          @bridge.call(@bridge.environment(bindings, "Array"), "isArray", [
            @bridge.get(v_server_state.val, "chat"),
          ])
        }),
      ) {
      @bridge.get(v_server_state.val, "chat")
    } else {
      @bridge.list([])
    }
    let v_previous_chat_fingerprint : @bridge.V = if @bridge.truth(v_same_task) {
      @bridge.alternative(
        @bridge.get(v_server_state.val, "chat_projection_fingerprint"),
        () => @bridge.value(""),
      )
    } else {
      @bridge.value("")
    }
    let v_ready : @bridge.V = @bridge.invoke(v_chat_projection_ready.val, [
      v_next_server_state,
      @bridge.call(@bridge.environment(bindings, "document"), "querySelector", [
        @bridge.value("[data-testid=\"wiki-chat-thread\"]"),
      ]),
    ])
    @bridge.put(
      v_next_server_state,
      "chat_projection_pending",
      @bridge.value(!@bridge.truth(v_ready)),
    )
    |> ignore
    @bridge.put(
      v_next_server_state,
      "chat",
      if @bridge.truth(v_ready) {
        @bridge.invoke(v_project_chat_from_dom.val, [
          v_next_server_state, v_previous_chat, v_previous_chat_fingerprint,
        ])
      } else {
        v_previous_chat
      },
    )
    |> ignore
    @bridge.put(
      v_next_server_state,
      "chat_projection_fingerprint",
      if @bridge.truth(v_ready) {
        @bridge.invoke(v_chat_projection_fingerprint.val, [v_next_server_state])
      } else {
        @bridge.value("")
      },
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_server_state.val, "workspace_id"),
            @bridge.get(v_next_server_state, "workspace_id"),
          ),
        ),
      ) {
      let v_origin : @bridge.V = @bridge.alternative(
        @bridge.call(v_book_work_origins.val, "get", [
          @bridge.get(v_next_server_state, "workspace_id"),
        ]),
        () => {
          @bridge.get(
            @bridge.invoke(v_read_stored.val, [
              @bridge.value("moondesk.work-origins.v1"),
              @bridge.object([]),
            ]),
            @bridge.text(@bridge.get(v_next_server_state, "workspace_id")),
          )
        },
      )
      ({
        v_draft_task_id.val = if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_next_server_state, "task_id")),
                ),
                () => @bridge.get(v_next_server_state, "request_prompt"),
              ),
              () => {
                @bridge.method_if(
                  @bridge.get(v_origin, "taskId"),
                  "startsWith",
                  [@bridge.value("draft-")],
                )
              },
            ),
          ) {
          @bridge.get(v_origin, "taskId")
        } else {
          @bridge.value("")
        }
        v_draft_task_id.val
      })
      |> ignore
      ({
        v_pending_task_transition.val = @bridge.null_value
        v_pending_task_transition.val
      })
      |> ignore
      if @bridge.truth(@bridge.get(v_server_state.val, "workspace_id")) {
        @bridge.call(v_book_panels.val, "set", [
          @bridge.get(v_server_state.val, "workspace_id"),
          @bridge.object([
            ("toolbox_open", @bridge.get(v_feature_state.val, "toolbox_open")),
            ("toolbox_tab", @bridge.get(v_feature_state.val, "toolbox_tab")),
          ]),
        ])
        |> ignore
      }
      @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
        v_feature_state.val,
        @bridge.alternative(
          @bridge.call(v_book_panels.val, "get", [
            @bridge.get(v_next_server_state, "workspace_id"),
          ]),
          () => {
            @bridge.object([
              ("toolbox_open", @bridge.value(false)),
              ("toolbox_tab", @bridge.value("review")),
            ])
          },
        ),
      ])
      |> ignore
      @bridge.put(v_feature_state.val, "search_open", @bridge.value(false))
      |> ignore
      @bridge.put(v_feature_state.val, "synthesis_open", @bridge.value(false))
      |> ignore
      @bridge.put(v_feature_state.val, "result_run", @bridge.null_value)
      |> ignore
      @bridge.put(v_feature_state.val, "schedule_origin", @bridge.null_value)
      |> ignore
      @bridge.put(v_feature_state.val, "used_rule_ids", @bridge.list([]))
      |> ignore
      @bridge.put(v_feature_state.val, "preferences", @bridge.list([]))
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "preferences_loaded_for",
        @bridge.value(""),
      )
      |> ignore
    }
    ({
      v_server_state.val = v_next_server_state
      v_server_state.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.and_then(v_pending_task_transition.val, () => {
          @bridge.get(v_server_state.val, "navigation_pending")
        }),
      ) {
      @bridge.put(
        v_pending_task_transition.val,
        "sawPending",
        @bridge.value(true),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(v_pending_task_transition.val, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_server_state.val, "task_id"),
                  @bridge.get(v_pending_task_transition.val, "taskId"),
                ),
              )
            }),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_server_state.val, "request_prompt"),
                  @bridge.get(v_pending_task_transition.val, "prompt"),
                ),
              )
            },
          ),
          () => {
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_pending_task_transition.val, "document"),
                  @bridge.missing,
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_server_state.val, "selected_document"),
                    @bridge.get(v_pending_task_transition.val, "document"),
                  ),
                )
              },
            )
          },
        ),
      ) {
      ({
        v_draft_task_id.val = @bridge.get(
          v_pending_task_transition.val,
          "draftId",
        )
        v_draft_task_id.val
      })
      |> ignore
      if @bridge.truth(
          @bridge.get(v_pending_task_transition.val, "automaticRestore"),
        ) {
        @bridge.put(
          v_feature_state.val,
          "toolbox_open",
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(v_pending_task_transition.val, "panel"),
                "open",
              ),
              @bridge.value(true),
            ),
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.get(
              @bridge.get(v_pending_task_transition.val, "panel"),
              "tab",
            ),
          ) {
          @bridge.put(
            v_feature_state.val,
            "toolbox_tab",
            @bridge.get(
              @bridge.get(v_pending_task_transition.val, "panel"),
              "tab",
            ),
          )
          |> ignore
        }
      }
      ({
        v_pending_task_transition.val = @bridge.null_value
        v_pending_task_transition.val
      })
      |> ignore
      ({
        v_last_thread_persistence_fingerprint.val = @bridge.value("")
        v_last_thread_persistence_fingerprint.val
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.get(v_pending_task_transition.val, "automaticRestore"),
          () => {
            @bridge.alternative(
              @bridge.get(v_server_state.val, "request_prompt"),
              () => @bridge.get(v_server_state.val, "chat_draft_has_context"),
            )
          },
        ),
      ) {
      ({
        v_pending_task_transition.val = @bridge.null_value
        v_pending_task_transition.val
      })
      |> ignore
      ({
        v_pending_task_scroll.val = @bridge.null_value
        v_pending_task_scroll.val
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.get(v_pending_task_transition.val, "sawPending"),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(v_server_state.val, "navigation_pending"),
              ),
            )
          },
        ),
      ) {
      ({
        v_pending_task_transition.val = @bridge.null_value
        v_pending_task_transition.val
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_server_state.val, "office"), "kind"),
            @bridge.value("xlsx"),
          ),
        ),
      ) {
      if @bridge.truth(v_document_table_runtime.val) {
        @bridge.call(
          v_document_table_runtime.val,
          "enhanceSpreadsheetPreview",
          [v_server_state.val],
        )
        |> ignore
      } else if @bridge.truth(
          @bridge.value(!@bridge.truth(v_document_table_promise.val)),
        ) {
        ({
          v_document_table_promise.val = @bridge.call(
            @bridge.call(
              @bridge.invoke(
                @bridge.get(bindings, "load:./document-table-runtime.js"),
                [],
              ),
              "then",
              [
                @bridge.value((v_runtime : @bridge.V) => {
                  ({
                    v_document_table_runtime.val = v_runtime
                    v_document_table_runtime.val
                  })
                  |> ignore
                  @bridge.call(v_runtime, "enhanceSpreadsheetPreview", [
                    v_server_state.val,
                  ])
                  |> ignore
                  @bridge.missing
                }),
              ],
            ),
            "catch",
            [
              @bridge.value(() => {
                ({
                  v_document_table_promise.val = @bridge.null_value
                  v_document_table_promise.val
                })
                |> ignore
                @bridge.missing
              }),
            ],
          )
          v_document_table_promise.val
        })
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.and_then(v_captured_learning.val, () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.invoke(v_captured_learning_is_current.val, [
                v_captured_learning.val,
              ]),
            ),
          )
        }),
      ) {
      ({
        v_captured_learning.val = @bridge.null_value
        v_captured_learning.val
      })
      |> ignore
    }
    let v_followup_identity : @bridge.V = @bridge.value(
      "" +
      @bridge.text(
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace_id"), () => {
          @bridge.value("")
        }),
      ) +
      ":" +
      @bridge.text(
        @bridge.alternative(@bridge.get(v_server_state.val, "task_id"), () => {
          @bridge.value("")
        }),
      ) +
      "",
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_feature_state.val, "followup_identity"),
            v_followup_identity,
          ),
        ),
      ) {
      @bridge.put(v_feature_state.val, "followup_identity", v_followup_identity)
      |> ignore
      @bridge.put(v_feature_state.val, "last_task_busy", @bridge.null_value)
      |> ignore
      @bridge.invoke(v_load_queued_followups.val, []) |> ignore
    }
    let v_background_identity : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.add(
          @bridge.invoke(v_schedule_scope.val, []),
          @bridge.value("::"),
        ),
        @bridge.alternative(
          @bridge.alternative(@bridge.get(v_server_state.val, "task_id"), () => {
            v_draft_task_id.val
          }),
          () => @bridge.value(""),
        ),
      ),
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_server_state.val, "workspace_mode"),
              @bridge.value("Desk"),
            ),
          ),
        ) {
        @bridge.value(":desk")
      } else {
        @bridge.value("")
      },
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_feature_state.val, "background_results_identity"),
            v_background_identity,
          ),
        ),
      ) {
      @bridge.put(
        v_feature_state.val,
        "background_results_identity",
        v_background_identity,
      )
      |> ignore
      @bridge.put(
        v_feature_state.val,
        "background_result_ids",
        @bridge.construct(@bridge.environment(bindings, "Set"), [
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.alternative(@bridge.get(v_server_state.val, "chat"), () => {
                  @bridge.list([])
                }),
                "filter",
                [
                  @bridge.value((v_entry : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "role"),
                        @bridge.value("background_result"),
                      ),
                    )
                  }),
                ],
              ),
              "map",
              [
                @bridge.value((v_entry : @bridge.V) => {
                  match
                    @bridge.attempt(() => {
                      return Some(
                        @bridge.invoke(
                          @bridge.environment(bindings, "String"),
                          [
                            @bridge.alternative(
                              @bridge.get(
                                @bridge.call(
                                  @bridge.environment(bindings, "JSON"),
                                  "parse",
                                  [
                                    @bridge.alternative(
                                      @bridge.get(v_entry, "content"),
                                      () => @bridge.value("{}"),
                                    ),
                                  ],
                                ),
                                "id",
                              ),
                              () => @bridge.value(""),
                            ),
                          ],
                        ),
                      )
                    }) {
                    Ok(Some(result)) => return result
                    Ok(None) => ()
                    Err(_) => return @bridge.value("")
                  }
                  @bridge.missing
                }),
              ],
            ),
            "filter",
            [@bridge.environment(bindings, "Boolean")],
          ),
        ]),
      )
      |> ignore
      @bridge.invoke(v_load_document_automation_results.val, []) |> ignore
    }
    @bridge.invoke(v_load_server_threads.val, []) |> ignore
    @bridge.invoke(v_maybe_restore_current_thread.val, []) |> ignore
    @bridge.invoke(v_persist_current_thread.val, []) |> ignore
    if @bridge.truth(
        @bridge.call(
          @bridge.list([@bridge.value("Wiki"), @bridge.value("Code")]),
          "includes",
          [@bridge.get(v_server_state.val, "workspace_mode")],
        ),
      ) {
      let v_origin : @bridge.V = @bridge.object([
        ("workspaceId", @bridge.get(v_server_state.val, "workspace_id")),
        ("title", @bridge.get(v_server_state.val, "work_title")),
        ("mode", @bridge.get(v_server_state.val, "workspace_mode")),
        ("sessionId", @bridge.get(v_server_state.val, "code_session_id")),
        (
          "taskId",
          @bridge.alternative(@bridge.get(v_server_state.val, "task_id"), () => {
            v_draft_task_id.val
          }),
        ),
      ])
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
                @bridge.call(v_book_work_origins.val, "get", [
                  @bridge.get(v_server_state.val, "workspace_id"),
                ]),
              ]),
              @bridge.call(@bridge.environment(bindings, "JSON"), "stringify", [
                v_origin,
              ]),
            ),
          ),
        ) {
        @bridge.call(v_book_work_origins.val, "set", [
          @bridge.get(v_server_state.val, "workspace_id"),
          v_origin,
        ])
        |> ignore
        let v_stored : @bridge.V = @bridge.invoke(v_read_stored.val, [
          @bridge.value("moondesk.work-origins.v1"),
          @bridge.object([]),
        ])
        @bridge.put(
          v_stored,
          @bridge.text(@bridge.get(v_server_state.val, "workspace_id")),
          v_origin,
        )
        |> ignore
        @bridge.invoke(v_write_stored.val, [
          @bridge.value("moondesk.work-origins.v1"),
          v_stored,
        ])
        |> ignore
      }
    }
    @bridge.invoke(v_persist_office_history.val, []) |> ignore
    @bridge.invoke(v_remember_visit.val, [v_server_state.val]) |> ignore
    let v_desk_work : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value("[data-testid=\"desk-current-work\"]")],
    )
    if @bridge.truth(v_desk_work) {
      @bridge.invoke(@bridge.get(bindings, "renderCurrentWork"), [
        v_desk_work,
        @bridge.invoke(v_current_work_rows.val, []),
        v_open_current_work.val,
        @bridge.object([("compact", @bridge.value(true))]),
      ])
      |> ignore
    }
    v_state.val = {
      let object_205968 = @bridge.object([])
      @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
        object_205968,
        v_server_state.val,
      ])
      |> ignore
      @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
        object_205968,
        v_feature_state.val,
      ])
      |> ignore
      object_205968
    }
    if @bridge.truth(
        @bridge.invoke(v_is_living_artifact_path.val, [
          @bridge.get(v_state.val, "selected_document"),
        ]),
      ) {
      @bridge.call(
        @bridge.invoke(v_ensure_living_artifact_runtime.val, []),
        "catch",
        [@bridge.value(() => @bridge.missing)],
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_state.val, "mode"), @bridge.value("code")),
        ),
      ) {
      @bridge.put(
        v_state.val,
        "hits",
        @bridge.call(
          @bridge.alternative(@bridge.get(v_state.val, "hits"), () => {
            @bridge.list([])
          }),
          "filter",
          [
            @bridge.value((v_hit : @bridge.V) => {
              @bridge.call(
                @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                  @bridge.value("\\.(mbt|js|mjs|ts|tsx)$"),
                  @bridge.value("i"),
                ]),
                "test",
                [@bridge.get(v_hit, "path")],
              )
            }),
          ],
        ),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state.val, "purpose"),
            @bridge.value("document"),
          ),
        ),
      ) {
      @bridge.put(
        v_state.val,
        "hits",
        @bridge.call(
          @bridge.alternative(@bridge.get(v_state.val, "hits"), () => {
            @bridge.list([])
          }),
          "filter",
          [
            @bridge.value((v_hit : @bridge.V) => {
              @bridge.alternative(
                @bridge.call(
                  @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                    @bridge.value(
                      "\\.(docx|xlsx|pptx|pdf|md|txt|png|jpg|jpeg|webp)$",
                    ),
                    @bridge.value("i"),
                  ]),
                  "test",
                  [@bridge.get(v_hit, "path")],
                ),
                () => {
                  @bridge.invoke(v_is_living_artifact_path.val, [
                    @bridge.get(v_hit, "path"),
                  ])
                },
              )
            }),
          ],
        ),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_state.val, "purpose"),
            @bridge.value("workflow"),
          ),
        ),
      ) {
      @bridge.put(
        v_state.val,
        "hits",
        @bridge.call(
          @bridge.alternative(@bridge.get(v_state.val, "hits"), () => {
            @bridge.list([])
          }),
          "filter",
          [
            @bridge.value((v_hit : @bridge.V) => {
              @bridge.call(
                @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                  @bridge.value("\\.(json|yaml|yml|mbt|mbtx)$"),
                  @bridge.value("i"),
                ]),
                "test",
                [@bridge.get(v_hit, "path")],
              )
            }),
          ],
        ),
      )
      |> ignore
    }
    let v_local_position : @bridge.V = @bridge.invoke(
      v_local_tool_position.val,
      [],
    )
    @bridge.call(v_root, "replaceChildren", []) |> ignore
    let v_conflict_key : @bridge.V = @bridge.value(
      "" +
      @bridge.text(@bridge.get(v_state.val, "workspace_id")) +
      "::" +
      @bridge.text(@bridge.get(v_state.val, "task_id")) +
      "",
    )
    let v_copy : @bridge.V = @bridge.call(v_conversation_conflicts.val, "get", [
      v_conflict_key,
    ])
    if @bridge.truth(
        @bridge.and_then(v_copy, () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_state.val, "workspace_mode"),
              @bridge.value("Wiki"),
            ),
          )
        }),
      ) {
      let v_alert : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("aside"),
        @bridge.value("work-save-conflict"),
      ])
      @bridge.call(v_alert, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("alert"),
      ])
      |> ignore
      @bridge.call(v_alert, "append", [
        @bridge.invoke(v_element.val, [
          @bridge.value("span"),
          @bridge.value(""),
          @bridge.invoke(@bridge.get(bindings, "uiText"), [
            @bridge.value(
              "Conversation changed elsewhere. Your edits are in a local copy.",
            ),
          ]),
        ]),
      ])
      |> ignore
      let v_open : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("secondary-button"),
        @bridge.invoke(@bridge.get(bindings, "uiText"), [
          @bridge.value("Open local copy"),
        ]),
      ])
      @bridge.put(v_open, "type", @bridge.value("button")) |> ignore
      @bridge.put(
        v_open,
        "onclick",
        @bridge.value(() => {
          @bridge.call(v_conversation_conflicts.val, "delete", [v_conflict_key])
          |> ignore
          @bridge.invoke(v_restore_task.val, [v_copy]) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(v_alert, "append", [v_open]) |> ignore
      @bridge.call(v_root, "append", [v_alert]) |> ignore
    }
    if @bridge.truth(@bridge.get(v_state.val, "search_open")) {
      @bridge.call(v_root, "append", [
        @bridge.invoke(v_render_search.val, [v_state.val]),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_state.val, "synthesis_open")) {
      @bridge.call(v_root, "append", [
        @bridge.invoke(v_render_synthesis.val, [v_state.val]),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_captured_learning.val, "open")) {
      @bridge.call(v_root, "append", [
        @bridge.invoke(v_render_captured_learning.val, [v_captured_learning.val]),
      ])
      |> ignore
    } else if @bridge.truth(@bridge.get(v_state.val, "toolbox_open")) {
      @bridge.call(v_root, "append", [
        @bridge.invoke(v_render_toolbox.val, [v_state.val]),
      ])
      |> ignore
    }
    @bridge.invoke(v_restore_local_tool_position.val, [v_local_position])
    |> ignore
    let v_selection_toolbar : @bridge.V = @bridge.invoke(
      v_render_selection_toolbar.val,
      [],
    )
    if @bridge.truth(v_selection_toolbar) {
      @bridge.call(v_root, "append", [v_selection_toolbar]) |> ignore
    }
    if @bridge.truth(@bridge.get(v_state.val, "export_status")) {
      let v_status : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("p"),
        @bridge.value("visually-hidden workspace-export-status"),
        @bridge.get(v_state.val, "export_status"),
      ])
      @bridge.call(v_status, "setAttribute", [
        @bridge.value("role"),
        @bridge.value("status"),
      ])
      |> ignore
      @bridge.call(v_root, "append", [v_status]) |> ignore
    }
    @bridge.invoke(v_render_office_reviews.val, []) |> ignore
    @bridge.invoke(v_render_automation_cards.val, []) |> ignore
    @bridge.invoke(v_render_queued_followups.val, []) |> ignore
    @bridge.invoke(v_render_typed_chat_fragments.val, []) |> ignore
    let v_current_busy : @bridge.V = @bridge.invoke(v_task_is_busy.val, [])
    let v_should_send_followup : @bridge.V = @bridge.invoke(
      v_should_auto_send_followup.val,
      [
        @bridge.get(v_feature_state.val, "last_task_busy"),
        v_current_busy,
        @bridge.get(v_feature_state.val, "suppress_followup_auto_once"),
      ],
    )
    @bridge.put(v_feature_state.val, "last_task_busy", v_current_busy) |> ignore
    @bridge.put(
      v_feature_state.val,
      "suppress_followup_auto_once",
      @bridge.value(false),
    )
    |> ignore
    if @bridge.truth(v_should_send_followup) {
      @bridge.invoke(v_maybe_send_next_followup.val, []) |> ignore
    }
    @bridge.invoke(v_render_document_map.val, [v_state.val]) |> ignore
    if @bridge.truth(v_ready) {
      @bridge.invoke(v_enhance_chat_messages.val, [v_state.val]) |> ignore
    }
    @bridge.invoke(v_render_task_outputs.val, []) |> ignore
    @bridge.invoke(v_render_task_schedule_summary.val, []) |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(v_ready, () => {
                  @bridge.value(!@bridge.truth(v_pending_task_transition.val))
                }),
                () => v_pending_task_scroll.val,
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_pending_task_scroll.val, "workspaceId"),
                    @bridge.get(v_server_state.val, "workspace_id"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_pending_task_scroll.val, "taskId"),
                  @bridge.get(v_server_state.val, "task_id"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_server_state.val, "workspace_mode"),
                @bridge.value("Wiki"),
              ),
            )
          },
        ),
      ) {
      let v_position : @bridge.V = v_pending_task_scroll.val
      ({
        v_pending_task_scroll.val = @bridge.null_value
        v_pending_task_scroll.val
      })
      |> ignore
      @bridge.invoke(@bridge.environment(bindings, "requestAnimationFrame"), [
        @bridge.value(() => {
          let v_thread : @bridge.V = @bridge.call(
            @bridge.environment(bindings, "document"),
            "querySelector",
            [@bridge.value("[data-testid=\"wiki-chat-thread\"]")],
          )
          if @bridge.truth(v_thread) {
            @bridge.put(v_thread, "scrollTop", @bridge.get(v_position, "top"))
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
    }
    @bridge.missing
  })
}

///|
fn wire_render_task_outputs(
  bindings : @bridge.V,
  v_render_task_outputs : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_draft_task_id : Ref[@bridge.V],
  v_seen_task_outputs : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_element : Ref[@bridge.V],
  v_open_task_result : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
  v_task_schedule_runtime : Ref[@bridge.V],
  v_scheduled_work : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
) -> Unit {
  v_render_task_outputs.val = @bridge.value(() => {
    let v_chat : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "document"),
      "querySelector",
      [@bridge.value(".wiki-chat")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_chat))) {
      return @bridge.missing
    }
    let v_files : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "taskArtifacts"),
      [@bridge.object([("chat", @bridge.get(v_server_state.val, "chat"))])],
    )
    let v_active_file : @bridge.V = @bridge.alternative(
      @bridge.call(v_files, "find", [
        @bridge.value((v_file : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_file, "path"),
              @bridge.get(v_server_state.val, "selected_document"),
            ),
          )
        }),
      ]),
      () => {
        @bridge.call(v_files, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ])
      },
    )
    let v_task_key : @bridge.V = @bridge.value(
      "" +
      @bridge.text(@bridge.get(v_server_state.val, "workspace_id")) +
      ":" +
      @bridge.text(
        @bridge.alternative(@bridge.get(v_server_state.val, "task_id"), () => {
          v_draft_task_id.val
        }),
      ) +
      "",
    )
    let v_previous_files : @bridge.V = @bridge.call(
      v_seen_task_outputs.val,
      "get",
      [v_task_key],
    )
    @bridge.call(v_seen_task_outputs.val, "set", [
      v_task_key,
      @bridge.call(v_files, "map", [
        @bridge.value((v_file : @bridge.V) => @bridge.get(v_file, "path")),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(v_server_state.val, "editing_document"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(v_server_state.val, "request_prompt"),
                      ),
                    )
                  },
                ),
                () => v_previous_files,
              ),
              () => @bridge.get(v_files, "length"),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_previous_files, "includes", [
                    @bridge.get(
                      @bridge.call(v_files, "at", [
                        @bridge.value(-@bridge.number(@bridge.value(1))),
                      ]),
                      "path",
                    ),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_previous_files, "length")),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(v_server_state.val, "selected_document"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.call(v_previous_files, "includes", [
                  @bridge.get(v_server_state.val, "selected_document"),
                ])
              },
            )
          },
        ),
      ) {
      @bridge.invoke(v_forward.val, [
        @bridge.value("open-task-output"),
        @bridge.get(
          @bridge.call(v_files, "at", [
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ]),
          "path",
        ),
      ])
      |> ignore
    }
    let v_existing : @bridge.V = @bridge.call(v_chat, "querySelector", [
      @bridge.value(".task-output-strip"),
    ])
    let v_signature : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "JSON"),
      "stringify",
      [@bridge.list([@bridge.get(v_server_state.val, "task_id"), v_files])],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_existing, "dataset"), "signature"),
            v_signature,
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.method_if(v_existing, "remove", []) |> ignore
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_files, "length"))),
      ) {
      return @bridge.missing
    }
    let v_strip : @bridge.V = @bridge.invoke(v_element.val, [
      @bridge.value("div"),
      @bridge.value("task-output-strip"),
    ])
    @bridge.put(@bridge.get(v_strip, "dataset"), "signature", v_signature)
    |> ignore
    @bridge.call(v_strip, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("Task outputs"),
    ])
    |> ignore
    for
      item_210077 in @bridge.entries(
        @bridge.call(v_files, "slice", [
          @bridge.value(-@bridge.number(@bridge.value(2))),
        ]),
      ) {
      let v_file : @bridge.V = item_210077
      let v_open : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("task-output-file"),
        @bridge.get(v_file, "title"),
      ])
      @bridge.put(
        v_open,
        "title",
        @bridge.value(
          "Open " +
          @bridge.text(@bridge.get(v_file, "path")) +
          " beside this conversation",
        ),
      )
      |> ignore
      @bridge.call(v_open, "addEventListener", [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.invoke(v_open_task_result.val, [
            @bridge.get(v_file, "path"),
            @bridge.object([
              (
                "conversation_id",
                @bridge.alternative(
                  @bridge.get(v_server_state.val, "task_id"),
                  () => v_draft_task_id.val,
                ),
              ),
            ]),
          ])
        }),
      ])
      |> ignore
      @bridge.call(v_strip, "append", [v_open]) |> ignore
    }
    for
      item_210398 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.value("edit"),
            @bridge.value("Revise output"),
            @bridge.value(() => {
              @bridge.invoke(v_forward.val, [
                @bridge.value("revise-result"),
                @bridge.get(v_active_file, "path"),
                @bridge.get(v_active_file, "title"),
              ])
            }),
          ]),
          @bridge.list([
            @bridge.value("download"),
            @bridge.value("Download output"),
            @bridge.value(() => {
              ({
                @bridge.call(
                  @bridge.invoke(@bridge.get(bindings, "downloadTaskFile"), [
                    @bridge.get(v_server_state.val, "workspace_id"),
                    v_active_file,
                  ]),
                  "catch",
                  [
                    @bridge.value((v_error : @bridge.V) => {
                      @bridge.put(
                        v_feature_state.val,
                        "export_status",
                        @bridge.get(v_error, "message"),
                      )
                      |> ignore
                      @bridge.invoke(v_render.val, []) |> ignore
                      @bridge.missing
                    }),
                  ],
                )
                |> ignore
                @bridge.missing
              })
              |> ignore
              @bridge.missing
            }),
          ]),
          @bridge.list([
            @bridge.value("calendar"),
            @bridge.value("Schedule this task"),
            @bridge.value(() => {
              let v_thread : Ref[@bridge.V] = Ref(@bridge.missing)
              v_thread.val = @bridge.call(
                @bridge.invoke(v_current_threads.val, []),
                "find",
                [
                  @bridge.value((v_thread : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_thread, "id"),
                        @bridge.alternative(
                          @bridge.get(v_server_state.val, "task_id"),
                          () => v_draft_task_id.val,
                        ),
                      ),
                    )
                  }),
                ],
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_thread.val))) {
                return @bridge.invoke(v_emit.val, [
                  @bridge.value("toolbox-tab"),
                  @bridge.value("results"),
                ])
              }
              let v_bindings : @bridge.V = @bridge.alternative(
                @bridge.method_if(
                  v_task_schedule_runtime.val,
                  "taskScheduleBindings",
                  [@bridge.get(v_scheduled_work.val, "schedules")],
                ),
                () => {
                  @bridge.invoke(v_read_stored.val, [
                    @bridge.value("moondesk.task-schedules.v1"),
                    @bridge.object([]),
                  ])
                },
              )
              if @bridge.truth(
                  @bridge.call(
                    @bridge.call(
                      @bridge.environment(bindings, "Object"),
                      "values",
                      [v_bindings],
                    ),
                    "some",
                    [
                      @bridge.value((v_binding : @bridge.V) => {
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_binding, "workspaceId"),
                              @bridge.get(v_server_state.val, "workspace_id"),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_binding, "conversationId"),
                                @bridge.get(v_thread.val, "id"),
                              ),
                            )
                          },
                        )
                      }),
                    ],
                  ),
                ) {
                @bridge.put(
                  v_feature_state.val,
                  "schedule_origin",
                  @bridge.null_value,
                )
                |> ignore
                @bridge.put(
                  v_feature_state.val,
                  "toolbox_open",
                  @bridge.value(true),
                )
                |> ignore
                @bridge.put(
                  v_feature_state.val,
                  "toolbox_tab",
                  @bridge.value("schedules"),
                )
                |> ignore
                @bridge.invoke(v_render.val, []) |> ignore
                return @bridge.missing
              }
              @bridge.put(
                v_feature_state.val,
                "schedule_origin",
                @bridge.object([
                  (
                    "workspaceId",
                    @bridge.get(v_server_state.val, "workspace_id"),
                  ),
                  (
                    "bundle",
                    @bridge.object([
                      ("title", @bridge.get(v_thread.val, "title")),
                      ("conversation_id", @bridge.get(v_thread.val, "id")),
                      ("artifacts", v_files),
                    ]),
                  ),
                  ("thread", v_thread.val),
                  ("model", @bridge.get(v_server_state.val, "schedule_model")),
                  ("models", @bridge.get(v_server_state.val, "schedule_models")),
                ]),
              )
              |> ignore
              @bridge.put(
                v_feature_state.val,
                "toolbox_open",
                @bridge.value(true),
              )
              |> ignore
              @bridge.put(
                v_feature_state.val,
                "toolbox_tab",
                @bridge.value("results"),
              )
              |> ignore
              @bridge.invoke(v_render.val, []) |> ignore
              @bridge.missing
            }),
          ]),
        ]),
      ) {
      let group_210409 : @bridge.V = item_210398
      let v_icon : @bridge.V = @bridge.get(group_210409, "0")
      let v_label : @bridge.V = @bridge.get(group_210409, "1")
      let v_callback : @bridge.V = @bridge.get(group_210409, "2")
      let v_action : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("button"),
        @bridge.value("moon-icon-button"),
      ])
      @bridge.put(v_action, "title", v_label) |> ignore
      @bridge.call(v_action, "setAttribute", [
        @bridge.value("aria-label"),
        v_label,
      ])
      |> ignore
      let v_glyph : @bridge.V = @bridge.invoke(v_element.val, [
        @bridge.value("span"),
        @bridge.value("moon-icon"),
      ])
      @bridge.put(@bridge.get(v_glyph, "dataset"), "icon", v_icon) |> ignore
      @bridge.call(v_glyph, "setAttribute", [
        @bridge.value("aria-hidden"),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.call(v_action, "append", [v_glyph]) |> ignore
      @bridge.call(v_action, "addEventListener", [
        @bridge.value("click"),
        v_callback,
      ])
      |> ignore
      @bridge.call(v_strip, "append", [v_action]) |> ignore
    }
    @bridge.method_if(
      @bridge.call(v_chat, "querySelector", [@bridge.value(".wiki-chat-header")]),
      "after",
      [v_strip],
    )
    |> ignore
    @bridge.missing
  })
}

///|
fn wire_work_package_from_state(
  bindings : @bridge.V,
  v_work_package_from_state : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_source_entries : Ref[@bridge.V],
  v_current_history : Ref[@bridge.V],
  v_enabled_pack_ids : Ref[@bridge.V],
) -> Unit {
  v_work_package_from_state.val = @bridge.value(() => {
    let v_work : Ref[@bridge.V] = Ref(@bridge.missing)
    v_work.val = @bridge.alternative(@bridge.get(v_server_state.val, "work"), () => {
      @bridge.list([])
    })
    let v_runs : @bridge.V = @bridge.call(
      @bridge.call(v_work.val, "filter", [
        @bridge.value((v_item : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_item, "type"), @bridge.value("run")),
          )
        }),
      ]),
      "map",
      [
        @bridge.value((v_run : @bridge.V) => {
          @bridge.object([
            ("id", @bridge.get(v_run, "run_id")),
            ("status", @bridge.get(v_run, "status")),
            ("phase", @bridge.get(v_run, "phase")),
            ("summary", @bridge.get(v_run, "title")),
            (
              "artifacts",
              @bridge.call(
                @bridge.call(v_work.val, "filter", [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_item, "type"),
                          @bridge.value("artifact"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_item, "run_id"),
                            @bridge.get(v_run, "run_id"),
                          ),
                        )
                      },
                    )
                  }),
                ]),
                "map",
                [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.object([
                      ("title", @bridge.get(v_item, "title")),
                      ("path", @bridge.get(v_item, "path")),
                    ])
                  }),
                ],
              ),
            ),
          ])
        }),
      ],
    )
    return @bridge.object([
      ("contract", @bridge.value("moondesk.work-package.v1")),
      (
        "title",
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.alternative(@bridge.get(v_server_state.val, "workspace"), () => {
              @bridge.value("MoonDesk workspace")
            }),
          ) +
          " — Work Package",
        ),
      ),
      (
        "workspace",
        @bridge.alternative(@bridge.get(v_server_state.val, "workspace"), () => {
          @bridge.value("MoonDesk workspace")
        }),
      ),
      (
        "selected_document",
        @bridge.alternative(
          @bridge.get(v_server_state.val, "selected_document"),
          () => @bridge.value(""),
        ),
      ),
      (
        "chat",
        @bridge.alternative(@bridge.get(v_server_state.val, "chat"), () => {
          @bridge.list([])
        }),
      ),
      (
        "conversations",
        @bridge.call(@bridge.invoke(v_current_threads.val, []), "map", [
          @bridge.value((v_thread : @bridge.V) => {
            @bridge.object([
              ("id", @bridge.get(v_thread, "id")),
              ("title", @bridge.get(v_thread, "title")),
              ("document", @bridge.get(v_thread, "document")),
              (
                "updated_at",
                @bridge.call(
                  @bridge.construct(@bridge.environment(bindings, "Date"), [
                    @bridge.get(v_thread, "updated_at"),
                  ]),
                  "toISOString",
                  [],
                ),
              ),
              (
                "archived",
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_thread, "archived"),
                    @bridge.value(true),
                  ),
                ),
              ),
              (
                "chat",
                @bridge.alternative(@bridge.get(v_thread, "chat"), () => {
                  @bridge.list([])
                }),
              ),
            ])
          }),
        ]),
      ),
      ("runs", v_runs),
      (
        "reviews",
        @bridge.call(
          @bridge.call(v_work.val, "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "type"),
                  @bridge.value("review"),
                ),
              )
            }),
          ]),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.object([
                (
                  "title",
                  @bridge.call(@bridge.get(v_item, "title"), "replace", [
                    @bridge.construct(@bridge.environment(bindings, "RegExp"), [
                      @bridge.value("^Review · "),
                      @bridge.value(""),
                    ]),
                    @bridge.value(""),
                  ]),
                ),
                ("path", @bridge.get(v_item, "path")),
                ("status", @bridge.get(v_item, "status")),
                ("detail", @bridge.get(v_item, "detail")),
              ])
            }),
          ],
        ),
      ),
      (
        "sources",
        @bridge.call(@bridge.get(v_feature_state.val, "synthesis"), "map", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.object([
              ("title", @bridge.get(v_item, "title")),
              ("path", @bridge.get(v_item, "path")),
              ("kind", @bridge.get(v_item, "kind")),
            ])
          }),
        ]),
      ),
      (
        "warnings",
        @bridge.call(
          @bridge.call(v_work.val, "filter", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "type"),
                    @bridge.value("event"),
                  ),
                ),
                () => {
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("warning"),
                      @bridge.value("error"),
                    ]),
                    "includes",
                    [@bridge.get(v_item, "severity")],
                  )
                },
              )
            }),
          ]),
          "map",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.object([
                ("title", @bridge.get(v_item, "title")),
                ("detail", @bridge.get(v_item, "detail")),
                ("path", @bridge.get(v_item, "path")),
              ])
            }),
          ],
        ),
      ),
      ("evidence", @bridge.invoke(v_source_entries.val, [])),
      (
        "document_history",
        @bridge.call(@bridge.invoke(v_current_history.val, []), "map", [
          @bridge.value((v_version : @bridge.V) => {
            @bridge.object([
              ("id", @bridge.get(v_version, "id")),
              ("label", @bridge.get(v_version, "label")),
              ("kind", @bridge.get(v_version, "kind")),
              (
                "created_at",
                @bridge.call(
                  @bridge.construct(@bridge.environment(bindings, "Date"), [
                    @bridge.get(v_version, "created_at"),
                  ]),
                  "toISOString",
                  [],
                ),
              ),
              ("baseline", @bridge.get(v_version, "baseline")),
            ])
          }),
        ]),
      ),
      (
        "enabled_check_packs",
        @bridge.call(@bridge.environment(bindings, "Array"), "from", [
          @bridge.invoke(v_enabled_pack_ids.val, []),
        ]),
      ),
    ])
  })
}

///|
fn wire_install(
  bindings : @bridge.V,
  v_install : Ref[@bridge.V],
  v_server_state : Ref[@bridge.V],
  v_draft_task_id : Ref[@bridge.V],
  v_read_stored : Ref[@bridge.V],
  v_storage_keys : Ref[@bridge.V],
  v_write_stored : Ref[@bridge.V],
  v_persist_current_thread : Ref[@bridge.V],
  v_book_work_origins : Ref[@bridge.V],
  v_current_threads : Ref[@bridge.V],
  v_forward : Ref[@bridge.V],
  v_restore_task : Ref[@bridge.V],
  v_feature_state : Ref[@bridge.V],
  v_load_document_review_threads : Ref[@bridge.V],
  v_observer : Ref[@bridge.V],
  v_task_is_busy : Ref[@bridge.V],
  v_queue_followup : Ref[@bridge.V],
  v_open_versions : Ref[@bridge.V],
  v_capture_document_selection : Ref[@bridge.V],
  v_captured_learning : Ref[@bridge.V],
  v_emit : Ref[@bridge.V],
  v_render : Ref[@bridge.V],
  v_captured_learning_is_current : Ref[@bridge.V],
) -> Unit {
  v_install.val = @bridge.value(() => {
    let mut v_scroll_save_timer : @bridge.V = @bridge.value(0)
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("scroll"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.method_if(@bridge.get(v_event, "target"), "matches", [
                    @bridge.value("[data-testid=\"wiki-chat-thread\"]"),
                  ]),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.invoke(@bridge.environment(bindings, "clearTimeout"), [
            v_scroll_save_timer,
          ])
          |> ignore
          let v_workspace_id : @bridge.V = @bridge.get(
            v_server_state.val,
            "workspace_id",
          )
          let v_task_id : @bridge.V = @bridge.alternative(
            @bridge.get(v_server_state.val, "task_id"),
            () => v_draft_task_id.val,
          )
          let v_top : @bridge.V = @bridge.get(
            @bridge.get(v_event, "target"),
            "scrollTop",
          )
          ({
            v_scroll_save_timer = @bridge.invoke(
              @bridge.environment(bindings, "setTimeout"),
              [
                @bridge.value(() => {
                  let v_thread : Ref[@bridge.V] = Ref(@bridge.missing)
                  let v_all : @bridge.V = @bridge.invoke(v_read_stored.val, [
                    @bridge.get(v_storage_keys.val, "threads"),
                    @bridge.object([]),
                  ])
                  v_thread.val = @bridge.call(
                    @bridge.alternative(
                      @bridge.get(v_all, @bridge.text(v_workspace_id)),
                      () => @bridge.list([]),
                    ),
                    "find",
                    [
                      @bridge.value((v_thread : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(@bridge.get(v_thread, "id"), v_task_id),
                        )
                      }),
                    ],
                  )
                  if @bridge.truth(v_thread.val) {
                    @bridge.put(
                      v_thread.val,
                      "position",
                      {
                        let object_218665 = @bridge.object([])
                        @bridge.call(
                          @bridge.environment(bindings, "Object"),
                          "assign",
                          [object_218665, @bridge.get(v_thread.val, "position")],
                        )
                        |> ignore
                        @bridge.put(object_218665, "chat_scroll", v_top)
                        |> ignore
                        object_218665
                      },
                    )
                    |> ignore
                    @bridge.invoke(v_write_stored.val, [
                      @bridge.get(v_storage_keys.val, "threads"),
                      v_all,
                    ])
                    |> ignore
                  }
                  @bridge.missing
                }),
                @bridge.value(200),
              ],
            )
            v_scroll_save_timer
          })
          |> ignore
          @bridge.missing
        }),
        @bridge.value(true),
      ],
    )
    |> ignore
    @bridge.invoke(@bridge.get(bindings, "installPackWorkspace"), [
      @bridge.object([
        (
          "getOrigin",
          @bridge.value(() => {
            let v_thread : Ref[@bridge.V] = Ref(@bridge.missing)
            @bridge.invoke(v_persist_current_thread.val, []) |> ignore
            let v_origin : @bridge.V = @bridge.alternative(
              @bridge.alternative(
                @bridge.call(v_book_work_origins.val, "get", [
                  @bridge.get(v_server_state.val, "workspace_id"),
                ]),
                () => {
                  @bridge.get(
                    @bridge.invoke(v_read_stored.val, [
                      @bridge.value("moondesk.work-origins.v1"),
                      @bridge.object([]),
                    ]),
                    @bridge.text(
                      @bridge.get(v_server_state.val, "workspace_id"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.object([
                  (
                    "workspaceId",
                    @bridge.get(v_server_state.val, "workspace_id"),
                  ),
                  ("title", @bridge.get(v_server_state.val, "work_title")),
                ])
              },
            )
            v_thread.val = @bridge.call(
              @bridge.invoke(v_current_threads.val, []),
              "find",
              [
                @bridge.value((v_thread : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_thread, "id"),
                      @bridge.get(v_origin, "taskId"),
                    ),
                  )
                }),
              ],
            )
            return {
              let object_219157 = @bridge.object([])
              @bridge.call(@bridge.environment(bindings, "Object"), "assign", [
                object_219157, v_origin,
              ])
              |> ignore
              @bridge.put(object_219157, "thread", v_thread.val) |> ignore
              object_219157
            }
          }),
        ),
        (
          "onReturn",
          @bridge.value((v_origin : @bridge.V) => {
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_origin, "mode"),
                      @bridge.value("Code"),
                    ),
                  ),
                  () => @bridge.get(v_origin, "sessionId"),
                ),
              ) {
              @bridge.invoke(v_forward.val, [
                @bridge.value("resume-code-task"),
                @bridge.get(v_origin, "sessionId"),
              ])
              |> ignore
            } else if @bridge.truth(@bridge.get(v_origin, "thread")) {
              @bridge.invoke(v_restore_task.val, [
                @bridge.get(v_origin, "thread"),
              ])
              |> ignore
            } else {
              @bridge.invoke(v_forward.val, [@bridge.value("open-book-work")])
              |> ignore
            }
            @bridge.missing
          }),
        ),
        (
          "onImport",
          @bridge.value((v_origin : @bridge.V, v_file : @bridge.V) => {
            @bridge.promise(() => {
              let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_thread : Ref[@bridge.V] = Ref(@bridge.missing)
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_origin, "workspaceId")),
                  ),
                ) {
                return @bridge.invalid(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Error"),
                    [
                      @bridge.value(
                        "Choose a MoonBook before adding an output.",
                      ),
                    ],
                  ),
                )
              }
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.environment(bindings, "fetch"), [
                  @bridge.value(
                    "/api/workspaces/" +
                    @bridge.text(
                      @bridge.checked_invoke(
                        @bridge.environment(bindings, "encodeURIComponent"),
                        [@bridge.get(v_origin, "workspaceId")],
                      ),
                    ) +
                    "/entries/import",
                  ),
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
                        @bridge.environment(bindings, "JSON"),
                        "stringify",
                        [
                          @bridge.object([
                            ("directory", @bridge.value("inbox")),
                            (
                              "files",
                              @bridge.list([
                                @bridge.object([
                                  ("filename", @bridge.get(v_file, "name")),
                                  ("data_url", @bridge.get(v_file, "content")),
                                ]),
                              ]),
                            ),
                          ]),
                        ],
                      ),
                    ),
                  ]),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                ) {
                return @bridge.invalid(
                  @bridge.checked_construct(
                    @bridge.environment(bindings, "Error"),
                    [
                      @bridge.value(
                        "The output could not be saved in this book. Try again.",
                      ),
                    ],
                  ),
                )
              }
              let v_imported : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_response, "json", []),
              )
              v_path.val = @bridge.alternative(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_imported, "items"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "path",
                ),
                () => @bridge.get(v_imported, "path"),
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_server_state.val, "workspace_id"),
                      @bridge.get(v_origin, "workspaceId"),
                    ),
                  ),
                ) {
                return @bridge.missing
              }
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_origin, "mode"),
                        @bridge.value("Code"),
                      ),
                    ),
                    () => @bridge.get(v_origin, "sessionId"),
                  ),
                ) {
                @bridge.checked_invoke(v_forward.val, [
                  @bridge.value("resume-code-task"),
                  @bridge.get(v_origin, "sessionId"),
                  @bridge.checked_call(
                    @bridge.environment(bindings, "JSON"),
                    "stringify",
                    [
                      @bridge.object([
                        ("kind", @bridge.value("file")),
                        ("path", v_path.val),
                        ("label", @bridge.get(v_file, "name")),
                        ("text", v_path.val),
                        ("workspaceId", @bridge.get(v_origin, "workspaceId")),
                      ]),
                    ],
                  ),
                ])
                |> ignore
                return @bridge.missing
              }
              v_thread.val = @bridge.alternative(
                @bridge.get(v_origin, "thread"),
                () => {
                  @bridge.object([
                    (
                      "id",
                      @bridge.value(
                        "draft-" +
                        @bridge.text(
                          @bridge.checked_call(
                            @bridge.get(
                              @bridge.environment(bindings, "globalThis"),
                              "crypto",
                            ),
                            "randomUUID",
                            [],
                          ),
                        ) +
                        "",
                      ),
                    ),
                    ("draft", @bridge.value(true)),
                    (
                      "title",
                      @bridge.alternative(@bridge.get(v_origin, "title"), () => {
                        @bridge.get(v_file, "name")
                      }),
                    ),
                    ("chat", @bridge.list([])),
                    ("position", @bridge.object([])),
                  ])
                },
              )
              @bridge.checked_invoke(v_restore_task.val, [
                {
                  let object_220540 = @bridge.object([])
                  @bridge.call(
                    @bridge.environment(bindings, "Object"),
                    "assign",
                    [object_220540, v_thread.val],
                  )
                  |> ignore
                  @bridge.put(
                    object_220540,
                    "chat",
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(
                          @bridge.environment(bindings, "Array"),
                          "from",
                          [@bridge.get(v_thread.val, "chat")],
                        ),
                        @bridge.list([
                          @bridge.object([
                            ("role", @bridge.value("artifact_ref")),
                            (
                              "content",
                              @bridge.checked_call(
                                @bridge.environment(bindings, "JSON"),
                                "stringify",
                                [
                                  @bridge.object([
                                    ("path", v_path.val),
                                    ("label", @bridge.get(v_file, "name")),
                                  ]),
                                ],
                              ),
                            ),
                          ]),
                        ]),
                      ]),
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    object_220540,
                    "position",
                    {
                      let object_220666 = @bridge.object([])
                      @bridge.call(
                        @bridge.environment(bindings, "Object"),
                        "assign",
                        [object_220666, @bridge.get(v_thread.val, "position")],
                      )
                      |> ignore
                      @bridge.put(
                        object_220666,
                        "files",
                        @bridge.list(
                          @bridge.spread([
                            @bridge.call(
                              @bridge.environment(bindings, "Array"),
                              "from",
                              [
                                @bridge.checked_construct(
                                  @bridge.environment(bindings, "Set"),
                                  [
                                    @bridge.list(
                                      @bridge.spread([
                                        @bridge.call(
                                          @bridge.environment(bindings, "Array"),
                                          "from",
                                          [
                                            @bridge.alternative(
                                              @bridge.get(
                                                @bridge.get(
                                                  v_thread.val,
                                                  "position",
                                                ),
                                                "files",
                                              ),
                                              () => @bridge.list([]),
                                            ),
                                          ],
                                        ),
                                        @bridge.list([v_path.val]),
                                      ]),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                          ]),
                        ),
                      )
                      |> ignore
                      object_220666
                    },
                  )
                  |> ignore
                  object_220540
                },
                v_path.val,
              ])
              |> ignore
              @bridge.missing
            })
          }),
        ),
        (
          "onResults",
          @bridge.value(() => {
            @bridge.call(
              @bridge.environment(bindings, "globalThis"),
              "__moondeskWorkspaceFeatureSignal",
              [@bridge.value("open-toolbox"), @bridge.value("results")],
            )
          }),
        ),
        (
          "onAttach",
          @bridge.value(() => {
            @bridge.invoke(v_forward.val, [@bridge.value("open-book-work")])
            |> ignore
            @bridge.call(
              @bridge.environment(bindings, "globalThis"),
              "__moondeskWorkspaceFeatureSignal",
              [@bridge.value("open-search"), @bridge.value("attach")],
            )
            |> ignore
            @bridge.missing
          }),
        ),
      ]),
    ])
    |> ignore
    let v_review_refresh_timer : @bridge.V = @bridge.call(
      @bridge.environment(bindings, "globalThis"),
      "setInterval",
      [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.environment(bindings, "document"),
                        "visibilityState",
                      ),
                      @bridge.value("hidden"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(v_feature_state.val, "toolbox_open"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_feature_state.val, "toolbox_tab"),
                      @bridge.value("review"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_feature_state.val,
            "review_threads_loaded_for",
            @bridge.value(""),
          )
          |> ignore
          @bridge.invoke(v_load_document_review_threads.val, []) |> ignore
          @bridge.missing
        }),
        @bridge.value(15000),
      ],
    )
    @bridge.method_if(v_review_refresh_timer, "unref", []) |> ignore
    @bridge.method_if(v_observer.val, "observe", [
      @bridge.get(@bridge.environment(bindings, "document"), "documentElement"),
      @bridge.object([
        ("subtree", @bridge.value(true)),
        ("childList", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        (
          "attributeFilter",
          @bridge.list([
            @bridge.value("data-state"),
            @bridge.value("data-chat-projection"),
          ]),
        ),
      ]),
    ])
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value((v_event : @bridge.V) => {
          let v_send : @bridge.V = if @bridge.truth(
              @bridge.call(
                @bridge.get(
                  @bridge.environment(bindings, "Element"),
                  "prototype",
                ),
                "isPrototypeOf",
                [@bridge.get(v_event, "target")],
              ),
            ) {
            @bridge.call(@bridge.get(v_event, "target"), "closest", [
              @bridge.value("[data-testid=\"wiki-chat-send\"]"),
            ])
          } else {
            @bridge.null_value
          }
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_send)), () => {
                @bridge.value(
                  !@bridge.truth(@bridge.invoke(v_task_is_busy.val, [])),
                )
              }),
            ) {
            return @bridge.missing
          }
          let v_prompt : @bridge.V = @bridge.call(
            @bridge.invoke(@bridge.environment(bindings, "String"), [
              @bridge.alternative(
                @bridge.get(v_server_state.val, "request_prompt"),
                () => @bridge.value(""),
              ),
            ]),
            "trim",
            [],
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_prompt))) {
            return @bridge.missing
          }
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(v_event, "stopImmediatePropagation", []) |> ignore
          @bridge.invoke(v_queue_followup.val, [v_prompt]) |> ignore
          @bridge.missing
        }),
        @bridge.value(true),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("moondesk:check-number"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.method_if(@bridge.get(v_event, "target"), "closest", [
                @bridge.value(".work-document-preview"),
              ]),
            ) {
            @bridge.invoke(v_open_versions.val, [@bridge.get(v_event, "detail")])
            |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("pointerup"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "Element"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [@bridge.get(v_event, "target")],
                ),
                () => {
                  @bridge.call(@bridge.get(v_event, "target"), "closest", [
                    @bridge.value(".office-supported-preview"),
                  ])
                },
              ),
            ) {
            @bridge.invoke(v_capture_document_selection.val, [v_event])
            |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("dblclick"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "Element"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [@bridge.get(v_event, "target")],
                ),
                () => {
                  @bridge.call(@bridge.get(v_event, "target"), "closest", [
                    @bridge.value("[data-document-anchor]"),
                  ])
                },
              ),
            ) {
            @bridge.invoke(v_capture_document_selection.val, [
              v_event,
              @bridge.value(true),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("pointerdown"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(v_feature_state.val, "selection_toolbar"),
                ),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.call(
                  @bridge.get(
                    @bridge.environment(bindings, "Element"),
                    "prototype",
                  ),
                  "isPrototypeOf",
                  [@bridge.get(v_event, "target")],
                ),
                () => {
                  @bridge.call(@bridge.get(v_event, "target"), "closest", [
                    @bridge.value(".document-selection-toolbar"),
                  ])
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_feature_state.val,
            "selection_toolbar",
            @bridge.null_value,
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "document"),
      "addEventListener",
      [
        @bridge.value("keydown"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("Escape"),
                ),
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(@bridge.get(v_captured_learning.val, "open")) {
            @bridge.put(v_captured_learning.val, "open", @bridge.value(false))
            |> ignore
          }
          @bridge.put(
            v_feature_state.val,
            "selection_toolbar",
            @bridge.null_value,
          )
          |> ignore
          if @bridge.truth(@bridge.get(v_feature_state.val, "search_open")) {
            @bridge.put(
              v_feature_state.val,
              "search_open",
              @bridge.value(false),
            )
            |> ignore
          }
          if @bridge.truth(@bridge.get(v_feature_state.val, "synthesis_open")) {
            @bridge.put(
              v_feature_state.val,
              "synthesis_open",
              @bridge.value(false),
            )
            |> ignore
          }
          if @bridge.truth(@bridge.get(v_feature_state.val, "toolbox_open")) {
            @bridge.invoke(v_emit.val, [
              @bridge.value("close-toolbox"),
              @bridge.value("back"),
            ])
            |> ignore
          } else {
            @bridge.invoke(v_render.val, []) |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.environment(bindings, "globalThis"),
      "addEventListener",
      [
        @bridge.value("popstate"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.and_then(v_captured_learning.val, () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_captured_learning_is_current.val, [
                      v_captured_learning.val,
                    ]),
                  ),
                )
              }),
            ) {
            ({
              v_captured_learning.val = @bridge.null_value
              v_captured_learning.val
            })
            |> ignore
            @bridge.invoke(v_render.val, []) |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
}
