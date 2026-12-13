///|
/// ui/rabbita-desk/mooncode-model-comparison.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "model comparison sends the same read-only question to the chosen models",
    ),
    @bridge.value(() => {
      let v_branches : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "configureComparisonBranches"),
        [
          @bridge.list([
            @bridge.object([("label", @bridge.value("A"))]),
            @bridge.object([("label", @bridge.value("B"))]),
          ]),
          @bridge.value("models"),
          @bridge.list([@bridge.value("first"), @bridge.value("second")]),
          @bridge.value("Explain this design"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_branches, @bridge.text(@bridge.value(0))),
          "prompt",
        ),
        @bridge.get(
          @bridge.get(v_branches, @bridge.text(@bridge.value(1))),
          "prompt",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_branches, @bridge.text(@bridge.value(0))),
          "task_intent",
        ),
        @bridge.value("read_only"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_branches, "map", [
          @bridge.value((v_branch : @bridge.V) => @bridge.get(v_branch, "model")),
        ]),
        @bridge.list([@bridge.value("first"), @bridge.value("second")]),
      ])
      |> ignore
      let v_approaches : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "configureComparisonBranches"),
        [
          @bridge.list([
            @bridge.object([
              ("label", @bridge.value("A")),
              ("prompt", @bridge.value("Implement A")),
            ]),
          ]),
          @bridge.value("approaches"),
          @bridge.list([@bridge.value("first")]),
          @bridge.value("Goal"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_approaches, @bridge.text(@bridge.value(0))),
          "prompt",
        ),
        @bridge.value("Implement A"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_approaches, @bridge.text(@bridge.value(0))),
          "task_intent",
        ),
        @bridge.missing,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "comparison displays canonical answer and only measured provider usage",
    ),
    @bridge.value(() => {
      let v_actual : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "comparisonAnswerProjection"),
        [
          @bridge.object([
            (
              "context",
              @bridge.object([
                ("model", @bridge.value("selected")),
                (
                  "conversation",
                  @bridge.list([
                    @bridge.object([
                      (
                        "assistant",
                        @bridge.object([("content", @bridge.value("Earlier"))]),
                      ),
                      (
                        "usage",
                        @bridge.object([
                          ("measured", @bridge.value(false)),
                          ("input_tokens", @bridge.value(100000)),
                        ]),
                      ),
                    ]),
                    @bridge.object([
                      (
                        "assistant",
                        @bridge.object([
                          ("content", @bridge.value("Actual answer")),
                        ]),
                      ),
                      (
                        "usage",
                        @bridge.object([
                          ("measured", @bridge.value(true)),
                          ("input_tokens", @bridge.value(12)),
                          ("output_tokens", @bridge.value(8)),
                        ]),
                      ),
                    ]),
                  ]),
                ),
              ]),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_actual, "answer"),
        @bridge.value("Actual answer"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_actual, "input_tokens"),
        @bridge.value(12),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_actual, "output_tokens"),
        @bridge.value(8),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_actual, "usage_measured"),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "comparisonAnswerProjection"), [
            @bridge.object([]),
          ]),
          "usage_measured",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
