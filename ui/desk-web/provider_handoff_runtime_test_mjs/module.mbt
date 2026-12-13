///|
/// ui/rabbita-desk/provider-handoff-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "desktop fragment accepts one bounded code and never accepts an issuer",
    ),
    @bridge.value(() => {
      let v_code : @bridge.V = @bridge.value(
        "lnxc_" +
        @bridge.text(
          @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
        ) +
        "",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseProviderHandoff"), [
          @bridge.value(
            "#lunanexa_client_id=desktop-workspace&lunanexa_handoff=" +
            @bridge.text(v_code) +
            "",
          ),
        ]),
        @bridge.object([
          ("clientId", @bridge.value("desktop-workspace")),
          ("handoffCode", v_code),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "parseProviderHandoff"), [
          @bridge.value(""),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      for
        item_592 in @bridge.entries(
          @bridge.list([
            @bridge.value("#lunanexa_client_id=desktop-workspace"),
            @bridge.value("#lunanexa_handoff=" + @bridge.text(v_code) + ""),
            @bridge.value(
              "#lunanexa_client_id=bad%2Fclient&lunanexa_handoff=" +
              @bridge.text(v_code) +
              "",
            ),
            @bridge.value(
              "#lunanexa_client_id=desktop-workspace&lunanexa_handoff=lnxc_short",
            ),
            @bridge.value(
              "#lunanexa_client_id=" +
              @bridge.text(
                @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(257)]),
              ) +
              "&lunanexa_handoff=" +
              @bridge.text(v_code) +
              "",
            ),
          ]),
        ) {
        let v_fragment : @bridge.V = item_592
        @bridge.call(@bridge.get(bindings, "assert"), "throws", [
          @bridge.value(() => {
            @bridge.invoke(@bridge.get(bindings, "parseProviderHandoff"), [
              v_fragment,
            ])
          }),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "handoff request contains no issuer or reusable provider secret",
    ),
    @bridge.value(() => {
      let v_body : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_request : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "providerHandoffRequest"),
        [
          @bridge.object([
            ("clientId", @bridge.value("desktop-workspace")),
            (
              "handoffCode",
              @bridge.value(
                "lnxc_" +
                @bridge.text(
                  @bridge.call(@bridge.value("b"), "repeat", [@bridge.value(64)]),
                ) +
                "",
              ),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_request, "credentials"),
        @bridge.value("same-origin"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_request, "cache"),
        @bridge.value("no-store"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_request, "redirect"),
        @bridge.value("error"),
      ])
      |> ignore
      v_body.val = @bridge.call(@bridge.global("JSON"), "parse", [
        @bridge.get(v_request, "body"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "keys", [v_body.val]),
          "sort",
          [],
        ),
        @bridge.list([@bridge.value("client_id"), @bridge.value("handoff_code")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("Reflect"), "has", [
          v_body.val,
          @bridge.value("issuer"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.global("Reflect"), "has", [
          v_body.val,
          @bridge.value("api_secret"),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("connected MoonCode URL drops every fragment capability"),
    @bridge.value(() => {
      let v_result : @bridge.V = @bridge.construct(@bridge.global("URL"), [
        @bridge.invoke(@bridge.get(bindings, "connectedWorkspaceUrl"), [
          @bridge.value(
            "http://127.0.0.1:4188/?source=portal#lunanexa_handoff=secret",
          ),
        ]),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_result, "hash"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_result, "searchParams"), "get", [
          @bridge.value("mode"),
        ]),
        @bridge.value("mooncode"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_result, "searchParams"), "get", [
          @bridge.value("activity"),
        ]),
        @bridge.value("code"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_result, "searchParams"), "get", [
          @bridge.value("source"),
        ]),
        @bridge.value("portal"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("connection progress has four bounded, named checkpoints"),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(bindings, "providerHandoffSteps"),
        @bridge.list([
          @bridge.value("Validate one-time link"),
          @bridge.value("Verify account and workspace lease"),
          @bridge.value("Connect the serving model through MoonGate"),
          @bridge.value("Open Code workspace"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "providerHandoffPercent"), [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ]),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "providerHandoffPercent"), [
          @bridge.value(1),
        ]),
        @bridge.value(25),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "providerHandoffPercent"), [
          @bridge.value(3),
        ]),
        @bridge.value(75),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "providerHandoffPercent"), [
          @bridge.value(4),
        ]),
        @bridge.value(100),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "providerHandoffPercent"), [
          @bridge.value(99),
        ]),
        @bridge.value(100),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
