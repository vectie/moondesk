# MoonCode live verification after e17d54b6

## Normal workspace

Continued a six-turn coding conversation for ten more turns. Seven went
through the installed window and three through the same packaged service's
command API. The ten added turns recorded 70 tool steps, including retries,
18 skill reads, five shell calls and 16 MoonBit commands. The work was
confined to a test project in the regular coding book. No transcript,
user paths, model credentials or private tool payloads are included here.

The task required reading a failing rollup, repairing it, introducing
a failing negative-payment test, fixing the implementation, adding more
boundary cases and rechecking the results after relaunch. A failed edit
and a formatting attempt were visible in the conversation. Follow-ups
recovered and the last turn recalled the original label, loaded both
`mooncode-tools` and `moonbit-agent-guide`, verified the three shell totals
(47, 0, −15), and passed four MoonBit tests. Both commands exited with 0.

The last turn used the rebuilt installed app with a temporary launch
manifest for timing. It used the normal sidecar, book and MoonClaw daemon.
WebKit remained visible for the 27.4 s stream at 1280 × 820. The instrument
counted 1,631 animation-frame intervals. Median was 17 ms, p95 was 19 ms,
p99 was 27 ms and two intervals exceeded 50 ms (59 and 88 ms). All nine
periodic samples and the settled sample showed the newest output at the
bottom. Earlier live checks had ended 965 and 456 px short.

16 trusted input events during the final stream took a median 10 ms
and a maximum 22 ms to reach the next animation callback. The 14 keydowns
had a median 70 ms and maximum 186 ms delay before the capture listener,
and a maximum 203 ms to the next callback. Before sending, a 192-character
automated burst queued up to 1.71 s before keydown capture. The full
prompt arrived. These measurements include native automation, focus and
accessibility inspection. They do not isolate the OS or browser contribution.
A callback measures a rendering opportunity, not display presentation.

## Controlled replay

Used the [same replay procedure](MOONCODE_WEBKIT_ea362e03.md#how-to-repeat-the-measurement)
with the retained installed assets and the replacement, on one shared Mac.
The 1.98 MB starting response included 22 historical turns, 763 recorded
steps and 22 added skill entries. Commands in the fixture stayed inert.
Each visible run displayed 176 updates, reached cancellation, and finished
all four phases at zero pixels from the bottom. Two additional runs were
excluded when their windows were covered mid-phase.

| Installed assets | Intervals | >25 ms | >50 ms | Max ms | Scroll events |
| --- | ---: | ---: | ---: | ---: | ---: |
| e17d54b6, first | 1,164 | 145 | 4 | 55 | 304 |
| Rebuilt, first | 1,109 | 29 | 0 | 35 | 152 |
| e17d54b6, repeat | 1,115 | 42 | 0 | 43 | 304 |
| Rebuilt, repeat | 1,128 | 81 | 0 | 42 | 152 |

The scroll event count halved on both passes. Shorter delays varied with
host load. In the repeat the old assets had fewer intervals above 25 ms.
The live run still had occasional stalls.

In a separate browser WebKit run with 45 ms watch delay, all 65 characters
typed at 30 ms spacing survived streaming. Keydown-to-frame p95 was 17 ms
(max 34 ms), input-to-frame p95 was 15 ms (max 21 ms). All 24 upward wheel
steps avoided jumps toward the bottom. On cancellation the rebuilt UI
retained 97 of 97 tracked tool cards and the disclosure closed and reopened.
An earlier baseline removed all 69 tracked cards. Counts depend on timing.

## Regression checks

- Root tests passed on Wasm (903) and native (860), plus 2,390 UI tests,
  three targeted web runtime tests and 13 script tests. The linker checked
  221 modules. Node passed 573 tests with the opt-in live schedule test skipped.
- The 240-message Book projection measured 115 ms in the final serial suite.
  It exceeded its 250 ms budget during concurrent builds. The test now also
  checks that a streaming update skips history scans. Its time limit is unchanged.
- MoonLeaf text extraction passed all six tests in each outer workspace.
  The saved-font regression also passed in JS against a clean checkout of
  the pinned pdflite source. See [workspace notes](../../HANDOFF.md).
- Checked the installed resource tree and signature, then launched the
  original manifest and verified served HTML, sidecar health and daemon status.
  The timing manifest and fixture server are external to the package.
