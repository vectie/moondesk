# MoonDesk browser and Node sources

Each package with a `module.json` descriptor owns one browser script, ESM
entry, command-line utility, or test. Edit its MoonBit sources. The descriptor
records import names, exports, the destination and any lazy chunks or workers.
The linker compiles packages in release mode, checks the output paths and
writes standard module declarations at the original entry points.

From the repository root run

```sh
moon -C ui/desk-web fmt
moon -C ui/desk-web info --target js
moon run scripts/build-web.mbtx
moon run scripts/build-web.mbtx -- --check
node --test scripts/*.test.mjs
cd ui/rabbita-desk
moon test main --target js
npm run build
node --test *.test.mjs
```

Both `npm run dev` and `npm run build` regenerate entries. Commit the generated
files with source changes so the native sidecar, packaged desktop and Node
commands can run from a fresh checkout. MoonWiki embeds the login, preview
and artifact scripts from `pages/` during native compilation. Replacement
slots consume exactly one script-safe JSON value each. Keep their realm
tests in `host_pages_test_mjs` in sync.

The `bridge` package adapts Rabbita values, optional calls, callbacks, host
exceptions and Promises. `pickers` is shared with the app. Entries with a
separate generated initializer can be constructed with isolated DOM globals
and instance-local observers in tests. Production uses the default globals.
Playwright probes are compiled as self-contained functions because Chromium
executes them separately from the Node test driver.

The independent desktop smoke driver has its own compiler in
`scripts/desk_mode_browser_smoke/`. Run `moon run build.mbtx` in that directory
after edits and `moon run build.mbtx -- --check` to verify it. Its launcher
uses the generated `scripts/desk_browser_fixture.mjs` for synthetic workspace
authorization, daemon status and keyboard matrix checks.

For optional Chrome worker coverage, supply Playwright via Node's standard
module resolution or `NODE_PATH`. Run `npm run test:moonleaf-browser` from
`ui/rabbita-desk` after building. The test uses an offline browser context.

The standalone artifact editor is compiled from standalone_artifact/main.mbt
and passed to the exporter as data by the web linker. Rebuilding the exported
HTML in the browser preserves the full program and escapes every less-than
character in the state. Run the offline reopen test from ui/rabbita-desk with
`node --test host-pages.test.mjs workspace-results-runtime.test.mjs`.
