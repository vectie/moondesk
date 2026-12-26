# MoonCode live checks against a4cf5822

## Installed macOS application

I launched the installed app and submitted requests from its native Code
composer. A stale workspace daemon held the lock and failed health probes.
Restarting that workspace's existing launch agent restored service. The
default MoonGate configuration listed both configured models as available,
but real requests to each returned HTTP 401 with an expired sign-in. I restored
the original model selection and left the normal account and routing intact.

For a successful run, I used the same installed bundle with a disposable
home, a synthetic book, MoonClaw 0.1.7 and a working resident MoonGate route
to DeepSeek. Only the fixture was used. The macOS launcher now uses the
legacy sandbox path only when the file exists and respects operator overrides.

| Real task | Evidence |
| --- | --- |
| Diagnose a sales total | The agent read the custom qa-rollup skill, sales.js, verify.js, check.sh and the built-in mooncode-tools skill. It reported the skill marker Juniper-84 and identified the cancelled 300-cent sale. |
| Edit one file | A recorded edit and readback changed the reducer to skip cancelled rows and retain the negative refund. |
| Check continuity | Two read calls confirmed the code and test. The model recalled Juniper-84 from the first turn. It did not call the requested grep. |
| Second WebKit client | The real watch advanced through queued, running and done. The assistant correctly identified verify.js from check.sh. |
| Restored chat after rebuild | The packaged app reloaded the skill, read both files and rendered Juniper-84 and 410 without input or a session switch. |
| Request a regression assertion | A live edit added a check for a valid sale and a cancelled refund. The agent initially used a positive value for the refund. |
| Correct the test in the same chat | A second edit changed it to −200 cents. The agent read back the file and kept the expected result of 50 cents. |
| Resume across another rebuild | A fresh skill read and file inspection produced Juniper-84 and the complete table of expected totals, 410, 0 and 50, without a click to refresh. |

The run spanned eight turns, seven sent through the native composer and one
through a separate WebKit client against the same installed sidecar.
MoonClaw denied both shell attempts because no MoonFort route was configured.
I ran the known fixture independently. Before the edit it failed with
710 instead of 410. After the edit, 500 − 90 + 0 produced 410 and the empty
input produced zero. The corrected third assertion also passed. These are external checks. The model did not run the tests.

## Why the window looked stuck

Two follow-ups completed in MoonClaw while the native app still showed
Running and Stop. Focusing the composer was enough to reveal the missing
turns. The app already handled withheld animation frames for recent input,
but an occluded WKWebView can remain hidden past that grace period. A new
snapshot now activates the same bounded deadline. No timer runs permanently
in the background. The scheduler still cancels the fallback when a normal
frame wins.

To reproduce in WebKit, load the running conversation, let the last click
age for 4.1 seconds, report the document as hidden, dispatch visibilitychange
and hold animation frames. Deliver changed snapshots every 150 ms and then
a terminal cancellation. Inspect the current row without sending input.
The preceding build still displayed step 100 as running after revision 109.
The new build displayed 107 while running and 109 as cancelled. The new
snapshot also carries current edit/test counts. A slower compact listing
can no longer replace them with zeros. The session tooltip shows the title.

## Rendering cost

The replay used the [same source trace and local HTTP driver](MOONCODE_REPLAY_cdf28e07.md)
with 22 turns, 763 original steps, added skill evidence, approximately 2 MB
per full snapshot and a 120 ms wait. The active turn grows by four steps per
update to a cap of 155 plus a skill. I typed 65 characters at 30 ms intervals
and scrolled while updates continued. Key delay measures the interval from
keydown to the next animation-frame callback, a proxy for responsiveness.
The timing runs are browser measurements against the installed assets.
The native checks above verified actual completion and tool behavior.

Large watch responses now yield after browser JSON conversion and before
protocol validation. No snapshots are dropped. Running work reuses unchanged
tool cards after comparing the complete evidence, with fresh versions for
changed output and copy state. Reviews and approvals stay live. The cache
retains only the current window of running evidence.


Paired results before the final planner-copy translation are below. All
times are milliseconds. Same-engine runs were sequential against the same
local fixture. Each cell shows a4cf5822 → updated app.

| Engine | Long chat open | Live key P95 | Live frame P95 | Scroll frame P95 | Frames over 50 ms during typing and scrolling |
| --- | ---: | ---: | ---: | ---: | ---: |
| WebKit | 756 → 808 | 48 → 29 | 53 → 36 | 33 → 30 | 14 of 358 → 0 of 338 |
| Chromium | 639 → 609 | 17.6 → 16.7 | 17.6 → 17.4 | 33.3 → 33.4 | 0 of 315 → 0 of 339 |

The 65 characters survived each condition and neither engine reversed scroll
direction. Other paired WebKit runs measured 36 → 25 and 37 → 23 ms live
key P95. These are individual samples under varying host load. WebKit chat
open was slower in the reported pair, and continued full-snapshot updates
still exceed a 16.7 ms frame budget at P95. One earlier run of the updated
build saw a 61 ms frame gap. The app can still drop frames.

The final installed asset `_rabbita_main-entry-6O7bmx1v.js` repeated the
same growing replay after the planner detail translation. WebKit measured
26 ms live key P95, a 60 ms worst key delay, 41 ms frame P95 during typing
and 34 ms while scrolling. The long chat opened in 834 ms. Chromium measured
17.2 ms, 19.9 ms, 17.4 ms and 33.4 ms respectively, opening in 527 ms.
No frame gap exceeded 50 ms in those final two samples. All 65 characters
were retained. The held-frame check also rendered the terminal cancellation
at 109. In the regular installation, the signed-out chat showed localized
planner guidance, recovery advice and a retry action.

## Checks

- The root suite passed 888 Wasm and 860 native tests. The coding codec
  passed 64 JS tests, the launcher passed 27 focused native tests and the
  UI passed 866 JS tests. The public interface files were unchanged.
- The final browser module suite passed 573 tests. Its optional live
  MoonTown scheduling test was skipped. The 220 generated modules checked
  clean. The app passed strict local signature verification and its installed
  web resources matched the production build.
- Both browsers passed attachment inclusion and removal, draft ownership,
  history prepend with tab navigation, cancellation, delayed responses,
  switching chats during send, steering and localized graph layout. These
  18 controlled scenarios used the installed assets and simulated commands.
- The isolated long runs do not measure provider throughput. The locally
  signed installation has no changes to configured shell permissions.
