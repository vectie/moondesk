# Long MoonCode conversations in the installed WebKit app

## Reproduction and repair

The [previous 152 ms interval](MOONCODE_OBSERVERS_f9ccd523.md) contained only
5 ms of measured animation callbacks. It did not recur on the original
assets in this comparison. A frame gap alone cannot identify the cause.
We measured the work inside the update separately from the time between
frames and from native keyboard delivery.

The worker already compared full turns, including nested tools and
extensions. The page still decoded the entire response as text, sent that
string to the worker and rebuilt every typed turn. Large responses now
cross as reusable blobs. The worker reads the bytes and compares the JSON.
Only turns that come back with the identical immutable JSON object at the
same position in the same session can reuse a validated turn. Watch
envelopes, revisions, cursor ordering and changed evidence still go through
the codec. The previous result expires with the worker after 30 seconds of
inactivity. A worker failure can still read the original body.

One instrumented run per build used temporary probes around release
functions before minification. The 176 updates covered 22 historical turns
and one changing turn. These sums measure work across the run in ms.
Body reads include asynchronous wait time. Worker round trips include
decoding on the new build and can overlap drawing.

| Measurement | Original | Updated |
| --- | ---: | ---: |
| Individual turn decodes | 4,048 | 198 |
| Watch envelope and turn decoding, ms | 457 | 41 |
| Response body reads, ms | 229 | 139 |
| Posting to the worker, ms | 43 | 4 |
| Worker round trips, ms | 811 | 998 |

## Reopening a long task

After turn 28 the listing still knew the session, and a fresh watch from
revision zero returned all 28 turns. Detail returned 404 and the full list
omitted it. Reading the source record with the normal desktop client
confirmed a response limit error. The compact record had 1,336,326
characters. The daemon's indented detail representation had 2,030,396.

Session detail, watch and turn acknowledgements now use the existing
32,000,000-character large response budget. Other control requests keep
their own limits. Reads of a known session surface a failed upstream
response separately from an unknown ID. Desktop session responses use
compact JSON. The installed release reopened the same revision through
full detail, compact detail, watch and the workspace list. Export included
the original label. An unknown ID still returned 404.

## Real tools and keyboard delivery

The installed app used its normal workspace and coding service with a
temporary timing manifest. Four read-only turns continued a real task.
Each pair loaded two skills, ran the shell verifier and MoonBit tests,
then read the source files, ran native and wasm-gc tests and recovered the
original label. The second pair ran after installing the session fix and
reopening turn 28. All four turns finished at the live tail, with no hidden
frames during streaming. The 216-character draft typed during each odd
turn survived the response and became the next request.

| Turn | Intervals | p95, ms | Above 25 ms | Above 50 ms | Worst, ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| 27 | 3,171 | 18 | 18 | 0 | 45 |
| 28 | 2,778 | 18 | 17 | 1 | 65 |
| 29 | 3,376 | 20 | 30 | 3 | 62 |
| 30 | 4,371 | 18 | 39 | 4 | 76 |

The 76 ms interval ended 1,460 ms after the last observed DOM mutation.
The largest measured animation callback on that turn took 13 ms. One
54 ms gap on turn 29 was close to a 23 ms callback at completion.
These observations cannot account for all the time in the long intervals.
Other builds, tests and desktop applications were running on the Mac.
Intervals are measured between animation callbacks, before display scanout.

| Native burst | Event to keydown capture p95, ms | Capture to input p95, ms | Input to next frame p95, ms |
| --- | ---: | ---: | ---: |
| 192 keys before turn 27 | 138 | 1 | 15 |
| 216 keys during turn 27 | 228 | 1 | 16 |
| 192 keys before turn 29 | 122 | 1 | 16 |
| 216 keys during turn 29 | 219 | 1 | 15 |

Ordinary typing skips the workbench tab lookup. WebKit handles sizing on
edits, while mount, drag, reset and fallback resizing remain available.
Automatic corrections, capitalization and writing suggestions are disabled
for the Code prompt. The changes do not eliminate the native burst queue.
On the same isolated trace with app key and input propagation suppressed,
two original-build bursts still measured 231 and 145 ms at p95. The
[previous live pair](MOONCODE_OBSERVERS_f9ccd523.md) measured 223 and
93 ms with the handlers enabled. Typical typing and bursts are separate
measurements. No consistent queue reduction can be inferred from these runs.

## Packaged replays

Follow the [packaged replay procedure](MOONCODE_WEBKIT_ea362e03.md#how-to-repeat-the-measurement).
Use the same installed runtime, a 1280 × 820 foreground window and the
retained original or updated release assets. Stream four phases of 44
full snapshots with alternating 120 and 45 ms waits. The fixture has 763
recorded tool calls and 22 added skill entries. In the new turn the visible
activity grows to 155 operations plus a trailing skill. All runs in the
table displayed all 176 updates, ended every phase at the bottom and
showed the terminal state. An extra run became hidden halfway through
and was discarded. The last three runs also sampled a 6 ms timer, worker
arrival and DOM mutations. None had an interval above 50 ms to correlate.

| Order | Release | Intervals | Phase p95, ms | Above 25 ms | Worst, ms |
| --- | --- | ---: | --- | ---: | ---: |
| 1 | Updated | 1,079 | 20 / 20 / 21 / 22 | 4 | 28 |
| 2 | Original | 1,109 | 21 / 22 / 21 / 22 | 6 | 31 |
| 3 | Updated | 1,062 | 22 / 21 / 19 / 22 | 4 | 35 |
| 4 | Original | 1,110 | 20 / 20 / 20 / 21 | 3 | 26 |
| 5 | Updated | 1,077 | 20 / 22 / 20 / 21 | 2 | 26 |
| 6 | Original | 1,122 | 20 / 21 / 20 / 21 | 5 | 43 |
| 7 | Updated | 1,063 | 20 / 21 / 19 / 21 | 4 | 27 |

The four updated runs had 14 intervals over 25 ms in 4,281 intervals.
Rounding each interval to the nearest multiple of 16.67 ms gives an
estimated 17 missed opportunities at 60 Hz. The three original runs had
14 intervals over 25 ms in 3,341 intervals and 19 estimated misses.

## Browser checks

In three browser WebKit runs during the 45 ms stream, 65 characters
typed at 30 ms intervals reached the next frame in 15, 16 and 16 ms
at p95 from keydown and 14 ms each from input. All 195 characters
persisted. The reader stayed detached through 72 upward wheel gestures.
Loading two pages of history reduced the hidden count from 60 to 36 to
12 with anchor movement of 1 and 0 px. A separate WebKit check on the
real conversation verified draft restoration including Chinese text,
history recall, Compare and empty-send state. Drop and paste used
intercepted imports. The normal installed app reopened the final answer
without the timing manifest.
