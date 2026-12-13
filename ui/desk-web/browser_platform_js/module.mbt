///|
/// Vite replaces MoonBit's Node process check with this dependency in browser chunks.
fn browser_windows() -> Bool {
  let nav = @bridge.global("navigator")
  if !@bridge.present(nav) {
    return false
  }
  let agent = @bridge.get(nav, "userAgent")
  let platform = if @bridge.truth(agent) {
    agent
  } else {
    @bridge.get(nav, "platform")
  }
  @bridge.present(platform) &&
  @bridge.text(platform).to_lower().contains("windows")
}

///|
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.object([("moonDeskBrowserWindows", @bridge.value(browser_windows))])
}
