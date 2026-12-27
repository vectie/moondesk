# Code review in the editor

In **Code**, open a file and type. **Review changes** shows one hunk at a time. The arrows step through edits, the line number reveals the affected source and **Revert change** edits only that hunk. **Changes** also links each Git hunk to its working file. Deletions jump to a surviving line where possible.

When a file changes on disk during an edit, **Save** returns the current disk revision. Open **Review and merge**, choose a side for each overlapping change and use **Merge into draft**. Non-overlapping changes from both versions are preserved. The merge remains undoable. **Save** compares against the reviewed disk revision, so a further change triggers a fresh review.

For a pending or recorded single-file unified diff with a matching path, the transcript offers **Preview patch**. MoonEdit checks the current draft against the diff. Review the changes and choose **Apply to draft**. All hunks form one undo step. Editing the target draft invalidates its preview. Truncated, mismatched and already applied receipts do not offer this action. This operation neither sends an approval nor writes the file.

## Reproduce

For [a live test](MOONDESK_LIVE_REVIEW_AND_OFFICE.md), give the agent a small failing test and request a complete fenced unified diff for one existing file, without writing it. Include the workspace-relative path in both headers. Wait for the answer to finish, preview, apply, undo and redo. A tool that writes a change directly has already modified the source. Use Changes to inspect that result.

Follow the [editor driver setup](CODE_EDITOR_WORKFLOW.md#run). Leave `MOONDESK_APP` and `MOONDESK_UI` unset to exercise the installed package. Set `MOONDESK_SHOTS` to a scratch directory for browser screenshots. Keep the native window visible through the final Git jump. Option-Tab includes buttons in WebKit’s focus order and reveals the hunk controls inside the scrollable Changes panel.

```sh
moon run scripts/verify-code-editor.mbtx --target js -- webkit --review
moon run scripts/verify-code-editor.mbtx --target js -- chromium --review
moon run scripts/verify-code-editor.mbtx --target js -- native --review
```

The driver creates a disposable MoonBook, a Git repository and a fresh process of the packaged sidecar. It opens a 5,000-line, 245,278-character file through the Files panel. It tests local hunk navigation and revert, writes an external revision, waits for HTTP 409 and reviews the conflicting and non-conflicting edits. It compares the full text before and after undo, redo and explicit save, including bytes on disk. It then opens the second Git hunk in another file and checks the selected line.

For the final step the browser replays a single synthetic MoonCode conversation containing a numbered unified diff. The editor, Git projection, HTTP source reads, conflict and save run against the real sidecar throughout. The proposal changes line 2 from `42` to `43`. The test checks the selected range, explicit apply, one-step undo and redo, dirty state and unchanged disk content. This check does not require a live model or send a message.

## Regression evidence

WebKit reproduced a lost 409 body and a Git jump to the right file at line 1. Restoring the response payload fixed the first issue. A path-scoped selection request, consumed after the editor switches documents, fixed the second. Both WebKit and Chromium passed the staged release checks with the installed sidecar. They confirmed the merge, exact disk contents after Save, a direct jump to line 19 and a replayed proposal that selected line 2 on the large file. Reducer tests additionally cover independent conflict choices, stale clicks, grouped evidence, external deletion, CRLF, emoji and multi-hunk changes.
