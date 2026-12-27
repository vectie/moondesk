# Working with code and documents in MoonDesk

The [original GitHub comparison](MOONEDIT_MOONLEAF_COMPARISON_e799a655.md) describes MoonDesk at `e799a655`. It records why the work started and the cost of the old paths. The following workflows supersede its implementation notes.

To follow the Book workflows, open the MoonBook and choose **Wiki** in the English interface or **知识库** in Chinese.

## Phase 1 · Edit a file in Code

Open **Files**, enter a path, then edit. Each open file owns its own cursor, folded ranges, scroll position and undo history. Unreadable files and requests still loading keep their status visible. A fresh document starts at the top. An explicit Git, outline or search jump wins over a stored cursor location.

[MoonEdit 4a3fc13](https://github.com/vectie/moonedit/commit/4a3fc1313e069618e5e51835c3c7fb8ec3fbfc2e) applies UTF-16 ranges against one indexed snapshot. In the [library benchmark](../../../moonedit/docs/literal-search.md) on 244,999 UTF-16 units, replacing 50 literal matches took 1.19 ms at the median, down from 256.49 ms. This measures the library operation. [Packaged editor checks](CODE_EDITOR_WORKFLOW.md) cover the user-visible path and input timings separately.

The [CodeMirror browser subset](../../vendor/codemirror/README.md) mounts when the source view loads. It paints the visible lines with a small margin and retains detached documents only for open tabs. The [language adapter](../../ui/desk-web/source_syntax/editor.mbt) selects a portable grammar, indentation and folding. Incremental syntax and bracket diagnostics run beyond the previous 120,000-unit cutoff. The language registry has 168 entries and 310 names including aliases. Focused fixtures cover MoonBit, Markdown fences, Python, TypeScript, JSON and Typst. Unknown extensions fall back to text.

Use **⌘F** to find and replace. **⌘⌥[** toggles a fold on macOS. **⌘Z** reverses a batch or a patch in one step. **⌘S** saves. The view owns interactive undo. The workspace model supplies the disk baseline, dirty state, review and selection requests. Structured JSON and Markdown tools continue to operate on the same draft. Incoming text edits are applied over a changed range so the editor keeps its history.

## Phase 2 · Review changes where you write

In **Changes**, choose a changed line to open the corresponding source. **Review changes** steps through hunks and reverts one at a time. **Preview patch** on a supported single-file agent proposal opens a draft preview at the first changed line. Applying a patch changes the draft. Saving is explicit.

If another writer changed the file, inspect the disk version, choose between overlapping edits and merge into your draft before saving. A further disk change requires another review. [Review checks](CODE_REVIEW_WORKFLOW.md) cover real filesystem conflicts, Git jumps and both replayed and live agent proposals.

## Phase 3 · Update a workbook in Book

Open a saved workbook and choose a sheet and cell. Edit the value as text, a number or a formula. The formula bar keeps the current draft. Save and reopen to see the recalculated value. Text identifiers retain leading zeros. The worksheet relationship determines the target even when the package's part names and display names differ.

MoonLeaf recalculates supported dependencies before saving. A stale cached answer supplied by a client cannot replace the calculated result. If a required formula is unsupported, the original file stays intact and the unsaved edit remains available. The [calculation engine](../../../moonleaf/docs/CELL_VALUE_EDIT.md) follows cross-sheet dependencies, shared formulas, names and table columns. Lookups, conditional aggregation, error handling and date calculations can be combined. External workbooks, spills and editing the structure of a PivotTable remain outside this workflow.

## Phase 4 · Produce an editable chart or report

Open a saved CSV, TSV, JSON table or XLSX in **Book**. Choose **Create chart**, check the category, numeric series and first five rows, then choose a column, bar or line chart. Choose Excel for a workbook with editable source data, totals, validation and optional PivotTable and slicer. Choose PowerPoint for a native chart with an embedded workbook. The sheet preview reads saved cell values. The slide preview uses the saved chart series. Interoperability of slicers varies by viewer.

For a DOCX, choose **Review & fill**. Available actions depend on the file. Fill template values, add or remove rows and create a copy. Review tracked insertions and deletions, accept or reject individual changes or all supported changes, and add, reply to, resolve or reopen comments. Only supported edits are offered on the selected range. Each operation writes a separate result. Open the result to continue from it.

Results appear next to the source by default. A subsequent review of `budget-review.docx` suggests `budget-review-2.docx`. The source revision is checked on generation and an existing destination is never overwritten. **Open** continues in the result with a return path. The download button makes a local copy.

Editing a source value refreshes affected worksheet-backed PivotTables before recalculating formulas that read their output. Existing layouts can have row and column fields, multiple measures, filters and subtotals. Keep notes outside the results grid. Cell formatting stays at its original address. External sources, calculated fields, grouped dates and chains of PivotTables can require a refresh in Excel.

See the [chart](https://github.com/vectie/moonleaf/blob/c79907c9fbc4f5eb2bbd0fbe4298b69ee1cb14c6/docs/CHART_WORKBOOKS.md) and [Word](https://github.com/vectie/moonleaf/blob/c79907c9fbc4f5eb2bbd0fbe4298b69ee1cb14c6/docs/WORD_REPORTS.md) format contracts at [MoonLeaf c79907c](https://github.com/vectie/moonleaf/commit/c79907c9fbc4f5eb2bbd0fbe4298b69ee1cb14c6).

## Phase 5 · Assemble pages

Export supported DOCX and PPTX content to PDF. For an existing PDF choose **Organize pages**. Enter page numbers in output order, for example `3,1-2`. To append more PDFs enter their paths relative to the current book, one per line. The output can repeat or reorder pages without changing the inputs.

The [page renderer](../../../moonleaf/docs/PDF_OUTPUT.md) embeds fonts. It draws supported line, bar, column, pie and doughnut charts as vectors with selectable text. Mixed plots, 3D charts and incomplete series still produce an explicit error to avoid exporting a misleading slide. The original PowerPoint stays editable. **Print slides** uses the slide preview. The workspace uses its local PDF decoder because the comparison found a font-state regression in the newer registry version.

## Build and verification

Build with sibling MoonEdit, MoonLeaf, MoonLib and the workspace PDF decoder. The desktop app uses the native sidecar for Office output. The JS workspace compiles the editor as a lazy module. Run `moon run scripts/build-web.mbtx` before building the UI. The new nested JS workspace places generated modules under `vectie/moondesk-web`. Verify the generated bindings with `moon run scripts/build-web.mbtx -- --check`.

The [driver](../../scripts/verify-code-editor.mbtx) uses disposable MoonBooks and a separate loopback service. In native mode it starts the packaged runtime with a temporary manifest and the installed assets. The user's live book is not a test fixture. Use the [driver instructions](CODE_EDITOR_WORKFLOW.md) for the browser, native, input method, review and Office checks.

### Qualification results at the original rollout

For the latest live sessions, installed timing and Office checks, see [live review and Office](MOONDESK_LIVE_REVIEW_AND_OFFICE.md).

| Area | Evidence |
| --- | --- |
| MoonEdit | 733 JS, 730 native, 727 Wasm and 727 Wasm GC tests passed. |
| MoonDesk | 894 UI, 18 web runtime, 234 Node and 542 native core and workspace tests passed. The web binding check linked 221 modules. |
| MoonLeaf | 525 native and 506 JS tests passed before the Pivot correction. The final focused spreadsheet and chart suites passed 116 tests on each target. |
| Installed editor | [Four visible native runs](CODE_EDITOR_WORKFLOW.md#installed-editor-results) captured p95 key delivery of 12–14 ms and p95 input to the next animation callback of 14–17 ms. The initial editor mounted 28 of 5,000 lines. Headless WebKit varied more widely. |
| Review | The native app reverted one hunk, reconciled a conflicting on-disk edit, undid and redid the merge, saved exact bytes and selected line 19 from Git. Chromium and WebKit also verified a replayed agent proposal. |
| Composition | Chromium’s IME protocol and WebKit composition events covered Chinese, emoji, CRLF and undo. These checks do not open the macOS candidate picker. Back and Forward restored both cursor and viewport on distant lines. |
| Installed Book | Native and browser WebKit both verified a saved formula changing 29 to 6. Changing Data!C2 from 8 to 12 changed the dependent total to 15, the chart point to 12 and Pivot!C4 to 12. Both runs created an editable presentation and completed a Word review with repeated rows, a comment reply and resolution. |
| Independent readers | LibreOffice reopened the native output. Calc printed the two worksheets on two landscape pages with a slicer compatibility notice. Impress rendered the two series. Writer showed both filled rows. Poppler read the assembled three-page PDF in the requested order of table, cover, table and confirmed embedded fonts with Unicode maps. Microsoft Excel’s interactive slicer was not tested. |
