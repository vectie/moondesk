///|
/// scripts/verify_maturity_manifests.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_capability_manifest : Ref[@bridge.V] = Ref(@bridge.missing)
  v_capability_manifest.val = @bridge.value((v_capability : @bridge.V) => {
    return @bridge.object([
      ("contract", @bridge.value("moonsuite-capability-maturity.v1")),
      ("product", @bridge.value("fixture")),
      ("stages", @bridge.get(bindings, "maturityStages")),
      ("capabilities", @bridge.list([v_capability])),
    ])
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("available capabilities require release qualification"),
    @bridge.value(() => {
      let v_errors : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "validateCapabilityManifest"),
        [
          @bridge.invoke(v_capability_manifest.val, [
            @bridge.object([
              ("id", @bridge.value("paper-feature")),
              ("owner", @bridge.value("fixture")),
              ("stage", @bridge.value("implemented")),
              ("availability", @bridge.value("available")),
              (
                "evidence",
                @bridge.list([
                  @bridge.object([
                    ("kind", @bridge.value("implementation")),
                    ("command", @bridge.value("fixture build")),
                  ]),
                ]),
              ),
              ("blockers", @bridge.list([])),
            ]),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_errors, "some", [
          @bridge.value((v_error : @bridge.V) => {
            @bridge.call(v_error, "includes", [
              @bridge.value("cannot be available"),
            ])
          }),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "integrated capabilities require both test and integration evidence",
    ),
    @bridge.value(() => {
      let v_errors : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "validateCapabilityManifest"),
        [
          @bridge.invoke(v_capability_manifest.val, [
            @bridge.object([
              ("id", @bridge.value("partly-integrated")),
              ("owner", @bridge.value("fixture")),
              ("stage", @bridge.value("integrated")),
              ("availability", @bridge.value("internal")),
              (
                "evidence",
                @bridge.list([
                  @bridge.object([
                    ("kind", @bridge.value("test")),
                    ("command", @bridge.value("fixture test")),
                  ]),
                ]),
              ),
              ("blockers", @bridge.list([])),
            ]),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_errors, "some", [
          @bridge.value((v_error : @bridge.V) => {
            @bridge.call(v_error, "includes", [
              @bridge.value("integration evidence"),
            ])
          }),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "CI checkout declarations must match the integration manifest",
    ),
    @bridge.value(() => {
      let v_manifest : @bridge.V = @bridge.object([
        ("contract", @bridge.value("moonsuite-integration.v1")),
        ("release_ref_policy", @bridge.value("full-commit-sha")),
        (
          "repositories",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("moonclaw")),
              ("repository", @bridge.value("vectie/moonclaw")),
              ("ref", @bridge.value("main")),
              ("checkout_path", @bridge.value("_integration/moonclaw")),
              ("root_env", @bridge.value("MOONCLAW_ROOT")),
              ("module", @bridge.value("vectie/moonclaw")),
            ]),
            @bridge.object([
              ("id", @bridge.value("moonbook")),
              ("repository", @bridge.value("vectie/moonbook")),
              ("ref", @bridge.value("main")),
              ("checkout_path", @bridge.value("_integration/moonbook")),
              ("root_env", @bridge.value("MOONBOOK_ROOT")),
              ("module", @bridge.value("vectie/moonbook")),
            ]),
            @bridge.object([
              ("id", @bridge.value("moontown")),
              ("repository", @bridge.value("vectie/moontown")),
              ("ref", @bridge.value("main")),
              ("checkout_path", @bridge.value("_integration/moontown")),
              ("root_env", @bridge.value("MOONTOWN_ROOT")),
              ("module", @bridge.value("vectie/moontown")),
            ]),
          ]),
        ),
      ])
      let v_errors : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "validateIntegrationManifest"),
        [v_manifest, @bridge.value("repository: vectie/moonclaw")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_errors, "some", [
          @bridge.value((v_error : @bridge.V) => {
            @bridge.call(v_error, "includes", [@bridge.value("moonbook")])
          }),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(v_errors, "some", [
          @bridge.value((v_error : @bridge.V) => {
            @bridge.call(v_error, "includes", [@bridge.value("CI ref differs")])
          }),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
