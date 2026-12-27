///|
test "review-only assistant answer preserves fenced patch context and never writes directly" {
  let path = "dispatch-check/dispatch.mbt"
  let patch = "--- a/\{path}\n+++ b/\{path}\n@@ -2,5 +2,5 @@ pub fn vans\n   }\n-  crates / capacity\n+  1 + (crates - 1) / capacity\n }\n \n ///|\n"
  let row : MoonCodeTranscriptRow = {
    role: "assistant",
    status: "done",
    item_id: "reply",
    command_id: "cmd",
    client_turn_id: "request",
    content_parts: [],
    content: "Fix\n```diff\n\{patch}```\nLeave the guard intact.",
  }
  assert_eq(source_answer_patches(row), [(path, patch)])
  let base = "fn vans() {\n  }\n  crates / capacity\n}\n\n///|\n"
  let ready = reviewed_source(base, base)
  let preview = source_patch_preview({ ..ready, requested_path: path, }, patch)
  assert_eq(preview.review.unwrap().proposal, Some(patch))
  assert_eq(preview.draft, base)
  assert_true(preview.pending_save is None)
  let html = render_test_dom(
    component_of_html(
      render_mooncode_transcript_row(
        code_mode_test_dispatch,
        init_model(),
        "s",
        row,
      ),
    ),
  )
  assert_true(html.contains("source-preview-proposal"))
  for
    other in [
      { ..row, role: "user", },
      { ..row, status: "running", },
      { ..row, status: "failed", },
      { ..row, content: "```diff\n\{patch}", },
      { ..row, content: "```diff\n\{patch}\{patch}```", },
      { ..row, content: row.content.replace(old="b/dispatch", new="b/other"), },
      {
        ..row,
        content: row.content.replace_all(old="dispatch-check", new=".."),
      },
    ] {
    assert_true(source_answer_patches(other).is_empty())
  }
  let second = patch.replace_all(old=path, new="资料/工作.mbt")
  let two = { ..row, content: row.content + "\n~~~patch\n\{second}~~~", }
  assert_eq(source_answer_patches(two), [
    (path, patch),
    ("资料/工作.mbt", second),
  ])
}

///|
test "patch review applies two hunks in one draft transaction and rejects a stale click" {
  let path = "src/main.mbt"
  let patch = "--- a/src/main.mbt\n+++ b/src/main.mbt\n@@ -1 +1 @@\n-red\n+绿色\n@@ -3 +3 @@\n-blue\n+🌗\n"
  let base = "red\nunchanged\nblue\n"
  let draft = "red\nlocal\nblue\n"
  let pane = reviewed_source(base, draft)
  let preview = update_source_pane(pane, PreviewSourcePatch(path, patch))
  assert_true(preview.open && !preview.collapsed)
  assert_eq(preview.draft, draft)
  assert_eq(preview.baseline, base)
  assert_true(preview.review.unwrap().proposal == Some(patch))
  assert_eq(preview.review.unwrap().hunks.length(), 2)
  let markup = render_test_dom(
    component_of_html(render_source_review(code_mode_test_dispatch, preview)),
  )
  assert_true(markup.contains("source-apply-proposal"))
  assert_false(markup.contains("source-review-revert"))
  let accept = ReviewSource(ApplyProposal(review_key(preview).digest))
  let modified = update_source_pane(preview, EditDraft(draft + "more"))
  assert_true(modified.review is None)
  assert_eq(update_source_pane(modified, accept).draft, modified.draft)
  let accepted = update_source_pane(preview, accept)
  assert_eq(accepted.draft, "绿色\nlocal\n🌗\n")
  assert_eq(accepted.baseline, base)
  assert_true(accepted.pending_save is None && accepted.review is None)
  let undone = update_source_pane(accepted, UndoEdit)
  assert_eq(undone.draft, draft)
  assert_eq(update_source_pane(undone, RedoEdit).draft, accepted.draft)
  let saving = update_source_pane(accepted, Save)
  assert_eq(saving.pending_save.unwrap().baseline, base)
}

///|
test "patch review loads the evidence file and never targets another buffer" {
  let path = "src/main.mbt"
  let patch = "--- a/src/main.mbt\n+++ b/src/main.mbt\n@@ -1 +1 @@\n-old\n+new\n"
  let evidence = {
    ..mooncode_tool_detail_test_row("pending"),
    path,
    diff: patch,
    truncated: false,
  }
  assert_true(source_patch_available(evidence))
  let html = render_test_dom(
    component_of_html(
      render_mooncode_evidence(
        code_mode_test_dispatch,
        init_model(),
        "session",
        evidence,
      ),
    ),
  )
  assert_true(html.contains("source-preview-proposal"))
  let grouped = render_test_dom(
    component_of_html(
      render_mooncode_live_evidence(
        code_mode_test_dispatch,
        init_model(),
        "session",
        evidence,
        hide_path=true,
      ),
    ),
  )
  assert_true(grouped.contains("source-preview-proposal"))
  assert_true(grouped.contains("Run project checks"))
  assert_false(
    source_patch_available({ ..evidence, sandbox_receipt_invalid: true, }),
  )
  assert_false(source_patch_available({ ..evidence, truncated: true, }))
  assert_false(source_patch_available({ ..evidence, state: "applied", }))
  assert_false(source_patch_available({ ..evidence, state: "cancelled", }))
  assert_false(source_patch_available({ ..evidence, path: "another.mbt", }))
  let pane = init_source_pane("book-demo", "session")
  let loading = update_source_pane(pane, PreviewSourcePatch(path, patch))
  assert_eq(loading.pending_patch, Some(patch))
  let file = @desk.preview(
    @desk.file_entry(workspace_id="book-demo", path~),
    body="old\n",
  )
  let loaded = PreviewResult(source_pane_identity(loading), Ok(file))
  let ready = update_source_pane(loading, loaded)
  assert_true(ready.pending_patch is None && ready.review is Some(_))
  assert_eq(ready.search.selection.unwrap().end.column, 3)
  let other = update_source_pane(loading, RequestSource("another.mbt"))
  let ignored = update_source_pane(other, loaded)
  assert_true(ignored.review is None && ignored.pending_patch is None)
  let wrong = update_source_pane(
    { ..loading, requested_path: "another.mbt", },
    PreviewResult(
      { ..source_pane_identity(loading), path: "another.mbt", },
      Ok(file),
    ),
  )
  assert_true(wrong.review is None)
  let conflict = reviewed_source("old\n", "draft\n", external="external\n")
  let blocked = update_source_pane(conflict, PreviewSourcePatch(path, patch))
  assert_eq(blocked.draft, "draft\n")
  assert_eq(blocked.server_content, Some("external\n"))
  assert_true(blocked.review is None)
}
