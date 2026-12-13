///|
/// ui/rabbita-desk/moonleaf-pdf-worker.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.put(
    @bridge.global("self"),
    "onmessage",
    @bridge.value((arg_0 : @bridge.V) => {
      let group_94 : @bridge.V = arg_0
      let v_data : @bridge.V = @bridge.get(group_94, "data")
      let group_107 : @bridge.V = @bridge.get(group_94, "ports")
      let v_port : @bridge.V = @bridge.get(group_107, "0")
      {
        defer @bridge.call(v_port, "close", []) |> ignore
        match
          @bridge.attempt(() => {
            @bridge.call(v_port, "postMessage", [
              if @bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("Uint8Array"), "prototype"),
                    "isPrototypeOf",
                    [v_data],
                  ),
                ) {
                @bridge.invoke(@bridge.get(bindings, "open_pdf"), [v_data])
              } else {
                @bridge.invoke(@bridge.get(bindings, "render_pdf"), [v_data])
              },
            ])
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) =>
            @bridge.call(v_port, "postMessage", [@bridge.null_value]) |> ignore
        }
      }
      @bridge.missing
    }),
  )
  |> ignore
  @bridge.object([])
}
