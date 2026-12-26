# MoonCode replay and interaction review

## Fix verification

The installed macOS build uses `_rabbita_main-entry-DopaxvHB.js`. All seven original findings below passed their reproduction checks on the updated build. A follow-up test also exposed two first-message problems. While the new session ID was pending, its receipt could pull the user back from Packs and edits made after sending could remain saved under the temporary draft key. Both cases now pass.

| Check | Result on the installed build |
| --- | --- |
| Selection serialization | One copy when attached, zero when removed, verified in the command body |
| History prepend | 42 hidden items became 18, then Packs and Desk both opened |
| Draft ownership | A → B → A restored only A's draft. Sending in A and editing in B kept B active |
| Late replies and Stop | A new draft survived successful submission and cancellation. Stop issued only a cancel |
| Guide current | Incrementally typed guidance sent once and cleared after acceptance |
| New chat | Stayed in Packs after a late creation. A follow-up moved to the assigned ID and survived switching chats |
| Chinese UI | Both Stop tooltips, the accessible name and exploration summaries used Chinese. Controls fit at 1250, 780 and 410 px |
| Native traces | A malformed same-ID replacement returned HTTP 400. All 763 spans still replayed, the final page contained 63 spans, and a cyclic trace failed both verify and replay |

The native release executable, production UI and icon were installed in the existing Mac app shell. Deep strict signature verification and the UI directory comparison passed. The running native service served the expected entry byte for byte. In the desktop window, Code → Packs → Desk → Code retained a typed draft. Clearing it and returning through Book, Code, Flow and Packs also worked. The local coding service was stopped. No prompt was sent to a provider. Native automation did not reliably insert clipboard text or select all, so the desktop draft check used typed keys and individual deletions.

The two browser engines each ran 11 scenarios against the installed assets and an isolated instance of the packaged service. Recorded session data, changes, delays and replies were simulated. Trace ingest and replay used real local HTTP endpoints with disposable data. The suites passed 861 UI tests, 64 core tests on each of JS and native, 4 native trace tests and 573 Node tests. One opt-in MoonTown scheduler integration test was skipped because the test API was not configured. All 220 generated browser modules matched their sources.

### Live replay comparison

The final paired run served the baseline and installed UI in sequence, sending the same recorded snapshots through a local HTTP server. Each row contains one run per build. P95 values are in milliseconds. A frame gap over 50 ms counts once. The last column combines live typing and wheel scrolling. Baseline is `cdf28e07`.

| Engine | Open 22 turns | Live key P95 | Live frame gap P95 | Scroll frame gap P95 | Gaps over 50 ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| WebKit | 726 → 634 | 74 → 39 | 62 → 40 | 54 → 29 | 36 / 414 → 0 / 323 |
| Chromium | 620 → 631 | 36.9 → 15.4 | 33.4 → 17.5 | 66.6 → 33.4 | 10 / 311 → 0 / 313 |

All 65 characters survived in both engines. Full snapshots still cost time. The app indexes tools while decoding, avoids a second serialization of the full watch response, reuses unchanged transcript rows and leaves evidence DOM ownership to the view. On the interaction fixture, the final transcript went from 10,129 DOM elements to 7,114. Controls with live review state stay outside row reuse.

The original Playwright interception transport produced more variable results. WebKit live key P95 went from 46 to 50 ms and scroll frame P95 from 59 to 51 ms. Chromium went from 35.1 to 18.7 ms and 65.9 to 33.4 ms respectively. WebKit still showed 8 gaps over 50 ms while typing and 8 while scrolling in that run. Treat both comparisons as directional. These timings measure browser callbacks, excluding model generation, with no native display presentation measurement.

## Original investigation at cdf28e07

The rest of this document records the original failures and line references before the fixes. The release hold applied to that build.

## What ran

The current native release executable served the checked-in production UI (`_rabbita_main-entry-hHqLdafU.js`) from a disposable MoonBook. Playwright drove WebKit 2336 and Chromium headless shell 1234. A separate instance served the production UI from `f9679c88` with the same backend and fixtures to check what changed in the latest composer work. The installed Mac app has an older entry (`CGYIYFOj`) and was left untouched. These measurements cover the browser engines, without the native window or model inference.

I converted 22 public agent trajectories into 22 conversation turns, with 763 recorded AI steps and one synthetic skill step per turn. The source comprises train rows 0–7 and 2016–2029 from [Nebius SWE-agent trajectories](https://huggingface.co/datasets/nebius/SWE-agent-trajectories), covering three distinct issues. Steps preserve the command and subsequent observation as text. Tool kinds and failure states are inferred. The running turn grows by four recorded steps per changed snapshot up to 155 operations, plus a skill. The graph case adds synthetic grouping metadata. All commands from the recordings remained inert.

The browser loaded the real app and file editor. The driver supplied session lists, capability responses, watch traffic and command receipts, and intercepted outgoing commands. Receipt timing and failures were controlled. The isolated service has no configured model. Native trace import, paging, verify and replay ran separately over real local HTTP. The raw dataset is outside the repository.

## Findings with reproduction steps

### 1. Removed source code still goes into the request

**Release blocker, new regression.** Open a one-line `demo.js` containing `const UNIQUE_SNIPPET = 42`. Select all, click Add selection once, wait about 1.5 seconds and send. Count occurrences of the marker in the single intercepted prompt. Repeat with the chip removed before sending.

| UI | Keep one attachment | Remove it |
| --- | ---: | ---: |
| Previous WebKit | 1 | 0 |
| Current WebKit | 9 | 7 |
| Current Chromium | 9 | 6 |

Counts depend on intervening paints. Both browsers reported zero chips after removal. The copies were already in the editable text. A user can send code they expressly removed.

The change in `8df76655` reads [the live prompt while rendering](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/rabbita-desk/main/mooncode_center_views.mbt#L268). The [getter](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/rabbita-desk/main/commands.mbt#L2519) also [serializes attachments](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/desk-web/code_workbench_runtime_js/module.mbt#L2989). The next paint reads back the serialized text and appends the attachment again. Keep the raw draft separate and serialize selected contexts once at submission. Test invariance across repeated paints, removal and an explicit send. See `attach-*.log`, `removed-*.log`, `prior-attach.log` and `prior-removed.log`.

### 2. Loading older work can freeze the whole workspace

**Release blocker, also reproduced on the previous UI.** In the long conversation, scroll to the top, wait for history, then click Packs and Desk. Both engines stayed on Code. The transcript grew from 25 to 49 children including the pagination button, while the hidden count stayed at 42 instead of 18. Chromium raised a DOM `removeChild` exception. WebKit reported a missing object. The failure occurred without a debug hook and without skills.

A compact reproduction needs only 20 completed turns, each containing a question, a work row and an answer. Use a shell step with a command followed by a read step without a command in every turn except the sixth, which has just a read. On the first prepend the count stays at 36 instead of 12. See `m20wk.log`, `m20.log`, `history-*.log` and `smoke.log`.

The [tool runtime](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/desk-web/mooncode_developer_tools_runtime_js/module.mbt#L200) moves an existing evidence child into a new section. [The view](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/rabbita-desk/main/mooncode_activity_views.mbt#L320) still owns the original child. An instrumented run caught the renderer trying to remove the relocated text from its old parent. Rabbita's browser host clears its pending paint flag after the update returns, so this exception can suppress future paints. With only the tool enhancement module replaced by a no-op in the browser, the same long fixture reached 18 and Packs opened. See `diag.log` and `control.log`.

Keep a single owner for these children. Render grouping in the view or isolate the enhanced subtree. Regression tests need a change of evidence shape during prepend and a subsequent navigation assertion.

### 3. Drafts cross sessions and can be sent to the wrong conversation

**High, also reproduced on the previous UI.** Type in A, select a previously untouched B and inspect the composer before typing. Its scope now identifies B while the value is still A's draft. In WebKit, clicking Send produced a request to B's commands endpoint with A's exact text. No automatic transmission was observed. Chromium also carried the text into B. See `leak-wk.log`, `drafts.log`, `prior-leak.log`.

[Session selection](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/rabbita-desk/main/app_update_mooncode_session_actions.mbt#L620) carries over the previous prompt. [Scope restoration](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/desk-web/code_workbench_runtime_js/module.mbt#L2450) writes a value only when the destination has a stored string. Resolve an untouched scope to an empty draft. A → B → A should restore A's text only in A.

### 4. A late command result can erase newer text or change the selected session

**High.** Three separate cases exercise the [shared success path](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/rabbita-desk/main/app_update_mooncode_session_results.mbt#L1014).

- Delay a success by 1.2 seconds. Send one message in A and start typing a new 24-character message 120 ms later. WebKit showed the new draft, then cleared it from both the input and storage. Only the first message was submitted. See `longrace.log`.
- Send in A, switch to B and type in B before A's receipt arrives. Chromium returned to A. B's draft survived in storage. See `jump.log`.
- In a running turn, type a follow-up and click Stop. Both engines issued only a cancel against the correct running command. A successful receipt removed Stop and erased the unsent follow-up. A simulated 503 retained it. See `success.log`, `wkstop.log` and `live.log`.

Apply receipts to their originating session. Clear only the submitted draft version and preserve edits made in flight. A cancel should leave the next prompt untouched.

### 5. Successful guidance remains ready to send again

**High, new regression.** Type `please-run-my-new-tests` one character at a time during active work, then click Guide current. In both engines the accepted text remained visible and enabled while the saved draft was empty. A second explicit click produced a second identical steer request in Chromium. Setting the entire input in one event cleared correctly, as did normal typing on the prior WebKit UI. See `guide.log`, `guide-cr.log`, `pasteguide.log`, `prevguide.log`.

The [input handler](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/rabbita-desk/main/mooncode_center_views.mbt#L280) dispatches on empty/nonempty changes. The [success guard](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/rabbita-desk/main/app_update_mooncode_session_results.mbt#L653) compares the full submitted text with a model value that may contain only the first character. Maintain a current raw draft revision without requiring a full view render per key. Exercise actual typing as well as single-event fills.

### 6. Trace re-import can erase valid data and verification can overpromise

- **High.** In a disposable store, ingest one valid span under a fresh ID, then post the same ID with `"spans":{"span_id":"second"}`. The [ingest handler](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/internal/moonwiki/moonsuite_trace.mbt#L651) returned success, wrote zero spans, and the following GET returned zero. Reject an invalid collection before replacing stored data. See `import-check.log`.
- **Medium.** With an independent root, span A parented by B, and span B parented by A, verify reported `can_replay=true` with no blockers. Replay returned `ok=false` and one causal-order violation, but its nested verification still said true. Use the same parent-order check in [verification and replay](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/internal/moonwiki/moonsuite_trace.mbt#L486). See `graphcheck-verify.json` and `graphcheck-replay.json`.
- The valid trace passed with 763 spans, 22 roots, no orphans, no duplicate IDs and no order violations. Offset 700 with limit 90 returned sequences 700–762. This exercised structural replay only. The fixture binds no artifacts and provides no output hashes.

### 7. Chinese system labels are incomplete

**Low.** Under `zh-Hans`, the Stop accessible name is Chinese, but both Stop tooltips are English. [Exploration summaries](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/rabbita-desk/main/mooncode_work_graph.mbt#L55) also use English. Keep paths and recorded tool content intact. In the graph case all 11 visible failed evidence disclosures started open. The composer, Stop and Send passed center-point hit tests at 410, 780 and 1250 CSS pixels. See `graph.log` and `explore.png`.

## Interactive performance

The v2 watch run below used a 1320 × 820 viewport, the same 65 characters at 30 ms intervals per condition, and one engine at a time. Session open measures click through active selection and transcript mount, including fixture delivery. Key latency measures keydown timestamp to the next animation-frame callback. This is a responsiveness proxy, with no measurement of final display presentation. Frame gaps are consecutive callback timestamps.

| Engine and state | Session open | Key P95 | Frame gap P95 | Gaps over 50 ms |
| --- | ---: | ---: | ---: | ---: |
| WebKit, 2 turns | 215 ms | 17 ms | 18 ms | 0 / 157 |
| WebKit, 22 turns | 701 ms | 16 ms | 18 ms | 0 / 158 |
| WebKit, growing turn | 815 ms | 46 ms | 56 ms | 20 / 183 |
| Chromium, 2 turns | 174 ms | 16.5 ms | 17.5 ms | 0 / 149 |
| Chromium, 22 turns | 613 ms | 15.9 ms | 17.5 ms | 0 / 152 |
| Chromium, growing turn | 576 ms | 35.1 ms | 33.3 ms | 0 / 233 |

The live test starts snapshot growth after session open. Each changed watch response sends the full conversation, initially about 2 MB, with a 120 ms simulated wait before processing. This is a stress case. All 65 plain-text characters survived. For 24 wheel inputs during growth, neither browser reversed direction. WebKit had 13 of 132 gaps over 50 ms and Chromium had 9 of 121. The previous WebKit build reached 55 ms key P95 and 19 of 194 slow intervals during live typing. The comparison suggests a typing improvement, with noticeable stalls remaining. Individual runs are directional, not a statistically significant speedup.

The v1 compatibility run showed the same pattern, with WebKit at 16 ms idle and 43 ms live, and Chromium at 14.1 ms idle and 30 ms live. WebKit reached 47 ms on a repeat. Raw series summaries are in `v2-*.log`, `prior-v2-wk.log`, `compare-*.log` and `ramp-wk.log`.

Profile [full turn reconstruction](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/rabbita-desk/main/mooncode_canonical_transcript.mbt#L34) and [per-step lookup](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/mooncode/core/typed_work_evidence.mbt#L366) first. The lookup scans raw steps for each evidence item. The document reached 10,129 elements with only 25 transcript children. These are profiling candidates. The timing measurements do not isolate their individual cost.

## Original checks

| Check | Result |
| --- | --- |
| Native release build of `cmd/main` | Passed |
| Native `internal/moonwiki/moonsuite_trace_wbtest.mbt` | 2 / 2 passed |
| Focused Node tests for MoonCode, workbench, workspace frame, performance and bundle split | 70 / 70 passed |
| `moon test --target js main` in `ui/rabbita-desk` | 853 / 856 passed |

In [app_code_mode_session_wbtest.mbt](https://github.com/vectie/moondesk/blob/cdf28e07729e42839e25f9d1ff6240ed77656619/ui/rabbita-desk/main/app_code_mode_session_wbtest.mbt#L54), the first failure gets two artifact entries where the assertion expects one. Confirm the intended contract before changing that assertion. Cases at lines 3516 and 3747 fail because rendering a nonempty prompt calls `document.querySelector` without a DOM. These tests exercise the same render-time getter as finding 1.
