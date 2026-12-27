///|
/// ui/rabbita-desk/workspace-frame.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_windows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_input_grace : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_watch_window : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request_workspace_frame : Ref[@bridge.V] = Ref(@bridge.missing)
  v_watch_window.val = @bridge.value((v_win : @bridge.V) => {
    let v_doc : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_input_until : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_update : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_input : Ref[@bridge.V] = Ref(@bridge.missing)
    v_update.val = @bridge.value(() => {
      let v_active : @bridge.V = @bridge.alternative(
        @bridge.value(!@bridge.truth(@bridge.get(v_doc.val, "hidden"))),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.call(@bridge.get(v_win, "performance"), "now", []),
              v_input_until.val,
              "<",
            ),
          )
        },
      )
      for item_664 in @bridge.entries(v_pending.val) {
        let v_schedule : @bridge.V = item_664
        @bridge.invoke(v_schedule, [v_active]) |> ignore
      }
      @bridge.missing
    })
    v_on_input.val = @bridge.value(() => {
      ({
        v_input_until.val = @bridge.add(
          @bridge.call(@bridge.get(v_win, "performance"), "now", []),
          v_input_grace.val,
        )
        v_input_until.val
      })
      |> ignore
      if @bridge.truth(@bridge.get(v_doc.val, "hidden")) {
        @bridge.invoke(v_update.val, []) |> ignore
      }
      @bridge.missing
    })
    v_doc.val = @bridge.get(v_win, "document")
    v_pending.val = @bridge.construct(@bridge.global("Set"), [])
    v_input_until.val = @bridge.value(0)
    @bridge.call(v_doc.val, "addEventListener", [
      @bridge.value("visibilitychange"),
      v_update.val,
    ])
    |> ignore
    @bridge.call(v_win, "addEventListener", [
      @bridge.value("pageshow"),
      v_update.val,
    ])
    |> ignore
    @bridge.call(v_win, "addEventListener", [
      @bridge.value("focus"),
      v_update.val,
    ])
    |> ignore
    @bridge.call(v_doc.val, "addEventListener", [
      @bridge.value("click"),
      v_on_input.val,
      @bridge.value(true),
    ])
    |> ignore
    @bridge.call(v_doc.val, "addEventListener", [
      @bridge.value("keydown"),
      v_on_input.val,
      @bridge.value(true),
    ])
    |> ignore
    // WKWebView can withhold frames well past the last input. A new
    // conversation snapshot needs the same one-shot deadline as a click.
    // There is no timer between updates when the window is covered.
    @bridge.call(v_doc.val, "addEventListener", [
      @bridge.value("moondesk:conversation-changed"),
      v_on_input.val,
    ])
    |> ignore
    let v_state : @bridge.V = @bridge.object([
      ("pending", v_pending.val),
      ("update", v_update.val),
    ])
    @bridge.call(v_windows.val, "set", [v_win, v_state]) |> ignore
    return v_state
  })
  v_request_workspace_frame.val = @bridge.value((
    v_win : @bridge.V,
    v_paint : @bridge.V,
  ) => {
    let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_timer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_finish : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_schedule : Ref[@bridge.V] = Ref(@bridge.missing)
    v_finish.val = @bridge.value((v_time : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_pending.val, "delete", [v_schedule.val]),
            ),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.call(v_win, "clearTimeout", [v_timer.val]) |> ignore
      @bridge.invoke(v_paint, [v_time]) |> ignore
      @bridge.missing
    })
    v_schedule.val = @bridge.value((v_active : @bridge.V) => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_active))) {
        @bridge.call(v_win, "clearTimeout", [v_timer.val]) |> ignore
        ({
          v_timer.val = @bridge.missing
          v_timer.val
        })
        |> ignore
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_timer.val, @bridge.missing)),
        ) {
        ({
          v_timer.val = @bridge.call(v_win, "setTimeout", [
            @bridge.value(() => {
              @bridge.call(v_win, "cancelAnimationFrame", [v_frame.val])
              |> ignore
              @bridge.invoke(v_finish.val, [
                @bridge.call(@bridge.get(v_win, "performance"), "now", []),
              ])
              |> ignore
              @bridge.missing
            }),
            // WKWebView can keep running timers for hundreds of milliseconds
            // between display callbacks. Commit pending visible work after
            // two missed 60 Hz frames. Keep the slower background fallback.
            @bridge.value(
              if @bridge.truth(
                  @bridge.get(@bridge.get(v_win, "document"), "hidden"),
                ) {
                120
              } else {
                40
              },
            ),
          ])
          v_timer.val
        })
        |> ignore
      }
      @bridge.missing
    })
    let group_1340 : @bridge.V = @bridge.or_else(
      @bridge.call(v_windows.val, "get", [v_win]),
      () => @bridge.invoke(v_watch_window.val, [v_win]),
    )
    v_pending.val = @bridge.get(group_1340, "pending")
    let v_update : @bridge.V = @bridge.get(group_1340, "update")
    v_timer.val = @bridge.missing
    v_frame.val = @bridge.call(v_win, "requestAnimationFrame", [v_finish.val])
    @bridge.call(v_pending.val, "add", [v_schedule.val]) |> ignore
    @bridge.invoke(v_update, []) |> ignore
    return v_frame.val
  })
  v_windows.val = @bridge.construct(@bridge.global("WeakMap"), [])
  v_input_grace.val = @bridge.value(3000)
  @bridge.object([("requestWorkspaceFrame", v_request_workspace_frame.val)])
}
