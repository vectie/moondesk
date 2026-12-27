///|
/// Evidence can describe a command, a receipt or a truncated tool result.
/// Offer a preview only when the displayed file and both patch labels agree.
/// Use the structured path for opening. Patch labels alone never select files.
fn source_patch_available(row : MoonCodeEvidenceRow) -> Bool {
  let path = row.path
  guard row.state is ("pending" | "recorded") &&
    row.sandbox_receipt is None &&
    !row.sandbox_receipt_invalid &&
    path != "" &&
    !source_pane_path_is_unsafe(path) &&
    !row.truncated &&
    !row.diff.contains(" ... diff truncated after ") else {
    return false
  }
  let header = "--- a/\{path}\n+++ b/\{path}\n@@ -"
  row.diff.has_prefix(header) ||
  row.diff.has_prefix("--- \{path}\n+++ \{path}\n@@ -") ||
  (row.diff.has_prefix("diff --git ") && row.diff.contains("\n" + header))
}

///|
fn source_patch_problem(
  state : SourcePaneState,
  message : String,
) -> SourcePaneState {
  source_pane_commit_active({ ..state, status: message, review: None, })
}

///|
/// The unified diff is relative to the current draft. Render only proposed
/// hunks, independently of unsaved edits already made in this buffer. Keep
/// the disk baseline intact, including when closing the preview or undoing.
fn source_patch_preview(
  state : SourcePaneState,
  patch : String,
) -> SourcePaneState {
  if state.server_content is Some(_) {
    return source_patch_problem(state, "Resolve external changes first")
  }
  let doc = source_literal_document(state)
  let preview = match
    doc.preview_unified_diff(patch, expected_revision=doc.revision()) {
    Ok(preview) if preview.changed() => preview
    Err(ContextMismatch(..)) | Ok(_) =>
      return source_patch_problem(state, "Patch no longer matches")
    Err(_) => return source_patch_problem(state, "Cannot preview patch")
  }
  let path = state.requested_path
  guard (
      preview.old_label() == "a/" + path && preview.new_label() == "b/" + path
    ) ||
    (preview.old_label() == path && preview.new_label() == path) else {
    return source_patch_problem(state, "Cannot preview patch")
  }
  let plan = source_review_open({
    ..state,
    baseline: state.draft,
    server_content: Some(preview.result_text()),
  })
  let review = {
    ..plan,
    base: state.baseline,
    external: None,
    proposal: Some(patch),
  }
  guard review.hunks.get(0) is Some(first) else {
    return source_patch_problem(state, "Patch no longer matches")
  }
  source_pane_show_line({ ..state, review: Some(review), }, first.line)
}
