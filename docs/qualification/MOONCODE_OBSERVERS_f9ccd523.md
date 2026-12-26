# MoonCode history, typing and observer costs

## Why ordinary tool output was expensive

A tool card changes `data-state` as it runs. A workspace observer saw those
changes, refreshed the overlay and wrote attributes back to the composer.
Other observers then scanned the editor, review surface and tool panels.
Looking up a translated label also read the language cookie repeatedly.
A single watched turn could do all this without changing a task title,
order or other value used by the workspace task list.

Ignore mutation batches only when every target belongs to the transcript
and the subscriber has no work there. Keep late Compare actions, voice
responses, changed task summaries and mixed updates live. Reuse the locale
within one synchronous batch. Clear it on a preference write or at the
next microtask. Evidence paths keep their original text.

The composer still updates its session draft on every edit. The durable
copy now uses one 40 ms timer, with immediate flushes on clearing, blur,
page hide, visibility and session changes, submission and acknowledgement.
An abrupt process death could lose edits since the last flush. The timer
can run late if WebKit is suspended.

## Isolating the render cost

The [packaged replay procedure](MOONCODE_WEBKIT_ea362e03.md#how-to-repeat-the-measurement)
uses a local copy of 22 turns with 763 recorded tool operations and 22
synthetic skill entries. A live turn grows to 155 operations plus a skill.
Each run streams four phases of 44 full snapshots with alternating 120 ms
and 45 ms server waits in a 1280 × 820 window. Timing uses a temporary
launch manifest with the installed runtime and release assets. The normal
app has no timing collectors or recording data.

This pair used the **same 24-row page** and instrumented DOM queries,
observer callbacks, cookie reads and workspace refresh events. It isolates
the changes before the history window adjustment.

| One profiled replay | f9ccd523 | Observer and draft changes |
| --- | ---: | ---: |
| Updates rendered | 176 | 176 |
| Cookie reads | 18,125 | 352 |
| Recorded querySelector calls | 13,103 | 2,187 |
| Workspace refreshes with unchanged task summaries | 176 | 0 |
| Frame intervals over 25 ms | 81 of 1,116 | 9 of 1,108 |
| Frame intervals over 50 ms | 0 | 0 |
| Worst frame interval | 38 ms | 28 ms |

## Why history affects typing

In the same installed window, repeat a 192-character native burst on an
idle long transcript. Clear the field between samples. Hold spelling
settings constant and restore the full history between experiments.
The first cold burst queued for 1,499 ms at p95. Warm full-history runs
measured 353, 394 and 342 ms. CSS containment measured 336 and 393 ms.
Hiding all but four rows measured 188 and 200 ms. Removing the transcript
entirely measured 158 ms. Each sample received all 192 characters.
Only foreground samples are included.

The initial page still allows 24 rows. When older work exceeds 32 evidence
entries, it starts at a user message and retains at least the two latest
exchanges within that page. The active turn does not consume this budget.
A failed or unfinished turn or a pending approval keeps the original page.
A recovered shell failure in a completed turn is available in earlier
history. Loading history adds up to 24 rows at a time. Sending a follow-up
pins the current start so messages the reader has loaded stay in place.

## Final installed replay

Each foreground run below delivered all 176 updates, reached cancellation
and finished each phase zero pixels from the bottom. The first three runs
used the new app. Then the same installed runtime alternated between the
retained f9ccd523 assets and the new assets. These runs timed animation
callbacks without the DOM profiling used above. They ran later on a shared
Mac with varying load. The intervals measure opportunities to draw, not
the display's physical presentation time.

| Run | Intervals | Over 25 ms | Over 50 ms | Phase p95 in ms | Worst in ms |
| --- | ---: | ---: | ---: | --- | ---: |
| New 1 | 1,114 | 154 | 13 | 43 / 33 / 30 / 35 | 77 |
| New 2 | 1,125 | 155 | 6 | 39 / 44 / 28 / 31 | 152 |
| New 3 | 1,128 | 136 | 2 | 29 / 33 / 29 / 32 | 104 |
| Previous A | 1,116 | 166 | 1 | 33 / 37 / 31 / 43 | 51 |
| New A | 1,166 | 165 | 2 | 31 / 34 / 30 / 36 | 62 |
| Previous B | 1,099 | 181 | 19 | 46 / 47 / 42 / 48 | 63 |

The four runs on the new package recorded 23 intervals over 50 ms out of
4,533 (0.51%). The longest measured animation callback was 11 ms across
these replays. The 152 ms interval coincided with 5 ms of animation
callbacks. The probe cannot attribute the remaining time to script outside
the callbacks, WebKit layout, painting or system scheduling. The variation
prevents a claim that long stalls have been eliminated.

The packaged 192-character test now opened with five rows plus the history
control. The cold burst queued for 568 ms at p95. Three warm bursts measured
359, 289 and 221 ms. The median warm p95 fell from 353 to 289 ms. Each
burst delivered every character. Input to frame p95 ranged from 15 to 18 ms.

## Real coding session in the installed app

The same workspace and conversation ran two more read-only tasks after
reinstallation. Turn 25 loaded two skills, ran the shell verifier and
executed the MoonBit tests. Turn 26 read both files, reran the tests on
native and Wasm GC, identified the negative-discount regression and
recalled the original label. Every command exited successfully.

| Native run | Frame intervals | p95 | Over 25 ms | Over 50 ms | Worst | Bottom gap |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 25, typing the follow-up | 1,418 | 18 ms | 4 | 0 | 41 ms | 0 px |
| 26, no interaction | 2,068 | 18 ms | 6 | 0 | 39 ms | 0 px |

Both windows remained visible throughout the measured turns. An earlier
exploratory turn on the intermediate build was occluded and is excluded.
No page errors or rejected promises were reported in the final pair.

| Native burst, p95 | Keydown delivery | Keydown to frame | Input to frame |
| --- | ---: | ---: | ---: |
| 192 before send, f9ccd523 | 251 ms | 263 ms | 15 ms |
| 192 before send, new | 223 ms | 230 ms | 15 ms |
| 216 during streaming, f9ccd523 | 260 ms | 266 ms | 16 ms |
| 216 during streaming, new | 93 ms | 105 ms | 15 ms |

These native bursts deliberately outpace normal typing. All 216 follow-up
characters survived the first response and reached the next submitted
turn. In the new build every streaming key reached the input event within
2 ms of JavaScript capture. The native event queue still accounts for most
of the delay under burst input. Compare the [previous keyboard study](MOONCODE_INPUT_af453055.md).

## Browser and local checks

Three separate WebKit browser runs typed 65 keys at 30 ms spacing during
45 ms watch updates. Keydown to next frame p95 was 33, 15 and 14 ms.
Input capture to frame p95 was 31, 15 and 13 ms. All 195 characters
persisted. No upward scroll was reversed across 72 wheel gestures.

On the completed trace, scrolling up twice changed the hidden row count
from 60 to 36 to 12. The same message remained within 1 px of its prior
position. Changing sessions and sending two follow-ups retained the
expanded history. Browser checks also covered Chinese draft restoration,
240 edits with no synchronous storage writes during the batch, page hide,
acknowledgement, late Compare actions, prompt history, paste and file drop.
File import requests were intercepted in this check.

Local checks passed for all 2,396 UI tests, 860 native tests, four focused
web tests, six MoonLeaf PDF tests per target, 13 scripts and the 221-module
generation check. The browser unit suite passed 573 tests with one opt-in
integration skipped. No generated interface changed.
