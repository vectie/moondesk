///|
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.object([
    ("pickAgent", @bridge.value(@pickers.browser_pick_agent_package)),
    ("pickBinding", @bridge.value(@pickers.browser_pick_agent_binding)),
  ])
}
