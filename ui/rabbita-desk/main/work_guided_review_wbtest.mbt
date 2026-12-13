///|
fn guided_desk_before(html : String, left : String, right : String) -> Bool {
  @bridge.invoke(
    @bridge.value((v_html : @bridge.V, v_left : @bridge.V, v_right : @bridge.V) => {
      @bridge.and_then(
        @bridge.value(
          @bridge.compare(
            @bridge.call(v_html, "indexOf", [v_left]),
            @bridge.value(0),
            ">=",
          ),
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.call(v_html, "indexOf", [v_right]),
              @bridge.call(v_html, "indexOf", [v_left]),
              ">",
            ),
          )
        },
      )
    }),
    [@bridge.value(html), @bridge.value(left), @bridge.value(right)],
  ).cast()
}

///|
fn guided_desk_visible(html : String, text : String) -> Bool {
  @bridge.invoke(
    @bridge.value((v_html : @bridge.V, v_text : @bridge.V) => {
      let v_end : @bridge.V = @bridge.call(v_html, "indexOf", [v_text])
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_end, @bridge.value(0), "<")),
        ) {
        return @bridge.value(false)
      }
      let mut v_depth : @bridge.V = @bridge.value(0)
      for
        item_98 in @bridge.entries(
          @bridge.alternative(
            @bridge.call(
              @bridge.call(v_html, "slice", [@bridge.value(0), v_end]),
              "match",
              [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("<\\/?details\\b[^>]*>"),
                  @bridge.value("g"),
                ]),
              ],
            ),
            () => @bridge.list([]),
          ),
        ) {
        let v_tag : @bridge.V = item_98
        ({
          v_depth = @bridge.add(
            v_depth,
            if @bridge.truth(
                @bridge.call(v_tag, "startsWith", [@bridge.value("</")]),
              ) {
              @bridge.value(-@bridge.number(@bridge.value(1)))
            } else {
              @bridge.value(1)
            },
          )
          v_depth
        })
        |> ignore
      }
      return @bridge.value(@bridge.equal(v_depth, @bridge.value(0)))
    }),
    [@bridge.value(html), @bridge.value(text)],
  ).cast()
}

///|
fn guided_desk_markup(model : Model) -> String {
  render_test_dom(
    component_of_html(render_work_handoff(code_mode_test_dispatch, model)),
  )
}

///|
test "guided handoff shows current output before instruction and exact return" {
  let model = continuation_desk_ready()
  let canonical = model.work_handoff.canonical.unwrap()
  let state = {
    ..model.work_handoff,
    output_hint: output_desk_hint(),
    output: output_desk_response(canonical),
  }
  let model = { ..model, work_handoff: state, }
  let html = guided_desk_markup(model)
  assert_true(
    guided_desk_before(html, "1 · Inspect result", "2 · Request a change"),
  )
  assert_true(
    guided_desk_before(html, "Download current file", "New human instruction"),
  )
  assert_true(
    guided_desk_before(
      html, "New human instruction", "3 · Return selected result",
    ),
  )
  assert_true(
    html.contains("Later work or human edits may have changed this file"),
  )
  assert_true(html.contains("T&amp;one"))
  assert_true(html.contains("<summary>Work identity and navigation</summary>"))
  assert_true(html.contains("Captured original command details"))
  assert_false(guided_desk_visible(html, "Requested book root:"))
  assert_true(guided_desk_visible(html, "Original execution:"))
  assert_true(
    guided_desk_visible(html, "Saved transcript temporarily unavailable"),
  )
  assert_false(html.contains("Return selected result to MoonProj for review"))
  assert_eq(model.work_handoff.target, state.target)
  assert_eq(
    model.work_handoff.continuation.selected_return,
    state.continuation.selected_return,
  )
}

///|
test "guided handoff keeps uncertainty and recovery visible without new submission" {
  let model = continuation_desk_ready()
  let state = {
    ..model.work_handoff.continuation,
    phase: "uncertain",
    error: "Submission outcome is unknown",
  }
  let html = guided_desk_markup({
    ..model,
    work_handoff: {
      ..model.work_handoff,
      continuation: state,
      files_error: "Files cannot be read",
    },
  })
  assert_true(guided_desk_visible(html, "Submission outcome is unknown"))
  assert_true(guided_desk_visible(html, "Recover saved operation"))
  assert_true(guided_desk_visible(html, "Files cannot be read"))
  assert_false(html.contains("Capture and start fresh follow-up"))
}

///|
test "guided original result never substitutes later session messages" {
  let model = handoff_desk_ready()
  let session = {
    ..code_mode_test_session("S/书"),
    mooncode_conversation: Some(
      code_mode_test_conversation("S/书", [
        code_mode_test_turn(
          "C?0",
          "Original instruction",
          assistant="Original result <exact>",
        ),
        code_mode_test_turn(
          "C1",
          "Later instruction",
          assistant="Later result must stay separate",
        ),
      ]),
    ),
  }
  let html = render_test_dom(
    component_of_html(
      render_work_handoff_original_result(model, session, "C?0"),
    ),
  )
  assert_true(html.contains("Original result &lt;exact&gt;"))
  assert_false(html.contains("Later result"))
  let absent = render_test_dom(
    component_of_html(
      render_work_handoff_original_result(model, session, "missing"),
    ),
  )
  assert_true(
    absent.contains(
      "No saved assistant result is recorded for this exact command",
    ),
  )
  assert_false(absent.contains("Original result &lt;exact&gt;"))
}

///|
test "guided followup result remains explicitly selected and unchanged" {
  let model = continuation_desk_ready()
  let target = model.work_handoff.target.unwrap()
  let operation = work_continuation_submit_body(
    target,
    model.work_handoff.continuation,
    "K1",
  )
  let record = continuation_desk_record(operation)
  let state = work_continuation_reconcile(
    target,
    { ..model.work_handoff.continuation, operation, },
    continuation_desk_response(operation, record),
  )
  let model = {
    ..model,
    work_handoff: { ..model.work_handoff, continuation: state, },
  }
  let (_, selected) = update_work_continuation(
    code_mode_test_dispatch,
    SelectReturn("K1"),
    model,
  )
  let html = guided_desk_markup(selected)
  assert_true(html.contains("Return selected result to MoonProj for review"))
  assert_true(html.contains("Selected exact result"))
  assert_true(html.contains("input-digest"))
  assert_false(guided_desk_visible(html, "input-digest"))
  assert_eq(selected.work_handoff.continuation.selected_return, "K1")
  assert_true(
    guided_desk_before(html, "New human instruction", "Actual follow-up result"),
  )
}
