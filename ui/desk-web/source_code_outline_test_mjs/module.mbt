///|
/// ui/rabbita-desk/source-code-outline.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "MoonBit declarations retain exact UTF-16 coordinates in CRLF drafts",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "// 🌙\r\n///|\r\npub fn Cat::jump() {}\r\nstruct Cat {}\r\nlet value = 1",
      )
      let group_344 : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "codeOutline"),
        [v_text, @bridge.value("MoonBit")],
      )
      let v_entries : @bridge.V = @bridge.get(group_344, "entries")
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_entries, "map", [
          @bridge.value((v_x : @bridge.V) => {
            @bridge.list([
              @bridge.get(v_x, "name"),
              @bridge.get(v_x, "line"),
              @bridge.get(v_x, "column"),
            ])
          }),
        ]),
        @bridge.list([
          @bridge.list([
            @bridge.value("Cat::jump"),
            @bridge.value(3),
            @bridge.value(8),
          ]),
          @bridge.list([
            @bridge.value("Cat"),
            @bridge.value(4),
            @bridge.value(8),
          ]),
          @bridge.list([
            @bridge.value("value"),
            @bridge.value(5),
            @bridge.value(5),
          ]),
        ]),
      ])
      |> ignore
      for item_507 in @bridge.entries(v_entries) {
        let v_entry : @bridge.V = item_507
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(v_text, "slice", [
            @bridge.get(v_entry, "start"),
            @bridge.get(v_entry, "end"),
          ]),
          @bridge.get(v_entry, "name"),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "JS and TS declarations omit multiline comments, strings and template literals",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "/*\nfunction fake() {}\n*/\nconst text = `\nclass Hidden {}\n`;\nexport async function real() {}\nexport interface Shape {}\nexport type Alias = Shape",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
              v_text,
              @bridge.value("TypeScript"),
            ]),
            "entries",
          ),
          "map",
          [@bridge.value((v_x : @bridge.V) => @bridge.get(v_x, "name"))],
        ),
        @bridge.list([
          @bridge.value("text"),
          @bridge.value("real"),
          @bridge.value("Shape"),
          @bridge.value("Alias"),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
              @bridge.value("function* generate() {}"),
              @bridge.value("JavaScript"),
            ]),
            "entries",
          ),
          "length",
        ),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Python async and nested definitions skip multiline docstrings",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "\"\"\"\ndef hidden():\n\"\"\"\nclass Public:\n  async def run(self):\n    pass\n# class Hidden:\n",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
              v_text,
              @bridge.value("Python"),
            ]),
            "entries",
          ),
          "map",
          [
            @bridge.value((v_x : @bridge.V) => {
              @bridge.list([@bridge.get(v_x, "name"), @bridge.get(v_x, "line")])
            }),
          ],
        ),
        @bridge.list([
          @bridge.list([@bridge.value("Public"), @bridge.value(4)]),
          @bridge.list([@bridge.value("run"), @bridge.value(5)]),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "unterminated Python multiline data never creates later declarations",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
            @bridge.value("\"\"\"unterminated\ndef hidden(): pass"),
            @bridge.value("Python"),
          ]),
          "entries",
        ),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("unsupported and oversized documents are explicit"),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
            @bridge.value("# Heading"),
            @bridge.value("Markdown"),
          ]),
          "supported",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
            @bridge.call(@bridge.value("x"), "repeat", [@bridge.value(120001)]),
            @bridge.value("MoonBit"),
          ]),
          "unavailable",
        ),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("120,000"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.get(
          @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
            @bridge.value(""),
            @bridge.value("MoonBit"),
          ]),
          "entries",
        ),
        @bridge.list([]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "JS regex quotes, escapes, classes and flags do not consume later code",
    ),
    @bridge.value(() => {
      let v_entries : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_text : @bridge.V = @bridge.value(
        "const quote = /\"/;\nfunction real() {}\nconst pattern = /[\"'`/]+\\/x/giu;\nclass After {}\nfunction choose() { return /`/ }\nfunction final() {}",
      )
      v_entries.val = @bridge.get(
        @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
          v_text,
          @bridge.value("JavaScript"),
        ]),
        "entries",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(v_entries.val, "map", [
          @bridge.value((v_x : @bridge.V) => @bridge.get(v_x, "name")),
        ]),
        @bridge.list([
          @bridge.value("quote"),
          @bridge.value("real"),
          @bridge.value("pattern"),
          @bridge.value("After"),
          @bridge.value("choose"),
          @bridge.value("final"),
        ]),
      ])
      |> ignore
      for item_2254 in @bridge.entries(v_entries.val) {
        let v_entry : @bridge.V = item_2254
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(v_text, "slice", [
            @bridge.get(v_entry, "start"),
            @bridge.get(v_entry, "end"),
          ]),
          @bridge.get(v_entry, "name"),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "division, division assignment and regex expressions coexist in TS",
    ),
    @bridge.value(() => {
      let v_text : @bridge.V = @bridge.value(
        "const ratio = total / count;\nlet other = 2 / 4 / 8;\nother /= 2;\nconst pick = ratio ? /\"/ : /`/;\nfunction tail() {}",
      )
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
              v_text,
              @bridge.value("TypeScript"),
            ]),
            "entries",
          ),
          "map",
          [@bridge.value((v_x : @bridge.V) => @bridge.get(v_x, "name"))],
        ),
        @bridge.list([
          @bridge.value("ratio"),
          @bridge.value("other"),
          @bridge.value("pick"),
          @bridge.value("tail"),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "unfinished JS regex or ordinary string recovers at the next line",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
              @bridge.value("const pattern = /[\"\nfunction following() {}"),
              @bridge.value("JavaScript"),
            ]),
            "entries",
          ),
          "map",
          [@bridge.value((v_x : @bridge.V) => @bridge.get(v_x, "name"))],
        ),
        @bridge.list([@bridge.value("pattern"), @bridge.value("following")]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
              @bridge.value(
                "const text = \"unfinished\nfunction following() {}",
              ),
              @bridge.value("JavaScript"),
            ]),
            "entries",
          ),
          "map",
          [@bridge.value((v_x : @bridge.V) => @bridge.get(v_x, "name"))],
        ),
        @bridge.list([@bridge.value("text"), @bridge.value("following")]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "production source runtime outline reaches downstream navigation and installation",
    ),
    @bridge.value(() => {
      let v_entries : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_text : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("../desk-web/source_editor_runtime_js/navigation.mbt"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      v_entries.val = @bridge.get(
        @bridge.invoke(@bridge.get(bindings, "codeOutline"), [
          v_text,
          @bridge.value("MoonBit"),
        ]),
        "entries",
      )
      for
        item_3320 in @bridge.entries(
          @bridge.list([
            @bridge.value("sync_code_outline"),
            @bridge.value("select_code_outline"),
            @bridge.value("reveal_source_location"),
            @bridge.value("install_source_editor_runtime"),
          ]),
        ) {
        let v_name : @bridge.V = item_3320
        let v_entry : Ref[@bridge.V] = Ref(@bridge.missing)
        v_entry.val = @bridge.call(v_entries.val, "find", [
          @bridge.value((v_entry : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_entry, "name"), v_name))
          }),
        ])
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          v_entry.val,
          v_name,
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(v_text, "slice", [
            @bridge.get(v_entry.val, "start"),
            @bridge.get(v_entry.val, "end"),
          ]),
          v_name,
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
