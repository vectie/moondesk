///|
/// ui/rabbita-desk/mooncode-suggestions-model.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("an empty conversation does not invent next work"),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "conversationSuggestions"), [
          @bridge.object([]),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "failed commands and interrupted requests retain exact task context",
    ),
    @bridge.value(() => {
      let v_items : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "conversationSuggestions"),
        [
          @bridge.object([
            ("failedCommand", @bridge.value("moon test source")),
            ("status", @bridge.value("interrupted")),
            ("user", @bridge.value("Fix the composer")),
            ("answer", @bridge.value("Stopped")),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_items, @bridge.text(@bridge.value(0))), "id"),
        @bridge.value("failed-command"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(v_items, @bridge.text(@bridge.value(0))),
          "text",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("moon test source"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_items, @bridge.text(@bridge.value(1))), "id"),
        @bridge.value("resume"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(v_items, @bridge.text(@bridge.value(1))),
          "text",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Fix the composer"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "the latest question is offered as an editable answer scaffold",
    ),
    @bridge.value(() => {
      let v_items : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "conversationSuggestions"),
        [
          @bridge.object([
            (
              "answer",
              @bridge.value("Should the sidebar stay open on small screens?"),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_items, @bridge.text(@bridge.value(0))), "id"),
        @bridge.value("answer-question"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(v_items, @bridge.text(@bridge.value(0))),
          "text",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Should the sidebar stay open on small screens\\?"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("suggestions follow actual implementation and file context"),
    @bridge.value(() => {
      let v_items : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "conversationSuggestions"),
        [
          @bridge.object([
            (
              "answer",
              @bridge.value(
                "Updated the editor. Next step is selection feedback.",
              ),
            ),
            ("selectedPath", @bridge.value("src/editor.mbt")),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_items, "map", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "id")),
        ]),
        @bridge.list([
          @bridge.value("explain-file"),
          @bridge.value("review-changes"),
          @bridge.value("next-step"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.get(v_items, @bridge.text(@bridge.value(0))),
          "text",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("src\\/editor.mbt"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
        @bridge.invoke(@bridge.get(bindings, "suggestionSignature"), [
          @bridge.object([("answer", @bridge.value("A"))]),
        ]),
        @bridge.invoke(@bridge.get(bindings, "suggestionSignature"), [
          @bridge.object([("answer", @bridge.value("B"))]),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
