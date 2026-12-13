///|
/// ui/rabbita-desk/fixtures/moonleaf/preload.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__ : @bridge.V = @bridge.value((v_load : @bridge.V) => {
    @bridge.invoke(v_load, [])
  })
  @bridge.object([("_", v__)])
}
