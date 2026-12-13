///|
/// ui/rabbita-desk/review-workflow-runtime.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "historical review preserves renamed file and exact old/new lines",
    ),
    @bridge.value(() => {
      let v_files : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "reviewDiffSections"),
        [
          @bridge.value(
            "diff --git a/old.mbt b/new.mbt\n--- a/old.mbt\n+++ b/new.mbt\n@@ -9,3 +12,4 @@\n same\n-old\n+new\n+extra\n end\n",
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_files, @bridge.text(@bridge.value(0))),
          "title",
        ),
        @bridge.value("new.mbt"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_files, @bridge.text(@bridge.value(0))),
                "hunks",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "rows",
          ),
          "map",
          [
            @bridge.value((v_r : @bridge.V) => {
              @bridge.list([
                @bridge.get(v_r, "kind"),
                @bridge.get(v_r, "old"),
                @bridge.get(v_r, "next"),
              ])
            }),
          ],
        ),
        @bridge.list([
          @bridge.list([
            @bridge.value("context"),
            @bridge.value(9),
            @bridge.value(12),
          ]),
          @bridge.list([
            @bridge.value("removed"),
            @bridge.value(10),
            @bridge.value(""),
          ]),
          @bridge.list([
            @bridge.value("added"),
            @bridge.value(""),
            @bridge.value(13),
          ]),
          @bridge.list([
            @bridge.value("added"),
            @bridge.value(""),
            @bridge.value(14),
          ]),
          @bridge.list([
            @bridge.value("context"),
            @bridge.value(11),
            @bridge.value(15),
          ]),
        ]),
      ])
      |> ignore
      let v_pairs : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "reviewDiffPairs"),
        [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_files, @bridge.text(@bridge.value(0))),
                "hunks",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "rows",
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_pairs, @bridge.text(@bridge.value(1))),
            @bridge.text(@bridge.value(0)),
          ),
          "text",
        ),
        @bridge.value("old"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_pairs, @bridge.text(@bridge.value(1))),
            @bridge.text(@bridge.value(1)),
          ),
          "text",
        ),
        @bridge.value("new"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_pairs, @bridge.text(@bridge.value(2))),
          @bridge.text(@bridge.value(0)),
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_pairs, @bridge.text(@bridge.value(2))),
            @bridge.text(@bridge.value(1)),
          ),
          "text",
        ),
        @bridge.value("extra"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_pairs, @bridge.text(@bridge.value(3))),
            @bridge.text(@bridge.value(0)),
          ),
          "old",
        ),
        @bridge.value(11),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_pairs, @bridge.text(@bridge.value(3))),
            @bridge.text(@bridge.value(1)),
          ),
          "next",
        ),
        @bridge.value(15),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "binary and deletion commits preserve file boundaries without invented hunks",
    ),
    @bridge.value(() => {
      let v_files : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "reviewDiffSections"),
        [
          @bridge.value(
            "diff --git a/logo.png b/logo.png\nBinary files differ\ndiff --git a/deleted b/deleted\n--- a/deleted\n+++ /dev/null\n@@ -1 +0,0 @@\n-gone\n",
          ),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_files, "length"),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(v_files, @bridge.text(@bridge.value(0))),
            "hunks",
          ),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.call(
          @bridge.get(
            @bridge.get(v_files, @bridge.text(@bridge.value(0))),
            "metadata",
          ),
          "join",
          [@bridge.value("")],
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Binary files differ"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_files, @bridge.text(@bridge.value(1))),
                  "hunks",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "rows",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "old",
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
      "finding follow-up carries original source and discussion context",
    ),
    @bridge.value(() => {
      let v_prompt : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "reviewFindingPrompt"),
        [
          @bridge.object([
            ("path", @bridge.value("src/main.mbt")),
            ("line", @bridge.value(17)),
            ("body", @bridge.value("Handle empty input")),
            (
              "url",
              @bridge.value("https://github.com/org/repo/pull/1#discussion_r1"),
            ),
            ("revision", @bridge.value("abc")),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_prompt,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("src\\/main.mbt:17"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_prompt,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("reviewed revision abc"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_prompt,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Handle empty input"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_prompt,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("#discussion_r1"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_prompt,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Inspect the current code"),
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
      "JSON structural review ignores formatting and key order but reports value paths",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "reviewJsonChanges"), [
          @bridge.value("{\"a\":1,\"b\":2}"),
          @bridge.value("{ \"b\": 2, \"a\": 1 }"),
        ]),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "reviewJsonChanges"), [
            @bridge.value("{\"a/b\":{\"old\":true}}"),
            @bridge.value("{\"a/b\":{\"new\":null}}"),
          ]),
          "map",
          [
            @bridge.value((v_c : @bridge.V) => {
              @bridge.list([@bridge.get(v_c, "path"), @bridge.get(v_c, "kind")])
            }),
          ],
        ),
        @bridge.list([
          @bridge.list([@bridge.value("/a~1b/new"), @bridge.value("added")]),
          @bridge.list([@bridge.value("/a~1b/old"), @bridge.value("removed")]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "reviewJsonChanges"), [
              @bridge.value(""),
              @bridge.value("{\"created\":true}"),
            ]),
            @bridge.text(@bridge.value(0)),
          ),
          "kind",
        ),
        @bridge.value("added"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "reviewJsonChanges"), [
            @bridge.value("not json"),
            @bridge.value("{}"),
          ])
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "token changes preserve identifiers and punctuation around replacement",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "reviewChangedTokens"), [
          @bridge.value("return old_value(x)"),
          @bridge.value("return next_value(x)"),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value("return "),
            @bridge.value("old_value"),
            @bridge.value("(x)"),
          ]),
          @bridge.list([
            @bridge.value("return "),
            @bridge.value("next_value"),
            @bridge.value("(x)"),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "reviewChangedTokens"), [
          @bridge.value("same"),
          @bridge.value("same"),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value("same"),
            @bridge.value(""),
            @bridge.value(""),
          ]),
          @bridge.list([
            @bridge.value("same"),
            @bridge.value(""),
            @bridge.value(""),
          ]),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "agent review preserves selected scope and asks for actionable findings without edits",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "reviewAgentPrompt"), [
          @bridge.value("working"),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("staged and unstaged"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "reviewAgentPrompt"), [
          @bridge.value("branch"),
          @bridge.value("origin/main"),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("compared with origin\\/main"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "reviewAgentPrompt"), [
          @bridge.value("commit"),
          @bridge.value("abc123"),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("commit abc123"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "reviewAgentPrompt"), [
          @bridge.value("custom"),
          @bridge.value("Only parser changes"),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Only parser changes"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.invoke(@bridge.get(bindings, "reviewAgentPrompt"), [
          @bridge.value("working"),
        ]),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("Do not modify files"),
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
      "findings link only matching accepted contexts and canonical command evidence",
    ),
    @bridge.value(() => {
      let v_findings : @bridge.V = @bridge.list([
        @bridge.object([
          ("id", @bridge.value("one")),
          ("workspaceId", @bridge.value("book")),
          ("status", @bridge.value("draft")),
        ]),
        @bridge.object([
          ("id", @bridge.value("two")),
          ("workspaceId", @bridge.value("other")),
          ("status", @bridge.value("draft")),
        ]),
      ])
      let v_linked : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "linkSubmittedFindings"),
        [
          v_findings,
          @bridge.object([
            ("workspaceId", @bridge.value("book")),
            ("sessionId", @bridge.value("chat")),
            ("clientTurnId", @bridge.value("client")),
            (
              "contexts",
              @bridge.list([
                @bridge.object([
                  ("text", @bridge.value("[Review finding one]\nfix")),
                ]),
                @bridge.object([("text", @bridge.value("[Review finding two]"))]),
              ]),
            ),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_linked, @bridge.text(@bridge.value(0))),
          "sessionId",
        ),
        @bridge.value("chat"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(v_linked, @bridge.text(@bridge.value(1))),
          "status",
        ),
        @bridge.value("draft"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "reconcileReviewFinding"), [
            @bridge.get(v_linked, @bridge.text(@bridge.value(0))),
            @bridge.list([]),
          ]),
          "commandId",
        ),
        @bridge.missing,
      ])
      |> ignore
      let v_current : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "reconcileReviewFinding"),
        [
          @bridge.get(v_linked, @bridge.text(@bridge.value(0))),
          @bridge.list([
            @bridge.object([
              ("command_id", @bridge.value("real-turn")),
              ("status", @bridge.value("completed")),
              (
                "user",
                @bridge.object([
                  ("content", @bridge.value("[Review finding one]\nfix")),
                ]),
              ),
              (
                "assistant",
                @bridge.object([
                  ("content", @bridge.value("Changed the parser")),
                ]),
              ),
            ]),
          ]),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_current, "commandId"),
        @bridge.value("real-turn"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_current, "taskStatus"),
        @bridge.value("completed"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_current, "status"),
        @bridge.value("submitted"),
        @bridge.value("completed work does not automatically verify a finding"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
