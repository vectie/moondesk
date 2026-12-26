<img align="right" src="assets/moondesk.svg" width="88" height="88" alt="MoonDesk" />

# MoonDesk

[中文文档](README_CN.md)

> **Desktop operator application · local single-user alpha.** Read the
> [product contract](docs/PRODUCT_CONTRACT.md) for capability-truth rules, pack
> hosting, current limitations and release gates.

MoonDesk is the human desktop companion for the Moon system.

It is not an agent runtime and it is not a domain-analysis product. It is a
Finder/Codex-like workspace shell for real human users to inspect MoonBook
workspaces, inspect MoonFind-authored work, review MoonClaw artifacts, and
manage files without dropping into a terminal.

The implementation should stay pure MoonBit:

- MoonBit owns domain models, workspace contracts, adapters, and Rabbita UI.
- Rabbita provides the desktop web UI.
- A MoonBit local host process provides file and workspace APIs.
- `../tauri` is only a reference for desktop architecture concepts. MoonDesk
  must not contain Rust, Cargo, `src-tauri`, or Tauri runtime code.
- MoonBook owns durable book truth, MoonWiki functionality, and the Bookkeeper
  role that closes reviewed outcomes.
- MoonFind owns discovery and the desired capability graph. MoonDesk only
  presents its nodes for operator selection and inspection.
- MoonFlow validates, schedules, executes, reconciles, and recovers the durable
  work graph.
- MoonGate resolves exact capability and authority policy.
- MoonClaw is the sole agent runtime. MoonCode is a MoonClaw role/profile, not
  another runtime.
- MoonTown owns civic coordination and reviewable cross-book synthesis, not
  workflow execution.

Start here:

- [Documentation Guide](docs/README.md)
- [Product Plan](docs/PLAN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [UI Design](docs/UI_DESIGN.md)
- [MoonCode Workspace](docs/MOONCODE.md)
- [Reuse Map](docs/REUSE_MAP.md)
- [Roadmap](docs/ROADMAP.md)
- [Current Status](docs/STATUS.md)

## Current Status

MoonDesk currently has a pure MoonBit host plus a live Rabbita desk:

- Desk virtual filesystem, cross-book search, favorites, saved views, tags, recent
  context, markdown/html/json/image previews, raw links, scoped Finder reveal,
  and inbox note/import staging.
- MoonTown request ledger, standing-watch creation, town messages, live
  progress/events/review summaries, daemon tick dispatch, cadence summaries,
  calendar-like due-tick view, ICS export, outcome analytics, and daemon plus
  LaunchAgent lifecycle controls.
- MoonCode/MoonWiki switchable workspace shell. MoonWiki is the human-language
  projection of MoonBook-owned knowledge, and MoonCode is the book-scoped
  coding/chat role backed by MoonClaw runtime/session APIs.
- MoonFind-authored Work-graph inspection and composition. MoonDesk renders
  exact operation, schema, authority, claim, review, catalog, and validation
  evidence, then hands a dependency-closed selection to MoonFlow. Product
  inventory alone never creates an executable node.
- Reusable PDF Evidence Watch book creation. The wizard creates a
  `research-book` with source websites, cadence, notification rule, method page,
  `pdf-watch`/`pdf-analysis` skills, schemas, generated site placeholders, and
  a MoonTown standing-watch registration.
- Portable app-tool export for books that carry generated miniapps/tools.
- Lepusa-hosted macOS bundle creation with a bundled Lepusa runtime,
  supervised MoonDesk localhost sidecar, release/update metadata, DMG creation,
  and optional signing/notarization.

Domain-specific workflows are not part of MoonDesk core. They should live as
standalone product packs that publish typed operations and pack-owned
applications. MoonDesk can create, configure, host, inspect, and export them
through generic book, application, evidence, authority, and review interfaces.
Export produces a served `portable/app-tool/` bundle with local launch scripts
so generated JavaScript apps can run outside MoonDesk without being built into
the desktop shell. This keeps MoonDesk from hardcoding finance, media,
robotics, spatial, simulation, or other domain policy.

The validated MoonFind robotics reference contains 63 stages and 43 exact
operations across 11 domain products. MoonDesk does not carry a second copy of
that product list: it renders the published graph and a compatible
`moonflow.capability-catalog.v1`. MoonMini and MoonStat are not active graph
products. Publication, trading, and physical robot commands remain separately
authorized effects and are absent from the default robotics graph.

See [Current Status](docs/STATUS.md) for the honest completion picture.
MoonDesk is a usable local single-user Lepusa-hosted native-window alpha. Production
distribution still needs credentialed signing/notarization, update hosting,
clean-machine validation, and long-running reliability proof.

## Run Locally

Source builds use adjacent MoonLib, MoonLeaf, MoonEdit and pdflite checkouts.
Use the commits in the [workspace action](.github/actions/checkout-moonbit-workspace/action.yml).
MoonLeaf needs the repaired pdflite decoder to restore the previous font
after a PDF graphics state change. The two private dependencies require
read access. CI uses `MOONEDIT_CONTENTS_READ_TOKEN` and
`PDFLITE_CONTENTS_READ_TOKEN` respectively for MoonEdit and pdflite.

Build the UI:

```sh
npm --prefix ui/rabbita-desk run build
```

Serve MoonDesk against a MoonTown workspace:

```sh
moon run cmd/main -- serve <workspace-root> --ui ui/rabbita-desk/dist --port 4199
```

Desktop launch mode:

```sh
moon run cmd/main -- desktop <workspace-root> --ui ui/rabbita-desk/dist --port 4199
```

### LaTeX in Code

On macOS, build the sibling MoonStem project in `../moonstem` and set
`MOONSTEM_BIN` to its executable when starting MoonDesk. MoonDesk also
discovers the helper at `~/.local/bin/moonstem`. Install Tectonic or set
`MOONSTEM_TECTONIC` to its absolute executable path. Set
`MOONSTEM_TEXLIVE_ROOT` to use XeLaTeX with Biber or BibTeX through a macOS
TeX Live installation. A bundle that ships TeX Live can set this in its launcher.

Open your Book's main `.tex` file in Code. Save changes, then choose **Build
PDF** to preview and download the compiled document. Build errors appear
beside the editor and link to project files when line information is available.

Create a LaunchAgent template for login startup:

```sh
moon run cmd/main -- launch-agent <workspace-root> --out dist/app.vectie.moondesk.plist --port 4199
```

Install, remove, or inspect LaunchAgents:

```sh
moon run cmd/main -- install-agent <workspace-root> --service town
moon run cmd/main -- agent-status --service town
moon run cmd/main -- uninstall-agent --service town
```

Create a self-contained Lepusa native macOS app bundle:

```sh
moon run cmd/main -- bundle <workspace-root> --ui ui/rabbita-desk/dist --out dist --port 4199 --version 0.1.0 --channel local
```

Create release artifacts, update metadata, and optionally notarize with an
Apple keychain profile:

```sh
moon run cmd/main -- release <workspace-root> --ui ui/rabbita-desk/dist --out dist --port 4199 --notary-profile <profile>
```

For a fresh, immutable unsigned preview with portable manifests, release notes,
sorted checksums, and read-only verification:

```sh
sh scripts/preview_release.sh \
  --version 0.1.0-preview.4 \
  --notes docs/releases/0.1.0-preview.4.md \
  --out /absolute/fresh/path/moondesk-0.1.0-preview.4
```

See [`docs/RELEASE_PROCESS.md`](docs/RELEASE_PROCESS.md) for the version policy,
artifact contract, verifier exits, unsigned boundary, and remote evidence gate.

Browser dev mode opens at:

```text
http://127.0.0.1:4199/
```

## Optional MoonTown Service

MoonDesk can browse and edit a workspace without sibling source checkouts.
Starting or ticking the MoonTown daemon is optional and requires an explicit
MoonSuite product-home descriptor at
`.moonsuite/products/moontown/service.json`:

```json
{
  "kind": "moondesk-town-service.v1",
  "cwd": "/absolute/path/to/moontown-runtime",
  "daemon": {
    "command": "/usr/local/bin/moontown",
    "args": ["daemon", "run"]
  },
  "tick": {
    "command": "/usr/local/bin/moontown",
    "args": ["daemon", "tick"]
  }
}
```

Without that file, daemon start/tick and town LaunchAgent creation return
`not-configured` instead of assuming the workspace is a MoonTown source tree.

MoonCode launches MoonClaw from a MoonDesk-managed service descriptor at
`.moonsuite/products/moonclaw/service.json` (legacy `cwd` / `daemon.command`
fields are rejected for security):

```json
{
  "kind": "moondesk-moonclaw-service.v1",
  "version": "0.1.7-acp.5"
}
```

Without that file or env override, MoonDesk can still report an already-running
MoonClaw daemon from its daemon-info file, but it will not discover, build, or
launch a sibling or home-directory MoonClaw source checkout.

Useful checks:

```sh
moon check
moon test
moon info
moon fmt
(cd ui/rabbita-desk && moon check --target js)
npm --prefix ui/rabbita-desk run build
```

Local data exploration also supports [lookup enrichment](docs/TABLE_LOOKUP.md):
match saved orders or records to a reference table, inspect unmatched keys,
and download the combined CSV/XLSX without modifying either source.

You can also [combine saved table rows](docs/TABLE_APPEND.md) across CSV, TSV,
JSON, JSONL and XLSX inputs, aligning headers and retaining source row context
in a downloadable CSV/XLSX.
