///|
fn reviewed_source(
  base : String,
  draft : String,
  external? : String,
) -> SourcePaneState {
  let started = update_source_pane(
    init_source_pane("book-demo", "session"),
    RequestSource("src/main.mbt"),
  )
  let preview = @desk.preview(
    @desk.file_entry(workspace_id="book-demo", path="src/main.mbt"),
    body=base,
  )
  let loaded = update_source_pane(
    started,
    PreviewResult(source_pane_identity(started), Ok(preview)),
  )
  let edited = update_source_pane(loaded, EditDraft(draft))
  let state = if external is Some(text) {
    let saving = update_source_pane(edited, Save)
    update_source_pane(
      saving,
      SaveResult(saving.pending_save.unwrap(), SourceConflict(text)),
    )
  } else {
    edited
  }
  update_source_pane(state, ReviewSource(OpenReview))
}

///|
fn review_key(state : SourcePaneState) -> SourceHunkKey {
  let review = state.review.unwrap()
  { digest: review.plan.plan_digest().value(), index: review.selected, }
}

///|
test "local review is lazy and one hunk can be reverted and undone" {
  let before = "first\r\nkeep 😀\r\nlast"
  let draft = "first\r\nnew 😀\r\nkeep 😀\r\nend"
  let state = reviewed_source(before, draft)
  assert_eq(state.review.unwrap().hunks.length(), 2)
  let key = review_key(state)
  let next = { ..key, index: 1, }
  let selected = update_source_pane(state, ReviewSource(SelectHunk(next)))
  let jumped = update_source_pane(selected, ReviewSource(ShowLine(next)))
  assert_eq(jumped.search.selection.unwrap().start.line, 3)
  assert_eq(jumped.search.selection.unwrap().end.column, 3)
  let reverted = update_source_pane(jumped, ReviewSource(RevertHunk(next)))
  assert_eq(reverted.draft, "first\r\nnew 😀\r\nkeep 😀\r\nlast")
  assert_eq(reverted.review.unwrap().hunks.length(), 1)
  assert_eq(reverted.review.unwrap().selected, 0)
  let stale = update_source_pane(reverted, ReviewSource(RevertHunk(key)))
  assert_true(stale == reverted)
  let undone = update_source_pane(reverted, UndoEdit)
  assert_eq(undone.draft, draft)
  assert_true(undone.review is None)
  let closed = update_source_pane(state, ReviewSource(CloseReview))
  let markup = render_test_dom(
    component_of_html(render_source_review(code_mode_test_dispatch, closed)),
  )
  assert_true(markup.contains("source-review-open"))
  assert_false(markup.contains("first"))
  assert_false(markup.contains("keep"))
}

///|
test "three-way merge applies an editor transaction before the next explicit save" {
  let original = "draft\nshared\nC\n"
  let incoming = "A\nshared\nagent\n"
  let state = reviewed_source("A\nshared\nC\n", original, external=incoming)
  let key = review_key(state)
  let reviewed = state.review.unwrap()
  assert_true(reviewed.plan is Clean(_))
  assert_eq(reviewed.hunks.length(), 2)
  let composed = update_source_pane(state, ReviewSource(MergeDraft(key.digest)))
  assert_eq(composed.baseline, incoming)
  assert_eq(composed.draft, "draft\nshared\nagent\n")
  assert_false(composed.saving)
  assert_true(composed.server_content is None)
  assert_true(composed.review is None)
  let saving = update_source_pane(composed, Save)
  assert_eq(saving.pending_save.unwrap().baseline, incoming)
  assert_eq(saving.pending_save.unwrap().content, composed.draft)
  let undone = update_source_pane(composed, UndoEdit)
  assert_eq(undone.draft, original)
  assert_eq(undone.baseline, incoming)
}

///|
test "conflict choices are independent, survive switching files and reject stale actions" {
  let state = reviewed_source(
    "A\nB\nC\nD\nE",
    "mine\nB\nsecond\nD\nlocal",
    external="theirs\nB\nother\nD\nE",
  )
  let key = review_key(state)
  let apply = ReviewSource(MergeDraft(key.digest))
  assert_false(source_review_complete(state.review.unwrap()))
  assert_true(update_source_pane(state, apply) == state)
  let markup = render_test_dom(
    component_of_html(render_source_review(code_mode_test_dispatch, state)),
  )
  assert_true(markup.contains("mine"))
  assert_true(markup.contains("theirs"))
  assert_true(source_save_disabled_label(markup, "Merge into draft"))
  let chosen = update_source_pane(state, ReviewSource(ChooseSide(key, false)))
  assert_eq(chosen.review.unwrap().selected, 1)
  let other = update_source_pane(chosen, RequestSource("other.mbt"))
  assert_true(other.review is None)
  let returned = update_source_pane(other, SwitchBuffer("src/main.mbt"))
  let next = update_source_pane(
    returned,
    ReviewSource(ChooseSide(review_key(returned), true)),
  )
  assert_true(source_review_complete(next.review.unwrap()))
  let result = update_source_pane(next, apply)
  assert_eq(result.draft, "mine\nB\nother\nD\nlocal")
  assert_eq(result.baseline, "theirs\nB\nother\nD\nE")
  let edited = update_source_pane(next, EditorDraft("new text", true, false))
  assert_true(edited.review is None)
  assert_true(update_source_pane(edited, apply) == edited)
  let reopened = update_source_pane(edited, ReviewSource(OpenReview))
  assert_true(update_source_pane(reopened, apply) == reopened)
}

///|
test "external deletion remains a real choice and choosing it makes the buffer clean" {
  let state = reviewed_source("old", "mine", external="")
  let key = review_key(state)
  let selected = update_source_pane(state, ReviewSource(ChooseSide(key, true)))
  let merged = update_source_pane(
    selected,
    ReviewSource(MergeDraft(key.digest)),
  )
  assert_eq(merged.baseline, "")
  assert_eq(merged.draft, "")
  assert_false(source_pane_dirty(merged))
  assert_eq(update_source_pane(merged, UndoEdit).draft, "mine")
}

///|
test "mounted review keeps its only undo history in CodeMirror" {
  let state = reviewed_source("one", "two")
  let edited = update_source_pane(state, EditorDraft("three", true, false))
  let reopened = update_source_pane(edited, ReviewSource(OpenReview))
  let reverted = update_source_pane(
    reopened,
    ReviewSource(RevertHunk(review_key(reopened))),
  )
  assert_eq(reverted.draft, "one")
  assert_true(reverted.review is None)
  assert_true(reverted.search.undo.is_empty())
  assert_eq(reverted.search.editor_history, Some((true, false)))
  assert_eq(reverted.search.revision, edited.search.revision + 1)
}
