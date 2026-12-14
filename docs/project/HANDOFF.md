# MoonDesk Engineering Handoff

This guide collects the entry points, verification commands, and operational constraints for working in `vectie/moondesk`. Detailed chronological pitfall records and incident resolutions live in the root [HANDOFF.md](../../HANDOFF.md), which should be read alongside [AGENTS.md](../../AGENTS.md) before starting changes.

For product boundaries and current release gates, start with the [Product Contract](../PRODUCT_CONTRACT.md), [Architecture](../ARCHITECTURE.md), [Documentation Guide](../README.md), and [Current Status](../STATUS.md).

## Entry Points

- `cmd/main/`: Primary CLI and local host binary (`serve`, `desktop`, `bundle`, `release`, `launch-agent`, `install-agent`, `agent-status`, `uninstall-agent`). Helper binaries under `cmd/pptx_from_pages/` and `cmd/pptx_to_pdf/` handle presentation export tasks.
- `core/`: Shared domain DTOs, workspace contracts, and capability-catalog structures.
- `host/` and `adapters/`: Local HTTP server, file APIs, and bridges to MoonBook, MoonTown, MoonFlow, MoonGate, and MoonClaw.
- `internal/mooncore/`, `internal/moonwiki/`, and `internal/mooncode/`: Reusable JSON/transcript helpers, VFS and book-pattern logic, and canonical MoonCode conversation and stream contracts.
- `mooncode/`, `packapp/`, and `packstudio/`: Code-mode session bridging, product-pack discovery, same-origin hosting, and portable `portable/app-tool/` export.
- `desktop/` and `packaging/`: Lepusa native macOS WebView integration and app bundle assembly.
- `ui/rabbita-desk/` and `ui/desk-web/`: Rabbita frontend sources, Vite build config, MoonLeaf worker entries, and web utility packages.
- `scripts/`: Validation gates (`validate.sh`), unsigned preview release builder (`preview_release.sh`), and desktop/API smoke scripts.

## Build and Run Commands

Build the Rabbita UI bundle before serving or packaging:

```sh
npm --prefix ui/rabbita-desk run build
```

Run the local HTTP host or desktop window against a MoonSuite workspace:

```sh
moon run cmd/main -- serve <workspace-root> --ui ui/rabbita-desk/dist --port 4199
moon run cmd/main -- desktop <workspace-root> --ui ui/rabbita-desk/dist --port 4199
```

Create a local Lepusa macOS app bundle or unsigned preview release:

```sh
moon run cmd/main -- bundle <workspace-root> --ui ui/rabbita-desk/dist --out dist --port 4199 --version 0.1.0 --channel local
sh scripts/preview_release.sh \
  --version 0.1.0-preview.4 \
  --notes docs/releases/0.1.0-preview.4.md \
  --out /absolute/fresh/path/moondesk-0.1.0-preview.4
```

Release artifact contracts and verifier exit codes are documented in [RELEASE_PROCESS.md](../RELEASE_PROCESS.md).

## Verification Commands

Use focused checks while iterating and run the repository gates before finishing:

```sh
moon check
moon test
moon info
moon fmt
(cd ui/rabbita-desk && moon check --target js)
npm --prefix ui/rabbita-desk run build
```

Canonical Phase 0 validation scripts run from any working directory:

```sh
/Volumes/Vectie/Codespace/moondesk/scripts/validate.sh fast
/Volumes/Vectie/Codespace/moondesk/scripts/validate.sh full
```

Notice that `validate.sh full` runs the production build and can modify tracked generated `dist` files, so avoid running `full` in a dirty worktree. To enable the cross-repo core boundary check inside `validate.sh full`, set `MOONCLAW_ROOT`, `MOONBOOK_ROOT`, and `MOONTOWN_ROOT` together.

When touching MoonLeaf workers or PDF/Word browser previews, run the worker and bundle checks from `ui/rabbita-desk`:

```sh
npm --prefix ui/rabbita-desk run test:moonleaf
npm --prefix ui/rabbita-desk run test:bundle
```

For `pdflite` font-decoder checks across both outer workspaces:

```sh
moon test --target native ../moonleaf/pdf_text
moon -C ui/rabbita-desk test --target js ../../../moonleaf/pdf_text
```

## Operational and Development Notes

- Keep domain models, host APIs, adapters, and UI in MoonBit and Rabbita. Do not introduce Rust, Cargo, or Tauri runtime code.
- Fresh workspaces default to `~/moonsuite`. Standard user-facing file views hide `.moonsuite` and `.tmp` unless an internal or debug surface explicitly requests them.
- MoonTown and MoonClaw daemons are optional. Starting or ticking them requires `.moonsuite/products/moontown/service.json` or `.moonsuite/products/moonclaw/service.json` (or `MOONCLAW_ROOT` for local MoonClaw development). Without those descriptors, MoonDesk returns `not-configured` and never scans sibling source checkouts.
- LaTeX builds in Code mode expect `MOONSTEM_BIN` (or `~/.local/bin/moonstem`) along with `MOONSTEM_TECTONIC` or `MOONSTEM_TEXLIVE_ROOT` on macOS.
- Root `moon.work` and `ui/rabbita-desk/moon.work` both pin the patched `pdflite 0.3.6` module needed by MoonLeaf `0.1.54`. Keep both manifests aligned because nested workspaces do not inherit outer overrides automatically.
- Rabbita 0.17 coalesces paints onto animation frames, which can stall in covered macOS WebViews. Route startup, Rabbita paints, and Code restoration through the shared workspace frame scheduler, and key main content containers by destination.
- Record newly discovered bugs, WebKit quirks, and verification caveats in [../../HANDOFF.md](../../HANDOFF.md) so the full incident timeline stays in one place.
