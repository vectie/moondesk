# MoonCode keyboard delivery in the installed app

## What was slow

Typing a character scheduled a workspace render, including unrelated surfaces.
The file-drop timer sent two more state updates every 1.2 seconds, even when
no files arrived. The keyboard listeners looked up the navigation rail,
command palette and saved prompts on ordinary keys. In a separate WebKit
profile, 171 characters caused 171 palette lookups and 513 searches for the
Code surface. Neither appeared in the corresponding trace after the changes.

Keep the full draft in state, including when another turn is being sent.
Only refresh the surrounding controls when their state changes. Session
watch heartbeats still advance the cursor and renew the watch. The capture
listener delivers only nonempty file batches.

## Isolating the native queue

Record event time to keydown capture, capture to the next animation frame
and input event time to the next frame separately. A frame callback is an
estimate of rendering opportunity. It cannot measure display scanout.
Injecting 192 characters in a rapid native burst tests backlog. Even a
plain textarea in the installed runtime had a 206 ms p95 keydown queue
in this test. These burst numbers do not estimate the delay at human pace.

A disposable local workspace replayed a large tool history in the installed
runtime. The same prompt was typed eight times into the same focused field,
clearing it between runs. Only spellcheck and autocorrection changed.
All eight drafts reached 192 characters.

| Spellcheck | Autocorrection | Keydown delivery p95 (ms), in run order | Capture to frame p95 (ms) |
| --- | --- | --- | --- |
| Default | Default | 747 | 26 |
| Off | Off | 464 | 17 |
| Off | On | 376 | 17 |
| On | Off | 721 | 22 |
| Off | Off | 468 | 17 |
| On | On | 759 | 21 |
| Off | Off | 490 | 17 |
| On | On | 612 | 19 |

Only the MoonCode prompt disables spellcheck. A separate handler experiment
recorded 480 ms p95 even with application keyboard and input propagation
stopped in the replay. Freezing the composer height also left a queue, so
the composer keeps wrapping and resizing. Run-to-run variation on the
shared Mac is substantial.

## Normal workspace

Launch the installed app with its usual workspace, sidecar and coding
service. A temporary launch manifest selected an existing conversation and
counted timings on loopback. The app bundle contains no timing script.
Both comparison pairs ran through the installed UI. Turns 21 and 22
loaded two skills, ran a shell verifier, found and read source
files, ran MoonBit tests and recalled the original label. No source edits
were requested. The draft typed while the first response was streaming
became the next submitted message.

| Native burst | Keydown delivery p95 (ms) | Keydown to frame p95 (ms) | Input to frame p95 (ms) |
| --- | ---: | ---: | ---: |
| 192 characters, af453055 | 1,646 | 1,660 | 26 |
| 192 characters, before spellcheck change | 730 | 742 | 24 |
| 192 characters, final | 251 | 263 | 15 |
| 216 characters during streaming, before spellcheck change | 645 | 664 | 31 |
| 216 characters during streaming, final | 260 | 266 | 16 |

The 192-character baseline also included one non-input keydown. The
conversation grew between runs, and windowing changed the number of DOM
nodes. Use the same-window spelling experiment above to separate that
factor. The final streaming burst reached the input event within 2 ms of
JavaScript keydown capture for all 216 characters. A burst still queues
before capture.

| Final installed turn | Frames | Frame p95 (ms) | Over 25 ms | Over 50 ms | Worst (ms) | Final bottom gap |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Typing and accessibility inspection | 1,404 | 18 | 18 | 2 | 60 | 0 px |
| Hands off after submission | 1,805 | 18 | 12 | 1 | 56 | 0 px |

Three of 3,209 frame intervals exceeded 50 ms. The 56 ms gap on the
hands-off run occurred 1,435 ms after the last observed DOM mutation.
The longest measured animation callback on either turn was 19 ms.
These measurements leave the exact cause of that gap unresolved.

## Replay and interaction checks

Follow the [long replay procedure](MOONCODE_WEBKIT_ea362e03.md#how-to-repeat-the-measurement).
Use 22 historical turns, 763 recorded tool steps and 22 synthetic skill
entries, then grow a live turn in four phases of 44 updates each.
Discard runs when the window is hidden or the screen locks.

| Native release replay | Updates | Frames | Over 25 ms | Over 50 ms | Worst (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| First | 176 | 1,062 | 145 | 14 | 88 |
| Second | 176 | 1,106 | 48 | 0 | 37 |
| Third | 176 | 1,109 | 57 | 0 | 33 |

Each visible run received the full trace and settled at zero pixels from
the bottom in every phase. The last two runs also timed individual
animation callbacks, with maxima of 5 and 6 ms respectively. Variation
between runs prevents a reliable claim that transcript frame times
improved. The biggest repeatable gain was typing.

Separate WebKit browser checks on the release assets used a 45 ms watch
delay while typing 65 characters at 30 ms spacing. All 65 persisted,
keydown to next frame p95 was 15 ms and input capture to frame p95 was
14 ms. All 24 upward wheel gestures kept the reader in control. The
typing and scrolling windows recorded zero frame gaps over 50 ms.

With a normal workspace and intercepted writes, verify empty and nonempty
Send states, history on ArrowUp, a mixed Chinese and English draft across
Desk and Code, and a dropped and pasted test file. Assert each filename
and source appears once across Desk import batches. A batch can contain
both files. An empty interval longer than two former poll periods produced
no workspace refresh signals. Ordinary text entry did not read history.

Local checks passed on Wasm (903), native (860), UI (2,393), targeted
web runtime (3), scripts (13), and MoonLeaf PDF (6 per target). Node
passed 573 with one opt-in MoonTown integration skipped. All 221 generated
web modules matched.
