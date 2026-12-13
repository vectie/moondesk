///|
/// ui/rabbita-desk/public/platform-base.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(
    @bridge.value(() => {
      let v_script : @bridge.V = @bridge.get(
        @bridge.global("document"),
        "currentScript",
      )
      let v_path : @bridge.V = if @bridge.truth(v_script) {
        @bridge.get(
          @bridge.construct(@bridge.global("URL"), [
            @bridge.get(v_script, "src"),
            @bridge.get(@bridge.global("location"), "href"),
          ]),
          "pathname",
        )
      } else {
        @bridge.value("")
      }
      let v_base : @bridge.V = if @bridge.truth(
          @bridge.call(v_path, "endsWith", [@bridge.value("/platform-base.js")]),
        ) {
        @bridge.call(v_path, "slice", [
          @bridge.value(0),
          @bridge.value(
            -@bridge.number(
              @bridge.get(@bridge.value("/platform-base.js"), "length"),
            ),
          ),
        ])
      } else {
        @bridge.value("")
      }
      if @bridge.truth(@bridge.value(!@bridge.truth(v_base))) {
        return @bridge.missing
      }
      let v_other_products : @bridge.V = @bridge.list([
        @bridge.value("/mana"),
        @bridge.value("/user"),
        @bridge.value("/docs"),
        @bridge.value("/moonrobo"),
        @bridge.value("/comfyui"),
        @bridge.value("/moontown"),
      ])
      let v_rewrite : @bridge.V = @bridge.value((v_input : @bridge.V) => {
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          v_input,
          @bridge.get(@bridge.global("location"), "href"),
        ])
        let v_same_origin : @bridge.V = @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_url, "host"),
              @bridge.get(@bridge.global("location"), "host"),
            ),
          ),
          () => {
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_url, "protocol"),
                    @bridge.get(@bridge.global("location"), "protocol"),
                  ),
                ),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.global("location"), "protocol"),
                        @bridge.value("https:"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_url, "protocol"),
                          @bridge.value("wss:"),
                        ),
                      )
                    },
                  )
                },
              ),
              () => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.global("location"), "protocol"),
                      @bridge.value("http:"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_url, "protocol"),
                        @bridge.value("ws:"),
                      ),
                    )
                  },
                )
              },
            )
          },
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_same_origin)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_url, "pathname"), "startsWith", [
                    @bridge.value("/"),
                  ]),
                ),
              )
            }),
          ) {
          return v_input
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(@bridge.get(v_url, "pathname"), v_base),
              ),
              () => {
                @bridge.call(@bridge.get(v_url, "pathname"), "startsWith", [
                  @bridge.value("" + @bridge.text(v_base) + "/"),
                ])
              },
            ),
          ) {
          return v_input
        }
        if @bridge.truth(
            @bridge.call(v_other_products, "some", [
              @bridge.value((v_prefix : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_url, "pathname"), v_prefix),
                  ),
                  () => {
                    @bridge.call(@bridge.get(v_url, "pathname"), "startsWith", [
                      @bridge.value("" + @bridge.text(v_prefix) + "/"),
                    ])
                  },
                )
              }),
            ]),
          ) {
          return v_input
        }
        @bridge.put(
          v_url,
          "pathname",
          @bridge.value(
            "" +
            @bridge.text(v_base) +
            "" +
            @bridge.text(@bridge.get(v_url, "pathname")) +
            "",
          ),
        )
        |> ignore
        return @bridge.get(v_url, "href")
      })
      let v_original_fetch : @bridge.V = @bridge.call(
        @bridge.get(@bridge.global("globalThis"), "fetch"),
        "bind",
        [@bridge.global("globalThis")],
      )
      @bridge.put(
        @bridge.global("globalThis"),
        "fetch",
        @bridge.value((v_input : @bridge.V, v_init : @bridge.V) => {
          if @bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("Request"), "prototype"),
                "isPrototypeOf",
                [v_input],
              ),
            ) {
            let v_target : @bridge.V = @bridge.invoke(v_rewrite, [
              @bridge.get(v_input, "url"),
            ])
            return @bridge.invoke(v_original_fetch, [
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_target, @bridge.get(v_input, "url")),
                  ),
                ) {
                v_input
              } else {
                @bridge.construct(@bridge.global("Request"), [v_target, v_input])
              },
              v_init,
            ])
          }
          return @bridge.invoke(v_original_fetch, [
            @bridge.invoke(v_rewrite, [v_input]),
            v_init,
          ])
        }),
      )
      |> ignore
      let v__native_web_socket : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "WebSocket",
      )
      if @bridge.truth(v__native_web_socket) {
        @bridge.put(
          @bridge.global("globalThis"),
          "WebSocket",
          @bridge.subclass(
            v__native_web_socket,
            @bridge.value((v_url : @bridge.V, v_protocols : @bridge.V) => {
              @bridge.list([@bridge.invoke(v_rewrite, [v_url]), v_protocols])
            }),
          ),
        )
        |> ignore
      }
      let v__native_event_source : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "EventSource",
      )
      if @bridge.truth(v__native_event_source) {
        @bridge.put(
          @bridge.global("globalThis"),
          "EventSource",
          @bridge.subclass(
            v__native_event_source,
            @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
              @bridge.list([@bridge.invoke(v_rewrite, [v_url]), v_options])
            }),
          ),
        )
        |> ignore
      }
      let v_url_attributes : @bridge.V = @bridge.construct(
        @bridge.global("Set"),
        [
          @bridge.list([
            @bridge.value("href"),
            @bridge.value("src"),
            @bridge.value("action"),
            @bridge.value("poster"),
          ]),
        ],
      )
      let v_original_set_attribute : @bridge.V = @bridge.get(
        @bridge.get(@bridge.global("Element"), "prototype"),
        "setAttribute",
      )
      @bridge.put(
        @bridge.get(@bridge.global("Element"), "prototype"),
        "setAttribute",
        @bridge.bind_method(context_2136 => {
          @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
            return @bridge.call(v_original_set_attribute, "call", [
              context_2136,
              v_name,
              if @bridge.truth(
                  @bridge.call(v_url_attributes, "has", [
                    @bridge.call(
                      @bridge.invoke(@bridge.global("String"), [v_name]),
                      "toLowerCase",
                      [],
                    ),
                  ]),
                ) {
                @bridge.invoke(v_rewrite, [
                  @bridge.invoke(@bridge.global("String"), [v_value]),
                ])
              } else {
                v_value
              },
            ])
          })
        }),
      )
      |> ignore
      for
        item_2401 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.get(@bridge.global("globalThis"), "HTMLAnchorElement"),
              @bridge.value("href"),
            ]),
            @bridge.list([
              @bridge.get(@bridge.global("globalThis"), "HTMLImageElement"),
              @bridge.value("src"),
            ]),
            @bridge.list([
              @bridge.get(@bridge.global("globalThis"), "HTMLIFrameElement"),
              @bridge.value("src"),
            ]),
            @bridge.list([
              @bridge.get(@bridge.global("globalThis"), "HTMLFormElement"),
              @bridge.value("action"),
            ]),
          ]),
        ) {
        let group_2412 : @bridge.V = item_2401
        let v_constructor : @bridge.V = @bridge.get(group_2412, "0")
        let v_property : @bridge.V = @bridge.get(group_2412, "1")
        if @bridge.truth(@bridge.value(!@bridge.truth(v_constructor))) {
          continue
        }
        let v_descriptor : @bridge.V = @bridge.call(
          @bridge.global("Object"),
          "getOwnPropertyDescriptor",
          [@bridge.get(v_constructor, "prototype"), v_property],
        )
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_descriptor, "set"))),
          ) {
          continue
        }
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.get(v_constructor, "prototype"),
          v_property,
          {
            let object_2834 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_2834, v_descriptor,
            ])
            |> ignore
            @bridge.put(
              object_2834,
              "set",
              @bridge.bind_method(context_2866 => {
                @bridge.value((v_value : @bridge.V) => {
                  @bridge.call(@bridge.get(v_descriptor, "set"), "call", [
                    context_2866,
                    @bridge.invoke(v_rewrite, [
                      @bridge.invoke(@bridge.global("String"), [v_value]),
                    ]),
                  ])
                  |> ignore
                  @bridge.missing
                })
              }),
            )
            |> ignore
            object_2834
          },
        ])
        |> ignore
      }
      @bridge.put(@bridge.global("globalThis"), "__MOONDESK_BASE_PATH", v_base)
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__MOONDESK_REWRITE_URL",
        v_rewrite,
      )
      |> ignore
      @bridge.missing
    }),
    [],
  )
  |> ignore
  @bridge.object([])
}
