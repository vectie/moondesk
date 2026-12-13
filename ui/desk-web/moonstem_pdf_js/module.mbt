///|
/// ui/rabbita-desk/moonstem-pdf.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_load_pdf : Ref[@bridge.V] = Ref(@bridge.missing)
  // transfers the original bytes once and requests one page at a time.
  v_load_pdf.val = @bridge.value((v_data : @bridge.V) => {
    let v_worker : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_closed : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_close : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_promise : Ref[@bridge.V] = Ref(@bridge.missing)
    v_close.val = @bridge.value(() => {
      if @bridge.truth(v_closed.val) {
        return @bridge.missing
      }
      ({
        v_closed.val = @bridge.value(true)
        v_closed.val
      })
      |> ignore
      @bridge.call(v_worker.val, "terminate", []) |> ignore
      for item_463 in @bridge.entries(v_pending.val) {
        let v_cancel : @bridge.V = item_463
        @bridge.invoke(v_cancel, []) |> ignore
      }
      @bridge.missing
    })
    v_request.val = @bridge.value((v_value : @bridge.V) => {
      if @bridge.truth(v_closed.val) {
        return @bridge.call(@bridge.global("Promise"), "reject", [
          @bridge.invoke(@bridge.global("Error"), [@bridge.value("PDF closed")]),
        ])
      }
      return @bridge.construct(@bridge.global("Promise"), [
        @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
          let v_cancel : Ref[@bridge.V] = Ref(@bridge.missing)
          let group_675 : @bridge.V = @bridge.construct(
            @bridge.global("MessageChannel"),
            [],
          )
          let v_port1 : @bridge.V = @bridge.get(group_675, "port1")
          let v_port2 : @bridge.V = @bridge.get(group_675, "port2")
          let v_timer : @bridge.V = @bridge.invoke(
            @bridge.global("setTimeout"),
            [v_close.val, @bridge.value(30000)],
          )
          let v_cleanup : @bridge.V = @bridge.value(() => {
            @bridge.invoke(@bridge.global("clearTimeout"), [v_timer]) |> ignore
            @bridge.call(v_port1, "close", []) |> ignore
            @bridge.call(v_pending.val, "delete", [v_cancel.val]) |> ignore
            @bridge.missing
          })
          v_cancel.val = @bridge.value(() => {
            @bridge.invoke(v_cleanup, []) |> ignore
            @bridge.invoke(v_reject, [
              @bridge.invoke(@bridge.global("Error"), [
                @bridge.value("PDF worker stopped"),
              ]),
            ])
            |> ignore
            @bridge.missing
          })
          @bridge.call(v_pending.val, "add", [v_cancel.val]) |> ignore
          @bridge.put(
            v_port1,
            "onmessage",
            @bridge.value((arg_0 : @bridge.V) => {
              let group_1004 : @bridge.V = arg_0
              let v_data : @bridge.V = @bridge.get(group_1004, "data")
              @bridge.invoke(v_cleanup, []) |> ignore
              @bridge.invoke(v_resolve, [v_data]) |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(v_port1, "onmessageerror", v_close.val) |> ignore
          @bridge.call(v_worker.val, "postMessage", [
            v_value,
            if @bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("Uint8Array"), "prototype"),
                  "isPrototypeOf",
                  [v_value],
                ),
              ) {
              @bridge.list([v_port2, @bridge.get(v_value, "buffer")])
            } else {
              @bridge.list([v_port2])
            },
          ])
          |> ignore
          @bridge.missing
        }),
      ])
    })
    v_worker.val = @bridge.invoke(
      @bridge.get(bindings, "worker:./moonleaf-pdf-worker.js"),
      [],
    )
    v_closed.val = @bridge.value(false)
    v_pending.val = @bridge.construct(@bridge.global("Set"), [])
    @bridge.put(v_worker.val, "onerror", v_close.val) |> ignore
    v_promise.val = @bridge.call(
      @bridge.invoke(v_request.val, [v_data]),
      "then",
      [
        @bridge.value((v_num_pages : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isInteger", [
                      v_num_pages,
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_num_pages, @bridge.value(1), "<"),
                  )
                },
              ),
            ) {
            return @bridge.throw_error(
              @bridge.invoke(@bridge.global("Error"), [
                @bridge.value("Invalid PDF"),
              ]),
            )
          }
          return @bridge.object([
            ("numPages", v_num_pages),
            (
              "getPage",
              @bridge.value((v_number : @bridge.V) => {
                @bridge.promise(() => {
                  let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
                  let v_height : Ref[@bridge.V] = Ref(@bridge.missing)
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_call(
                                @bridge.global("Number"),
                                "isInteger",
                                [v_number],
                              ),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(v_number, @bridge.value(1), "<"),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(v_number, v_num_pages, ">"),
                          )
                        },
                      ),
                    ) {
                    return @bridge.invalid(
                      @bridge.checked_invoke(@bridge.global("Error"), [
                        @bridge.value("Invalid page"),
                      ]),
                    )
                  }
                  let v_page : @bridge.V = @bridge.checked_call(
                    @bridge.global("JSON"),
                    "parse",
                    [
                      @bridge.resolve(
                        @bridge.checked_invoke(v_request.val, [v_number]),
                      ),
                    ],
                  )
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_page, "schema"),
                            @bridge.value("moonleaf.pdf.page.v1"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_page, "number"),
                              v_number,
                            ),
                          )
                        },
                      ),
                    ) {
                    return @bridge.invalid(
                      @bridge.checked_invoke(@bridge.global("Error"), [
                        @bridge.value("Unsupported page"),
                      ]),
                    )
                  }
                  let v_rotated : @bridge.V = @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_page, "rotate"),
                        @bridge.value(90),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_page, "rotate"),
                          @bridge.value(270),
                        ),
                      )
                    },
                  )
                  v_width.val = if @bridge.truth(v_rotated) {
                    @bridge.get(v_page, "height")
                  } else {
                    @bridge.get(v_page, "width")
                  }
                  v_height.val = if @bridge.truth(v_rotated) {
                    @bridge.get(v_page, "width")
                  } else {
                    @bridge.get(v_page, "height")
                  }
                  return @bridge.object([
                    ("systemFonts", @bridge.get(v_page, "systemFonts")),
                    (
                      "getViewport",
                      @bridge.value((arg_0 : @bridge.V) => {
                        let group_1902 : @bridge.V = arg_0
                        let v_scale : @bridge.V = @bridge.get(
                          group_1902, "scale",
                        )
                        return @bridge.object([
                          (
                            "width",
                            @bridge.value(
                              @bridge.number(v_width.val) *
                              @bridge.number(v_scale),
                            ),
                          ),
                          (
                            "height",
                            @bridge.value(
                              @bridge.number(v_height.val) *
                              @bridge.number(v_scale),
                            ),
                          ),
                          ("scale", v_scale),
                        ])
                      }),
                    ),
                    (
                      "render",
                      @bridge.value((arg_0 : @bridge.V) => {
                        let group_1986 : @bridge.V = arg_0
                        let v_canvas : @bridge.V = @bridge.get(
                          group_1986, "canvas",
                        )
                        let v_viewport : @bridge.V = @bridge.get(
                          group_1986, "viewport",
                        )
                        let v_controller : @bridge.V = @bridge.construct(
                          @bridge.global("AbortController"),
                          [],
                        )
                        return @bridge.object([
                          (
                            "cancel",
                            @bridge.value(() => {
                              @bridge.call(v_controller, "abort", [])
                            }),
                          ),
                          (
                            "promise",
                            @bridge.invoke(@bridge.get(bindings, "paintPage"), [
                              v_page,
                              v_canvas,
                              @bridge.get(v_viewport, "scale"),
                              @bridge.get(v_controller, "signal"),
                            ]),
                          ),
                        ])
                      }),
                    ),
                  ])
                })
              }),
            ),
          ])
        }),
      ],
    )
    return @bridge.object([
      ("promise", v_promise.val),
      (
        "destroy",
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.checked_invoke(v_close.val, []) |> ignore
            @bridge.missing
          })
        }),
      ),
    ])
  })
  @bridge.object([("loadPdf", v_load_pdf.val)])
}
