///|
/// ui/rabbita-desk/provider-handoff-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__h_a_n_d_o_f_f__c_o_d_e : @bridge.V = @bridge.construct(
    @bridge.global("RegExp"),
    [@bridge.value("^lnxc_[0-9a-f]{64}$"), @bridge.value("i")],
  )
  let v__c_l_i_e_n_t__i_d : @bridge.V = @bridge.construct(
    @bridge.global("RegExp"),
    [@bridge.value("^[A-Za-z0-9_.:-]{1,256}$"), @bridge.value("")],
  )
  let v_parse_provider_handoff : @bridge.V = @bridge.value((v_hash : @bridge.V) => {
    let v_fragment : @bridge.V = @bridge.construct(
      @bridge.global("URLSearchParams"),
      [
        @bridge.call(
          @bridge.invoke(@bridge.global("String"), [
            @bridge.alternative(v_hash, () => @bridge.value("")),
          ]),
          "replace",
          [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^#"),
              @bridge.value(""),
            ]),
            @bridge.value(""),
          ],
        ),
      ],
    )
    let v_handoff_code : @bridge.V = @bridge.alternative(
      @bridge.call(v_fragment, "get", [@bridge.value("lunanexa_handoff")]),
      () => @bridge.value(""),
    )
    let v_client_id : @bridge.V = @bridge.alternative(
      @bridge.call(v_fragment, "get", [@bridge.value("lunanexa_client_id")]),
      () => @bridge.value(""),
    )
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_handoff_code)), () => {
          @bridge.value(!@bridge.truth(v_client_id))
        }),
      ) {
      return @bridge.null_value
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v__h_a_n_d_o_f_f__c_o_d_e, "test", [v_handoff_code]),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v__c_l_i_e_n_t__i_d, "test", [v_client_id]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("The desktop handoff link is malformed or incomplete."),
        ]),
      )
    }
    return @bridge.object([
      ("clientId", v_client_id),
      ("handoffCode", v_handoff_code),
    ])
  })
  let v_provider_handoff_request : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
    let group_606 : @bridge.V = arg_0
    let v_client_id : @bridge.V = @bridge.get(group_606, "clientId")
    let v_handoff_code : @bridge.V = @bridge.get(group_606, "handoffCode")
    @bridge.object([
      ("method", @bridge.value("POST")),
      (
        "headers",
        @bridge.object([
          ("Accept", @bridge.value("application/json")),
          ("Content-Type", @bridge.value("application/json")),
        ]),
      ),
      ("credentials", @bridge.value("same-origin")),
      ("cache", @bridge.value("no-store")),
      ("redirect", @bridge.value("error")),
      (
        "body",
        @bridge.call(@bridge.global("JSON"), "stringify", [
          @bridge.object([
            ("client_id", v_client_id),
            ("handoff_code", v_handoff_code),
          ]),
        ]),
      ),
    ])
  })
  let v_connected_workspace_url : @bridge.V = @bridge.value((v_href : @bridge.V) => {
    let v_next : @bridge.V = @bridge.construct(@bridge.global("URL"), [v_href])
    @bridge.put(v_next, "hash", @bridge.value("")) |> ignore
    @bridge.call(@bridge.get(v_next, "searchParams"), "set", [
      @bridge.value("mode"),
      @bridge.value("mooncode"),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_next, "searchParams"), "set", [
      @bridge.value("activity"),
      @bridge.value("code"),
    ])
    |> ignore
    return @bridge.get(v_next, "href")
  })
  let v_provider_handoff_steps : @bridge.V = @bridge.list([
    @bridge.value("Validate one-time link"),
    @bridge.value("Verify account and workspace lease"),
    @bridge.value("Connect the serving model through MoonGate"),
    @bridge.value("Open Code workspace"),
  ])
  let v_provider_handoff_percent : @bridge.V = @bridge.value((
    v_completed : @bridge.V,
  ) => {
    @bridge.value(
      @bridge.number(
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.get(v_provider_handoff_steps, "length"),
            v_completed,
          ]),
        ]),
      ) *
      @bridge.number(@bridge.value(25)),
    )
  })
  @bridge.object([
    ("parseProviderHandoff", v_parse_provider_handoff),
    ("providerHandoffRequest", v_provider_handoff_request),
    ("connectedWorkspaceUrl", v_connected_workspace_url),
    ("providerHandoffSteps", v_provider_handoff_steps),
    ("providerHandoffPercent", v_provider_handoff_percent),
  ])
}
