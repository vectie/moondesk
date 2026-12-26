# MoonCode in the normal desktop workspace

The installed macOS app used the existing coding book and a new
`rollup-check` directory. The baseline was MoonDesk `4ec385a3`. The final
app ran against MoonClaw `fbcc225f` and a gateway with the renewal change
in MoonGate `40f50c3`. The default model stayed on Sol.

## Live tasks

Five turns went through the native composer and six through the installed
app's local session API. All eleven used real inference. The conversations
spanned rebuilds and relaunches.

| Task | Entry point | Result |
| --- | --- | --- |
| Order totals on Sol | Four API turns, then two native turns | Loaded `mooncode-tools`, read the scripts and reproduced 137 instead of 47. Edited the calculation to count settled orders and added a refund regression. The final shell run after relaunch passed 47, 0 and −15 with exit 0. |
| Discount calculation on Sol | Three native turns | Loaded `moonbit-agent-guide` and `mooncode-tools`, located and read the project, then reproduced −7 instead of 0 with `moon_cmd` on Wasm GC. Resumed after relaunch, fixed the lower bound and passed 1/1. Added the equal-discount case after another relaunch and passed 2/2 on native. |
| Independent check on Astra | Two API turns | Loaded the skill and read the scripts, predicted all three totals, then retained the task label and verified the predictions by running the shell command. |

The final native window restored the failed step and subsequent successful
tests. The original failure showed 19 buttons for temporary build files.
The same step now shows zero. Source files still open. The browser preview
also showed the restored 2/2 result without temporary file buttons. A fresh
native follow-up rendered its answer without a refresh. Opening the work
row showed the command, output, exit code and localized cleanup status.

## Where session time went

The health endpoint answered in about 1 ms while selected-session requests
stalled. Sampling showed MoonDesk waiting on MoonClaw. With 397 books and
six sessions, the daemon reopened snapshots and locks for each book sharing
the same store. MoonClaw now reads each physical store once per listing and
checks book visibility and lifecycle. MoonDesk shares overlapping lookups
across selection, watch and sidebar for the same scope. It discards the
result when the request completes.

| Local HTTP observation | Time |
| --- | --- |
| Earlier full five-turn conversation under load | 45.900 s |
| Earlier chat view | 7.776 s |
| Same full conversation after the change, three reads | 191–210 ms |
| Session listing after the change | 91–99 ms |
| Final installed build, three waves of four concurrent reads | 72–304 ms, 12/12 HTTP 200 |

Each wave requested the listing, the full order conversation and both
Sol chat views. These are service timings under different loads. WebKit
frame times were outside this measurement.

## Local services and recovery

- Both models had previously returned 401 despite a healthy catalog.
  With `MOONGATE_FOLLOW_CODEX_CLI=1`, a gateway within 180 seconds of
  expiry can select a later, unexpired CLI sign-in for the same account,
  issuer and subject. A stale CLI login still requires renewal. Synthetic
  tests covered the boundary and rejected mismatches. The live run checked
  both models with current credentials, without waiting for another expiry.
- The desktop LaunchAgent starts a dedicated MoonClaw release at login.
  Its `MOONCLAW_MOONFORT_CONFIG` points to a private adapter and registry
  for the coding book. The registry uses the release grant publisher,
  executor and command and live output readers. Approvals remain in place.
  Shell compatibility uses the system shell. The MoonBit binding uses an
  isolated SDK copy. Read-only access to the macOS shell selector and
  command-line tools resolved shell startup errors and enabled native tests.
- All nine execution receipts reported `LocalOs`, degraded enforcement,
  denied networking and verified cleanup. The sandbox shares the host
  kernel and cannot verify all resource limits. Use the edit tool for
  book changes. Files from these sandbox runs cannot be applied to the book.
- The external daemon owns the workspace lock. The app reports it as
  running with `service_configured=false` because the old managed launch
  descriptor is parked. To roll back, quit MoonDesk and unload the desktop
  agent. Restore `pre-moonfort.plist` and `pre-external-service.json` from
  the local MoonFort control directory to the desktop agent and managed
  service locations respectively. Reload the agent and verify the daemon
  version before reopening a conversation. Machine configuration and
  credentials stay outside the repository.

## Build checks

The release sidecar and web assets were rebuilt. The installed app passed
strict signature verification and its web resources matched the build.
MoonDesk passed 888 Wasm, 860 native, 868 UI and 573 Node checks. One
opt-in MoonTown schedule test was skipped. MoonClaw passed 1,926 checks
after its context test fixture was enlarged to cross the actual compaction
threshold. MoonGate passed 1,405 native checks.
