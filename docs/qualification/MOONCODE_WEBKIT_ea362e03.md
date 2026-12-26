# MoonCode streaming in the installed macOS app

Three runs per build displayed all 528 updates. The share of WebKit frame
intervals longer than 50 ms fell from 1.51% to 0.51%. Long frames still occur,
especially under load and during accessibility inspection.

## Packaged WebKit replay

| Build and run | Frame intervals | Over 25 ms | Over 50 ms | Phase p95 in ms | Worst in ms |
| --- | ---: | ---: | ---: | --- | ---: |
| ea362e03, first | 1,023 | 165 | 4 | 35 / 43 / 39 / 42 | 70 |
| Release, first | 1,107 | 57 | 0 | 26 / 29 / 24 / 24 | 39 |
| ea362e03, second | 1,003 | 197 | 32 | 43 / 52 / 40 / 55 | 85 |
| Release, second | 1,116 | 157 | 10 | 32 / 43 / 33 / 49 | 61 |
| ea362e03, third | 1,011 | 172 | 10 | 44 / 44 / 39 / 46 | 65 |
| Release, third | 1,113 | 156 | 7 | 32 / 42 / 33 / 36 | 71 |
| **Before, total** | **3,037** | **534 (17.58%)** | **46 (1.51%)** | | **85** |
| **After, total** | **3,336** | **370 (11.09%)** | **17 (0.51%)** | | **71** |

The first pair used the original installed app and then the replacement.
For the two repeats, the installed runtime alternated between the retained
original assets and the new assets. The window followed output throughout.
The first baseline logged scroll events only. All subsequent runs checked
the distance to the bottom at phase end and measured zero pixels.
The machine was shared with other CPU-intensive work. These are observations
on one Mac, with substantial run-to-run variation.

## Input under streaming load

- In the native release window, 24 of 24 unsent characters survived through
  cancellation. The 21 keydowns within active measurement windows took at
  most 46 ms to reach the next animation frame. The longest measured
  input-event delay was 19 ms. Four of 1,105 frame gaps exceeded 50 ms,
  with a maximum of 84 ms. All 176 updates arrived.
- On the original build, the native typing pass measured 22 keydowns, with
  a 132 ms maximum and a 21 ms input-event maximum. This window stopped
  following output, so it is excluded from the frame comparison above.
  Phase boundaries can exclude keystrokes and event callbacks.
- A diagnostic pass without typing recorded the times of full accessibility
  tree reads. All five reads during active phases coincided with gaps of
  74–93 ms. Other gaps occurred outside the reads. Separate frame-only runs
  from UI inspection and avoid attributing every pause to the keyboard.

For a larger typing sample, a separate WebKit browser test alternated old
and new assets, typing 65 characters at 30 ms spacing and scrolling up with
24 wheel events per run. The simulated server waited 45 ms per changed watch.
All drafts matched. No wheel run reversed direction or jumped back to the
bottom while updates continued. The table shows the three p95 values in ms.

| Browser measurement | Before | After |
| --- | --- | --- |
| Keydown timestamp to next frame | 40 / 49 / 47 | 31 / 32 / 27 |
| Input listener to next frame | 23 / 25 / 30 | 29 / 25 / 23 |
| Frame gap while typing | 32 / 34 / 38 | 33 / 32 / 32 |
| Frame gap while scrolling | 27 / 31 / 31 | 20 / 25 / 23 |

Median keydown p95 improved from 47 to 31 ms. Median input-listener p95
remained 25 ms. With a 120 ms watch delay the single browser pair had
keydown p95 of 29 and 28 ms, with maxima of 39 and 57 ms respectively.

## How to repeat the measurement

1. Use the [public trajectory conversion](MOONCODE_REPLAY_cdf28e07.md)
   with 22 historical turns, 763 recorded steps and 22 synthetic skill
   entries. Add one live turn using the seventh trace. Grow it by four
   steps per full v2 snapshot up to 155 operations plus a skill. The
   starting response is about 1.98 MB. Leave recorded commands inert.
2. Launch the installed Lepusa runtime at 1280 × 820 with an isolated book
   and a temporary manifest. Use its initialization script for timing only.
   Serve the installed assets via the packaged sidecar. A loopback fixture
   supplies sessions, capabilities and watch responses. No instrumentation
   or fixture is in the app. This exercise measures replay, excluding model
   inference and actual command execution.
3. Follow the output. Sample performance.now() in requestAnimationFrame,
   checking the live activity title on each frame. Advance revisions 100
   through 276 in four groups of 44, alternating 120 and 45 ms server waits.
   Reset the live step count between groups. End with cancellation at 277.
   Reject hidden windows and verify the final position, every revision
   and the terminal state. Gaps are a proxy for missed rendering deadlines.
   They cannot count physical GPU drops or measure display scanout.
4. Repeat separately with trusted key events in the native composer and
   compare event timestamps with the next callback. Verify that the input
   remains focused and unchanged through cancellation. Scroll away in the
   browser test and check the reader stays in control.

## Changes and checks

- A WebKit browser profile measured 212 ms across 27 main-thread parses
  before the change. With a worker, main-thread conversion took 7 ms across
  26 responses. The comparison excludes worker time. The UI still validates
  the entire conversation. Worker errors fall back to the original parser.
- The sidecar emits compact watch JSON. Repeated tool summaries no longer
  duplicate an identical block of text. Transcript changes skip unrelated
  editor and workspace scans. Resize and mutation callbacks share one
  pending scroll write. A layout change alone no longer detaches the reader.
- Native release and production UI built. The installed entry is
  `_rabbita_main-entry-ZK0ZEdjK.js`. Signature verification, installed
  asset comparison, the normal workspace and MoonClaw status passed.
- Passed 888 Wasm, 860 native, 872 Rabbita main and four worker, observer
  and scroll tests. The release Node suite passed 573 with one optional
  MoonTown integration skipped. All 221 generated web modules matched.
- The broader JS workspace passed 2,369 of 2,370. MoonLeaf's saved PDF font
  test failed in the outer workspace and passed in MoonLeaf's own workspace.
  The outer workspace stopped selecting the sibling pdflite in 7f41d040.
  This change leaves the existing PDF dependency selection intact.
