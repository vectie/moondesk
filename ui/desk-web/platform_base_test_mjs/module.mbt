///|
/// ui/rabbita-desk/platform-base.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load : Ref[@bridge.V] = Ref(@bridge.missing)
  v_load.val = @bridge.value((v_script_path : @bridge.V) => {
    let v__element : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_location : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      @bridge.value("https://example.test/moondesk/?activity=code"),
    ])
    v__element.val = @bridge.factory(_ => {
      let instance_331 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_331,
        "attributes",
        @bridge.construct(@bridge.global("Map"), []),
      )
      |> ignore
      @bridge.put(
        instance_331,
        "getAttribute",
        @bridge.value((v_name : @bridge.V) => {
          return @bridge.or_else(
            @bridge.call(@bridge.get(instance_331, "attributes"), "get", [
              v_name,
            ]),
            () => @bridge.null_value,
          )
        }),
      )
      |> ignore
      @bridge.put(
        instance_331,
        "querySelectorAll",
        @bridge.value(() => { return @bridge.list([]) }),
      )
      |> ignore
      instance_331
    })
    @bridge.put(
      @bridge.get(v__element.val, "prototype"),
      "setAttribute",
      @bridge.bind_method(context_519 => {
        @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
          @bridge.call(@bridge.get(context_519, "attributes"), "set", [
            v_name, v_value,
          ])
          |> ignore
          @bridge.missing
        })
      }),
    )
    |> ignore
    let v_context : @bridge.V = @bridge.object([
      ("URL", @bridge.global("URL")),
      ("Request", @bridge.global("Request")),
      ("location", v_location),
      ("Element", v__element.val),
      (
        "MutationObserver",
        @bridge.factory(_ => {
          let instance_665 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.put(
            instance_665,
            "observe",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          instance_665
        }),
      ),
      (
        "document",
        @bridge.object([
          (
            "currentScript",
            @bridge.object([
              (
                "src",
                @bridge.value(
                  "https://example.test" + @bridge.text(v_script_path) + "",
                ),
              ),
            ]),
          ),
          ("documentElement", @bridge.construct(v__element.val, [])),
        ]),
      ),
      ("fetch", @bridge.value((v_input : @bridge.V) => { return v_input })),
      (
        "WebSocket",
        @bridge.factory(arguments => {
          let instance_859 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.invoke(
            @bridge.value((v_url : @bridge.V) => {
              @bridge.put(instance_859, "url", v_url) |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_859
        }),
      ),
      (
        "EventSource",
        @bridge.factory(arguments => {
          let instance_923 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.invoke(
            @bridge.value((v_url : @bridge.V) => {
              @bridge.put(instance_923, "url", v_url) |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_923
        }),
      ),
    ])
    @bridge.put(v_context, "globalThis", v_context) |> ignore
    @bridge.call(@bridge.get(bindings, "vm"), "runInNewContext", [
      v_source.val,
      v_context,
    ])
    |> ignore
    return v_context
  })
  v_source.val = @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
    @bridge.construct(@bridge.global("URL"), [
      @bridge.value("./public/platform-base.js"),
      @bridge.get(@bridge.get(bindings, "meta"), "url"),
    ]),
    @bridge.value("utf8"),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "platform build keeps MoonDesk API and socket traffic below /moondesk",
    ),
    @bridge.value(() => {
      let v_app : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/moondesk/platform-base.js"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/api/mooncode/chat")]),
        @bridge.value("https://example.test/moondesk/api/mooncode/chat"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [
          @bridge.value("/moondesk/api/mooncode/chat"),
        ]),
        @bridge.value("/moondesk/api/mooncode/chat"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.get(v_app, "WebSocket"), [
            @bridge.value("wss://example.test/ws"),
          ]),
          "url",
        ),
        @bridge.value("wss://example.test/moondesk/ws"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.get(v_app, "EventSource"), [
            @bridge.value("/api/events"),
          ]),
          "url",
        ),
        @bridge.value("https://example.test/moondesk/api/events"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/user/v1/models")]),
        @bridge.value("/user/v1/models"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/moontown/api/agent/chat")]),
        @bridge.value("/moontown/api/agent/chat"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("https://other.test/api")]),
        @bridge.value("https://other.test/api"),
      ])
      |> ignore
      let v_link : @bridge.V = @bridge.construct(
        @bridge.get(v_app, "Element"),
        [],
      )
      @bridge.call(v_link, "setAttribute", [
        @bridge.value("href"),
        @bridge.value("/api/mooncode/sessions/one/export"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_link, "getAttribute", [@bridge.value("href")]),
        @bridge.value(
          "https://example.test/moondesk/api/mooncode/sessions/one/export",
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("standalone build leaves root-mounted requests unchanged"),
    @bridge.value(() => {
      let v_app : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/platform-base.js"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/api/mooncode/chat")]),
        @bridge.value("/api/mooncode/chat"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.get(v_app, "WebSocket"), [
            @bridge.value("wss://example.test/ws"),
          ]),
          "url",
        ),
        @bridge.value("wss://example.test/ws"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
