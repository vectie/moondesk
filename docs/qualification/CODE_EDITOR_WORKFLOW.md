# Keyboard and viewport checks for the packaged editor

Run [verify-code-editor.mbtx](../../scripts/verify-code-editor.mbtx) on a Mac. Each run starts its own packaged sidecar on a free loopback port with a disposable MoonBook. The book contains a 5,000-line, 245,278-character MoonBit file, plus Markdown with Chinese text, an emoji and CRLF line endings. No model or MoonClaw daemon is needed.

## Run

The script runs on the JS target. Install the drivers for the mode you need in a scratch folder outside the repository. Use the same Node version for installing and running the drivers.

```sh
drivers="$(mktemp -d)"
export NODE_PATH="$drivers/node_modules"

# Browser
npm install --prefix "$drivers" --no-audit --no-fund playwright@1.62.1
"$drivers/node_modules/.bin/playwright" install webkit chromium
moon run scripts/verify-code-editor.mbtx --target js -- webkit

# Native
npm install --prefix "$drivers" --no-audit --no-fund koffi@3.5.1 ws@8
moon run scripts/verify-code-editor.mbtx --target js -- native
moon run scripts/verify-code-editor.mbtx --target js -- native --medium
```

The default app is `/Applications/MoonDesk.app`. To test a staged bundle set `MOONDESK_APP` to its absolute path. To isolate a UI change, `MOONDESK_UI` can point at a built UI. Unset it to verify the installed assets. With `MOONDESK_SHOTS` pointing at a directory, the browser run also saves screenshots.

- `webkit` runs Playwright's WebKit on the packaged server. It uses visible controls, mouse events and keyboard input.
- Repeat with `--medium` to type in a 2,000-line file below the outline cutoff. The 5,000-line run alone skips that work. Compare input handling, key delivery and the next animation callback separately.
- `native` starts the installed Lepusa runtime with a temporary copy of the manifest. The copy points at the disposable book, disables the duplicate service launch and adds a read-only observer. The bundle stays unchanged. Keep the window visible and the Mac unlocked. The driver uses macOS accessibility actions and targets key events at the scratch child process. It requires the host's existing Accessibility permission.
- For an older release without CodeMirror, append `--baseline` to open the large file, select and replace its final character, and append 32 characters. This diagnostic does not pass the full release test.

## Composition, focus, undo and navigation

With the browser drivers installed, append `--composition` to the Chromium or WebKit command. Chromium uses its IME protocol. WebKit simulates composition on the editor's input. Neither exercises the system candidate window. The test composes Chinese text after an emoji, undoes and redoes once, checks that Find dismisses selection actions and Escape restores editor focus, saves from Replace, compares the CRLF file on disk and verifies that Undo cannot resurrect discarded edits.

The same check jumps to lines 2,500 and 4,000 in the long file. Back and Forward must restore both the exact UTF-16 caret position and the previous viewport.

```sh
moon run scripts/verify-code-editor.mbtx --target js -- chromium --composition
moon run scripts/verify-code-editor.mbtx --target js -- webkit --composition
```

## Run Book output checks

With the same drivers and environment, use a new output directory for each build. Set `MOONDESK_SHOTS` to retain the disposable fixtures, generated files and browser screenshots after the test exits. Omit it to keep no copies.

```sh
out="$(mktemp -d)"
MOONDESK_SHOTS="$out/browser" moon run scripts/verify-code-editor.mbtx --target js -- webkit --office
MOONDESK_SHOTS="$out/native" moon run scripts/verify-code-editor.mbtx --target js -- native --office
MOONDESK_SHOTS="$out/pivot" moon run scripts/verify-code-editor.mbtx --target js -- native --pivot
```

The script opens each file in Book using a fresh scratch workspace. Each step operates the visible controls and reads back saved packages with the MoonBit core ZIP reader. Inspect `office-slides-open.png` as well as the embedded workbook. The editable chart in PowerPoint has separate rendering and storage checks.

| Workflow | Acceptance |
| --- | --- |
| CSV → Excel | Keep source bytes unchanged. Generate a chart with a PivotTable and slicer, change the B4 total from 29 to `SUM(1,2,3)`, and save. Verify the chart, PivotTable and slicer parts remain intact. Open the saved bytes in a new process and verify both 6 and the formula. Change Data!C2 from 8 to 12, verify Data!C4 becomes 15 and inspect the chart. Switch to Pivot and verify C4 also displays 12. |
| Linked worksheets | Back on Data, replace B4 with an IFERROR-wrapped INDEX and MATCH lookup on Pivot. Verify the saved formula and result of 12. |
| Imported PivotTable | Run from the MoonDesk root with sibling MoonLeaf. The driver copies `xlsx/fixtures/hardware.xlsx`, changes Raw!E2 to `F2*4` and verifies the filtered Stats totals at G13, I15 and I23. |
| CSV → PowerPoint → PDF | Open the deck, verify all four chart points render, inspect the series references and embedded worksheet cells, and confirm source bytes are unchanged. Export to PDF and reopen the single page. |
| Word template → review | Fill the company and two records, then accept just the inserted budget text. Check the deletion and comment remain and the prior documents retain their bytes. Reply to the comment, resolve it and reopen the thread. |
| Word → PDF → assemble pages | Export two pages with a page break and mixed Chinese and English text. Select page 2 and append the original document using keyboard navigation. Reopen to verify three pages and check the original PDF is unchanged. |

For an independent PDF readback, `pdftotext -layout "$out/native/brief-pages.pdf" -` should show the region table, the cover, then the region table again. `pdffonts "$out/native/brief-pages.pdf"` reports font embedding and Unicode maps.

To check a second Office reader, open the generated copies with LibreOffice. Keep the two chart PDFs in separate directories because they share a filename.

```sh
mkdir -p "$out/slide" "$out/sheet"
soffice -env:UserInstallation="file://$out/profile" --headless --convert-to pdf \
  --outdir "$out/slide" "$out/native/sales-chart.pptx" "$out/native/budget-review-2.docx"
soffice -env:UserInstallation="file://$out/profile" --headless --convert-to pdf \
  --outdir "$out/sheet" "$out/native/sales-chart.xlsx"
```

Check the January and February series in Impress, the two totals (6 and 15) in Calc and the two filled rows in Writer. The retained workbook includes both the formula replacement and the later numeric edit. LibreOffice can show a compatibility notice for slicers. This check does not exercise Excel's interactive slicer controls.

## What the full run verifies

1. Click Files, open by path and verify that the editor renders syntax spans with fewer than 200 lines mounted. Check the height against the window and inspect the screenshots when the layout changes.
2. Focus the editor, go to the first line, fold and unfold the function. Go to the end, select one character, replace it and verify undo and redo.
3. Open another file, return to the dirty tab and check the draft and scroll position.
4. Use Command-F to replace 50 matches. Undo in one step and redo. The original edit must survive.
5. Append 32 characters and save with Command-S. Compare the complete bytes on disk, close the tab, reopen and check the replacements and suffix.
6. In Markdown, select the emoji with Shift-Left, replace it and save. Compare the entire result to verify Chinese characters and CRLF.

A valid run ends with `Editor workflow passed`. The per-run JSON includes the actual main asset, editor height, visible DOM line and token counts, trusted events, and frame statistics. `typing.delivery` measures the interval from a printable key's timestamp to JavaScript capture. `typing.capture_to_frame` and `typing.input_to_frame` end at the next animation callback, before scanout. The script waits about 42 ms between key submissions. Browser WebKit does not measure the native keyboard queue. A hidden window invalidates the recording.

## Baseline

The installed `_rabbita_main-entry-7ef88UAX.js` release opened the scratch file successfully. Its source pane grew to 100,345 px in native WebKit and 101,049 px in browser WebKit on a 1,280 × 820 viewport. Highlighting was paused at this size. Both runs captured 33 text inputs. In one native run, p95 key delivery reached 1,782 ms and p95 input to animation callback reached 65 ms. The browser's p95 input to callback reached 93 ms. These individual runs illustrate the backlog under sustained input and do not establish a population latency bound.

## Installed editor results

The upgraded app loaded `_rabbita_main-entry-CQu1rYaG.js` and `source-editor-runtime-3iVOXMTT.js` from the installed resources. Three native runs and a repeat after the Pivot fix used the same fixture and input sequence. Each captured 33 text inputs in a visible WebKit window. Measurements are in milliseconds.

| Native run | Key delivery p95 | Input to callback p95 | Longest input to callback | Longest frame interval across all actions |
| --- | ---: | ---: | ---: | ---: |
| Baseline | 1,782 | 65 | 67 | 127 |
| 1 | 12 | 17 | 26 | 57 |
| 2 | 14 | 14 | 15 | 39 |
| 3 | 13 | 14 | 16 | 48 |
| Final package | 12 | 14 | 17 | 41 |

The editor remained 689 px high. The first opening mounted 28 lines with 133 syntax spans. The 57 ms maximum covers the complete sequence of editing, tab changes, replace, save and reopen. It is a frame interval, not an individual key delay. The baseline performed the shorter legacy path because it lacked the new controls.

Headless Playwright WebKit passed the workflow but varied markedly between launches. Its first four installed runs measured 193, 128, 15 and 16 ms p95 from input to animation callback. Delivery to JavaScript remained at or below 3 ms p95. No specific cause was established for those long callback delays. Assess native responsiveness in the visible macOS runtime and report headless results separately.
