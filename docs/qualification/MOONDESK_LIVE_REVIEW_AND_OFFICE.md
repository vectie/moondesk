# Installed MoonDesk checks · 27 December 2026

## What ran

MoonDesk used the release sidecar, bundled UI and the installed Lepusa runtime on macOS. Packaging reused the existing application shell and signed the updated app locally. The Office implementation comes from [MoonLeaf c79907c](https://github.com/vectie/moonleaf/commit/c79907c9fbc4f5eb2bbd0fbe4298b69ee1cb14c6). Rebuild with the sibling workspace, including the local PDF decoder.

The live runs used the normal coding MoonBook and its configured MoonGate model through MoonClaw. Each task started through the installed service. A second instance of the installed native runtime used a temporary manifest with an observer and the same service. The driver entered follow-ups in the composer and operated the visible controls using macOS accessibility and keyboard events. Work was confined to a new `dispatch-check` module. Source files and conversations remain in the book. No workspace transcript, prompt history or private service configuration is part of this report.

| Task | Failure and review | Follow-up |
| --- | --- | --- |
| LANTERN-27 | 13 crates at 6 per van returned 2. The proposed integer ceiling calculation returned 3 and avoided overflowing at the maximum integer. A concurrent change raised the rate from 5 to 7. | Read both skills, wrote a maximum-integer regression, passed 3 tests on native and Wasm GC, then recalled the task and verified 5 tests after the next task. |
| HARBOR-52 | Adding the rate returned 10 instead of 21. The agent proposed multiplication. The merge retained the separately edited 14-day quote period. | Added coverage for zero capacity and validity, recalled the task and passed 5 Wasm GC tests. |
| BEACON-39 | Two dispatches needed 6 vans, not 5. A second writer changed the same calculation and the lead time. The reviewed result used multiplication and retained the 6-hour lead time. | The model read both skills, added a test in the book and ran all 7 tests on both native and Wasm GC. |

For each task, the model read source and reproduced the failure through tools. It then returned a completed single-file diff without writing the fix. The driver checked the preview and selection, applied to the draft, undid and redid the patch, and checked the disk bytes. A real concurrent write triggered a save conflict. Choosing the proposed line and merging kept the independent edit. Undo and redo worked across the merge. Only explicit Save committed the merged bytes.

The file-specific formatter requires a Git snapshot. The scratch module has no HEAD. The module-wide formatter and both test targets passed independently. A successful call to a test tool can contain a failing process exit code. MoonDesk counts successful checks using the receipt state and exit code together and excludes completed edits from the outstanding diff count.

## Office interoperability

See the [driver commands](CODE_EDITOR_WORKFLOW.md#run-book-output-checks). Native WebKit and browser WebKit completed the generated workbook, imported filtered PivotTable, chart deck, Word review and PDF page workflows. The cross-sheet lookup returned 12 after the chart input edit. For the imported sheet, Raw!E2 changed from 12 to 24 and Stats!G13, I15 and I23 displayed 44, 59 and 82. Poppler extracted the title, series, categories and four values from the chart PDF with embedded fonts and Unicode maps. The assembled PDF read region table, cover, region table.

LibreOffice Calc independently matched 323 populated summary cells across six edits of three workbooks, plus five reference formula results. An independent PowerPoint writer supplied a six-slide deck for the native library check. The app check created its own editable chart deck and exported and reopened its PDF.

The [formula contract](../../../moonleaf/docs/CELL_VALUE_EDIT.md), [PivotTable layouts](../../../moonleaf/docs/CHART_WORKBOOKS.md) and [chart export contract](../../../moonleaf/docs/PDF_OUTPUT.md) list the supported cases. External workbooks, array spills, external and OLAP pivots, grouped date fields, calculated fields and chained pivots need other processing. The PDF exporter reports unsupported objects, including mixed or 3D chart types, instead of dropping content.

## Performance method

The [editor driver](../../scripts/verify-code-editor.mbtx) records key event timestamp to capture, then input to the next animation callback. These measure delivery and scheduling. They do not measure display scanout. Use both sizes. The 5,000-line file exceeds the outline threshold and missed the original 2,000-line regression.

The [large replay](MOONCODE_FRAME_DELIVERY_940ec228.md) used 22 recorded turns, inert tool and skill evidence, and four 44-update phases on the installed runtime with a separate scratch service. The driver checked the final activity label, cancellation, visibility and bottom scroll position. A second timer continued ticking through long frame gaps. Discard runs covered by another window. Command completion, observed titles and animation intervals are separate measures.

Use macOS `top -l 1 -stats pid,command,mem,cmprs` and `vmmap -summary PID`. Identify each PID by the time and path of the launch. For WebKit include the content, networking and GPU processes. Compare the same group before streaming, during it and after completion. Compressed pages are already counted in the footprint. The raw virtual address reservation and RSS each give misleading totals. Record long-running launch agents and the Vite build as separate groups.

## Results

The final local entry was `_rabbita_main-entry-D_5EhkL6.js`. Tests passed for the UI (896), web runtimes (22), native workspace and core (543) and focused Node suites (283). The generated binding check linked 221 modules. MoonLeaf passed 136 spreadsheet and chart tests on each of JS and native and 10 optimized native export tests. Some unrelated integration tests in the workspace suite require optional fixtures and logged that those paths were skipped.

| Native path | p95 event to capture | p95 input to animation callback |
| --- | ---: | ---: |
| Original 2,000-line editor, 33 printable keys | 2,013 ms | 130 ms |
| Final 2,000-line editor, 33 printable keys | 15 ms | 13 ms |
| Final 5,000-line editor, 33 printable keys | 18 ms | 15 ms |
| Final live follow-up, 209-character prompt | 14 ms | 8 ms |
| During the answer, 49 characters typed and removed | 20 ms | 16 ms |

On the final browser WebKit runs the 2,000 and 5,000-line files measured 16 and 15 ms p95 from input to callback. Maximum frame intervals across all editor operations were 55 and 51 ms. The native equivalents reached 88 and 43 ms across all operations. Chromium and WebKit also passed composition, navigation and review. Native review checked hunk selection, conflict resolution, undo, redo, saved bytes and a Git jump to line 19.

The final live turn used the skill, read the merged source, reported six vans and six hours, and passed seven tests. It captured 1,027 animation intervals with a median of 17 ms, p95 of 18 ms and maximum of 49 ms. Key delivery includes navigation keys. The earlier live turn during Vite compilation completed on the service but the observer stopped responding. Its incomplete trace is excluded.

### Large replay

The visible frame fallback now commits pending work after 40 ms when WebKit delays an animation callback. The background fallback remains at 120 ms. No timer runs for a hidden idle window. The fallback can advance the DOM but cannot present a frame. The table shows three consecutive **complete**, fully visible runs with the same DOM observer on the same package. Each reached the final step, returned to zero bottom offset in all four phases and showed cancellation. Runs interrupted by other windows are excluded.

| Run | Title changes in DOM | Distinct titles sampled by animation callbacks | Intervals above 50 ms | Worst interval | Group footprint during replay → after completion |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 176 | 106 | 111 of 216 | 455 ms | 652 → 322 MiB |
| 2 | 176 | 110 | 113 of 309 | 364 ms | 662 → 310 MiB |
| 3 | 176 | 176 | 0 of 1,081 | 39 ms | 659 → 347 MiB |

The 455 ms gap included 69 callbacks from a 6 ms timer with a maximum observed silence of 10 ms. In an earlier three-second sample, WebContent spent 1,926 of 2,188 main-thread samples waiting in the Mach event loop. A minimal scrolling page with the same update pacing in the installed runtime reached 26 ms maximum in one run. That control omitted the worker, protocol, tool cards and full layout. These observations establish variability and continued JavaScript progress. They do not establish the cause of the presentation delay. Avoid claiming that all WebKit stalls are fixed.

### Memory and packaging

The foreground group includes Lepusa, its sidecar and three WebKit helpers. Footprints were sampled every two seconds with `top`. One earlier run before prompt worker disposal measured 719 → 378 MiB. In the normal installed instance, a separate idle sample measured approximately 280 MiB. On terminal replies, failure or navigation the worker and its raw history are released immediately after conversion. A quiet active watch keeps the 30-second timeout.

Three independent launch agents accounted for a further 5,239 MiB. The normal coding MoonClaw measured 900 MiB, MoonTown 1,384 MiB and a separate MoonClaw serving the saved workspace 2,955 MiB. Most of those pages were compressed or swapped. Four reads of a 32-turn, 1.67 MB conversation left the live daemon at 900 MiB. This does not exclude growth over days. These services predated the test and were not restarted. The source of the user's specific 6 GB observation cannot be identified retrospectively without the process name, PID and time.

The default concurrent Terser build reached at least 8,538 MiB in `top` during chunk rendering. One worker peaked at 6,407,004,600 bytes (5.97 GiB) according to `/usr/bin/time -l`, with a maximum resident set of 3,316,695,040 bytes. Wall times were 2m 53s and 5m 37s respectively under variable host load. A recursive comparison found identical outputs from both builds and the installed assets. The locally signed application passed deep strict verification.
