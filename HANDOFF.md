# MoonDesk handoff notes

## Live coding review and Office refresh

See [the installed app checks](docs/qualification/MOONDESK_LIVE_REVIEW_AND_OFFICE.md).
MoonClaw edits can already be on disk when the receipt arrives. For a
review-first task, request a fenced, numbered single-file unified diff
without a write. Keep leading context spaces in the completed answer.
Preview checks the current draft, Apply updates the draft, and only Save
writes it. An edit receipt is not a pending proposal. A successful tool
transport with nonzero test exit code is not a successful test run.

Watch the idle editor separately from typing. Assigning the same disabled
state to an observed button can schedule another sync on every frame.
Also check the generated workbook and an imported filtered PivotTable.
The generated sheet alone misses offsets, field selection and subtotals.
Run the release sidecar build as well as the native unit tests after
changing PDF chart traversal. See the [MoonLeaf notes](../moonleaf/docs/project/HANDOFF.md).

Measure macOS physical footprint including compressed memory. Group the
runtime, sidecar and WebKit helpers by launch, and report build processes
and independent daemons separately. Use the same watch replay and inspect
the bottom offset and DOM changes alongside presentation timing. A paint
deadline can unblock UI commits while WebKit still delays display callbacks.
Vite consumes `maxWorkers` before calling Terser. Keep it out of direct
minifier tests. The serial build reduces peak memory and can take longer.

## Code viewport and Office outputs

See [the editor and document workflow notes](docs/qualification/MOONEDIT_MOONLEAF_WORKFLOWS.md).
In the source view a hidden textarea mirrors the draft for workspace actions.
Assigning its value puts its selection at EOF. Import only a saved position
or an explicit jump, and consume a jump after the target document has mounted.
On macOS, Option+[ can report a smart quote. Match the physical key too.

Use CodeMirror's scroller for Back and Forward. The hidden textarea always
reports zero scroll. Restoring only the caret can move the viewport by several
lines. The browser `--composition` check compares both across two distant jumps.
In the browser driver, use a locator for Files. During initial book loading the
header can move and leave the schedule button under the old Files coordinates.

Use both the default 5,000-line run and `--medium` for editor timing. The
large fixture exceeds the declaration outline limit. It missed a scan that
blocked every input in the smaller file. Keep Edit tools closed for normal
typing, then open it and verify the current draft is indexed. Measure the
time spent in the input handler separately from the next frame. WebKit can
continue dispatching keys and timers between delayed animation callbacks.

Check a one-slide presentation with the real preview open. A missing navigation
rail must leave a single full-width column. The sheet toolbar has text and
sheet names, so it cannot inherit fixed widths from formatting icon buttons.
Keep the native sidecar and the Book panel together when updating the app.
The inspector returns the source revision and available names for each format.

Verify a generated workbook before opening it in a spreadsheet app that
refreshes pivots on load. After changing Data!C2 from 8 to 12, check the
saved Data!C4 total of 15, the changed chart point and Pivot!C4 of 12.
The initial grouped values can remain stale even when the chart and total
are correct. See the [chart workbook contract](../moonleaf/docs/CHART_WORKBOOKS.md)
for the supported summary layout.

## Workspace edit conflicts

Rabbita 0.17.2 discards non-2xx response bodies. The requested-selection
test scheduler still decodes all JSON, so an HTTP fixture can miss a broken
409 flow. Use `post_workspace_edit` for editor mutations that need the
external version or error message. Exercise the real sidecar by changing
the file on disk after typing, then save, merge and save again. Merging is
one draft edit. Only Save writes back against the reviewed external version.

## Editing source files and spreadsheet formulas

The `xlsx-cell` route uses MoonLeaf's `read_sheets` and `set_cell_value`.
Keep the worksheet part for identity and resolve its actual name and
one-based coordinates before editing. Supply the expression alone for
formulas. A cached value supplied by the client can be stale. The Book
grid shows the saved workbook while the formula bar holds a draft.
Verify Sheet1 A1 changes from `1+1` to `SUM(1,2,3)` and reopens with 6,
including dependent cells. If recalculation fails the file stays unchanged.

Time source Replace All separately from composer input. MoonEdit batches
matches against one document snapshot and records one undo transaction.
Avoid copying the document per match during equality checks or application.
See the [comparison and reproduction notes](docs/qualification/MOONEDIT_MOONLEAF_COMPARISON_e799a655.md).

## MoonCode streaming in the packaged WebKit view

Several Rabbita commands may finish before one paint. An AfterRender
callback per command used to tell every workspace listener to read the
same DOM state repeatedly. Keep pending refreshes scoped to one mounted
app. A prompt edit can update the controls without invalidating the rail
or transcript. A watch can change task order, title, counts and status.
Let editor, Git and navigation actions invalidate their own views.

Reject a recording if the window became hidden, even when the app kept
serving the session. Browser automation can bypass the native input queue.
Use the [frame and input probe](docs/qualification/MOONCODE_FRAME_DELIVERY_940ec228.md)
before attributing a long frame to JavaScript or a burst to the composer.

Reopen and export the same long conversation after a live test. MoonClaw
indents its session detail response and sends a compact watch snapshot.
The same 28-turn journal measured 2,030,396 and 1,336,326 characters.
The old generic limit let streaming succeed while the next open failed
with a false 404. Test listing, detail, watch and the next turn together.

Watch reuse depends on immutable turns. Only the worker can establish that
all fields match. Never reuse a decoded turn by its ID or position alone.
Release both representations on a terminal reply, disconnect, idle timeout
or session replacement. A worker reconstructing a delta still needs its
previous turn list until conversion finishes. Keep the blob
readable for fallback if worker startup, decoding or delivery fails.
See [long conversation measurements](docs/qualification/MOONCODE_LONG_TRACE_3d845c71.md).

Tool cards change `data-state` inside the transcript. That used to wake
the workspace overlay, rewrite unrelated composer attributes and wake more
observers. Skip only wholly local mutation batches. New message actions
still need Compare, and voice replies still need to reach a waiting reader.
Exercise mixed batches and actual task list changes. Keep locale lookup
reuse within one synchronous pass and reset it on a preference write.
Draft storage can coalesce edits, but drain it before a session handoff
or acknowledgement so a pending timer cannot overwrite the next draft.
See [observer and input measurements](docs/qualification/MOONCODE_OBSERVERS_f9ccd523.md).

Count completed tool history separately from the active turn when choosing
the initial transcript window. A successful turn can contain failed shell
attempts. Treating every such step as a pending failure kept the entire
initial page mounted. Check the actual number of rows, then scroll to the
top and verify the same message stays put as older rows appear automatically.

Check the scroll position alongside frame timings. WebKit can move the view
up by one row when the trailing skill is replaced. A detached transcript can
look much faster while the newest output is thousands of pixels off screen.
Measure at the bottom, then scroll up during updates and verify the reader
keeps their place. Keep accessibility snapshots out of the frame-only pass.
See [packaged replay measurements](docs/qualification/MOONCODE_WEBKIT_ea362e03.md).

Retest with the normal book list too. A collapsed disclosure still creates
virtual nodes for every book. Only reuse inactive, empty headings with the
same ordered IDs and labels. Keep review actions live when reusing tool cards.
On Send, resume following in capture before the button changes to Stop.
Composer resizing can change the viewport without changing scrollHeight.
Observe the viewport and the tail after layout, and use the shared frame
deadline for pending work if WebKit suspends frames. Preserve explicit scroll
gestures and the anchor when loading older messages.

Record visibility and separate keydown delivery from input-to-frame timing.
Pasting, injecting a burst of keys and typing at a steady rate produce
different queues. A covered window can keep receiving session updates while
animation callbacks stop. See the [live check](docs/qualification/MOONCODE_LIVE_e17d54b6.md).

Keep the Code prompt's native spellcheck off. Alternating the setting in
the same WebKit window changed keyboard delivery time even with identical
text and tool history. During IME composition, confirm the marked text has
committed before testing another input method. Keep a separate pass without
accessibility reads and compare with an empty native textarea.

The composer owns its live text. Preserve the draft revision on every edit
and invalidate the view whenever a visible control changes. Test whitespace,
clearing, draft restoration, and a second prompt typed before the first
reply finishes. Idle file import polling used to send two workspace updates
every 1.2 seconds. Deliver the captured batch directly and check drop and
paste outside Book as well. See [keyboard measurements](docs/qualification/MOONCODE_INPUT_af453055.md).

The watch worker and the UI must share the same preceding turn positions.
Scope both to one session and watch generation. Release them together on
completion, failure, navigation or after 30 seconds without a large update.
Only the worker can send an
undefined marker. Treat JSON null as data and validate every reconstructed
snapshot through the normal protocol decoder. Regenerate the worker with
`moon run scripts/build-web.mbtx` and check the installed asset over HTTP.

## MoonCode in the normal desktop workspace

Check the actual MoonGate model with a tool request. A healthy catalog can
coexist with an expired sign-in. The desktop gateway uses opt-in same-account
CLI renewal. MoonFort is a separate MoonClaw configuration and its registered
root must match the selected MoonBook. Test a failing command and a passing
follow-up. A local sandbox receipt records scratch changes, including compiler
outputs. Never open these paths as files from the live book.

Stop the app before replacing an external daemon. A previous managed service
descriptor can otherwise start a second daemon and take the workspace lock.
Verify the entire launch argument array after an edit. On this Mac changing
index zero with plutil inserted a second executable path. Check the new
process and the app's reported version after launch.

Share only in-flight suite lookups. MoonClaw fbcc225f groups visible book
roots by physical store, so a selected session no longer scans every snapshot
once per book. See the [normal-workspace checks](docs/qualification/MOONCODE_NORMAL_4ec385a3.md).

## Packaged MoonCode follow-ups and WebKit paints

A responsive watch and an advancing journal do not prove the chat was painted.
In a covered macOS window, wait past the three-second input grace period,
then complete a turn without interacting with the window. Inspect the work
row and composer before clicking. A click releases pending paints and can
hide the failure. A changed snapshot now wakes the workspace scheduler.
Keep heartbeats out of the wake path and test both hidden and visible windows.
Do not move evidence nodes outside Rabbita or reuse approval handlers.

If the coding service will not start, check which process owns the workspace
and whether its health endpoint responds. An older external daemon can own
the lock. On macOS, exporting a path to a nonexistent legacy sandbox config
also prevented default workspace pairing. Preserve explicit operator config.
Model discovery does not prove a provider accepts a request. Test a real
skill read and follow-up separately from shell execution. The latter requires
a configured MoonFort route. See the [live checks](docs/qualification/MOONCODE_LIVE_a4cf5822.md).

## MoonCode live replay and composer ownership

Keep the composer model raw. The submit getter serializes attachments. Calling it during render previously copied selected code into the draft, where it survived removal. Test incremental typing and paste, inspect the command body and switch sessions after a delayed receipt. The first send changes the draft storage key when the service assigns an ID. Verify a follow-up survives a round trip through another chat, and that the response cannot pull a user back from Packs.

Keep evidence sections in the Rabbita view. Moving a renderer-owned child in the browser once froze navigation on history prepend. After loading earlier rows, click another tab. Cache only the active transcript and invalidate on changed output even for identical IDs. Measure replay using the same transport on both builds. Playwright interception adds noticeable overhead in WebKit for multi-megabyte snapshots. For trace import use a disposable store and check that a rejected same-ID replacement preserves prior spans. See the [replay findings and verification](docs/qualification/MOONCODE_REPLAY_cdf28e07.md).

## 2026-12-17 · File-backed MoonFish submissions

The inbox size check also applied to the registry path, even though the Book only gets a link. Validate the Book and the registry envelope first, then return the exact draft receipt. Apply inbox size checks only to ordinary editable drafts. Test with source larger than the inbox budget and check that the Book still contains a single link.

## 2026-12-15 · MoonFish registered tools

For automated MoonFish code proposals only, set `delivery` to `registry`. Code and result acknowledgements share one Book pointer at `inbox/moonfish-tools.json`. A proposal receipt acknowledges the exact draft, it does not mean MoonFish accepted that version. Read the registered version from MoonFish after the two matching MoonProj receipts. Ordinary interactive proposals still produce editable drafts. Preserve existing drafts and prior records.

## Editable MoonBit research drafts, 2026-12-15

For a code proposal containing MoonBit, stage the exact source beside its JSON specification in a digest-named inbox subdirectory. Re-delivery must preserve edits to both files. The source is a draft. The worker compiles a pinned copy in a temporary project without granting the Book build or execution privileges. Wiki and formula receipts keep their original shape.

## Wiki and Code proposals, 2026-12-15

`book propose BOOK REQUEST.json` can stage a source note under wiki/reviews or a declarative tool draft in the same Book's inbox. It uses the workspace write boundary and a content-derived filename. Never infer acceptance, an interactive MoonCode session, execution or pack activation from its draft receipt. Existing local edits must survive delivery retries.

## MoonBit web and utility sources, 2026-12-13

The web app and Node commands keep their launch paths. Edit the packages and
entry descriptors under `ui/desk-web`. See its README for regeneration, offline
tests and the separate desktop smoke driver. A Vite config must expose the
literal `import.meta.url` property to the config bundler or MoonLeaf Workers
resolve under `node_modules/.vite-temp`. Playwright serializes callbacks to a
different realm, so keep all their dependencies inside each generated probe.
Use checked host calls when asynchronous handlers need to catch exceptions.

Keep editor navigation in `source_editor_runtime_js/navigation.mbt`.
Combining that code with the formatted main module exceeds the existing
120,000-character source-outline limit. The offline page tests cover browser
message source checks, login result handling and living-artifact rendering.
For desktop smoke checks use a fresh browser profile for each scenario.
The isolated empty-library overlap and Markdown editor route timeout were
also observed with the preceding build and driver.

## Packaged navigation, 2026-12-13

Rabbita 0.17 coalesces paints behind a single animation frame. In the macOS
WebView a covered window kept processing messages for over four minutes
without another paint. PDF controls can still work while the selected tab,
content and URL wait for that frame. The original incident had no trace.
With frames withheld, WebKit reproduced that combination on the old bundle.

Use the shared workspace frame scheduler for startup, Rabbita paints and Code
restoration. A click can arrive before visibility changes, and opening a file
can require several more paints to restore its selection and PDF. Background
windows beyond the input grace period have no repeating recovery timer.
Check the generated Window binding in vite.config.js when upgrading Rabbita.

Key the main content by destination. Reusing Code's session-list node for
Desk's recent work let the virtual DOM clear its children while the JS cache
still considered the list current. Run scripts/work_continuity_smoke.mjs
with the packaged sidecar, assets and TeX tools. It exercises repeated returns
and checks the URL, active tab, selection and PDF before releasing held frames.

## MoonLeaf browser previews, 2026-12-12

The worker API requires the local MoonLeaf 0.1.54 sources. Version 0.1.53
lacks the display-list entry points. Keep the root and UI manifests aligned
when publishing the library.

Wiki Word and MoonStem PDF previews now load separate local MoonLeaf workers
on demand. The November Wiki entry describes the old browser dependencies.
The new Word reader passes the original archive through MoonLeaf OPC checks.
Keep title and edit bindings tied to source paragraph index and matching prose.
Never save the display scene, generated counters or equation markup. Documents
outside the supported flow layout retain the explicit text fallback.

The PDF worker owns one document, emits one page at a time and expires on
timeout or editor disposal. Missing outlines use system glyphs with a visible
notice. A page using unsupported drawing operators can fail. Always preserve
the original PDF download and the previous successful preview in that case.

Run `npm run test:moonleaf` from `ui/rabbita-desk` after editing either
MoonBit worker entry or MoonLeaf. Build the UI before `npm run test:bundle`.
The bundle test exercises both minified workers using local DOCX and XeLaTeX
fixtures and checks that stale vendor chunks are absent. Keep the generated
workers on the same release/debug path as the Rabbita app.

With host-provided Chrome and Playwright, `npm run test:moonleaf-browser`
exercises both built views in an offline browser. Set `NODE_PATH` to the
directory containing Playwright when it lives outside the app. Keep `TMPDIR`
inside the test workspace. Screenshots land under `_build/leaf-check`. The
test isolates the shell bootstrap so it can run without workspace credentials.

Keep pdflite in both MoonDesk workspaces. Removing the sibling in 7f41d040
silently selected the registry decoder. Nested workspace choices do not
propagate, so the saved-font q/Q test passed inside MoonLeaf and failed
in the desktop workspace. The checkout action pins MoonLeaf 0.1.54 and the
repaired pdflite 0.3.6. Verify both from this repository root.

```sh
moon test --target native ../moonleaf/pdf_text
moon -C ui/rabbita-desk test --target js ../../../moonleaf/pdf_text
```

Read this with `AGENTS.md` before starting work. Record concrete pitfalls and
their resolution here; keep task-specific evidence in `docs/`.

## Packaged document checks, 2026-12-13

- Check Word edits in the full shell. Wait for the editable paragraph and
  type into it with the keyboard. WebKit's automated fill left the original
  title intact inside the shadow root. Confirm the draft and enabled Save
  button before testing cancellation or saving. Check the footnote both as
  a reference and as a note after reload.
- A focused export icon can show a tooltip that takes the first Escape.
  Use the drawer close button after downloading on narrow screens. Exercise
  Escape separately after saving, before focusing the export icon.

## Report sources and Pack recovery, 2026-12-13

- Begin the report check at Desk with a fresh MoonBook. Deep links and
  pre-filled paths missed a blank source picker. A recently used table
  says nothing about which number is being checked. Match the exact
  passage, occurrence and source header before reusing the selection.
  A second numeric column needs an explicit choice. Saving a new receipt
  keeps earlier sources available through the existing version ledger.
- A failed Pack catalog request used to render the successful empty state.
  Keep retry scoped to the catalog. A late response from the previous
  library or request must never replace the current catalog. Cover the
  catalog with `inert` when an app opens, then return focus on Back. Exclude
  inert ancestors from outside-click and Escape handlers too. Otherwise a
  click on Back destroys the underlying drawer before it can receive focus.
- The new checks in `scripts/work_continuity_smoke.mjs` cover a two-table
  revision, re-opening the first source after another edit, and simulated
  service recovery. Allow keyboard focus on the first file in the picker.
  Focusing the parent-folder icon put its tooltip over that file at 390px.

## Returning to work, 2026-12-12

See [delivery and verification](docs/design/work-continuity/DELIVERY.md).
The shared jobs directory once returned all 48 runs for each unrelated book.
Use `moonclaw_run_index.mbt` for lists and direct reads. Keep unknown owners
in library history. Match threads by explicit run IDs before using unique
legacy paths. Reused output paths do not identify prior file contents.

- Persist the schedule binding only after MoonTown acknowledges the owner.
  Test from a fresh client. Retry uses the owner's run-now operation, which
  also enables a paused schedule. Check retained bytes before offering an
  older output. The timestamp alone cannot prove which command wrote it.
- Use the same origin as the sidecar for write tests. A standalone Vite
  origin can read through the proxy while writes fail. Markdown content is in
  the preview's open shadow root. Localize the actions there and keep source
  text intact. Research fields track completion, not quality.
- A live daemon PID and listening socket can still leave HTTP unanswered.
  Bound the health check. Session reads should not wait for provider and
  login readiness. For local integration tests match the launcher's app data
  directory and control configuration. A missing app data path can produce
  a false stale-install diagnosis. Leave real schedules alone in rehearsals.
- The workspace comparator must preserve order on mixed-case and Unicode
  titles. Compare precomputed lowercase character arrays. Per-comparison
  conversion and repeated scans for duplicate names scale poorly.
- Verify a cold and repeated Book restore. The workspace state can arrive
  before the corresponding chat nodes. Never write that temporary empty
  projection as a new conversation revision. Keep local position changes
  separate from edits and retain the typed result payload after rendering.
- For an isolated MoonTown test, register the active pack and its local
  runtime and use the real path of the temporary book. On macOS /var and
  /private/var refer to the same directory but the owner requires the latter.

## MoonGate progress — 2026-12-12

Use the active canonical turn's optional `gateway` extension. Never infer
progress from the latest provider request, a timer or a different session.
The link uses only a loopback origin and a per-call round key. Do not append
the Book path, prompt or session. Keep the link outside folded work details,
hide completed/cancelled state, and preserve Stop and Retry. Old MoonClaw
versions omit the extension; MoonDesk does not poll MoonGate itself.

## MoonStem LaTeX build and preview, 2026-12-02

MoonDesk calls the sibling MoonStem helper through `internal/trusted_host_process`.
Use `MOONSTEM_BIN` for the executable printed by `moon build --target native
--release cmd/main` in MoonStem. Use `MOONSTEM_TECTONIC` when the Tectonic
executable lives outside the usual installation paths. The source editor
builds the saved main `.tex` file and keeps the last PDF visible on a failed
rebuild. The helper and browser viewer load only on demand.

The macOS sandbox must permit reading the literal root directory `/` for
dyld startup. A `subpath` rule there would expose the host filesystem. The
sandbox also needs access to macOS DNS and trust services for first-time
Tectonic downloads. Cold formats take substantially longer than cached
builds. The PDF.js worker ships as `.mjs` and must be served as JavaScript by
the native asset server.

Verified a cold-cache two-page build with an included chapter. Chromium and
WebKit both render and download the PDF from the native server. The build
error test checks line navigation and preservation of the last successful
preview. A local copy of the APA7 research plan compiled to 25 pages after
retrying a transient HTTP 500 from the TeX package mirror.

## Installed MoonStem on the local Mac, 2026-12-02

Rebuilt the arm64 release sidecar and Rabbita assets and installed them in
`/Applications/MoonDesk.app`. The local bundle carries MoonStem and Tectonic
0.17.0 in `Contents/MacOS`. The launcher sets `MOONSTEM_BIN` and
`MOONSTEM_TECTONIC` relative to the bundle. The existing Lepusa manifest and
live workspace configuration were preserved. The former bundle is retained at
`~/.local/share/moondesk-moonstem-20261202.VI9joB/MoonDesk-before-MoonStem.bundle`.

The rebuilt app and rollback both pass strict deep signature verification.
In the installed WKWebView on macOS 26.2, Build PDF displayed both pages of a
two-file document and the preview switched to actual size. The installed
assets and sidecar also passed the browser preview on port 4201. The app was
then relaunched on the usual live workspace. Port 4199 is a separate process.
This checks the local macOS 26.2 install. The rebuilt sidecar still imports
`posix_spawn_file_actions_addchdir_np`, despite a minimum-version header of
15.0, so the earlier macOS 15 deployment caveat still applies.

## Downloads LaTeX audit, 2026-12-02

The installed MoonStem helper built the Chinese résumé. The eight APA7 drafts
and the report required XeLaTeX plus Biber. Tectonic returned an opaque
`No such file or directory` for several Biber documents, so treat that
diagnostic as a possible missing bibliography backend. On this Mac the
packaged Biber could run separately against a verified local bibliography,
while its bootstrap failed under the XeLaTeX sandbox. The audit ran Biber
with `--noconf` between the two confined XeLaTeX builds.

The durable audit directory is
`~/.local/share/moonstem-downloads-20261202.W3ZPEZ`. Working copies contain
the source and font fixes. All 10 PDFs passed page-count and text extraction
checks. Nine generated bibliographies with zero undefined citations. The
originals in Downloads and the installed app were left in place.

## Installed XeLaTeX and Biber, 2026-12-02

The local arm64 MoonDesk bundle includes TeX Live 2026, with its launcher
setting `MOONSTEM_TEXLIVE_ROOT` relative to the bundle. A universal Biber
binary tries to invoke `lipo` during its PAR bootstrap, which fails in
MoonStem's compiler sandbox. Package its upstream arm64 slice on this Mac.
It runs inside the existing sandbox. Keep XeLaTeX's file-and-line diagnostics
visible in latexmk output so compile errors can still link to source.

In the installed WKWebView, Build PDF rendered all ten repaired Downloads
working copies: APA7 copies 1–8 had 11, 10, 10, 11, 9, 14, 11, and 8 pages.
The report had 17 pages and the Chinese résumé had one. The browser smoke
test also rendered report pages 1 and 2. The originals in Downloads were
untouched. The verification workspace and prior signed bundle are under
`~/.local/share/moondesk-biber-20261202.iwWNna`. The local sidecar targets
macOS 26.0 and was verified on macOS 26.2.

### Imported MoonStem projects in the live workspace

The ten verified copies are now separate MoonBooks under the installed app's
live `books` directory. They use IDs `moonstem-apa7-1` through `moonstem-apa7-8`,
`moonstem-report`, and `moonstem-chinese-resume`. Each import copied the project
tree with a `book.json` manifest. After importing through `/api/workspaces/import`,
refresh the MoonBook list in an already-open Desk window to see the new entries.
The main files are `shortsample.tex`, `main.tex`, and `resume.tex`, respectively.
All ten main files matched the verified sources over the live app's file API,
and all ten builds from their individual MoonBook roots matched the audit page
counts.

## Pure-UI audit fixes: MoonGate links, storage guards & Code title clamping — 2026-11-25

- Added a direct **Open MoonGate** link (`http://127.0.0.1:15721/ui/rabbita#providers`, `data-testid="moonclaw-open-moongate"`) inside `Coding setup → Models` (`mooncode-setup-runtime.js`).
- Replaced unguarded `globalThis.localStorage` default parameters and writes in `review-findings.js`, `source-navigation.js`, `source-position-memory.js`, `interface-locale.js`, and `task-schedule-runtime.js` with `try/catch` guards.
- Added `moonsuite:navigate` handoff in `workspace-motion-runtime.js` so embedded Wiki links targeting MoonProj (`127.0.0.1:4173`) navigate the parent host instead of nesting iframes, and clamped verbose Code session titles in `styles/moondesk-code-clean.css`.
- Verified live via Vite build + `test:bundle` (3/3) + `test:i18n` (20/20) + `test:dom` (8/8) + `workspace-motion-runtime.test.mjs` (4/4), installed into `/Applications/MoonDesk.app`, strictly signed, and verified `moongate/glm-5.3.flash` auto-discovered & selected in Code mode.

## Code assistance setup routes users to MoonGate — 2026-11-25

Replaced stale direct-provider onboarding copy in Code assistance with truthful MoonGate-first guidance:
- **Root cause**: MoonDesk Code routes models strictly through `moondesk → moonclaw → moongate` (`moongate/*` prefix), yet `InstalledNeedsConfiguration` prompted users to "Connect Codex, GitHub Copilot, or OpenRouter".
- **Fixes**:
  - Updated `capability_state.mbt` and `locales/{en-US,zh-Hans}.json` (`Configure models in MoonGate` / `请在 MoonGate 中配置模型`, primary action `Open MoonGate` / `打开 MoonGate`).
  - Updated `render_moonclaw_first_run_setup` (`desk_code_assistance_views.mbt`) to present **Open MoonGate** (`http://127.0.0.1:15721/ui/rabbita#bindings`, `data-testid="moonclaw-open-moongate"`) and **Check setup** upfront, while moving legacy direct Codex/Copilot/OpenRouter setup inside a collapsed `<details>` (`Direct provider sign-in (advanced)` / `直接连接模型账户（高级）`).
  - Wired `workspace-motion-runtime.js` to post `moonsuite:open-url` to the parent host when embedded inside MoonProj's iframe.
- **Verification**: `vectie/moondesk-rabbita/main` (845/845), Vite build, `test:bundle` (3/3), `test:i18n` (20/20), `test:dom` (8/8), and `workspace-motion-runtime.test.mjs` (4/4) all passed. Installed into `/Applications/MoonDesk.app` (assets first, `index.html` last), strictly signed, and verified live on `http://127.0.0.1:4201/`.

## Desk dot-folder hiding & Code page zero-reflow layer cleanup — 2026-11-25

Decluttered the Desk file browser/sidebar and eliminated Code page layer collisions & flashing error box resizes:
- **Desk dot-folder hiding & sidebar declutter**:
  - Added `desk_show_hidden : Bool` (defaults to `false`) and `ToggleDeskShowHidden` across `app_model.mbt`, `app_initial_model.mbt`, `app_update.mbt`, and `app_update_workspace_surface_actions.mbt`.
  - Updated `filtered_desk_entries` (`desk_file_browser_views.mbt`) and `render_desk_folder_outline` (`desk_sidebar_tools_views.mbt`) so dot-files and dot-folders (`.moonsuite`, `.git`, `.DS_Store`, `raw/.moonproj-deliveries`, etc.) are hidden by default until explicitly toggled in the `View` (`视图`) menu (`data-testid="desk-toggle-hidden"`, localized via `desk.show_hidden_files` / `desk.hide_hidden_files` in both `en-US.json` and `zh-Hans.json` with hidden item count).
  - Collapsed noisy secondary Desk sidebar sections (`Quick Access` and `Directory`) into `.workspace-disclosure` panels in `desk_mode_views.mbt`.
- **Code page layer hierarchy & zero-reflow status banners**:
  - Added `styles/moondesk-code-clean.css` (imported last in `bootstrap.js`) so `.mooncode-composer-status` and `.mooncode-guidance-feedback` float as solid opaque status pills above `.mooncode-composer` (`position: absolute; bottom: calc(100% + 6px)`), and active-session `.mooncode-runtime-setup` banners float cleanly at the top of `.mooncode-chat-surface` instead of reflowing normal flex layout during polling.
  - Established a single explicit `z-index` layering scale on `.mooncode-center` (`isolation: isolate`, unified borderless `.code-workbench-heading` at `z-index: 20`, popovers at `45`, setup drawer at `70`, heading tooltips at `90`).
- **Verification**: `moon test --target js -p vectie/moondesk-rabbita/main` (**845/845 passed**, including new `desk_hidden_files_wbtest.mbt`), Vite production build, `test:bundle` (3/3), `test:i18n` (20/20), `test:dom` (8/8), and `workspace-motion-runtime.test.mjs` (4/4) all passed. Installed into `/Applications/MoonDesk.app` (assets before `index.html`), strictly signed, and verified live on `http://127.0.0.1:4201/`.

## Modular Rabbita UI, embedded MoonProj chrome & focus motion — 2026-11-25

Modularized oversized MoonDesk UI files, upgraded `ui/rabbita-desk` to `moon 0.1.20261119` + `rabbita@0.17.0`, and added purposeful focus-guiding motion plus embedded-in-MoonProj chrome adaptation:
- **Modularization**:
  - Split `main/desk_mode_views.mbt` (2,910 lines) into 6 modules (`desk_mode_views.mbt`, `desk_code_assistance_views.mbt`, `desk_sidebar_tools_views.mbt`, `desk_file_browser_views.mbt`, `desk_entry_sorting.mbt`, `desk_entry_inspector_views.mbt`).
  - Split `main/git_repository_views.mbt` (2,499 lines) into 4 modules (`git_repository_views.mbt`, `git_github_inline_review_views.mbt`, `git_github_context_views.mbt`, `git_diff_panel_views.mbt`).
  - Split `main/mooncode_views.mbt` (1,905 lines) into 3 modules (`mooncode_views.mbt`, `mooncode_center_views.mbt`, `mooncode_editor_setup_views.mbt`).
  - Split `styles/product-shell.css` (4,467 lines) into 4 cascade-preserving CSS modules (`product-shell.css`, `product-shell-flow.css`, `product-shell-desk.css`, `product-shell-setup.css`).
- **Focus-guiding motion & embedded mode**:
  - Added `styles/moondesk-motion.css` and `workspace-motion-runtime.js` (+ `workspace-motion-runtime.test.mjs`), wired into `bootstrap.js`: detects iframe hosting (`html[data-embedded="moonproj"]`) to hide duplicate outer brand chrome when embedded inside MoonProj, adds a GPU-composited sliding indicator on `.workspace-mode-toggle`, calm destination/drawer/popover entrance transitions, tactile row & active-bar focus cues, and strict `@media (prefers-reduced-motion: reduce)` safety (no smooth scrolling on document/editor panes).
- **Validation & install**:
  - `moon test --target js -p vectie/moondesk-rabbita/main`: **844/844 passed** (0 errors).
  - Vite production build (`npm run build`): succeeded; `test:bundle`, `test:i18n` (20/20), `test:dom` (8/8), and `workspace-motion-runtime.test.mjs` (3/3) all passed.
  - Backed up prior UI assets to `/tmp/moondesk-app-backup-20261125/main/`, installed updated assets (assets first, `index.html` last) into `/Applications/MoonDesk.app/Contents/Resources/lepusa/assets/main/`, strictly ad-hoc signed `/Applications/MoonDesk.app`, and verified live via MoonProj auto-wake on `http://127.0.0.1:4201/`.

## Wiki Word document editing, 2026-11-25

DOCX belongs in Wiki, including old Code deep links. The normal surface is the
rendered Word document with Edit / Save / Cancel and an outline derived from
Word styles. Do not route dissertation users to the structured Office inspector
or expose paragraph/run coordinates. XLSX/PPTX developer tools are unchanged.

The lazy docx-preview/JSZip route renders figures, tables, equations and notes;
paragraph edits reuse the native Office draft and baseline-confined atomic save.
Only changed text nodes are patched in the original XML. The display projection
materializes cached field results because the renderer otherwise hides runs
containing field delimiters. This projection is NEVER the saved DOCX. Generated
note counters are protected and excluded from prose edits; cached text remains.
Keep DOM ownership in the shadow root. Typing remains local; notify the typed
model only on dirty/clean transitions, and commit all changed paragraphs once
on Save. Serializing the complete thesis on each input was visibly slow and
could interrupt typing. Keep local paragraphs through save failures (caret,
IME, undo and references). Unsupported equation blocks/notes are read-only.

Verified on .195 with disposable proposal and complete English dissertation
copies: multi-paragraph save/reopen, Unicode/line breaks, reference-bearing prose,
96 sections, 15 tables and 9 figures. All 26 ZIP members were compared; only
word/document.xml changed, with other styles, notes, figures and references intact.
Private fixtures/logs are under /tmp/moondesk-wiki-docx.cHEXdL. This is not full
Word authoring, tracked-change acceptance, or an exact pagination qualification.

Deployment pitfall: MACOSX_DEPLOYMENT_TARGET=15.0 on the main link does not
invalidate already-built C libraries. A cached macOS 26 async dependency imported
posix_spawn_file_actions_addchdir and crashed on macOS 15 despite a 15.0 Mach-O
header. The broken install was rolled back. Rebuild in a fresh --target-dir with
the deployment target set for ALL dependencies; verify the _np symbol and run
the executable on the destination Mac BEFORE installing. The isolated native-15
binary passes doctor and the real Word-save service on .195. Keep rollback assets
and sidecar outside the app; install assets first, index last, then strictly sign.
Existing unrelated Code-layout/question UI work is preserved, not part of this
source change. The user confirmed that the corrected native app opens again.

## Document navigation and Word editing 2026-11-25

Book Markdown has a sticky heading picker from the rendered document, not a
second parser. Duplicate and Chinese headings are distinct; fenced code and
quoted headings do not become sections. Reading jumps focus the heading;
editing jumps select/reveal its source line without changing the draft. Keep
editor/preview panes bounded to the window: stretching them to thesis height
makes caret navigation ineffective. Long jumps are direct, because animating
through lazy images changes document height and misses the target.

Direct Office file links must open the existing structured Office editor, not
an empty plain-text buffer. Wiki's Edit document opens that same editor and
loads its selected file, even from the cold Ready to open state. When no source
file is open, show Office first instead of an empty source pane. Bound the item
list: 877 runs otherwise push the actual text field 13,000px below the viewport.
This is limited
DOCX text/run-style editing, not a Word-layout, equation, comments or tracked-
changes editor. Markdown changes do not write back to DOCX; Word is not installed
on the cluster Mac. Keep imported originals untouched and edit separate copies.

Real service/browser checks used the complete 426,994-character English thesis
and a disposable proposal DOCX. Text save/reopen passed; only word/document.xml
changed among 26 package members. All 445 original hashes, four Word working
copies and three full Markdown copies were preserved. No full Word layout
fidelity or native remote WKWebView interaction is qualified. Existing question-
UI source/dist/HANDOFF work is excluded from this source commit but preserved
in the installed UI. Never install a partially completed build: check success,
copy assets first and switch index last. A local ENOSPC build was rolled back;
only regenerable task-owned index exports were removed to make build space.

Work directly on `main`; do not create a branch unless the user requests one.




## Long task notice lifecycle 2026-11-09

- Existing followup filter drops consumed user.live_steering and one-shot
  warning.finish_rejection/warning.patient_replan. Applied updates remain in
  Current task; fresh notices and retry regeneration remain. Old User copies
  pinned an entire long tool turn:128steps102 unfit/max31848, fixed0/max<=7104.
- Paired4x128, full initial1027 charged; plain input identical. Verified1024
  steps/1025input frames6066562,0unfit,287compactions,8real old-result reads,
  32correct after-step journal restores, same next request. Fresh Native
  process restores1024results/2updates/exact next request and old output.
- First extended fixture reloaded projected messages, not actual after-step
  resume; verified-2 saves pre-response plan and rebuilds followup. Comparing
  raw events to journal projection fails on journal_sequence: reuse existing
  unproject helper in harness, not new production compatibility logic.
- Short12-response trace53513 x8/96frames unchanged; Native1836/1836,
  context regression before2/3 after3/3, info/fmt, mbti unchanged.
  No new state/layer/hardening/provider call. Evidence long7-20261109 under
  /Users/kq includes failed fixtures, all sums/initial/recall/recovery costs.
  These are simulated decisions, not1024real LLM turns or a service kill test.

## Complete batch cutoff root cause 2026-11-09

- Field removal delayed pressure at round10:7116->7072 vs7104. At11 old
  scan raw6 hit prefix3 while seeking User, reset to latest19, losing result18.
  An Assistant-backward prototype still overflowed7301 and fell back19:
  rejected. Forward-skip orphan older Tool tail to7, clamp with existing
  newest complete turn. Same7334 input ->5537 fits and keeps proof (old3758
  fits but loses it). No test/result keyword policy, pin, state or new layer.
- 6 variants12 fully priced paths. Main49157->53513 (+4356=1452x3 last rounds),
  null counterfactual repaired54925/13 ->55034/12 (+109, no cost win).
  Profile/recall/combined58556/59025/63092; no field/schema changes shipped.
  8 real producer replays96frames; full task/Skill/edit/final108 retained.
- Existing test fails before (16/17),17/17 after; Native1836/1836, context3,
  info/fmt, mbti unchanged. Only cutoff fix and existing regression extended.
- Evidence /Users/kq/mooncode-compaction6-20261109, per-round candidates,
  traces/counterfactual/repairs/raw paid hashes; no provider calls. Compiler
  heuristic and serialized ledger differ813 here; no token-calibration change.
  Total carrying is not monotonic under pressure; do not promise it is.

## Unwrap checkpoint observations 2026-11-09

- Only unwrap prior checkpoint Observations instead of summarizing its header
  as a new User. Same96/768 budget, outer result ranges identical all12frames.
  Existing rolling-chat test fails2!=1 before fix, passes with old/new anchors.
- 13 main ablations19 fully priced branches. Main49166->49157, net9 (0.0183%),
  Pi47355 ratio1.0381/residual1802. Profile/recall/combined53900/53217/57284,
  save12 each. Eight real producer replays96frames, <=1 checkpoint marker total,
  full tasks/Skill/edits/final108 proof preserved. Window9472/7104 unchanged.
- Background/null/metadata-equality removals all lose proof at11/12;
  all11 variants priced with a real reader repair cost more than54000.
  Keep their schemas/metadata/arguments unchanged; do not add isolated gains.
- Native1836/1836, pruner17, info/fmt, mbti unchanged; no new test items.
  Evidence /Users/kq/mooncode-residual5-20261109 includes counts/failures/
  replay/raw paid hashes. No provider calls, new layers, states or hardening.

## SDK args and checkpoint framing 2026-11-09

- Same9472/7104: ten main ablations, fourteen conditional groups. SDK target
  uses existing args flags, net233 (schema242 minus argument6/checkpoint3);
  one checkpoint marker/no message count saves153. Selected49166, net386,
  Pi47355 ratio1.0382, residual1811. Eight verified replays/96frames retain
  original tasks, completeSkill, edit literals and final108/108 verdicts.
- No result headers removed. Status alone72/generic success alone104 save,
  but selected+either loses proof. Full recovery55092/13 and55085/13 costs
  more than baseline49552. Profile/recall/directory+recall54298/53653/57720
  ->53912/53229/57296, all issuing requests/receipts/carry/recovery charged.
- SDK fallback/eval/tests migrated; target event reads existing args flags,
  both --target value and --target=value tested against actual argv.
  MoonIDE target, program_args, grants, paths and canonical results unchanged.
- Evidence /Users/kq/mooncode-residual4-20261108 crossed midnight; date is9.
  Initial96frames passed but summary loop retained1 iteration; preserved
  failed driver/data, fixed global replacement and wrote production-verified.
  Do not overwrite original timing data; replayer uses timestamp run dirs.
  No provider call, new state/layer/confirmation or smaller context window.
- Native1836/1836, focused pruner17/SDK13/Skill3/tools3, info/fmt pass;
  mbti unchanged. Runtime-7/test+28 lines, no new test items. Measured compiler
  median/p95488/499ms per12frames, fixture794/821; no speed comparison claim.

## Checkpoint prefix and default return 2026-11-08

- Fixed generated checkpoints being protected as pre-assistant instructions
  and counted as user-turn boundaries. Skills now follow canonical task,
  before derived history; delete insertion flag/fallback. Existing single
  compiler/range/768-token checkpoint limit remains, framing is shorter.
- Default request uses Auto, not Required. Hide default finish schema and
  reuse existing text->internal finish decoding/acceptance. Explicit finish
  selection/catalog remains.6 default no-MCP tools,8 MoonBit,11 full profile.
  No new completion state, layers, human step, memory store or provider run.
- 18 raw ablations:boundary50728 (480 saved), framing-fixed50521 (687),
  natural50548 (660); selected boundary+framing+natural49552 (1656/3.23%).
  Ordered savings480+516+660; no sum of isolated values. Same9472/7104.
  One warmup+7 real default measurements,96frames all49552, <=1 checkpoint,
  all12 task bytes/complete Skill/edit literals/final verdicts preserved.
- Paired profile54576->54298/13,recall55582->53653/13,
  directory+recall60206->57720/14. All issuing requests/receipts/carry counted.
  Full candidate initially51459 lost verdicts; restoration54956/13 (3748
  worse). Hash inspection needs2 metadata reads+1 verdict repair66876/15
  vs baseline51208/12. No metadata/nonce/status fields removed in final.
- Initial gap3853=sum(4246,3850,4523,4107,504)-13377. Earlier commentary
  mis-summed the offset as17377; components/net unchanged, corrected in docs.
  Current residual2197:schemas3622/Skill3850/headers4523/checkpoint3111/
  task504 offset by system1728/assistant2909/bodies8776. Pi47355 ->1.0464;
  local fixed-trace ratio, no new billing/cache/future behavior/quality proof.
- Native1836/1836; final pruner17/17, Skill3/3, tools3/3, info/fmt pass.
  Runtime-6/test+8 lines, no new test items, .mbti unchanged. Current timing
  compiler410/416ms median/p95 per12frames, fixture671/674; not interleaved.
- Evidence /Users/kq/mooncode-residual3-20261108. Raw paid hashes unchanged.
  Metadata first full-read assumption failed under existing50k cap; fixed
  conditional fixture pages first12k then tail20 by returned line_count,
  charging every request plus proof repair. No runtime output-cap change.
  Framing v1 put a fixed header outside cap; fixed before shipping, all
  prototypes kept. Reproducer writes new run directories to retain samples.

## Complete-exchange input cleanup 2026-11-08

- Same9472 window and7104 budget; 8 paired main ablations. Baseline60749,
  read-only ABI merge60137, bundled Skill dedup60444, checkpoint-only52989;
  checkpoint+read51945, checkpoint+Skill52252, read+Skill59400, final51208.
  Final deployed default producer1warmup+7measurements all51208 (15.7% less),
  same-counter Pi47355 ->1.0814. Frozen original decisions, no paid rerun.
- Delete output-only clearing plus dead helpers/metric, use existing whole
  exchange checkpoint. Full task/instruction prefix and latest batch stay;
  journal/range refs remain. Old exact call arguments are not automatically
  returned by result reads; checkpoints are lossy, not a general quality proof.
- One read ABI: path for files, evidence_ref for existing retained reader.
  Delete read_result schema/dispatch/policy and use metadata for graph recall.
  Parallel result reads reuse exact-arguments identity; no alias or new layer.
- Bundled guide only drops duplicated generic advice. Complete current
  instructions350 tokens/message (was417), references/view-offset/checks kept;
  unknown/custom Skill bodies unchanged. Existing assets generator/installer.
- Fully charged paired profile/recall/directory+recall cases:62626->54576/13,
  66292->55582/13,68944->60206/14 requests. All checked edits/verdicts remain.
  Removing SDK declarations then loading the existing profile costs55388
  (+4180) with equal instruction body/location: rejected; keep declarations.
- Native1836/1836, recall1/1, parallel3/3, selection3/3, skills26/26; info/fmt.
  One obsolete clearing-specific test removed. Runtime-125, assets-5, tests-51
  lines. Only .mbti change removes obsolete CompileResult.redacted_tool_results.
  Native new read boundary recovers15 outputs+553 JSON/page reads (568 total,
  46.958s), exact original values, no effects replayed, private journal unchanged.
- Preserve all failures/negative candidates/private paid logs and costs at
  /Users/kq/mooncode-residual2-20261108. No billing/cache/new autonomy claims.
  Reproduced compiler median410ms/12frames, fixture669ms; no speed claim.
- Harness pitfall: String.replace changes only the first occurrence. Use
  split/join for all fixture roots/ABI substitutions and restore saved sources
  even on failure. Embedded skill assets trim final newline; compare complete
  deployed text with the generator's normalization, not raw-file byte equality.

## Source ABI and Skill prefix cleanup 2026-11-08

- Runtime now uses array-only edit `{path,edits[]}` and SDK `args[]/paths[]`.
  Scalar aliases, the kind/reason test-update gate/metadata and unused argument
  collectors are deleted. No compatibility layer; grant/path/atomicity remain.
- Existing YAML parser separates only standard Skill routing frontmatter from
  the model prefix. Markdown body is complete, canonical file/hash unchanged;
  custom/unknown frontmatter, plain text and reference files remain verbatim.
- 25 main groups +10 full-load groups separate code/window effects. Main at9472:
  baseline61154, edit60799, SDK60685, Skill60615, all60749; isolated gains do not
  add. At10240 all63304 is worse than62544, so calibration is explicitly charged.
- Old9728 passes both cases; old9472 loses a custom-branch edit. New9472 passes
  both; new9216 loses one, rejected. Default9472 uses the existing compiler and
  override, not a new stop/budget gate. Original62544 ->60749 (-1795/2.87%), local
  Pi ratio1.2828. Full conditional load68133 ->62623/13 requests (5510 saved);
  independent fixture, not interchangeable with prior68xxx evidence roots.
- Final default producer1warmup+7samples all60749, budget7104, original Markdown,
  edit literals and verdicts intact. Original calls/responses are mechanically
  migrated only in private fixtures; no model choices or original failures removed.
  Actual billed cost/new autonomous quality are unknown; no provider rerun.
- Full Native1837/1837 and focused checks pass; private unreachable helper cleanup
  also check/info/fmt. No added test items or public mbti changes. All sources,
  candidate groups, failure windows and cost data: /Users/kq/mooncode-abi-20261108.

## Measured input benchmark 2026-11-08

- /Users/kq/mooncode-input-benchmark-20261108: actual current producer/compiler,
  one warmup+7 measured12-frame frozen replays, all62544. Pi recorded47355, not a
  new Pi execution.1.32 is a local input-shape ratio, not new provider billing.
- Calibrate original request snapshots: MC132150 local/124777 actual (+5.91%),
  Pi47355/45950 (+3.06%). Cached reads18176/16000. Current billing/cache unknown.
- Basic4 schema5160 vsPi7188; control4 costs3900, SDK/IDE4070, full Skill5126.
  Recarried tool bodies12129 vsPi19751 (7622 less). Full test2348 appears once.
  Both have3 edits: weighted argument history3854 vs2246,1608 of assistant gap.
  Original actual catalog/pack/result queries0; Skill1. No synthetic calls in
  the primary benchmark. Main scoped claims/commands are in the dated doc.
- Controlled finish-schema/prose adapter ablation:63274,730 worse. Exact delta
  schema-624/system-36/headers+195/bodies+1195 = outline331+source864 carried one
  more round. Reverted; no production changes based on raw schema shrinkage.
- Main benchmark/ablation/component check Native1/1 each; no full-suite rerun
  or new paid autonomous quality claims. Median compiler343ms/12 frames; p95636
  (7 samples, includes slowest). Preserve all samples, not just earlier faster runs.
- Harness pitfalls: separate async tests ran concurrently and read missing
  output; aggregate in the producer test after writing. MC normalized metrics
  use cache_read_tokens, Pi prompt_tokens_details.cached_tokens; absent is null,
  never silently0. Failures and prior reports are archived. Runtime unchanged.

## Result receipts and recall costs 2026-11-08

- Same12 frozen responses, no provider, unchanged10240 window.62730 ->62508
  Skill-receipt dedup ->62544 with recall schema (+36), only186 saved: Pi47355
  comparison remains1.32x. Full test appears once2348; outline1986/source5184/
  original SDK failure4896/Shell2902. Preserve full skills, source and failures.
- read_result defaults to saved output lines; details=true retains canonical
  JSON paging.15 original outputs plus15 canonical results/553 pages verified
  without operation replay. Keep Skill location for relative resource paths.
- Fully priced recall73469/14 ->69381/13; directory+recall77907/15 ->73895/14,
  including repairing lost final verdicts. Directory query adds4485; unannotated
  Skill pair68635 ->68136/13 each, sharing a common fixture path. These are
  synthetic branches, not newly observed model decisions, billing or turn savings.
- Runtime metadata removal and equal status alias removal increased input:
  rejected. All evidence/failures: /Users/kq/mooncode-receipts-20261108; dated Pi
  report/ledger updated. No new state, architecture or approval; code on main.
- Claw Native1837/1837, recall1/1, Skill3/3, check/info/fmt pass; .mbti unchanged.
  Runtime net+20/test+23 lines, no added test items. No new paid quality results.

## On-demand tools and skills 2026-11-08

- Reuse existing Skill declarations/loading, native selector and journal;
  default8 tools without MCP,10 after bundled MoonBit guide, all13 through
  mooncode-tools. Default directory is IDs; full descriptions remain queryable.
- Same-log actual producer62730 vs75840 (-13110/17.3%); matched10240 window
  separates7457 window-only,3136 index and2517 tool selection. Full task,
  primary prompt, old skill instructions and all observed calls remain usable.
- Conditional custom/unannotated Skill branch charges an extra profile request
  (13 projected requests,68626); not a new observed model turn or free discovery.
  9216 loses facts there, so default10240. No new state/authority gate or paid run.
- Evidence /Users/kq/mooncode-on-demand-20261108; old costs/archive unchanged.
  Disk-full failure retained; completed script caches only reclaimed before
  full matrix retry. Current installed .system guide has the new declaration.
- Claw Native1837/1837, focused6/6, check/info/fmt pass; interfaces unchanged.
  Handwritten runtime+27 lines, generated assets+15, tests+67; no new test items.

## Residual Pi comparison 2026-11-08

- Existing-log gap76295-47355=28940 is now paired by category. Aligned basic
  four schemas430/request versus Pi599; nine additional tools992. Main
  system248 versus Pi502; full skill catalog592 extra. Configuration and
  capability differences are not all removable implementation overhead.
- Eight continuous ablations preserve failures/negative savings. Only flat
  model result headers ship:75840 (-455/0.60%), no new provider/model decisions.
  Tool headers9259->8804; full bodies20318 unchanged, task/skill/assistant
  unchanged. Runtime metadata removal and SDK field combinations were rejected.
  Evidence: /Users/kq/mooncode-pi-residual-20261108; dated section in the Pi
  input-gap report. Original costs/archive stay intact, no paid rerun.
- Claw Native1837/1837 (--strip -j2), check/info/fmt pass; interface unchanged.
  Desk docs-only;135 local links/11 archive hashes verified. No new test items.

## Measured working-set cleanup 2026-11-07

Latest follow-up: /Users/kq/mooncode-remaining-input-20261107. Same 12 frozen
responses, no provider call: 78258 ->76295 (-1963 /2.51%). Delete unreachable
browser driver/schema, serialize complete skill listing as compact JSON, and
remove repeated generic prose from referenced omitted-result handles. Schema
-2832, system/catalog -1596, result headers -537; retained bodies +3002.
Standalone browser deletion increases total input 154; never sum static savings
as continuous replay savings. Task/skill/assistant/current results unchanged.
Window remains 12288; first full-test presentation unchanged. Offline Pi ratio
1.61 is not new usage, fewer turns or an autonomous quality measurement.
Claw Native1837/1837, info/fmt pass; public interfaces unchanged, production-84
/tests-4 lines. Desk has docs-only changes, no redundant Native rerun.

- No paid rerun. Current journal/compiler/skill-prefix reuse: 108403 -> 78258
  fixed-trace local input, 12 responses. Steps: 671 skill receipt, 28322 working
  set, 1152 redundant check schema; full test result accounts for 21789.
- Default working window 12288, explicit existing payload can expand it. Smaller
  measured settings lose recorded edit inputs; full skill/initial task and final
  verdict stay. First whole-test read is unchanged; old presentations use refs.
- Remove moon_check/fake watcher and duplicate check after SDK actions. Run-tests
  now runs one actual test; builds no longer add check. Desk/Claw core inventories
  and diagnostic contracts aligned. No new state, layer, approval or hardening.
- All 15 canonical results recovered, 553 local 20-line reads/55.7s for exhaustive
  metadata; original tools replayed zero. Future model recall/quality/cost unknown.
  Small-field removal saved only 82 after real compaction and was reverted.
  Evidence: /Users/kq/mooncode-cost-components-20261107; old costs/archive intact.
- Final Native: Claw 1837/1837, Desk 1726/1726; info/fmt pass. MoonBit
  production net -980 lines across both, tests -251; only obsolete exports
  removed. Recorded first-run failures and fixed event-lane/test migrations.

## Remaining input follow-up 2026-11-07

- No paid rerun. Deduplicate tool descriptions and compact the existing main
  prompt; guide targeted implementation/caller/test search and range reads,
  expanding as needed. No router, new tool, truncation, retry or completion gate.
- All tool ABI fields unchanged apart from descriptions; 15 captured calls
  validate. Current Book keeps 15 tools. Fixed producer carry replay retains
  12 responses / 95 observations: 113335 -> 108403 local tokens (4.35%). Schema
  contributes 4068, main prompt 864; all other messages are exactly equal.
- Full test read was 181 lines/7388 chars, carried ten times; Pi's initial grep
  was 42 lines/3085 chars including callers. Full tests/skills remain in replay.
  Do not claim measured behavior, fewer rounds, new billing or a new ratio.
  Evidence: /Users/kq/mooncode-input-followup-20261107; prior cost hashes intact.
- Claw full Native 1843/1843, check/info/fmt pass; public interfaces unchanged.
  Production net -12 lines, product tests unchanged; private audits removed.

## Default toolchain follow-up 2026-11-07

- No paid rerun. The Native/Git errors in the Pi comparison reproduce in Fort:
  authorized `/private/var/select` still needs `/var` alias metadata. One SBPL
  line fixes default compiler selection; two private Git environment values
  skip unavailable host system config/attributes. No toolchain discovery layer.
- Original executor configuration and real repository: default Exec moon Native
  108/108 and Shell Git checks pass without model-supplied environment exports.
  Preserve the 14.2% fixed-trace estimate; this is not a new token/round result.
  Evidence: /Users/kq/mooncode-toolchain-20261107; updated Pi input-gap report.

## Build-cache cleanup 2026-11-07

- Cleanup inventory/results: /Users/kq/moonsuite-cleanup-20261107. Build trees
  can contain raw evidence and release bundles; do not remove `_build` wholesale.
  The live Desk servers use `_build/native/release/build/cmd/main/main.exe`
  and `ui/rabbita-desk/dist`. Keep final CLI binaries/shared libraries as well.
- `moonmini` is a symlink to `bunnia`; include canonical aliases, Lepusa and
  Rabbita when scanning suite caches. MoonRobo `target` and MoonFish objects,
  databases and exports contain real source/data/evidence, not compiler caches.

## Pi input-gap audit 2026-11-07

- Paid reruns paused by this request; no new live provider call. The successful
  Pi and MoonCode deliveries both have 12 responses: 45950 vs 124777 input.
  Do not explain the 2.7155 ratio as more responses or hide Pi adapter costs.
- docs/MOONCODE_PI_INPUT_GAP_AUDIT_2026-11-07.md/.json reconcile all 24 requests.
  Local cl100k totals 47355/132150 differ from billing. Schema, full test reads,
  result envelopes/JSON escaping and command diagnostics account for the gap;
  exact duplicate messages within a request are zero. Original journals intact.
- Claw reuses existing producer/compiler/Book MCP configuration and atomic
  editing. Removes the extra read/error index and empty context, sends raw
  output after a JSON reference header, omits MCP schemas only when known
  unconfigured, and applies top-level edit then edits instead of rejecting both.
  No new router, gate, retry, model instruction strategy or runtime layer.
- Fixed 12-response carry replay preserves 95 observations, estimates
  132150 -> 113335 (14.2%); not new paid usage or fewer future decisions. The
  actual formerly rejected mixed edit produces the exact accepted source.
  Evidence/scripts: /Users/kq/mooncode-pi-gap-20261107. Low-cost goal stays open.
- Claw full Native 1843/1843, pruner 18/18; interfaces unchanged. Production
  MoonBit -31 lines / tests -22, temporary audit entries removed. Original
  paid log and ledger hashes checked, plus 129 local links / 11 archive hashes.

## Full four-framework delivery 2026-11-07

- User explicitly authorized live peers through the existing Codex OAuth route.
  No new vendor key is needed. docs/MOONCODE_FULL_DELIVERY_COMPARISON_2026-11-07.md
  and its JSON contain the shared task/tree, source commits, every observed
  response, failed setup attempts, rework, timing and independent acceptance.
- All four autonomously delivered the same real MoonLib basename bug, full
  Native 108/108; independent absolute-path Oct 12 Native 108/108 and pathx JS
  12/12 pass, only pathx/path.mbt changed, tests unchanged. No manual code fix.
  MoonCode 124777/1850, Pi 48538/1626 including two charged adapter failures,
  OpenSeek 1249588/7353, DSH 156664/2921 including title. These are actual
  input/output, not prices or a statistical ranking. Runtime/test delta is zero.
- Private evidence: /Users/kq/mooncode-live-peers-20261107. Keep setup warnings,
  failed attempts and all costs. Pi exit 0 can contain an assistant error;
  DSH completed bash can contain a nonzero test exit. Inspect task facts.
- Shared Git clones need local objects before sandbox execution: repack then
  remove alternates. The temporary Codex compatibility adapter must normalize
  assistant null content before using the internal MoonClaw message decoder.
  Both Pi follow-up failures occurred after tools ran; they were not Pi bugs.
  OpenSeek needs an isolated newer SDK; never upgrade the shared SDK mid-run.
- Prior missing-common-model/pause notes below describe earlier rounds. This
  authorized comparison is complete; no further paid rerun was performed to
  erase non-blocking warnings. Low-cost autonomous delivery remains unqualified.

## Resource fix and peer comparison 2026-11-07

- User requested a fix and OpenSeek/Pi/DSH comparison. Production change is in
  sibling Fort retention: keep only verified manifest files and ancestor dirs,
  not the whole workspace for a .git/index-only observation. Existing stdout
  cap stays; no new model prompt, retry rule, budget or recovery state.
- A saved-context cap prototype was tested then removed; it addressed old
  projections rather than ongoing disk growth. Do not count prototype lines,
  tests or token estimates as shipped improvements. Claw source is unchanged.
- docs/MOONCODE_RESOURCE_AND_FRAMEWORK_COMPARISON_2026-11-07.md records same
  actual-output retention tests: Pi/DSH direct source functions, OpenSeek
  byte-identical isolated sink after full workspace dependency resolution failed.
  These are not full agent/task success or cost measurements.
- Common-model live comparison remains pending: no DeepSeek/Kimi/GLM env key,
  OpenSeek CLI cannot select the current Codex model, Pi/DSH deps absent. Existing
  DSH wlc/Qwen config is a different route. Asked for config path/model name,
  never a secret in chat; do not label the offline kernels a completed live run.
- Fort final required-E2E Native 299/299 and release build pass; public APIs
  unchanged, +38 production lines / +24 lines in one existing retention test.
  Preserve the unrelated user workbench edits; only stage own retention files.

## Full input attribution 2026-11-07

- No paid rerun. docs/MOONCODE_INPUT_BUDGET_AUDIT_2026-11-07.md accounts for
  all 35 requests / 935131 actual input. Local cl100k estimate is 954652;
  do not present category estimates as provider billing.
- One oversized grep body contributed 552582 local tokens over six requests.
  Replaying its actual Killed receipt through the existing 20000-character cap
  reduces the fixed action trace by 509634; carrying current candidate history
  across all rounds gives 441848, not a measured new run or fewer decisions.
- The old 0.47% replay froze original tool results and reset history each round;
  it never measured the major cap fix. Six retries after a known snapshot
  failure consumed 72734 actual input in their issuing rounds; these overlap
  content accounting. Model rework/review and low-cost delivery remain open.
- No additional runtime bug established: documentation only, no speculative
  prompt, truncation/retry policy or test. Temporary audit entries/imports moved
  to /Users/kq/mooncode-input-budget-20261107; original journals unchanged.
- Final existing Native regressions: Claw 1844/1844, Desk 1726/1726; info/fmt
  passed, public interfaces unchanged, 123 links / 11 archive hashes verified.

## Offline-only audit 2026-11-07

- User explicitly paused paid reruns. Do not launch another live MoonCode/model
  canary without a new user instruction authorizing it. This is a work constraint,
  not a new runtime approval flow. No product-provider calls/tokens this round.
- docs/MOONCODE_OFFLINE_REPLAY_AUDIT_2026-11-07.md replays 12 actual source
  revisions and 41 captured follow-ups. Source/tests were visible for all nine
  recorded edits; caller behavior, StringView typing and root scan mistakes
  reproduced. Do not infer hidden model reasoning or predict fewer future calls.
- Correction: capped-1 retains its first pipeline warning for requests 2–15.
  Delete that automatic guidance path, retaining tool flags and evidence rules;
  deduplicate identical failure summaries in the existing index, not invocations.
  All 339 cumulative tool observations and other context remain identical.
- Content reduction is only 13796 chars / 0.47%, not tokens or live savings.
  Two invalid timeouts occurred in different commands without prior ceiling
  feedback visible. Git after a build sees .tmp; a fresh snapshot does not.
  Do not conflate those environments or cache shell calls by text.
- Lib removes duplicate root parsing and LLM retry prose, keeps the established
  behavior. Claw 1844/1844; Lib Native 108/108, JS 12/12; MoonBit net -54 lines.
  Replay must unwrap event.command and freeze enriched context/evidence refs;
  committed journal IDs are not interchangeable with provider-observed refs.

## Shell roots and interrupted delivery 2026-11-07

- See docs/MOONCODE_SHELL_ROOT_CAUSE_AUDIT_2026-11-07.md. Three observed phases:
  636327/1670, 158159/2323, then recovery 140645/2176 input/output. All 35
  responses total 935131 input/6169 output; cost goal failed. Do not report
  only the final phase or claim an unattended successful rerun.
- Debug Fort hashes full snapshots repeatedly; release calibration plus removing
  the third inventory reduces measured executor time. Non-Exited Claw results
  bypassed max_output_chars: actual 260256 vs requested 20000, causing the first
  context flood. Existing truncation now runs before status dispatch.
- Disk space was not checked before rerun; diagnostic copies contributed to
  exhaustion and seven snapshot refusals. Released only owned redundant copies,
  preserving declared files/manifests, output artifacts, journals and costs.
  Fort now retains the underlying StorageIo message. Recovery used one explicit
  operator follow-up and no manual business patch. CPU/timeout limits unchanged.
- Prompt tuning failed to remove caller mistakes or duplicate final Git calls
  and was withdrawn. Input contained replace_ext; this was model semantic use,
  not missing context. Parse structured metrics: raw output can itself contain
  escaped prompt_tokens/journal JSON; unanchored grep can dump it again.
- Claw 1844/1844, Fort 299/299, independent Lib Native 108/108 and JS 12/12.
  Only final Lib difference is a redundant .view() removal; public API stable.

## Snapshot and round-trip audit 2026-11-06

- docs/MOONCODE_SNAPSHOT_COST_AUDIT_2026-11-06.md records one new real run:
  91539 input/1679 output, 10 responses, 169.897 sec. Input increased 22.5%;
  no cleanup call, but one Shell timeout/retry and one post-edit regression.
  Do not describe this as overall cost improvement. Source/test read once each.
- Claw terminal message names per-call scope; evidence index removes 260 chars
  of repeated guidance. No new policy, cap, architecture or mandatory actions.
  Fort cleanup_verified can include managed retention: do not claim all snapshot
  bytes were deleted. Final message corrects the trial's overbroad wording;
  only the existing terminal integration check covers that final wording.
- Native Claw 1844/1844; independently Lib Native 108/108, JS 12/12. Business
  source again exactly matches accepted HEAD. Complete costs/limitations kept;
  daemon stopped, no hand-written implementation takeover or paid retry.

## Complete-skill cost audit 2026-11-06

- See docs/MOONCODE_SKILL_COST_AUDIT_2026-11-06.md. The 213432-input run
  retained 361020 chars of skill results and 7090 chars of receipts over ten
  follow-ups. The long guide is a shipped system asset, not a personal skill.
- Claw replaces its empty source gitlink with maintained Markdown at the same
  path and uses the unchanged generator/installer. Complete entrypoint
  34084 -> 1991 chars, references on demand, receipt 709 -> 275. No context
  truncation, extra model calls, caps, new state or manual confirmation.
- Single new run: 8 responses, 74750 input (cached 5120)/1685 output, 134.394
  sec; input -65.0% vs 213432. One atomic call/two edits, no post-edit rework;
  missing AGENTS read and red test retained. Same historical real bug/prompt,
  current HEAD includes an extra /// assertion. New source matched accepted
  HEAD, not a novel-bug or general success-rate qualification.
- Skill loading was still complete. Claw 1844/1844, Loader 26/26, independent
  MoonLib Native 108/108 and JS 12/12, Desk consumer 1726/1726; public API stable.
  Removed duplicated Loader snapshots (tests net -277). The existing source
  YAML parser/installed-link checks passed; standalone Python validator lacked
  PyYAML and no project dependency was added for it.
- Clarified shell's existing disposable snapshot after observing a useless
  cleanup call. Its effect on future round counts is unmeasured; no paid redo
  or rm ban. Final model prose omitted initial red/edit history; report retains
  it. Fort is unchanged and its pre-existing workbench edits remain untouched.

## Follow-up token audit 2026-11-06

- See docs/MOONCODE_TOKEN_AUDIT_FOLLOWUP_2026-11-06.md. The 382588-input run
  still duplicated 17322-char verification inputs, 7897-char inspection ledger,
  and automatic task/recent-result summaries. Removed those model copies,
  preserving journal/recall and original Completion evidence. Cross-command
  notes now enter the initial task prefix; selected skill content remains full.
- Catalog description matching no longer mandates skill loading. User/project
  requirements remain. The final model still chose the long MoonBit guide;
  this is not evidence that the policy change saved its input cost.
- Same historical real bug/prompt: first 248354 input/2599 output, 12 responses,
  254.314 sec with one Git timeout; final 213432/2144, 11 responses, 183.982 sec.
  Input -44.2% vs prior 382588, but both new trials' 461786/4743 cost retained.
  No in-run takeover. Two model edits/one regression; independently accepted.
- Fort derives SDK home for macOS registered Moon and preserves execute bits
  in snapshots. IDE and false Git script modifications are fixed. A transient
  Git timeout replayed successfully; no timeout/retry architecture added.
- Claw 1844/1844, Fort 298/298, Desk 1726/1726, real MoonLib Native 108/108 and
  JS 12/12. Public interfaces unchanged. Production net -75 lines, tests +35;
  existing Fort workbench changes untouched. All commits are on main.

## Three-run token audit 2026-11-06

- Read docs/MOONCODE_TOKEN_AUDIT_2026-11-06.md for root causes and comparison.
  Old 49 responses: 2294816 input / 6350 output. A 395-character full-test
  output arrived as a 327569-character result; follow-ups accumulated old
  ledgers/progress. Fixed-history message JSON replay shrank 53.1%; this is
  not a token or cash measurement. Preserve raw journal/recall references.
- Reused existing result projection and follow-up construction; removed
  exit-zero pipeline false failures and the keyword helper. Native test
  failure exit code is 2. No budget gate, new state, approval or architecture.
- Peer basename task exposed 18 generic grant refusals hiding timeout bounds.
  Claw now preserves publisher code/message; Fort prints requested/ceiling.
  One restart resumed the same journal/command. That first pass cost 918024
  input / 5404 output and 499.657 seconds; it was more expensive than the old
  clean sample, so all costs remain alongside the same-prompt clean rerun.
- Same-prompt rerun: 16 responses, 382588 input (cached 29568) / 2620 output,
  235.327 sec; no in-run takeover. Opaque refusals 18 -> 0; one numeric
  refusal corrected on next call. Input -58.3% vs first pass, -24.7% vs old
  dotfile success; elapsed is longer than the old easier bug. Three model
  edits/two regression failures remain visible. Native 108/108 and JS 12/12
  independently accepted. Claw 1844/1844, Fort 297/297, Desk 1726/1726.
- Default IDE metadata/Shell-vs-moon_cmd environment and snapshot executable
  mode noise remain. The latter makes unchanged scripts look modified in
  scratch Git; actual main scripts were untouched. Do not label it user dirt.

## Full real repository Native delivery 2026-11-06

- Actual MoonLib main at /Users/kq/Workspace/moonlib, complete Git repository;
  no source copy or manifest substitution. MoonCode fixed dotfile replace_ext
  in one line, added hidden-suffix assertions, and finally ran Native 12/12
  plus full 108/108. Independent Native 108/108 and pathx JS 12/12 passed.
- Two earlier attempts were stopped for real environment/runtime issues;
  restored only their business patch to original bug for fresh retries. Total
  49 observed responses, input 2294816 (cached 739712), output 6350. Final
  attempt 104.580 seconds to finish; all attempts to final finish 977.635 sec.
  Cash unknown; no overall no-takeover claim. Report:
  docs/MOONCODE_LIVE_NATIVE_REPOSITORY_2026-11-06.md.
- Reused Shell with explicit SDK/CLT environment. Fixed Fort read-root ancestor
  metadata and disappearing-directory monitoring, removed Claw's absolute SDK
  substring ban, and made five MoonLib test fixtures use its existing TMPDIR
  helpers. Recovery matches the original call before regenerating a grant.
  No new state, environment API, launcher, approval or architecture.
- Final third run had no steering, manual business patch or test takeover;
  coordinator changes are separately attributed. Moon_cmd does not inherit
  shell environment; optional system Git checks remained unavailable in the
  sandbox. Do not turn Native success into universal tool/UI/isolation claims.
- Claw 1844/1844, Fort 297/297, Desk workspace Native 1726/1726. Private run
  evidence lives in actual MoonLib .moonsuite and /Users/kq/mooncode-live3-20261106;
  daemon stopped; original Fort SQLite workbench changes remain uncommitted.

## Live executor delivery 2026-11-06

- Connected the existing real MoonFort publisher/executor to an evaluation
  daemon. Real model fixed nested History/Review directory classification in
  one two-line edit and ran core Wasm GC 24/24 without steering or test takeover.
  Exact implementation copied to main; independent Native/JS core 24/24 each,
  full Desk Native 1726/1726. Report:
  docs/MOONCODE_LIVE_EXECUTOR_BUGFIX_2026-11-06.md.
- Nine responses: input 262159 (cached 121472), output 1274; command-to-finish
  57.648 sec. No implementation rework; money unknown. Source-only full core
  copy and required local packages were evaluated, not a full repository or
  installed app. LocalOs/Degraded, no host bypass; evaluation daemon stopped.
- Actual runtime gaps fixed in siblings: Fort getcwd ancestor metadata,
  trusted tool helper PATH and /dev/null write-data; Claw binds parallel shell
  before dispatch and reuses it for later recording. Existing tests extended;
  no new execution mechanism. Original shell replay only proves grant routing,
  because its `|| true` and missing Git HEAD cannot prove diff validation.
- Tool ok with expected_exit=1 can describe an environment failure; accept
  test success only from actual test output and exit 0. Native sandbox Xcode
  selection remains a deployment limitation; Wasm GC was the autonomous check.

## Live MoonCode bug delivery 2026-11-06

- Ran the actual main-checkout MoonClaw daemon with a real Codex OAuth model,
  plain /turns prompt and no injected tool calls. MoonCode fixed display_name
  for repeated trailing slashes; coordinator provided the two failing
  acceptance assertions first and did not revise the model's patch afterward.
- Canonical usage: 16 responses, input 562434 (cached 269312), output 2354;
  37 tool results, 12 successful/25 failed. Command-to-finish 124.712 seconds,
  independent core acceptance about 141 seconds. Cash cost unknown, not zero;
  these counts exclude this chat's coordination model use.
- Delivery passed independent checks, but autonomous verification did not:
  no MoonFort process route was configured. The model disclosed the refusals;
  coordinator ran tests. Do not count this as no-takeover success or tick the
  general quality/cost baseline. Report: docs/MOONCODE_LIVE_BUGFIX_2026-11-06.md.
- Actual trace exposed three Claw bugs, fixed by the coordinator: neutral edit
  placeholders rejected valid calls, work-step failure marked an active turn
  failed, and read_skill rendered as a write. No feature, gate or authority
  changes. Real journal-prefix/edit-argument replay passed; temporary replay
  test removed, minimal permanent regressions retained.
- Final Claw native 1845/1845, Desk native 1726/1726; core native/JS each 24/24;
  JS workspace 2291/2291 includes UI 839, not an additional count. Info/fmt,
  interfaces and whitespace checked; .mbti unchanged. No browser/install or
  post-fix live-model rerun, so no token/latency improvement claim.
- Tooling pitfall: standalone .mbtx imports resolved app dependencies outside
  the local moon.work overrides and hit the old moonzip manifest. Use the
  ordinary project test for this baseline; do not change dependencies to make
  an evaluation pass. This preparation issue is not a MoonCode tool failure.
- Timing uses numeric journal recorded_at values; canonical started_at and
  updated_at were empty in this run. Do not derive live latency from those
  optional display fields or conflate finish, settlement and service idle time.

## Runtime ownership and control/projection simplification 2026-11-06

- Recorded the bounded meaning of ideal module boundaries: one owner per fact,
  traceable consumers and no duplicated behavior. JSON at dynamic ABI/provider/
  journal boundaries is not a reason to add an IR or extra validation.
- Claw groups its four live execution fields separately from session metadata;
  preserves the pre-task startup reservation and uses the existing execution
  lease instead of the second running branch. External metadata stays the same.
- Controls apply claimed steering once; follow-up request assembly uses one
  loop. Planner ledger reads canonical results without a temporary JSON
  protocol. Existing response projections moved to the receipt owner.
- Retired one duplicate synthetic single-flight case and retained its assertions
  in the existing wake fixture. Real lease/restart/cancel/steering tests remain.
- No added validator, runtime state, approval, retry limit, package or desktop
  execution responsibility. No UI/install or end-to-end quality claim.
- Validation: final Claw native 1844/1844, Desk native 1726/1726 and real
  capability probe passed; initial focused tests were 53/53 before merging the
  duplicate case. Info/fmt,
  whitespace and .mbti checked. Production -61/test -63 lines, net -124,
  including embedded .mbt test blocks; moved projection bytes unchanged.
- Counting pitfall: .mbt filenames do not distinguish all tests. The retired
  service test was embedded in a normal source file; do not report its removal
  as a production-code saving or count file moves as deleted implementation.

## Boundary closure: tool resume and planner pauses 2026-11-06

- Recorded the eight-responsibility assessment in the design checklist:
  functional ownership is clearer than type/package isolation. Continue with
  actual boundary leaks and duplication; do not introduce eight packages,
  a full IR, new scheduler or confirmation workflow.
- Claw continuation owns decoded tool position/quantum end/in-call distinction
  and optional validated approval. Turn consumes these directly. A newer
  execution checkpoint must not resurrect a superseded approval wait; the
  existing service fixture now covers that recovery pitfall.
- Resumed and in-quantum planner pauses share one production chooser and
  checkpoint serialization. Removed two separate constructors and mutable
  duplicate pause state; existing fixtures exercise the real production path.
- Memory/filesystem/lock scope and command/plan/result Json limits remain.
  No desktop execution/recovery state or wire contract changes were added.
- Validation: Claw native 1845/1845, Desk native 1726/1726, focused
  recovery/approval 28/28 and producer/consumer probe passed. Check/info/fmt,
  interfaces and whitespace checked; .mbti unchanged. Production .mbt -85,
  tests +44, net -41; no new test cases, UI/install or live-provider claim.

## Eight-module re-audit: session metadata and execution evidence 2026-11-05

- Claw now restores first-prompt/title metadata and command count through the
  same existing snapshot/journal-pair entry. Intake no longer performs a
  separate first-prompt restore. The current task/revision remains distinct.
- Preserve cache/snapshot priority and owner validation. The removed duplicate
  reads affect cold/missing-prompt recovery; warm bindings already avoided
  them. No new cache/store, client projection or public API is introduced.
- Removed five test-only Claw production wrappers; real model round, provider
  retry/transport, sandbox config and receipt exit handling stay authoritative.
  One predicate test was retired; existing recovery and actual MoonBit command
  fixtures were extended. Negative exits are read from the real receipt rather
  than assumed to be 1. The fixture reports Degraded isolation, not production
  MoonFort enforcement. Retry test names now match the evidence they observe.
- Validation: Claw native 1845/1845, Desk native 1726/1726, core JS 64/64,
  UI 839/839; metadata/model-workspace 20/20, process/listing 28/28 and
  producer/consumer probe passed. Info/fmt and whitespace checked; .mbti
  unchanged. Production .mbt -66, tests +15, net -51. No new state machine,
  runner, model request or confirmation; no UI/install, live-provider or
  end-to-end performance qualification. See the current eight-module checklist.

## Eight-module re-audit: stream reads and typed readiness 2026-11-05

- Capability negotiation and readiness reuse one typed decode and the existing
  decision. Boolean readiness no longer builds/parses a status JSON object.
  Public response shapes and acceptance/error rules are unchanged.
- Claw raw diagnostics share one locked scanner for wait summaries and local
  spool output; zero-wait replay skips the discarded summary pass. Network
  delivery stays outside session/journal locks. Canonical watch remains the UI
  source; no desktop replay, index/store or new execution state was added.
- Removed test-only array replay/encoders and their positional cursor fallback.
  Existing production spool/HTTP tests cover physical positions, payload cursor
  shadowing, JSONL/SSE bytes, reconnect and rejection before 200. Six old-path
  tests and a duplicate daemon fixture were retired; no alternate producer oracle.
- Same-scanner local composition measurement: 1000 events, 10 iterations,
  three warmed batches 596/575/574 ms -> 386/386/388 ms. Includes spool/cleanup,
  excludes HTTP, model, compile/fixture and cold disk; no end-to-end speed claim.
  Temporary measurement code removed.
- Validation: Claw native 1846/1846, Desk native 1726/1726, core JS 64/64,
  UI 839/839; focused stream 8/8 and capability/routes 32/32, producer/consumer
  probe passed. Info/fmt and whitespace checked; .mbti unchanged. Production
  .mbt net -232, tests -293, total -525. No UI layout/package install or
  live-provider/full-task performance qualification. The eight-module checklist
  retains actual context, file, ownership, recovery and dependency limits.
- Tooling pitfall: refresh `moon ide` with its normal check after edits;
  `--no-check` can report stale/empty references from earlier source positions.

## Eight-module re-audit: catalog and execution ownership 2026-11-05

- Removed the duplicated core command/tool execution descriptions in both
  repos. Capabilities retain names/aliases/protocol ownership; actual schemas,
  argument checks, grants, tool policy and finish remain runtime-owned.
- Native packet assembly now serializes validated submissions directly,
  removing a full capability-tree allocation per submit and inferred packet
  control/approval fields. Real approval actions/IDs still pass through.
- commands is now an action-name array; tool_specs, old input-field catalogs
  and approval/review/completion labels are removed. No compatibility shim.
  Removed Desk's deprecated wrappers and three test-only bridge exports;
  Claw core drops 28 unused exports. Check .mbti removals, not just compilation.
- Old untagged cancellation matching and its fixture are gone; current tagged
  receipt replay, pinned targets and automatic startup recovery remain.
  The active-cancel predicate moved beside its producer without new logic.
- Retired five obsolete tests across both repos. One MoonWiki review test
  silently passed on an empty tools array; it did not prove runtime behavior.
  Actual schema/grant/file/finish/cancel/restart and UI regressions remain.
- Eight contracts were reviewed without forcing new abstractions: retain the
  context compiler, distinct lock lifetimes, native CAS and journal projection.
  Large scans, external writers and partial dependency provenance retain their
  limits. No new store, runner, state machine, model request or confirmation.
- Validation: Claw native 1852/1852, Desk native 1726/1726, core JS 64/64,
  UI 839/839, final cancel/recovery 14/14 and producer/consumer probe passed.
  Info/fmt and .mbti removals reviewed. Production .mbt net -2585, tests -379,
  total -2964; predicate relocation is not counted as deletion. No UI layout /
  package install or live-provider/end-to-end performance qualification.

## Process / Thread and restart recovery 2026-11-05

- MoonClaw daemon startup now discovers unfinished sessions from configured
  trusted Books and resumes the ordinary service without desktop resubmission.
  The desktop does not own a recovery queue, scheduler or new confirmation.
- Only pending candidates restore bindings. Existing journal claims,
  continuations, results and execution leases remain the execution authority.
  A queued command can precede a service finish; ordinary drain gaps resume.
- Explicit active-cancel events distinguish user stops from process shutdown;
  a cancelled coroutine alone does not carry that intent. Existing pending
  withdrawal and lifecycle boundaries remain distinct.
- Unresolved approvals wait; durable decisions can resume. Finished explicit
  manual limits stay stopped. Interrupted services retain their ID and options;
  max_turns remains per invocation, without a new cross-restart quota mechanism.
- Temporary local scan: 100 completed small sessions plus one empty fixture,
  23/25 ms, no retained bindings. No model/compile/cold-disk or large-log claim.
  Measurement code removed. See the design checklist for the full contract.

- Validation: Claw native 1854/1854, Desk core JS 65/65 and real producer /
  consumer probe passed. Info/fmt and whitespace checked; .mbti unchanged.
  65 local links and 11 unchanged archive hashes checked. Production .mbt
  net +163 and tests +287 for the missing startup path; no deletion claim.
  The existing quantum test now exercises new Daemon serve instances and
  cancellation/restart. No UI/install change, live-provider, SIGKILL /
  power-loss or production performance qualification.

## Data Model / Compute Engine convergence 2026-11-05

- Completed operation events own their execution header and tool_result.
  Checkpoints use event_id/event_digest or inline_execution for synthetic
  results, with no copied header or journaled_result flag. Event display
  names must not decide storage shape; patch/finish results can be refs.
  Operation recovery and hydration share mooncode_tool_execution_from_event.
- Initial/current/follow-up selection matches the existing ResumePoint.
  Quantum, transport and replan follow-ups share one assembly; retain
  steering, guidance and finish_rejected semantics. No new state machine.
- Receipt consumers use canonical nested result. Old flat worker fallback
  and flat-only conversation assumption are removed; fixtures now match
  the real producer. No legacy reader or output approval stage was added.
- Removed dead patch-verification metadata classification and its empty
  test. Ordinary patch completion has no new mandatory check or action.
- Temporary measurement: 100 write results with 33020-char source arguments,
  history serialization 3561392 -> 12692 ASCII chars. Original result events
  and current transcript are excluded; no model tokens/latency claim.
  Digest calculation and reference traversal still have their existing cost.

- Validation: Claw native 1852/1852; data/receipt/worker 75/75; model resume
  and steering 50/50 before retiring the old test; reference roundtrips 4/4;
  Desk core JS 65/65, UI 839/839; real producer/consumer probe passed.
  Info/fmt and whitespace checked; .mbti unchanged. Production net -68 lines,
  tests net +21, total -47. One obsolete test removed; existing tests extended.
  63 local links and 11 unchanged archive hashes checked. No app install,
  live-provider or end-to-end performance qualification.



## Eight primitive contracts audit 2026-11-05

- Current responsibilities are process/thread, memory, filesystem, I/O,
  synchronization, fault tolerance, data model and compute engine. See
  the runtime boundary and MoonDesk design synthesis for per-interface
  inputs/outputs, logic, actual guarantees and sibling comparisons.
- Retired unused `PruneResult`, `calculate_pruning` and `prune_messages`,
  four direct package dependencies and eleven legacy-only tests. Context
  has one real compiler; don't restore a second in-place pruning API.
- External execution entry points acquire session gates; internal
  `*_under_runtime_gates` borrow them. The loop no longer accepts a Boolean
  deciding whether to reacquire ownership. Lifecycle, execution, journal
  and native file locks protect different resources and remain distinct.
- Parallel scheduling reads the existing policy, not a second tool-name
  allowlist. Resource reads retain canonical identity. Declared read-only
  result recall and MCP listing now qualify for ordinary batches.
- Work-step identity follows operation_id on the runtime path. Provider
  call IDs can repeat upstream; they are not cross-round execution keys.
  Existing tests cover reuse, ordered parallel recall and no effect replay.
  Work steps use item_id/command_id/event_id; removed duplicate aliases
  step_id/turn_id/evidence_ref. Top-level turn/message IDs remain.
- Uncertain-operation recovery uses the common execution constructor.
  No extra state machine, agent, store, model call or human step was added.
- Remaining limits: cooperative native file locks; process tools/external
  writers do not participate. The boot discovery gap recorded at this audit
  is closed by the Process / Thread update above. Internal Json and
  partial dependency provenance do not constitute a typed IR or full DAG.

- Validation: Claw native 1853/1853; identity/session 21/21; initial focused
  checks 43/43; Desk core JS 65/65 and UI 839/839; real producer/consumer
  probe passed. Info/fmt and interface diff reviewed. Production .mbt net
  -157, tests net -282. No UI layout/build or installed-app change; no live
  provider/performance qualification. Archive hashes remain unchanged.



## Programmable single-agent path 2026-11-05

- Initial/follow-up share one model round. Ordinary tools and checkpoint share
  result assembly; consumers use the canonical result boundary.
- Completed operation IDs identify results; tool-call IDs join start/result.
  Same-millisecond parallel reads must never collapse or match by tool name.
- `read_result` reads only retained session results, including patch events.
  Compaction preserves exact or first/last references through repeated passes.
  It does not rerun effects or reconstruct output already truncated at execution.
- Work graph is a disposable canonical projection and uses existing UI cards
  and file navigation. It is not a scheduler, completion rule or new store.
- Known local chunks use existing shell/project scripts; tiny native edits are
  faster locally. Measurement: six read/write calls 4 ms; fixture-bridge .mbtx first
  512 ms / warm 204 ms (script also checked outputs; no model time/tokens; Degraded fixture,
  not a production MoonFort performance measurement).
  Do not claim end-to-end speedup or live deliverable-quality improvement.
- Validation: Claw native 1864/1864 + final projection focus 30/30; Desk
  native 1729/1729; core JS 65/65 + graph codec 3/3; UI 839/839; Node 24/24.
  Real producer/consumer probe, info/fmt and production UI build passed.
  Build 53.57 s; main chunk +4049 bytes vs baseline. Source production net
  +482/test +341; shared round/result consolidation alone net -61 production.
  Existing warnings remain; live-provider and installed-app qualification
  are not included. The historical archive remains unchanged.



## Projection/Telemetry cleanup 2026-11-05

- Canonical watch moved to MoonClaw's existing session/journal projection.
  MoonDesk resolves the Book and adapts session metadata, preserving exact
  revision strings and runtime status. Do not restore raw-event downloads,
  event-count cursors or a desktop completion/replay reducer.
- Removed unused typed resume, replay/cursor trial code, synchronous metrics
  exporter and export-only SDK method. Planner observations reuse existing
  final events; canonical usage no longer depends on compacted historical plans
  or repeated receipts. Distinct responses reuse the daemon UUID source because
  timestamps can repeat. Missing usage/prices remain unmeasured/unpriced.
- Snapshot rebuild still reads full history; metadata polling and a temporary
  command index reduce repeated work without another projection cache. Dedicated
  graph UI is delivered in the later five-step plan; complete dependency edges
  and live outcome/cost baselines remain unchecked in the synthesis. No new state machine, store or human gate.
- Validation: Claw native 1862/1862; Desk native 1729/1729; core JS 65/65;
  UI watch/usage 108/108; real producer/consumer probe passed. Info/fmt and
  interface review passed. Code/tests net -2046 lines (-1307 production,
  -739 tests). 42 local links and 11 unchanged archive hashes checked.
- Runtime and desktop both advertise the watch endpoint; update them together.
  Existing warning debt and lack of installed-app/live-provider qualification
  remain. The SDK stream cursor/export methods were intentionally removed.

## Context/Journal cleanup 2026-11-05

- MoonClaw uses the existing context compiler by default for initial and
  follow-up planning. Fixed suffixes, shadow/active flags and overload transcript
  rewrites are removed; tool result JSON is no longer clipped again by planner.
- One recovery-position decoder reuses the existing loop and operation results.
  The append cache retains directory-sync success, invalidated before lifecycle
  moves; ordinary cached appends sync file bytes. No new state machine, store,
  model round or human confirmation was added.
- Checklist sections 3 and 6 record implementation and limits. Model-facing
  history lookup was unchecked at that step; read_result shipped later. The desktop continues to
  consume canonical conversation facts without a local replay path.
- MoonClaw native 1873/1873 and the real producer/consumer probe passed;
  public interfaces are unchanged. Code/tests together net -1611 lines, with
  95 test-helper lines moved rather than counted as deletion. The historical
  archive's 11 hashes are unchanged. No UI or packaged-app change was needed.

## MoonCode design discussion

MoonCode design discussion is archived in
`docs/mooncode-discussion-2026-11-04/README.md`, including all four projects'
16-question answers and the full conversation. Use `CURRENT_PLAN.md` there as
the implementation baseline: automation first, one primary agent, deletion of
duplicate mechanisms, and no compatibility requirement. Earlier proposals for
a new runtime framework and universal acceptance gates were superseded; do not
combine all historical plans into implementation requirements. Active references
are `docs/MOONCODE.md` and `docs/CODE_MODE_TEST_PLAN.md`; the old MoonCode phase
plans and execution diary were removed. Do not restore document-phrase closure
checks or treat dated test reports as current readiness.

The 2026-11-05 synthesis is
`docs/MOONCODE_AGENT_MACHINE_AND_DYNAMIC_GRAPH.md`: execution primitives,
OS/compiler/database/dataflow mappings, framework comparison, executable
top-down work and task-driven dynamic graphs. Keep the November 4 archive
unchanged. Minimal graph presentation has shipped; do not turn this design record
into another completion gate, graph database or user-authored wiring workflow.

## Current single-agent implementation

- Goal APIs, separate quality/no-change policy and desktop
  package-review/proof-gate inference were removed; ordinary completion uses
  `finish` and the existing canonical runtime projection.
- The task-controls surface keeps the editable working plan, removes the Goal
  form and hides an empty agent team. Do not recreate a desktop task state
  machine. A DOM interaction test verifies plan saving without a Goal form.
- The full discussion archive is historical and unchanged. Active runtime
  behavior is documented in MoonClaw's executable-book boundary.
- Capabilities and listings no longer require or project the nine-step
  executable-book lifecycle report. The canonical conversation and actual
  runtime owner/session/watch contracts remain authoritative. Update producer
  and consumer together; no old-protocol compatibility is required.
- `integration/mooncode_contract_probe` runs the real MoonClaw producer against
  the MoonDesk decoder using explicit local workspace dependencies. Keep this
  behavioral check instead of document phrases or duplicated readiness rules.
- MoonClaw now uses one native catalog for initial and follow-up requests.
  Keyword bundles, native tool search/loading and their trial tests were
  removed. Read-only subsets, explicit selection and MCP remain; no extra
  framework or approval step was added.
- Empty follow-ups resume through existing claims and results without a
  milestone prerequisite. Progress notes neither permit retries nor grant
  completion. MoonClaw preserves rejected-finish state across repeated empty
  responses; MoonDesk continues to display its canonical runtime facts.
- The runtime now documents its process/thread, memory, filesystem, IO,
  synchronization and fault-tolerance mapping. One shared model instruction
  applies top-down decomposition until executable, then implementation and
  verification. This adds no desktop phase, state machine or plan approval.

## Tool boundary cleanup 2026-11-05

- The synthesis's current plan is organized by Task, Execution, Context,
  Workspace, Tools, Journal, Completion, Projection and Telemetry. It replaces
  the rejected generic phases 0–5 with concrete responsibility/removal targets.
  Task/Completion/Execution are implemented; Tools/Workspace now have a
  first cleanup pass, with unchecked resource-identity/ABI/isolation work still
  pending. The older ten-item checklist covers the earlier tool cleanup.
  Keep real authority/data contracts while removing redundant policy.
- The design synthesis now contains a completed ten-item cleanup checklist
  and evidence. MoonClaw owns pure tool semantics in `internal/mooncode_tools`;
  MoonDesk continues to project canonical runtime facts, with no new UI phase.
- Guardian shadow qualification and the command-wide post-commit seal were
  removed. The same authorized command can commit, repair, verify and finish;
  changed verification inputs still prevent stale completion.
- MoonClaw native 1917/1917 and pure module 17/17 passed; two sandbox/runtime
  commit tests and the real cross-repo capability probe passed. Existing
  interfaces are unchanged. Production MoonBit net -623 lines; tests net -498.
- All 32 local design links resolve; November 4 archive hashes remain unchanged.
  No desktop runtime/UI code changed, installed-app update or live-model
  quality qualification was performed. Existing release warning debt remains.

## Task Completion Execution cleanup 2026-11-05

- The design checklist now marks Task, Completion and Execution complete;
  Context/Workspace/Tools/Journal/Projection/Telemetry remain pending.
- MoonClaw removed keyword-driven catalog/completion rules, the project-specific
  dynamic skill gate, forced recovery reads and read/retry rejection policies.
  Full requests and ordered task updates are preserved, and completion facts
  are owned by the existing completion file. Required checks, fingerprints,
  authorization, cancellation and journal recovery remain in place.
- MoonClaw native 1899/1899, related recovery/control 118/118 and final focused
  checks 20/20 passed. The real producer/consumer probe passed; interfaces are
  unchanged. Production `.mbt` net -1122 lines; tests net -1069.
- Documentation links and the unchanged November 4 archive were checked.
  MoonDesk runtime/UI was not changed. Existing warning debt and the lack of
  live-model/installed-app qualification remain; do not claim those passed.

## Tools Workspace cleanup 2026-11-05

- Removed command-word approval inference and planner-based exemptions.
  Explicit approval annotations always remain effective; normal execution
  binds the exact configured MoonFort capability without an extra human step.
- Removed global shell-authoring prohibitions and file-tool MoonBit manifest
  grammar checks. Project instructions and real compiler checks remain.
  Shell now has one execution entry and one shared preflight implementation.
- The pure policy exposes only parallel-read, after-skill and replay facts.
  Removed obsolete sensitive/install/overwrite/inline-authoring parsing and
  associated tests; retained actual read-only scheduling and check semantics.
- Unified single/multi-file diffs use one executor with file/hunk identity,
  fingerprints, prevalidation and existing rollback. Scope is parsed once;
  absolute in-book paths compare like relative paths. Whole-workspace scope
  skips the Git snapshot; narrow scope snapshot failure precedes execution.
- Authoring shells invalidate prior checks through the existing boundary.
  Receipt changed paths join tracked check inputs; the collector returns
  paths directly instead of constructing artificial before/after states.
- Do not mark the entire Workspace/Tools plan done. General ABI/schema
  convergence, canonical symlink identity, narrow/formatter snapshot cost
  and external/concurrent-write isolation remain unchecked. Current grants
  have no per-task writable-path field; snapshots are not transactions.

- Validation: final native 1892/1892; final completion/formatter/repair checks
  17/17; real MoonClaw producer → MoonDesk decoder probe passed. `moon info`
  and `moon fmt` passed; the only interface diff removes obsolete internal
  tool properties/functions. Six existing daemon warnings remain. Production
  `.mbt` net -568 lines; tests net -447. No new package/state machine, human
  approval step or model request. No desktop runtime/UI change or installed
  app/live-provider qualification. Full-workspace scope removes entire Git
  snapshots, but narrow scopes retain their existing O(worktree) cost.

## Tools ABI and Workspace identity follow-up 2026-11-05

- The cached runtime catalog now owns schemas and supported-name lookup.
  One validator covers model decoding, pre-approval calls and execution.
  Removed legacy request aliases and hidden patch verification execution;
  actual grants and result/event/provider contracts remain distinct.
- Both repositories removed the unused native command policy tables,
  tool sequences and result checklists. Capability fingerprints changed
  together; keep the real producer/consumer probe, not those phrase tests.
- Physical workspace paths now join scope, aliases, parallel-read identity,
  verification and command selectors. Check receipts bind actual paths;
  retargeting an alias to equal bytes still invalidates the earlier check.
- Native writes reuse OS locks, pinned Book resource comparisons and atomic
  sibling rename. Stable per-resource lock paths survive inode replacement;
  other files proceed. Optional expected_fingerprint supports stale writes.
  Rollback only compares/restores successfully committed patch members.
- Pitfalls: /var and /private/var aliases must agree in shell boundaries and
  argv; pre-approval schema checks prevent malformed calls waiting on humans.
  A scope snapshot lists dirty tracked files, not every tracked file: a clean
  missing baseline needs read-only HEAD content, not deletion or blind restore.
  Runtime lock metadata belongs to .moonsuite, excluded like product state.
- Limits: CAS retains the reused 16 MiB text-reader bound and preserves rwx,
  not inode/owner/xattrs or cross-file/power-loss transactions. Process tools
  do not participate in native file locks; non-cooperative writes and hostile
  parent replacement remain stronger-isolation work. No new package, state
  machine, model round, global workspace mutex or human confirmation.

- Validation: MoonClaw native 1890/1890; MoonDesk native 1733/1733;
  protocol-core JS 66/66; focused runtime/core 16/16 and boundaries 23/23;
  real producer → decoder probe passed. Info/fmt passed, with the existing
  six daemon warnings. 40 local links and 11 archive hashes checked.
- Production MoonBit net -1695 across both repos (-901 Claw, -794 Desk).
  Tests net +66 after replacing retired policy assertions with four actual
  boundary regressions. Moving the catalog is not counted as deletion.
  Interfaces remove 25 unused policy APIs, add the shared validator and
  Stat.mode, and replace unchecked Git restore with read-only HEAD lookup.
  No installed-app or live-provider qualification was performed.

## Validation 2026-11-04

- Last MoonDesk code validation (`5f6174bc`): native 1734/1734, UI 2293/2293,
  JavaScript 514 with one skipped. Later rounds change MoonDesk docs only.
- MoonClaw's shared-program cleanup passed its full native suite 1927/1927,
  including generic and Kimi-identified local transport/restart fixtures.
  Public interfaces are unchanged; the real producer/consumer probe passed again.
- The strict release gate still stops at existing warnings: unused Flow
  sandbox declarations, an unused UI pack helper, and four unnecessary
  annotations in external MoonLeaf. No installed-app update or live-model
  quality qualification was performed.
- Native Flow crossing requires its separately configured fixture; ordinary
  suite success does not establish that external integration.

## UI preview and packaged application

- The installed Lepusa app serves its frontend and API on port 4201. A separate
  development backend may be running on 4199. Inspect the actual app URL rather
  than assuming that a browser preview uses the installed backend.
- For UI iteration, run the existing Vite development command with
  `MOONDESK_API_ORIGIN=http://127.0.0.1:4201`. The default proxy target is 4321.
  Inspect the development preview before doing the production frontend build.
- UI-only edits need a frontend build, resource installation and app signature
  verification. They do not require relinking the native executables. Native
  backend changes require the corresponding native build and packaging path.
- Canonical Desk section aliases may be localized; authored names and real
  paths must remain content. `app` and `apps` are separate section identities
  and must remain distinguishable in Chinese.
- File selection accepts workspace drops on the whole dialog. Preserve this
  interaction when removing the old instructional dropzone. Keep loading,
  empty results and failures distinct.
- Attached editors that replace their form DOM must set
  `data-popup-focus-dismiss="false"`. Native WebKit can briefly restore focus
  to the main workspace during reconciliation; treating that as an outside
  dismissal closes the editor immediately. Outside pointer/Escape dismissal
  remains handled by `quiet-controls-runtime.js`.

Latest inspection: `docs/UI_UX_AUDIT_2026-11-04.md`.

Secondary-surface continuation: `docs/UI_SECONDARY_AUDIT_2026-11-04.md`.

- Legacy activity selections can close the command palette without opening a
  modern focus-view tool. Route settings/search to their actual local tool
  messages and verify the destination, not only palette dismissal.
- Drawer redraws must preserve unsaved preference/learning drafts per book.
  Input availability updates should not rebuild the form or lose focus.
- Icon-only utilities need localized accessible labels. DOM tests should find
  them through those labels rather than visible text.
- Native WebKit can render selects shorter than the shared minimum height.
  Single-select controls in secondary surfaces use explicit height/appearance
  and the shared chevron; verify them in the native app, not only Chromium.

State/narrow-window continuation: `docs/UI_STATES_AUDIT_2026-11-04.md`.

- Book's Markdown/image/source viewer must consume `preview_state`, not infer
  loading from `preview == None`. A failed request can legitimately have no
  preview; show its failure and retry the selected path locally.
- Markdown uses the generic preview path, while
  `wiki_document_path_supported` identifies Office/PDF/artifact handling.
  Do not reuse that predicate to decide whether a normal Markdown file exists.
- Loaded setup drafts must not retain an in-flight `loading` flag after their
  old DOM is detached. Refresh success must clear stale errors even when data
  has not changed; apply the same rule to room polling.
- Shell `data-state` updates also occur while Code is polling. Recreating
  calendar/room runtime roots on each update resets scroll, focus and pending
  requests. Retain the local view for the current book/document, and restore
  its position when the shell reattaches it.

Code/Flow continuation: `docs/UI_CODE_FLOW_AUDIT_2026-11-04.md`.

- Translate changing typed status text before rendering it. Automatic
  localization can replace a text node retained by the virtual DOM; the next
  state can otherwise leave a stale translated loading message on screen.
- A non-Git MoonBook needs an explicit Changes state with refresh. An unloaded
  source editor must not claim Saved or clean diagnostics.
- Code's working-panel controls use stable button roles and pressed/expanded
  state, and explicitly restore their enabled state. Opening a local panel
  never requires a selected file, chat or PTY. Preserve direct click handlers
  and keyboard switching when changing the runtime-managed controls.
- Flow composition retrieval failure is independent of an empty runs listing.
  Keep the previous composition on failure and offer Retry locally.
- A Flow listing refresh should retain a verified result viewer when its exact
  artifact identity is unchanged. Reset its review context and invalidate the
  viewer when the refreshed identity changes.

## 2026-11-10 — Obsolete installed build payload cleanup

Local disk exhaustion was dominated by old MoonFish payloads in both the Lepusa
Desktop workspace and `/Users/kq/moonsuite`, plus compiler caches. Removed 559
obsolete payloads across the stores; kept active 0.22.358 and two rollback
payloads. Retain pack.json, receipt.json and UNINSTALL.md at their canonical
version paths even when pruning old immutable payload directories. Receipts
are audit evidence, not a reason to retain every old binary/UI bundle forever.
Product data and live native/UI paths were preserved. MoonDesk 4199/4200 and
MoonFish 4318/4319 returned HTTP 200; Mac free space rose from 1.3 to 49 GiB.
Cleanup helpers and private evidence live in LunaNexa under
`scripts/{clean-local-build-caches,prune-obsolete-moonfish-builds}.mbtx` and
`output/build-cleanup-20261110/`. No automatic retention policy was enabled.

Follow-up: the user subsequently authorized automatic retention. Codex hourly
heartbeat `旧构建自动清理` (`automation-2`) now calls LunaNexa's
`scripts/maintain-local-builds.mbtx clean`. Current plus two actual complete
older releases are retained per pack; running/recent/newer payloads are kept
additionally. Provenance stays at canonical version paths. Cache cleanup
defers during compilation and preserves primary native builds. Generated logs
are bounded to 30 days under `~/Library/Logs/MoonSuite/build-retention/`;
remaining space below 20 GiB triggers a failure notification. This scheduler
requires Codex running locally, not an independent system daemon. A verified
clean retained newly published 0.22.359 with 358/357 and deferred caches while
active MoonBit/hardware builds continued.

Schedule correction: the user changed `automation-2` to every 24 hours. Retention
rules, live-build protections and failure-only notifications are unchanged.

## Local MoonFish host refresh, 2026-11-11

With the current moon.work, the fresh MoonDesk release CLI is
`_build/native/release/build/vectie/moondesk/cmd/main/main.exe`. The older
non-workspace `_build/native/release/build/cmd/main/main.exe` coexisted and
was still configured for the saved (4200) and desktop (4199) MoonFish hosts.
Both services now use the installed copy in the host's external bin directory.
The separate 4201 service uses the sidecar inside MoonDesk.app. Rebuilding
the CLI alone does not replace that sidecar or its packaged Rabbita dist.
MoonBook discovery accepts the native executable at /opt/homebrew/bin/moonbook.

## Cluster refresh, 2026-11-11

The cluster's current Desk binary/UI is built from 7fd15d83 plus the captured
local dependency workspace. The active personal workspace and launch profile
now use `moon/hosted-apps@sha256:84a18bbdd50aae9b714528f19a248efd4364aa8269c1c98a6541412467857dde`.
The shared user service uses `moon-public/releases/moondesk-20261111-r1` via
`zz-products-20261111.conf`, preserving its previous environment and workspace.
Do not confuse this with the local Mac 4199/4200/4201 app installations, which
this task did not update. Cluster runtime data and previous units/images are
backed up; old companion/model images were preserved. Relative Vite asset bases
support both the root service and named gateway path. See MoonTown's
`docs/project/CLUSTER_REFRESH_20261111.md` for the complete acceptance and the
remaining stopped-GLM gate on new personal launches.

## Cluster Mac UI and icon pass, 2026-11-24

The M4/macOS 15 cluster Mac at 192.168.2.195 now has the current app with the
focused UI follow-up installed. Model weights remain on Vectie, outside the
app bundles. Working style/UI/UX guidance already matched MoonTown; its root
`HANDOFF.md` path is an intentional product-specific difference.

The main navigation now shows the canonical MoonDesk mark. Its grid needs a
24px logo column plus five destination columns: retaining the old five-column
grid wraps Packs below the 44px application bar. Compact navigation shows the
brand once, without stacking it beside a second glyph in a 44px target.
An unselected Book no longer shows inactive file navigation, search, sort,
folder outline or resume tools. Creation/import and failure recovery remain.
Both empty name and folder ID disable creation; either explicit identity is
supported by the existing service. No test Book was created on the Mac.

839 UI tests pass. The production frontend was rebuilt and installed into the
actual app; signatures verify. Remote served UI inspection confirmed all five
desktop destinations share one baseline, empty-state controls and input
availability. Native remote WKWebView interaction was not available here.
App backups/receipts are retained under the remote user's
`moonsuite-install-20261124` directory; existing Books and runtime data remain.

Regenerate `assets/moondesk.icns` from its padded macOS SVG with a transparent
renderer. Quick Look can flatten padding to white despite an alpha channel.
Mooncast's sibling `scripts/generate_macos_icon.mbtx` verifies all four corner
alpha values at all ten icon sizes; installed hashes matched those outputs.

Cluster Launchpad follow-up: the installed icon hash still matches. Duplicate
LaunchServices registrations for staged, rollback and disk-image copies were
unregistered; canonical `/Applications` copies were re-registered and Dock
restarted without resetting layout. LaunchServices now lists one current copy
per product, but Launchpad's database retained two MoonDesk rows referring to
the same canonical app. A remote screenshot is needed for visual acceptance;
the database was not edited/reset and all rollback bundles were preserved.

The user's follow-up exposed a separate real icon defect: MoonDesk's supposedly
macOS-specific SVG was identical to the 512px full-bleed web mark. Transparent
corner checks cannot detect missing inset padding. It now uses the same 1024px
canvas, `translate(64 56) scale(1.75)` inset and transparent shadow treatment as
the other suite icons. The rebuilt ICNS hash is
`48e00cae788cd2103c8eab9164c0ea5616af3cf7ddf7d06e566dd03c1af7df5e`.
Installed it on the cluster Mac as `AppIcon-padded-20261124.icns`, changed
`CFBundleIconFile` to that new basename to avoid reusing the previous cache key,
and re-signed/strictly verified the bundle. The entire previous bundle remains
in `moonsuite-install-20261124/MoonDesk-before-padded-icon.bundle`; rename to
`.app` only when restoring, so this backup is not registered as another app.
Verify the whole silhouette/inset beside sibling icons, not only corner alpha.
The exact encoded ICNS was decoded and visually checked; remote Launchpad
rendering still requires the user's confirmation.

## 2026-11-24 — bundled Code runtime installation

The former Install button always reached `updater_sandbox_unavailable`; desktop
bundles contained Flow but no MoonClaw. Packaging now requires and includes the
reviewed sibling MoonClaw executable and module version. Explicit Install copies
only that app-owned resource into the managed version registry, writes the
minimal service descriptor, and uses the existing fixed daemon launcher. Same
version/different bytes are rejected; no download/update fallback was enabled.
See `docs/MOONCLAW_TRUSTED_UPDATER_PLAN.md` for packaging prerequisites.

Fresh desktop launches also lacked the private control pairing required by
MoonClaw's authenticated API. Startup now creates/reuses a private workspace-
bound pair in app-support, without provider credentials or trusted Book roots.
Do not loosen the daemon's authentication or automatically grant project trust
to make installation appear ready. The existing explicit operator config takes
precedence and is validated, never overwritten. Binary copying stays off the
startup/render path; ordinary startup reads only the small pairing record.

Cluster macOS 15.7.3: updated `/Applications/MoonDesk.app` with the qualified
15.0-minimum sidecar, bundled clean MoonClaw HEAD runtime, and rebuilt Rabbita
assets. Strict deep signature verification passed. The previous entire app is
`/Users/jiaanguo/moonsuite-install-20261124/MoonDesk-before-runtime-fix-20261124.bundle`.
Browser UI against these actual installed resources passed a clean Install,
transitioning directly to account/model setup. An empty successful model-route
probe must include `model_ready=false`: otherwise its reduced daemon DTO erases
known readiness and shows a misleading unknown status. A regression covers it.
MoonGate's binding reader/writer also needed version-only managed service
support; it must never rewrite this descriptor into legacy command/args/cwd.
No remote native-window acceptance is claimed (only SSH/browser access).

Validation: 1,731 native tests and 2,291 Rabbita JS tests passed; packaging CLI
48 and focused installer 7 passed. Six pre-existing native unused-symbol warnings
remain, plus one existing UI unused function warning; these were not hidden or
turned into unrelated cleanup. Binary provisioning compares/copies bytes only
on explicit Install, not startup or render.

## 2026-11-25: hidden MoonCode clarification stalls ordinary requests

On the cluster Mac, the user's `write` turn was waiting in `ask_user` for
"What file and contents would you like me to write in this MoonBook?".
The subsequent Python hello-world request was a queued turn, not an answer.
Question controls lived inside a collapsed task inspector, so the transcript
looked indefinitely busy with no visible required action. This was not a
Python execution or provider quota failure.

`mooncode-task-controls-runtime.js` now opens the existing inspector and scrolls
to each newly observed question once per mount. It preserves composer drafts
and focus, and does not reopen an intentional collapse on every five-second
poll. Empty task state stays collapsed. No new polling, backend state, trust,
or sandbox permission was added. Regression coverage includes answering through
the canonical question ID. Frontend Node tests: 517 passed, one skipped;
MoonBit JS tests: 2,293 passed; production Vite build passed. `moon info` and
`moon fmt` passed with the existing seven unused-symbol warnings; no interface
changes. UI/UX review kept required actions visible using the existing layout.

The cluster's installed app resources were updated and strict deep codesign
verification passed. Rollback resources are under
`/Users/jiaanguo/moonsuite-install-20261124/question-ui-20261125`.
Testing the alternate Vite origin was refused by the installed backend's origin
check; do not weaken that check. Test the actual installed resource server
instead. Remote WKWebView interaction remains unavailable; browser testing uses
the installed app's actual sidecar/resources over SSH.

UI recovery: used Guide now to preserve the original queued Python message as
guidance, then sent that exact text as the pending answer. The turn completed,
created `hello.py` with `print("Hello, World!")`, ran `python3 hello.py`, and
returned a real final response with exit 0 and stdout `Hello, World!`.
The command also emitted macOS xcrun cache-denial warnings, and its receipt
included Python cache artifacts. Those are not a hang or warning-free run;
keep that distinction in future acceptance reports. No cache artifacts were
promoted, and no sandbox permissions were broadened.

A fresh conversation (`mooncode-d866e98d37142858`) received only `write me a
python version hello world`, with no tool/sandbox hints. It inspected the
existing `hello.py`, ran `python3 hello.py`, and completed with a final answer
and actual exit 0/stdout `Hello, World!`. ACP tool rounds were noticeably slow;
completion is verified, but this is not a low-latency acceptance claim. Evidence:
`/tmp/moondesk-python-plain-prompt-passed.jpg` on the operator machine. Existing
native windows must quit/reopen to load replaced assets; no remote WKWebView
refresh was claimed.

## 2026-11-25: readable, unboxed Code conversation

The transcript had two centering owners: a 760px max-width list plus percentage
padding calculated from its wider parent. On a 1280px window this left replies
only 400px wide. Workbench layout now owns the column once; replies and composer
both measure 760px. The assistant's outer border, shadow and padding are gone;
code blocks retain their useful code/copy surface. The separate composer no
longer needs a 132px transcript bottom spacer (now 28px).

Removed the automatic suggestions-runtime import rather than adding another
disclosure. Explicit model/settings/media/attachment/task controls remain.
The textarea was also fixed at one line: the existing workbench runtime now
sizes it to its content, bounded by the CSS min/max (40–128px desktop). Cache
the last draft and width so idle polling does not repeatedly measure/reflow it.
Clear, restored drafts and window resizing must all update its height without
changing selection. Narrow input uses 16px type and a 44px minimum.

Build isolation matters: concurrent uncommitted Word edits initially caused
two MoonBit UI test failures. Do not revert or ship another task's unfinished
source. Qualified a detached 592abc64 checkout plus only the chat/previous
question-visibility delta. Final production build passed (~66s), Node 522 passed
and one skipped, MoonBit JS 2,294 passed; info/fmt passed with existing warnings
and unchanged interfaces. Focused regressions cover growth/shrink/width changes,
unchanged-draft measurement avoidance, single column and suggestion removal.

Installed UI-only resources on cluster macOS 15.7.3, stopped/relaunched MoonDesk,
and verified strict deep codesigning. Original resource rollback:
`/Users/jiaanguo/moonsuite-install-20261124/clean-chat-ui-20261125/previous-main`;
the intermediate unboxed build is in `clean-chat-autosize-20261125/previous-main`.
No native executable, ACP runtime, provider, login, Book trust or quota setting
changed. Browser checks use the actual installed resources/backend through SSH,
not native WKWebView automation. Codex window capture was explicitly blocked;
do not bypass that or claim a captured Codex reference.

UI checks: 1280×720 replies/composer 760px, idle composer 106px (was 154px),
three-line draft 81px input, long draft capped at 128px, clear back to 40px.
900×600 leaves 356px for conversation; 375×812 and 812×375 have no page-level
horizontal overflow. Settings disclosure/Escape and file-panel open/return work.
No new inference was needed; existing real replies prove the reading layout.
Screenshots on operator: `/tmp/moondesk-chat-before.jpg`,
`/tmp/moondesk-chat-after.jpg`, `/tmp/moondesk-chat-multiline.jpg`.

## 2026-11-25: shared adaptive panes and control cleanup

Code, Desk, Book and detail drawers now use one pointer/keyboard/click resize
control. Desk/Book automatically switch that control from vertical column seams
to horizontal row seams when their panes stack. Column widths and row heights
have separate local preferences. Code's composer has a horizontal grip: manual
height survives draft changes/reload; Reset height restores automatic sizing.
Use left/right or up/down arrows, Shift for larger steps, and Home/End for bounds.
Clicking a seam offers size/reset actions, so resizing is not drag-only.

Critical regression found through cross-page UI testing: an unmanaged Code
divider appended to the main element survived Rabbita reusing that element for
Packs. Packs' direct-child width rule expanded it into a huge overlay. Never
append these controls inside the reconciled app tree. Shared controls now live
in body portals; the lifecycle owner removes departed-page controls and layout
properties before paint, with new measurements coalesced into a frame. Do not
restore the intermediate `resizable-columns-20261125` build with that defect.

Popup ownership includes controls targeting a child of a popup, not just its
outer ID. Otherwise a portal divider is treated as an outside click and closes
file details during a drag. Regression and real drag confirm the drawer stays
open. Disclosure tooltips now disappear on activation/open state instead of
covering the menu's choices. Escape/outside dismissal and draft focus remain.

The shared hierarchy owns select typography, height, chevron, corners, focus and
menu surfaces. Native option lists retain platform behavior; no custom select
implementation was added. Removed obsolete Code grid/mobile-scroller rules;
workbench layout owns pane geometry once. Flow fills the remaining page height
instead of subtracting a fixed screen-height estimate. Empty Flow and Packs
have no fake splitters; Packs' detail drawer becomes resizable when opened.

Installed-resource UI checks traversed Code → Packs → Flow → Desk → Book → Code
without reloading between destinations. No runtime dividers remained inside
main, and no stray handles/overlays remained on empty Packs/Flow. Actual drags:
Code navigation 240→300, chat 480→580; Desk rail 240→320; Book chat 486→600;
Packs drawer 380→480; file details 300→380 while staying open. Row checks:
Code input 59→139, survives reload at 139, reset to 40; 375px Desk rows 220→280
and Book chat 319→379. Drafts were preserved then cleared without sending.
1150px window/420px navigation leaves one useful work pane; closing navigation
restores a split at the same window width. Normal, short and 375px layouts have
no horizontal overflow; Flow's canvas ends at the window bottom without extra
page scrolling. The installed Book has no executable Flow graph: this qualifies
its empty/loading UI, not node editing or workflow execution.

Final build incorporates the concurrently deployed Word renderer/typing work.
An initial index-digest guard caught that deployment; do not overwrite it with
the earlier clean-HEAD frontend. Qualified the integrated source snapshot (41
changed/new source files), then verified source equality before synchronizing
the generated dist. Existing Word source/native runtime were preserved.
Node: 533 passed, one skipped; MoonBit JS: 2,296 passed. Production build ~49s;
info/fmt pass with seven existing warnings and unchanged interfaces. App strict
deep signature verification passes. No provider, auth, quota, trust or native
runtime change was introduced by this layout work, and no inference was sent.

UI-only resources were installed and MoonDesk relaunched on cluster macOS 15.7.3.
Rollback resources: `moonsuite-install-20261124/shared-layout-polish-20261125/previous-main`
under `/Users/jiaanguo`. Previous local generated assets are retained in
`/tmp/moondesk-dist-backup.3h7IVa/dist`. Acceptance uses browser interaction with
the installed sidecar/resources over SSH, not remote native-window automation.
Final screenshots: `/tmp/moondesk-layout-cleanup-final.jpg` and
`/tmp/moondesk-packs-clean.jpg`. No commit/push/release was requested this round.

## Portable exports and offline packaging · 2026-12-13

The app-tool exporter now embeds the local MoonBit server and compiles the
offline fetch runtime from ui/portable-runtime during the native build.
Include any new browser source files in the pre-build inputs in
internal/moonwiki/moon.pkg so incremental native builds pick them up.
Run the browser check in ui/portable-runtime with
`moon run verify.mbtx -- CHROME FRESH_ABSOLUTE_DIRECTORY`.
An export needs the MoonBit toolchain and moonbitlang/async 0.22.11 for
the bundled launcher. Any static HTTP host also works.

The desk API smoke test now sends the matching loopback Origin on writes.
Missing Origin on POST returns HTTP 403. Keep the production origin check
enabled. Fixture uploads use a stored ZIP created with the system zip tool.
See deploy/README.md for the offline image builder and verification steps.

## Standalone artifact files · 2026-12-13

Pass the separately compiled editor through the linker's bindings. A marker
inside interpolated HTML can compile to a JavaScript template literal, which
changes the escaping rules. Escape every less-than character in saved state
with replace_all. The host-pages reopen test verifies repeated script delimiters,
checkbox state, source labels and user edits.
