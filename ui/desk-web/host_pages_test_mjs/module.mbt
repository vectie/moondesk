///|
/// ui/rabbita-desk/host-pages.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "standalone artifact editor reopens updated items as inert text",
    ),
    @bridge.value(() => test_artifact(bindings)),
  ])
  |> ignore
  let v_load_page : Ref[@bridge.V] = Ref(@bridge.missing)
  v_load_page.val = @bridge.value((
    v_file : @bridge.V,
    v_realm : @bridge.V,
    v_slot : @bridge.V,
    v_value : @bridge.V,
  ) => {
    let mut v_code : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "readFileSync"),
      [
        @bridge.construct(@bridge.global("URL"), [
          @bridge.add(
            @bridge.add(@bridge.value("../desk-web/pages/desk-"), v_file),
            @bridge.value(".js"),
          ),
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
        @bridge.value("utf8"),
      ],
    )
    if @bridge.truth(v_slot) {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.call(v_code, "split", [v_slot]), "length"),
        @bridge.value(2),
      ])
      |> ignore
      ({
        v_code = @bridge.call(v_code, "replace", [
          @bridge.call(@bridge.global("JSON"), "stringify", [v_slot]),
          @bridge.call(@bridge.global("JSON"), "stringify", [v_value]),
        ])
        v_code
      })
      |> ignore
    }
    @bridge.call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.value(
        !@bridge.truth(
          @bridge.call(v_code, "includes", [@bridge.value("</script>")]),
        ),
      ),
    ])
    |> ignore
    @bridge.call(@bridge.get(bindings, "vm"), "runInNewContext", [
      v_code,
      {
        let object_499 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_499, v_realm])
        |> ignore
        @bridge.put(
          object_499,
          "queueMicrotask",
          @bridge.global("queueMicrotask"),
        )
        |> ignore
        @bridge.put(object_499, "setTimeout", @bridge.global("setTimeout"))
        |> ignore
        @bridge.put(object_499, "clearTimeout", @bridge.global("clearTimeout"))
        |> ignore
        @bridge.put(
          object_499,
          "AbortController",
          @bridge.global("AbortController"),
        )
        |> ignore
        @bridge.put(object_499, "TextEncoder", @bridge.global("TextEncoder"))
        |> ignore
        @bridge.put(object_499, "TextDecoder", @bridge.global("TextDecoder"))
        |> ignore
        @bridge.put(object_499, "URL", @bridge.global("URL")) |> ignore
        @bridge.put(object_499, "performance", @bridge.global("performance"))
        |> ignore
        object_499
      },
    ])
    |> ignore
    @bridge.missing
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "login clears local input after a response, retains the hash and restores controls on failure",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_fields : @bridge.V = @bridge.object([
          ("#username", @bridge.object([("value", @bridge.value("sample"))])),
          ("#password", @bridge.object([("value", @bridge.value("example"))])),
          ("#submit", @bridge.object([])),
          ("#status", @bridge.object([])),
        ])
        let mut v_submit : @bridge.V = @bridge.missing
        let mut v_redirect : @bridge.V = @bridge.value("")
        let mut v_status : @bridge.V = @bridge.value(401)
        @bridge.put(
          v_fields,
          @bridge.text(@bridge.value("#login")),
          @bridge.object([
            (
              "addEventListener",
              @bridge.value((v_type : @bridge.V, v_handler : @bridge.V) => {
                @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                  v_type,
                  @bridge.value("submit"),
                ])
                |> ignore
                ({
                  v_submit = v_handler
                  v_submit
                })
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        )
        |> ignore
        @bridge.checked_invoke(v_load_page.val, [
          @bridge.value("login"),
          @bridge.object([
            (
              "document",
              @bridge.object([
                (
                  "querySelector",
                  @bridge.value((v_id : @bridge.V) => {
                    @bridge.get(v_fields, @bridge.text(v_id))
                  }),
                ),
              ]),
            ),
            (
              "location",
              @bridge.object([
                ("hash", @bridge.value("#anchor")),
                (
                  "replace",
                  @bridge.value((v_target : @bridge.V) => {
                    ({
                      v_redirect = v_target
                      v_redirect
                    })
                    |> ignore
                    @bridge.missing
                  }),
                ),
              ]),
            ),
            (
              "fetch",
              @bridge.value((v_path : @bridge.V, v_request : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.checked_call(
                    @bridge.get(bindings, "assert"),
                    "equal",
                    [v_path, @bridge.value("/auth/password")],
                  )
                  |> ignore
                  @bridge.checked_call(
                    @bridge.get(bindings, "assert"),
                    "equal",
                    [@bridge.get(v_request, "method"), @bridge.value("POST")],
                  )
                  |> ignore
                  @bridge.checked_call(
                    @bridge.get(bindings, "assert"),
                    "deepEqual",
                    [
                      @bridge.checked_call(@bridge.global("JSON"), "parse", [
                        @bridge.get(v_request, "body"),
                      ]),
                      @bridge.object([
                        ("username", @bridge.value("sample")),
                        ("password", @bridge.value("example")),
                      ]),
                    ],
                  )
                  |> ignore
                  return @bridge.object([
                    (
                      "ok",
                      @bridge.value(@bridge.equal(v_status, @bridge.value(200))),
                    ),
                    ("status", v_status),
                  ])
                })
              }),
            ),
          ]),
          @bridge.value("__MOONDESK_LOGIN_TARGET__"),
          @bridge.value("/?folder=sample"),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_submit, [
            @bridge.object([
              ("preventDefault", @bridge.value(() => @bridge.missing)),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_fields, @bridge.text(@bridge.value("#password"))),
            "value",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_fields, @bridge.text(@bridge.value("#submit"))),
            "disabled",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_redirect,
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_fields, @bridge.text(@bridge.value("#status"))),
            "textContent",
          ),
          @bridge.value("用户名或密码不正确。"),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(v_fields, @bridge.text(@bridge.value("#password"))),
          "value",
          @bridge.value("example"),
        )
        |> ignore
        ({
          v_status = @bridge.value(200)
          v_status
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_submit, [
            @bridge.object([
              ("preventDefault", @bridge.value(() => @bridge.missing)),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_redirect,
          @bridge.value("/?folder=sample#anchor"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_fields, @bridge.text(@bridge.value("#password"))),
            "value",
          ),
          @bridge.value(""),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_fields, @bridge.text(@bridge.value("#submit"))),
            "disabled",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("preview accepts only the exact parent and protocol"),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_messages : @bridge.V = @bridge.list([])
        let v_handlers : @bridge.V = @bridge.object([])
        let v_parent : @bridge.V = @bridge.object([
          (
            "postMessage",
            @bridge.value((v_value : @bridge.V) => {
              @bridge.call(v_messages, "push", [v_value])
            }),
          ),
        ])
        @bridge.checked_invoke(v_load_page.val, [
          @bridge.value("preview"),
          @bridge.object([
            ("parent", v_parent),
            ("document", @bridge.object([("title", @bridge.value("Preview"))])),
            ("console", @bridge.object([])),
            (
              "addEventListener",
              @bridge.value((v_type : @bridge.V, v_handler : @bridge.V) => {
                @bridge.put(v_handlers, @bridge.text(v_type), v_handler)
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ])
        |> ignore
        let v_data : @bridge.V = @bridge.object([
          ("type", @bridge.value("ready-request")),
          ("protocol", @bridge.value("moondesk-preview-v1")),
        ])
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_messages, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_handlers, "message", [
            @bridge.object([("source", @bridge.object([])), ("data", v_data)]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_handlers, "message", [
            @bridge.object([
              ("source", v_parent),
              (
                "data",
                {
                  let object_2283 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_2283, v_data,
                  ])
                  |> ignore
                  @bridge.put(object_2283, "protocol", @bridge.value("wrong"))
                  |> ignore
                  object_2283
                },
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_messages, "length"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_handlers, "message", [
            @bridge.object([("source", v_parent), ("data", v_data)]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_messages, "length"),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_messages, @bridge.text(@bridge.value(1))),
            "type",
          ),
          @bridge.value("ready"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_messages, @bridge.text(@bridge.value(1))),
            "title",
          ),
          @bridge.value("Preview"),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "living artifact accepts a matching parent message and renders text safely",
    ),
    @bridge.value(() => {
      let v_document : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_dom : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "JSDOM"),
        [
          @bridge.value(
            "<h1 id=\"title\"></h1><form id=\"add\"></form><p id=\"kind\"></p><p id=\"purpose\"></p><p id=\"status\"></p><p id=\"count\"></p><div id=\"items\"></div>",
          ),
        ],
      )
      v_document.val = @bridge.get(@bridge.get(v_dom, "window"), "document")
      let v_messages : @bridge.V = @bridge.list([])
      let v_parent : @bridge.V = @bridge.object([
        (
          "postMessage",
          @bridge.value((v_value : @bridge.V) => {
            @bridge.call(v_messages, "push", [v_value])
          }),
        ),
      ])
      let mut v_message : @bridge.V = @bridge.missing
      @bridge.invoke(v_load_page.val, [
        @bridge.value("living"),
        @bridge.object([
          ("document", v_document.val),
          ("parent", v_parent),
          (
            "window",
            @bridge.object([
              (
                "addEventListener",
                @bridge.value((_v_type : @bridge.V, v_handler : @bridge.V) => {
                  ({
                    v_message = v_handler
                    v_message
                  })
                  |> ignore
                  @bridge.missing
                }),
              ),
            ]),
          ),
        ]),
        @bridge.value("__MOONDESK_ARTIFACT_ID__"),
        @bridge.value("fixture"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_messages, @bridge.text(@bridge.value(0))),
          "type",
        ),
        @bridge.value("ready"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_messages, @bridge.text(@bridge.value(0))),
          "artifact_id",
        ),
        @bridge.value("fixture"),
      ])
      |> ignore
      let v_data : @bridge.V = @bridge.object([
        ("contract", @bridge.value("moondesk.living-artifact-host.v1")),
        ("artifact_id", @bridge.value("other")),
        (
          "artifact",
          @bridge.object([
            ("title", @bridge.value("<img>")),
            (
              "items",
              @bridge.list([
                @bridge.object([
                  ("label", @bridge.value("value")),
                  ("done", @bridge.value(true)),
                ]),
              ]),
            ),
          ]),
        ),
      ])
      @bridge.invoke(v_message, [
        @bridge.object([("source", v_parent), ("data", v_data)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(v_document.val, "querySelector", [
            @bridge.value("#title"),
          ]),
          "textContent",
        ),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.put(v_data, "artifact_id", @bridge.value("fixture")) |> ignore
      @bridge.invoke(v_message, [
        @bridge.object([("source", v_parent), ("data", v_data)]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(v_document.val, "querySelector", [
            @bridge.value("#title"),
          ]),
          "textContent",
        ),
        @bridge.value("<img>"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_document.val, "querySelector", [@bridge.value("img")]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(v_document.val, "querySelector", [@bridge.value("input")]),
          "checked",
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
