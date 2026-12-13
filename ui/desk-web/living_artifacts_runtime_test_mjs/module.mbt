///|
/// ui/rabbita-desk/living-artifacts-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("living artifact transitions preserve prior state immutably"),
    @bridge.value(() => {
      let v_current : @bridge.V = @bridge.list([
        @bridge.object([
          ("id", @bridge.value("one")),
          ("revision", @bridge.value(1)),
        ]),
        @bridge.object([
          ("id", @bridge.value("two")),
          ("revision", @bridge.value(1)),
        ]),
      ])
      let v_next : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "livingArtifactTransition"),
        [
          v_current,
          @bridge.object([
            ("id", @bridge.value("one")),
            ("revision", @bridge.value(2)),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_next, "map", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
        ]),
        @bridge.list([@bridge.value("one"), @bridge.value("two")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_next, @bridge.text(@bridge.value(0))),
          "revision",
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_current, @bridge.text(@bridge.value(0))),
          "revision",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "living artifact bridge messages require the selected isolated artifact",
    ),
    @bridge.value(() => {
      let v_path : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "livingArtifactPath"),
        [@bridge.value("artifact-one")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "livingArtifactMessage"), [
          @bridge.object([
            ("contract", @bridge.value("moondesk.living-artifact-message.v1")),
            ("type", @bridge.value("ready")),
            ("artifact_id", @bridge.value("artifact-one")),
          ]),
          v_path,
        ]),
        @bridge.object([
          ("type", @bridge.value("ready")),
          ("artifact_id", @bridge.value("artifact-one")),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "livingArtifactMessage"), [
          @bridge.object([
            ("contract", @bridge.value("moondesk.living-artifact-message.v1")),
            ("type", @bridge.value("ready")),
            ("artifact_id", @bridge.value("artifact-two")),
          ]),
          v_path,
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "livingArtifactMessage"), [
          @bridge.object([
            ("contract", @bridge.value("other")),
            ("type", @bridge.value("ready")),
            ("artifact_id", @bridge.value("artifact-one")),
          ]),
          v_path,
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("living artifact commands are allowlisted and bounded"),
    @bridge.value(() => {
      let v_path : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "livingArtifactPath"),
        [@bridge.value("artifact-one")],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "livingArtifactMessage"), [
          @bridge.object([
            ("contract", @bridge.value("moondesk.living-artifact-message.v1")),
            ("type", @bridge.value("command")),
            ("artifact_id", @bridge.value("artifact-one")),
            ("command", @bridge.value("run-code")),
          ]),
          v_path,
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "livingArtifactMessage"), [
          @bridge.object([
            ("contract", @bridge.value("moondesk.living-artifact-message.v1")),
            ("type", @bridge.value("command")),
            ("artifact_id", @bridge.value("artifact-one")),
            ("command", @bridge.value("add-item")),
            ("label", @bridge.value("")),
          ]),
          v_path,
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "livingArtifactMessage"), [
            @bridge.object([
              ("contract", @bridge.value("moondesk.living-artifact-message.v1")),
              ("type", @bridge.value("command")),
              ("artifact_id", @bridge.value("artifact-one")),
              ("command", @bridge.value("toggle-item")),
              ("item_id", @bridge.value("item-one")),
            ]),
            v_path,
          ]),
          "command",
        ),
        @bridge.value("toggle-item"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
