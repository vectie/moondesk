///|
fn visible_rows_expression() -> V {
  probe(43, [])
}

///|
fn mooncode_transcript_items_expression() -> V {
  probe(44, [])
}

///|
fn mooncode_transcript_state_expression(
  expected_prompts : V,
  argument_1 : V,
) -> V {
  let require_input_cleared = defaulted(argument_1, () => value(true))
  probe(45, [
    expected_prompts,
    mooncode_transcript_items_expression(),
    require_input_cleared,
  ])
}

///|
fn mooncode_transcript_reply_state_expression(
  expected_prompts : V,
  expected_replies : V,
) -> V {
  probe(46, [
    expected_prompts,
    expected_replies,
    mooncode_transcript_items_expression(),
  ])
}

///|
fn mooncode_completed_transcript_state_expression(expected_prompts : V) -> V {
  probe(47, [expected_prompts, mooncode_transcript_items_expression()])
}

///|
fn mooncode_stable_transcript_state_expression(
  expected_prompts : V,
  argument_1 : V,
) -> V {
  let expected_replies = defaulted(argument_1, () => list([]))
  probe(48, [
    expected_prompts,
    expected_replies,
    mooncode_transcript_items_expression(),
  ])
}

///|
async fn sample_moon_code_stable_transcript(
  session : V,
  expected_prompts : V,
  label : V,
  argument_3 : V,
  argument_4 : V,
) -> V {
  let expected_replies = defaulted(argument_3, () => list([]))
  let duration_ms = defaulted(argument_4, () => value(900.0))
  let deadline = add(call(global("Date"), "now", []), duration_ms)

  let failures = list([])

  let mut samples = value(0.0)

  while number(call(global("Date"), "now", [])) < number(deadline) {
    let state = wait(() => {
      call(session, "evaluate", [
        mooncode_stable_transcript_state_expression(
          expected_prompts, expected_replies,
        ),
      ])
    })

    samples = add(samples, value(1.0))
    if !equal(state, value(true)) && !equal(get(state, "pass"), value(true)) {
      ignore(call(failures, "push", [state]))
    }
    ignore(wait(() => sleep(value(50.0))))
  }
  ignore(
    assert_(
      value(equal(get(failures, "length"), value(0.0))),
      value(
        text(label) +
        " saw unstable MoonCode transcript state: " +
        text(
          call(global("JSON"), "stringify", [
            call(failures, "slice", [value(0.0), value(5.0)]),
          ]),
        ),
      ),
    ),
  )
  samples
}

///|
fn mooncode_backend_turns_state_expression(
  expected_prompts : V,
  argument_1 : V,
  argument_2 : V,
  argument_3 : V,
) -> V {
  let expected_replies = defaulted(argument_1, () => list([]))
  let return_state = defaulted(argument_2, () => value(false))
  let require_completed = defaulted(argument_3, () => value(false))
  probe(49, [
    expected_prompts, expected_replies, require_completed, return_state,
  ])
}

///|
fn mooncode_ui_session_ready_state_expression(expected_prompts : V) -> V {
  probe(50, [
    mooncode_transcript_state_expression(expected_prompts, value(false)),
  ])
}

///|
async fn send_moon_code_prompt_and_assert(
  session : V,
  prompt : V,
  expected_prompts : V,
) -> V {
  ignore(set_input_by_test_id(session, value("mooncode-input"), prompt))
  ignore(
    wait_for(
      session,
      probe(51, [prompt]),
      value("MoonCode prompt typed"),
      missing,
    ),
  )
  ignore(
    key_down_input_by_test_id(session, value("mooncode-input"), value("Enter")),
  )
  ignore(
    wait_for_state_pass(
      session,
      mooncode_transcript_state_expression(expected_prompts, value(false)),
      value("MoonCode immediate append for " + text(prompt)),
      value(1600.0),
    ),
  )
  ignore(
    wait_for_state_pass(
      session,
      mooncode_backend_turns_state_expression(
        expected_prompts, missing, missing, missing,
      ),
      value("MoonCode backend canonical turns for " + text(prompt)),
      value(12000.0),
    ),
  )
  ignore(
    wait_for_state_pass(
      session,
      mooncode_ui_session_ready_state_expression(expected_prompts),
      value("MoonCode UI session acknowledged for " + text(prompt)),
      value(12000.0),
    ),
  )
  ignore(
    sample_moon_code_stable_transcript(
      session,
      expected_prompts,
      value("MoonCode stable append for " + text(prompt)),
      missing,
      missing,
    ),
  )
  missing
}

///|
pub async fn run_moon_code_prompt_smoke(session : V) -> V {
  let prompts = list([
    value("Read wiki/index.md"),
    value("Read wiki/notes/alpha.md"),
    value("Read raw/evidence.txt"),
  ])

  ignore(set_viewport(session, value(1440.0), value(900.0), missing, missing))
  ignore(
    wait(() => {
      call(session, "send", [
        value("Page.navigate"),
        object([
          (
            "url",
            value(
              text(base_url) + "/?activity=code&workspace=book-research-alpha",
            ),
          ),
        ]),
      ])
    }),
  )
  ignore(wait_for(session, probe(52, []), value("MoonCode mode"), missing))
  ignore(
    wait_for(
      session,
      probe(53, []),
      value("empty MoonCode first-chat surface"),
      missing,
    ),
  )
  for index = value(0.0)
      number(index) < number(get(prompts, "length"))
      index = add(index, value(1.0)) {
    ignore(
      send_moon_code_prompt_and_assert(
        session,
        get(prompts, text(index)),
        call(prompts, "slice", [value(0.0), add(index, value(1.0))]),
      ),
    )
  }
  ignore(wait(() => sleep(value(1200.0))))
  let items = wait(() => {
    call(session, "evaluate", [mooncode_transcript_items_expression()])
  })

  let message_items = call(items, "filter", [
    value((item : V) => value(equal(get(item, "kind"), value("message")))),
  ])

  let user_texts = call(
    call(message_items, "filter", [
      value((item : V) => value(equal(get(item, "role"), value("user")))),
    ]),
    "map",
    [value((item : V) => get(item, "text"))],
  )

  ignore(
    assert_(
      and_then(
        value(equal(get(user_texts, "length"), get(prompts, "length"))),
        () => {
          call(prompts, "every", [
            value((prompt : V, argument_1 : V) => {
              let index = argument_1
              value(equal(get(user_texts, text(index)), prompt))
            }),
          ])
        },
      ),
      value(
        "MoonCode user messages should stay append-only after three sends: " +
        text(call(global("JSON"), "stringify", [items])),
      ),
    ),
  )
  let user_index = call(items, "findIndex", [
    value((item : V) => {
      and_then(
        and_then(value(equal(get(item, "kind"), value("message"))), () => {
          value(equal(get(item, "role"), value("user")))
        }),
        () => value(equal(get(item, "text"), get(prompts, text(value(0.0))))),
      )
    }),
  ])

  let first_assistant_index = call(items, "findIndex", [
    value((item : V) => {
      and_then(value(equal(get(item, "kind"), value("message"))), () => {
        value(equal(get(item, "role"), value("assistant")))
      })
    }),
  ])

  let first_activity_index = call(items, "findIndex", [
    value((item : V) => value(equal(get(item, "kind"), value("activity")))),
  ])

  ignore(
    assert_(
      value(equal(user_index, value(0.0))),
      value(
        "MoonCode user prompt should remain at the top of the new chat: " +
        text(call(global("JSON"), "stringify", [items])),
      ),
    ),
  )
  if number(first_activity_index) >= number(value(0.0)) {
    ignore(
      assert_(
        and_then(value(number(first_activity_index) > number(user_index)), () => {
          alternative(
            value(number(first_assistant_index) < number(value(0.0))),
            () => {
              value(
                number(first_activity_index) < number(first_assistant_index),
              )
            },
          )
        }),
        value(
          "MoonCode activity should sit between the user prompt and assistant reply: " +
          text(call(global("JSON"), "stringify", [items])),
        ),
      ),
    )
  }
  if number(first_assistant_index) >= number(value(0.0)) {
    ignore(
      assert_(
        value(number(first_assistant_index) > number(user_index)),
        value(
          "MoonCode assistant reply should append after the user prompt: " +
          text(call(global("JSON"), "stringify", [items])),
        ),
      ),
    )
  }
  let completed_state = wait_for_state_pass(
    session,
    mooncode_backend_turns_state_expression(
      prompts,
      list([]),
      value(true),
      value(true),
    ),
    value("MoonCode backend completes three native turns"),
    value(30000.0),
  )

  let completed_sessions = call(get(completed_state, "summaries"), "filter", [
    value((summary : V) => {
      and_then(
        and_then(
          and_then(
            value(
              equal(
                get(get(summary, "userTexts"), "length"),
                get(prompts, "length"),
              ),
            ),
            () => {
              call(prompts, "every", [
                value((prompt : V, argument_1 : V) => {
                  let index = argument_1
                  value(
                    equal(get(get(summary, "userTexts"), text(index)), prompt),
                  )
                }),
              ])
            },
          ),
          () => {
            value(
              equal(
                get(get(summary, "assistantTexts"), "length"),
                get(prompts, "length"),
              ),
            )
          },
        ),
        () => {
          call(get(summary, "statuses"), "every", [
            value((status : V) => value(equal(status, value("done")))),
          ])
        },
      )
    }),
  ])

  ignore(
    assert_(
      value(equal(get(completed_sessions, "length"), value(1.0))),
      value(
        "Expected one completed MoonCode session: " +
        text(call(global("JSON"), "stringify", [completed_state])),
      ),
    ),
  )
  let backend_replies = get(
    get(completed_sessions, text(value(0.0))),
    "assistantTexts",
  )

  ignore(
    assert_(
      call(backend_replies, "every", [
        value((reply : V) => value(!equal(call(reply, "trim", []), value("")))),
      ]),
      value(
        "MoonCode completed with an empty assistant reply: " +
        text(call(global("JSON"), "stringify", [backend_replies])),
      ),
    ),
  )
  let completed_transcript = wait_for_state_pass(
    session,
    mooncode_completed_transcript_state_expression(prompts),
    value("MoonCode UI renders three terminal native replies"),
    value(16000.0),
  )

  let rendered_replies = get(completed_transcript, "assistantTexts")

  ignore(
    wait_for_state_pass(
      session,
      mooncode_transcript_reply_state_expression(prompts, rendered_replies),
      value("MoonCode UI renders event-backed native replies"),
      value(16000.0),
    ),
  )
  ignore(
    sample_moon_code_stable_transcript(
      session,
      prompts,
      value("MoonCode stable native reply order"),
      rendered_replies,
      value(1200.0),
    ),
  )
  ignore(
    wait(() => {
      call(session, "send", [
        value("Page.reload"),
        object([("ignoreCache", value(true))]),
      ])
    }),
  )
  ignore(
    wait_for(
      session,
      probe(52, []),
      value("MoonCode mode after hard refresh"),
      missing,
    ),
  )
  ignore(
    wait_for_state_pass(
      session,
      mooncode_transcript_reply_state_expression(prompts, rendered_replies),
      value("MoonCode hard refresh preserves native reply order"),
      value(12000.0),
    ),
  )
  ignore(
    wait_for_state_pass(
      session,
      mooncode_backend_turns_state_expression(
        prompts, backend_replies, missing, missing,
      ),
      value("MoonCode hard refresh preserves backend native reply order"),
      value(12000.0),
    ),
  )
  ignore(
    sample_moon_code_stable_transcript(
      session,
      prompts,
      value("MoonCode stable hard-refresh reply order"),
      rendered_replies,
      value(1200.0),
    ),
  )
  let body_text = wait(() => call(session, "evaluate", [probe(54, [])]))

  ignore(
    assert_(
      value(
        !truth(
          call(body_text, "includes", [
            value("Local agent is not reachable yet"),
          ]),
        ),
      ),
      value("MoonCode chat leaked the old local-agent fallback text"),
    ),
  )
  ignore(
    assert_(
      value(
        !truth(
          call(body_text, "includes", [
            value("Native MoonCode runtime recorded this prompt"),
          ]),
        ),
      ),
      value("MoonCode chat leaked native runtime bookkeeping as assistant copy"),
    ),
  )
  missing
}
