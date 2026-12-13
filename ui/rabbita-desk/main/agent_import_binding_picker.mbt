///|
#cfg(target="js")
fn browser_pick_agent_binding() -> @js.Promise[@js.Value] {
  @pickers.browser_pick_agent_binding(@bridge.global("globalThis")).cast()
}
