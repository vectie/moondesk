///|
/// ui/rabbita-desk/mooncode-setup-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "closing and remounting retains edited fields per book without saving server state",
    ),
    @bridge.value(() => {
      let v_values : @bridge.V = @bridge.object([
        ("skill-id", @bridge.value("my-review")),
        ("skill-content", @bridge.value("unsaved skill")),
        ("new-file-path", @bridge.value("notes/examples.md")),
        ("instructions", @bridge.value("unsaved instructions")),
        ("prompt-name", @bridge.value("Review")),
        ("prompt-text", @bridge.value("unsaved prompt")),
        ("preset-name", @bridge.value("Careful")),
        ("preset-model", @bridge.value("provider/model")),
        ("preset-reasoning", @bridge.value("high")),
        ("preset-intent", @bridge.value("read_only")),
        ("integration-id", @bridge.value("tools")),
        ("integration-url", @bridge.value("https://example.com/mcp")),
        ("integration-token", @bridge.value("unsaved-token")),
        ("knowledge-title", @bridge.value("Guide")),
        ("knowledge-path", @bridge.value("guide.md")),
        ("knowledge-text", @bridge.value("unsaved extraction")),
        ("knowledge-query", @bridge.value("question")),
        (
          "knowledge-embedding-url",
          @bridge.value("https://example.com/embeddings"),
        ),
        ("knowledge-embedding-model", @bridge.value("embed")),
        ("knowledge-embedding-token", @bridge.value("embedding-token")),
      ])
      let v_root : @bridge.V = @bridge.object([
        (
          "dataset",
          @bridge.object([("workspaceId", @bridge.value("draft-book-a"))]),
        ),
        (
          "querySelector",
          @bridge.value((v_selector : @bridge.V) => {
            let v_name : @bridge.V = @bridge.get(
              @bridge.call(v_selector, "match", [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("name=\"([^\"]+)\""),
                  @bridge.value(""),
                ]),
              ]),
              @bridge.text(@bridge.value(1)),
            )
            return if @bridge.truth(
                @bridge.call(@bridge.global("Reflect"), "has", [
                  v_values, v_name,
                ]),
              ) {
              @bridge.object([
                ("value", @bridge.get(v_values, @bridge.text(v_name))),
              ])
            } else {
              @bridge.null_value
            }
          }),
        ),
      ])
      let v_state : @bridge.V = {
        let object_1276 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_1276,
          @bridge.invoke(@bridge.get(bindings, "restoreCodingSetupDraft"), [
            v_root,
          ]),
        ])
        |> ignore
        @bridge.put(object_1276, "loading", @bridge.value(true)) |> ignore
        @bridge.put(object_1276, "tab", @bridge.value("skills")) |> ignore
        @bridge.put(
          object_1276,
          "draft",
          @bridge.object([
            ("id", @bridge.value("old")),
            (
              "files",
              @bridge.list([
                @bridge.object([
                  ("path", @bridge.value("SKILL.md")),
                  ("content", @bridge.value("old")),
                ]),
              ]),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          object_1276,
          "data",
          @bridge.object([("instructions", @bridge.value("saved instructions"))]),
        )
        |> ignore
        object_1276
      }
      @bridge.invoke(@bridge.get(bindings, "retainCodingSetupDraft"), [v_state])
      |> ignore
      let v_reopened : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "restoreCodingSetupDraft"),
        [
          @bridge.object([
            (
              "dataset",
              @bridge.object([("workspaceId", @bridge.value("draft-book-a"))]),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_reopened, "loading"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_reopened, "draft"), "id"),
        @bridge.value("my-review"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_reopened, "draft"), "files"),
            @bridge.text(@bridge.value(0)),
          ),
          "content",
        ),
        @bridge.value("unsaved skill"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_reopened, "instructions"),
        @bridge.value("unsaved instructions"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(v_reopened, "promptDraft"),
        @bridge.object([
          ("name", @bridge.value("Review")),
          ("text", @bridge.value("unsaved prompt")),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_reopened, "knowledgeDraft"), "extracted_text"),
        @bridge.value("unsaved extraction"),
      ])
      |> ignore
      for
        item_1957 in @bridge.entries(
          @bridge.list([
            @bridge.value("new-file-path"),
            @bridge.value("preset-name"),
            @bridge.value("preset-model"),
            @bridge.value("preset-reasoning"),
            @bridge.value("preset-intent"),
            @bridge.value("integration-id"),
            @bridge.value("integration-url"),
            @bridge.value("integration-token"),
            @bridge.value("knowledge-query"),
            @bridge.value("knowledge-embedding-url"),
            @bridge.value("knowledge-embedding-model"),
            @bridge.value("knowledge-embedding-token"),
          ]),
        ) {
        let v_name : @bridge.V = item_1957
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_reopened, "fieldDrafts"),
            @bridge.text(v_name),
          ),
          @bridge.get(v_values, @bridge.text(v_name)),
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_reopened, "data"), "instructions"),
        @bridge.value("saved instructions"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "restoreCodingSetupDraft"), [
            @bridge.object([
              (
                "dataset",
                @bridge.object([("workspaceId", @bridge.value("draft-book-b"))]),
              ),
            ]),
          ]),
          "draft",
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(@bridge.get(v_reopened, "draft"), "files"),
          @bridge.text(@bridge.value(0)),
        ),
        "content",
        @bridge.value("changed after reopening"),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.invoke(
                  @bridge.get(bindings, "restoreCodingSetupDraft"),
                  [
                    @bridge.object([
                      (
                        "dataset",
                        @bridge.object([
                          ("workspaceId", @bridge.value("draft-book-a")),
                        ]),
                      ),
                    ]),
                  ],
                ),
                "draft",
              ),
              "files",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "content",
        ),
        @bridge.value("unsaved skill"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "setup sections follow keyboard tab navigation without intercepting unrelated keys",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setupTabForKey"), [
          @bridge.value("skills"),
          @bridge.value("ArrowLeft"),
        ]),
        @bridge.value("history"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setupTabForKey"), [
          @bridge.value("history"),
          @bridge.value("ArrowRight"),
        ]),
        @bridge.value("skills"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setupTabForKey"), [
          @bridge.value("knowledge"),
          @bridge.value("ArrowRight"),
        ]),
        @bridge.value("presets"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setupTabForKey"), [
          @bridge.value("knowledge"),
          @bridge.value("Home"),
        ]),
        @bridge.value("skills"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setupTabForKey"), [
          @bridge.value("knowledge"),
          @bridge.value("End"),
        ]),
        @bridge.value("history"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setupTabForKey"), [
          @bridge.value("knowledge"),
          @bridge.value("Tab"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Markdown skill import uses declared skill name and retains source",
    ),
    @bridge.value(() => {
      let v_source : @bridge.V = @bridge.value(
        "---\nname: review-changes\ndescription: Review changes\n---\n# Review\n",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "normalizeSkillImport"), [
          v_source,
          @bridge.value("SKILL.md"),
        ]),
        @bridge.object([
          ("id", @bridge.value("review-changes")),
          (
            "files",
            @bridge.list([
              @bridge.object([
                ("path", @bridge.value("SKILL.md")),
                ("content", v_source),
              ]),
            ]),
          ),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "bundle import retains supporting files and requires skill entry point",
    ),
    @bridge.value(() => {
      let v_bundle : @bridge.V = @bridge.object([
        ("id", @bridge.value("review")),
        (
          "files",
          @bridge.list([
            @bridge.object([
              ("path", @bridge.value("SKILL.md")),
              ("content", @bridge.value("instructions")),
            ]),
            @bridge.object([
              ("path", @bridge.value("references/demo.md")),
              ("content", @bridge.value("示例")),
            ]),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "normalizeSkillImport"), [
          @bridge.call(@bridge.global("JSON"), "stringify", [v_bundle]),
        ]),
        v_bundle,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "normalizeSkillImport"), [
            @bridge.value("{\"id\":\"broken\",\"files\":[]}"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("skill bundle"),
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
      "preset applies through live model controls and refuses disconnected models",
    ),
    @bridge.value(() => {
      let v_calls : @bridge.V = @bridge.list([])
      let v_controls : @bridge.V = @bridge.object([
        (
          "dataset",
          @bridge.object([
            ("models", @bridge.value("moongate/fast\nmoongate/careful")),
          ]),
        ),
        (
          "querySelector",
          @bridge.value((v_selector : @bridge.V) => {
            let object_4035 = @bridge.object([])
            @bridge.put(object_4035, "value", @bridge.value("")) |> ignore
            @bridge.put(
              object_4035,
              "dispatchEvent",
              @bridge.value((v_event : @bridge.V) => {
                @bridge.call(v_calls, "push", [
                  @bridge.list([
                    v_selector,
                    @bridge.get(object_4035, "value"),
                    @bridge.get(v_event, "type"),
                  ]),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            object_4035
          }),
        ),
      ])
      let v_scope : @bridge.V = @bridge.object([
        ("querySelector", @bridge.value(() => { return v_controls })),
      ])
      @bridge.invoke(@bridge.get(bindings, "applyCodingPreset"), [
        @bridge.object([
          ("model", @bridge.value("moongate/careful")),
          ("reasoning", @bridge.value("high")),
          ("task_intent", @bridge.value("read_only")),
        ]),
        v_scope,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_calls, "map", [
          @bridge.value((v_call : @bridge.V) => {
            @bridge.call(v_call, "slice", [@bridge.value(1)])
          }),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value("moongate/careful"),
            @bridge.value("input"),
          ]),
          @bridge.list([@bridge.value("high"), @bridge.value("input")]),
          @bridge.list([@bridge.value("read_only"), @bridge.value("input")]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "applyCodingPreset"), [
            @bridge.object([("model", @bridge.value("disconnected"))]),
            v_scope,
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("not connected"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_calls, "length"),
        @bridge.value(3),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
