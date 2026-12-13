///|
/// ui/rabbita-desk/source-typescript-service.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "TypeScript service resolves declarations and references across opened imports",
    ),
    @bridge.value(() => {
      let v_definitions : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_service : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createOpenBufferTypeScriptService"),
        [],
      )
      @bridge.call(v_service, "update", [
        @bridge.value("lib.ts"),
        @bridge.value("export function answer() { return 42 }"),
      ])
      |> ignore
      let v_source : @bridge.V = @bridge.value(
        "import { answer } from \"./lib\";\nconst result = answer();",
      )
      @bridge.call(v_service, "update", [@bridge.value("main.ts"), v_source])
      |> ignore
      v_definitions.val = @bridge.call(v_service, "definitions", [
        @bridge.value("main.ts"),
        @bridge.add(
          @bridge.call(v_source, "lastIndexOf", [@bridge.value("answer")]),
          @bridge.value(1),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_definitions.val, @bridge.text(@bridge.value(0))),
          "path",
        ),
        @bridge.value("lib.ts"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_definitions.val, @bridge.text(@bridge.value(0))),
          "line",
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(
          @bridge.call(v_service, "references", [
            @bridge.value("lib.ts"),
            @bridge.value(17),
          ]),
          "some",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "path"),
                  @bridge.value("main.ts"),
                ),
              )
            }),
          ],
        ),
      ])
      |> ignore
      @bridge.call(v_service, "update", [
        @bridge.value("main.ts"),
        @bridge.value("const result = ;"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(
          @bridge.call(v_service, "diagnostics", [@bridge.value("main.ts")]),
          "some",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_item, "line"), @bridge.value(1)),
              )
            }),
          ],
        ),
      ])
      |> ignore
      @bridge.call(v_service, "dispose", []) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "JavaScript buffers use parser diagnostics without a runtime evaluation",
    ),
    @bridge.value(() => {
      let v_service : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "createOpenBufferTypeScriptService"),
        [],
      )
      @bridge.call(v_service, "update", [
        @bridge.value("script.js"),
        @bridge.value("function value() { return 2 }\nvalue()"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(v_service, "diagnostics", [@bridge.value("script.js")]),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.call(v_service, "definitions", [
              @bridge.value("script.js"),
              @bridge.value(33),
            ]),
            @bridge.text(@bridge.value(0)),
          ),
          "path",
        ),
        @bridge.value("script.js"),
      ])
      |> ignore
      @bridge.call(v_service, "dispose", []) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "position and navigation restore per book without saving source contents",
    ),
    @bridge.value(() => {
      let v_store : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      let v_storage : @bridge.V = @bridge.object([
        (
          "setItem",
          @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
            @bridge.call(v_store, "set", [v_key, v_value])
          }),
        ),
        (
          "getItem",
          @bridge.value((v_key : @bridge.V) => {
            @bridge.call(v_store, "get", [v_key])
          }),
        ),
      ])
      let v_positions : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "SourcePositionMemory"),
        [v_storage],
      )
      @bridge.call(v_positions, "save", [
        @bridge.value("book"),
        @bridge.value("a.ts"),
        @bridge.object([
          ("start", @bridge.value(20)),
          ("end", @bridge.value(30)),
          ("scrollTop", @bridge.value(150)),
          ("text", @bridge.value("secret source")),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.call(
            @bridge.construct(@bridge.get(bindings, "SourcePositionMemory"), [
              v_storage,
            ]),
            "read",
            [
              @bridge.value("book"),
              @bridge.value("a.ts"),
              @bridge.value("short"),
            ],
          ),
          "start",
        ),
        @bridge.value(5),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_positions, "read", [
          @bridge.value("other"),
          @bridge.value("a.ts"),
          @bridge.value("short"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "boundedEditorPosition"), [
            @bridge.object([
              ("start", @bridge.value(2)),
              ("end", @bridge.value(2)),
            ]),
            @bridge.value("a😀b"),
          ]),
          "start",
        ),
        @bridge.value(1),
      ])
      |> ignore
      let v_history : @bridge.V = @bridge.construct(
        @bridge.get(bindings, "SourceNavigation"),
        [@bridge.value(50), v_storage],
      )
      @bridge.call(v_history, "context", [@bridge.value("book")]) |> ignore
      @bridge.call(v_history, "begin", [
        @bridge.object([
          ("path", @bridge.value("a.ts")),
          ("start", @bridge.value(2)),
          ("text", @bridge.value("secret source")),
        ]),
        @bridge.object([
          ("path", @bridge.value("b.ts")),
          ("start", @bridge.value(0)),
        ]),
      ])
      |> ignore
      @bridge.call(v_history, "arrive", [@bridge.value("b.ts")]) |> ignore
      @bridge.call(v_history, "context", [@bridge.value("other")]) |> ignore
      @bridge.call(v_history, "context", [@bridge.value("book")]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_history, "back"),
            @bridge.text(@bridge.value(0)),
          ),
          "path",
        ),
        @bridge.value("a.ts"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_store, "values", []),
              ]),
            ]),
          ),
          "every",
          [
            @bridge.value((v_text : @bridge.V) => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_text, "includes", [
                    @bridge.value("secret source"),
                  ]),
                ),
              )
            }),
          ],
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
