# MoonCode frame delivery and keyboard backlog

## What changed

The [previous recording](MOONCODE_LONG_TRACE_3d845c71.md) included a 76 ms
gap with no recent DOM mutation. The previous 216-key burst also took
219 ms at p95 to reach the first JavaScript keydown listener. Those are
different measurements. Neither establishes a 76 ms JavaScript task.

On the 30-turn conversation in browser WebKit, multiple commands completed
before the same paint. The workspace bridge notified every listener after
each command. In a replay with a changing task timestamp the first sample
contained 49 notifications across 19 renders. With the per-app pending
flag, that sample contained 20 across 20 renders. The two windows include
different numbers of watch responses. The invariant is at most one
notification per DOM commit. A separate 31-character edit still had one
control repaint and no extra notification for ordinary typing.

Code reuses the rail, transcript and workspace panels during control-only
repaints. Snapshots still update the session and refresh the task overlay
when the projected list changes. Only the lightweight active listing runs
on the metadata timer during a healthy watch with known models. Recovery
still checks daemon, models and sessions. Ordinary actions invalidate all
panels. Every draft revision still reaches the model before a send.

## WebKit browser comparison

The [replay](MOONCODE_WEBKIT_ea362e03.md#how-to-repeat-the-measurement)
used the packaged sidecar with the original and rebuilt release assets,
22 historical turns, 763 recorded tools, 22 synthetic skills and four
44-update phases with alternating 120 and 45 ms server delays. Recorded
commands were inert. Both runs showed all 176 updates, ended every phase
at the bottom and reached cancellation. Both used the same 6 ms timer
probe. One pass per build cannot establish a change in rare stall rates.

| Release | Intervals | p95 by phase (ms) | Above 25 ms | Above 50 ms | Worst (ms) | Longest measured frame callback (ms) |
| --- | ---: | --- | ---: | ---: | ---: | ---: |
| 940ec228 | 1,148 | 22 / 22 / 22 / 22 | 6 | 0 | 27 | 9 |
| Rebuilt | 1,134 | 21 / 20 / 20 / 20 | 1 | 0 | 26 | 5 |

Three additional 45 ms streaming runs delivered all 65 characters apiece
at 30 ms spacing. Keydown-to-frame p95 was 16, 16 and 17 ms. Input-to-frame
p95 was 15, 15 and 16 ms. The reader could scroll away during updates.
Loading two more history windows moved the anchor by 1 and 0 px. WebKit
and Chromium restored a Chinese and English draft after switching to Desk
and back, and delivered both files in the simulated import test.

## Installed service

Two prompt requests went through the installed sidecar in the normal
coding workspace. Turn 31 loaded both skills, ran the shell verifier
and passed four MoonBit tests. Turn 32 loaded the skills, located and
read both files, ran native and wasm-gc tests and recalled the original
label. Both test commands exited successfully. Detail, compact detail,
watch and workspace listing returned 32 turns. Export contained the
label. These requests were submitted through the service while the window
was hidden, so they provide no foreground keyboard or frame measurements.

## Repeat the measurements

Run `moon run scripts/mooncode-frame-probe.mbtx` and append the emitted
script to a temporary test manifest's WebKit initialization scripts.
Use the installed runtime and resources. Leave the installed manifest
untouched. For a browser comparison, add the same output as an init script
before navigation. The probe installs no listeners until explicitly started.

1. Let the conversation load and bring the window to the foreground.
   Call `window.mooncodeTiming.start()` from the test harness.
2. Enter a known plain-text draft with native key events. Measure paced
   typing and a fast burst separately. Check the final draft and wait at
   least two more frames before calling `window.mooncodeTiming.stop()`.
3. Reject hidden recordings and compare event counts with expected input.
   An IME, a shortcut or a paste need not produce one input per key.
   Each distribution reports count, median, p95 and maximum in ms.
4. Compare native event timestamp to capture, capture to input, and input
   to the next animation callback separately. The last interval ends
   before scanout. A timer firing throughout a gap shows that the page
   serviced other work between frames. A long timer silence alone cannot
   identify a blocking function. Obtain native samples alongside the run.

The upstream macOS [WebView input path](https://github.com/WebKit/WebKit/blob/main/Source/WebKit/UIProcess/mac/WebViewImpl.mm)
passes events through input handling. The [page proxy](https://github.com/WebKit/WebKit/blob/main/Source/WebKit/UIProcess/WebPageProxy.cpp)
queues keyboard events until earlier events complete. This provides a
mechanism for backlog when synthetic keydown and keyup pairs arrive faster
than WebKit consumes them. The source alone cannot assign elapsed time to
each stage of the installed system build. Do not infer native queue time
from Playwright input. The probe's 198-character browser smoke test
reported a 1 ms p95 before capture and a 16 ms p95 from input to frame.
A second recording with ArrowUp recorded one key and zero text insertions.
