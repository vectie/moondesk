///|
/// Translate system status fragments before composing them with user IDs.
fn flow_system_text(value : String) -> String {
  @bridge.invoke(
    @bridge.value((v_value : @bridge.V) => {
      @bridge.alternative(
        @bridge.method_if(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "window"),
            "MoonSuiteI18n",
          ),
          "text",
          [v_value],
        ),
        () => v_value,
      )
    }),
    [@bridge.value(value)],
  ).cast()
}
