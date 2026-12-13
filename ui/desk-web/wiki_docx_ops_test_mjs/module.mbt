///|
/// ui/rabbita-desk/wiki-docx-ops.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "parseDocxSourceInfo reads dataset attributes or falls back to sourceUrl",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseDocxSourceInfo"), [
          @bridge.object([
            (
              "dataset",
              @bridge.object([
                ("workspaceId", @bridge.value("book-alpha")),
                ("documentPath", @bridge.value("drafts/proposal.docx")),
              ]),
            ),
          ]),
        ]),
        @bridge.object([
          ("workspaceId", @bridge.value("book-alpha")),
          ("path", @bridge.value("drafts/proposal.docx")),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseDocxSourceInfo"), [
          @bridge.object([
            (
              "dataset",
              @bridge.object([
                (
                  "sourceUrl",
                  @bridge.value(
                    "/api/workspaces/book-beta/office/export?path=notes%2Fintro.docx",
                  ),
                ),
              ]),
            ),
          ]),
        ]),
        @bridge.object([
          ("workspaceId", @bridge.value("book-beta")),
          ("path", @bridge.value("notes/intro.docx")),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("extractDocxOpsFromText parses fenced docx-ops JSON blocks"),
    @bridge.value(() => {
      let v_ops : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_reply : @bridge.V = @bridge.call(
        @bridge.list([
          @bridge.value("Here is the proposed highlight and insertion:"),
          @bridge.value("```docx-ops"),
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "ops",
                @bridge.list([
                  @bridge.object([
                    ("op", @bridge.value("format_range")),
                    (
                      "target",
                      @bridge.object([("paragraph_index", @bridge.value(2))]),
                    ),
                    (
                      "range",
                      @bridge.object([
                        ("start", @bridge.value(0)),
                        ("end", @bridge.value(5)),
                      ]),
                    ),
                    (
                      "style",
                      @bridge.object([("highlight", @bridge.value("yellow"))]),
                    ),
                  ]),
                  @bridge.object([
                    ("op", @bridge.value("insert_after")),
                    (
                      "target",
                      @bridge.object([("paragraph_index", @bridge.value(2))]),
                    ),
                    (
                      "paragraphs",
                      @bridge.list([@bridge.value("Follow-up paragraph")]),
                    ),
                  ]),
                ]),
              ),
            ]),
          ]),
          @bridge.value("```"),
        ]),
        "join",
        [@bridge.value("\n")],
      )
      v_ops.val = @bridge.invoke(
        @bridge.get(bindings, "extractDocxOpsFromText"),
        [v_reply],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_ops.val, "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_ops.val, @bridge.text(@bridge.value(0))),
          "op",
        ),
        @bridge.value("format_range"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_ops.val, @bridge.text(@bridge.value(1))),
          "op",
        ),
        @bridge.value("insert_after"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "extractDocxOpsFromText"), [
          @bridge.value("Plain answer without ops"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
