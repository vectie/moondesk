///|
/// ui/rabbita-desk/mooncode-terminal-evidence-runtime.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_project_command_evidence : Ref[@bridge.V] = Ref(@bridge.missing)
  v_project_command_evidence.val = @bridge.value((v_root : @bridge.V) => {
    let v_output : @bridge.V = @bridge.call(v_root, "querySelector", [
      @bridge.value("[data-testid=\"mooncode-developer-terminal-output\"]"),
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.get(@bridge.global("HTMLElement"), "prototype"),
              "isPrototypeOf",
              [v_output],
            ),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_rows : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(@bridge.global("document"), "querySelectorAll", [
              @bridge.value(".mooncode-tool-card:not(.mooncode-approval)"),
            ]),
          ]),
        ]),
      ),
      "flatMap",
      [
        @bridge.value((v_card : @bridge.V) => {
          let v_command : @bridge.V = @bridge.alternative(
            @bridge.method_if(
              @bridge.get(
                @bridge.call(v_card, "querySelector", [
                  @bridge.value(".mooncode-tool-section.command pre"),
                ]),
                "textContent",
              ),
              "trim",
              [],
            ),
            () => @bridge.value(""),
          )
          let v_result : @bridge.V = @bridge.alternative(
            @bridge.method_if(
              @bridge.get(
                @bridge.call(v_card, "querySelector", [
                  @bridge.value(".mooncode-tool-section.output pre"),
                ]),
                "textContent",
              ),
              "trim",
              [],
            ),
            () => @bridge.value(""),
          )
          return if @bridge.truth(
              @bridge.alternative(v_command, () => v_result),
            ) {
            @bridge.list([
              @bridge.object([
                ("command", v_command),
                ("result", v_result),
                (
                  "state",
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_card, "dataset"), "state"),
                    () => @bridge.value("recorded"),
                  ),
                ),
                (
                  "exit",
                  @bridge.get(
                    @bridge.method_if(
                      @bridge.get(
                        @bridge.call(v_card, "querySelector", [
                          @bridge.value(
                            ".mooncode-tool-section.output .mooncode-tool-section-title",
                          ),
                        ]),
                        "textContent",
                      ),
                      "match",
                      [
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("exit\\s+(-?\\d+)"),
                          @bridge.value(""),
                        ]),
                      ],
                    ),
                    @bridge.text(@bridge.value(1)),
                  ),
                ),
              ]),
            ])
          } else {
            @bridge.list([])
          }
        }),
      ],
    )
    @bridge.call(v_output, "replaceChildren", []) |> ignore
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_rows, "length"))),
      ) {
      let v_empty : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("p")],
      )
      @bridge.put(
        v_empty,
        "className",
        @bridge.value("mooncode-developer-terminal-empty"),
      )
      |> ignore
      @bridge.put(
        v_empty,
        "textContent",
        @bridge.value("No command evidence has been recorded in this chat."),
      )
      |> ignore
      @bridge.call(v_output, "append", [v_empty]) |> ignore
      return @bridge.missing
    }
    for item_1061 in @bridge.entries(v_rows) {
      let v_row : @bridge.V = item_1061
      let v_entry : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.put(
        v_entry,
        "className",
        @bridge.value("mooncode-developer-terminal-entry"),
      )
      |> ignore
      if @bridge.truth(@bridge.get(v_row, "command")) {
        let v_command : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("div")],
        )
        @bridge.put(
          v_command,
          "className",
          @bridge.value("mooncode-developer-terminal-command"),
        )
        |> ignore
        let v_prompt : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("span")],
        )
        @bridge.put(
          v_prompt,
          "className",
          @bridge.value("mooncode-developer-terminal-prompt"),
        )
        |> ignore
        @bridge.put(v_prompt, "textContent", @bridge.value("$")) |> ignore
        let v_code : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("code")],
        )
        @bridge.put(v_code, "textContent", @bridge.get(v_row, "command"))
        |> ignore
        @bridge.call(v_command, "append", [v_prompt, v_code]) |> ignore
        @bridge.call(v_entry, "append", [v_command]) |> ignore
      }
      if @bridge.truth(@bridge.get(v_row, "result")) {
        let v_result : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("pre")],
        )
        @bridge.put(
          v_result,
          "className",
          @bridge.value("mooncode-developer-terminal-result"),
        )
        |> ignore
        @bridge.put(v_result, "textContent", @bridge.get(v_row, "result"))
        |> ignore
        @bridge.call(v_entry, "append", [v_result]) |> ignore
      }
      let v_state : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("span")],
      )
      @bridge.put(
        v_state,
        "className",
        @bridge.value(
          "mooncode-developer-terminal-exit " +
          @bridge.text(@bridge.get(v_row, "state")) +
          "",
        ),
      )
      |> ignore
      @bridge.put(
        v_state,
        "textContent",
        @bridge.value(
          "" +
          @bridge.text(
            if @bridge.truth(
                @bridge.value(
                  @bridge.loose_equal(
                    @bridge.get(v_row, "exit"),
                    @bridge.null_value,
                  ),
                ),
              ) {
              @bridge.value("")
            } else {
              @bridge.value(
                "exit " + @bridge.text(@bridge.get(v_row, "exit")) + " · ",
              )
            },
          ) +
          "" +
          @bridge.text(@bridge.get(v_row, "state")) +
          "",
        ),
      )
      |> ignore
      @bridge.call(v_entry, "append", [v_state]) |> ignore
      @bridge.call(v_output, "append", [v_entry]) |> ignore
    }
    @bridge.missing
  })
  @bridge.object([("projectCommandEvidence", v_project_command_evidence.val)])
}
