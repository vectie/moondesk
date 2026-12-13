///|
/// ui/rabbita-desk/fixtures/boolean.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.put(
    @bridge.global("globalThis"),
    "__moondeskBooleanProbe",
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.object([
        ("ok", @bridge.value(true)),
        ("running", @bridge.value(false)),
        ("files", @bridge.list([])),
      ]),
    ]),
  )
  |> ignore
  @bridge.object([])
}
