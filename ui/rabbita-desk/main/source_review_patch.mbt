///|
/// The edit tool writes through to disk. A review-first answer instead
/// contains a fenced unified diff. Only a complete assistant response can
/// offer it. Keep the body verbatim, including one-space context lines.
fn source_answer_patches(
  row : MoonCodeTranscriptRow,
) -> Array[(String, String)] {
  guard row.role == "assistant" &&
    row.status == "done" &&
    row.content.contains("--- ") &&
    row.content.contains("@@ -") else {
    return []
  }
  let patches = []
  let mut fence = ""
  let mut capture = false
  let body : Array[String] = []
  for raw in row.content.split("\n") {
    let line = raw.trim_end(chars="\r")
    if fence == "" {
      let start = line.trim()
      if start.has_prefix("```") || start.has_prefix("~~~") {
        fence = start[:3].to_owned()
        let language = start[3:].trim()
        capture = language == "diff" || language == "patch" || language == ""
      }
    } else if line.trim() == fence {
      if capture && source_answer_path(body) is Some(path) {
        patches.push((path, body.join("\n") + "\n"))
      }
      body.clear()
      fence = ""
      capture = false
    } else if capture {
      body.push(line.to_owned())
    }
  }
  patches
}

///|
fn source_answer_path(lines : Array[String]) -> String? {
  let mut i = 0
  if lines.get(0) is Some(first) && first.has_prefix("diff --git ") {
    i += 1
    if lines.get(i) is Some(index) && index.has_prefix("index ") {
      i += 1
    }
  }
  guard lines.length() > i + 3 &&
    lines[i].has_prefix("--- ") &&
    lines[i + 1].has_prefix("+++ ") &&
    lines[i + 2].has_prefix("@@ -") else {
    return None
  }
  let before = lines[i][4:]
  let after = lines[i + 1][4:]
  let path = if before.has_prefix("a/") &&
    after.has_prefix("b/") &&
    before[2:] == after[2:] {
    before[2:].to_owned()
  } else if before == after {
    before.to_owned()
  } else {
    return None
  }
  guard path != "" && path.trim() == path && !source_pane_path_is_unsafe(path) else {
    return None
  }
  for j in (i + 3)..<lines.length() {
    if lines[j].has_prefix("diff --git ") ||
      (
        lines[j].has_prefix("--- ") &&
        j + 1 < lines.length() &&
        lines[j + 1].has_prefix("+++ ")
      ) {
      return None
    }
  }
  Some(path)
}

///|
fn source_patch_button(
  dispatch : Dispatch[Msg],
  path : String,
  diff : String,
  named~ : Bool = false,
) -> @rabbita.Html {
  let label = interface_label("code.patch_preview", "Preview patch")
  button(
    class="mooncode-copy-button",
    attrs=@html.Attrs::build()
      .data_set("testid", "source-preview-proposal")
      .data_set("action", "preview-source-patch")
      .title(path),
    on_click=dispatch(SourcePane(PreviewSourcePatch(path, diff))),
    if named {
      label + " · " + @desk.display_name(path)
    } else {
      label
    },
  )
}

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
