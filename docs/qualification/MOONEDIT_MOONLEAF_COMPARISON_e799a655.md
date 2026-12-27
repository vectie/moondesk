# How much should MoonDesk upgrade MoonEdit and MoonLeaf?

This is the historical baseline at `e799a655`. See [implemented workflows and verification](MOONEDIT_MOONLEAF_WORKFLOWS.md) for the current behavior.

**Fix saved values and bulk edits first.** A user can change a spreadsheet formula and reopen the previous answer. A user replacing 50 occurrences can pay for a whole-document copy per occurrence twice. Both problems have local solutions. An engine migration would leave the first bug in MoonDesk's save path.

For a coding-first product, invest next in visible-line rendering, incremental syntax and a single undo history. For office work, add one capability at a time to an existing task, starting with a spreadsheet or report that actually needs the richer output. Keep MoonLeaf's existing review and preservation behavior.

## Scope and evidence

Compared the GitHub default branches below against the local MoonDesk workspace at `e799a655`. The Office repository directs current development to MoonHub. This review is scoped to the requested GitHub snapshot. Descriptions of available capabilities come from source and upstream documentation. Measured results below are focused local experiments.

| Project | Snapshot | Responsibility in this comparison |
| --- | --- | --- |
| [bobzhang/codemirror.mbt](https://github.com/bobzhang/codemirror.mbt/blob/2d64435ce3288aaf6755944da981aee08369ea10/README.md) | `2d64435c` · editor 0.4.0 · portable 0.3.3 | CodeMirror 5 browser port, headless document engine and a separately usable syntax library |
| [moonbitlang/office.mbt](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/README.md) | `5e134d7b` · nine modules | Distinct document engines, layout, integration library and CLI |
| [MoonEdit](../../../moonedit/docs/PRODUCT_CONTRACT.md) | `050a5371` · 0.1.12 | Document edits, revision and selection contracts, merge, language and workspace operations |
| [MoonLeaf](../../../moonleaf/docs/PRESERVATION_MATRIX.md) | `f7a3d412` · 0.1.54 | Local inspection, review, scoped edits, export and package preservation |

[MoonDesk's UI workspace](../../ui/rabbita-desk/moon.work) selects the sibling checkouts. At the baseline its [manifest](../../ui/rabbita-desk/moon.mod) declared MoonEdit 0.1.0. Verify the resolved API when building outside that workspace. The [main UI package](../../ui/rabbita-desk/main/moon.pkg) directly imports MoonEdit's core. A feature in the broader MoonEdit SDK does not imply a working control in MoonDesk.

## Decisions and cost

Estimates assume one engineer familiar with MoonBit, Rabbita and macOS WebKit. They include integration, tests and packaged smoke checks for each scoped feature. They exclude a full editor port, Excel or Word compatibility, and unrelated chat performance work. These are estimates of remaining engineering effort.

| Order | Work | Additional engineer-days | User-visible completion test |
| --- | --- | ---: | --- |
| 1 | Correct formula saves and supported dependent caches | 2–4 | Change an input or formula, save, close, reopen and compare the displayed value with the stored formula. Preserve unrelated styles and parts. |
| 2 | Finish and integrate the MoonEdit batch prototype | 1–2 | Replace 50 matches, undo once, redo, save and reopen. Check emoji, CRLF and multiple insertions at the same position. |
| 3 | Pilot portable syntax with a small set of languages | 3–5 | Edit a Markdown fence, MoonBit block or TS string. Recolor affected lines, including beyond the current size limit. Leave unrelated content and the cursor stable. |
| 4 | Render a window of lines and unify editing history for Code | 5–10 | Scroll, compose Chinese text, accept an agent edit, undo and switch files on a 250k-character source. Preserve selections, dirty state and scroll without remounting. |
| 5 | Optional Office output and review features | 15–30 | Generate a chart workbook and a repeated-section report, then review scoped tracked insertions and deletions on a copy. Reopen in an independent reader. |

**Budget** — 3–6 days for the two immediate fixes. Including the first coding experience upgrade brings the cumulative estimate to **11–21 days**. The optional Office work adds **3–6 weeks** at five days per week. Re-estimate after proving WebKit input handling and testing representative customer documents. Full layout fidelity, arbitrary formulas, advanced pivot editing and full editor plug-in parity would be separate projects.

## MoonEdit and CodeMirror

| User task | What we have | What GitHub adds | Recommended owner |
| --- | --- | --- | --- |
| Apply a coding agent's patch and undo it | MoonEdit validates expected revisions, UTF-16 ranges and atomic edits. It supports unified diffs, LSP edits and three-way merge. | [CodeMirror](https://github.com/bobzhang/codemirror.mbt/blob/2d64435ce3288aaf6755944da981aee08369ea10/README.md) has line-tree storage, grouped history, marks, multiple selections and linked documents. | Keep MoonEdit at the workspace and patch boundary. Give one view authority over interactive undo. |
| Edit and scroll a large file | The [view](../../ui/rabbita-desk/main/mooncode_editor_setup_views.mbt#L210) layers line numbers and highlights over a textarea. [Line numbers](../../ui/rabbita-desk/main/source_pane.mbt#L281) cover the entire file. [The runtime](../../ui/desk-web/source_editor_runtime_js/module.mbt#L3426) pauses highlighting and local diagnostics over 120,000 UTF-16 units. | Viewport rendering, wrapping, bidirectional text, gutters, widgets, measurement and input handling. | Pilot a mounted Code view. Compare the actual keyboard and paint path before committing to a renderer. |
| Understand unfamiliar code | The source pane labels ten languages plus plain text. MoonDesk already has semantic tools for MoonBit and TypeScript. | [Portable syntax](https://github.com/bobzhang/codemirror.mbt/blob/2d64435ce3288aaf6755944da981aee08369ea10/portable/README.md) supplies stateful line tokenization, nested modes, fold ranges and indent rules. | Keep semantic tools. Cache per-line state, invalidate at the edit and stop when text and tokenizer state agree with the previous version. |
| Find, change and review | [Source search](../../ui/rabbita-desk/main/source_literal_search.mbt#L34) creates a document from the draft. Its host history keeps up to 100 snapshots. MoonEdit also provides structured JSON and Markdown editing. | Browser add-ons cover search, hints, fold and merge UI. | Preserve structured operations. Use code-local controls for fold, next change and conflict resolution. Avoid a second independent undo stack. |

**Integration trap.** The small [embed adapter](https://github.com/bobzhang/codemirror.mbt/blob/2d64435ce3288aaf6755944da981aee08369ea10/editor/embed/embed.mbt#L43-L70) only includes Rocq and Jasmin modes. Its whole-value setter clears history and resets scroll. Its change callback gives the earliest changed offset. A two-way binding that writes the whole draft after each event would lose editing position. Exchange grouped edits with a revision and map CRLF, UTF-16 and composition explicitly. Keep the view alive through unrelated chat updates. The [native GPUI project](https://github.com/bobzhang/codemirror.mbt/blob/2d64435ce3288aaf6755944da981aee08369ea10/native/README.md) describes itself as a spike. It would introduce another windowing stack.

**Startup tradeoff.** The built [portable registry](https://github.com/bobzhang/codemirror.mbt/blob/2d64435ce3288aaf6755944da981aee08369ea10/portable/syntax/README.md) returned 168 language entries under 310 names. Aliases and the separate CM5 modes should not be added together. A minified, gzipped standalone tokenizer probe weighed about 69 KiB for MoonBit, Markdown, JavaScript, Python and shell modules, including aliases for TypeScript, JSON and GFM. The full probe weighed about 605 KiB. These are isolated probes, not incremental app bundle sizes. Load less common modes when needed and preserve the current language coverage during rollout.

### Measured editor cost

The current [batch application](../../../moonedit/src/core/editor.mbt#L510) converts the document into characters and constructs a replacement string **for each edit**. [Replace All](../../../moonedit/src/core/literal_search.mbt#L145) also copies the document per match to check whether the replacement already equals the source. The scratch patch builds the new text once from sorted validated ranges. It checks equality directly for exact search and shares one character buffer for case-insensitive comparisons. The line index is still rebuilt. A single keystroke in a very long document warrants a separate benchmark.

**End-to-end library call** — 50 occurrences of `let x` changed to `let y`, including search and the undo transaction. Each row uses the same public MoonEdit method.

| Runtime | Lines | Current | One-pass application | Both changes |
| --- | ---: | ---: | ---: | ---: |
| Node release JS | 1,000 | 62.37 ms | 9.32 ms | 1.01 ms |
| Node release JS | 5,000 | 292.23 ms | 40.57 ms | 7.12 ms |
| Browser WebKit | 1,000 | 37–39 ms | Unmeasured | 1 ms |
| Browser WebKit | 5,000 | 166–175 ms | Unmeasured | 3–4 ms |

**Prepared edits** — a separate release JS test with the range lists and CodeMirror selections already prepared. MoonEdit applies an edit list. CodeMirror uses a headless editor operation wrapping replacement of the selections. The two APIs maintain different selection and history models. The extra read column measures materializing CodeMirror's full value after the operation.

| Lines | Edits | MoonEdit | MoonEdit prototype | CodeMirror | Extra CodeMirror read |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 50 | 58.71 ms | 0.46 ms | 0.76 ms | 0.07 ms |
| 5,000 | 1 | 5.14 ms | 3.97 ms | 0.07 ms | 0.17 ms |
| 5,000 | 50 | 229.42 ms | 3.65 ms | 0.67 ms | 0.26 ms |

The large remaining single-edit gap is why a line-oriented or incremental model deserves a trial. Group the CodeMirror changes in an editor operation. A preliminary bare-document attempt did not undo all 50 selections in one step.

**Method.** Release JS, Moon 0.1.20261126, Node 24.21.0 and headless Playwright WebKit. Each synthetic line is 48 ASCII characters, joined with LF. The larger file contains 244,999 UTF-16 units. Each case used two warmups and the median of five runs. The WebKit ranges span two runs in baseline, prototype, prototype, baseline order with millisecond timer resolution. Creation and verification were outside the timed region. Every iteration checked text and one undo to the original. The browser ran the compiled logic without a rendered editor. This measures neither native keyboard queuing nor the MoonCode conversation composer.

## MoonLeaf and Office

| Workflow | What to preserve in MoonLeaf | Additional capability in the GitHub snapshot | Decision |
| --- | --- | --- | --- |
| Change a spreadsheet | [Typed cells and formula edits](../../../moonleaf/xlsx/formula_edit.mbt#L79), [same-sheet arithmetic](../../../moonleaf/xlsx/recalculate.mbt#L157), workbook compare, review, rebase and merge of selected changes | [mbtexcel](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/mbtexcel/README.mbt.md) documents charts, images, validation, conditional formatting, pivots, slicers, streaming and a much broader function library. Its advertised function count was not exhaustively verified. | Fix the host first. Add richer generation on a new workbook or an explicitly previewed copy. MoonLeaf's table pivot reshapes data, which is different from creating an interactive Excel PivotTable. |
| Review a report | [DOCX edits](../../../moonleaf/docx/edit_ops.mbt) include paragraph and run operations, formatting, insertion, deletion and comments. | [DOCX transactions](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/office-lib/docx/README.mbt.md) cover comment threads and resolution. [Revision handling](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/office-lib/docx/revision_resolve.mbt) supports accepting or rejecting scoped insertions and deletions. [Templates](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/office-lib/template/document.mbt) support repeated sections. | Prioritize filling an existing report and reviewing its changed passages in place. Show unsupported revisions explicitly. |
| Produce slides | [Multi-slide creation](../../../moonleaf/docs/PPTX_CREATION.md), [slide edits](../../../moonleaf/pptx/edit_ops.mbt), notes, clone, reorder, delete and replace text | [The PPTX SDK](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/pptx/README.mbt.md) offers charts, themes and masters. The [integrated CLI](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/README.md) has narrower fresh one-slide creation. | Keep MoonLeaf for existing deck edits. Pilot the SDK for a chart-heavy deck only when a task needs it. |
| Review and export pages | Local PDF viewing, extraction, previews and preservation checks | [Page layout](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/pagelayout/README.mbt.md) supplies paginated SVG/PDF rendering for supported DOCX and static PPTX. [PDF commands](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/office-cli-skill/references/office-pdf.md) can extract, reorder or merge pages. | Evaluate against real documents containing mixed Chinese and English fonts, tables and page breaks. Keep the current decoder until the regression is reconciled. |

**Place the integration at the right boundary.** The [DOCX](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/office-lib/docx/moon.pkg) and [XLSX](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/office-lib/xlsx/moon.pkg) integration packages target native and Wasm. The [template parser](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/office-lib/template/moon.pkg) also supports JS, and the low-level spreadsheet demos ran on JS. Use the existing native document service for advanced transactions. Return a preview and an explicit result file next to the task. Avoid loading every engine during startup or adding a new destination to the sidebar.

### Reproduced spreadsheet bug

1. Open MoonDesk's existing `valid_xlsx_bytes()` fixture. Sheet1 A1 contains `1+1` and the cached result `2`.
2. The [formula event](../../ui/rabbita-desk/main/office_editor.mbt#L312) changes the formula field. The [save payload](../../ui/rabbita-desk/main/office_editor_action.mbt#L163) sends both the previous text and the formula. The [handler](../../internal/moonwiki/workspace_office_handlers.mbt#L249) calls [the cell editor](../../internal/moonwiki/office_documents.mbt#L870), whose [XML writer](../../internal/moonwiki/office_documents.mbt#L356) writes the formula and cached value separately.
3. The native test submitted `SUM(1,2,3)` with the old value, saved bytes and reopened them through MoonDesk. The formula changed but the result was **2**. Routing the same fixture through MoonLeaf's `set_cell_formula` and reopening returned **6**. This proves the failure and the alternative on this fixture at the document boundary. The alternative has not been wired into the app.

**Production fix.** Resolve worksheet identity from workbook relationships. Map A1 references to one-based coordinates. Submit the intended typed edit, use the calculated result for display, and validate the reopened output before accepting the save. Preserve leading zeroes in text identifiers. Keep unsupported workbooks intact and surface a clear choice when recalculation cannot complete. Preserve the existing baseline check for concurrent changes.

The current [MoonLeaf product contract](../../../moonleaf/docs/PRODUCT_CONTRACT.md) understates implementation. The evaluator already covers bounded same-sheet arithmetic, percentages, SUM, MIN, MAX, COUNT, AVERAGE, ROUND and POWER. Unsupported functions, cross-sheet references and shared formulas need explicit handling. Removing the false promise of a fresh result matters more than the function count.

### What survived exchanging real packages

| Experiment | Result | Boundary of the evidence |
| --- | --- | --- |
| Generate a combo chart in Office, update Metrics B2 with MoonLeaf, save, reopen with Office | Office read back 84. The chart XML stayed unchanged. | Does not establish that the chart cache refreshed or that Excel rendered it correctly. |
| Generate a pivot and slicer in Office, inspect and resave with MoonLeaf | Office reopened the workbook and found a sheet. | No structural pivot edit or visual fidelity check. |
| Recalculate [the Office invoice](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/mbtexcel/demos/demo_invoice.mbt#L88-L98) | MoonLeaf found six formulas and rejected string-valued numeric inputs. Explicitly typing the six quantity and price inputs as numbers produced F15 = 263.655. | Use a schema or user intent for numeric conversion. Avoid automatic conversion of arbitrary text. |
| Run MoonLeaf PDF tests against both decoders | Local patched 0.3.6 passed 13/13. Office's 0.4.15 passed 12/13. | [The q/Q font test](../../../moonleaf/pdf_text/extract_test.mbt#L49) lost the expected euro character after a nested font change. The [upstream collector](https://github.com/moonbitlang/office.mbt/blob/5e134d7be88912535506af12820980d43da192a2/pdflite/markdown/pdf_markdown_collect.mbt#L147-L148) saves the transform only. [The local collector](../../../pdflite/markdown/pdf_markdown_collect.mbt#L151) also restores decoding and text state. The local checkout includes changes, so version numbers alone do not identify the working code. |

### Checks run

| Focus | Result |
| --- | --- |
| MoonEdit core with prototype and three additional tests | 173/173 on each of JS, Wasm GC and native. Generated core interface unchanged. |
| CodeMirror model, selection, headless editor and selected syntax packages | 323/323 on JS |
| MoonLeaf DOCX, XLSX and PPTX | 183/183 on JS |
| Office library DOCX, XLSX and template packages | 235/235 on Wasm |
| Selected mbtexcel chart, pivot and calculation tests | 5/5 on JS |

The baseline experiments used temporary copies and selected suites. The prototype was superseded by the [indexed MoonEdit implementation](https://github.com/vectie/moonedit/commit/4a3fc1313e069618e5e51835c3c7fb8ec3fbfc2e). The [workflow report](MOONEDIT_MOONLEAF_WORKFLOWS.md) records the subsequent packaged-app checks. Full Microsoft Office fidelity and exhaustive language and formula coverage remain outside the comparison.
