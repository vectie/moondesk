///|
// One view of a three-way plan. Positions are in the current draft, even
// after inserting or deleting lines earlier in the file.
#derive(Eq, Debug)
struct SourceReviewHunk {
  line : Int32
  start : Int32
  end : Int32
  before : String
  after : String
  source : @merge.SegmentSource?
  conflict : String?
}

///|
#derive(Eq, Debug)
struct SourceReview {
  path : String
  workspace : String
  revision : Int32
  base : String
  draft : String
  external : String?
  proposal : String?
  plan : @merge.MergeOutcome
  hunks : Array[SourceReviewHunk]
  selected : Int32
  incoming : Map[String, Bool]
}

///|
#derive(Eq, Debug)
struct SourceHunkKey {
  digest : String
  index : Int32
}

///|
#derive(Eq, Debug)
enum SourceReviewAction {
  OpenReview
  CloseReview
  SelectHunk(SourceHunkKey)
  ShowLine(SourceHunkKey)
  RevertHunk(SourceHunkKey)
  ChooseSide(SourceHunkKey, Bool)
  MergeDraft(String)
  ApplyProposal(String)
}

///|
fn source_review_current(
  state : SourcePaneState,
  review : SourceReview,
) -> Bool {
  state.requested_path == review.path &&
  state.workspace_id == review.workspace &&
  state.search.revision == review.revision &&
  state.draft == review.draft &&
  state.baseline == review.base &&
  state.server_content == review.external
}

///|
fn source_review_open(state : SourcePaneState) -> SourceReview {
  let file = "\{state.workspace_id}/\{state.requested_path}@\{state.request_generation}:\{state.save_generation}"
  let input = @merge.MergeInput::new(
    base_text=state.baseline,
    local_text=state.draft,
    remote_text=state.server_content.unwrap_or(state.baseline),
    base_identity=@merge.RevisionIdentity::new(file + ":base"),
    local_identity=@merge.RevisionIdentity::new(
      file + ":draft:\{state.search.revision}",
    ),
    remote_identity=@merge.RevisionIdentity::new(file + ":external"),
  ).unwrap()
  let plan = @merge.merge_three_way(input)
  let offsets = [0]
  for i in 0..<state.baseline.length() {
    if state.baseline[i] == 10 {
      offsets.push(i + 1)
    }
  }
  if offsets.last() != Some(state.baseline.length()) {
    offsets.push(state.baseline.length())
  }
  let hunks : Array[SourceReviewHunk] = []
  let mut start = 0
  let mut line = 0
  for segment in plan.segments() {
    let local_text = match segment {
      Resolved(base_range~, text~, source~) => {
        let original = state.baseline[offsets[base_range.start_line]:offsets[base_range.end_line]]
        let in_draft = if source is Remote { original.to_owned() } else { text }
        if !(source is Unchanged) {
          hunks.push({
            line,
            start,
            end: start + in_draft.length(),
            before: original.to_owned(),
            after: text,
            source: Some(source),
            conflict: None,
          })
        }
        in_draft
      }
      Unresolved(conflict) => {
        hunks.push({
          line,
          start,
          end: start + conflict.local_text().length(),
          before: conflict.local_text(),
          after: conflict.remote_text(),
          source: None,
          conflict: Some(conflict.id().value()),
        })
        conflict.local_text()
      }
    }
    start += local_text.length()
    for i in 0..<local_text.length() {
      if local_text[i] == 10 {
        line += 1
      }
    }
  }
  let selected = hunks.search_by(hunk => hunk.conflict is Some(_)).unwrap_or(0)
  {
    path: state.requested_path,
    workspace: state.workspace_id,
    revision: state.search.revision,
    base: state.baseline,
    draft: state.draft,
    external: state.server_content,
    proposal: None,
    plan,
    hunks,
    selected,
    incoming: {},
  }
}

///|
fn source_review_complete(review : SourceReview) -> Bool {
  match review.plan {
    Clean(_) => true
    Conflicted(plan) => review.incoming.length() == plan.conflicts().length()
  }
}

///|
// These choices edit a local draft. They neither attest to a named reviewer
// nor accept or save an agent proposal. Save still compares the disk baseline.
fn source_review_draft(review : SourceReview) -> String? {
  guard review.plan is Conflicted(plan) else {
    guard review.plan is Clean(clean) else { return None }
    return Some(clean.text())
  }
  let result = StringBuilder()
  for segment in plan.segments() {
    match segment {
      Resolved(text~, ..) => result.write_string(text)
      Unresolved(conflict) => {
        guard review.incoming.get(conflict.id().value()) is Some(incoming) else {
          return None
        }
        result.write_string(
          if incoming {
            conflict.remote_text()
          } else {
            conflict.local_text()
          },
        )
      }
    }
  }
  Some(result.to_string())
}

///|
fn update_source_review(
  state : SourcePaneState,
  action : SourceReviewAction,
) -> SourcePaneState {
  guard source_pane_editable(state) else { return state }
  if action is OpenReview {
    guard source_pane_dirty(state) || state.server_content is Some(_) else {
      return state
    }
    return source_pane_commit_active({
      ..state,
      review: Some(source_review_open(state)),
    })
  }
  guard state.review is Some(review) && source_review_current(state, review) else {
    return state
  }
  fn set_review(review : SourceReview?) -> SourcePaneState {
    source_pane_commit_active({ ..state, review, })
  }
  let digest = review.plan.plan_digest().value()
  let key = match action {
    OpenReview | CloseReview => return set_review(None)
    SelectHunk(key) | RevertHunk(key) | ShowLine(key) | ChooseSide(key, _) =>
      key
    ApplyProposal(expected) => {
      guard expected == digest && review.proposal is Some(patch) else {
        return state
      }
      let document = source_literal_document(state)
      guard document.preview_unified_diff(
          patch,
          expected_revision=document.revision(),
        )
        is Ok(preview) &&
        document.apply_unified_diff(preview) is Ok(_) else {
        return source_patch_problem(state, "Patch no longer matches")
      }
      let next = source_literal_record(state, document.text(), None)
      return source_pane_commit_active({ ..next, review: None, })
    }
    MergeDraft(expected) => {
      guard expected == digest &&
        review.external is Some(current) &&
        source_review_draft(review) is Some(draft) else {
        return state
      }
      let next = source_literal_record(state, draft, None)
      return source_pane_commit_active({
        ..next,
        baseline: current,
        server_content: None,
        review: None,
        status: if draft == current {
          "Saved"
        } else {
          "Merged draft"
        },
      })
    }
  }
  guard key.digest == digest && review.hunks.get(key.index) is Some(hunk) else {
    return state
  }
  if action is SelectHunk(_) {
    return set_review(Some({ ..review, selected: key.index, }))
  }
  guard review.selected == key.index else { return state }
  match action {
    ChooseSide(_, incoming) => {
      guard hunk.conflict is Some(id) else { return state }
      let choices = review.incoming.copy()
      choices[id] = incoming
      let selected = review.hunks
        .search_by(other => {
          other.conflict is Some(identity) && !choices.contains(identity)
        })
        .unwrap_or(review.selected)
      set_review(Some({ ..review, incoming: choices, selected, }))
    }
    RevertHunk(_) => {
      guard review.external is None && review.proposal is None else {
        return state
      }
      let draft = state.draft[:hunk.start].to_owned() +
        hunk.before +
        state.draft[hunk.end:].to_owned()
      let next = source_literal_record(state, draft, None)
      if draft == state.baseline {
        source_pane_commit_active({ ..next, status: "Saved", })
      } else {
        let remaining = source_review_open(next)
        source_pane_commit_active({
          ..next,
          review: Some({
            ..remaining,
            selected: key.index.min(remaining.hunks.length() - 1),
          }),
        })
      }
    }
    ShowLine(_) => source_pane_show_line(state, hunk.line)
    _ => state
  }
}

///|
/// Lines in the source model are zero-based. Deletions can point just
/// beyond the last remaining line, so reveal the nearest surviving line.
fn source_pane_show_line(
  state : SourcePaneState,
  target : Int32,
) -> SourcePaneState {
  let doc = source_literal_document(state)
  let line = target.max(0).min(doc.line_count() - 1)
  let range = @edit.Range::new(
    @edit.Position::new(line, 0),
    doc.line_end(line).unwrap(),
  )
  source_pane_commit_active({
    ..state,
    search: { ..state.search, selection: Some(range), },
  })
}
