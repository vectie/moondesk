///|
fn validate_arguments() -> Unit {
  if (!truth(base_url) || !truth(cdp_port)) || !truth(fixture_root) {
    ignore(
      throw_error(
        construct(global("Error"), [
          add(
            add(
              value(
                "usage: desk_mode_browser_smoke.mjs <base-url> <cdp-port> <fixture-root> ",
              ),
              value(
                "[full|empty|accessibility|phase8-layout|screen-reader|capability|capability-responsive|capability-scale|",
              ),
            ),
            value(
              "keyboard-transients|phase7-editing|editor-ui|quickstart-before-restart|quickstart-after-restart]",
            ),
          ),
        ]),
      ),
    )
  }
}
