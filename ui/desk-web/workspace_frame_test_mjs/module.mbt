///|
/// ui/rabbita-desk/workspace-frame.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  v_fixture.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_hidden : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.value(false)
    })
    let v_doc : @bridge.V = @bridge.call(@bridge.global("Object"), "assign", [
      @bridge.construct(@bridge.global("EventTarget"), []),
      @bridge.object([("hidden", v_hidden)]),
    ])
    let v_timers : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let delays = @bridge.list([])
    let v_paints : @bridge.V = @bridge.list([])
    let mut v_serial : @bridge.V = @bridge.value(0)
    let mut v_callback : @bridge.V = @bridge.missing
    let mut v_cancelled : @bridge.V = @bridge.missing
    let v_win : @bridge.V = @bridge.call(@bridge.global("Object"), "assign", [
      @bridge.construct(@bridge.global("EventTarget"), []),
      @bridge.object([
        ("document", v_doc),
        (
          "performance",
          @bridge.object([("now", @bridge.value(() => @bridge.value(123)))]),
        ),
        (
          "requestAnimationFrame",
          @bridge.value((v_fn : @bridge.V) => {
            ({
              v_callback = v_fn
              v_callback
            })
            |> ignore
            return @bridge.value(7)
          }),
        ),
        (
          "cancelAnimationFrame",
          @bridge.value((v_id : @bridge.V) => {
            ({
              v_cancelled = v_id
              v_cancelled
            })
            |> ignore
            @bridge.missing
          }),
        ),
        (
          "setTimeout",
          @bridge.value((v_fn : @bridge.V, delay : @bridge.V) => {
            @bridge.call(delays, "push", [delay]) |> ignore
            @bridge.call(v_timers, "set", [
              {
                v_serial = @bridge.add(v_serial, @bridge.value(1))
                v_serial
              },
              v_fn,
            ])
            |> ignore
            return v_serial
          }),
        ),
        (
          "clearTimeout",
          @bridge.value((v_id : @bridge.V) => {
            @bridge.call(v_timers, "delete", [v_id]) |> ignore
            @bridge.missing
          }),
        ),
      ]),
    ])
    @bridge.invoke(@bridge.get(bindings, "requestWorkspaceFrame"), [
      v_win,
      @bridge.value((v_time : @bridge.V) => {
        @bridge.call(v_paints, "push", [v_time])
      }),
    ])
    |> ignore
    return @bridge.object([
      ("win", v_win),
      ("doc", v_doc),
      ("paints", v_paints),
      ("timers", v_timers),
      ("delays", delays),
      ("callback", v_callback),
      ("cancelled", @bridge.value(() => { return v_cancelled })),
      (
        "expire",
        @bridge.value(() => {
          for item_784 in @bridge.entries(v_timers) {
            let group_795 : @bridge.V = item_784
            let v_id : @bridge.V = @bridge.get(group_795, "0")
            let v_fn : @bridge.V = @bridge.get(group_795, "1")
            @bridge.call(v_timers, "delete", [v_id]) |> ignore
            @bridge.invoke(v_fn, []) |> ignore
          }
          @bridge.missing
        }),
      ),
      (
        "visible",
        @bridge.value((v_value : @bridge.V) => {
          @bridge.put(v_doc, "hidden", @bridge.value(!@bridge.truth(v_value)))
          |> ignore
          @bridge.call(v_doc, "dispatchEvent", [
            @bridge.construct(@bridge.global("Event"), [
              @bridge.value("visibilitychange"),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "visible work has a short deadline and hidden work waits for activity",
    ),
    @bridge.value(() => {
      let visible = @bridge.invoke(v_fixture.val, [])
      let hidden = @bridge.invoke(v_fixture.val, [@bridge.value(true)])
      let check = fn(f, expected) {
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(f, "delays"),
          @bridge.list(expected),
        ])
        |> ignore
      }
      check(visible, [@bridge.value(40)])
      check(hidden, [])
      @bridge.call(@bridge.get(hidden, "doc"), "dispatchEvent", [
        @bridge.construct(@bridge.global("Event"), [@bridge.value("keydown")]),
      ])
      |> ignore
      check(hidden, [@bridge.value(120)])
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("normal paint clears the deadline and cannot be woken again"),
    @bridge.value(() => {
      let v_f : @bridge.V = @bridge.invoke(v_fixture.val, [])
      let v_stale_timer : @bridge.V = @bridge.get(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(@bridge.get(v_f, "timers"), "values", []),
            ]),
          ]),
        ),
        @bridge.text(@bridge.value(0)),
      )
      @bridge.call(v_f, "callback", [@bridge.value(17)]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_f, "timers"), "size"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_f, "visible", [@bridge.value(false)]) |> ignore
      @bridge.call(v_f, "visible", [@bridge.value(true)]) |> ignore
      @bridge.call(@bridge.get(v_f, "win"), "dispatchEvent", [
        @bridge.construct(@bridge.global("Event"), [@bridge.value("pageshow")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_f, "doc"), "dispatchEvent", [
        @bridge.construct(@bridge.global("Event"), [@bridge.value("keydown")]),
      ])
      |> ignore
      @bridge.invoke(v_stale_timer, []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_f, "paints"),
        @bridge.list([@bridge.value(17)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_f, "timers"), "size"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "an occluded WebView stays idle and recovers a suspended paint once on return",
    ),
    @bridge.value(() => {
      let v_f : @bridge.V = @bridge.invoke(v_fixture.val, [])
      @bridge.call(v_f, "visible", [@bridge.value(false)]) |> ignore
      @bridge.call(v_f, "expire", []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_f, "paints"),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(v_f, "visible", [@bridge.value(true)]) |> ignore
      @bridge.call(@bridge.get(v_f, "win"), "dispatchEvent", [
        @bridge.construct(@bridge.global("Event"), [@bridge.value("pageshow")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_f, "win"), "dispatchEvent", [
        @bridge.construct(@bridge.global("Event"), [@bridge.value("focus")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_f, "timers"), "size"),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(v_f, "expire", []) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_f, "cancelled", []),
        @bridge.value(7),
      ])
      |> ignore
      @bridge.call(v_f, "callback", [@bridge.value(170)]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_f, "paints"),
        @bridge.list([@bridge.value(123)]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "input and live conversation snapshots release a pending paint while WebKit reports hidden",
    ),
    @bridge.value(() => {
      for
        item_1866 in @bridge.entries(
          @bridge.list([
            @bridge.value("keydown"),
            @bridge.value("click"),
            @bridge.value("moondesk:conversation-changed"),
          ]),
        ) {
        let v_type : @bridge.V = item_1866
        let v_f : @bridge.V = @bridge.invoke(v_fixture.val, [
          @bridge.value(true),
        ])
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_f, "timers"), "size"),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.call(@bridge.get(v_f, "doc"), "dispatchEvent", [
          @bridge.construct(@bridge.global("Event"), [v_type]),
        ])
        |> ignore
        @bridge.call(v_f, "expire", []) |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_f, "paints"),
          @bridge.list([@bridge.value(123)]),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "the first input after an idle period wakes the paint it creates, then expires",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        for
          item_2176 in @bridge.entries(
            @bridge.list([@bridge.value("click"), @bridge.value("keydown")]),
          ) {
          let v_type : @bridge.V = item_2176
          let v_f : @bridge.V = @bridge.checked_invoke(v_fixture.val, [])
          @bridge.checked_call(v_f, "callback", [@bridge.value(17)]) |> ignore
          @bridge.checked_call(v_f, "visible", [@bridge.value(false)]) |> ignore
          @bridge.checked_call(@bridge.get(v_f, "doc"), "dispatchEvent", [
            @bridge.checked_construct(@bridge.global("Event"), [v_type]),
          ])
          |> ignore
          @bridge.resolve(
            @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
          )
          |> ignore
          @bridge.checked_invoke(
            @bridge.get(bindings, "requestWorkspaceFrame"),
            [
              @bridge.get(v_f, "win"),
              @bridge.value((v_time : @bridge.V) => {
                @bridge.call(@bridge.get(v_f, "paints"), "push", [v_time])
              }),
            ],
          )
          |> ignore
          @bridge.checked_call(v_f, "expire", []) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(v_f, "paints"),
            @bridge.list([@bridge.value(17), @bridge.value(123)]),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_f, "win"), "performance"),
            "now",
            @bridge.value(() => @bridge.value(1100)),
          )
          |> ignore
          @bridge.checked_invoke(
            @bridge.get(bindings, "requestWorkspaceFrame"),
            [
              @bridge.get(v_f, "win"),
              @bridge.value((v_time : @bridge.V) => {
                @bridge.call(@bridge.get(v_f, "paints"), "push", [v_time])
              }),
            ],
          )
          |> ignore
          @bridge.checked_call(v_f, "expire", []) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(v_f, "paints"),
            @bridge.list([
              @bridge.value(17),
              @bridge.value(123),
              @bridge.value(1100),
            ]),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_f, "win"), "performance"),
            "now",
            @bridge.value(() => @bridge.value(4100)),
          )
          |> ignore
          @bridge.checked_invoke(
            @bridge.get(bindings, "requestWorkspaceFrame"),
            [
              @bridge.get(v_f, "win"),
              @bridge.value((v_time : @bridge.V) => {
                @bridge.call(@bridge.get(v_f, "paints"), "push", [v_time])
              }),
            ],
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_f, "timers"), "size"),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.checked_call(v_f, "visible", [@bridge.value(true)]) |> ignore
          @bridge.checked_call(v_f, "expire", []) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(v_f, "paints"),
            @bridge.list([
              @bridge.value(17),
              @bridge.value(123),
              @bridge.value(1100),
              @bridge.value(4100),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
