///|
/// ui/rabbita-desk/moonleaf-word-worker.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.put(
    @bridge.global("self"),
    "onmessage",
    @bridge.value((arg_0 : @bridge.V) => {
      let group_85 : @bridge.V = arg_0
      let v_data : @bridge.V = @bridge.get(group_85, "data")
      let v_scene : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "read_word"),
        [@bridge.construct(@bridge.global("Uint8Array"), [v_data])],
      )
      @bridge.call(@bridge.global("self"), "postMessage", [
        @bridge.alternative(v_scene, () => @bridge.null_value),
      ])
      |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.object([])
}
