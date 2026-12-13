///|
/// ui/rabbita-desk/column-resize-control.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "horizontal dividers drag vertically, use up/down keys, and expose height reset",
    ),
    @bridge.value(() => {
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value("<main></main>"),
          @bridge.object([("url", @bridge.value("http://localhost/"))]),
        ],
      )
      let group_345 : @bridge.V = v_dom
      let v_window : @bridge.V = @bridge.get(group_345, "window")
      let v_doc : @bridge.V = @bridge.get(v_window, "document")
      let mut v_height : @bridge.V = @bridge.value(120)
      let mut v_frame : @bridge.V = @bridge.missing
      let mut v_saves : @bridge.V = @bridge.value(0)
      @bridge.put(
        v_window,
        "requestAnimationFrame",
        @bridge.value((v_callback : @bridge.V) => {
          ({
            v_frame = v_callback
            v_frame
          })
          |> ignore
          return @bridge.value(1)
        }),
      )
      |> ignore
      @bridge.put(
        v_window,
        "cancelAnimationFrame",
        @bridge.value(() => {
          ({
            v_frame = @bridge.null_value
            v_frame
          })
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.get(@bridge.get(v_window, "HTMLElement"), "prototype"),
        "setPointerCapture",
        @bridge.value(() => @bridge.missing),
      )
      |> ignore
      let v_control : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createColumnResizeControl"),
        [
          v_doc,
          @bridge.object([
            ("id", @bridge.value("rows")),
            ("label", @bridge.value("Resize rows")),
            ("controls", @bridge.value("test-pane")),
            ("orientation", @bridge.value(() => @bridge.value("horizontal"))),
            (
              "bounds",
              @bridge.value(() => {
                @bridge.list([@bridge.value(60), @bridge.value(300)])
              }),
            ),
            ("value", @bridge.value(() => { return v_height })),
            (
              "change",
              @bridge.value((v_value : @bridge.V) => {
                ({
                  v_height = v_value
                  v_height
                })
                |> ignore
                @bridge.missing
              }),
            ),
            (
              "reset",
              @bridge.value(() => {
                ({
                  v_height = @bridge.value(120)
                  v_height
                })
                |> ignore
                @bridge.missing
              }),
            ),
            (
              "persist",
              @bridge.value(() => {
                let prior = v_saves
                ({
                  v_saves = @bridge.add(v_saves, @bridge.value(1))
                  v_saves
                })
                |> ignore
                prior
              }),
            ),
            (
              "rect",
              @bridge.value(() => {
                @bridge.object([
                  ("left", @bridge.value(0)),
                  ("y", v_height),
                  ("width", @bridge.value(500)),
                ])
              }),
            ),
          ]),
        ],
      )
      {
        let outcome = @bridge.attempt(() => {
          let v_handle : @bridge.V = @bridge.call(v_doc, "querySelector", [
            @bridge.value("[role=\"separator\"]"),
          ])
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_handle, "getAttribute", [
              @bridge.value("aria-orientation"),
            ]),
            @bridge.value("horizontal"),
          ])
          |> ignore
          let v_pointer : @bridge.V = @bridge.value((
            v_type : @bridge.V,
            v_y : @bridge.V,
          ) => {
            let v_event : @bridge.V = @bridge.construct(
              @bridge.get(v_window, "Event"),
              [
                v_type,
                @bridge.object([
                  ("bubbles", @bridge.value(true)),
                  ("cancelable", @bridge.value(true)),
                ]),
              ],
            )
            @bridge.call(@bridge.global("Object"), "assign", [
              v_event,
              @bridge.object([
                ("clientX", @bridge.value(250)),
                ("clientY", v_y),
                ("pointerId", @bridge.value(1)),
                ("button", @bridge.value(0)),
              ]),
            ])
            |> ignore
            @bridge.call(v_handle, "dispatchEvent", [v_event]) |> ignore
            @bridge.missing
          })
          @bridge.invoke(v_pointer, [
            @bridge.value("pointerdown"),
            @bridge.value(120),
          ])
          |> ignore
          @bridge.invoke(v_pointer, [
            @bridge.value("pointermove"),
            @bridge.value(180),
          ])
          |> ignore
          @bridge.invoke(v_frame, []) |> ignore
          @bridge.invoke(v_pointer, [
            @bridge.value("pointerup"),
            @bridge.value(180),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_height,
            @bridge.value(180),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_saves,
            @bridge.value(1),
          ])
          |> ignore
          @bridge.call(v_handle, "dispatchEvent", [
            @bridge.construct(@bridge.get(v_window, "KeyboardEvent"), [
              @bridge.value("keydown"),
              @bridge.object([
                ("key", @bridge.value("ArrowUp")),
                ("cancelable", @bridge.value(true)),
              ]),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_height,
            @bridge.value(164),
          ])
          |> ignore
          @bridge.call(v_handle, "click", []) |> ignore
          @bridge.call(v_handle, "click", []) |> ignore
          let v_buttons : @bridge.V = @bridge.call(v_doc, "querySelectorAll", [
            @bridge.value("button"),
          ])
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(v_buttons, @bridge.text(@bridge.value(1))),
              "textContent",
            ),
            @bridge.value("Taller"),
          ])
          |> ignore
          @bridge.call(
            @bridge.get(v_buttons, @bridge.text(@bridge.value(1))),
            "click",
            [],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_height,
            @bridge.value(196),
          ])
          |> ignore
          @bridge.call(
            @bridge.get(v_buttons, @bridge.text(@bridge.value(2))),
            "click",
            [],
          )
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_height,
            @bridge.value(120),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_handle, "style"), "width"),
            @bridge.value("500px"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(
              @bridge.get(@bridge.get(v_doc, "body"), "classList"),
              "contains",
              [@bridge.value("is-resizing-workspace-row")],
            ),
            @bridge.value(false),
          ])
          |> ignore
          None
        })
        @bridge.call(v_control, "dispose", []) |> ignore
        @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
        match outcome {
          Ok(_) => ()
          Err(cause) => @bridge.throw_error(cause) |> ignore
        }
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
