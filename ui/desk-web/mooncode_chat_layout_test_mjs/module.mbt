///|
/// ui/rabbita-desk/mooncode-chat-layout.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "chat uses one readable column without reply cards or a second composer-sized scroll spacer",
    ),
    @bridge.value(() => {
      let v_css : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("./styles/workbench-layout.css"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      let v_transcript : @bridge.V = @bridge.alternative(
        @bridge.get(
          @bridge.call(v_css, "match", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "\\.code-workbench \\.mooncode-transcript-list \\{([^}]+)\\}",
              ),
              @bridge.value(""),
            ]),
          ]),
          @bridge.text(@bridge.value(1)),
        ),
        () => @bridge.value(""),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_transcript,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("width: 100%; max-width: none;"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_transcript,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("var\\(--mooncode-chat-column\\)"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_transcript,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("scroll-padding-bottom: 28px"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      let v_reply : @bridge.V = @bridge.alternative(
        @bridge.get(
          @bridge.call(v_css, "match", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "\\.code-workbench \\.mooncode-message\\.assistant \\{([^}]+)\\}",
              ),
              @bridge.value(""),
            ]),
          ]),
          @bridge.text(@bridge.value(1)),
        ),
        () => @bridge.value(""),
      )
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_reply,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("width: 100%; max-width: none"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_reply,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("border: 0"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_reply,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("box-shadow: none"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_css,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "\\.code-workbench \\.mooncode-composer \\{[^}]*var\\(--mooncode-chat-column\\)",
          ),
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
      "the composer does not automatically mount suggested prompts over the draft",
    ),
    @bridge.value(() => {
      let v_bootstrap : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("./bootstrap.js"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ],
      )
      @bridge.call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_bootstrap,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "import\\(['\"]\\.\\/mooncode-suggestions-runtime\\.js['\"]\\)",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_bootstrap,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "import\\(['\"]\\.\\/mooncode-task-controls-runtime\\.js['\"]\\)",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "match", [
        v_bootstrap,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value(
            "import\\(['\"]\\.\\/mooncode-media-tools-runtime\\.js['\"]\\)",
          ),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
