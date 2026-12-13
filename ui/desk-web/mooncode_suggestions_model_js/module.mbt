///|
/// ui/rabbita-desk/mooncode-suggestions-model.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_conversation_suggestions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_suggestion_signature : Ref[@bridge.V] = Ref(@bridge.missing)
  v_conversation_suggestions.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_40 : @bridge.V = arg_0
    let v_answer : @bridge.V = @bridge.defaulted(
      @bridge.get(group_40, "answer"),
      () => @bridge.value(""),
    )
    let v_user : @bridge.V = @bridge.defaulted(@bridge.get(group_40, "user"), () => {
      @bridge.value("")
    })
    let v_status : @bridge.V = @bridge.defaulted(
      @bridge.get(group_40, "status"),
      () => @bridge.value(""),
    )
    let v_failed_command : @bridge.V = @bridge.defaulted(
      @bridge.get(group_40, "failedCommand"),
      () => @bridge.value(""),
    )
    let v_selected_path : @bridge.V = @bridge.defaulted(
      @bridge.get(group_40, "selectedPath"),
      () => @bridge.value(""),
    )
    let v_suggestions : @bridge.V = @bridge.list([])
    let v_add : @bridge.V = @bridge.value((
      v_id : @bridge.V,
      v_label : @bridge.V,
      v_text : @bridge.V,
      v_reason : @bridge.V,
    ) => {
      @bridge.call(v_suggestions, "push", [
        @bridge.object([
          ("id", v_id),
          ("label", v_label),
          ("text", v_text),
          ("reason", v_reason),
        ]),
      ])
    })
    if @bridge.truth(@bridge.call(v_failed_command, "trim", [])) {
      @bridge.invoke(v_add, [
        @bridge.value("failed-command"),
        @bridge.value("Fix this command"),
        @bridge.value(
          "Investigate why this command failed and fix the cause:\n\n" +
          @bridge.text(
            @bridge.call(@bridge.call(v_failed_command, "trim", []), "slice", [
              @bridge.value(0),
              @bridge.value(2000),
            ]),
          ) +
          "",
        ),
        @bridge.value("A command in this conversation failed"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.list([
            @bridge.value("cancelled"),
            @bridge.value("interrupted"),
            @bridge.value("stopped"),
          ]),
          "includes",
          [v_status],
        ),
      ) {
      @bridge.invoke(v_add, [
        @bridge.value("resume"),
        @bridge.value("Continue the task"),
        @bridge.value(
          "Continue the task from where it stopped." +
          @bridge.text(
            if @bridge.truth(@bridge.call(v_user, "trim", [])) {
              @bridge.value(
                " The request was:\n\n" +
                @bridge.text(
                  @bridge.call(@bridge.call(v_user, "trim", []), "slice", [
                    @bridge.value(0),
                    @bridge.value(1600),
                  ]),
                ) +
                "",
              )
            } else {
              @bridge.value("")
            },
          ) +
          "",
        ),
        @bridge.value("The latest work was interrupted"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.call(v_answer, "trim", []))),
          () => @bridge.value(!@bridge.truth(@bridge.call(v_user, "trim", []))),
        ),
      ) {
      return v_suggestions
    }
    let v_question : @bridge.V = @bridge.method_if(
      @bridge.get(
        @bridge.call(@bridge.call(v_answer, "trim", []), "match", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("([^\\n.!?。！？]{12,180}[?？])\\s*$"),
            @bridge.value(""),
          ]),
        ]),
        @bridge.text(@bridge.value(1)),
      ),
      "trim",
      [],
    )
    if @bridge.truth(v_question) {
      @bridge.invoke(v_add, [
        @bridge.value("answer-question"),
        @bridge.value("Answer the question"),
        @bridge.value(
          "Regarding your question, “" + @bridge.text(v_question) + "”:\n",
        ),
        @bridge.value(
          "The latest answer asks a question; complete this draft with your answer",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.call(v_selected_path, "trim", [])) {
      @bridge.invoke(v_add, [
        @bridge.value("explain-file"),
        @bridge.value("Explain this file"),
        @bridge.value(
          "Explain " +
          @bridge.text(@bridge.call(v_selected_path, "trim", [])) +
          " in the context of our current task. Focus on the relevant code and how it works.",
        ),
        @bridge.value(
          "The selected file is " +
          @bridge.text(@bridge.call(v_selected_path, "trim", [])) +
          "",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "\\b(?:changed|implemented|updated|fixed|added|refactored)\\b|修改|实现|修复|更新",
            ),
            @bridge.value("i"),
          ]),
          "test",
          [v_answer],
        ),
      ) {
      @bridge.invoke(v_add, [
        @bridge.value("review-changes"),
        @bridge.value("Review the changes"),
        @bridge.value(
          "Review the changes you just described. Explain the behavior users will see and identify any remaining functional issues.",
        ),
        @bridge.value("The latest answer describes implementation changes"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "\\b(?:next steps?|remaining|still need|to do|follow.up)\\b|下一步|待完成|仍需",
            ),
            @bridge.value("i"),
          ]),
          "test",
          [v_answer],
        ),
      ) {
      @bridge.invoke(v_add, [
        @bridge.value("next-step"),
        @bridge.value("Take the next step"),
        @bridge.value(
          "Continue with the next unfinished product feature from your last answer. Keep the changes focused on the user workflow.",
        ),
        @bridge.value("The latest answer identifies unfinished work"),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.call(v_answer, "trim", [])) {
      @bridge.invoke(v_add, [
        @bridge.value("explain-result"),
        @bridge.value("Explain the result"),
        @bridge.value(
          "Explain the result from your last answer with a concrete example of how I would use it.",
        ),
        @bridge.value("Based on the latest answer in this conversation"),
      ])
      |> ignore
    }
    return @bridge.call(v_suggestions, "slice", [
      @bridge.value(0),
      @bridge.value(3),
    ])
  })
  v_suggestion_signature.val = @bridge.value((v_input : @bridge.V) => {
    let v_source : @bridge.V = @bridge.call(
      @bridge.global("JSON"),
      "stringify",
      [v_input],
    )
    let mut v_hash : @bridge.V = @bridge.value(2166136261.0)
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_source, "length"), "<"),
              ),
            ) {
        ({
          v_hash = @bridge.call(@bridge.global("Math"), "imul", [
            @bridge.bit_xor(
              v_hash,
              @bridge.call(v_source, "charCodeAt", [v_index]),
            ),
            @bridge.value(16777619),
          ])
          v_hash
        })
        |> ignore
        ({
          let prior = v_index
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
          prior
        })
        |> ignore
      }
    }
    return @bridge.call(
      @bridge.unsigned_shift(v_hash, @bridge.value(0)),
      "toString",
      [@bridge.value(36)],
    )
  })
  @bridge.object([
    ("conversationSuggestions", v_conversation_suggestions.val),
    ("suggestionSignature", v_suggestion_signature.val),
  ])
}
