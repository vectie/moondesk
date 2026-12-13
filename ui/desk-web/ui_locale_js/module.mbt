///|
/// ui/rabbita-desk/ui-locale.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_ui_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_ui_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_user_content : Ref[@bridge.V] = Ref(@bridge.missing)
  v_set_ui_text.val = @bridge.value((v_node : @bridge.V, v_text : @bridge.V) => {
    let v_value : @bridge.V = @bridge.invoke(v_ui_text.val, [v_text])
    if @bridge.truth(
        @bridge.and_then(v_node, () => {
          @bridge.value(
            !@bridge.equal(@bridge.get(v_node, "textContent"), v_value),
          )
        }),
      ) {
      @bridge.put(v_node, "textContent", v_value) |> ignore
    }
    @bridge.missing
  })
  v_user_content.val = @bridge.value((v_node : @bridge.V) => {
    @bridge.call(v_node, "setAttribute", [
      @bridge.value("data-i18n-scope"),
      @bridge.value("content"),
    ])
    |> ignore
    return v_node
  })
  v_ui_text.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.or_else(
      @bridge.method_if(
        @bridge.get(
          @bridge.get(@bridge.environment(bindings, "globalThis"), "window"),
          "MoonSuiteI18n",
        ),
        "text",
        [@bridge.invoke(@bridge.environment(bindings, "String"), [v_value])],
      ),
      () => @bridge.invoke(@bridge.environment(bindings, "String"), [v_value]),
    )
  })
  let v_ui_locale : @bridge.V = @bridge.value(() => {
    @bridge.alternative(
      @bridge.method_if(
        @bridge.get(
          @bridge.get(@bridge.environment(bindings, "globalThis"), "window"),
          "MoonSuiteI18n",
        ),
        "locale",
        [],
      ),
      () => @bridge.missing,
    )
  })
  @bridge.object([
    ("uiText", v_ui_text.val),
    ("uiLocale", v_ui_locale),
    ("setUiText", v_set_ui_text.val),
    ("userContent", v_user_content.val),
  ])
}
