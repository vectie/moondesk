# Desk browser smoke runner

The original command-line entry point is the compiled Node executable
`../desk_mode_browser_smoke.mjs`. Edit the MoonBit code here and rebuild
before running the shell harness. Node 24 and Chrome were used for validation.

Run these commands from this directory. The build writes the compiler's
browser module and entry function into ignored `driver/*.generated.mbt`
inputs before compiling the Node program. Run it first on a fresh checkout.

```sh
moon run build.mbtx
moon fmt --check
moon check --target js
moon test --target js
moon run build.mbtx -- --check
```

The final command recompiles both packages and compares the executable
byte for byte. The MoonBit compiler version affects these bytes. This
version was built with Moon 0.1.20261126.

`driver/` owns scenario flow, assertions, screenshots, fixture I/O and
Chrome DevTools Protocol requests. `page/` implements the DOM and
accessibility probes. Their numeric identifiers are private to the two
packages. Add a matching dispatch case when adding a probe. Each call
passes values over the protocol as structured arguments. Only the
compiled browser program and its dispatch entry are sent as source.
`bridge/` provides host values through Rabbita bindings.

To exercise the protocol against an isolated headless Chrome instance,
set `MOONDESK_FIXTURE_CDP_PORT` to its loopback debugging port for
`moon test --target js`. The browser test opens a new blank tab with an
inert document, validates input, pointer, focus, accessibility and scaling,
then closes that tab. Without this setting the protocol test returns
early. It needs no workspace, server, provider or model.

The product smoke scenarios continue to use `scripts/desk_mode_browser_smoke.sh`
from the repository root. Some require a configured MoonClaw daemon.
